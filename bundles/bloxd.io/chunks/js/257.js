export const id = 257;
export const ids = [257];
export const modules = {
  13435: (FF, LF) => {
    LF.discordURLBuilder = function(FF) {
      var LF;
      const yF = (null === (LF = null === window || void 0 === window ? void 0 : window.location) || void 0 === LF ? void 0 : LF.hostname) || "localhost",
        EF = FF.hostname.split("."),
        VF = !FF.hostname.includes("trycloudflare.com") && !FF.hostname.includes("discordsays.com") && EF.length > 2 ? `/${EF[0]}` : "";
      return FF.pathname.startsWith("/.proxy") ? `${FF.protocol}//${yF}${VF}${FF.pathname}${FF.search}` : `${FF.protocol}//${yF}/.proxy/colyseus${VF}${FF.pathname}${FF.search}`
    }
  },
  13427: (FF, LF, yF) => {
    var EF, VF, UF, ZF, pF = yF(13319),
      uF = yF(13430),
      HF = yF(13391);
    EF = new WeakMap, VF = new WeakMap, UF = new WeakMap, ZF = new WeakMap, LF.Auth = class {
      constructor(FF) {
        this.http = FF, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, EF.set(this, !1), VF.set(this, void 0), UF.set(this, void 0), ZF.set(this, HF.createNanoEvents()), uF.getItem(this.settings.key, (FF => this.token = FF))
      }
      set token(FF) {
        this.http.authToken = FF
      }
      get token() {
        return this.http.authToken
      }
      onChange(FF) {
        const LF = pF.__classPrivateFieldGet(this, ZF, "f").on("change", FF);
        return pF.__classPrivateFieldGet(this, EF, "f") || pF.__classPrivateFieldSet(this, VF, new Promise(((FF, LF) => {
          this.getUserData().then((FF => {
            this.emitChange(Object.assign(Object.assign({}, FF), {
              token: this.token
            }))
          })).catch((FF => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            FF()
          }))
        })), "f"), pF.__classPrivateFieldSet(this, EF, !0, "f"), LF
      }
      getUserData() {
        return pF.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(FF, LF, yF) {
        return pF.__awaiter(this, void 0, void 0, (function*() {
          const EF = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: FF,
              password: LF,
              options: yF
            }
          })).data;
          return this.emitChange(EF), EF
        }))
      }
      signInWithEmailAndPassword(FF, LF) {
        return pF.__awaiter(this, void 0, void 0, (function*() {
          const yF = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: FF,
              password: LF
            }
          })).data;
          return this.emitChange(yF), yF
        }))
      }
      signInAnonymously(FF) {
        return pF.__awaiter(this, void 0, void 0, (function*() {
          const LF = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: FF
            }
          })).data;
          return this.emitChange(LF), LF
        }))
      }
      sendPasswordResetEmail(FF) {
        return pF.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: FF
            }
          })).data
        }))
      }
      signInWithProvider(FF) {
        return pF.__awaiter(this, arguments, void 0, (function*(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((yF, EF) => {
            const VF = LF.width || 480,
              ZF = LF.height || 768,
              uF = this.token ? `?token=${this.token}` : "",
              HF = `Login with ${FF[0].toUpperCase()+FF.substring(1)}`,
              NF = this.http.client.getHttpEndpoint(`${LF.prefix||`${this.settings.path}/provider`}/${FF}${uF}`),
              rF = screen.width / 2 - VF / 2,
              AF = screen.height / 2 - ZF / 2;
            pF.__classPrivateFieldSet(this, UF, window.open(NF, HF, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + VF + ", height=" + ZF + ", top=" + AF + ", left=" + rF), "f");
            const CF = FF => {
                void 0 === FF.data.user && void 0 === FF.data.token || (clearInterval(JF), pF.__classPrivateFieldGet(this, UF, "f").close(), pF.__classPrivateFieldSet(this, UF, void 0, "f"), window.removeEventListener("message", CF), void 0 !== FF.data.error ? EF(FF.data.error) : (yF(FF.data), this.emitChange(FF.data)))
              },
              JF = setInterval((() => {
                pF.__classPrivateFieldGet(this, UF, "f") && !pF.__classPrivateFieldGet(this, UF, "f").closed || (pF.__classPrivateFieldSet(this, UF, void 0, "f"), EF("hL"), window.removeEventListener("message", CF))
              }), 200);
            window.addEventListener("message", CF)
          }))
        }))
      }
      signOut() {
        return pF.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(FF) {
        void 0 !== FF.token && (this.token = FF.token, null === FF.token ? uF.removeItem(this.settings.key) : uF.setItem(this.settings.key, FF.token)), pF.__classPrivateFieldGet(this, ZF, "f").emit("change", FF)
      }
    }
  },
  13313: (FF, LF, yF) => {
    var EF, VF = yF(13319),
      UF = yF(13323),
      ZF = yF(13332),
      pF = yF(13417),
      uF = yF(13427),
      HF = yF(13435);
    class NF extends Error {
      constructor(FF, LF) {
        super(FF), this.code = LF, this.name = "MatchMakeError", Object.setPrototypeOf(this, NF.prototype)
      }
    }
    const rF = "undefined" !== typeof window && "undefined" !== typeof(null === (EF = null === window || void 0 === window ? void 0 : window.location) || void 0 === EF ? void 0 : EF.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class AF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rF,
          LF = arguments.length > 1 ? arguments[1] : void 0;
        var yF, EF;
        if ("string" === typeof FF) {
          const LF = FF.startsWith("/") ? new URL(FF, rF) : new URL(FF),
            yF = "https:" === LF.protocol || "wss:" === LF.protocol,
            EF = Number(LF.port || (yF ? 443 : 80));
          this.settings = {
            hostname: LF.hostname,
            pathname: LF.pathname,
            port: EF,
            secure: yF,
            searchParams: LF.searchParams.toString() || void 0
          }
        } else void 0 === FF.port && (FF.port = FF.secure ? 443 : 80), void 0 === FF.pathname && (FF.pathname = ""), this.settings = FF;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new pF.HTTP(this, (null === LF || void 0 === LF ? void 0 : LF.headers) || {}), this.auth = new uF.Auth(this.http), this.urlBuilder = null === LF || void 0 === LF ? void 0 : LF.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (EF = null === (yF = null === window || void 0 === window ? void 0 : window.location) || void 0 === yF ? void 0 : yF.hostname) || void 0 === EF ? void 0 : EF.includes("discordsays.com")) && (this.urlBuilder = HF.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(FF) {
        return VF.__awaiter(this, arguments, void 0, (function*(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            yF = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", FF, LF, yF)
        }))
      }
      create(FF) {
        return VF.__awaiter(this, arguments, void 0, (function*(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            yF = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", FF, LF, yF)
        }))
      }
      join(FF) {
        return VF.__awaiter(this, arguments, void 0, (function*(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            yF = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", FF, LF, yF)
        }))
      }
      joinById(FF) {
        return VF.__awaiter(this, arguments, void 0, (function*(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            yF = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", FF, LF, yF)
        }))
      }
      reconnect(FF, LF) {
        return VF.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof FF && "string" === typeof LF) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [yF, EF] = FF.split(":");
          if (!yF || !EF) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", yF, {
            reconnectionToken: EF
          }, LF)
        }))
      }
      consumeSeatReservation(FF, LF, yF) {
        return VF.__awaiter(this, void 0, void 0, (function*() {
          const EF = this.createRoom(FF.room.name, LF);
          EF.roomId = FF.room.roomId, EF.sessionId = FF.sessionId;
          const ZF = {
            sessionId: EF.sessionId
          };
          FF.reconnectionToken && (ZF.reconnectionToken = FF.reconnectionToken);
          const pF = yF || EF;
          return EF.connect(this.buildEndpoint(FF.room, ZF, FF.protocol), FF.devMode && (() => VF.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${EF.roomId}'...`);
            let yF = 0;
            const UF = () => VF.__awaiter(this, void 0, void 0, (function*() {
              yF++;
              try {
                yield this.consumeSeatReservation(FF, LF, pF), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${EF.roomId}'`)
              } catch (VF) {
                yF < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${yF} out of 8)`), setTimeout(UF, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(UF, 2e3)
          }))), pF, FF, this.http.headers), new Promise(((FF, LF) => {
            const yF = (FF, yF) => LF(new UF.ServerError(FF, yF));
            pF.onError.once(yF), pF.onJoin.once((() => {
              pF.onError.remove(yF), setTimeout((() => {
                try {
                  const FF = [128, 133, 253, 99, 188, 98, 202, 90, 223, 124, 30, 245, 134, 175, 161, 134, 183, 140, 171, 37];
                  FF && pF.lX(128, new Uint8Array(FF))
                } catch {}
              }), 3e3), FF(pF)
            }))
          }))
        }))
      }
      createMatchMakeRequest(FF, LF) {
        return VF.__awaiter(this, arguments, void 0, (function*(FF, LF) {
          let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            EF = arguments.length > 3 ? arguments[3] : void 0,
            VF = arguments.length > 4 ? arguments[4] : void 0;
          const UF = (yield this.http.post(`matchmake/${FF}/${LF}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(yF)
          })).data;
          if (UF.error) throw new NF(UF.error, UF.code);
          return "reconnect" === FF && (UF.reconnectionToken = yF.reconnectionToken), yield this.consumeSeatReservation(UF, EF, VF)
        }))
      }
      createRoom(FF, LF) {
        return new ZF.LJ(FF, LF)
      }
      buildEndpoint(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          EF = this.settings.searchParams || "";
        this.http.authToken && (LF._authToken = this.http.authToken);
        for (const ZF in LF) LF.hasOwnProperty(ZF) && (EF += (EF ? "&" : "") + `${ZF}=${LF[ZF]}`);
        "h3" === yF && (yF = "http");
        let VF = this.settings.secure ? `${yF}s://` : `${yF}://`;
        FF.publicAddress ? VF += `${FF.publicAddress}` : VF += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const UF = `${VF}/${FF.processId}/${FF.roomId}?${EF}`;
        return this.urlBuilder ? this.urlBuilder(new URL(UF)) : UF
      }
      getHttpEndpoint() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const LF = FF.startsWith("/") ? FF : `/${FF}`;
        let yF = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${LF}`;
        return this.settings.searchParams && (yF += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(yF)) : yF
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    AF.VERSION = "0.16.22", LF.Client = AF, LF.MatchMakeError = NF
  },
  13341: (FF, LF, yF) => {
    var EF = yF(13347),
      VF = yF(13364);
    LF.Connection = class {
      constructor(FF) {
        if (this.events = {}, "h3" === FF) this.transport = new EF.H3TransportTransport(this.events);
        else this.transport = new VF.WebSocketTransport(this.events)
      }
      connect(FF, LF) {
        this.transport.connect.call(this.transport, FF, LF)
      }
      send(FF) {
        this.transport.send(FF)
      }
      sendUnreliable(FF) {
        this.transport.sendUnreliable(FF)
      }
      close(FF, LF) {
        this.transport.close(FF, LF)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  13417: (FF, LF, yF) => {
    var EF = yF(13323);

    function VF(FF) {
      var LF = Object.create(null);
      return FF && Object.keys(FF).forEach((function(yF) {
        if ("default" !== yF) {
          var EF = Object.getOwnPropertyDescriptor(FF, yF);
          Object.defineProperty(LF, yF, EF.get ? EF : {
            enumerable: !0,
            get: function() {
              return FF[yF]
            }
          })
        }
      })), LF.default = FF, Object.freeze(LF)
    }
    var UF = VF(yF(13422));
    LF.HTTP = class {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = FF, this.headers = LF
      }
      get(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", FF, LF)
      }
      post(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", FF, LF)
      }
      del(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", FF, LF)
      }
      put(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", FF, LF)
      }
      request(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return UF[FF](this.client.getHttpEndpoint(LF), this.getOptions(yF)).catch((FF => {
          var LF;
          if (FF.aborted) throw new EF.AbortError("Request aborted");
          const yF = FF.statusCode,
            VF = (null === (LF = FF.data) || void 0 === LF ? void 0 : LF.error) || FF.statusMessage || FF.message;
          if (!yF && !VF) throw FF;
          throw new EF.ServerError(yF, VF)
        }))
      }
      getOptions(FF) {
        return FF.headers = Object.assign({}, this.headers, FF.headers), this.authToken && (FF.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (FF.withCredentials = !0), FF
      }
    }
  },
  13376: (FF, LF) => {
    var yF, EF;
    LF.Protocol = void 0, (yF = LF.Protocol || (LF.Protocol = {}))[yF.HANDSHAKE = 9] = "HANDSHAKE", yF[yF.JOIN_ROOM = 10] = "JOIN_ROOM", yF[yF.ERROR = 11] = "ERROR", yF[yF.LEAVE_ROOM = 12] = "LEAVE_ROOM", yF[yF.ROOM_DATA = 13] = "ROOM_DATA", yF[yF.ROOM_STATE = 14] = "ROOM_STATE", yF[yF.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", yF[yF.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", yF[yF.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", LF.ErrorCode = void 0, (EF = LF.ErrorCode || (LF.ErrorCode = {}))[EF.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", EF[EF.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", EF[EF.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", EF[EF.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", EF[EF.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", EF[EF.AUTH_FAILED = 4215] = "AUTH_FAILED", EF[EF.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  13332: (FF, LF, yF) => {
    var EF = yF(13341),
      VF = yF(13376),
      UF = yF(13383),
      ZF = yF(13391),
      pF = yF(13397),
      uF = yF(13356),
      HF = yF(13405),
      NF = yF(13323),
      rF = yF(13414);
    class AF {
      constructor(FF, LF) {
        this.onStateChange = pF.createSignal(), this.onError = pF.createSignal(), this.Iw = pF.createSignal(), this.onJoin = pF.createSignal(), this.hasJoined = !1, this.onMessageHandlers = ZF.createNanoEvents(), this.roomId = null, this.name = FF, this.packr = new rF.Packr, this.packr.encode(void 0), LF && (this.xJ = new(UF.getSerializer("schema")), this.rootSchema = LF, this.xJ.state = new LF), this.onError(((FF, LF) => {
          var yF;
          return null === (yF = console.warn) || void 0 === yF ? void 0 : yF.call(console, `colyseus.js - onError => (${FF}) ${LF}`)
        })), this.Iw((() => this.CA()))
      }
      connect(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          VF = arguments.length > 3 ? arguments[3] : void 0,
          UF = arguments.length > 4 ? arguments[4] : void 0;
        const ZF = new EF.Connection(VF.protocol);
        if (yF.connection = ZF, ZF.events.onmessage = AF.prototype.onMessageCallback.bind(yF), ZF.events.onclose = function(FF) {
            var EF;
            if (!yF.hasJoined) return null === (EF = console.warn) || void 0 === EF || EF.call(console, `Room connection was closed unexpectedly (${FF.code}): ${FF.reason}`), void yF.onError.invoke(FF.code, FF.reason);
            FF.code === NF.CloseCode.DEVMODE_RESTART && LF ? LF() : (yF.Iw.invoke(FF.code, FF.reason), yF.destroy())
          }, ZF.events.onerror = function(FF) {
            var LF;
            null === (LF = console.warn) || void 0 === LF || LF.call(console, `Room, onError (${FF.code}): ${FF.reason}`), yF.onError.invoke(FF.code, FF.reason)
          }, "h3" === VF.protocol) {
          const LF = new URL(FF);
          ZF.connect(LF.origin, VF)
        } else ZF.connect(FF, UF)
      }
      leave() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((LF => {
          this.Iw((FF => LF(FF))), this.connection ? FF ? (this.packr.buffer[0] = VF.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.Iw.invoke(NF.CloseCode.CONSENTED)
        }))
      }
      rA(FF, LF) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(FF), LF)
      }
      send(FF, LF) {
        const yF = {
          offset: 1
        };
        this.packr.buffer[0] = VF.Protocol.ROOM_DATA, "string" === typeof FF ? uF.encode.string(this.packr.buffer, FF, yF) : uF.encode.number(this.packr.buffer, FF, yF), this.packr.position = 0;
        const EF = void 0 !== LF ? this.packr.pack(LF, 2048 + yF.offset) : this.packr.buffer.subarray(0, yF.offset);
        this.connection.send(EF)
      }
      sendUnreliable(FF, LF) {
        const yF = {
          offset: 1
        };
        this.packr.buffer[0] = VF.Protocol.ROOM_DATA, "string" === typeof FF ? uF.encode.string(this.packr.buffer, FF, yF) : uF.encode.number(this.packr.buffer, FF, yF), this.packr.position = 0;
        const EF = void 0 !== LF ? this.packr.pack(LF, 2048 + yF.offset) : this.packr.buffer.subarray(0, yF.offset);
        this.connection.sendUnreliable(EF)
      }
      lX(FF, LF) {
        const yF = {
          offset: 1
        };
        if (this.packr.buffer[0] = VF.Protocol.ROOM_DATA_BYTES, "string" === typeof FF ? uF.encode.string(this.packr.buffer, FF, yF) : uF.encode.number(this.packr.buffer, FF, yF), LF.byteLength + yF.offset > this.packr.buffer.byteLength) {
          const FF = new Uint8Array(yF.offset + LF.byteLength);
          FF.set(this.packr.buffer), this.packr.useBuffer(FF)
        }
        this.packr.buffer.set(LF, yF.offset), this.connection.send(this.packr.buffer.subarray(0, yF.offset + LF.byteLength))
      }
      get state() {
        return this.xJ.getState()
      }
      CA() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.Iw.clear(), this.onMessageHandlers.events = {}, this.xJ instanceof HF.hK && (this.xJ.vr.root.callbacks = {})
      }
      onMessageCallback(FF) {
        const LF = new Uint8Array(FF.data),
          yF = {
            offset: 1
          },
          EF = LF[0];
        if (EF === VF.Protocol.JOIN_ROOM) {
          const FF = uF.decode.utf8Read(LF, yF, LF[yF.offset++]);
          if (this.serializerId = uF.decode.utf8Read(LF, yF, LF[yF.offset++]), !this.xJ) {
            const FF = UF.getSerializer(this.serializerId);
            this.xJ = new FF
          }
          LF.byteLength > yF.offset && this.xJ.handshake && this.xJ.handshake(LF, yF), this.reconnectionToken = `${this.roomId}:${FF}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = VF.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (EF === VF.Protocol.ERROR) {
          const FF = uF.decode.number(LF, yF),
            EF = uF.decode.string(LF, yF);
          this.onError.invoke(FF, EF)
        } else if (EF === VF.Protocol.LEAVE_ROOM) this.leave();
        else if (EF === VF.Protocol.ROOM_STATE) this.xJ.setState(LF, yF), this.onStateChange.invoke(this.xJ.getState());
        else if (EF === VF.Protocol.ROOM_STATE_PATCH) this.xJ.patch(LF, yF), this.onStateChange.invoke(this.xJ.getState());
        else if (EF === VF.Protocol.ROOM_DATA) {
          const FF = uF.decode.stringCheck(LF, yF) ? uF.decode.string(LF, yF) : uF.decode.number(LF, yF),
            EF = LF.byteLength > yF.offset ? rF.unpack(LF, {
              start: yF.offset
            }) : void 0;
          this.dispatchMessage(FF, EF)
        } else if (EF === VF.Protocol.ROOM_DATA_BYTES) {
          const FF = uF.decode.stringCheck(LF, yF) ? uF.decode.string(LF, yF) : uF.decode.number(LF, yF);
          this.dispatchMessage(FF, LF.subarray(yF.offset))
        }
      }
      dispatchMessage(FF, LF) {
        var yF;
        const EF = this.getMessageHandlerKey(FF);
        this.onMessageHandlers.events[EF] ? this.onMessageHandlers.emit(EF, LF) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", FF, LF) : null === (yF = console.warn) || void 0 === yF || yF.call(console, `colyseus.js: onMessage() not registered for type '${FF}'.`)
      }
      destroy() {
        this.xJ && this.xJ.teardown()
      }
      getMessageHandlerKey(FF) {
        switch (typeof FF) {
          case "string":
            return FF;
          case "number":
            return `i${FF}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    LF.LJ = AF
  },
  13430: (FF, LF, yF) => {
    var EF = yF(13319);
    let VF;

    function UF() {
      if (!VF) try {
        VF = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (FF) {}
      return VF || "undefined" === typeof globalThis.indexedDB || (VF = new ZF), VF || (VF = {
        cache: {},
        setItem: function(FF, LF) {
          this.cache[FF] = LF
        },
        getItem: function(FF) {
          this.cache[FF]
        },
        removeItem: function(FF) {
          delete this.cache[FF]
        }
      }), VF
    }
    class ZF {
      constructor() {
        this.dbPromise = new Promise((FF => {
          const LF = indexedDB.open("_colyseus_storage", 1);
          LF.onupgradeneeded = () => LF.result.createObjectStore("store"), LF.onsuccess = () => FF(LF.result)
        }))
      }
      tx(FF, LF) {
        return EF.__awaiter(this, void 0, void 0, (function*() {
          const yF = (yield this.dbPromise).transaction("store", FF).objectStore("store");
          return LF(yF)
        }))
      }
      setItem(FF, LF) {
        return this.tx("readwrite", (yF => yF.put(LF, FF))).then()
      }
      getItem(FF) {
        return EF.__awaiter(this, void 0, void 0, (function*() {
          const LF = yield this.tx("readonly", (LF => LF.get(FF)));
          return new Promise((FF => {
            LF.onsuccess = () => FF(LF.result)
          }))
        }))
      }
      removeItem(FF) {
        return this.tx("readwrite", (LF => LF.delete(FF))).then()
      }
    }
    LF.getItem = function(FF, LF) {
      const yF = UF().getItem(FF);
      "undefined" !== typeof Promise && yF instanceof Promise ? yF.then((FF => LF(FF))) : LF(yF)
    }, LF.removeItem = function(FF) {
      UF().removeItem(FF)
    }, LF.setItem = function(FF, LF) {
      UF().setItem(FF, LF)
    }
  },
  13391: (FF, LF) => {
    LF.createNanoEvents = () => ({
      emit(FF) {
        let LF = this.events[FF] || [];
        for (var yF = arguments.length, EF = new Array(yF > 1 ? yF - 1 : 0), VF = 1; VF < yF; VF++) EF[VF - 1] = arguments[VF];
        for (let UF = 0, ZF = LF.length; UF < ZF; UF++) LF[UF](...EF)
      },
      events: {},
      on(FF, LF) {
        var yF;
        return (null === (yF = this.events[FF]) || void 0 === yF ? void 0 : yF.push(LF)) || (this.events[FF] = [LF]), () => {
          var yF;
          this.events[FF] = null === (yF = this.events[FF]) || void 0 === yF ? void 0 : yF.filter((FF => LF !== FF))
        }
      }
    })
  },
  13397: (FF, LF) => {
    class yF {
      constructor() {
        this.handlers = []
      }
      register(FF) {
        return this.handlers.push(FF), this
      }
      invoke() {
        for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
        this.handlers.forEach((FF => FF.apply(this, LF)))
      }
      invokeAsync() {
        for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
        return Promise.all(this.handlers.map((FF => FF.apply(this, LF))))
      }
      remove(FF) {
        const LF = this.handlers.indexOf(FF);
        this.handlers[LF] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    LF.EventEmitter = yF, LF.createSignal = function() {
      const FF = new yF;

      function LF(LF) {
        return FF.register(LF, null === this)
      }
      return LF.once = LF => {
        const yF = function() {
          for (var EF = arguments.length, VF = new Array(EF), UF = 0; UF < EF; UF++) VF[UF] = arguments[UF];
          LF.apply(this, VF), FF.remove(yF)
        };
        FF.register(yF)
      }, LF.remove = LF => FF.remove(LF), LF.invoke = function() {
        return FF.invoke(...arguments)
      }, LF.invokeAsync = function() {
        return FF.invokeAsync(...arguments)
      }, LF.clear = () => FF.clear(), LF
    }
  },
  13323: (FF, LF) => {
    var yF;
    LF.CloseCode = void 0, (yF = LF.CloseCode || (LF.CloseCode = {}))[yF.CONSENTED = 4e3] = "CONSENTED", yF[yF.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class EF extends Error {
      constructor(FF, LF) {
        super(LF), this.name = "ServerError", this.code = FF
      }
    }
    class VF extends Error {
      constructor(FF) {
        super(FF), this.name = "AbortError"
      }
    }
    LF.AbortError = VF, LF.ServerError = EF
  },
  13302: (FF, LF, yF) => {
    yF(13305);
    var EF = yF(13313),
      VF = yF(13376),
      UF = yF(13332),
      ZF = yF(13427),
      pF = yF(13323),
      uF = yF(13405),
      HF = yF(13439),
      NF = yF(13383);
    NF.registerSerializer("schema", uF.hK), NF.registerSerializer("none", HF.NoneSerializer), LF.Client = EF.Client, LF.MatchMakeError = EF.MatchMakeError, Object.defineProperty(LF, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return VF.ErrorCode
      }
    }), Object.defineProperty(LF, "Protocol", {
      enumerable: !0,
      get: function() {
        return VF.Protocol
      }
    }), LF.LJ = UF.LJ, LF.Auth = ZF.Auth, LF.ServerError = pF.ServerError, LF.hK = uF.hK, LF.getStateCallbacks = uF.getStateCallbacks, LF.registerSerializer = NF.registerSerializer
  },
  13305: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = FF => null !== FF && "object" === typeof FF && FF.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  13439: (FF, LF) => {
    LF.NoneSerializer = class {
      setState(FF) {}
      getState() {
        return null
      }
      patch(FF) {}
      teardown() {}
      handshake(FF) {}
    }
  },
  13405: (FF, LF, yF) => {
    var EF = yF(13356);
    LF.hK = class {
      setState(FF, LF) {
        this.vr.decode(FF, LF)
      }
      getState() {
        return this.state
      }
      patch(FF, LF) {
        return this.vr.decode(FF, LF)
      }
      teardown() {
        this.vr.root.clearRefs()
      }
      handshake(FF, LF) {
        this.state ? (EF.Reflection.decode(FF, LF), this.vr = new EF.Decoder(this.state)) : (this.vr = EF.Reflection.decode(FF, LF), this.state = this.vr.state)
      }
    }, LF.getStateCallbacks = function(FF) {
      try {
        return EF.getDecoderStateCallbacks(FF.xJ.vr)
      } catch (LF) {
        return
      }
    }
  },
  13383: (FF, LF) => {
    const yF = {};
    LF.getSerializer = function(FF) {
      const LF = yF[FF];
      if (!LF) throw new Error("missing serializer: " + FF);
      return LF
    }, LF.registerSerializer = function(FF, LF) {
      yF[FF] = LF
    }
  },
  13347: (FF, LF, yF) => {
    var EF = yF(13319),
      VF = yF(13356);
    LF.H3TransportTransport = class {
      constructor(FF) {
        this.events = FF, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const yF = LF.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(LF.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(FF, yF), this.wt.ready.then((FF => {
          console.log("WebTransport ready!", FF), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((FF => {
            this.reader = FF.value.readable.getReader(), this.writer = FF.value.writable.getWriter(), this.sendSeatReservation(LF.room.roomId, LF.sessionId, LF.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((FF => {
            console.error("failed to read incoming stream", FF), console.error("TODO: close the connection")
          }))
        })).catch((FF => {
          console.log("WebTransport not ready!", FF), this._close()
        })), this.wt.closed.then((FF => {
          console.log("WebTransport closed w/ success", FF), this.events.onclose({
            code: FF.closeCode,
            reason: FF.reason
          })
        })).catch((FF => {
          console.log("WebTransport closed w/ error", FF), this.events.onerror(FF), this.events.onclose({
            code: FF.closeCode,
            reason: FF.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(FF) {
        const LF = VF.encode.number(this.lengthPrefixBuffer, FF.length, {
            offset: 0
          }),
          yF = new Uint8Array(LF + FF.length);
        yF.set(this.lengthPrefixBuffer.subarray(0, LF), 0), yF.set(FF, LF), this.writer.write(yF)
      }
      sendUnreliable(FF) {
        const LF = VF.encode.number(this.lengthPrefixBuffer, FF.length, {
            offset: 0
          }),
          yF = new Uint8Array(LF + FF.length);
        yF.set(this.lengthPrefixBuffer.subarray(0, LF), 0), yF.set(FF, LF), this.unreliableWriter.write(yF)
      }
      close(FF, LF) {
        try {
          this.wt.close({
            closeCode: FF,
            reason: LF
          })
        } catch (yF) {
          console.error(yF)
        }
      }
      readIncomingData() {
        return EF.__awaiter(this, void 0, void 0, (function*() {
          let FF;
          for (; this.isOpen;) {
            try {
              FF = yield this.reader.read();
              const LF = FF.value,
                yF = {
                  offset: 0
                };
              do {
                const FF = VF.decode.number(LF, yF);
                this.events.onmessage({
                  data: LF.subarray(yF.offset, yF.offset + FF)
                }), yF.offset += FF
              } while (yF.offset < LF.length)
            } catch (LF) {
              -1 === LF.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", LF);
              break
            }
            if (FF.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return EF.__awaiter(this, void 0, void 0, (function*() {
          let FF;
          for (; this.isOpen;) {
            try {
              FF = yield this.unreliableReader.read();
              const LF = FF.value,
                yF = {
                  offset: 0
                };
              do {
                const FF = VF.decode.number(LF, yF);
                this.events.onmessage({
                  data: LF.subarray(yF.offset, yF.offset + FF)
                }), yF.offset += FF
              } while (yF.offset < LF.length)
            } catch (LF) {
              -1 === LF.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", LF);
              break
            }
            if (FF.done) break
          }
        }))
      }
      sendSeatReservation(FF, LF, yF) {
        const EF = {
            offset: 0
          },
          UF = [];
        VF.encode.string(UF, FF, EF), VF.encode.string(UF, LF, EF), yF && VF.encode.string(UF, yF, EF), this.writer.write(new Uint8Array(UF).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  13364: (FF, LF, yF) => {
    var EF = yF(13370);
    const VF = globalThis.WebSocket || EF;
    LF.WebSocketTransport = class {
      constructor(FF) {
        this.events = FF
      }
      send(FF) {
        this.ws.send(FF)
      }
      sendUnreliable(FF) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(FF, LF) {
        try {
          this.ws = new VF(FF, {
            headers: LF,
            protocols: this.protocols
          })
        } catch (yF) {
          this.ws = new VF(FF, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(FF, LF) {
        this.ws.close(FF, LF)
      }
      get isOpen() {
        return this.ws.readyState === VF.OPEN
      }
    }
  },
  13370: FF => {
    FF.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  13422: (FF, LF, yF) => {
    function EF(FF, LF) {
      LF.headers = FF.headers || {}, LF.statusMessage = FF.statusText, LF.statusCode = FF.status, LF.data = FF.response
    }

    function VF(FF, LF, yF) {
      return new Promise((function(VF, UF) {
        yF = yF || {};
        var ZF, pF, uF, HF = new XMLHttpRequest,
          NF = yF.body,
          rF = yF.headers || {};
        for (ZF in yF.timeout && (HF.timeout = yF.timeout), HF.ontimeout = HF.onerror = function(FF) {
            FF.timeout = "timeout" == FF.type, UF(FF)
          }, HF.onabort = function(FF) {
            FF.aborted = !0, UF(FF)
          }, HF.open(FF, LF.href || LF), HF.onload = function() {
            for (uF = HF.getAllResponseHeaders().trim().split(/[\r\n]+/), EF(HF, HF); pF = uF.shift();) pF = pF.split(": "), HF.headers[pF.shift().toLowerCase()] = pF.join(": ");
            if ((pF = HF.headers["content-type"]) && ~pF.indexOf("application/json")) try {
              HF.data = JSON.parse(HF.data, yF.reviver)
            } catch (FF) {
              return EF(HF, FF), UF(FF)
            }(HF.status >= 400 ? UF : VF)(HF)
          }, typeof FormData < "u" && NF instanceof FormData || NF && "object" == typeof NF && (rF["content-type"] = "application/json", NF = JSON.stringify(NF)), HF.withCredentials = !!yF.withCredentials, rF) HF.setRequestHeader(ZF, rF[ZF]);
        HF.send(NF), yF.signal && yF.signal.addEventListener("abort", (function() {
          HF.abort()
        }))
      }))
    }
    yF.r(LF), yF.d(LF, {
      del: () => uF,
      get: () => UF,
      patch: () => pF,
      post: () => ZF,
      put: () => HF,
      send: () => VF
    });
    var UF = VF.bind(VF, "GET"),
      ZF = VF.bind(VF, "POST"),
      pF = VF.bind(VF, "PATCH"),
      uF = VF.bind(VF, "DELETE"),
      HF = VF.bind(VF, "PUT")
  },
  13414: (FF, LF, yF) => {
    var EF, VF, UF;
    yF.r(LF), yF.d(LF, {
      ALWAYS: () => OL,
      C1: () => wF,
      DECIMAL_FIT: () => YL,
      DECIMAL_ROUND: () => jL,
      Decoder: () => uL,
      Encoder: () => SL,
      FLOAT32_OPTIONS: () => CL,
      NEVER: () => lL,
      Packr: () => DL,
      RESERVE_START_SPACE: () => iL,
      RESET_BUFFER_MODE: () => TL,
      REUSE_BUFFER_MODE: () => xL,
      Unpackr: () => tF,
      addExtension: () => hL,
      clearSource: () => ZL,
      decode: () => AL,
      decodeIter: () => dL,
      encode: () => sL,
      encodeIter: () => Fy,
      isNativeAccelerationEnabled: () => zF,
      mapsAsObjects: () => yy,
      pack: () => oL,
      roundFloat32: () => QL,
      unpack: () => NL,
      unpackMultiple: () => rL,
      useRecords: () => Ly
    });
    try {
      EF = new TextDecoder
    } catch (Ey) {}
    var ZF = 0;
    const pF = [];
    var uF, HF, NF, rF, AF, CF = pF,
      JF = 0,
      GF = {},
      eF = 0,
      bF = 0,
      vF = [],
      QF = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class MF {}
    const wF = new MF;
    wF.name = "MessagePack 0xC1";
    var aF, RF, qF, gF = !1,
      fF = 2;
    try {
      new Function("")
    } catch (Ey) {
      fF = 1 / 0
    }
    class tF {
      constructor(FF) {
        FF && (!1 === FF.useRecords && void 0 === FF.mapsAsObjects && (FF.mapsAsObjects = !0), FF.sequential && !1 !== FF.trusted && (FF.trusted = !0, FF.structures || 0 == FF.useRecords || (FF.structures = [], FF.maxSharedStructures || (FF.maxSharedStructures = 0))), FF.structures ? FF.structures.sharedLength = FF.structures.length : FF.getStructures && ((FF.structures = []).uninitialized = !0, FF.structures.sharedLength = 0), FF.int64AsNumber && (FF.int64AsType = "number")), Object.assign(this, FF)
      }
      unpack(FF, LF) {
        if (VF) return UL((() => (ZL(), this ? this.unpack(FF, LF) : tF.prototype.unpack.call(QF, FF, LF))));
        FF.buffer || FF.constructor !== ArrayBuffer || (FF = "undefined" !== typeof Buffer ? Buffer.from(FF) : new Uint8Array(FF)), "object" === typeof LF ? (UF = LF.end || FF.length, ZF = LF.start || 0) : (ZF = 0, UF = LF > -1 ? LF : FF.length), JF = 0, bF = 0, HF = null, CF = pF, NF = null, VF = FF;
        try {
          AF = FF.dataView || (FF.dataView = new DataView(FF.buffer, FF.byteOffset, FF.byteLength))
        } catch (Ey) {
          if (VF = null, FF instanceof Uint8Array) throw Ey;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (FF && "object" == typeof FF ? FF.constructor.name : typeof FF))
        }
        if (this instanceof tF) {
          if (GF = this, this.structures) return uF = this.structures, XF(LF);
          (!uF || uF.length > 0) && (uF = [])
        } else GF = QF, (!uF || uF.length > 0) && (uF = []);
        return XF(LF)
      }
      unpackMultiple(FF, LF) {
        let yF, EF = 0;
        try {
          gF = !0;
          let VF = FF.length,
            UF = this ? this.unpack(FF, VF) : HL.unpack(FF, VF);
          if (!LF) {
            for (yF = [UF]; ZF < VF;) EF = ZF, yF.push(XF());
            return yF
          }
          if (!1 === LF(UF, EF, ZF)) return;
          for (; ZF < VF;)
            if (EF = ZF, !1 === LF(XF(), EF, ZF)) return
        } catch (Ey) {
          throw Ey.lastPosition = EF, Ey.values = yF, Ey
        } finally {
          gF = !1, ZL()
        }
      }
      _mergeStructures(FF, LF) {
        RF && (FF = RF.call(this, FF)), FF = FF || [], Object.isFrozen(FF) && (FF = FF.map((FF => FF.slice(0))));
        for (let yF = 0, EF = FF.length; yF < EF; yF++) {
          let LF = FF[yF];
          LF && (LF.isShared = !0, yF >= 32 && (LF.highByte = yF - 32 >> 5))
        }
        FF.sharedLength = FF.length;
        for (let yF in LF || [])
          if (yF >= 0) {
            let EF = FF[yF],
              VF = LF[yF];
            VF && (EF && ((FF.restoreStructures || (FF.restoreStructures = []))[yF] = EF), FF[yF] = VF)
          } return this.structures = FF
      }
      decode(FF, LF) {
        return this.unpack(FF, LF)
      }
    }

    function XF(FF) {
      try {
        if (!GF.trusted && !gF) {
          let FF = uF.sharedLength || 0;
          FF < uF.length && (uF.length = FF)
        }
        let LF;
        if (GF.randomAccessStructure && VF[ZF] < 64 && VF[ZF] >= 32 && aF ? (LF = aF(VF, ZF, UF, GF), VF = null, FF && FF.lazy || !LF || (LF = LF.toJSON()), ZF = UF) : LF = PF(), NF && (ZF = NF.postBundlePosition, NF = null), gF && (uF.restoreStructures = null), ZF == UF) uF && uF.restoreStructures && kF(), uF = null, VF = null, rF && (rF = null);
        else {
          if (ZF > UF) throw new Error("Unexpected end of MessagePack data");
          if (!gF) {
            let FF;
            try {
              FF = JSON.stringify(LF, ((FF, LF) => "bigint" === typeof LF ? `${LF}n` : LF)).slice(0, 100)
            } catch (Ey) {
              FF = "(JSON view not available " + Ey + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + FF)
          }
        }
        return LF
      } catch (Ey) {
        throw uF && uF.restoreStructures && kF(), ZL(), (Ey instanceof RangeError || Ey.message.startsWith("Unexpected end of buffer") || ZF > UF) && (Ey.incomplete = !0), Ey
      }
    }

    function kF() {
      for (let FF in uF.restoreStructures) uF[FF] = uF.restoreStructures[FF];
      uF.restoreStructures = null
    }

    function PF() {
      let FF = VF[ZF++];
      if (FF < 160) {
        if (FF < 128) {
          if (FF < 64) return FF;
          {
            let LF = uF[63 & FF] || GF.getStructures && WF()[63 & FF];
            return LF ? (LF.read || (LF.read = IF(LF, 63 & FF)), LF.read()) : FF
          }
        }
        if (FF < 144) {
          if (FF -= 128, GF.mapsAsObjects) {
            let LF = {};
            for (let yF = 0; yF < FF; yF++) {
              let FF = iF();
              "__proto__" === FF && (FF = "__proto_"), LF[FF] = PF()
            }
            return LF
          } {
            let LF = new Map;
            for (let yF = 0; yF < FF; yF++) LF.set(PF(), PF());
            return LF
          }
        } {
          FF -= 144;
          let LF = new Array(FF);
          for (let yF = 0; yF < FF; yF++) LF[yF] = PF();
          return GF.freezeData ? Object.freeze(LF) : LF
        }
      }
      if (FF < 192) {
        let LF = FF - 160;
        if (bF >= ZF) return HF.slice(ZF - eF, (ZF += LF) - eF);
        if (0 == bF && UF < 140) {
          let FF = LF < 16 ? OF(LF) : lF(LF);
          if (null != FF) return FF
        }
        return KF(LF)
      } {
        let LF;
        switch (FF) {
          case 192:
            return null;
          case 193:
            return NF ? (LF = PF(), LF > 0 ? NF[1].slice(NF.position1, NF.position1 += LF) : NF[0].slice(NF.position0, NF.position0 -= LF)) : wF;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (LF = VF[ZF++], void 0 === LF) throw new Error("Unexpected end of buffer");
            return YF(LF);
          case 197:
            return LF = AF.getUint16(ZF), ZF += 2, YF(LF);
          case 198:
            return LF = AF.getUint32(ZF), ZF += 4, YF(LF);
          case 199:
            return xF(VF[ZF++]);
          case 200:
            return LF = AF.getUint16(ZF), ZF += 2, xF(LF);
          case 201:
            return LF = AF.getUint32(ZF), ZF += 4, xF(LF);
          case 202:
            if (LF = AF.getFloat32(ZF), GF.useFloat32 > 2) {
              let FF = pL[(127 & VF[ZF]) << 1 | VF[ZF + 1] >> 7];
              return ZF += 4, (FF * LF + (LF > 0 ? .5 : -.5) | 0) / FF
            }
            return ZF += 4, LF;
          case 203:
            return LF = AF.getFloat64(ZF), ZF += 8, LF;
          case 204:
            return VF[ZF++];
          case 205:
            return LF = AF.getUint16(ZF), ZF += 2, LF;
          case 206:
            return LF = AF.getUint32(ZF), ZF += 4, LF;
          case 207:
            return "number" === GF.int64AsType ? (LF = 4294967296 * AF.getUint32(ZF), LF += AF.getUint32(ZF + 4)) : "string" === GF.int64AsType ? LF = AF.getBigUint64(ZF).toString() : "auto" === GF.int64AsType ? (LF = AF.getBigUint64(ZF), LF <= BigInt(2) << BigInt(52) && (LF = Number(LF))) : LF = AF.getBigUint64(ZF), ZF += 8, LF;
          case 208:
            return AF.getInt8(ZF++);
          case 209:
            return LF = AF.getInt16(ZF), ZF += 2, LF;
          case 210:
            return LF = AF.getInt32(ZF), ZF += 4, LF;
          case 211:
            return "number" === GF.int64AsType ? (LF = 4294967296 * AF.getInt32(ZF), LF += AF.getUint32(ZF + 4)) : "string" === GF.int64AsType ? LF = AF.getBigInt64(ZF).toString() : "auto" === GF.int64AsType ? (LF = AF.getBigInt64(ZF), LF >= BigInt(-2) << BigInt(52) && LF <= BigInt(2) << BigInt(52) && (LF = Number(LF))) : LF = AF.getBigInt64(ZF), ZF += 8, LF;
          case 212:
            if (LF = VF[ZF++], 114 == LF) return FL(63 & VF[ZF++]);
            {
              let FF = vF[LF];
              if (FF) return FF.read ? (ZF++, FF.read(PF())) : FF.noBuffer ? (ZF++, FF()) : FF(VF.subarray(ZF, ++ZF));
              throw new Error("Unknown extension " + LF)
            }
          case 213:
            return LF = VF[ZF], 114 == LF ? (ZF++, FL(63 & VF[ZF++], VF[ZF++])) : xF(2);
          case 214:
            return xF(4);
          case 215:
            return xF(8);
          case 216:
            return xF(16);
          case 217:
            return LF = VF[ZF++], bF >= ZF ? HF.slice(ZF - eF, (ZF += LF) - eF) : cF(LF);
          case 218:
            return LF = AF.getUint16(ZF), bF >= (ZF += 2) ? HF.slice(ZF - eF, (ZF += LF) - eF) : mF(LF);
          case 219:
            return LF = AF.getUint32(ZF), bF >= (ZF += 4) ? HF.slice(ZF - eF, (ZF += LF) - eF) : hF(LF);
          case 220:
            return LF = AF.getUint16(ZF), ZF += 2, oF(LF);
          case 221:
            return LF = AF.getUint32(ZF), ZF += 4, oF(LF);
          case 222:
            return LF = AF.getUint16(ZF), ZF += 2, sF(LF);
          case 223:
            return LF = AF.getUint32(ZF), ZF += 4, sF(LF);
          default:
            if (FF >= 224) return FF - 256;
            if (void 0 === FF) {
              let FF = new Error("Unexpected end of MessagePack data");
              throw FF.incomplete = !0, FF
            }
            throw new Error("Unknown MessagePack token " + FF)
        }
      }
    }
    const nF = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function IF(FF, LF) {
      function yF() {
        if (yF.count++ > fF) {
          let yF = FF.read = new Function("r", "return function(){return " + (GF.freezeData ? "Object.freeze" : "") + "({" + FF.map((FF => "__proto__" === FF ? "__proto_:r()" : nF.test(FF) ? FF + ":r()" : "[" + JSON.stringify(FF) + "]:r()")).join(",") + "})}")(PF);
          return 0 === FF.highByte && (FF.read = DF(LF, FF.read)), yF()
        }
        let EF = {};
        for (let LF = 0, yF = FF.length; LF < yF; LF++) {
          let yF = FF[LF];
          "__proto__" === yF && (yF = "__proto_"), EF[yF] = PF()
        }
        return GF.freezeData ? Object.freeze(EF) : EF
      }
      return yF.count = 0, 0 === FF.highByte ? DF(LF, yF) : yF
    }
    const DF = (FF, LF) => function() {
      let yF = VF[ZF++];
      if (0 === yF) return LF();
      let EF = FF < 32 ? -(FF + (yF << 5)) : FF + (yF << 5),
        UF = uF[EF] || WF()[EF];
      if (!UF) throw new Error("Record id is not defined for " + EF);
      return UF.read || (UF.read = IF(UF, FF)), UF.read()
    };

    function WF() {
      let FF = UL((() => (VF = null, GF.getStructures())));
      return uF = GF._mergeStructures(FF, uF)
    }
    var KF = BF,
      cF = BF,
      mF = BF,
      hF = BF;
    let zF = !1;

    function BF(FF) {
      let LF;
      if (FF < 16 && (LF = OF(FF))) return LF;
      if (FF > 64 && EF) return EF.decode(VF.subarray(ZF, ZF += FF));
      const yF = ZF + FF,
        UF = [];
      for (LF = ""; ZF < yF;) {
        const FF = VF[ZF++];
        if (0 === (128 & FF)) UF.push(FF);
        else if (192 === (224 & FF)) {
          const LF = 63 & VF[ZF++];
          UF.push((31 & FF) << 6 | LF)
        } else if (224 === (240 & FF)) {
          const LF = 63 & VF[ZF++],
            yF = 63 & VF[ZF++];
          UF.push((31 & FF) << 12 | LF << 6 | yF)
        } else if (240 === (248 & FF)) {
          let LF = (7 & FF) << 18 | (63 & VF[ZF++]) << 12 | (63 & VF[ZF++]) << 6 | 63 & VF[ZF++];
          LF > 65535 && (LF -= 65536, UF.push(LF >>> 10 & 1023 | 55296), LF = 56320 | 1023 & LF), UF.push(LF)
        } else UF.push(FF);
        UF.length >= 4096 && (LF += SF.apply(String, UF), UF.length = 0)
      }
      return UF.length > 0 && (LF += SF.apply(String, UF)), LF
    }

    function oF(FF) {
      let LF = new Array(FF);
      for (let yF = 0; yF < FF; yF++) LF[yF] = PF();
      return GF.freezeData ? Object.freeze(LF) : LF
    }

    function sF(FF) {
      if (GF.mapsAsObjects) {
        let LF = {};
        for (let yF = 0; yF < FF; yF++) {
          let FF = iF();
          "__proto__" === FF && (FF = "__proto_"), LF[FF] = PF()
        }
        return LF
      } {
        let LF = new Map;
        for (let yF = 0; yF < FF; yF++) LF.set(PF(), PF());
        return LF
      }
    }
    var SF = String.fromCharCode;

    function lF(FF) {
      let LF = ZF,
        yF = new Array(FF);
      for (let EF = 0; EF < FF; EF++) {
        const FF = VF[ZF++];
        if ((128 & FF) > 0) return void(ZF = LF);
        yF[EF] = FF
      }
      return SF.apply(String, yF)
    }

    function OF(FF) {
      if (FF < 4) {
        if (FF < 2) {
          if (0 === FF) return "";
          {
            let FF = VF[ZF++];
            return (128 & FF) > 1 ? void(ZF -= 1) : SF(FF)
          }
        } {
          let LF = VF[ZF++],
            yF = VF[ZF++];
          if ((128 & LF) > 0 || (128 & yF) > 0) return void(ZF -= 2);
          if (FF < 3) return SF(LF, yF);
          let EF = VF[ZF++];
          return (128 & EF) > 0 ? void(ZF -= 3) : SF(LF, yF, EF)
        }
      } {
        let LF = VF[ZF++],
          yF = VF[ZF++],
          EF = VF[ZF++],
          UF = VF[ZF++];
        if ((128 & LF) > 0 || (128 & yF) > 0 || (128 & EF) > 0 || (128 & UF) > 0) return void(ZF -= 4);
        if (FF < 6) {
          if (4 === FF) return SF(LF, yF, EF, UF);
          {
            let FF = VF[ZF++];
            return (128 & FF) > 0 ? void(ZF -= 5) : SF(LF, yF, EF, UF, FF)
          }
        }
        if (FF < 8) {
          let pF = VF[ZF++],
            uF = VF[ZF++];
          if ((128 & pF) > 0 || (128 & uF) > 0) return void(ZF -= 6);
          if (FF < 7) return SF(LF, yF, EF, UF, pF, uF);
          let HF = VF[ZF++];
          return (128 & HF) > 0 ? void(ZF -= 7) : SF(LF, yF, EF, UF, pF, uF, HF)
        } {
          let pF = VF[ZF++],
            uF = VF[ZF++],
            HF = VF[ZF++],
            NF = VF[ZF++];
          if ((128 & pF) > 0 || (128 & uF) > 0 || (128 & HF) > 0 || (128 & NF) > 0) return void(ZF -= 8);
          if (FF < 10) {
            if (8 === FF) return SF(LF, yF, EF, UF, pF, uF, HF, NF);
            {
              let FF = VF[ZF++];
              return (128 & FF) > 0 ? void(ZF -= 9) : SF(LF, yF, EF, UF, pF, uF, HF, NF, FF)
            }
          }
          if (FF < 12) {
            let rF = VF[ZF++],
              AF = VF[ZF++];
            if ((128 & rF) > 0 || (128 & AF) > 0) return void(ZF -= 10);
            if (FF < 11) return SF(LF, yF, EF, UF, pF, uF, HF, NF, rF, AF);
            let CF = VF[ZF++];
            return (128 & CF) > 0 ? void(ZF -= 11) : SF(LF, yF, EF, UF, pF, uF, HF, NF, rF, AF, CF)
          } {
            let rF = VF[ZF++],
              AF = VF[ZF++],
              CF = VF[ZF++],
              JF = VF[ZF++];
            if ((128 & rF) > 0 || (128 & AF) > 0 || (128 & CF) > 0 || (128 & JF) > 0) return void(ZF -= 12);
            if (FF < 14) {
              if (12 === FF) return SF(LF, yF, EF, UF, pF, uF, HF, NF, rF, AF, CF, JF);
              {
                let FF = VF[ZF++];
                return (128 & FF) > 0 ? void(ZF -= 13) : SF(LF, yF, EF, UF, pF, uF, HF, NF, rF, AF, CF, JF, FF)
              }
            } {
              let GF = VF[ZF++],
                eF = VF[ZF++];
              if ((128 & GF) > 0 || (128 & eF) > 0) return void(ZF -= 14);
              if (FF < 15) return SF(LF, yF, EF, UF, pF, uF, HF, NF, rF, AF, CF, JF, GF, eF);
              let bF = VF[ZF++];
              return (128 & bF) > 0 ? void(ZF -= 15) : SF(LF, yF, EF, UF, pF, uF, HF, NF, rF, AF, CF, JF, GF, eF, bF)
            }
          }
        }
      }
    }

    function jF() {
      let FF, LF = VF[ZF++];
      if (LF < 192) FF = LF - 160;
      else switch (LF) {
        case 217:
          FF = VF[ZF++];
          break;
        case 218:
          FF = AF.getUint16(ZF), ZF += 2;
          break;
        case 219:
          FF = AF.getUint32(ZF), ZF += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return BF(FF)
    }

    function YF(FF) {
      return GF.copyBuffers ? Uint8Array.prototype.slice.call(VF, ZF, ZF += FF) : VF.subarray(ZF, ZF += FF)
    }

    function xF(FF) {
      let LF = VF[ZF++];
      if (vF[LF]) {
        let yF;
        return vF[LF](VF.subarray(ZF, yF = ZF += FF), (FF => {
          ZF = FF;
          try {
            return PF()
          } finally {
            ZF = yF
          }
        }))
      }
      throw new Error("Unknown extension type " + LF)
    }
    var TF = new Array(4096);

    function iF() {
      let FF = VF[ZF++];
      if (!(FF >= 160 && FF < 192)) return ZF--, dF(PF());
      if (FF -= 160, bF >= ZF) return HF.slice(ZF - eF, (ZF += FF) - eF);
      if (!(0 == bF && UF < 180)) return KF(FF);
      let LF, yF = 4095 & (FF << 5 ^ (FF > 1 ? AF.getUint16(ZF) : FF > 0 ? VF[ZF] : 0)),
        EF = TF[yF],
        pF = ZF,
        uF = ZF + FF - 3,
        NF = 0;
      if (EF && EF.bytes == FF) {
        for (; pF < uF;) {
          if (LF = AF.getUint32(pF), LF != EF[NF++]) {
            pF = 1879048192;
            break
          }
          pF += 4
        }
        for (uF += 3; pF < uF;)
          if (LF = VF[pF++], LF != EF[NF++]) {
            pF = 1879048192;
            break
          } if (pF === uF) return ZF = pF, EF.string;
        uF -= 3, pF = ZF
      }
      for (EF = [], TF[yF] = EF, EF.bytes = FF; pF < uF;) LF = AF.getUint32(pF), EF.push(LF), pF += 4;
      for (uF += 3; pF < uF;) LF = VF[pF++], EF.push(LF);
      let rF = FF < 16 ? OF(FF) : lF(FF);
      return EF.string = null != rF ? rF : KF(FF)
    }

    function dF(FF) {
      if ("string" === typeof FF) return FF;
      if ("number" === typeof FF || "boolean" === typeof FF || "bigint" === typeof FF) return FF.toString();
      if (null == FF) return FF + "";
      if (GF.allowArraysInMapKeys && Array.isArray(FF) && FF.flat().every((FF => ["string", "number", "boolean", "bigint"].includes(typeof FF)))) return FF.flat().toString();
      throw new Error("Invalid property type for record: " + typeof FF)
    }
    const FL = (FF, LF) => {
      let yF = PF().map(dF),
        EF = FF;
      void 0 !== LF && (FF = FF < 32 ? -((LF << 5) + FF) : (LF << 5) + FF, yF.highByte = LF);
      let VF = uF[FF];
      return VF && (VF.isShared || gF) && ((uF.restoreStructures || (uF.restoreStructures = []))[FF] = VF), uF[FF] = yF, yF.read = IF(yF, EF), yF.read()
    };
    vF[0] = () => {}, vF[0].noBuffer = !0, vF[66] = FF => {
      let LF = FF.length,
        yF = BigInt(128 & FF[0] ? FF[0] - 256 : FF[0]);
      for (let EF = 1; EF < LF; EF++) yF <<= BigInt(8), yF += BigInt(FF[EF]);
      return yF
    };
    let LL = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    vF[101] = () => {
      let FF = PF();
      return (LL[FF[0]] || Error)(FF[1], {
        cause: FF[2]
      })
    }, vF[105] = FF => {
      if (!1 === GF.structuredClone) throw new Error("Structured clone extension is disabled");
      let LF = AF.getUint32(ZF - 4);
      rF || (rF = new Map);
      let yF, EF = VF[ZF];
      yF = EF >= 144 && EF < 160 || 220 == EF || 221 == EF ? [] : {};
      let UF = {
        target: yF
      };
      rF.set(LF, UF);
      let pF = PF();
      return UF.used ? Object.assign(yF, pF) : (UF.target = pF, pF)
    }, vF[112] = FF => {
      if (!1 === GF.structuredClone) throw new Error("Structured clone extension is disabled");
      let LF = AF.getUint32(ZF - 4),
        yF = rF.get(LF);
      return yF.used = !0, yF.target
    }, vF[115] = () => new Set(PF());
    const yL = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((FF => FF + "Array"));
    let EL = "object" === typeof globalThis ? globalThis : window;
    vF[116] = FF => {
      let LF = FF[0],
        yF = yL[LF];
      if (!yF) {
        if (16 === LF) {
          let LF = new ArrayBuffer(FF.length - 1);
          return new Uint8Array(LF).set(FF.subarray(1)), LF
        }
        throw new Error("Could not find typed array for code " + LF)
      }
      return new EL[yF](Uint8Array.prototype.slice.call(FF, 1).buffer)
    }, vF[120] = () => {
      let FF = PF();
      return new RegExp(FF[0], FF[1])
    };
    const VL = [];

    function UL(FF) {
      qF && qF();
      let LF = UF,
        yF = ZF,
        EF = JF,
        pF = eF,
        vF = bF,
        QF = HF,
        MF = CF,
        wF = rF,
        aF = NF,
        RF = new Uint8Array(VF.slice(0, UF)),
        fF = uF,
        tF = uF.slice(0, uF.length),
        XF = GF,
        kF = gF,
        PF = FF();
      return UF = LF, ZF = yF, JF = EF, eF = pF, bF = vF, HF = QF, CF = MF, rF = wF, NF = aF, VF = RF, gF = kF, (uF = fF).splice(0, uF.length, ...tF), GF = XF, AF = new DataView(VF.buffer, VF.byteOffset, VF.byteLength), PF
    }

    function ZL() {
      VF = null, rF = null, uF = null
    }
    vF[98] = FF => {
      let LF = (FF[0] << 24) + (FF[1] << 16) + (FF[2] << 8) + FF[3],
        yF = ZF;
      return ZF += LF - FF.length, NF = VL, (NF = [jF(), jF()]).position0 = 0, NF.position1 = 0, NF.postBundlePosition = ZF, ZF = yF, PF()
    }, vF[255] = FF => 4 == FF.length ? new Date(1e3 * (16777216 * FF[0] + (FF[1] << 16) + (FF[2] << 8) + FF[3])) : 8 == FF.length ? new Date(((FF[0] << 22) + (FF[1] << 14) + (FF[2] << 6) + (FF[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & FF[3]) + 16777216 * FF[4] + (FF[5] << 16) + (FF[6] << 8) + FF[7])) : 12 == FF.length ? new Date(((FF[0] << 24) + (FF[1] << 16) + (FF[2] << 8) + FF[3]) / 1e6 + 1e3 * ((128 & FF[4] ? -281474976710656 : 0) + 1099511627776 * FF[6] + 4294967296 * FF[7] + 16777216 * FF[8] + (FF[9] << 16) + (FF[10] << 8) + FF[11])) : new Date("invalid");
    const pL = new Array(147);
    for (let Vy = 0; Vy < 256; Vy++) pL[Vy] = +("1e" + Math.floor(45.15 - .30103 * Vy));
    const uL = tF;
    var HL = new tF({
      useRecords: !1
    });
    const NL = HL.unpack,
      rL = HL.unpackMultiple,
      AL = HL.unpack,
      CL = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let JL, GL, eL, bL = new Float32Array(1),
      vL = new Uint8Array(bL.buffer, 0, 4);

    function QL(FF) {
      bL[0] = FF;
      let LF = pL[(127 & vL[3]) << 1 | vL[2] >> 7];
      return (LF * FF + (FF > 0 ? .5 : -.5) | 0) / LF
    }
    try {
      JL = new TextEncoder
    } catch (Ey) {}
    const ML = "undefined" !== typeof Buffer,
      wL = ML ? function(FF) {
        return Buffer.allocUnsafeSlow(FF)
      } : Uint8Array,
      aL = ML ? Buffer : Uint8Array,
      RL = ML ? 4294967296 : 2144337920;
    let qL, gL, fL, tL, XL, kL = 0,
      PL = null;
    const nL = /[\u0080-\uFFFF]/,
      IL = Symbol("record-id");
    class DL extends tF {
      constructor(FF) {
        let LF, yF, EF, VF;
        super(FF), this.offset = 0;
        let UF = aL.prototype.utf8Write ? function(FF, LF) {
            return qL.utf8Write(FF, LF, qL.byteLength - LF)
          } : !(!JL || !JL.encodeInto) && function(FF, LF) {
            return JL.encodeInto(FF, qL.subarray(LF)).written
          },
          ZF = this;
        FF || (FF = {});
        let pF = FF && FF.sequential,
          uF = FF.structures || FF.saveStructures,
          HF = FF.maxSharedStructures;
        if (null == HF && (HF = uF ? 32 : 0), HF > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        FF.structuredClone && void 0 == FF.moreTypes && (this.moreTypes = !0);
        let NF = FF.maxOwnStructures;
        null == NF && (NF = uF ? 32 : 64), this.structures || 0 == FF.useRecords || (this.structures = []);
        let rF = HF > 32 || NF + HF > 64,
          AF = HF + 64,
          CF = HF + NF + 64;
        if (CF > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let JF = [],
          GF = 0,
          eF = 0;
        this.pack = this.encode = function(FF, UF) {
          if (qL || (qL = new wL(8192), fL = qL.dataView || (qL.dataView = new DataView(qL.buffer, 0, 8192)), kL = 0), tL = qL.length - 10, tL - kL < 2048 ? (qL = new wL(qL.length), fL = qL.dataView || (qL.dataView = new DataView(qL.buffer, 0, qL.length)), tL = qL.length - 10, kL = 0) : kL = kL + 7 & 2147483640, LF = kL, UF & iL && (kL += 255 & UF), VF = ZF.structuredClone ? new Map : null, ZF.bundleStrings && "string" !== typeof FF ? (PL = [], PL.size = 1 / 0) : PL = null, EF = ZF.structures, EF) {
            EF.uninitialized && (EF = ZF._mergeStructures(ZF.getStructures()));
            let FF = EF.sharedLength || 0;
            if (FF > HF) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + EF.sharedLength);
            if (!EF.transitions) {
              EF.transitions = Object.create(null);
              for (let LF = 0; LF < FF; LF++) {
                let FF = EF[LF];
                if (!FF) continue;
                let yF, VF = EF.transitions;
                for (let LF = 0, EF = FF.length; LF < EF; LF++) {
                  let EF = FF[LF];
                  yF = VF[EF], yF || (yF = VF[EF] = Object.create(null)), VF = yF
                }
                VF[IL] = LF + 64
              }
              this.lastNamedStructuresLength = FF
            }
            pF || (EF.nextId = FF + 64)
          }
          let uF;
          yF && (yF = !1);
          try {
            ZF.randomAccessStructure && FF && FF.constructor && FF.constructor === Object ? tF(FF) : QF(FF);
            let yF = PL;
            if (PL && mL(LF, QF, 0), VF && VF.idsToInsert) {
              let FF = VF.idsToInsert.sort(((FF, LF) => FF.offset > LF.offset ? 1 : -1)),
                EF = FF.length,
                UF = -1;
              for (; yF && EF > 0;) {
                let VF = FF[--EF].offset + LF;
                VF < yF.stringsPosition + LF && -1 === UF && (UF = 0), VF > yF.position + LF ? UF >= 0 && (UF += 6) : (UF >= 0 && (fL.setUint32(yF.position + LF, fL.getUint32(yF.position + LF) + UF), UF = -1), yF = yF.previous, EF++)
              }
              UF >= 0 && yF && fL.setUint32(yF.position + LF, fL.getUint32(yF.position + LF) + UF), kL += 6 * FF.length, kL > tL && qF(kL), ZF.offset = kL;
              let pF = function(FF, LF) {
                let yF, EF = 6 * LF.length,
                  VF = FF.length - EF;
                for (; yF = LF.pop();) {
                  let LF = yF.offset,
                    UF = yF.id;
                  FF.copyWithin(LF + EF, LF, VF), EF -= 6;
                  let ZF = LF + EF;
                  FF[ZF++] = 214, FF[ZF++] = 105, FF[ZF++] = UF >> 24, FF[ZF++] = UF >> 16 & 255, FF[ZF++] = UF >> 8 & 255, FF[ZF++] = 255 & UF, VF = LF
                }
                return FF
              }(qL.subarray(LF, kL), FF);
              return VF = null, pF
            }
            return ZF.offset = kL, UF & xL ? (qL.start = LF, qL.end = kL, qL) : qL.subarray(LF, kL)
          } catch (Ey) {
            throw uF = Ey, Ey
          } finally {
            if (EF && (bF(), yF && ZF.saveStructures)) {
              let yF = EF.sharedLength || 0,
                VF = qL.subarray(LF, kL),
                pF = zL(EF, ZF);
              if (!uF) return !1 === ZF.saveStructures(pF, pF.isCompatible) ? ZF.pack(FF, UF) : (ZF.lastNamedStructuresLength = yF, qL.length > 1073741824 && (qL = null), VF)
            }
            qL.length > 1073741824 && (qL = null), UF & TL && (kL = LF)
          }
        };
        const bF = () => {
            eF < 10 && eF++;
            let FF = EF.sharedLength || 0;
            if (EF.length > FF && !pF && (EF.length = FF), GF > 1e4) EF.transitions = null, eF = 0, GF = 0, JF.length > 0 && (JF = []);
            else if (JF.length > 0 && !pF) {
              for (let FF = 0, LF = JF.length; FF < LF; FF++) JF[FF][IL] = 0;
              JF = []
            }
          },
          vF = FF => {
            var LF = FF.length;
            LF < 16 ? qL[kL++] = 144 | LF : LF < 65536 ? (qL[kL++] = 220, qL[kL++] = LF >> 8, qL[kL++] = 255 & LF) : (qL[kL++] = 221, fL.setUint32(kL, LF), kL += 4);
            for (let yF = 0; yF < LF; yF++) QF(FF[yF])
          },
          QF = FF => {
            kL > tL && (qL = qF(kL));
            var yF, EF = typeof FF;
            if ("string" === EF) {
              let EF, VF = FF.length;
              if (PL && VF >= 4 && VF < 4096) {
                if ((PL.size += VF) > 21760) {
                  let FF, yF, EF = (PL[0] ? 3 * PL[0].length + PL[1].length : 0) + 10;
                  kL + EF > tL && (qL = qF(kL + EF)), PL.position ? (yF = PL, qL[kL] = 200, kL += 3, qL[kL++] = 98, FF = kL - LF, kL += 4, mL(LF, QF, 0), fL.setUint16(FF + LF - 3, kL - LF - FF)) : (qL[kL++] = 214, qL[kL++] = 98, FF = kL - LF, kL += 4), PL = ["", ""], PL.previous = yF, PL.size = 0, PL.position = FF
                }
                let yF = nL.test(FF);
                return PL[yF ? 0 : 1] += FF, qL[kL++] = 193, void QF(yF ? -VF : VF)
              }
              EF = VF < 32 ? 1 : VF < 256 ? 2 : VF < 65536 ? 3 : 5;
              let ZF = 3 * VF;
              if (kL + ZF > tL && (qL = qF(kL + ZF)), VF < 64 || !UF) {
                let LF, UF, ZF, pF = kL + EF;
                for (LF = 0; LF < VF; LF++) UF = FF.charCodeAt(LF), UF < 128 ? qL[pF++] = UF : UF < 2048 ? (qL[pF++] = UF >> 6 | 192, qL[pF++] = 63 & UF | 128) : 55296 === (64512 & UF) && 56320 === (64512 & (ZF = FF.charCodeAt(LF + 1))) ? (UF = 65536 + ((1023 & UF) << 10) + (1023 & ZF), LF++, qL[pF++] = UF >> 18 | 240, qL[pF++] = UF >> 12 & 63 | 128, qL[pF++] = UF >> 6 & 63 | 128, qL[pF++] = 63 & UF | 128) : (qL[pF++] = UF >> 12 | 224, qL[pF++] = UF >> 6 & 63 | 128, qL[pF++] = 63 & UF | 128);
                yF = pF - kL - EF
              } else yF = UF(FF, kL + EF);
              yF < 32 ? qL[kL++] = 160 | yF : yF < 256 ? (EF < 2 && qL.copyWithin(kL + 2, kL + 1, kL + 1 + yF), qL[kL++] = 217, qL[kL++] = yF) : yF < 65536 ? (EF < 3 && qL.copyWithin(kL + 3, kL + 2, kL + 2 + yF), qL[kL++] = 218, qL[kL++] = yF >> 8, qL[kL++] = 255 & yF) : (EF < 5 && qL.copyWithin(kL + 5, kL + 3, kL + 3 + yF), qL[kL++] = 219, fL.setUint32(kL, yF), kL += 4), kL += yF
            } else if ("number" === EF)
              if (FF >>> 0 === FF) FF < 32 || FF < 128 && !1 === this.useRecords || FF < 64 && !this.randomAccessStructure ? qL[kL++] = FF : FF < 256 ? (qL[kL++] = 204, qL[kL++] = FF) : FF < 65536 ? (qL[kL++] = 205, qL[kL++] = FF >> 8, qL[kL++] = 255 & FF) : (qL[kL++] = 206, fL.setUint32(kL, FF), kL += 4);
              else if ((FF | 0) === FF) FF >= -32 ? qL[kL++] = 256 + FF : FF >= -128 ? (qL[kL++] = 208, qL[kL++] = FF + 256) : FF >= -32768 ? (qL[kL++] = 209, fL.setInt16(kL, FF), kL += 2) : (qL[kL++] = 210, fL.setInt32(kL, FF), kL += 4);
            else {
              let LF;
              if ((LF = this.useFloat32) > 0 && FF < 4294967296 && FF >= -2147483648) {
                let yF;
                if (qL[kL++] = 202, fL.setFloat32(kL, FF), LF < 4 || ((yF = FF * pL[(127 & qL[kL]) << 1 | qL[kL + 1] >> 7]) | 0) === yF) return void(kL += 4);
                kL--
              }
              qL[kL++] = 203, fL.setFloat64(kL, FF), kL += 8
            } else if ("object" === EF || "function" === EF)
              if (FF) {
                if (VF) {
                  let yF = VF.get(FF);
                  if (yF) {
                    if (!yF.id) {
                      let FF = VF.idsToInsert || (VF.idsToInsert = []);
                      yF.id = FF.push(yF)
                    }
                    return qL[kL++] = 214, qL[kL++] = 112, fL.setUint32(kL, yF.id), void(kL += 4)
                  }
                  VF.set(FF, {
                    offset: kL - LF
                  })
                }
                let UF = FF.constructor;
                if (UF === Object) RF(FF);
                else if (UF === Array) vF(FF);
                else if (UF === Map)
                  if (this.mapAsEmptyObject) qL[kL++] = 128;
                  else {
                    (yF = FF.size) < 16 ? qL[kL++] = 128 | yF : yF < 65536 ? (qL[kL++] = 222, qL[kL++] = yF >> 8, qL[kL++] = 255 & yF) : (qL[kL++] = 223, fL.setUint32(kL, yF), kL += 4);
                    for (let [LF, yF] of FF) QF(LF), QF(yF)
                  }
                else {
                  for (let LF = 0, yF = GL.length; LF < yF; LF++) {
                    if (FF instanceof eL[LF]) {
                      let yF = GL[LF];
                      if (yF.write) {
                        yF.type && (qL[kL++] = 212, qL[kL++] = yF.type, qL[kL++] = 0);
                        let LF = yF.write.call(this, FF);
                        return void(LF === FF ? Array.isArray(FF) ? vF(FF) : RF(FF) : QF(LF))
                      }
                      let EF, VF = qL,
                        UF = fL,
                        ZF = kL;
                      qL = null;
                      try {
                        EF = yF.pack.call(this, FF, (FF => (qL = VF, VF = null, kL += FF, kL > tL && qF(kL), {
                          target: qL,
                          targetView: fL,
                          position: kL - FF
                        })), QF)
                      } finally {
                        VF && (qL = VF, fL = UF, kL = ZF, tL = qL.length - 10)
                      }
                      return void(EF && (EF.length + kL > tL && qF(EF.length + kL), kL = cL(EF, qL, kL, yF.type)))
                    }
                  }
                  if (Array.isArray(FF)) vF(FF);
                  else {
                    if (FF.toJSON) {
                      const LF = FF.toJSON();
                      if (LF !== FF) return QF(LF)
                    }
                    if ("function" === EF) return QF(this.writeFunction && this.writeFunction(FF));
                    RF(FF)
                  }
                }
              } else qL[kL++] = 192;
            else if ("boolean" === EF) qL[kL++] = FF ? 195 : 194;
            else if ("bigint" === EF) {
              if (FF < BigInt(1) << BigInt(63) && FF >= -(BigInt(1) << BigInt(63))) qL[kL++] = 211, fL.setBigInt64(kL, FF);
              else if (FF < BigInt(1) << BigInt(64) && FF > 0) qL[kL++] = 207, fL.setBigUint64(kL, FF);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return QF(FF.toString());
                  if (this.useBigIntExtension && FF < BigInt(2) ** BigInt(1023) && FF > -(BigInt(2) ** BigInt(1023))) {
                    qL[kL++] = 199, kL++, qL[kL++] = 66;
                    let LF, yF = [];
                    do {
                      let EF = FF & BigInt(255);
                      LF = (EF & BigInt(128)) === (FF < BigInt(0) ? BigInt(128) : BigInt(0)), yF.push(EF), FF >>= BigInt(8)
                    } while (FF !== BigInt(0) && FF !== BigInt(-1) || !LF);
                    qL[kL - 2] = yF.length;
                    for (let FF = yF.length; FF > 0;) qL[kL++] = Number(yF[--FF]);
                    return
                  }
                  throw new RangeError(FF + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                qL[kL++] = 203, fL.setFloat64(kL, Number(FF))
              }
              kL += 8
            } else {
              if ("undefined" !== EF) throw new Error("Unknown type: " + EF);
              this.encodeUndefinedAsNil ? qL[kL++] = 192 : (qL[kL++] = 212, qL[kL++] = 0, qL[kL++] = 0)
            }
          },
          MF = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? FF => {
            let LF;
            if (this.skipValues) {
              LF = [];
              for (let yF in FF) "function" === typeof FF.hasOwnProperty && !FF.hasOwnProperty(yF) || this.skipValues.includes(FF[yF]) || LF.push(yF)
            } else LF = Object.keys(FF);
            let yF, EF = LF.length;
            if (EF < 16 ? qL[kL++] = 128 | EF : EF < 65536 ? (qL[kL++] = 222, qL[kL++] = EF >> 8, qL[kL++] = 255 & EF) : (qL[kL++] = 223, fL.setUint32(kL, EF), kL += 4), this.coercibleKeyAsNumber)
              for (let VF = 0; VF < EF; VF++) {
                yF = LF[VF];
                let EF = Number(yF);
                QF(isNaN(EF) ? yF : EF), QF(FF[yF])
              } else
                for (let VF = 0; VF < EF; VF++) QF(yF = LF[VF]), QF(FF[yF])
          } : FF => {
            qL[kL++] = 222;
            let yF = kL - LF;
            kL += 2;
            let EF = 0;
            for (let LF in FF)("function" !== typeof FF.hasOwnProperty || FF.hasOwnProperty(LF)) && (QF(LF), QF(FF[LF]), EF++);
            if (EF > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            qL[yF++ + LF] = EF >> 8, qL[yF + LF] = 255 & EF
          },
          wF = !1 === this.useRecords ? MF : FF.progressiveRecords && !rF ? FF => {
            let yF, VF, UF = EF.transitions || (EF.transitions = Object.create(null)),
              ZF = kL++ - LF;
            for (let pF in FF)
              if ("function" !== typeof FF.hasOwnProperty || FF.hasOwnProperty(pF)) {
                if (yF = UF[pF], yF) UF = yF;
                else {
                  let uF = Object.keys(FF),
                    HF = UF;
                  UF = EF.transitions;
                  let NF = 0;
                  for (let FF = 0, LF = uF.length; FF < LF; FF++) {
                    let LF = uF[FF];
                    yF = UF[LF], yF || (yF = UF[LF] = Object.create(null), NF++), UF = yF
                  }
                  ZF + LF + 1 == kL ? (kL--, gF(UF, uF, NF)) : fF(UF, uF, ZF, NF), VF = !0, UF = HF[pF]
                }
                QF(FF[pF])
              } if (!VF) {
              let yF = UF[IL];
              yF ? qL[ZF + LF] = yF : fF(UF, Object.keys(FF), ZF, 0)
            }
          } : FF => {
            let LF, yF = EF.transitions || (EF.transitions = Object.create(null)),
              VF = 0;
            for (let EF in FF)("function" !== typeof FF.hasOwnProperty || FF.hasOwnProperty(EF)) && (LF = yF[EF], LF || (LF = yF[EF] = Object.create(null), VF++), yF = LF);
            let UF = yF[IL];
            UF ? UF >= 96 && rF ? (qL[kL++] = 96 + (31 & (UF -= 96)), qL[kL++] = UF >> 5) : qL[kL++] = UF : gF(yF, yF.__keys__ || Object.keys(FF), VF);
            for (let EF in FF)("function" !== typeof FF.hasOwnProperty || FF.hasOwnProperty(EF)) && QF(FF[EF])
          },
          aF = "function" == typeof this.useRecords && this.useRecords,
          RF = aF ? FF => {
            aF(FF) ? wF(FF) : MF(FF)
          } : wF,
          qF = FF => {
            let yF;
            if (FF > 16777216) {
              if (FF - LF > RL) throw new Error("Packed buffer would be larger than maximum buffer size");
              yF = Math.min(RL, 4096 * Math.round(Math.max((FF - LF) * (FF > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else yF = 1 + (Math.max(FF - LF << 2, qL.length - 1) >> 12) << 12;
            let EF = new wL(yF);
            return fL = EF.dataView || (EF.dataView = new DataView(EF.buffer, 0, yF)), FF = Math.min(FF, qL.length), qL.copy ? qL.copy(EF, 0, LF, FF) : EF.set(qL.slice(LF, FF)), kL -= LF, LF = 0, tL = EF.length - 10, qL = EF
          },
          gF = (FF, LF, VF) => {
            let UF = EF.nextId;
            UF || (UF = 64), UF < AF && this.shouldShareStructure && !this.shouldShareStructure(LF) ? (UF = EF.nextOwnId, UF < CF || (UF = AF), EF.nextOwnId = UF + 1) : (UF >= CF && (UF = AF), EF.nextId = UF + 1);
            let ZF = LF.highByte = UF >= 96 && rF ? UF - 96 >> 5 : -1;
            FF[IL] = UF, FF.__keys__ = LF, EF[UF - 64] = LF, UF < AF ? (LF.isShared = !0, EF.sharedLength = UF - 63, yF = !0, ZF >= 0 ? (qL[kL++] = 96 + (31 & UF), qL[kL++] = ZF) : qL[kL++] = UF) : (ZF >= 0 ? (qL[kL++] = 213, qL[kL++] = 114, qL[kL++] = 96 + (31 & UF), qL[kL++] = ZF) : (qL[kL++] = 212, qL[kL++] = 114, qL[kL++] = UF), VF && (GF += eF * VF), JF.length >= NF && (JF.shift()[IL] = 0), JF.push(FF), QF(LF))
          },
          fF = (FF, yF, EF, VF) => {
            let UF = qL,
              ZF = kL,
              pF = tL,
              uF = LF;
            qL = gL, kL = 0, LF = 0, qL || (gL = qL = new wL(8192)), tL = qL.length - 10, gF(FF, yF, VF), gL = qL;
            let HF = kL;
            if (qL = UF, kL = ZF, tL = pF, LF = uF, HF > 1) {
              let FF = kL + HF - 1;
              FF > tL && qF(FF);
              let yF = EF + LF;
              qL.copyWithin(yF + HF, yF + 1, kL), qL.set(gL.slice(0, HF), yF), kL = FF
            } else qL[EF + LF] = gL[0]
          },
          tF = FF => {
            let VF = XL(FF, qL, LF, kL, EF, qF, ((FF, LF, EF) => {
              if (EF) return yF = !0;
              kL = LF;
              let VF = qL;
              return QF(FF), bF(), VF !== qL ? {
                position: kL,
                targetView: fL,
                target: qL
              } : kL
            }), this);
            if (0 === VF) return RF(FF);
            kL = VF
          }
      }
      useBuffer(FF) {
        qL = FF, fL = qL.dataView || (qL.dataView = new DataView(qL.buffer, qL.byteOffset, qL.byteLength)), kL = 0
      }
      set position(FF) {
        kL = FF
      }
      get position() {
        return kL
      }
      set buffer(FF) {
        qL = FF
      }
      get buffer() {
        return qL
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function WL(FF, LF, yF, EF) {
      let VF = FF.byteLength;
      if (VF + 1 < 256) {
        var {
          target: UF,
          position: ZF
        } = yF(4 + VF);
        UF[ZF++] = 199, UF[ZF++] = VF + 1
      } else if (VF + 1 < 65536) {
        var {
          target: UF,
          position: ZF
        } = yF(5 + VF);
        UF[ZF++] = 200, UF[ZF++] = VF + 1 >> 8, UF[ZF++] = VF + 1 & 255
      } else {
        var {
          target: UF,
          position: ZF,
          targetView: pF
        } = yF(7 + VF);
        UF[ZF++] = 201, pF.setUint32(ZF, VF + 1), ZF += 4
      }
      UF[ZF++] = 116, UF[ZF++] = LF, FF.buffer || (FF = new Uint8Array(FF)), UF.set(new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength), ZF)
    }

    function KL(FF, LF) {
      let yF = FF.byteLength;
      var EF, VF;
      if (yF < 256) {
        var {
          target: EF,
          position: VF
        } = LF(yF + 2);
        EF[VF++] = 196, EF[VF++] = yF
      } else if (yF < 65536) {
        var {
          target: EF,
          position: VF
        } = LF(yF + 3);
        EF[VF++] = 197, EF[VF++] = yF >> 8, EF[VF++] = 255 & yF
      } else {
        var {
          target: EF,
          position: VF,
          targetView: UF
        } = LF(yF + 5);
        EF[VF++] = 198, UF.setUint32(VF, yF), VF += 4
      }
      EF.set(FF, VF)
    }

    function cL(FF, LF, yF, EF) {
      let VF = FF.length;
      switch (VF) {
        case 1:
          LF[yF++] = 212;
          break;
        case 2:
          LF[yF++] = 213;
          break;
        case 4:
          LF[yF++] = 214;
          break;
        case 8:
          LF[yF++] = 215;
          break;
        case 16:
          LF[yF++] = 216;
          break;
        default:
          VF < 256 ? (LF[yF++] = 199, LF[yF++] = VF) : VF < 65536 ? (LF[yF++] = 200, LF[yF++] = VF >> 8, LF[yF++] = 255 & VF) : (LF[yF++] = 201, LF[yF++] = VF >> 24, LF[yF++] = VF >> 16 & 255, LF[yF++] = VF >> 8 & 255, LF[yF++] = 255 & VF)
      }
      return LF[yF++] = EF, LF.set(FF, yF), yF += VF
    }

    function mL(FF, LF, yF) {
      if (PL.length > 0) {
        fL.setUint32(PL.position + FF, kL + yF - PL.position - FF), PL.stringsPosition = kL - FF;
        let EF = PL;
        PL = null, LF(EF[0]), LF(EF[1])
      }
    }

    function hL(FF) {
      if (FF.Class) {
        if (!FF.pack && !FF.write) throw new Error("Extension has no pack or write function");
        if (FF.pack && !FF.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        eL.unshift(FF.Class), GL.unshift(FF)
      }! function(FF) {
        FF.unpack ? vF[FF.type] = FF.unpack : vF[FF.type] = FF
      }(FF)
    }

    function zL(FF, LF) {
      return FF.isCompatible = FF => {
        let yF = !FF || (LF.lastNamedStructuresLength || 0) === FF.length;
        return yF || LF._mergeStructures(FF), yF
      }, FF
    }
    eL = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, MF], GL = [{
      pack(FF, LF, yF) {
        let EF = FF.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === FF.getMilliseconds()) && EF >= 0 && EF < 4294967296) {
          let {
            target: FF,
            targetView: yF,
            position: VF
          } = LF(6);
          FF[VF++] = 214, FF[VF++] = 255, yF.setUint32(VF, EF)
        } else if (EF > 0 && EF < 4294967296) {
          let {
            target: yF,
            targetView: VF,
            position: UF
          } = LF(10);
          yF[UF++] = 215, yF[UF++] = 255, VF.setUint32(UF, 4e6 * FF.getMilliseconds() + (EF / 1e3 / 4294967296 | 0)), VF.setUint32(UF + 4, EF)
        } else if (isNaN(EF)) {
          if (this.onInvalidDate) return LF(0), yF(this.onInvalidDate());
          let {
            target: FF,
            targetView: EF,
            position: VF
          } = LF(3);
          FF[VF++] = 212, FF[VF++] = 255, FF[VF++] = 255
        } else {
          let {
            target: yF,
            targetView: VF,
            position: UF
          } = LF(15);
          yF[UF++] = 199, yF[UF++] = 12, yF[UF++] = 255, VF.setUint32(UF, 1e6 * FF.getMilliseconds()), VF.setBigInt64(UF + 4, BigInt(Math.floor(EF)))
        }
      }
    }, {
      pack(FF, LF, yF) {
        if (this.setAsEmptyObject) return LF(0), yF({});
        let EF = Array.from(FF),
          {
            target: VF,
            position: UF
          } = LF(this.moreTypes ? 3 : 0);
        this.moreTypes && (VF[UF++] = 212, VF[UF++] = 115, VF[UF++] = 0), yF(EF)
      }
    }, {
      pack(FF, LF, yF) {
        let {
          target: EF,
          position: VF
        } = LF(this.moreTypes ? 3 : 0);
        this.moreTypes && (EF[VF++] = 212, EF[VF++] = 101, EF[VF++] = 0), yF([FF.name, FF.message, FF.cause])
      }
    }, {
      pack(FF, LF, yF) {
        let {
          target: EF,
          position: VF
        } = LF(this.moreTypes ? 3 : 0);
        this.moreTypes && (EF[VF++] = 212, EF[VF++] = 120, EF[VF++] = 0), yF([FF.source, FF.flags])
      }
    }, {
      pack(FF, LF) {
        this.moreTypes ? WL(FF, 16, LF) : KL(ML ? Buffer.from(FF) : new Uint8Array(FF), LF)
      }
    }, {
      pack(FF, LF) {
        let yF = FF.constructor;
        yF !== aL && this.moreTypes ? WL(FF, yL.indexOf(yF.name), LF) : KL(FF, LF)
      }
    }, {
      pack(FF, LF) {
        let {
          target: yF,
          position: EF
        } = LF(1);
        yF[EF] = 193
      }
    }];
    let BL = new DL({
      useRecords: !1
    });
    const oL = BL.pack,
      sL = BL.pack,
      SL = DL,
      {
        NEVER: lL,
        ALWAYS: OL,
        DECIMAL_ROUND: jL,
        DECIMAL_FIT: YL
      } = CL,
      xL = 512,
      TL = 1024,
      iL = 2048;
    const dL = function(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!FF || "object" !== typeof FF) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const yF = new tF(LF);
        let EF;
        const VF = FF => {
          let LF;
          EF && (FF = Buffer.concat([EF, FF]), EF = void 0);
          try {
            LF = yF.unpackMultiple(FF)
          } catch (VF) {
            if (!VF.incomplete) throw VF;
            EF = FF.slice(VF.lastPosition), LF = VF.values
          }
          return LF
        };
        return "function" === typeof FF[Symbol.iterator] ? function*() {
          for (const LF of FF) yield* VF(LF)
        }() : "function" === typeof FF[Symbol.asyncIterator] ? async function*() {
          for await (const LF of FF) yield* VF(LF)
        }(): void 0
      },
      Fy = function(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (FF && "object" === typeof FF) {
          if ("function" === typeof FF[Symbol.iterator]) return function*(FF, LF) {
            const yF = new DL(LF);
            for (const EF of FF) yield yF.pack(EF)
          }(FF, LF);
          if ("function" === typeof FF.then || "function" === typeof FF[Symbol.asyncIterator]) return async function*(FF, LF) {
            const yF = new DL(LF);
            for await (const EF of FF) yield yF.pack(EF)
          }(FF, LF);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      Ly = !1,
      yy = !0
  },
  13356: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      $changes: () => GF,
      $childType: () => eF,
      $decoder: () => NF,
      $deleteByIndex: () => CF,
      $encoder: () => HF,
      $filter: () => rF,
      $getByIndex: () => AF,
      $numFields: () => fF,
      $refId: () => pF,
      $track: () => uF,
      $values: () => wF,
      ArraySchema: () => yE,
      Callbacks: () => yV,
      ChangeTree: () => ky,
      CollectionSchema: () => UE,
      Decoder: () => jE,
      Encoder: () => sE,
      FieldBuilder: () => uE,
      MapSchema: () => VE,
      Metadata: () => jL,
      OPERATION: () => VF,
      Reflection: () => iE,
      ReflectionField: () => xE,
      ReflectionType: () => TE,
      Root: () => PE,
      Schema: () => XE,
      SetSchema: () => ZE,
      StateCallbackStrategy: () => LV,
      StateView: () => KE,
      StreamSchema: () => pE,
      TypeContext: () => zL,
      createPool: () => VV,
      decode: () => QL,
      decodeKeyValueOperation: () => xy,
      decodeSchemaOperation: () => Yy,
      defineCustomTypes: () => RL,
      defineTypes: () => gE,
      deprecated: () => RE,
      dumpChanges: () => tE,
      encode: () => LL,
      encodeArray: () => my,
      encodeIndexedEntry: () => Ky,
      encodeKeyValueOperation: () => cy,
      encodeMapEntry: () => Wy,
      encodeSchemaOperation: () => Dy,
      JA: () => GE,
      fullStateOnly: () => QE,
      getDecoderStateCallbacks: () => dE,
      getEncodeDescriptor: () => Fy,
      getRawChangesCallback: () => FV,
      isBuilder: () => HE,
      patchOnly: () => vE,
      registerType: () => aL,
      schema: () => fE,
      t: () => CE,
      type: () => ME,
      unreliable: () => bE,
      view: () => eE
    });
    const EF = 255;
    var VF;

    function UF(FF) {
      Object.defineProperty(FF, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(FF) {
      FF[FF.ADD = 128] = "ADD", FF[FF.REPLACE = 0] = "REPLACE", FF[FF.DELETE = 64] = "DELETE", FF[FF.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", FF[FF.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", FF[FF.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", FF[FF.CLEAR = 10] = "CLEAR", FF[FF.REVERSE = 15] = "REVERSE", FF[FF.MOVE = 32] = "MOVE", FF[FF.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", FF[FF.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(VF || (VF = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const ZF = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const FF = "colyseus.symbolRegistry",
        LF = ZF[FF] || (ZF[FF] = Object.create(null));
      Symbol.for = function(FF) {
        return LF[FF] || (LF[FF] = Symbol(FF))
      }, Symbol.keyFor = function(FF) {
        for (const yF in LF)
          if (LF[yF] === FF) return yF
      }
    }
    const pF = Symbol.for("$refId"),
      uF = "~track",
      HF = "~encoder",
      NF = "~decoder",
      rF = "~filter",
      AF = "~getByIndex",
      CF = "~deleteByIndex",
      JF = "~resyncPrune",
      GF = Symbol.for("$changes"),
      eF = Symbol.for("$childType"),
      bF = Symbol.for("$proxyTarget"),
      vF = "~onEncodeEnd",
      QF = "~reset",
      MF = "~onDecodeEnd",
      wF = Symbol.for("$values"),
      aF = "~builder",
      RF = "~descriptors",
      qF = "~__encodeDescriptor",
      gF = "~encoders",
      fF = "~__numFields",
      tF = "~__refTypeFieldIndexes",
      XF = "~__viewFieldIndexes",
      kF = "$__fieldIndexesByViewTag",
      PF = "~__unreliableFieldIndexes",
      nF = "~__patchOnlyFieldIndexes",
      IF = "~__fullSyncSkipIndexes",
      DF = "~__fullStateOnlyFieldIndexes",
      WF = "~__streamFieldIndexes",
      KF = "~__streamPriorities";
    let cF;
    try {
      cF = new TextEncoder
    } catch (UV) {}
    const mF = new ArrayBuffer(8),
      hF = new Int32Array(mF),
      zF = new Float32Array(mF),
      BF = new Float64Array(mF),
      oF = new BigInt64Array(mF),
      sF = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(FF, LF) {
        for (var yF = 0, EF = 0, VF = 0, UF = FF.length; VF < UF; VF++)(yF = FF.charCodeAt(VF)) < 128 ? EF += 1 : yF < 2048 ? EF += 2 : yF < 55296 || yF >= 57344 ? EF += 3 : (VF++, EF += 4);
        return EF
      };

    function SF(FF, LF, yF) {
      for (var EF = 0, VF = 0, UF = LF.length; VF < UF; VF++)(EF = LF.charCodeAt(VF)) < 128 ? FF[yF.offset++] = EF : EF < 2048 ? (FF[yF.offset] = 192 | EF >> 6, FF[yF.offset + 1] = 128 | 63 & EF, yF.offset += 2) : EF < 55296 || EF >= 57344 ? (FF[yF.offset] = 224 | EF >> 12, FF[yF.offset + 1] = 128 | EF >> 6 & 63, FF[yF.offset + 2] = 128 | 63 & EF, yF.offset += 3) : (VF++, EF = 65536 + ((1023 & EF) << 10 | 1023 & LF.charCodeAt(VF)), FF[yF.offset] = 240 | EF >> 18, FF[yF.offset + 1] = 128 | EF >> 12 & 63, FF[yF.offset + 2] = 128 | EF >> 6 & 63, FF[yF.offset + 3] = 128 | 63 & EF, yF.offset += 4)
    }

    function lF(FF, LF, yF) {
      FF[yF.offset++] = 255 & LF
    }

    function OF(FF, LF, yF) {
      FF[yF.offset++] = 255 & LF, FF[yF.offset++] = LF >> 8 & 255
    }

    function jF(FF, LF, yF) {
      FF[yF.offset++] = 255 & LF, FF[yF.offset++] = LF >> 8 & 255
    }

    function YF(FF, LF, yF) {
      FF[yF.offset++] = 255 & LF, FF[yF.offset++] = LF >> 8 & 255, FF[yF.offset++] = LF >> 16 & 255, FF[yF.offset++] = LF >> 24 & 255
    }

    function xF(FF, LF, yF) {
      const EF = LF >> 24,
        VF = LF >> 16,
        UF = LF >> 8,
        ZF = LF;
      FF[yF.offset++] = 255 & ZF, FF[yF.offset++] = 255 & UF, FF[yF.offset++] = 255 & VF, FF[yF.offset++] = 255 & EF
    }

    function TF(FF, LF, yF) {
      const EF = Math.floor(LF / Math.pow(2, 32));
      xF(FF, LF >>> 0, yF), xF(FF, EF, yF)
    }

    function iF(FF, LF, yF) {
      const EF = LF / Math.pow(2, 32) | 0;
      xF(FF, LF >>> 0, yF), xF(FF, EF, yF)
    }

    function dF(FF, LF, yF) {
      zF[0] = LF, YF(FF, hF[0], yF)
    }

    function FL(FF, LF, yF) {
      BF[0] = LF, YF(FF, hF[0], yF), YF(FF, hF[1], yF)
    }
    const LL = {
        int8: lF,
        uint8: function(FF, LF, yF) {
          FF[yF.offset++] = 255 & LF
        },
        int16: OF,
        uint16: jF,
        int32: YF,
        uint32: xF,
        int64: TF,
        uint64: iF,
        bigint64: function(FF, LF, yF) {
          oF[0] = BigInt.asIntN(64, LF), YF(FF, hF[0], yF), YF(FF, hF[1], yF)
        },
        biguint64: function(FF, LF, yF) {
          oF[0] = BigInt.asIntN(64, LF), YF(FF, hF[0], yF), YF(FF, hF[1], yF)
        },
        float32: dF,
        float64: FL,
        boolean: function(FF, LF, yF) {
          FF[yF.offset++] = LF ? 1 : 0
        },
        string: function(FF, LF, yF) {
          LF || (LF = "");
          let EF = sF(LF, "utf8"),
            VF = 0;
          if (EF < 32) FF[yF.offset++] = 160 | EF, VF = 1;
          else if (EF < 256) FF[yF.offset++] = 217, FF[yF.offset++] = EF, VF = 2;
          else if (EF < 65536) FF[yF.offset++] = 218, jF(FF, EF, yF), VF = 3;
          else {
            if (!(EF < 4294967296)) throw new Error("String too long");
            FF[yF.offset++] = 219, xF(FF, EF, yF), VF = 5
          }
          return SF(FF, LF, yF), VF + EF
        },
        number: function FF(LF, yF, EF) {
          return isNaN(yF) ? FF(LF, 0, EF) : isFinite(yF) ? yF !== (0 | yF) ? Math.abs(yF) <= 34028235e31 && (zF[0] = yF, Math.abs(Math.abs(zF[0]) - Math.abs(yF)) < 1e-4) ? (LF[EF.offset++] = 202, dF(LF, yF, EF), 5) : (LF[EF.offset++] = 203, FL(LF, yF, EF), 9) : yF >= 0 ? yF < 128 ? (LF[EF.offset++] = 255 & yF, 1) : yF < 256 ? (LF[EF.offset++] = 204, LF[EF.offset++] = 255 & yF, 2) : yF < 65536 ? (LF[EF.offset++] = 205, jF(LF, yF, EF), 3) : yF < 4294967296 ? (LF[EF.offset++] = 206, xF(LF, yF, EF), 5) : (LF[EF.offset++] = 207, iF(LF, yF, EF), 9) : yF >= -32 ? (LF[EF.offset++] = 224 | yF + 32, 1) : yF >= -128 ? (LF[EF.offset++] = 208, lF(LF, yF, EF), 2) : yF >= -32768 ? (LF[EF.offset++] = 209, OF(LF, yF, EF), 3) : yF >= -2147483648 ? (LF[EF.offset++] = 210, YF(LF, yF, EF), 5) : (LF[EF.offset++] = 211, TF(LF, yF, EF), 9) : FF(LF, yF > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, EF)
        },
        utf8Write: SF,
        utf8Length: sF
      },
      yL = new ArrayBuffer(8),
      EL = new Int32Array(yL),
      VL = new Float32Array(yL),
      UL = new Float64Array(yL),
      ZL = new BigUint64Array(yL),
      pL = new BigInt64Array(yL);

    function uL(FF, LF, yF) {
      yF > FF.length - LF.offset && (yF = FF.length - LF.offset);
      for (var EF = "", VF = 0, UF = LF.offset, ZF = LF.offset + yF; UF < ZF; UF++) {
        var pF = FF[UF];
        if (0 !== (128 & pF))
          if (192 !== (224 & pF))
            if (224 !== (240 & pF)) {
              if (240 !== (248 & pF)) {
                console.error("decode.utf8Read(): Invalid byte " + pF + " at offset " + UF + ". Skip to end of string: " + (LF.offset + yF));
                break
              }(VF = (7 & pF) << 18 | (63 & FF[++UF]) << 12 | (63 & FF[++UF]) << 6 | 63 & FF[++UF]) >= 65536 ? (VF -= 65536, EF += String.fromCharCode(55296 + (VF >>> 10), 56320 + (1023 & VF))) : EF += String.fromCharCode(VF)
            } else EF += String.fromCharCode((15 & pF) << 12 | (63 & FF[++UF]) << 6 | 63 & FF[++UF]);
        else EF += String.fromCharCode((31 & pF) << 6 | 63 & FF[++UF]);
        else EF += String.fromCharCode(pF)
      }
      return LF.offset += yF, EF
    }

    function HL(FF, LF) {
      return NL(FF, LF) << 24 >> 24
    }

    function NL(FF, LF) {
      return FF[LF.offset++]
    }

    function rL(FF, LF) {
      return AL(FF, LF) << 16 >> 16
    }

    function AL(FF, LF) {
      return FF[LF.offset++] | FF[LF.offset++] << 8
    }

    function CL(FF, LF) {
      return FF[LF.offset++] | FF[LF.offset++] << 8 | FF[LF.offset++] << 16 | FF[LF.offset++] << 24
    }

    function JL(FF, LF) {
      return CL(FF, LF) >>> 0
    }

    function GL(FF, LF) {
      return EL[0] = CL(FF, LF), VL[0]
    }

    function eL(FF, LF) {
      return EL[0] = CL(FF, LF), EL[1] = CL(FF, LF), UL[0]
    }

    function bL(FF, LF) {
      const yF = JL(FF, LF);
      return CL(FF, LF) * Math.pow(2, 32) + yF
    }

    function vL(FF, LF) {
      const yF = JL(FF, LF);
      return JL(FF, LF) * Math.pow(2, 32) + yF
    }
    const QL = {
        utf8Read: uL,
        int8: HL,
        uint8: NL,
        int16: rL,
        uint16: AL,
        int32: CL,
        uint32: JL,
        float32: GL,
        float64: eL,
        int64: bL,
        uint64: vL,
        bigint64: function(FF, LF) {
          return EL[0] = CL(FF, LF), EL[1] = CL(FF, LF), pL[0]
        },
        biguint64: function(FF, LF) {
          return EL[0] = CL(FF, LF), EL[1] = CL(FF, LF), ZL[0]
        },
        boolean: function(FF, LF) {
          return NL(FF, LF) > 0
        },
        string: function(FF, LF) {
          const yF = FF[LF.offset++];
          let EF;
          return yF < 192 ? EF = 31 & yF : 217 === yF ? EF = NL(FF, LF) : 218 === yF ? EF = AL(FF, LF) : 219 === yF && (EF = JL(FF, LF)), uL(FF, LF, EF)
        },
        number: function(FF, LF) {
          const yF = FF[LF.offset++];
          return yF < 128 ? yF : 202 === yF ? GL(FF, LF) : 203 === yF ? eL(FF, LF) : 204 === yF ? NL(FF, LF) : 205 === yF ? AL(FF, LF) : 206 === yF ? JL(FF, LF) : 207 === yF ? vL(FF, LF) : 208 === yF ? HL(FF, LF) : 209 === yF ? rL(FF, LF) : 210 === yF ? CL(FF, LF) : 211 === yF ? bL(FF, LF) : yF > 223 ? -1 * (255 - yF + 1) : void 0
        },
        stringCheck: function(FF, LF) {
          const yF = FF[LF.offset];
          return yF < 192 && yF > 160 || 217 === yF || 218 === yF || 219 === yF
        }
      },
      ML = {},
      wL = new Map;

    function aL(FF, LF) {
      LF.constructor && (Object.prototype.hasOwnProperty.call(LF, "constructor") && null == LF.constructor[Symbol.metadata] && UF(LF.constructor), wL.set(LF.constructor, FF), ML[FF] = LF), LF.encode && (LL[FF] = LF.encode), LF.decode && (QL[FF] = LF.decode)
    }

    function RL(FF) {
      for (const LF in FF) aL(LF, FF[LF]);
      return FF => ME(FF)
    }
    const qL = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function gL() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function fL(FF) {
      return FF._stream ??= gL()
    }

    function tL(FF, LF, yF) {
      0 === LF.activeViews.size && fL(FF).broadcastPending.add(yF)
    }

    function XL(FF, LF, yF, EF) {
      const UF = FF._stream;
      if (void 0 === UF) return !0;
      let ZF = !1;
      return UF.broadcastPending.delete(EF) ? ZF = !0 : UF.sentBroadcast.delete(EF) && UF.broadcastDeletes.add(EF), LF.forEachActiveView((FF => {
        const LF = UF.pendingByView.get(FF.id);
        if (LF?.has(EF)) return LF.delete(EF), void(ZF = !0);
        const pF = UF.sentByView.get(FF.id);
        if (pF?.has(EF)) {
          pF.delete(EF);
          let LF = FF.changes.get(yF);
          void 0 === LF && (LF = new Map, FF.changes.set(yF, LF)), LF.set(EF, VF.DELETE)
        }
      })), ZF
    }

    function kL(FF, LF) {
      const yF = FF._stream?.pendingByView;
      if (void 0 === yF) return !1;
      for (const [EF, VF] of yF)
        if (VF.size > 0 && void 0 !== LF.activeViews.get(EF)?.deref()) return !0;
      return !1
    }

    function PL(FF) {
      const LF = FF._stream;
      return void 0 !== LF && (LF.broadcastPending.size > 0 || LF.broadcastDeletes.size > 0)
    }

    function nL(FF, LF, yF) {
      const EF = fL(FF);
      let VF = EF.pendingByView.get(LF);
      void 0 === VF && (VF = new Set, EF.pendingByView.set(LF, VF)), VF.add(yF)
    }

    function IL(FF, LF) {
      const yF = FF._stream;
      void 0 !== yF && (yF.pendingByView.delete(LF), yF.sentByView.delete(LF), yF.priorityByView?.delete(LF))
    }
    const DL = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function WL(FF) {
      if (null == FF || "object" !== typeof FF) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: LF,
        max: yF
      } = FF;
      if ("number" !== typeof LF || "number" !== typeof yF || !(yF > LF) || !Number.isFinite(LF) || !Number.isFinite(yF)) throw new Error(`t.quantized(): require finite min < max (got min=${LF}, max=${yF}).`);
      const EF = FF.bits ?? 16;
      if (8 !== EF && 16 !== EF && 32 !== EF) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${EF}).`);
      const VF = FF.mode ?? "clamp";
      if ("clamp" !== VF && "wrap" !== VF) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(VF)}).`);
      const UF = "wrap" === VF,
        ZF = Math.pow(2, EF);
      return {
        min: LF,
        max: yF,
        bits: EF,
        wrap: UF,
        wire: DL[EF],
        range: yF - LF,
        span: UF ? ZF : LF === -yF ? ZF - 2 : ZF - 1
      }
    }

    function KL(FF) {
      return null !== FF && "object" === typeof FF && void 0 !== FF.quantized
    }

    function cL(FF, LF) {
      if (FF.wrap) {
        if (!Number.isFinite(LF)) return 0;
        const yF = FF.range;
        let EF = (LF - FF.min) % yF;
        EF < 0 && (EF += yF);
        const VF = FF.span;
        return Math.floor(EF / yF * VF + .5) % VF
      }
      if (LF !== LF) return 0;
      const yF = LF < FF.min ? FF.min : LF > FF.max ? FF.max : LF;
      return Math.floor((yF - FF.min) / FF.range * FF.span + .5)
    }

    function mL(FF, LF) {
      return FF.min + LF / FF.span * FF.range
    }

    function hL(FF) {
      const LF = LL[FF.wire];
      return (yF, EF, VF) => LF(yF, cL(FF, EF), VF)
    }
    class zL {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(FF) {
        const LF = Object.getPrototypeOf(FF);
        if (LF !== XE) {
          let yF = zL.inheritedTypes.get(LF);
          yF || (yF = new Set, zL.inheritedTypes.set(LF, yF)), yF.add(FF)
        }
      }
      static cache(FF) {
        let LF = zL.cachedContexts.get(FF);
        return LF || (LF = new zL(FF), zL.cachedContexts.set(FF, LF)), LF
      }
      constructor(FF) {
        FF && this.discoverTypes(FF)
      }
      has(FF) {
        return this.schemas.has(FF)
      }
      get(FF) {
        return this.types[FF]
      }
      add(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(FF) && (this.types[LF] = FF, null == FF[Symbol.metadata] && jL.initialize(FF), this.schemas.set(FF, LF), !0)
      }
      getTypeId(FF) {
        return this.schemas.get(FF)
      }
      discoverTypes(FF) {
        if (!this.add(FF)) return;
        zL.inheritedTypes.get(FF)?.forEach((FF => {
          this.discoverTypes(FF)
        }));
        let LF = FF;
        for (;
          (LF = Object.getPrototypeOf(LF)) && LF !== XE && LF !== Function.prototype;) this.discoverTypes(LF);
        const yF = FF[Symbol.metadata];
        (yF[XF] || yF[WF]) && (this.hasFilters = !0);
        for (const EF in yF) {
          const FF = yF[EF].type;
          if ("string" !== typeof FF && !KL(FF))
            if ("function" === typeof FF) this.discoverTypes(FF);
            else {
              const LF = Object.values(FF)[0];
              if ("string" === typeof LF) continue;
              this.discoverTypes(LF)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function BL(FF) {
      const LF = sL(FF);
      return LF ? {
        complexTypeKlass: ML[LF],
        childType: FF[LF]
      } : {
        complexTypeKlass: !1,
        childType: FF
      }
    }

    function oL(FF, LF) {
      const yF = SL(FF),
        EF = sL(yF),
        VF = EF && sL(yF[EF]);
      if (VF) throw new Error(`${LF?`${LF}: `:""}@colyseus/schema: nested collections are not supported ("${EF}" of "${VF}"). Collections can only hold primitive types or Schema classes, wrap the inner ${VF} in a Schema class.`);
      return yF
    }

    function sL(FF) {
      return "object" === typeof FF && null !== FF ? Object.keys(FF).find((FF => void 0 !== ML[FF])) : void 0
    }

    function SL(FF) {
      if ("object" !== typeof FF || null === FF) return FF;
      if (Array.isArray(FF)) return {
        array: SL(FF[0])
      };
      const LF = function(FF) {
        const LF = Object.keys(FF),
          yF = LF.filter((FF => /\d+/.test(FF)));
        if (yF.length > 0 && yF.length === LF.length / 2 && FF[FF[yF[0]]] == yF[0]) return "number";
        if (LF.length > 0 && LF.every((LF => FF[LF] === LF))) return "string"
      }(FF);
      if (LF) return LF;
      if (KL(FF)) return "string" === typeof FF.quantized.wire ? FF : {
        quantized: WL(FF.quantized)
      };
      if (void 0 !== FF.type) return SL(FF.type);
      const yF = sL(FF);
      return yF && (FF[yF] = SL(FF[yF])), FF
    }
    const lL = [tF, PF, nF, IF, DF, WF, gF];

    function OL(FF, LF, yF) {
      FF[LF] || Object.defineProperty(FF, LF, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), FF[LF].push(yF)
    }
    const jL = {
        addField(FF, LF, yF, EF, VF) {
          if (LF >= 63) throw new Error(`Can't define field '${yF}'.\nSchema instances may only have up to 63 fields.`);
          FF[LF] = Object.assign(FF[LF] || {}, {
            type: EF,
            index: LF,
            name: yF
          }), Object.defineProperty(FF, RF, {
            value: FF[RF] || {},
            enumerable: !1,
            configurable: !0
          }), FF[RF][yF] = VF || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(FF, fF, {
            value: LF,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(FF, yF, {
            value: LF,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof FF[LF].type || KL(FF[LF].type) || (void 0 === FF[tF] && Object.defineProperty(FF, tF, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), FF[tF].push(LF));
          const UF = FF[LF].type;
          if (UF && "object" === typeof UF && void 0 !== UF.stream) {
            if (void 0 !== UF.array) throw new Error(qL);
            FF[LF].stream = !0, FF[WF] || Object.defineProperty(FF, WF, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), FF[WF].includes(LF) || FF[WF].push(LF);
            const VF = EF?.priority;
            "function" === typeof VF && jL.setStreamPriority(FF, yF, VF)
          }
        },
        setTag(FF, LF, yF) {
          const EF = FF[LF];
          if (FF[EF].tag = yF, FF[XF] || (Object.defineProperty(FF, XF, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(FF, kF, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), FF[XF].push(EF), yF < 0) FF[kF][yF] || (FF[kF][yF] = []), FF[kF][yF].push(EF);
          else
            for (let VF = yF; VF > 0; VF &= VF - 1) {
              const LF = VF & -VF;
              FF[kF][LF] || (FF[kF][LF] = []), FF[kF][LF].push(EF)
            }
        },
        setUnreliable(FF, LF) {
          const yF = FF[LF];
          if ("string" !== typeof FF[yF].type) throw new Error(`@unreliable cannot be applied to ref-type field "${LF}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          FF[yF].unreliable = !0, FF[PF] || Object.defineProperty(FF, PF, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), FF[PF].push(yF)
        },
        setPatchOnly(FF, LF) {
          const yF = FF[LF];
          if (FF[yF].fullStateOnly) throw new Error(`field "${LF}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          FF[yF].patchOnly = !0, OL(FF, nF, yF), OL(FF, IF, yF)
        },
        setDeprecated(FF, LF) {
          const yF = FF[LF];
          FF[yF].deprecated = !0, OL(FF, IF, yF), Object.defineProperty(FF, yF, {
            value: FF[yF],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(FF, LF) {
          const yF = FF[LF];
          if (FF[yF].patchOnly) throw new Error(`field "${LF}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          FF[yF].fullStateOnly = !0, OL(FF, DF, yF)
        },
        setStream(FF, LF) {
          const yF = FF[LF];
          FF[yF].stream = !0, FF[WF] || Object.defineProperty(FF, WF, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), FF[WF].push(yF)
        },
        setStreamPriority(FF, LF, yF) {
          const EF = FF[LF];
          FF[KF] || Object.defineProperty(FF, KF, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), FF[KF][EF] = yF
        },
        getStreamPriority: (FF, LF) => FF?.[KF]?.[LF],
        defineField(FF, LF, yF, EF, VF) {
          const UF = oL(VF, `${FF.name}.${EF}`),
            {
              complexTypeKlass: ZF,
              childType: pF
            } = BL(UF);
          jL.addField(LF, yF, EF, UF, aE(EF, yF, pF, ZF)), LF[RF][EF] && Object.defineProperty(FF.prototype, EF, LF[RF][EF]), ("string" === typeof UF || KL(UF)) && (LF[gF] || Object.defineProperty(LF, gF, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), LF[gF][yF] = "string" === typeof UF ? LL[UF] : hL(UF.quantized))
        },
        setFields(FF, LF) {
          const yF = FF.prototype.constructor;
          zL.register(yF);
          const EF = Object.getPrototypeOf(yF),
            VF = EF && EF[Symbol.metadata],
            UF = jL.initialize(yF);
          yF[uF] || (yF[uF] = XE[uF]), yF[HF] || (yF[HF] = XE[HF]), yF[NF] || (yF[NF] = XE[NF]), yF.prototype.toJSON || (yF.prototype.toJSON = XE.prototype.toJSON);
          let ZF = UF[fF] ?? (VF && VF[fF]) ?? -1;
          ZF++, UF[gF] || Object.defineProperty(UF, gF, {
            value: VF?.[gF] ? [...VF[gF]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const pF in LF) {
            if (void 0 !== UF[pF]) throw new Error(`@colyseus/schema: Duplicate '${pF}' definition on '${yF.name||"(anonymous)"}'.`);
            jL.defineField(yF, UF, ZF, pF, LF[pF]), ZF++
          }
          return FF
        },
        isDeprecated: (FF, LF) => !0 === FF[LF].deprecated,
        initialize(FF) {
          const LF = Object.getPrototypeOf(FF),
            yF = LF[Symbol.metadata];
          let EF = FF[Symbol.metadata] ?? Object.create(null);
          if (LF !== XE && EF === yF && (EF = Object.create(null), yF)) {
            Object.setPrototypeOf(EF, yF), Object.defineProperty(EF, fF, {
              value: yF[fF],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== yF[XF] && (Object.defineProperty(EF, XF, {
              value: [...yF[XF]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(EF, kF, {
              value: {
                ...yF[kF]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const FF of lL) {
              const LF = yF[FF];
              void 0 !== LF && Object.defineProperty(EF, FF, {
                value: [...LF],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(EF, RF, {
              value: {
                ...yF[RF]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(FF, Symbol.metadata, {
            value: EF,
            writable: !1,
            configurable: !0
          }), EF
        },
        isValidInstance: FF => FF.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(FF.constructor[Symbol.metadata], fF),
        getFields(FF) {
          const LF = FF[Symbol.metadata],
            yF = {};
          for (let EF = 0; EF <= LF[fF]; EF++) yF[LF[EF].name] = LF[EF].type;
          return yF
        },
        hasViewTagAtIndex: (FF, LF) => FF?.[XF]?.includes(LF),
        hasUnreliableAtIndex: (FF, LF) => FF?.[PF]?.includes(LF),
        hasPatchOnlyAtIndex: (FF, LF) => FF?.[nF]?.includes(LF),
        hasFullStateOnlyAtIndex: (FF, LF) => FF?.[DF]?.includes(LF),
        hasStreamAtIndex: (FF, LF) => FF?.[WF]?.includes(LF)
      },
      YL = (FF, LF, yF) => FF(LF, yF);
    class xL {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(FF) {
        this.ops = new Uint8Array(Math.max(FF + 1, 1))
      }
      record(FF, LF) {
        const yF = this.ops[FF];
        0 === yF ? this.ops[FF] = LF : (yF === VF.DELETE || yF === VF.ADD && LF === VF.DELETE_AND_ADD) && (this.ops[FF] = VF.DELETE_AND_ADD), FF < 32 ? this.dirtyLow |= 1 << FF : this.dirtyHigh |= 1 << FF - 32
      }
      recordDelete(FF, LF) {
        this.ops[FF] = LF, FF < 32 ? this.dirtyLow |= 1 << FF : this.dirtyHigh |= 1 << FF - 32
      }
      recordRaw(FF, LF) {
        this.record(FF, LF)
      }
      operationAt(FF) {
        const LF = this.ops[FF];
        return 0 === LF ? void 0 : LF
      }
      setOperationAt(FF, LF) {
        this.ops[FF] = LF
      }
      forEach(FF) {
        this.forEachWithCtx(FF, YL)
      }
      forEachWithCtx(FF, LF) {
        let yF = this.dirtyLow,
          EF = this.dirtyHigh;
        const VF = this.ops;
        for (; 0 !== yF;) {
          const EF = yF & -yF,
            UF = 31 - Math.clz32(EF);
          yF ^= EF, LF(FF, UF, VF[UF])
        }
        for (; 0 !== EF;) {
          const yF = EF & -EF,
            UF = 31 - Math.clz32(yF) + 32;
          EF ^= yF, LF(FF, UF, VF[UF])
        }
      }
      size() {
        return iL(this.dirtyLow) + iL(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class TL {
      FW = new Map;
      pureOps = [];
      record(FF, LF) {
        const yF = this.FW.get(FF);
        void 0 === yF ? this.FW.set(FF, LF) : (yF === VF.DELETE || yF === VF.ADD && LF === VF.DELETE_AND_ADD) && this.FW.set(FF, VF.DELETE_AND_ADD)
      }
      recordDelete(FF, LF) {
        this.FW.set(FF, LF)
      }
      recordRaw(FF, LF) {
        this.FW.set(FF, LF)
      }
      recordPure(FF) {
        this.pureOps.push([this.FW.size, FF])
      }
      operationAt(FF) {
        return this.FW.get(FF)
      }
      setOperationAt(FF, LF) {
        this.FW.has(FF) && this.FW.set(FF, LF)
      }
      forEach(FF) {
        this.forEachWithCtx(FF, YL)
      }
      forEachWithCtx(FF, LF) {
        const yF = this.pureOps;
        if (yF.length > 0) {
          let EF = 0,
            VF = 0;
          for (const [UF, ZF] of this.FW) {
            for (; EF < yF.length && yF[EF][0] <= VF;) {
              const VF = yF[EF++][1];
              LF(FF, -VF, VF)
            }
            LF(FF, UF, ZF), VF++
          }
          for (; EF < yF.length;) {
            const VF = yF[EF++][1];
            LF(FF, -VF, VF)
          }
        } else
          for (const [EF, VF] of this.FW) LF(FF, EF, VF)
      }
      size() {
        return this.FW.size + this.pureOps.length
      }
      has() {
        return this.FW.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.FW.clear(), this.pureOps.length = 0
      }
      shift(FF) {
        const LF = new Map;
        for (const [yF, EF] of this.FW) LF.set(yF + FF, EF);
        this.FW = LF
      }
    }

    function iL(FF) {
      return 16843009 * ((FF = (858993459 & (FF -= FF >>> 1 & 1431655765)) + (FF >>> 2 & 858993459)) + (FF >>> 4) & 252645135) >>> 24
    }

    function dL(FF) {
      if (void 0 === FF) return 0;
      let LF = 0;
      for (let yF = 0, EF = FF.length; yF < EF; yF++) {
        const EF = FF[yF];
        EF < 32 && (LF |= 1 << EF)
      }
      return LF
    }

    function Fy(FF) {
      const LF = FF.constructor;
      if (Object.prototype.hasOwnProperty.call(LF, qF)) return LF[qF];
      const yF = LF[Symbol.metadata],
        EF = jL.isValidInstance(FF),
        VF = (yF?.[XF]?.length ?? 0) > 0,
        UF = function(FF) {
          const LF = [],
            yF = [],
            EF = [],
            VF = [],
            UF = FF?.[fF];
          if (void 0 === UF) return {
            names: LF,
            types: yF,
            tags: EF,
            encoders: VF
          };
          const ZF = FF[gF];
          for (let pF = 0; pF <= UF; pF++) {
            const UF = FF[pF];
            void 0 !== UF ? (LF[pF] = UF.name, yF[pF] = UF.type, EF[pF] = UF.tag, VF[pF] = ZF?.[pF]) : (LF[pF] = void 0, yF[pF] = void 0, EF[pF] = void 0, VF[pF] = void 0)
          }
          return {
            names: LF,
            types: yF,
            tags: EF,
            encoders: VF
          }
        }(yF),
        ZF = EF && !VF ? void 0 : LF[rF],
        pF = {
          encoder: LF[HF],
          filter: ZF,
          metadata: yF,
          isSchema: EF,
          filterBitmask: EF ? dL(yF?.[XF]) : 0,
          hasAnyFullStateOnly: (yF?.[DF]?.length ?? 0) > 0,
          hasAnyUnreliable: (yF?.[PF]?.length ?? 0) > 0,
          hasAnyStream: (yF?.[WF]?.length ?? 0) > 0,
          hasAnyView: VF,
          fullStateOnlyBitmask: dL(yF?.[DF]),
          unreliableBitmask: dL(yF?.[PF]),
          streamBitmask: dL(yF?.[WF]),
          names: UF.names,
          types: UF.types,
          tags: UF.tags,
          encoders: UF.encoders
        };
      return Object.defineProperty(LF, qF, {
        value: pF,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), pF
    }

    function Ly(FF, LF) {
      if (void 0 !== FF.parentRef && LF(FF.parentRef, FF._parentIndex)) return !0;
      for (let yF = FF.extraParents; void 0 !== yF; yF = yF.next)
        if (LF(yF.ref, yF.index)) return !0;
      return !1
    }
    const yy = (FF, LF) => {
        FF.isFieldUnreliable(LF) ? FF.ensureUnreliableRecorder().record(LF, VF.ADD) : FF.record(LF, VF.ADD)
      },
      Ey = (FF, LF) => FF(LF);

    function Vy(FF, LF, yF) {
      const EF = FF.refTarget;
      if (void 0 !== EF[eF]) {
        if (FF.isPatchOnly) return;
        if (Array.isArray(EF.items)) {
          const FF = EF.items;
          for (let EF = 0, VF = FF.length; EF < VF; EF++) void 0 !== FF[EF] && yF(LF, EF)
        } else if (void 0 !== EF.journal)
          for (const [FF, VF] of EF.journal.keyByIndex) EF.$items.has(VF) && yF(LF, FF);
        else if (void 0 !== EF.$items)
          for (const FF of EF.$items.keys()) yF(LF, FF)
      } else {
        const VF = FF.metadata;
        if (!VF) return;
        const UF = VF[fF] ?? -1,
          ZF = VF[IF],
          pF = FF.encDescriptor.names;
        for (let FF = 0; FF <= UF; FF++) {
          const VF = pF[FF];
          if (void 0 === VF) continue;
          if (ZF && ZF.includes(FF)) continue;
          const UF = EF[VF];
          void 0 !== UF && null !== UF && yF(LF, FF)
        }
      }
    }

    function Uy(FF, LF, yF, EF) {
      ! function(FF, LF, yF) {
        if (!LF) return;
        const EF = LF[GF],
          VF = !EF._isSchema;
        let UF;
        VF ? (LF = EF.parent, yF = EF.parentIndex, UF = LF?.[GF].metadata) : UF = EF.metadata;
        const ZF = (UF?.[nF]?.includes(yF) ? qy : 0) | (UF?.[DF]?.includes(yF) ? gy : 0),
          pF = EF.flags & Xy | ZF,
          uF = FF.flags;
        FF.flags = uF | pF;
        pF & ~uF & gy && (FF.reset(), FF.unreliableRecorder?.reset());
        const HF = FF.root?.types;
        if (!HF?.hasFilters) return;
        const NF = UF?.[XF]?.includes(yF) ?? !1,
          rF = UF?.[WF]?.includes(yF) ?? !1,
          AF = EF.isFiltered || NF || rF;
        if (FF.isFiltered = AF, rF && !VF) {
          FF.isStreamCollection = !0;
          const LF = fL(FF.ref);
          if (void 0 === LF.priority) {
            const FF = jL.getStreamPriority(UF, yF);
            void 0 !== FF && (LF.priority = FF)
          }
          FF.root?.registerStream(FF.ref)
        }
        if (AF) {
          const LF = py(FF);
          FF.isVisibilitySharedWithParent = EF.isFiltered && LF && !rF && (!NF || VF && UF[yF].tag !== JE)
        }
      }(FF, LF, yF), FF.isFullStateOnly || (FF.has() && FF.root?.enqueueChangeTree(FF), FF.unreliableRecorder?.has() && FF.root?.enqueueUnreliable(FF), FF.has() || FF.unreliableRecorder?.has() || FF.root?.enqueueChangeTree(FF))
    }

    function Zy(FF) {
      const LF = FF.pendingFilterRefresh;
      for (let yF = 0; yF < LF.length; yF++) {
        const FF = LF[yF];
        0 !== (FF.flags & ty) && uy(FF)
      }
      LF.length = 0
    }

    function py(FF) {
      return FF._isSchema || "string" !== typeof FF.refTarget[eF]
    }

    function uy(FF) {
      FF.flags &= ~ty;
      const LF = FF.root;
      if (void 0 === LF || void 0 === FF.parentRef) return;
      const yF = py(FF);
      let EF = Cy(FF, FF.parentRef, FF._parentIndex, yF);
      for (let UF = FF.extraParents; void 0 !== UF && EF !== Ay; UF = UF.next) EF |= Cy(FF, UF.ref, UF.index, yF);
      if (0 === EF) return;
      FF.isVisibilitySharedWithParent = 0 !== (EF & ry);
      const VF = 0 === (EF & Ny);
      VF !== FF.isFiltered && (FF.isFiltered = VF, VF || FF.isFullStateOnly || (FF.forEachLiveWithCtx(FF, yy), FF.has() && LF.enqueueChangeTree(FF), FF.unreliableRecorder?.has() && LF.enqueueUnreliable(FF)), FF.forEachChildWithCtx(FF, Jy))
    }
    const Hy = 1,
      Ny = 2,
      ry = 4,
      Ay = Hy | Ny | ry;

    function Cy(FF, LF, yF, EF) {
      const VF = LF[GF];
      if (VF.root !== FF.root || ! function(FF, LF, yF) {
          const EF = LF.refTarget;
          if (LF.isArray) {
            const LF = EF.items,
              VF = LF[yF];
            if (void 0 !== VF && VF[GF] === FF) return !0;
            for (let yF = 0, EF = LF.length; yF < EF; yF++) {
              const EF = LF[yF];
              if (void 0 !== EF && EF[GF] === FF) return !0
            }
            return !1
          }
          const VF = LF.getValue(yF);
          return void 0 !== VF && VF[GF] === FF
        }(FF, VF, yF)) return 0;
      VF.flags & ty && uy(VF);
      let UF = Hy;
      if (VF._isSchema) {
        void 0 !== VF.encDescriptor.tags[yF] || VF.isFieldStream(yF) || (VF.isFiltered ? EF && (UF |= ry) : UF |= Ny)
      } else if (VF.isFiltered) {
        if (EF && !VF.isStreamCollection) {
          const FF = VF.parent?.[GF];
          (FF?._isSchema ? FF.encDescriptor.tags[VF.parentIndex] : void 0) !== JE && (UF |= ry)
        }
      } else UF |= Ny;
      return UF
    }
    const Jy = (FF, LF, yF) => {
      uy(LF)
    };

    function Gy(FF, LF, yF, EF) {
      if (FF.addParent(LF, EF), !yF) return;
      const VF = yF.add(FF);
      yF !== FF.root && (FF.root = yF, Uy(FF, LF, EF));
      const UF = LF?.[GF];
      if (void 0 !== UF && void 0 !== UF.subscribedViews && void 0 !== LF[eF] && function(FF, LF, yF, EF) {
          const VF = FF.subscribedViews;
          if (void 0 === VF) return;
          const UF = FF.isStreamCollection,
            ZF = UF ? FF.ref : void 0,
            pF = UF ? void 0 : yF[GF];
          for (let uF = 0, HF = VF.length; uF < HF; uF++) {
            let FF = VF[uF];
            for (; 0 !== FF;) {
              const yF = FF & -FF;
              FF ^= yF;
              const HF = 32 * uF + (31 - Math.clz32(yF)),
                NF = EF.activeViews.get(HF),
                rF = NF?.deref();
              void 0 !== rF ? UF ? nL(ZF, HF, LF) : void 0 !== pF && rF.markVisible(pF) : VF[uF] &= ~yF
            }
          }
        }(UF, EF, FF.ref, yF), VF) {
        let LF = Qy[My];
        void 0 === LF && (LF = {
          parentRef: void 0,
          root: void 0
        }, Qy[My] = LF), LF.parentRef = FF.ref, LF.root = yF, My++, by(FF, LF, wy), My--
      }
    }

    function ey(FF, LF, yF) {
      FF(LF, yF)
    }

    function by(FF, LF, yF) {
      const EF = FF.refTarget;
      if (EF[eF]) {
        if ("string" !== typeof EF[eF]) {
          const FF = EF.items;
          if (void 0 !== FF)
            for (let EF = 0, VF = FF.length; EF < VF; EF++) {
              const VF = FF[EF];
              VF && yF(LF, VF[GF], EF)
            } else {
              const FF = EF.$items,
                VF = EF._collectionIndexes;
              for (const EF of FF.keys()) {
                const UF = FF.get(EF);
                UF && yF(LF, UF[GF], VF?.[EF] ?? EF)
              }
            }
        }
      } else {
        const VF = FF.metadata,
          UF = VF?.[tF];
        if (!UF) return;
        const ZF = FF.encDescriptor.names;
        for (let FF = 0, pF = UF.length; FF < pF; FF++) {
          const VF = UF[FF],
            pF = EF[ZF[VF]];
          pF && yF(LF, pF[GF], VF)
        }
      }
    }

    function vy(FF, LF, yF) {
      LF.root !== FF ? LF.setRoot(FF) : FF.add(LF)
    }
    const Qy = [];
    let My = 0;

    function wy(FF, LF, yF) {
      if (LF.root === FF.root) return FF.root.add(LF), void FF.root.moveNextToParent(LF);
      LF.setParent(FF.parentRef, FF.root, yF)
    }

    function ay(FF, LF, yF) {
      const EF = (3 & yF) << 3;
      return yF < 4 ? FF >>> EF & 255 : LF >>> EF & 255
    }
    const Ry = (FF, LF, yF) => FF(LF, yF);
    const qy = 16,
      gy = 32,
      fy = 128,
      ty = 256,
      Xy = qy | gy;
    class ky {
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
      set isFiltered(FF) {
        this.flags = FF ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(FF) {
        this.flags = FF ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(FF) {
        this.flags = FF ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(FF) {
        this.flags = FF ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & qy)
      }
      set isPatchOnly(FF) {
        this.flags = FF ? this.flags | qy : this.flags & ~qy
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & gy)
      }
      set isFullStateOnly(FF) {
        this.flags = FF ? this.flags | gy : this.flags & ~gy
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(FF) {
        this.flags = FF ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & fy)
      }
      set needsRestage(FF) {
        this.flags = FF ? this.flags | fy : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new xL(this.metadata?.[fF] ?? 0) : new TL), this.unreliableRecorder
      }
      isFieldUnreliable(FF) {
        const LF = this.encDescriptor;
        return !!LF.hasAnyUnreliable && (FF < 32 ? 0 !== (LF.unreliableBitmask & 1 << FF) : jL.hasUnreliableAtIndex(this.metadata, FF))
      }
      isFieldFullStateOnly(FF) {
        if (this.isFullStateOnly) return !0;
        const LF = this.encDescriptor;
        return !!LF.hasAnyFullStateOnly && (FF < 32 ? 0 !== (LF.fullStateOnlyBitmask & 1 << FF) : jL.hasFullStateOnlyAtIndex(this.metadata, FF))
      }
      isFieldStream(FF) {
        const LF = this.encDescriptor;
        return !!LF.hasAnyStream && (FF < 32 ? 0 !== (LF.streamBitmask & 1 << FF) : jL.hasStreamAtIndex(this.metadata, FF))
      }
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
        this.ref = FF, this.refTarget = LF;
        const yF = Fy(FF);
        this.encDescriptor = yF, this.metadata = yF.metadata;
        const EF = yF.isSchema;
        if (this._isSchema = EF, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, EF) {
          const FF = this.metadata?.[fF] ?? 0;
          FF > 7 && (this.ops = new Uint8Array(FF + 1))
        } else this.collDirty = new Map
      }
      _opAt(FF) {
        const LF = this.ops;
        if (void 0 !== LF) return LF[FF];
        const yF = (3 & FF) << 3;
        return FF < 4 ? this.opsLow >>> yF & 255 : this.opsHigh >>> yF & 255
      }
      _opPut(FF, LF) {
        const yF = this.ops;
        if (void 0 !== yF) return void(yF[FF] = LF);
        const EF = (3 & FF) << 3,
          VF = ~(255 << EF);
        FF < 4 ? this.opsLow = this.opsLow & VF | LF << EF : this.opsHigh = this.opsHigh & VF | LF << EF
      }
      _markDirty(FF) {
        FF < 32 ? this.dirtyLow |= 1 << FF : this.dirtyHigh |= 1 << FF - 32
      }
      record(FF, LF) {
        if (this._isSchema) {
          const yF = this._opAt(FF);
          0 === yF ? this._opPut(FF, LF) : (yF === VF.DELETE || yF === VF.ADD && LF === VF.DELETE_AND_ADD) && this._opPut(FF, VF.DELETE_AND_ADD), this._markDirty(FF)
        } else {
          const yF = this.collDirty,
            EF = yF.get(FF);
          let UF;
          UF = void 0 === EF ? LF : EF === VF.DELETE || EF === VF.ADD && LF === VF.DELETE_AND_ADD ? VF.DELETE_AND_ADD : EF, yF.set(FF, UF)
        }
      }
      recordDelete(FF, LF) {
        this._isSchema ? (this._opPut(FF, LF), this._markDirty(FF)) : this.collDirty.set(FF, LF)
      }
      recordRaw(FF, LF) {
        this._isSchema ? (this._opPut(FF, LF), this._markDirty(FF)) : this.collDirty.set(FF, LF)
      }
      recordPure(FF) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, FF])
      }
      operationAt(FF) {
        if (this._isSchema) {
          const LF = this._opAt(FF);
          return 0 === LF ? void 0 : LF
        }
        return this.collDirty.get(FF)
      }
      setOperationAt(FF, LF) {
        if (this._isSchema) this._opPut(FF, LF);
        else {
          const yF = this.collDirty;
          yF.has(FF) && yF.set(FF, LF)
        }
      }
      forEach(FF) {
        this.forEachWithCtx(FF, Ry)
      }
      forEachWithCtx(FF, LF) {
        if (this._isSchema) {
          let yF = this.dirtyLow,
            EF = this.dirtyHigh;
          const VF = this.ops;
          if (void 0 !== VF) {
            for (; 0 !== yF;) {
              const EF = yF & -yF,
                UF = 31 - Math.clz32(EF);
              yF ^= EF, LF(FF, UF, VF[UF])
            }
            for (; 0 !== EF;) {
              const yF = EF & -EF,
                UF = 31 - Math.clz32(yF) + 32;
              EF ^= yF, LF(FF, UF, VF[UF])
            }
          } else {
            const EF = this.opsLow,
              VF = this.opsHigh;
            for (; 0 !== yF;) {
              const UF = yF & -yF,
                ZF = 31 - Math.clz32(UF);
              yF ^= UF, LF(FF, ZF, ay(EF, VF, ZF))
            }
          }
          return
        }
        const yF = this.collDirty,
          EF = this.collPureOps;
        if (void 0 !== EF && EF.length > 0) {
          let VF = 0,
            UF = 0;
          for (const [ZF, pF] of yF) {
            for (; VF < EF.length && EF[VF][0] <= UF;) {
              const yF = EF[VF++][1];
              LF(FF, -yF, yF)
            }
            LF(FF, ZF, pF), UF++
          }
          for (; VF < EF.length;) {
            const yF = EF[VF++][1];
            LF(FF, -yF, yF)
          }
        } else
          for (const [VF, UF] of yF) LF(FF, VF, UF)
      }
      size() {
        return this._isSchema ? iL(this.dirtyLow) + iL(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(FF, LF) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const yF = this.collDirty,
          EF = new Map,
          UF = !this.paused && !this.isFullStateOnly;
        if (FF > 0)
          for (const [VF, ZF] of yF) VF < FF && EF.set(VF, ZF);
        if (UF)
          for (let ZF = 0; ZF < LF; ZF++) EF.set(FF + ZF, VF.ADD);
        for (const [VF, ZF] of yF) VF >= FF && EF.set(VF + LF, ZF);
        this.collDirty = EF, UF && this.root?.enqueueChangeTree(this)
      }
      removeAt(FF, LF) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const yF = this.collDirty,
          EF = FF + LF;
        let VF = !1;
        for (const ZF of yF.keys())
          if (ZF >= EF) {
            VF = !0;
            break
          } if (!VF) {
          for (let LF = FF; LF < EF; LF++) yF.delete(LF);
          return
        }
        const UF = new Map;
        for (const [ZF, pF] of yF) ZF < FF ? UF.set(ZF, pF) : ZF >= EF && UF.set(ZF - LF, pF);
        this.collDirty = UF
      }
      unshift(FF) {
        this.insertAt(0, FF)
      }
      setRoot(FF) {
        ! function(FF, LF) {
          FF.root = LF;
          const yF = LF.add(FF);
          Uy(FF, FF.parent, FF.parentIndex), yF && by(FF, LF, vy)
        }(this, FF)
      }
      setParent(FF, LF, yF) {
        Gy(this, FF, LF, yF)
      }
      forEachChild(FF) {
        by(this, FF, ey)
      }
      forEachChildWithCtx(FF, LF) {
        by(this, FF, LF)
      }
      forEachLive(FF) {
        Vy(this, FF, Ey)
      }
      forEachLiveWithCtx(FF, LF) {
        Vy(this, FF, LF)
      }
      operation(FF) {
        this.paused || this.isFullStateOnly || (this.recordPure(FF), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(FF, LF, yF) {
        if (!this.paused && !this.isFieldFullStateOnly(FF)) {
          if (this.isFieldUnreliable(FF) && !this.isNew) {
            const EF = this.ensureUnreliableRecorder();
            return yF ? EF.recordRaw(FF, LF) : EF.record(FF, LF), void this.root?.enqueueUnreliable(this)
          }
          yF ? this.recordRaw(FF, LF) : this.record(FF, LF), this.root?.enqueueChangeTree(this)
        }
      }
      change(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VF.ADD;
        this._routeAndRecord(FF, LF, !1)
      }
      indexedOperation(FF, LF) {
        this._routeAndRecord(FF, LF, !0)
      }
      getChange(FF) {
        return this.operationAt(FF)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(FF) {
        const LF = this.paused;
        this.paused = !0;
        try {
          return FF()
        } finally {
          this.paused = LF
        }
      }
      markDirty(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VF.ADD;
        const yF = this.paused;
        this.paused = !1;
        try {
          this.change(FF, LF)
        } finally {
          this.paused = yF
        }
      }
      getValue(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[AF](FF, LF)
      }
      delete(FF, LF) {
        if (void 0 === FF) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${FF}'`)
          } catch (UV) {
            console.warn(UV)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(FF)) return this.getValue(FF);
        const yF = this.isFieldUnreliable(FF) && !this.isNew;
        yF ? this.ensureUnreliableRecorder().recordDelete(FF, LF ?? VF.DELETE) : this.recordDelete(FF, LF ?? VF.DELETE);
        const EF = this.getValue(FF);
        return EF && EF[GF] && this.root?.remove(EF[GF]), yF ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), EF
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[vF]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[vF]?.()
      }
      discard() {
        this._isSchema || this.refTarget[vF]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const FF = FF => {
          if (FF < 0) return;
          const LF = this.getValue(FF);
          LF && LF[GF] && LF[GF].discardAll()
        };
        this.forEach(FF), this.unreliableRecorder?.forEach(FF), this.discard()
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
      addParent(FF, LF) {
        ! function(FF, LF, yF) {
          if (FF.parentRef) {
            if (FF.parentRef[GF] === LF[GF]) return void(FF._parentIndex = yF);
            if (Ly(FF, ((FF, yF) => FF[GF] === LF[GF]))) return void(FF._parentIndex = yF)
          }
          void 0 === FF.parentRef ? (FF.parentRef = LF, FF._parentIndex = yF) : (FF.extraParents = {
            ref: FF.parentRef,
            index: FF._parentIndex,
            next: FF.extraParents
          }, FF.parentRef = LF, FF._parentIndex = yF)
        }(this, FF, LF)
      }
      setParentIndex(FF, LF) {
        ! function(FF, LF, yF) {
          if (void 0 !== FF.extraParents)
            if (FF.parentRef[GF] !== LF[GF]) {
              for (let EF = FF.extraParents; void 0 !== EF; EF = EF.next)
                if (EF.ref[GF] === LF[GF]) return void(EF.index = yF)
            } else FF._parentIndex = yF;
          else FF._parentIndex = yF
        }(this, FF, LF)
      }
      removeParent() {
        return function(FF, LF) {
          if (FF.parentRef && FF.parentRef[GF] === LF[GF]) return FF.extraParents ? (FF.parentRef = FF.extraParents.ref, FF._parentIndex = FF.extraParents.index, FF.extraParents = FF.extraParents.next) : (FF.parentRef = void 0, FF._parentIndex = void 0), !0;
          let yF = FF.extraParents,
            EF = null;
          for (; yF;) {
            if (yF.ref[GF] === LF[GF]) return EF ? EF.next = yF.next : FF.extraParents = yF.next, !0;
            EF = yF, yF = yF.next
          }
          return void 0 === FF.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(FF) {
        return function(FF, LF) {
          if (void 0 !== FF.parentRef && LF(FF.parentRef, FF._parentIndex)) return {
            ref: FF.parentRef,
            index: FF._parentIndex
          };
          for (let yF = FF.extraParents; void 0 !== yF; yF = yF.next)
            if (LF(yF.ref, yF.index)) return {
              ref: yF.ref,
              index: yF.index
            }
        }(this, FF)
      }
      hasParent(FF) {
        return Ly(this, FF)
      }
      indexInParent(FF) {
        return function(FF, LF) {
          if (FF.parentRef && FF.parentRef[GF] === LF[GF]) return FF._parentIndex;
          for (let yF = FF.extraParents; void 0 !== yF; yF = yF.next)
            if (yF.ref[GF] === LF[GF]) return yF.index
        }(this, FF)
      }
      getAllParents() {
        return function(FF) {
          const LF = [];
          FF.parentRef && LF.push({
            ref: FF.parentRef,
            index: FF._parentIndex
          });
          let yF = FF.extraParents;
          for (; yF;) LF.push({
            ref: yF.ref,
            index: yF.index
          }), yF = yF.next;
          return LF
        }(this)
      }
    }
    class Py {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(FF) {
        this.ref = FF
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
      untracked(FF) {
        return FF()
      }
      markDirty() {}
      forEachChild(FF) {
        const LF = this.ref;
        if (LF[eF]) {
          if ("string" !== typeof LF[eF])
            for (const [yF, EF] of LF.entries()) EF && FF(EF[GF], LF._collectionIndexes?.[yF] ?? yF);
          return
        }
        const yF = LF.constructor,
          EF = yF?.[Symbol.metadata];
        if (!EF) return;
        const VF = EF[tF] ?? [];
        for (let UF = 0; UF < VF.length; UF++) {
          const yF = VF[UF],
            ZF = LF[EF[yF].name];
          ZF && FF(ZF[GF], yF)
        }
      }
      forEachChildWithCtx(FF, LF) {
        this.forEachChild(((yF, EF) => LF(FF, yF, EF)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function ny(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
      var yF;
      Object.defineProperty(FF, GF, {
        value: (yF = LF, new Py(yF)),
        enumerable: !1,
        writable: !0
      })
    }

    function Iy(FF, LF, yF, EF, UF, ZF, uF) {
      void 0 !== uF ? uF(LF, EF, ZF) : "string" === typeof yF ? LL[yF]?.(LF, EF, ZF) : null != yF[Symbol.metadata] ? (LL.number(LF, EF[pF], ZF), (UF & VF.ADD) === VF.ADD && FF.tryEncodeTypeId(LF, yF, EF.constructor, ZF)) : LL.number(LF, EF[pF], ZF)
    }
    const Dy = function(FF, LF, yF, EF, UF, ZF, pF, uF) {
        if (LF[ZF.offset++] = 255 & (EF | UF), UF === VF.DELETE) return;
        const HF = yF.encDescriptor,
          NF = yF.ref,
          rF = NF[wF][EF] ?? NF[HF.names[EF]];
        Iy(FF, LF, HF.types[EF], rF, UF, ZF, HF.encoders[EF])
      },
      Wy = function(FF, LF, yF, EF, UF, ZF) {
        if (LF[ZF.offset++] = 255 & UF, LL.number(LF, EF, ZF), UF === VF.DELETE) return;
        const pF = yF.ref;
        if ((UF & VF.ADD) === VF.ADD) {
          const FF = pF.$indexes.get(EF);
          LL.string(LF, FF, ZF)
        }
        Iy(FF, LF, pF[eF], pF[AF](EF), UF, ZF)
      },
      Ky = function(FF, LF, yF, EF, UF, ZF) {
        if (LF[ZF.offset++] = 255 & UF, LL.number(LF, EF, ZF), UF === VF.DELETE) return;
        const pF = yF.ref;
        Iy(FF, LF, pF[eF], pF[AF](EF), UF, ZF)
      },
      cy = function(FF, LF, yF, EF, UF, ZF) {
        const pF = yF.ref;
        (UF & VF.ADD) === VF.ADD && "function" === typeof pF.set ? Wy(FF, LF, yF, EF, UF, ZF) : Ky(FF, LF, yF, EF, UF, ZF)
      },
      my = function(FF, LF, yF, EF, UF, ZF, uF, HF) {
        const NF = yF.refTarget,
          rF = NF[eF],
          CF = "string" !== typeof rF;
        let JF;
        if (HF && yF.isFiltered && CF) {
          const FF = NF.tmpItems[EF];
          if (!FF) return;
          if (JF = FF[pF], UF === VF.DELETE) UF = VF.DELETE_BY_REFID;
          else if ((UF & VF.ADD) === VF.ADD) UF = VF.ADD_BY_REFID;
          else if ((UF & VF.MOVE) === VF.MOVE) return
        } else if (UF === VF.DELETE && CF) {
          const FF = NF.tmpItems[EF];
          if (!FF) return;
          JF = FF[pF], UF = VF.DELETE_BY_REFID
        } else JF = EF;
        if (LF[ZF.offset++] = 255 & UF, LL.number(LF, JF, ZF), UF === VF.DELETE || UF === VF.DELETE_BY_REFID) return;
        Iy(FF, LF, rF, NF[AF](EF, uF), UF, ZF)
      };

    function hy(FF, LF, yF, EF, UF, ZF, uF) {
      const HF = FF.resyncVisited;
      let NF = HF.get(FF.currentRefId);
      if (void 0 === NF && HF.set(FF.currentRefId, NF = new Set), NF.add(EF), void 0 !== UF && yF === VF.ADD && UF !== ZF) {
        const yF = UF[pF];
        void 0 !== yF && (FF.root.removeRef(yF), uF?.push({
          ref: LF,
          refId: FF.currentRefId,
          op: VF.DELETE,
          dynamicIndex: EF,
          value: void 0,
          previousValue: UF
        }))
      }
    }

    function zy(FF, LF, yF, EF) {
      const VF = LF[pF];
      if (void 0 === VF || yF.has(VF)) return;
      yF.add(VF);
      const UF = LF.constructor[Symbol.metadata],
        ZF = UF?.[tF];
      if (void 0 === ZF) return;
      const uF = UF[nF];
      for (let pF = 0; pF < ZF.length; pF++) {
        const VF = ZF[pF];
        if (void 0 !== uF && uF.includes(VF)) continue;
        const HF = UF[VF],
          NF = LF[HF.name];
        NF && (XE.is(HF.type) ? zy(FF, NF, yF, EF) : By(FF, NF, yF, EF))
      }
    }

    function By(FF, LF, yF, EF) {
      const UF = LF[bF] ?? LF,
        ZF = UF[pF];
      if (void 0 === ZF || yF.has(ZF)) return;
      yF.add(ZF);
      const uF = FF.resyncVisited.get(ZF);
      if (void 0 === uF) return;
      const HF = FF.root;
      UF[JF](uF, ((FF, yF) => {
        EF?.push({
          ref: LF,
          refId: ZF,
          op: VF.DELETE,
          dynamicIndex: yF,
          value: void 0,
          previousValue: FF
        });
        const UF = FF?.[pF];
        void 0 !== UF && HF.removeRef(UF)
      }), (LF => {
        XE.isSchema(LF) && zy(FF, LF, yF, EF)
      }))
    }
    const oy = 1,
      sy = 2,
      Sy = 3,
      ly = 4,
      Oy = 5;

    function jy(FF, LF, yF, EF, UF, ZF, uF, HF, NF) {
      const rF = FF.root;
      let AF;
      if ((LF & VF.DELETE) === VF.DELETE) {
        const FF = UF?.[pF];
        void 0 !== FF && rF.removeRef(FF), LF !== VF.DELETE_AND_ADD && yF[CF](EF), AF = void 0
      }
      if (LF === VF.DELETE);
      else if ("string" === typeof ZF) AF = QL[ZF](uF, HF);
      else if (KL(ZF)) AF = function(FF, LF, yF) {
        return mL(FF, (0, QL[FF.wire])(LF, yF))
      }(ZF.quantized, uF, HF);
      else if (XE.is(ZF)) {
        const yF = QL.number(uF, HF);
        if (AF = rF.refs.get(yF), (LF & VF.ADD) === VF.ADD) {
          const EF = FF.getInstanceType(uF, HF, ZF);
          AF || (AF = FF.createInstanceOfType(EF)), rF.addRef(yF, AF, AF !== UF || LF === VF.DELETE_AND_ADD && AF === UF)
        }
      } else {
        const yF = (JF = Object.keys(ZF)[0], ML[JF]),
          EF = QL.number(uF, HF);
        null !== FF.resyncVisited && function(FF, LF) {
          const yF = FF.resyncVisited;
          yF.has(LF) || yF.set(LF, new Set)
        }(FF, EF);
        const CF = rF.refs.has(EF) ? UF || rF.refs.get(EF) : yF.constructor.initializeForDecoder();
        if (AF = CF.clone(!0), AF[eF] = Object.values(ZF)[0], UF) {
          let FF = UF[pF];
          if (void 0 !== FF && EF !== FF) {
            (LF & VF.DELETE) !== VF.DELETE && rF.removeRef(FF);
            const yF = UF.entries();
            let EF;
            for (;
              (EF = yF.next()) && !EF.done;) {
              const [LF, yF] = EF.value;
              "object" === typeof yF && (FF = yF[pF]), NF?.push({
                ref: UF,
                refId: FF,
                op: VF.DELETE,
                field: LF,
                value: void 0,
                previousValue: yF
              })
            }
          }
        }
        rF.addRef(EF, AF, CF !== UF || LF === VF.DELETE_AND_ADD && CF === UF)
      }
      var JF;
      return AF
    }
    const Yy = function(FF, LF, yF, EF, VF) {
        const UF = LF[yF.offset++],
          ZF = EF.constructor[Symbol.metadata],
          pF = UF >> 6 << 6,
          uF = UF % (pF || 255),
          HF = ZF[uF];
        if (void 0 === HF) return console.warn("@colyseus/schema: field not defined at", {
          index: uF,
          ref: EF.constructor.name,
          metadata: ZF
        }), -1;
        const NF = !0 === HF.deprecated,
          rF = NF ? void 0 : EF[AF](uF),
          CF = jy(FF, pF, EF, uF, rF, HF.type, LF, yF, VF);
        NF || (null !== CF && void 0 !== CF && (EF[HF.name] = CF), rF !== CF && VF?.push({
          ref: EF,
          refId: FF.currentRefId,
          op: pF,
          field: HF.name,
          value: CF,
          previousValue: rF
        }))
      },
      xy = function(FF, LF, yF, EF, UF) {
        const ZF = EF[bF] ?? EF,
          pF = LF[yF.offset++];
        if (pF === VF.CLEAR) return FF.removeChildRefs(ZF, UF), void ZF.clear();
        const uF = QL.number(LF, yF),
          HF = ZF[eF],
          NF = ZF.constructor.COLLECTION_KIND;
        let rF;
        (pF & VF.ADD) === VF.ADD ? NF === oy ? (rF = QL.string(LF, yF), ZF.setIndex(uF, rF)) : rF = uF : rF = ZF.getIndex(uF);
        const CF = ZF[AF](uF),
          JF = jy(FF, pF, EF, uF, CF, HF, LF, yF, UF);
        if (null !== FF.resyncVisited && hy(FF, EF, pF, rF, CF, JF, UF), null !== JF && void 0 !== JF) switch (NF) {
          case oy:
            ZF.$items.set(rF, JF);
            break;
          case sy:
            ZF.$setAt(uF, JF, null !== FF.resyncVisited && pF === VF.ADD ? VF.REPLACE : pF);
            break;
          case Sy:
          case ly:
          case Oy:
            ZF.$items.has(uF) || (ZF.$items.set(uF, JF), "number" === typeof ZF.$refId && uF >= ZF.$refId && (ZF.$refId = uF + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${ZF.constructor?.name} \u2014 item at index ${uF} was not stored.`)
        }
        CF !== JF && UF?.push({
          ref: EF,
          refId: FF.currentRefId,
          op: pF,
          dynamicIndex: rF,
          value: JF,
          previousValue: CF
        })
      },
      Ty = function(FF, LF, yF, EF, UF) {
        const ZF = EF[bF] ?? EF;
        let pF, uF = LF[yF.offset++];
        if (uF === VF.CLEAR) return FF.removeChildRefs(ZF, UF), void ZF.clear();
        if (uF === VF.REVERSE) return void ZF.items.reverse();
        if (uF === VF.DELETE_BY_REFID) {
          const uF = QL.number(LF, yF),
            HF = FF.root.refs.get(uF);
          if (void 0 === HF) return;
          if (FF.root.removeRef(uF), pF = ZF.findIndex((FF => FF === HF)), -1 === pF) return;
          return ZF[CF](pF), void UF?.push({
            ref: EF,
            refId: FF.currentRefId,
            op: VF.DELETE,
            dynamicIndex: pF,
            value: void 0,
            previousValue: HF
          })
        }
        if (uF === VF.ADD_BY_REFID) {
          const EF = QL.number(LF, yF),
            VF = FF.root.refs.get(EF);
          VF && (pF = ZF.findIndex((FF => FF === VF))), -1 !== pF && void 0 !== pF || (pF = ZF.length)
        } else pF = QL.number(LF, yF);
        const HF = ZF[eF];
        let NF = pF;
        const rF = ZF.items[pF],
          AF = jy(FF, uF, EF, pF, rF, HF, LF, yF, UF);
        null !== FF.resyncVisited && hy(FF, EF, uF, pF, rF, AF, UF), null !== AF && void 0 !== AF && AF !== rF && ZF.$setAt(pF, AF, null !== FF.resyncVisited && uF === VF.ADD ? VF.REPLACE : uF), rF !== AF && UF?.push({
          ref: EF,
          refId: FF.currentRefId,
          op: uF,
          dynamicIndex: NF,
          value: AF,
          previousValue: rF
        })
      };
    class iy extends Error {}

    function dy(FF, LF, yF, EF) {
      if (!(FF instanceof LF)) throw new iy(`a '${LF.name}' was expected, but '${FF&&FF.constructor.name}' was provided in ${yF.constructor.name}#${EF}`)
    }
    const FE = (FF, LF) => {
        const yF = FF.toString(),
          EF = LF.toString();
        return yF < EF ? -1 : yF > EF ? 1 : 0
      },
      LE = {
        get: (FF, LF) => "symbol" === typeof LF || isNaN(LF) ? Reflect.get(FF, LF) : FF.items[LF],
        set: (FF, LF, yF) => {
          if ("symbol" !== typeof LF && !isNaN(LF)) {
            if (void 0 === yF || null === yF) FF.$deleteAt(LF);
            else {
              let EF;
              if (yF[GF]) {
                dy(yF, FF[eF], FF, LF);
                const UF = FF.items[LF];
                FF.isMovingItems ? (EF = FF.$wireIndex(Number(LF)), void 0 !== UF ? yF[GF].isNew ? FF[GF].indexedOperation(EF, VF.MOVE_AND_ADD) : (FF[GF].getChange(EF) & VF.DELETE) === VF.DELETE ? FF[GF].indexedOperation(EF, VF.DELETE_AND_MOVE) : FF[GF].indexedOperation(EF, VF.MOVE) : yF[GF].isNew && FF[GF].indexedOperation(EF, VF.ADD), yF[GF].setParent(FF, FF[GF].root, EF)) : EF = FF.$changeAt(Number(LF), yF), void 0 !== UF && UF[GF].root?.remove(UF[GF])
              } else EF = FF.$changeAt(Number(LF), yF);
              FF.items[LF] = yF, void 0 !== EF && (FF.tmpItems[EF] = yF)
            }
            return !0
          }
          return Reflect.set(FF, LF, yF)
        },
        deleteProperty: (FF, LF) => ("number" === typeof LF ? FF.$deleteAt(LF) : delete FF[LF], !0),
        has: (FF, LF) => "symbol" === typeof LF || isNaN(Number(LF)) ? Reflect.has(FF, LF) : Reflect.has(FF.items, LF)
      };
    class yE {
      [GF];
      [pF];
      [bF];
      [eF];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[HF] = my;
      static[NF] = Ty;
      static COLLECTION_KIND = sy;
      static[rF](FF, LF, yF) {
        if (!yF) return !0;
        const EF = FF[bF] ?? FF;
        return "string" === typeof EF[eF] || yF.isChangeTreeVisible(EF.tmpItems[LF]?.[GF])
      }
      static is(FF) {
        return Array.isArray(FF) || void 0 !== FF.array
      }
      static from(FF) {
        return new yE(...Array.from(FF))
      }
      constructor() {
        this[eF] = void 0, this[bF] = this;
        const FF = new Proxy(this, LE);
        return Object.defineProperty(this, GF, {
          value: new ky(FF, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), FF
      }
      static initializeForDecoder() {
        const FF = Object.create(yE.prototype);
        FF.items = [], FF.isMovingItems = !1, FF._needsCompaction = !1, FF[eF] = void 0, FF[bF] = FF;
        const LF = new Proxy(FF, LE);
        return ny(FF, LF), LF
      }
      set length(FF) {
        0 === FF ? this.clear() : FF < this.items.length ? this.splice(FF, this.length - FF) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[GF].pause()
      }
      resumeTracking() {
        this[GF].resume()
      }
      untracked(FF) {
        return this[GF].untracked(FF)
      }
      get isTrackingPaused() {
        return this[GF].paused
      }
      push() {
        const FF = this[bF],
          LF = FF.items,
          yF = FF.tmpItems,
          EF = FF[GF],
          UF = FF[eF];
        let ZF = yF.length;
        for (let pF = 0, uF = arguments.length; pF < uF; pF++, ZF++) {
          const uF = pF < 0 || arguments.length <= pF ? void 0 : arguments[pF];
          if (void 0 === uF || null === uF) return;
          "object" === typeof uF && UF && dy(uF, UF, FF, pF), EF.indexedOperation(ZF, VF.ADD), LF.push(uF), yF.push(uF), uF[GF]?.setParent(this, EF.root, ZF)
        }
        return ZF
      }
      pop() {
        const FF = this[bF],
          LF = FF.tmpItems,
          yF = FF.deletedIndexes;
        let EF = -1;
        for (let UF = LF.length - 1; UF >= 0; UF--)
          if (!0 !== yF[UF]) {
            EF = UF;
            break
          } if (EF < 0) return;
        const VF = FF.$isUnsentAdd(EF);
        return FF[GF].delete(EF), VF ? FF.$cancelAdd(EF) : yF[EF] = !0, FF.items.pop()
      }
      at(FF) {
        return FF < 0 && (FF += this.length), this.items[FF]
      }
      $wireIndex(FF) {
        const LF = this.deletedIndexes;
        if (0 === LF.length) return FF;
        const yF = this.tmpItems;
        let EF = 0;
        for (let VF = 0; VF < yF.length; VF++)
          if (!0 !== LF[VF]) {
            if (EF === FF) return VF;
            EF++
          } return yF.length + (FF - EF)
      }
      $isUnsentAdd(FF) {
        const LF = this[GF];
        return 0 === (576 & LF.flags) && !LF.paused && "string" !== typeof this[eF] && LF.operationAt(FF) === VF.ADD
      }
      $cancelAdd(FF) {
        let LF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const yF = this[GF],
          EF = this.tmpItems[FF];
        this.tmpItems.splice(FF, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(FF, 1), yF.removeAt(FF, 1);
        const VF = EF?.[GF];
        void 0 !== VF && void 0 === VF.root && VF.removeParent(this), LF && this.$reindexChildren(FF)
      }
      $reindexChildren(FF, LF) {
        if (!this[GF].hasFilteredFields) return;
        if ("string" === typeof this[eF]) return;
        const yF = this.tmpItems,
          EF = yF.length;
        if (void 0 !== LF)
          for (; FF < EF && yF[FF] === LF[FF];) FF++;
        for (let VF = FF; VF < EF; VF++) yF[VF]?.[GF]?.setParentIndex(this, VF)
      }
      $changeAt(FF, LF) {
        if (void 0 === LF || null === LF) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[FF] === LF) return;
        const yF = void 0 !== this.items[FF] ? "object" === typeof LF ? VF.DELETE_AND_ADD : VF.REPLACE : VF.ADD,
          EF = this.$wireIndex(FF),
          UF = this[GF];
        return UF.change(EF, yF), LF[GF]?.setParent(this, UF.root, EF), EF
      }
      $deleteAt(FF, LF) {
        this[GF].delete(this.$wireIndex(FF), LF)
      }
      $setAt(FF, LF, yF) {
        yF === VF.ADD && void 0 !== this.items[FF] ? this.items.splice(FF, 0, LF) : yF === VF.DELETE_AND_MOVE ? (this.items.splice(FF, 1), this.items[FF] = LF) : (FF > this.items.length && (this._needsCompaction = !0), this.items[FF] = LF)
      }
      clear() {
        const FF = this[bF];
        if (0 === FF.items.length) return;
        const LF = FF[GF];
        LF.forEachChild(((FF, yF) => {
          LF.root?.remove(FF)
        })), LF.discard(), LF.operation(VF.CLEAR), FF.items.length = 0, FF.tmpItems.length = 0
      } [QF]() {
        const FF = this[bF] ?? this,
          LF = FF[GF];
        if (LF.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const yF = FF.items;
        for (let EF = 0; EF < yF.length; EF++) yF[EF]?.[QF]?.();
        FF.items.length = 0, FF.tmpItems.length = 0, FF.deletedIndexes.length = 0, LF.recycle(), FF[pF] = void 0
      }
      concat() {
        return new yE(...this.items.concat(...arguments))
      }
      join(FF) {
        return this.items.join(FF)
      }
      reverse() {
        const FF = this[bF],
          LF = FF[GF];
        if (LF.has() || FF.deletedIndexes.length > 0) {
          const LF = FF.items.slice().reverse();
          return this.clear(), this.push(...LF), this
        }
        return LF.operation(VF.REVERSE), FF.items.reverse(), FF.tmpItems.reverse(), FF.$reindexChildren(0), this
      }
      shift() {
        const FF = this[bF],
          LF = FF.items;
        if (0 === LF.length) return;
        const yF = FF[GF],
          EF = FF.deletedIndexes;
        let UF = 0;
        for (; !0 === EF[UF];) UF++;
        const ZF = FF.$isUnsentAdd(UF);
        return yF.delete(UF, VF.DELETE), ZF ? FF.$cancelAdd(UF) : EF[UF] = !0, LF.shift()
      }
      slice(FF, LF) {
        const yF = new yE;
        return yF.push(...this.items.slice(FF, LF)), yF
      }
      sort() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FE;
        const LF = this[bF];
        LF.isMovingItems = !0;
        const yF = LF[GF];
        return LF.items.sort(FF).forEach(((FF, LF) => yF.change(LF, VF.REPLACE))), LF.tmpItems.sort(FF), LF.$reindexChildren(0), LF.isMovingItems = !1, this
      }
      splice(FF, LF) {
        const yF = this[bF],
          EF = yF[GF],
          UF = yF.items,
          ZF = yF.tmpItems,
          pF = yF.deletedIndexes,
          uF = UF.length,
          HF = ZF.length;
        for (var NF = arguments.length, rF = new Array(NF > 2 ? NF - 2 : 0), AF = 2; AF < NF; AF++) rF[AF - 2] = arguments[AF];
        const CF = rF.length,
          JF = [];
        for (let VF = 0; VF < HF; VF++) !0 !== pF[VF] && JF.push(VF);
        let eF;
        if (uF > FF) {
          void 0 === LF && (LF = uF - FF);
          for (let UF = FF; UF < FF + LF; UF++) {
            const FF = JF[UF],
              LF = yF.$isUnsentAdd(FF);
            EF.delete(FF, VF.DELETE), LF ? (eF ??= []).push(FF) : pF[FF] = !0
          }
        } else LF = 0;
        if (CF > 0) {
          const UF = JF[FF] ?? uF,
            HF = Math.min(CF, LF);
          for (let FF = 0; FF < HF; FF++) {
            const LF = UF + FF;
            let yF;
            const uF = void 0 !== eF ? eF.indexOf(LF) : -1; - 1 !== uF ? (eF.splice(uF, 1), yF = VF.ADD) : yF = pF[LF] ? VF.DELETE_AND_ADD : VF.ADD, EF.indexedOperation(LF, yF), ZF[LF] = rF[FF], pF[LF] = !1, rF[FF][GF]?.setParent(this, EF.root, LF)
          }
          const NF = CF - HF;
          if (NF > 0) {
            const FF = UF + HF;
            EF.insertAt(FF, NF);
            for (let LF = 0; LF < NF; LF++) rF[HF + LF][GF]?.setParent(this, EF.root, FF + LF);
            pF.length > 0 && pF.splice(FF, 0, ...new Array(NF).fill(!1)), ZF.splice(FF, 0, ...rF.slice(HF)), yF.$reindexChildren(FF + NF)
          }
        }
        if (void 0 !== eF && eF.length > 0) {
          for (let FF = eF.length - 1; FF >= 0; FF--) yF.$cancelAdd(eF[FF], !1);
          yF.$reindexChildren(eF[0])
        }
        return EF.root?.enqueueChangeTree(EF), UF.splice(FF, LF, ...rF)
      }
      unshift() {
        const FF = this[bF],
          LF = FF[GF];
        LF.unshift(arguments.length);
        for (let EF = 0; EF < arguments.length; EF++)(EF < 0 || arguments.length <= EF ? void 0 : arguments[EF])?.[GF]?.setParent(this, LF.root, EF);
        const yF = FF.deletedIndexes;
        return yF.length > 0 && yF.unshift(...new Array(arguments.length).fill(!1)), FF.tmpItems.unshift(...arguments), FF.$reindexChildren(arguments.length), FF.items.unshift(...arguments)
      }
      indexOf(FF, LF) {
        return this.items.indexOf(FF, LF)
      }
      lastIndexOf(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(FF, LF)
      }
      every(FF, LF) {
        return this.items.every(FF, LF)
      }
      some(FF, LF) {
        return this.items.some(FF, LF)
      }
      forEach(FF, LF) {
        return this.items.forEach(FF, LF)
      }
      map(FF, LF) {
        return this.items.map(FF, LF)
      }
      filter(FF, LF) {
        return this.items.filter(FF, LF)
      }
      reduce(FF, LF) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(FF, LF) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(FF, LF) {
        return this.items.find(FF, LF)
      }
      findIndex(FF, LF) {
        return this.items.findIndex(FF, LF)
      }
      fill(FF, LF, yF) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(FF, LF, yF) {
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
        return yE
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
      includes(FF, LF) {
        return this.items.includes(FF, LF)
      }
      flatMap(FF, LF) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(FF) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(FF, LF) {
        const yF = this.items.slice();
        return FF < 0 && (FF += this.length), yF[FF] = LF, new yE(...yF)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(FF) {
        return this.items.slice().sort(FF)
      }
      toSpliced(FF, LF) {
        for (var yF = arguments.length, EF = new Array(yF > 2 ? yF - 2 : 0), VF = 2; VF < yF; VF++) EF[VF - 2] = arguments[VF];
        const UF = this.items.slice();
        return UF.splice.apply(UF, arguments), UF
      }
      shuffle() {
        return this.move((FF => {
          let LF = this.items.length;
          for (; 0 != LF;) {
            let FF = Math.floor(Math.random() * LF);
            LF--, [this[LF], this[FF]] = [this[FF], this[LF]]
          }
        }))
      }
      move(FF) {
        return this.isMovingItems = !0, FF(this), this.isMovingItems = !1, this
      } [AF](FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const yF = this[bF] ?? this;
        return LF || yF.deletedIndexes[FF] ? yF.items[FF] : yF.tmpItems[FF] || yF.items[FF]
      } [CF](FF) {
        const LF = this[bF] ?? this;
        LF.items[FF] = void 0, LF._needsCompaction = !0
      } [vF]() {
        const FF = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, FF), this.deletedIndexes.length = 0)
      } [MF]() {
        const FF = this[bF] ?? this;
        FF._needsCompaction && (FF._needsCompaction = !1, FF.items = FF.items.filter((FF => void 0 !== FF)))
      } [JF](FF, LF, yF) {
        const EF = this[bF] ?? this,
          VF = EF.items;
        let UF = !1;
        for (let ZF = 0; ZF < VF.length; ZF++) {
          const pF = VF[ZF];
          FF.has(ZF) ? yF(pF) : (UF = !0, LF(pF, ZF), EF[CF](ZF))
        }
        UF && EF[MF]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((FF => "function" === typeof FF.toJSON ? FF.toJSON() : FF))
      }
      clone(FF) {
        let LF;
        return FF ? (LF = new yE, LF.push(...this.items)) : LF = new yE(...this.map((FF => FF[GF] ? FF.clone() : FF))), LF
      }
    }
    aL("array", {
      constructor: yE
    });
    class EE {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(FF) {
        const LF = this.indexByKey[FF];
        return void 0 === LF ? void 0 : LF
      }
      assign(FF) {
        const LF = this.nextIndex++;
        return this.indexByKey[FF] = LF, this.keyByIndex.set(LF, FF), LF
      }
      snapshot(FF, LF) {
        (this.snapshots ??= new Map).set(FF, LF)
      }
      forgetSnapshot(FF) {
        this.snapshots?.delete(FF)
      }
      snapshotAt(FF) {
        return this.snapshots?.get(FF)
      }
      setIndex(FF, LF) {
        this.keyByIndex.set(FF, LF), this.indexByKey[LF] = FF
      }
      keyOf(FF) {
        return this.keyByIndex.get(FF)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [FF] of this.snapshots) {
            const LF = this.keyByIndex.get(FF);
            void 0 !== LF && (delete this.indexByKey[LF], this.keyByIndex.delete(FF))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class VE {
      [GF];
      [pF];
      childType;
      [eF];
      $items = new Map;
      journal = new EE;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(FF) {
        (this._stream ??= gL()).maxPerTick = FF
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(FF) {
        (this._stream ??= gL()).priority = FF
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[HF] = Wy;
      static[NF] = xy;
      static COLLECTION_KIND = oy;
      static[rF](FF, LF, yF) {
        if (!yF || "string" === typeof FF[eF]) return !0;
        const EF = FF[AF](LF) ?? FF.journal.snapshotAt(LF);
        return yF.isChangeTreeVisible(EF[GF])
      }
      static is(FF) {
        return void 0 !== FF.map
      }
      constructor(FF) {
        if (Object.defineProperty(this, GF, {
            value: new ky(this),
            enumerable: !1,
            writable: !0
          }), this[eF] = void 0, FF)
          if (FF instanceof Map || FF instanceof VE) FF.forEach(((FF, LF) => this.set(LF, FF)));
          else
            for (const LF in FF) this.set(LF, FF[LF])
      }
      static initializeForDecoder() {
        const FF = Object.create(VE.prototype);
        return FF.$items = new Map, FF.journal = new EE, FF[eF] = void 0, ny(FF), FF
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return VE
      }
      set(FF, LF) {
        if (void 0 === LF || null === LF) throw new Error(`MapSchema#set('${FF}', ${LF}): trying to set ${LF} value on '${FF}'.`);
        "object" === typeof LF && this[eF] && dy(LF, this[eF], this, FF), FF = FF.toString();
        const yF = this[GF],
          EF = void 0 !== LF[GF],
          UF = this.journal;
        let ZF, pF = UF.indexOf(FF);
        if (void 0 !== pF) {
          ZF = VF.REPLACE;
          const yF = this.$items.get(FF);
          if (yF === LF) return;
          EF && (ZF = VF.DELETE_AND_ADD, void 0 !== yF && yF[GF].root?.remove(yF[GF])), void 0 !== UF.snapshotAt(pF) && UF.forgetSnapshot(pF)
        } else pF = UF.assign(FF), ZF = VF.ADD;
        return this.$items.set(FF, LF), ZF === VF.ADD && yF.isStreamCollection ? void 0 !== yF.root && tL(this, yF.root, pF) : yF.change(pF, ZF), EF && LF[GF].setParent(this, yF.root, pF), this
      }
      get(FF) {
        return this.$items.get(FF)
      }
      getOrInsert(FF, LF) {
        return this.$items.has(FF) ? this.$items.get(FF) : (this.set(FF, LF), LF)
      }
      getOrInsertComputed(FF, LF) {
        if (this.$items.has(FF)) return this.$items.get(FF);
        const yF = LF(FF);
        return this.set(FF, yF), yF
      }
      delete(FF) {
        if (!this.$items.has(FF)) return !1;
        const LF = this.journal.indexOf(FF),
          yF = this.$items.get(FF),
          EF = this[GF];
        if (EF.isStreamCollection) {
          const VF = EF.root;
          let UF = !1;
          return void 0 !== VF && (UF = XL(this, VF, this[pF], LF)), void 0 !== yF?.[GF] && VF?.remove(yF[GF]), this.$items.delete(FF), UF || this.journal.snapshot(LF, yF), !0
        }
        return this.journal.snapshot(LF, yF), EF.delete(LF), this.$items.delete(FF)
      }
      clear() {
        const FF = this[GF];
        FF.discard(), FF.forEachChild(((LF, yF) => {
          FF.root?.remove(LF)
        })), this.journal.reset(), this.$items.clear(), FF.operation(VF.CLEAR)
      } [QF]() {
        const FF = this[GF];
        if (FF.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((FF => FF?.[QF]?.())), this.$items.clear(), this.journal.reset(), FF.recycle(), this[pF] = void 0
      }
      has(FF) {
        return this.$items.has(FF)
      }
      forEach(FF) {
        this.$items.forEach(FF)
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
        this[GF].pause()
      }
      resumeTracking() {
        this[GF].resume()
      }
      untracked(FF) {
        return this[GF].untracked(FF)
      }
      get isTrackingPaused() {
        return this[GF].paused
      }
      setIndex(FF, LF) {
        this.journal.setIndex(FF, LF)
      }
      getIndex(FF) {
        return this.journal.keyOf(FF)
      } [AF](FF) {
        const LF = this.journal.keyOf(FF);
        return void 0 !== LF ? this.$items.get(LF) : void 0
      } [CF](FF) {
        const LF = this.journal.keyOf(FF);
        void 0 !== LF && (this.$items.delete(LF), this.journal.keyByIndex.delete(FF))
      } [JF](FF, LF, yF) {
        let EF = null;
        if (this.$items.forEach(((VF, UF) => {
            FF.has(UF) ? yF(VF) : ((EF ??= new Set).add(UF), LF(VF, UF))
          })), null !== EF) {
          EF.forEach((FF => {
            this.$items.delete(FF), delete this.journal.indexByKey[FF]
          }));
          const FF = [];
          this.journal.keyByIndex.forEach(((LF, yF) => {
            EF.has(LF) && FF.push(yF)
          }));
          for (let LF = 0; LF < FF.length; LF++) this.journal.keyByIndex.delete(FF[LF])
        }
      } [vF]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(FF) {
        IL(this, FF)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (FF => {
          let [LF, yF] = FF;
          return [LF, "function" === typeof yF.toJSON ? yF.toJSON() : yF]
        })))
      }
      clone(FF) {
        let LF;
        return FF ? LF = Object.assign(new VE, this) : (LF = new VE, this.forEach(((FF, yF) => {
          FF[GF] ? LF.set(yF, FF.clone()) : LF.set(yF, FF)
        }))), LF
      }
    }
    aL("map", {
      constructor: VE
    });
    class UE {
      [GF];
      [pF];
      [eF];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(FF) {
        (this._stream ??= gL()).maxPerTick = FF
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(FF) {
        (this._stream ??= gL()).priority = FF
      }
      static[HF] = Ky;
      static[NF] = xy;
      static COLLECTION_KIND = ly;
      static[rF](FF, LF, yF) {
        return !yF || "string" === typeof FF[eF] || yF.isChangeTreeVisible((FF[AF](LF) ?? FF.deletedItems[LF])[GF])
      }
      static is(FF) {
        return void 0 !== FF.collection
      }
      constructor(FF) {
        Object.defineProperty(this, GF, {
          value: new ky(this),
          enumerable: !1,
          writable: !0
        }), this[eF] = void 0, FF && FF.forEach((FF => this.add(FF)))
      }
      static initializeForDecoder() {
        const FF = Object.create(UE.prototype);
        return FF.$items = new Map, FF.deletedItems = {}, FF.$refId = 0, FF[eF] = void 0, ny(FF), FF
      }
      add(FF) {
        const LF = this.$refId++,
          yF = this[GF];
        return this.$items.set(LF, FF), yF.isStreamCollection ? void 0 !== yF.root && tL(this, yF.root, LF) : yF.change(LF), void 0 !== FF[GF] && FF[GF].setParent(this, yF.root, LF), LF
      }
      at(FF) {
        const LF = Array.from(this.$items.keys())[FF];
        return this.$items.get(LF)
      }
      entries() {
        return this.$items.entries()
      }
      delete(FF) {
        const LF = this.$items.entries();
        let yF, EF;
        for (;
          (EF = LF.next()) && !EF.done;)
          if (FF === EF.value[1]) {
            yF = EF.value[0];
            break
          } if (void 0 === yF) return !1;
        const VF = this[GF];
        if (VF.isStreamCollection) {
          const FF = VF.root,
            LF = this.$items.get(yF);
          return void 0 !== FF && XL(this, FF, this[pF], yF), void 0 !== LF?.[GF] && FF?.remove(LF[GF]), this.deletedItems[yF] = LF, this.$items.delete(yF)
        }
        return this.deletedItems[yF] = VF.delete(yF), this.$items.delete(yF)
      }
      clear() {
        const FF = this[GF];
        FF.discard(), FF.forEachChild(((LF, yF) => {
          FF.root?.remove(LF)
        })), this.$items.clear(), FF.operation(VF.CLEAR)
      } [QF]() {
        const FF = this[GF];
        if (FF.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((FF => FF?.[QF]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, FF.recycle(), this[pF] = void 0
      }
      has(FF) {
        return Array.from(this.$items.values()).some((LF => LF === FF))
      }
      forEach(FF) {
        this.$items.forEach(((LF, yF, EF) => FF(LF, yF, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[GF].pause()
      }
      resumeTracking() {
        this[GF].resume()
      }
      untracked(FF) {
        return this[GF].untracked(FF)
      }
      get isTrackingPaused() {
        return this[GF].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(FF, LF) {}
      getIndex(FF) {
        return FF
      } [AF](FF) {
        return this.$items.get(FF)
      } [CF](FF) {
        this.$items.delete(FF)
      } [JF](FF, LF, yF) {
        let EF = null;
        if (this.$items.forEach(((VF, UF) => {
            FF.has(UF) ? yF(VF) : ((EF ??= []).push(UF), LF(VF, UF))
          })), null !== EF)
          for (let VF = 0; VF < EF.length; VF++) this[CF](EF[VF])
      } [vF]() {
        for (const FF in this.deletedItems) delete this.deletedItems[FF]
      }
      _dropView(FF) {
        IL(this, FF)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const FF = [];
        return this.forEach(((LF, yF) => {
          FF.push("function" === typeof LF.toJSON ? LF.toJSON() : LF)
        })), FF
      }
      clone(FF) {
        let LF;
        return FF ? LF = Object.assign(new UE, this) : (LF = new UE, this.forEach((FF => {
          FF[GF] ? LF.add(FF.clone()) : LF.add(FF)
        }))), LF
      }
    }
    aL("collection", {
      constructor: UE
    });
    class ZE {
      [GF];
      [pF];
      [eF];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(FF) {
        (this._stream ??= gL()).maxPerTick = FF
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(FF) {
        (this._stream ??= gL()).priority = FF
      }
      static[HF] = Ky;
      static[NF] = xy;
      static COLLECTION_KIND = Sy;
      static[rF](FF, LF, yF) {
        return !yF || "string" === typeof FF[eF] || yF.isVisible((FF[AF](LF) ?? FF.deletedItems[LF])[GF])
      }
      static is(FF) {
        return void 0 !== FF.set
      }
      constructor(FF) {
        Object.defineProperty(this, GF, {
          value: new ky(this),
          enumerable: !1,
          writable: !0
        }), this[eF] = void 0, FF && FF.forEach((FF => this.add(FF)))
      }
      static initializeForDecoder() {
        const FF = Object.create(ZE.prototype);
        return FF.$items = new Map, FF.deletedItems = {}, FF.$refId = 0, FF[eF] = void 0, ny(FF), FF
      }
      add(FF) {
        if (this.has(FF)) return !1;
        const LF = this.$refId++,
          yF = this[GF];
        return this.$items.set(LF, FF), yF.isStreamCollection ? void 0 !== yF.root && tL(this, yF.root, LF) : yF.change(LF, VF.ADD), void 0 !== FF[GF] && FF[GF].setParent(this, yF.root, LF), LF
      }
      entries() {
        return this.$items.entries()
      }
      delete(FF) {
        const LF = this.$items.entries();
        let yF, EF;
        for (;
          (EF = LF.next()) && !EF.done;)
          if (FF === EF.value[1]) {
            yF = EF.value[0];
            break
          } if (void 0 === yF) return !1;
        const VF = this[GF];
        if (VF.isStreamCollection) {
          const FF = VF.root,
            LF = this.$items.get(yF);
          return void 0 !== FF && XL(this, FF, this[pF], yF), void 0 !== LF?.[GF] && FF?.remove(LF[GF]), this.deletedItems[yF] = LF, this.$items.delete(yF)
        }
        return this.deletedItems[yF] = VF.delete(yF), this.$items.delete(yF)
      }
      clear() {
        const FF = this[GF];
        FF.discard(), this.$items.clear(), FF.operation(VF.CLEAR)
      } [QF]() {
        const FF = this[GF];
        if (FF.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((FF => FF?.[QF]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, FF.recycle(), this[pF] = void 0
      }
      has(FF) {
        const LF = this.$items.values();
        let yF, EF = !1;
        for (;
          (yF = LF.next()) && !yF.done;)
          if (FF === yF.value) {
            EF = !0;
            break
          } return EF
      }
      forEach(FF) {
        this.$items.forEach(((LF, yF, EF) => FF(LF, yF, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[GF].pause()
      }
      resumeTracking() {
        this[GF].resume()
      }
      untracked(FF) {
        return this[GF].untracked(FF)
      }
      get isTrackingPaused() {
        return this[GF].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(FF, LF) {}
      getIndex(FF) {
        return FF
      } [AF](FF) {
        return this.$items.get(FF)
      } [CF](FF) {
        this.$items.delete(FF)
      } [JF](FF, LF, yF) {
        let EF = null;
        if (this.$items.forEach(((VF, UF) => {
            FF.has(UF) ? yF(VF) : ((EF ??= []).push(UF), LF(VF, UF))
          })), null !== EF)
          for (let VF = 0; VF < EF.length; VF++) this[CF](EF[VF])
      } [vF]() {
        for (const FF in this.deletedItems) delete this.deletedItems[FF]
      }
      _dropView(FF) {
        IL(this, FF)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const FF = [];
        return this.forEach(((LF, yF) => {
          FF.push("function" === typeof LF.toJSON ? LF.toJSON() : LF)
        })), FF
      }
      clone(FF) {
        let LF;
        return FF ? LF = Object.assign(new ZE, this) : (LF = new ZE, this.forEach((FF => {
          FF[GF] ? LF.add(FF.clone()) : LF.add(FF)
        }))), LF
      }
    }
    aL("set", {
      constructor: ZE
    });
    class pE {
      [GF];
      [pF];
      [eF];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(FF) {
        (this._stream ??= gL()).maxPerTick = FF
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(FF) {
        (this._stream ??= gL()).priority = FF
      }
      static $isStream = !0;
      static[HF] = Ky;
      static[NF] = xy;
      static COLLECTION_KIND = Oy;
      static[rF](FF, LF, yF) {
        if (!yF) return !0;
        const EF = FF[AF](LF);
        return void 0 !== EF && yF.isVisible(EF[GF])
      }
      static is(FF) {
        return FF && void 0 !== FF.stream
      }
      constructor() {
        Object.defineProperty(this, GF, {
          value: new ky(this),
          enumerable: !1,
          writable: !0
        }), this[eF] = void 0
      }
      static initializeForDecoder() {
        const FF = Object.create(pE.prototype);
        return FF.$items = new Map, FF.$nextPosition = 0, FF._itemIndex = new Map, FF[eF] = void 0, ny(FF), FF
      }
      add(FF) {
        if (this._itemIndex.has(FF)) return -1;
        const LF = this.$nextPosition++;
        this.$items.set(LF, FF), this._itemIndex.set(FF, LF);
        const yF = this[GF].root;
        return void 0 !== FF[GF] && FF[GF].setParent(this, yF, LF), void 0 !== yF && tL(this, yF, LF), LF
      }
      remove(FF) {
        const LF = this._itemIndex.get(FF);
        if (void 0 === LF) return !1;
        this._itemIndex.delete(FF), this.$items.delete(LF);
        const yF = this[GF].root;
        return void 0 !== yF && (XL(this, yF, this[pF], LF), void 0 !== FF[GF] && yF.remove(FF[GF])), !0
      }
      has(FF) {
        return this._itemIndex.has(FF)
      }
      clear() {
        const FF = this[GF].root;
        if (void 0 !== FF) {
          ! function(FF, LF, yF) {
            const EF = FF._stream;
            if (void 0 !== EF) {
              EF.broadcastPending.clear();
              for (const FF of EF.sentBroadcast) EF.broadcastDeletes.add(FF);
              EF.sentBroadcast.clear(), LF.forEachActiveView((FF => {
                EF.pendingByView.get(FF.id)?.clear();
                const LF = EF.sentByView.get(FF.id);
                if (void 0 !== LF && LF.size > 0) {
                  let EF = FF.changes.get(yF);
                  void 0 === EF && (EF = new Map, FF.changes.set(yF, EF));
                  for (const FF of LF) EF.set(FF, VF.DELETE);
                  LF.clear()
                }
              }))
            }
          }(this, FF, this[pF]);
          for (const LF of this.$items.values()) void 0 !== LF[GF] && FF.remove(LF[GF])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(FF) {
        for (const [LF, yF] of this.$items) FF(yF, LF, this)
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
      setIndex(FF, LF) {}
      getIndex(FF) {
        return FF
      } [AF](FF) {
        return this.$items.get(FF)
      } [CF](FF) {
        const LF = this.$items.get(FF);
        void 0 !== LF && (this._itemIndex.delete(LF), this.$items.delete(FF))
      } [JF]() {} [vF]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const FF = [];
        return this.forEach((LF => {
          FF.push("function" === typeof LF?.toJSON ? LF.toJSON() : LF)
        })), FF
      }
      clone(FF) {
        if (FF) {
          return Object.assign(new pE, this)
        }
        const LF = new pE;
        return LF.maxPerTick = this.maxPerTick, this.forEach((FF => {
          LF.add("function" === typeof FF?.clone ? FF.clone() : FF)
        })), LF
      }
      _dropView(FF) {
        IL(this, FF)
      }
      _unregister() {}
    }
    aL("stream", {
      constructor: pE
    });
    class uE {
      [aF] = !0;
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
      constructor(FF) {
        this._type = FF
      }
      default (FF) {
        return this._default = FF, this._hasDefault = !0, this
      }
      view(FF) {
        return this._view = FF ?? -1, this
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
        const FF = this._type;
        if (FF && "object" === typeof FF && void 0 !== FF.array) throw new Error(qL);
        return this._stream = !0, this
      }
      priority(FF) {
        return this._streamPriority = FF, this
      }
      deprecated() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = FF, this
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

    function HE(FF) {
      return null != FF && !0 === FF[aF]
    }

    function NE(FF) {
      return () => new uE(FF)
    }

    function rE(FF) {
      if (HE(FF)) {
        const LF = FF._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof LF?`use the type name instead: t.array("${LF}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return FF
    }

    function AE(FF) {
      return new uE({
        quantized: WL(FF)
      })
    }
    const CE = Object.freeze({
        string: NE("string"),
        number: NE("number"),
        boolean: NE("boolean"),
        int8: NE("int8"),
        uint8: NE("uint8"),
        int16: NE("int16"),
        uint16: NE("uint16"),
        int32: NE("int32"),
        uint32: NE("uint32"),
        int64: NE("int64"),
        uint64: NE("uint64"),
        float32: NE("float32"),
        float64: NE("float64"),
        bigint64: NE("bigint64"),
        biguint64: NE("biguint64"),
        ref: FF => new uE(FF),
        array: FF => new uE({
          array: rE(FF)
        }),
        map: FF => new uE({
          map: rE(FF)
        }),
        set: FF => new uE({
          set: rE(FF)
        }),
        collection: FF => new uE({
          collection: rE(FF)
        }),
        stream: FF => {
          const LF = new uE({
            stream: rE(FF)
          });
          return LF._stream = !0, LF
        },
        quantized: AE,
        angle: FF => AE({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: FF?.bits ?? 16
        })
      }),
      JE = -1;

    function GE(FF) {
      return zL.register(FF), FF
    }

    function eE() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JE;
      return function(LF, yF) {
        const EF = jL.initialize(LF.constructor);
        jL.setTag(EF, yF, FF)
      }
    }

    function bE(FF, LF) {
      const yF = jL.initialize(FF.constructor);
      jL.setUnreliable(yF, LF)
    }

    function vE(FF, LF) {
      const yF = jL.initialize(FF.constructor);
      jL.setPatchOnly(yF, LF)
    }

    function QE(FF, LF) {
      const yF = jL.initialize(FF.constructor);
      jL.setFullStateOnly(yF, LF)
    }

    function ME(FF, LF) {
      return function(yF, EF) {
        const VF = yF.constructor;
        if (!FF) throw new Error(`${VF.name}: @type() reference provided for "${EF}" is undefined. Make sure you don't have any circular dependencies.`);
        FF = oL(FF, `${VF.name}.${EF}`), zL.register(VF);
        const UF = Object.getPrototypeOf(VF)[Symbol.metadata],
          ZF = jL.initialize(VF);
        let pF = ZF[EF];
        if (void 0 !== ZF[pF]) {
          if (ZF[pF].deprecated) return;
          if (void 0 !== ZF[pF].type) {
            const FF = new Error(`@colyseus/schema: Duplicate '${EF}' definition on '${VF.name}'.\nCheck @type() annotation`);
            throw new Error(`${FF.message} ${FF.stack.split("\n")[4].trim()}`)
          }
        } else pF = ZF[fF] ?? (UF && UF[fF]) ?? -1, pF++;
        if (LF && LF.manual) jL.addField(ZF, pF, EF, FF, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: LF,
            childType: yF
          } = BL(FF);
          jL.addField(ZF, pF, EF, FF, aE(EF, pF, yF, LF))
        }
        ZF[RF][EF] && Object.defineProperty(yF, EF, ZF[RF][EF]), ("string" === typeof FF || KL(FF)) && (ZF[gF] || Object.defineProperty(ZF, gF, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), ZF[gF][pF] = "string" === typeof FF ? LL[FF] : hL(FF.quantized))
      }
    }
    const wE = {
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

    function aE(FF, LF, yF, EF) {
      let UF;
      return UF = EF ? function(FF, LF, yF, EF) {
        const UF = EF.constructor === yE,
          ZF = EF.constructor === VE;
        return function(FF) {
          const EF = this[wF],
            pF = EF[LF];
          if (FF !== pF) {
            if (void 0 !== FF && null !== FF) {
              if (!UF || FF instanceof yE)
                if (!ZF || FF instanceof VE) FF[eF] = yF;
                else {
                  const LF = new VE;
                  if (LF[eF] = yF, FF instanceof Map) FF.forEach(((FF, yF) => LF.set(yF, FF)));
                  else
                    for (const yF in FF) LF.set(yF, FF[yF]);
                  FF = LF
                }
              else {
                const LF = new yE;
                LF[eF] = yF, LF.push(...FF), FF = LF
              }
              const EF = this[GF],
                HF = this.constructor;
              void 0 !== pF && null !== pF && pF[GF] ? (EF.root?.remove(pF[GF]), HF[uF](EF, LF, VF.DELETE_AND_ADD)) : HF[uF](EF, LF, VF.ADD), FF[GF]?.setParent(this, EF.root, LF)
            } else void 0 !== pF && null !== pF && this[GF].delete(LF);
            EF[LF] = FF
          }
        }
      }(0, LF, yF, EF) : "string" === typeof yF ? function(FF, LF, yF) {
        const EF = wE[yF],
          UF = "string" === yF,
          ZF = "boolean" === yF;
        return function(yF) {
          const pF = this[wF],
            HF = pF[LF];
          if (yF !== HF) {
            if (void 0 !== yF && null !== yF) {
              if (!ZF && void 0 !== EF && typeof yF !== EF && (!UF || null !== yF)) {
                const LF = yF && yF.constructor ? ` (${yF.constructor.name})` : "";
                throw new iy(`a '${EF}' was expected, but '${JSON.stringify(yF)}'${LF} was provided in ${this.constructor.name}#${FF}`)
              }
              this.constructor[uF](this[GF], LF, VF.ADD)
            } else void 0 !== HF && null !== HF && this[GF].delete(LF);
            pF[LF] = yF
          }
        }
      }(FF, LF, yF) : KL(yF) ? function(FF, LF, yF) {
        return function(EF) {
          const UF = this[wF],
            ZF = UF[LF];
          if (void 0 !== EF && null !== EF) {
            if ("number" !== typeof EF) throw new iy(`a 'number' was expected, but '${JSON.stringify(EF)}' was provided in ${this.constructor.name}#${FF}`);
            if ((EF = mL(yF, cL(yF, EF))) === ZF) return;
            this.constructor[uF](this[GF], LF, VF.ADD)
          } else {
            if (EF === ZF) return;
            void 0 !== ZF && null !== ZF && this[GF].delete(LF)
          }
          UF[LF] = EF
        }
      }(FF, LF, yF.quantized) : function(FF, LF, yF) {
        return function(EF) {
          const UF = this[wF],
            ZF = UF[LF];
          if (EF !== ZF) {
            if (void 0 !== EF && null !== EF) {
              dy(EF, yF, this, FF);
              const UF = this[GF],
                pF = this.constructor;
              void 0 !== ZF && null !== ZF && ZF[GF] ? (UF.root?.remove(ZF[GF]), pF[uF](UF, LF, VF.DELETE_AND_ADD)) : pF[uF](UF, LF, VF.ADD), EF[GF]?.setParent(this, UF.root, LF)
            } else void 0 !== ZF && null !== ZF && this[GF].delete(LF);
            UF[LF] = EF
          }
        }
      }(FF, LF, yF), {
        get: function() {
          return this[wF][LF]
        },
        set: UF,
        enumerable: !0,
        configurable: !0
      }
    }

    function RE() {
      let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(LF, yF) {
        const EF = jL.initialize(LF.constructor);
        jL.setDeprecated(EF, yF), FF && (EF[RF] ??= {}, EF[RF][yF] = {
          get: function() {
            throw new Error(`${yF} is deprecated.`)
          },
          set: function(FF) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(LF, yF, EF[RF][yF]))
      }
    }
    let qE = !1;

    function gE(FF, LF, yF) {
      qE || (qE = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let EF in LF) ME(LF[EF], yF)(FF.prototype, EF);
      return FF
    }

    function fE(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XE;
      if (null == FF || "object" !== typeof FF) throw new Error(`schema(): first argument must be a fields object (got ${typeof FF}).`);
      const EF = {},
        VF = {},
        UF = {},
        ZF = {},
        pF = (FF, LF) => {
          if (LF.hasDefault)((FF, LF) => {
            "function" === typeof LF ? ZF[FF] = LF : LF && "function" === typeof LF.clone ? ZF[FF] = () => LF.clone() : UF[FF] = LF
          })(FF, LF.default);
          else if (!LF.optional) {
            const yF = function(FF) {
              if (FF && "object" === typeof FF) {
                if (void 0 !== FF.array) return () => new yE;
                if (void 0 !== FF.map) return () => new VE;
                if (void 0 !== FF.set) return () => new ZE;
                if (void 0 !== FF.collection) return () => new UE;
                if (void 0 !== FF.stream) return () => new pE
              } else if ("function" === typeof FF && XE.is(FF) && (!FF.prototype.initialize || 0 === FF.prototype.initialize.length)) return () => new FF
            }(LF.type);
            yF && (ZF[FF] = yF)
          }
        },
        uF = {},
        HF = [],
        NF = [],
        rF = {},
        AF = [],
        CF = [],
        JF = {},
        GF = [];
      for (const wF in FF) {
        const yF = FF[wF],
          UF = `schema(${LF?`'${LF}'`:""}): field '${wF}'`;
        if (HE(yF)) {
          const FF = yF.toDefinition();
          if (FF.noSync) {
            if (void 0 !== FF.view || FF.unreliable || FF.patchOnly || FF.fullStateOnly || FF.stream) throw new Error(`${UF} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            pF(wF, FF);
            continue
          }
          if (FF.patchOnly && FF.fullStateOnly) throw new Error(`${UF} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const LF = oL(FF.type, UF);
          if ("function" === typeof LF && !XE.is(LF)) throw new Error(`${UF} is a synced ref to non-Schema class '${LF.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          EF[wF] = LF, void 0 !== FF.view && (uF[wF] = FF.view), FF.unreliable && HF.push(wF), FF.patchOnly && NF.push(wF), FF.deprecated && (rF[wF] = FF.deprecatedThrows), FF.fullStateOnly && AF.push(wF), FF.stream && CF.push(wF), void 0 !== FF.streamPriority && (JF[wF] = FF.streamPriority), FF.optional && GF.push(wF), pF(wF, FF)
        } else {
          if ("function" !== typeof yF) throw new Error(`${UF} must be a t.* builder, Schema subclass, or method (got ${typeof yF}).`);
          XE.is(yF) ? (EF[wF] = yF, yF.prototype.initialize && 0 !== yF.prototype.initialize.length || (ZF[wF] = () => new yF)) : VF[wF] = yF
        }
      }
      const eF = FF => {
          for (const LF in UF) FF[LF] = UF[LF];
          for (const LF in ZF) FF[LF] = ZF[LF]()
        },
        bF = () => {
          const FF = {};
          return eF(FF), FF
        },
        vF = "function" === typeof VF.initialize,
        QF = VF.initialize ?? yF._initialize,
        MF = class extends yF {
          constructor() {
            for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
            const VF = LF[0];
            void 0 === VF ? (super(), eF(this)) : super(Object.assign(bF(), vF ? (FF => {
              const LF = Object.keys(EF),
                yF = {};
              for (const EF in FF) LF.includes(EF) || (yF[EF] = FF[EF]);
              return yF
            })(VF) : VF)), QF && new.target === MF && QF.apply(this, LF)
          }
        };
      LF && Object.defineProperty(MF, "name", {
        value: LF
      }), jL.setFields(MF, EF), MF._getDefaultValues = bF, MF._initialize = QF, Object.assign(MF.prototype, VF);
      for (const wF in uF) eE(uF[wF])(MF.prototype, wF);
      for (const wF of HF) bE(MF.prototype, wF);
      for (const wF of NF) vE(MF.prototype, wF);
      for (const wF in rF) RE(rF[wF])(MF.prototype, wF);
      if (AF.length > 0 || CF.length > 0) {
        const FF = MF[Symbol.metadata];
        for (const LF of AF) jL.setFullStateOnly(FF, LF);
        for (const LF of CF) jL.setStream(FF, LF);
        for (const LF in JF) jL.setStreamPriority(FF, LF, JF[LF])
      }
      if (GF.length > 0) {
        const FF = MF[Symbol.metadata];
        for (const LF of GF) FF[FF[LF]].optional = !0
      }
      return MF.extend = (FF, LF) => fE(FF, LF, MF), MF
    }

    function tE(FF) {
      const LF = FF[GF].root,
        yF = {
          ops: {},
          refs: []
        };
      let EF = LF.changes.next;
      for (; EF;) {
        const FF = EF.changeTree;
        void 0 !== FF ? (yF.refs.push(`refId#${FF.ref[pF]}`), FF.forEach(((FF, LF) => {
          if (FF < 0 || !LF) return;
          const EF = VF[LF];
          yF.ops[EF] || (yF.ops[EF] = 0), yF.ops[EF]++
        })), EF = EF.next) : EF = EF.next
      }
      return yF
    }
    class XE {
      static[HF] = Dy;
      static[NF] = Yy;
      [pF];
      [wF];
      static initialize(FF) {
        Object.defineProperty(FF, GF, {
          value: new ky(FF),
          enumerable: !1,
          writable: !0
        }), FF[wF] = []
      }
      static initializeForDecoder() {
        const FF = Object.create(this.prototype);
        return ny(FF), FF[wF] = [], FF
      }
      static reset(FF) {
        const LF = FF?.[GF];
        if (void 0 === LF || "function" !== typeof LF.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== LF.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${FF.constructor.name}) with multiple parents.`);
        FF[QF]()
      } [QF]() {
        const FF = this.constructor[Symbol.metadata],
          LF = FF?.[tF] ?? [],
          yF = this[wF];
        for (let EF = 0; EF < LF.length; EF++) {
          const FF = yF[LF[EF]];
          FF?.[QF]?.()
        }
        this[GF].recycle(), this[pF] = void 0
      }
      static is(FF) {
        const LF = FF[Symbol.metadata];
        return "object" === typeof LF && null !== LF
      }
      static isSchema(FF) {
        return "function" === typeof FF?.assign
      }
      static[uF](FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VF.ADD;
        FF.change(LF, yF)
      }
      static[rF](FF, LF, yF) {
        const EF = FF.constructor[Symbol.metadata],
          VF = EF[LF]?.tag;
        return void 0 === yF ? void 0 === VF : void 0 === VF || (VF === JE ? yF.isChangeTreeVisible(FF[GF]) : yF.hasTagOnTree(FF[GF], VF))
      }
      constructor(FF) {
        XE.initialize(this), FF && XE.assignProps(this, FF)
      }
      assign(FF) {
        return XE.assignProps(this, FF), this
      }
      static assignProps(FF, LF) {
        const yF = FF.constructor[Symbol.metadata];
        if (yF && void 0 !== yF[fF])
          for (let VF = 0; VF <= yF[fF]; VF++) {
            const EF = yF[VF];
            if (!EF) continue;
            const UF = LF[EF.name];
            void 0 !== UF && (FF[EF.name] = UF)
          }
        const EF = Object.keys(LF);
        for (let VF = 0; VF < EF.length; VF++) {
          const UF = EF[VF];
          yF && void 0 !== yF[UF] || (FF[UF] = LF[UF])
        }
      }
      restore(FF) {
        const LF = this.constructor[Symbol.metadata];
        for (const yF in LF) {
          const EF = LF[yF],
            VF = EF.name,
            UF = EF.type,
            ZF = FF[VF];
          if (void 0 !== ZF && null !== ZF)
            if ("string" === typeof UF) this[VF] = ZF;
            else if (XE.is(UF)) {
            const FF = new UF;
            FF.restore(ZF), this[VF] = FF
          } else if ("object" === typeof UF) {
            const FF = Object.keys(UF)[0],
              LF = UF[FF];
            if ("map" === FF) {
              const FF = this[VF];
              for (const yF in ZF)
                if (XE.is(LF)) {
                  const EF = new LF;
                  EF.restore(ZF[yF]), FF.set(yF, EF)
                } else FF.set(yF, ZF[yF])
            } else if ("array" === FF) {
              const FF = this[VF];
              for (let yF = 0; yF < ZF.length; yF++)
                if (XE.is(LF)) {
                  const EF = new LF;
                  EF.restore(ZF[yF]), FF.push(EF)
                } else FF.push(ZF[yF])
            }
          }
        }
        return this
      }
      setDirty(FF, LF) {
        const yF = this.constructor[Symbol.metadata];
        this[GF].change(yF[yF[FF]].index, LF)
      }
      pauseTracking() {
        this[GF].pause()
      }
      resumeTracking() {
        this[GF].resume()
      }
      untracked(FF) {
        return this[GF].untracked(FF)
      }
      get isTrackingPaused() {
        return this[GF].paused
      }
      clone() {
        const FF = Object.create(this.constructor.prototype);
        XE.initialize(FF);
        const LF = this.constructor[Symbol.metadata];
        for (const yF in LF) {
          const EF = LF[yF].name;
          "object" === typeof this[EF] && "function" === typeof this[EF]?.clone ? FF[EF] = this[EF].clone() : FF[EF] = this[EF]
        }
        return FF
      }
      toJSON() {
        const FF = {},
          LF = this.constructor[Symbol.metadata];
        for (const yF in LF) {
          const EF = LF[yF],
            VF = EF.name;
          EF.deprecated || null === this[VF] || "undefined" === typeof this[VF] || (FF[VF] = "function" === typeof this[VF].toJSON ? this[VF].toJSON() : this[VF])
        }
        return FF
      }
      discardAllChanges() {
        this[GF].discardAll()
      } [AF](FF) {
        return this[this.constructor[Symbol.metadata][FF].name]
      } [CF](FF) {
        this[this.constructor[Symbol.metadata][FF].name] = void 0
      }
      static debugRefIds(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          EF = arguments.length > 3 ? arguments[3] : void 0,
          VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const UF = LF ? ` - ${JSON.stringify(FF.toJSON())}` : "",
          ZF = FF[GF],
          uF = FF[pF],
          HF = EF ? EF.root.refCount[uF] : ZF.refCount,
          NF = HF > 1 ? ` [\xd7${HF}]` : "";
        let rF = `${function(FF){return new Array(FF).fill(0).map(((LF,yF)=>yF===FF-1?"\u2514\u2500 ":"   ")).join("")}(yF)}${VF}${FF.constructor.name} (refId: ${uF})${NF}${UF}\n`;
        return ZF.forEachChild(((VF, UF) => {
          let ZF = UF;
          "number" === typeof UF && FF.$indexes && (ZF = FF.$indexes.get(UF) ?? UF);
          const pF = void 0 !== FF.forEach && void 0 !== ZF ? `["${ZF}"]: ` : "";
          rF += this.debugRefIds(VF.ref, LF, yF + 1, EF, pF)
        })), rF
      }
      static debugRefIdEncodingOrder(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const yF = [],
          EF = FF[GF];
        if ("changes" === LF) {
          let FF = EF.root.changes?.next;
          for (; FF;) FF.changeTree && yF.push(FF.changeTree.ref[pF]), FF = FF.next;
          return yF
        }
        const VF = "allFilteredChanges" === LF,
          UF = new Set,
          ZF = FF => {
            UF.has(FF) || (UF.add(FF), FF.isFiltered === VF && yF.push(FF.ref[pF]), FF.forEachChild(((FF, LF) => ZF(FF))))
          };
        return ZF(EF), yF
      }
      static debugRefIdsFromDecoder(FF) {
        return this.debugRefIds(FF.state, !1, 0, FF)
      }
      static debugChanges(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const yF = FF[GF],
          EF = LF ? "allChanges" : "changes";
        let UF = `${FF.constructor.name} (${FF[pF]}) -> .${EF}:\n`;
        return LF ? yF.forEachLive((FF => {
          UF += `- [${FF}]: ADD (${JSON.stringify(yF.getValue(Number(FF),!0))})\n`
        })) : yF.forEach(((FF, LF) => {
          FF < 0 || !LF || (UF += `- [${FF}]: ${VF[LF]} (${JSON.stringify(yF.getValue(Number(FF),!1))})\n`)
        })), UF
      }
    }
    UF(XE);
    const kE = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class PE {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const FF = {};
        for (const LF in this.changeTrees) FF[LF] = this.changeTrees[LF].refCount;
        return FF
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
      enqueueFilterRefresh(FF) {
        this.types.hasFilters && (FF.flags & ty || (FF.flags |= ty, this.pendingFilterRefresh.push(FF)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(FF) {
        this._freeViewIds.push(FF)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(FF) {
        this.activeViews.set(FF.id, new WeakRef(FF))
      }
      unregisterView(FF) {
        this.activeViews.delete(FF.id);
        const LF = FF.id;
        for (const yF of this.streamTrees) yF._dropView(LF)
      }
      forEachActiveView(FF) {
        for (const [LF, yF] of this.activeViews) {
          const EF = yF.deref();
          if (void 0 !== EF) FF(EF);
          else {
            this.activeViews.delete(LF);
            for (const FF of this.streamTrees) FF._dropView(LF)
          }
        }
      }
      registerStream(FF) {
        this.streamTrees.add(FF)
      }
      unregisterStream(FF) {
        this.streamTrees.delete(FF)
      }
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = FF, this.nextUniqueId = LF
      }
      add(FF) {
        const LF = FF.ref;
        void 0 === LF[pF] && (kE.value = this.nextUniqueId++, Object.defineProperty(LF, pF, kE));
        const yF = LF[pF],
          EF = void 0 === this.changeTrees[yF];
        EF && (this.changeTrees[yF] = FF), FF.needsRestage && (FF.needsRestage = !1, FF.forEachLiveWithCtx(FF, yy));
        const VF = EF ? 0 : FF.refCount;
        return FF.refCount = VF + 1, VF > 0 && this.enqueueFilterRefresh(FF), EF
      }
      remove(FF) {
        const LF = FF.refCount - 1;
        if (LF <= 0) {
          if (FF.root = void 0, delete this.changeTrees[FF.ref[pF]], FF.isStreamCollection) {
            const LF = FF.ref;
            LF._unregister?.(), this.unregisterStream(LF)
          }
          this.removeFromQueue(FF), this.removeFromUnreliableQueue(FF), FF.refCount = 0, FF.needsRestage = !0, FF.forEachChild(((LF, yF) => {
            LF.removeParent(FF.ref) && (void 0 === LF.parentRef || LF.refCount > 0 ? this.remove(LF) : this.moveNextToParent(LF))
          }))
        } else FF.refCount = LF, this.enqueueFilterRefresh(FF), this.recursivelyMoveNextToParent(FF);
        return LF
      }
      recursivelyMoveNextToParent(FF) {
        this.moveNextToParent(FF), FF.forEachChild(((FF, LF) => this.recursivelyMoveNextToParent(FF)))
      }
      moveNextToParent(FF) {
        FF.changesNode && this._moveNextToParentInList(this.changes, FF, FF.changesNode, "changesNode"), FF.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, FF, FF.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(FF, LF, yF, EF) {
        const VF = LF.parent;
        if (!VF || !VF[GF]) return;
        const UF = VF[GF][EF];
        UF && UF !== yF && (yF.position > UF.position || (yF.prev ? yF.prev.next = yF.next : FF.next = yF.next, yF.next ? yF.next.prev = yF.prev : FF.tail = yF.prev, yF.prev = FF.tail, yF.next = void 0, FF.tail.next = yF, FF.tail = yF, yF.position = FF.nextPosition++))
      }
      enqueueChangeTree(FF) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF.changesNode) || (FF.changesNode = this._appendToList(this.changes, FF))
      }
      enqueueUnreliable(FF) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF.unreliableChangesNode) || (FF.unreliableChangesNode = this._appendToList(this.unreliableChanges, FF))
      }
      _appendToList(FF, LF) {
        const yF = this._nodePool;
        let EF;
        return yF.length > 0 ? (EF = yF.pop(), EF.changeTree = LF, EF.next = void 0, EF.prev = void 0) : EF = {
          changeTree: LF,
          next: void 0,
          prev: void 0,
          position: 0
        }, FF.next ? (EF.prev = FF.tail, FF.tail.next = EF, FF.tail = EF) : (FF.nextPosition = 0, FF.next = EF, FF.tail = EF), EF.position = FF.nextPosition++, EF
      }
      releaseNode(FF) {
        FF.changeTree = void 0, FF.prev = void 0, FF.next = void 0, this._nodePool.push(FF)
      }
      removeFromQueue(FF) {
        return this._removeNode(this.changes, FF, FF.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(FF) {
        return this._removeNode(this.unreliableChanges, FF, FF.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(FF, LF, yF, EF) {
        return !(!yF || yF.changeTree !== LF) && (yF.prev ? yF.prev.next = yF.next : FF.next = yF.next, yF.next ? yF.next.prev = yF.prev : FF.tail = yF.prev, LF[EF] = void 0, this.releaseNode(yF), !0)
      }
    }

    function nE(FF, LF) {
      if (-1 === LF || LF >= FF.length) return !1;
      const yF = FF.length - 1;
      for (let EF = LF; EF < yF; EF++) FF[EF] = FF[EF + 1];
      return FF.length = yF, !0
    }

    function IE(FF, LF, yF) {
      const EF = ~yF,
        VF = FF.changeTrees;
      for (const UF in VF) {
        const FF = VF[UF],
          yF = FF.visibleViews;
        void 0 !== yF && LF < yF.length && (yF[LF] &= EF);
        const ZF = FF.subscribedViews;
        void 0 !== ZF && LF < ZF.length && (ZF[LF] &= EF);
        const pF = FF.tagViews;
        void 0 !== pF && pF.forEach((FF => {
          LF < FF.length && (FF[LF] &= EF)
        }))
      }
    }
    const DE = new FinalizationRegistry((FF => {
      let {
        root: LF,
        id: yF,
        slot: EF,
        bit: VF
      } = FF;
      IE(LF, EF, VF), LF.activeViews.delete(yF);
      for (const UF of LF.streamTrees) UF._dropView(yF);
      LF.releaseViewId(yF)
    }));

    function WE(FF) {
      if (void 0 === FF) return "undefined";
      if (null === FF) return "null";
      const LF = typeof FF;
      return "string" === LF ? JSON.stringify(FF.length > 30 ? `${FF.slice(0,30)}\u2026` : FF) : "object" !== LF && "function" !== LF ? `${LF} ${String(FF)}` : Array.isArray(FF) ? `Array(${FF.length})` : FF.constructor?.name ?? "Object"
    }
    class KE {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = FF, FF && (this.items = [])
      }
      _bindRoot(FF) {
        void 0 === this._root && (this._root = FF, this.id = FF.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), FF.registerView(this), DE.register(this, {
          root: FF,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), IE(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), DE.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(FF) {
        const LF = FF.visibleViews,
          yF = this._slot;
        return void 0 !== LF && yF < LF.length && 0 !== (LF[yF] & this._bit)
      }
      markVisible(FF) {
        const LF = this._slot;
        let yF = FF.visibleViews;
        for (void 0 === yF && (yF = FF.visibleViews = []); yF.length <= LF;) yF.push(0);
        yF[LF] |= this._bit
      }
      unmarkVisible(FF) {
        const LF = FF.visibleViews;
        if (void 0 === LF) return;
        const yF = this._slot;
        yF < LF.length && (LF[yF] &= ~this._bit)
      }
      isSubscribed(FF) {
        const LF = FF.subscribedViews,
          yF = this._slot;
        return void 0 !== LF && yF < LF.length && 0 !== (LF[yF] & this._bit)
      }
      _setSubscribed(FF) {
        const LF = this._slot;
        let yF = FF.subscribedViews;
        for (void 0 === yF && (yF = FF.subscribedViews = []); yF.length <= LF;) yF.push(0);
        yF[LF] |= this._bit
      }
      _clearSubscribed(FF) {
        const LF = FF.subscribedViews;
        if (void 0 === LF) return;
        const yF = this._slot;
        yF < LF.length && (LF[yF] &= ~this._bit)
      }
      hasTagOnTree(FF, LF) {
        const yF = FF.tagViews;
        if (void 0 === yF) return !1;
        const EF = this._slot,
          VF = this._bit;
        for (let UF = LF; 0 !== UF; UF &= UF - 1) {
          const FF = yF.get(UF & -UF);
          if (void 0 !== FF && EF < FF.length && 0 !== (FF[EF] & VF)) return !0
        }
        return !1
      }
      addTag(FF, LF) {
        if (LF === JE) return;
        let yF = FF.tagViews;
        void 0 === yF && (yF = FF.tagViews = new Map);
        const EF = this._slot,
          VF = this._bit;
        for (let UF = LF; UF > 0; UF &= UF - 1) {
          const FF = UF & -UF;
          let LF = yF.get(FF);
          for (void 0 === LF && (LF = [], yF.set(FF, LF)); LF.length <= EF;) LF.push(0);
          LF[EF] |= VF
        }
      }
      removeTag(FF, LF) {
        if (LF === JE) return;
        const yF = FF.tagViews;
        if (void 0 === yF) return;
        const EF = this._slot,
          VF = ~this._bit;
        for (let UF = LF; UF > 0; UF &= UF - 1) {
          const FF = yF.get(UF & -UF);
          void 0 !== FF && EF < FF.length && (FF[EF] &= VF)
        }
      }
      removeAllTagsOnTree(FF) {
        const LF = FF.tagViews;
        if (void 0 === LF) return;
        const yF = this._slot,
          EF = ~this._bit;
        LF.forEach((FF => {
          yF < FF.length && (FF[yF] &= EF)
        }))
      }
      add(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JE,
          yF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(FF, LF, yF, !1)
      }
      _addImmediate(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JE;
        this._add(FF, LF, !0, !0)
      }
      _add(FF, LF, yF, EF) {
        const UF = FF?.[GF];
        if (!UF) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${WE(FF)}`), !1;
        const ZF = UF.parent;
        if (!ZF && 0 !== FF[pF]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${UF.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== UF.root && this._bindRoot(UF.root);
        const uF = ZF?.[GF];
        if (!EF && uF?.isStreamCollection) return nL(ZF, this.id, UF.parentIndex), !0;
        const HF = FF.constructor[Symbol.metadata],
          NF = this.isVisible(UF);
        if (!this.iterable || !yF || NF && -1 !== this.items.indexOf(FF) || this.items.push(FF), this.markVisible(UF), yF && ZF && this.addParentOf(UF, LF), !EF && UF.isStreamCollection) return !0;
        if (LF === JE && UF.isNew) return this._markSubtreeVisible(UF, LF), !1;
        let rF = this.changes.get(FF[pF]);
        void 0 === rF && (rF = new Map, this.changes.set(FF[pF], rF));
        let AF = !1;
        const CF = UF.encDescriptor.tags;
        if (UF.forEachChild(((FF, yF) => {
            const EF = CF[yF];
            if (void 0 !== EF) {
              if (!(EF === JE || LF !== JE && 0 !== (EF & LF))) return
            }
            this.add(FF.ref, LF, !1) && (AF = !0)
          })), LF !== JE) {
          this.addTag(UF, LF);
          const FF = HF?.[kF];
          if (void 0 !== FF)
            for (let yF = LF; yF > 0; yF &= yF - 1) FF[yF & -yF]?.forEach((FF => {
              UF.getChange(FF) !== VF.DELETE && rF.set(FF, VF.ADD)
            }))
        }
        if ((LF === JE || !NF) && (!UF.isNew || AF))
          if (UF.isArray && "string" !== typeof UF.refTarget[eF]) UF.refTarget.items.length > 0 && (rF.set(-1, VF.ADD), AF = !0);
          else {
            const FF = UF.encDescriptor.tags;
            UF.forEachLive((yF => {
              const EF = FF[yF];
              (void 0 === EF || EF === JE || LF !== JE && 0 !== (EF & LF)) && (rF.set(yF, VF.ADD), AF = !0)
            }))
          } return AF
      }
      _markSubtreeVisible(FF, LF) {
        const yF = FF.encDescriptor.tags;
        FF.forEachChild(((FF, EF) => {
          const VF = yF[EF];
          if (void 0 !== VF) {
            if (!(VF === JE || LF !== JE && 0 !== (VF & LF))) return
          }
          FF.isNew ? (this.markVisible(FF), this._markSubtreeVisible(FF, LF)) : this._add(FF.ref, LF, !1, !1)
        }))
      }
      addParentOf(FF, LF) {
        const yF = FF.parent[GF],
          EF = FF.parentIndex;
        this.isVisible(yF) || this.markVisible(yF);
        const UF = yF.parent?.[GF];
        if (UF && this.addParentOf(yF, LF), yF.hasFilteredFields && yF.getChange(EF) !== VF.DELETE) {
          let UF = this.changes.get(yF.ref[pF]);
          void 0 === UF && (UF = new Map, this.changes.set(yF.ref[pF], UF));
          const ZF = yF.encDescriptor.tags[EF];
          void 0 !== ZF && ZF !== JE && 0 !== (ZF & LF) && this.addTag(yF, LF), UF.set(yF.isArray ? FF : EF, VF.ADD)
        }
      }
      _touchAncestorsOf(FF) {
        let LF = FF.parent?.[GF];
        if (void 0 === LF) return;
        const yF = [];
        for (; void 0 !== LF;) {
          if (LF.hasFilteredFields) {
            const FF = LF.ref[pF];
            if (this.changes.has(FF)) break;
            yF.push(LF)
          }
          LF = LF.parent?.[GF]
        }
        for (let EF = yF.length - 1; EF >= 0; EF--) this.changes.set(yF[EF].ref[pF], new Map)
      }
      remove(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JE,
          yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const EF = FF?.[GF];
        if (!EF) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${WE(FF)}`), this;
        const UF = EF.parent?.[GF];
        if (UF?.isStreamCollection) return this.unmarkVisible(EF), this.iterable && !yF && nE(this.items, this.items.indexOf(FF)),
          function(FF, LF, yF, EF, UF) {
            const ZF = FF._stream;
            if (void 0 === ZF) return !1;
            const pF = ZF.pendingByView.get(LF);
            if (pF?.has(EF)) return pF.delete(EF), !1;
            const uF = ZF.sentByView.get(LF);
            if (uF?.has(EF)) {
              uF.delete(EF);
              let FF = UF.get(yF);
              return void 0 === FF && (FF = new Map, UF.set(yF, FF)), FF.set(EF, VF.DELETE), !0
            }
          }(EF.parent, this.id, EF.parent[pF], EF.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(EF), this;
        if (EF.isStreamCollection) {
          this.unmarkVisible(EF), this.iterable && !yF && nE(this.items, this.items.indexOf(FF));
          const LF = EF.ref,
            UF = LF._stream;
          if (void 0 !== UF) {
            UF.pendingByView.get(this.id)?.clear();
            const FF = UF.sentByView.get(this.id);
            if (void 0 !== FF && FF.size > 0) {
              const yF = LF[pF];
              let EF = this.changes.get(yF);
              void 0 === EF && (EF = new Map, this.changes.set(yF, EF));
              for (const LF of FF) EF.set(LF, VF.DELETE);
              FF.clear()
            }
          }
          return this
        }
        this.unmarkVisible(EF), this.iterable && !yF && nE(this.items, this.items.indexOf(FF));
        const ZF = EF.ref,
          uF = ZF.constructor[Symbol.metadata],
          HF = ZF[pF];
        this._touchAncestorsOf(EF);
        let NF = this.changes.get(HF);
        if (void 0 === NF && (NF = new Map, this.changes.set(HF, NF)), LF === JE) {
          const FF = EF.parent;
          if (FF && !jL.isValidInstance(FF) && EF.isFiltered) {
            const LF = UF.isArray ? EF : EF.parentIndex,
              yF = FF[pF];
            let ZF = this.changes.get(yF);
            void 0 === ZF ? (ZF = new Map, this.changes.set(yF, ZF)) : ZF.get(LF) === VF.ADD && this._dropPendingEntries(EF), ZF.set(LF, VF.DELETE), this._recursiveDeleteVisibleChangeTree(EF)
          } else uF?.[XF]?.forEach((FF => this._removeViewField(EF, NF, FF)))
        } else {
          const FF = uF?.[kF];
          if (void 0 !== FF)
            for (let yF = LF; yF > 0; yF &= yF - 1) FF[yF & -yF]?.forEach((FF => this._removeViewField(EF, NF, FF)))
        }
        return void 0 === LF ? this.removeAllTagsOnTree(EF) : this.removeTag(EF, LF), this
      }
      has(FF) {
        return this.isVisible(FF[GF])
      }
      hasTag(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JE;
        return this.hasTagOnTree(FF[GF], LF)
      }
      subscribe(FF, LF) {
        const yF = FF?.[GF];
        if (!yF) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${WE(FF)}`), this;
        if (void 0 === this._root && void 0 !== yF.root && this._bindRoot(yF.root), void 0 !== LF)
          if (yF.isStreamCollection) {
            const yF = fL(FF);
            null === LF ? yF.priorityByView?.delete(this.id) : (yF.priorityByView ??= new Map).set(this.id, LF)
          } else {
            const LF = FF?.constructor?.name ?? "collection",
              EF = yF.parent;
            if (void 0 === EF) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${LF} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const FF = EF?.constructor?.[Symbol.metadata]?.[yF.parentIndex]?.name,
                VF = FF ? `${EF.constructor.name}#${FF}` : LF;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${VF} is a ${LF}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(yF)) return this;
        const EF = void 0 !== yF.parent && !this.isVisible(yF);
        if (EF ? (this.addParentOf(yF, JE), this._add(FF, JE, !1, !1)) : this.markVisible(yF), this._setSubscribed(yF), yF.isStreamCollection) {
          const LF = FF;
          yF.forEachChild(((FF, yF) => {
            nL(LF, this.id, yF)
          }))
        } else EF || yF.forEachChild((FF => {
          this.markVisible(FF)
        }));
        return this
      }
      unsubscribe(FF) {
        const LF = FF?.[GF];
        if (!LF) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${WE(FF)}`), this;
        if (!this.isSubscribed(LF)) return this;
        this._clearSubscribed(LF);
        const yF = LF.ref[pF];
        if (LF.isStreamCollection) {
          const LF = FF._stream;
          if (void 0 !== LF) {
            LF.pendingByView.get(this.id)?.clear();
            const FF = LF.sentByView.get(this.id);
            if (void 0 !== FF && FF.size > 0) {
              let LF = this.changes.get(yF);
              void 0 === LF && (LF = new Map, this.changes.set(yF, LF));
              for (const yF of FF) LF.set(yF, VF.DELETE);
              FF.clear()
            }
          }
        } else {
          const FF = LF.isArray;
          let EF = this.changes.get(yF);
          LF.forEachChild(((LF, UF) => {
            void 0 === EF && (EF = new Map, this.changes.set(yF, EF)), EF.set(FF ? LF : UF, VF.DELETE), this.unmarkVisible(LF)
          }))
        }
        return this.unmarkVisible(LF), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let FF = 0, LF = this.items.length; FF < LF; FF++) this.remove(this.items[FF], JE, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(FF) {
        let LF = this.isVisible(FF);
        if (!LF && FF.isVisibilitySharedWithParent)
          if (this.isVisible(FF.parent[GF])) this.markVisible(FF), LF = !0;
          else
            for (let yF = FF.extraParents; void 0 !== yF; yF = yF.next) {
              const EF = yF.ref[GF];
              if (EF.isFiltered && this.isVisible(EF)) {
                this.markVisible(FF), LF = !0;
                break
              }
            }
        return LF
      }
      _recursiveDeleteVisibleChangeTree(FF) {
        FF.forEachChild((FF => {
          this.unmarkVisible(FF), this._recursiveDeleteVisibleChangeTree(FF)
        }))
      }
      _dropPendingEntries(FF) {
        this.changes.delete(FF.ref[pF]), FF.forEachChild((FF => this._dropPendingEntries(FF)))
      }
      _removeViewField(FF, LF, yF) {
        const EF = LF.get(yF) === VF.ADD;
        LF.set(yF, VF.DELETE);
        const UF = FF.ref[FF.encDescriptor.names[yF]],
          ZF = UF?.[GF];
        ZF && (this.unmarkVisible(ZF), this._recursiveDeleteVisibleChangeTree(ZF), EF && this._dropPendingEntries(ZF))
      }
    }

    function cE(FF) {
      FF.structSwitchEmitted || (FF.shouldEmitSwitch && (FF.buffer[FF.it.offset++] = 255, LL.number(FF.buffer, FF.ref[pF], FF.it)), FF.structSwitchEmitted = !0)
    }

    function mE(FF, LF) {
      BE(FF, LF, VF.ADD)
    }

    function hE(FF, LF) {
      if (LF._fullSyncGen === FF.gen) return;
      LF._fullSyncGen = FF.gen;
      if (!FF.hasView || FF.view.isChangeTreeVisible(LF)) {
        const yF = LF.encDescriptor;
        FF.changeTree = LF, FF.ref = LF.ref, FF.encoder = yF.encoder, FF.filter = yF.filter, FF.metadata = yF.metadata, FF.treeIsFiltered = LF.isFiltered, FF.isSchema = yF.isSchema, FF.filterBitmask = yF.filterBitmask, FF.tags = yF.tags, FF.structSwitchEmitted = !1, FF.shouldEmitSwitch = FF.hasView || FF.it.offset > FF.initialOffset || LF !== FF.rootChangeTree, LF.isArray && LF.collDirty.size > 0 && (LF.flags |= 512), Vy(LF, FF, mE)
      }
      by(LF, FF, zE)
    }

    function zE(FF, LF, yF) {
      hE(FF, LF)
    }

    function BE(FF, LF, yF) {
      if (LF < 0) {
        if (FF.treeIsFiltered !== FF.emitFiltered) return;
        return cE(FF), void(FF.buffer[FF.it.offset++] = 255 & Math.abs(LF))
      }
      if ((FF.isSchema ? FF.treeIsFiltered || (LF < 32 ? 0 !== (FF.filterBitmask & 1 << LF) : void 0 !== FF.tags[LF]) : FF.treeIsFiltered) !== FF.emitFiltered) return;
      const EF = FF.isEncodeAll ? VF.ADD : yF;
      void 0 !== EF && (void 0 === FF.filter || FF.filter(FF.ref, LF, FF.view)) && (cE(FF), FF.encoder(FF.self, FF.buffer, FF.changeTree, LF, EF, FF.it, FF.isEncodeAll, FF.hasView, FF.metadata))
    }

    function oE(FF, LF) {
      const yF = new Uint8Array(FF.length + LF.length);
      return yF.set(FF, 0), yF.set(LF, FF.length), yF
    }
    class sE {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(sE.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(FF, LF) {
        this.context = zL.cache(FF.constructor), this.root = LF ?? new PE(this.context), this.setState(FF)
      }
      setState(FF) {
        this.state = FF, this.state[GF].setRoot(this.root)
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
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          LF = arguments.length > 1 ? arguments[1] : void 0,
          yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF.offset;
        return this._encodeChannel(FF, LF, yF, EF, !1)
      }
      encodeUnreliable() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          LF = arguments.length > 1 ? arguments[1] : void 0,
          yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF.offset;
        return this._encodeChannel(FF, LF, yF, EF, !0)
      }
      _encodeChannel(FF, LF, yF, EF, VF) {
        this.root.pendingFilterRefresh.length > 0 && Zy(this.root);
        const UF = void 0 !== LF,
          ZF = this.state[GF],
          pF = this._encodeCtx;
        pF.self = this, pF.buffer = yF, pF.it = FF, pF.view = LF, pF.isEncodeAll = !1, pF.hasView = UF, pF.emitFiltered = UF;
        let uF = VF ? this.root.unreliableChanges : this.root.changes;
        for (; uF = uF.next;) {
          const yF = uF.changeTree;
          if (UF && !LF.isChangeTreeVisible(yF)) continue;
          const HF = VF ? yF.unreliableRecorder : yF;
          if (!HF || !HF.has()) continue;
          const NF = yF.encDescriptor;
          pF.changeTree = yF, pF.ref = yF.ref, pF.encoder = NF.encoder, pF.filter = NF.filter, pF.metadata = NF.metadata, pF.treeIsFiltered = yF.isFiltered, pF.isSchema = NF.isSchema, pF.filterBitmask = NF.filterBitmask, pF.tags = NF.tags, pF.structSwitchEmitted = !1, pF.isRootTree = yF === ZF, pF.shouldEmitSwitch = UF || FF.offset > EF || !pF.isRootTree, HF.forEachWithCtx(pF, BE)
        }
        return VF || UF || !this._isStreamBroadcastMode || this._emitStreamBroadcast(yF, FF), FF.offset > yF.byteLength ? (yF = this._resizeBuffer(yF, FF.offset), FF.offset = EF, this._encodeChannel(FF, LF, yF, EF, VF)) : yF.subarray(0, FF.offset)
      }
      encodeFullSync(FF, LF, yF, EF) {
        let VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : FF.offset;
        this.root.pendingFilterRefresh.length > 0 && Zy(this.root);
        const UF = void 0 !== EF,
          ZF = this.state[GF],
          pF = this._encodeCtx;
        return pF.self = this, pF.buffer = LF, pF.it = FF, pF.view = EF, pF.isEncodeAll = !0, pF.hasView = UF, pF.emitFiltered = yF, pF.gen = ++this._fullSyncGen, pF.initialOffset = VF, pF.rootChangeTree = ZF, hE(pF, ZF), FF.offset > LF.byteLength ? (LF = this._resizeBuffer(LF, FF.offset), FF.offset = VF, this.encodeFullSync(FF, LF, yF, EF, VF)) : LF.subarray(0, FF.offset)
      }
      _resizeBuffer(FF, LF) {
        const yF = Math.ceil(LF / sE.BUFFER_SIZE) * sE.BUFFER_SIZE,
          EF = new Uint8Array(yF);
        return EF.set(FF), FF === this.sharedBuffer && (this.sharedBuffer = EF), EF
      }
      encodeAll() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(FF, LF, !1)
      }
      encodeAllView(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const VF = yF.offset;
        return EF = this.encodeFullSync(yF, EF, !0, FF, VF), oE(EF.subarray(0, LF), EF.subarray(VF, yF.offset))
      }
      ensureCapacity(FF, LF) {
        if (LF + sE.BUFFER_SIZE <= FF.byteLength) return FF;
        const yF = Math.ceil((LF + sE.BUFFER_SIZE) / sE.BUFFER_SIZE) * sE.BUFFER_SIZE,
          EF = new Uint8Array(yF);
        return EF.set(FF.subarray(0, LF)), FF === this.sharedBuffer && (this.sharedBuffer = EF), EF
      }
      encodeView(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          UF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const ZF = yF.offset;
        this._emitStreamPriority(FF);
        for (const uF of FF.changes.keys()) {
          const LF = FF.changes.get(uF),
            UF = this.root.changeTrees[uF];
          if (void 0 === UF) {
            FF.changes.delete(uF);
            continue
          }
          if (0 === LF.size) continue;
          const ZF = UF.encDescriptor,
            HF = ZF.encoder,
            NF = ZF.metadata,
            rF = UF.ref,
            CF = UF.refTarget;
          EF = this.ensureCapacity(EF, yF.offset), EF[yF.offset++] = 255, LL.number(EF, rF[pF], yF);
          for (const [uF, JF] of LF) {
            let LF;
            if (-1 === uF) {
              const FF = CF.tmpItems,
                LF = CF.deletedIndexes;
              for (let ZF = 0; ZF < FF.length; ZF++) void 0 !== FF[ZF] && !0 !== LF[ZF] && HF(this, EF, UF, ZF, VF.ADD, yF, !1, !0, NF);
              continue
            }
            if ("number" === typeof uF) LF = uF;
            else {
              const yF = uF.indexInParent(rF);
              if (void 0 === yF) continue;
              if (LF = yF, JF === VF.ADD && UF.getChange(LF) === VF.DELETE) {
                FF.changes.delete(uF.ref[pF]);
                continue
              }
            }
            HF(this, EF, UF, LF, void 0 !== CF[AF](LF) && JF || VF.DELETE, yF, !1, !0, NF)
          }
        }
        return FF.changes.clear(), EF = this.encode(yF, FF, EF), UF ? oE(EF.subarray(0, LF), EF.subarray(ZF, yF.offset)) : EF.subarray(ZF, yF.offset)
      }
      encodeUnreliableView(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const VF = yF.offset;
        return EF = this.encodeUnreliable(yF, FF, EF, VF), oE(EF.subarray(0, LF), EF.subarray(VF, yF.offset))
      }
      _emitStreamBroadcast(FF, LF) {
        const yF = this.root.streamTrees;
        for (const EF of yF) {
          const yF = EF,
            UF = yF[GF],
            ZF = yF[pF];
          if (void 0 === ZF) continue;
          const uF = yF._stream,
            HF = uF.broadcastDeletes,
            NF = uF.broadcastPending,
            rF = uF.sentBroadcast,
            CF = HF.size > 0,
            JF = NF.size > 0,
            eF = UF.encDescriptor,
            bF = eF.encoder,
            vF = eF.metadata;
          if (CF || JF) {
            if (FF[LF.offset++] = 255, LL.number(FF, ZF, LF), CF) {
              for (const yF of HF) bF(this, FF, UF, yF, VF.DELETE, LF, !1, !1, vF);
              HF.clear()
            }
            const EF = uF.maxPerTick,
              JF = [];
            let eF = 0;
            const QF = [];
            for (const ZF of NF) {
              if (eF >= EF) break;
              const pF = yF[AF](ZF);
              void 0 !== pF ? (bF(this, FF, UF, ZF, VF.ADD, LF, !1, !1, vF), rF.add(ZF), JF.push(pF), QF.push(ZF), eF++) : QF.push(ZF)
            }
            for (const FF of QF) NF.delete(FF);
            for (const yF of JF) {
              const EF = yF[GF];
              if (void 0 === EF) continue;
              const UF = yF[pF];
              if (void 0 === UF) continue;
              FF[LF.offset++] = 255, LL.number(FF, UF, LF);
              const ZF = EF.encDescriptor,
                uF = ZF.encoder,
                HF = ZF.metadata;
              EF.forEachLive((yF => {
                jL.hasUnreliableAtIndex(HF, yF) || uF(this, FF, EF, yF, VF.ADD, LF, !1, !1, HF)
              }))
            }
          }
          for (const EF of rF) {
            const VF = yF[AF](EF);
            if (void 0 === VF) continue;
            const UF = VF[GF];
            if (void 0 === UF || !UF.has()) continue;
            const ZF = VF[pF];
            if (void 0 === ZF) continue;
            FF[LF.offset++] = 255, LL.number(FF, ZF, LF);
            const uF = UF.encDescriptor,
              HF = uF.encoder,
              NF = uF.metadata;
            UF.forEach(((yF, EF) => {
              yF < 0 || jL.hasUnreliableAtIndex(NF, yF) || HF(this, FF, UF, yF, EF, LF, !1, !1, NF)
            }))
          }
        }
      }
      _emitStreamPriority(FF) {
        const LF = this.root.streamTrees;
        if (0 === LF.size) return;
        const yF = FF.id;
        for (const EF of LF) {
          const LF = EF,
            UF = LF._stream,
            ZF = UF.pendingByView.get(yF);
          if (void 0 === ZF || 0 === ZF.size) continue;
          const uF = UF.priorityByView?.get(yF),
            HF = void 0 !== uF,
            NF = UF.priority,
            rF = UF.maxPerTick,
            CF = [],
            JF = [];
          if (HF || void 0 !== NF) {
            const yF = [],
              EF = [];
            let VF = 0;
            for (const UF of ZF) {
              const ZF = LF[AF](UF);
              if (void 0 === ZF) {
                JF.push(UF);
                continue
              }
              const pF = HF ? uF(ZF) : NF(FF, ZF);
              if (VF < rF) {
                let FF = VF++;
                for (; FF > 0 && EF[FF - 1] < pF;) EF[FF] = EF[FF - 1], yF[FF] = yF[FF - 1], FF--;
                EF[FF] = pF, yF[FF] = UF
              } else if (pF > EF[rF - 1]) {
                let FF = rF - 1;
                for (; FF > 0 && EF[FF - 1] < pF;) EF[FF] = EF[FF - 1], yF[FF] = yF[FF - 1], FF--;
                EF[FF] = pF, yF[FF] = UF
              }
            }
            for (let FF = 0; FF < VF; FF++) CF.push(yF[FF])
          } else
            for (const FF of ZF) {
              if (CF.length >= rF) break;
              CF.push(FF)
            }
          for (const FF of JF) ZF.delete(FF);
          const eF = CF.length;
          let bF = UF.sentByView.get(yF);
          void 0 === bF && (bF = new Set, UF.sentByView.set(yF, bF));
          for (let yF = 0; yF < eF; yF++) {
            const EF = CF[yF],
              UF = LF[AF](EF);
            if (void 0 === UF) {
              ZF.delete(EF);
              continue
            }
            FF._addImmediate(UF);
            const uF = UF[GF];
            if (void 0 !== uF) {
              const LF = UF[pF];
              let yF = FF.changes.get(LF);
              void 0 === yF && (yF = new Map, FF.changes.set(LF, yF));
              const EF = uF.metadata;
              uF.forEachLive((FF => {
                jL.hasUnreliableAtIndex(EF, FF) || yF.set(FF, VF.ADD)
              }))
            }
            ZF.delete(EF), bF.add(EF)
          }
        }
      }
      discardChanges() {
        const FF = this.root.changes;
        let LF = FF.next;
        const yF = this.root;
        for (; LF;) {
          const FF = LF.next;
          LF.changeTree.endEncode(), yF.releaseNode(LF), LF = FF
        }
        FF.next = void 0, FF.tail = void 0
      }
      discardUnreliableChanges() {
        const FF = this.root.unreliableChanges;
        let LF = FF.next;
        const yF = this.root;
        for (; LF;) {
          const FF = LF.next;
          LF.changeTree.endEncodeUnreliable(), yF.releaseNode(LF), LF = FF
        }
        FF.next = void 0, FF.tail = void 0
      }
      tryEncodeTypeId(FF, LF, yF, EF) {
        const VF = this.context.getTypeId(LF),
          UF = this.context.getTypeId(yF);
        void 0 !== UF ? VF !== UF && (FF[EF.offset++] = 213, LL.number(FF, UF, EF)) : console.warn(`@colyseus/schema WARNING: Class "${yF.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const FF = this.root;
        if (0 === FF.streamTrees.size) return !1;
        const LF = 0 === FF.activeViews.size;
        for (const yF of FF.streamTrees)
          if (LF ? PL(yF) : kL(yF, FF)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class SE extends Error {
      constructor(FF) {
        super(FF), this.name = "DecodingWarning"
      }
    }
    const lE = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class OE {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(FF, LF) {
        let yF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(FF, LF), void 0 === LF[pF] ? (lE.value = FF, Object.defineProperty(LF, pF, lE)) : LF[pF] !== FF && (LF[pF] = FF), yF && (this.refCount[FF] = (this.refCount[FF] || 0) + 1), this.deletedRefs.has(FF) && this.deletedRefs.delete(FF)
      }
      removeRef(FF) {
        const LF = this.refCount[FF];
        if (void 0 !== LF)
          if (0 !== LF)(this.refCount[FF] = LF - 1) <= 0 && this.deletedRefs.add(FF);
          else try {
            const LF = this.refs.get(FF);
            throw new SE(`trying to remove refId '${FF}' with 0 refCount (${LF.constructor.name}: ${JSON.stringify(LF)})`)
          } catch (UV) {
            console.warn(UV)
          } else try {
            throw new SE("trying to remove refId that doesn't exist: " + FF)
          } catch (UV) {
            console.warn(UV)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((FF => {
          if (this.refCount[FF] > 0) return;
          const LF = this.refs.get(FF),
            yF = LF.constructor[Symbol.metadata];
          if (null != yF)
            for (const EF in yF) {
              const FF = LF[yF[EF].name];
              if ("object" === typeof FF && FF) {
                const LF = FF[pF];
                void 0 === LF || this.deletedRefs.has(LF) || this.removeRef(LF)
              }
            } else "function" === typeof LF[eF] && Array.from(LF.values()).forEach((FF => {
              const LF = FF[pF];
              void 0 === LF || this.deletedRefs.has(LF) || this.removeRef(LF)
            }));
          this.refs.delete(FF), delete this.refCount[FF], delete this.callbacks[FF]
        })), this.deletedRefs.clear()
      }
      addCallback(FF, LF, yF) {
        if (void 0 === FF) {
          const FF = "number" === typeof LF ? VF[LF] : LF;
          throw new Error(`Can't addCallback on '${FF}' (refId is undefined)`)
        }
        return this.callbacks[FF] || (this.callbacks[FF] = {}), this.callbacks[FF][LF] || (this.callbacks[FF][LF] = []), this.callbacks[FF][LF].push(yF), () => this.removeCallback(FF, LF, yF)
      }
      removeCallback(FF, LF, yF) {
        const EF = this.callbacks?.[FF]?.[LF]?.indexOf(yF);
        void 0 !== EF && -1 !== EF && nE(this.callbacks[FF][LF], EF)
      }
    }
    class jE {
      context;
      state;
      root;
      currentRefId = 0;
      zK;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(FF, LF) {
        this.setState(FF), this.context = LF || new zL(FF.constructor)
      }
      setState(FF) {
        this.state = FF, this.root = new OE, this.root.addRef(0, FF)
      }
      decode(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const VF = void 0 !== this.zK ? [] : null,
          UF = this.root,
          ZF = FF.byteLength;
        let pF = yF.constructor[NF];
        for (this.currentRefId = 0; LF.offset < ZF;) {
          if (FF[LF.offset] == EF) {
            LF.offset++, yF[MF]?.();
            const EF = QL.number(FF, LF),
              VF = UF.refs.get(EF);
            VF ? (yF = VF, pF = yF.constructor[NF], this.currentRefId = EF) : (console.error(`"refId" not found: ${EF}`, {
              previousRef: yF,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(FF, LF, ZF));
            continue
          } - 1 !== pF(this, FF, LF, yF, VF) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(FF, LF, ZF))
        }
        return yF[MF]?.(), null !== this.resyncVisited && function(FF, LF) {
          FF.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : zy(FF, FF.state, new Set, LF)
        }(this, VF), null !== VF && this.zK?.(VF), UF.garbageCollectDeletedRefs(), VF
      }
      decodeResync(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(FF, LF)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(FF, LF, yF) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const VF = {
          offset: LF.offset
        };
        for (; LF.offset < yF && (FF[LF.offset] !== EF || (VF.offset = LF.offset + 1, !this.root.refs.has(QL.number(FF, VF))));) LF.offset++
      }
      getInstanceType(FF, LF, yF) {
        let EF;
        if (213 === FF[LF.offset]) {
          LF.offset++;
          const yF = QL.number(FF, LF);
          EF = this.context.get(yF)
        }
        return EF || yF
      }
      createInstanceOfType(FF) {
        return FF.initializeForDecoder()
      }
      removeChildRefs(FF, LF) {
        const yF = "string" !== typeof FF[eF],
          EF = FF[pF];
        FF.forEach(((UF, ZF) => {
          LF?.push({
            ref: FF,
            refId: EF,
            op: VF.DELETE,
            field: ZF,
            value: void 0,
            previousValue: UF
          }), yF && this.root.removeRef(UF[pF])
        }))
      }
    }
    const YE = fE({
        min: CE.float64(),
        max: CE.float64(),
        bits: CE.uint8(),
        mode: CE.uint8()
      }, "QuantizedDescriptor"),
      xE = fE({
        name: CE.string(),
        type: CE.string(),
        referencedType: CE.number(),
        childPrimitive: CE.string(),
        quantized: CE.ref(YE).optional()
      }, "ReflectionField"),
      TE = fE({
        id: CE.number(),
        extendsId: CE.number(),
        fields: CE.array(xE)
      }, "ReflectionType"),
      iE = fE({
        types: CE.array(TE),
        rootType: CE.number()
      }, "Reflection");

    function dE(FF) {
      const LF = FF.root,
        yF = LF.callbacks,
        EF = new WeakMap;
      let UF;

      function ZF(FF, yF) {
        let HF = yF.instance?.constructor[Symbol.metadata] || FF,
          NF = yF.instance && "function" === typeof yF.instance.forEach || FF && !XE.is(FF);
        if (HF && !NF) {
          const FF = function(FF, VF, ZF, uF) {
            return uF && void 0 !== yF.instance[VF] && !EF.has(UF) && ZF(yF.instance[VF], void 0), LF.addCallback(FF[pF], VF, ZF)
          };
          return new Proxy({
            listen: function(LF, VF) {
              let ZF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (yF.instance) return FF(yF.instance, LF, VF, ZF);
              {
                let pF = () => {};
                return yF.onInstanceAvailable(((yF, uF) => {
                  pF = FF(yF, LF, VF, ZF && uF && !EF.has(UF))
                })), () => pF()
              }
            },
            onChange: function(FF) {
              return LF.addCallback(yF.instance[pF], VF.REPLACE, FF)
            },
            bindTo: function(FF, EF) {
              return EF || (EF = Object.keys(HF).map((FF => HF[FF].name))), LF.addCallback(yF.instance[pF], VF.REPLACE, (() => {
                EF.forEach((LF => FF[LF] = yF.instance[LF]))
              }))
            }
          }, {
            get(FF, LF) {
              const EF = HF[HF[LF]];
              if (EF) {
                const FF = yF.instance?.[LF],
                  VF = EF => {
                    const VF = uF(yF.instance).listen(LF, ((FF, LF) => {
                      EF(FF, !1), VF?.()
                    }), !1);
                    void 0 !== FF?.[pF] && EF(FF, !0)
                  };
                return ZF(EF.type, {
                  instance: void 0 !== FF?.[pF] && FF,
                  parentInstance: yF.instance,
                  onInstanceAvailable: VF
                })
              }
              return FF[LF]
            },
            has: (FF, LF) => void 0 !== HF[LF],
            set(FF, LF, yF) {
              throw new Error("not allowed")
            },
            deleteProperty(FF, LF) {
              throw new Error("not allowed")
            }
          })
        } {
          const FF = function(FF, yF, ZF) {
              return ZF && FF.forEach(((FF, LF) => yF(FF, LF))), LF.addCallback(FF[pF], VF.ADD, ((FF, LF) => {
                EF.set(yF, !0), UF = yF, yF(FF, LF), EF.delete(yF), UF = void 0
              }))
            },
            ZF = function(FF, yF) {
              return LF.addCallback(FF[pF], VF.DELETE, yF)
            },
            uF = function(FF, yF) {
              return LF.addCallback(FF[pF], VF.REPLACE, yF)
            };
          return new Proxy({
            cD: function(LF) {
              let VF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (yF.instance) return FF(yF.instance, LF, VF && !EF.has(UF));
              if (yF.onInstanceAvailable) {
                let ZF = () => {};
                return yF.onInstanceAvailable(((yF, pF) => {
                  ZF = FF(yF, LF, VF && pF && !EF.has(UF))
                })), () => ZF()
              }
            },
            cW: function(FF) {
              if (yF.instance) return ZF(yF.instance, FF);
              if (yF.onInstanceAvailable) {
                let LF = () => {};
                return yF.onInstanceAvailable((yF => {
                  LF = ZF(yF, FF)
                })), () => LF()
              }
            },
            onChange: function(FF) {
              if (yF.instance) return uF(yF.instance, FF);
              if (yF.onInstanceAvailable) {
                let LF = () => {};
                return yF.onInstanceAvailable((yF => {
                  LF = uF(yF, FF)
                })), () => LF()
              }
            }
          }, {
            get(FF, LF) {
              if (!FF[LF]) throw new Error(`Can't access '${LF}' through callback proxy. access the instance directly.`);
              return FF[LF]
            },
            has: (FF, LF) => void 0 !== FF[LF],
            set(FF, LF, yF) {
              throw new Error("not allowed")
            },
            deleteProperty(FF, LF) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function uF(FF) {
        return ZF(void 0, {
          instance: FF
        })
      }
      return FF.zK = function(FF) {
        const LF = new Set;
        for (let EF = 0, UF = FF.length; EF < UF; EF++) {
          const UF = FF[EF],
            ZF = UF.refId,
            uF = UF.ref,
            HF = yF[ZF];
          if (HF) {
            if ((UF.op & VF.DELETE) === VF.DELETE && XE.isSchema(UF.previousValue)) {
              const FF = yF[UF.previousValue[pF]]?.[VF.DELETE];
              for (let LF = FF?.length - 1; LF >= 0; LF--) FF[LF]()
            }
            if (XE.isSchema(uF)) {
              if (!LF.has(ZF)) {
                const FF = HF?.[VF.REPLACE];
                for (let LF = FF?.length - 1; LF >= 0; LF--) FF[LF]()
              }
              if (HF.hasOwnProperty(UF.field)) {
                const FF = HF[UF.field];
                for (let LF = FF?.length - 1; LF >= 0; LF--) FF[LF](UF.value, UF.previousValue)
              }
            } else {
              if ((UF.op & VF.DELETE) === VF.DELETE) {
                if (void 0 !== UF.previousValue) {
                  const FF = HF[VF.DELETE];
                  for (let LF = FF?.length - 1; LF >= 0; LF--) FF[LF](UF.previousValue, UF.dynamicIndex ?? UF.field)
                }
                if ((UF.op & VF.ADD) === VF.ADD) {
                  const FF = HF[VF.ADD];
                  for (let LF = FF?.length - 1; LF >= 0; LF--) FF[LF](UF.value, UF.dynamicIndex ?? UF.field)
                }
              } else if ((UF.op & VF.ADD) === VF.ADD && UF.previousValue !== UF.value) {
                const FF = HF[VF.ADD];
                for (let LF = FF?.length - 1; LF >= 0; LF--) FF[LF](UF.value, UF.dynamicIndex ?? UF.field)
              }
              if (UF.value !== UF.previousValue && (void 0 !== UF.value || void 0 !== UF.previousValue)) {
                const FF = HF[VF.REPLACE];
                for (let LF = FF?.length - 1; LF >= 0; LF--) FF[LF](UF.value, UF.dynamicIndex ?? UF.field)
              }
            }
            LF.add(ZF)
          }
        }
      }, uF
    }

    function FV(FF, LF) {
      FF.zK = LF
    }
    iE.encode = function(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const yF = FF.context,
        EF = new iE,
        VF = new sE(EF),
        UF = yF.schemas.get(FF.state.constructor);
      UF > 0 && (EF.rootType = UF);
      const ZF = new Set,
        pF = {},
        uF = FF => {
          if (void 0 === FF.extendsId || ZF.has(FF.extendsId)) {
            ZF.add(FF.id), EF.types.push(FF);
            const LF = pF[FF.id];
            void 0 !== LF && (delete pF[FF.id], LF.forEach((FF => uF(FF))))
          } else void 0 === pF[FF.extendsId] && (pF[FF.extendsId] = []), pF[FF.extendsId].push(FF)
        };
      yF.schemas.forEach(((FF, LF) => {
        const EF = new TE;
        EF.id = Number(FF);
        const VF = Object.getPrototypeOf(LF);
        VF !== XE && (EF.extendsId = yF.schemas.get(VF));
        const UF = LF[Symbol.metadata];
        if (UF !== VF[Symbol.metadata]) {
          const FF = UF[fF] ?? -1;
          for (let LF = 0; LF <= FF; LF++) {
            const FF = UF[LF];
            if (void 0 === FF) continue;
            const VF = FF.name;
            if (!Object.prototype.hasOwnProperty.call(UF, VF)) continue;
            const ZF = new xE;
            let pF;
            if (ZF.name = VF, "string" === typeof FF.type) pF = FF.type;
            else if (KL(FF.type)) {
              const LF = FF.type.quantized;
              pF = "quantized";
              const yF = new YE;
              yF.min = LF.min, yF.max = LF.max, yF.bits = LF.bits, yF.mode = LF.wrap ? 1 : 0, ZF.quantized = yF
            } else {
              let LF;
              XE.is(FF.type) ? (pF = "ref", LF = FF.type) : (pF = Object.keys(FF.type)[0], "string" === typeof FF.type[pF] ? ZF.childPrimitive = FF.type[pF] : LF = FF.type[pF]), ZF.referencedType = LF ? yF.getTypeId(LF) : -1
            }
            ZF.type = pF, EF.fields.push(ZF)
          }
        }
        uF(EF)
      }));
      for (const HF in pF) pF[HF].forEach((FF => EF.types.push(FF)));
      return VF.encodeAll(LF).slice(0, LF.offset)
    }, iE.decode = function(FF, LF) {
      const yF = new iE;
      new jE(yF).decode(FF, LF);
      const EF = new zL;
      yF.types.forEach((FF => {
        const LF = EF.get(FF.extendsId) ?? XE,
          yF = class extends LF {};
        zL.register(yF), EF.add(yF, FF.id)
      }), {});
      yF.types.forEach((FF => {
        const LF = EF.get(FF.id),
          VF = jL.initialize(LF),
          UF = [];
        let ZF = FF;
        do {
          UF.push(ZF), ZF = yF.types.find((FF => FF.id === ZF.extendsId))
        } while (ZF);
        let pF = 0;
        UF.reverse().forEach((FF => {
          ((FF, LF, yF) => {
            LF.fields.forEach(((LF, VF) => {
              const UF = yF + VF;
              if (void 0 !== LF.quantized) {
                const yF = LF.quantized;
                jL.addField(FF, UF, LF.name, {
                  quantized: WL({
                    min: yF.min,
                    max: yF.max,
                    bits: yF.bits,
                    mode: 1 === yF.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== LF.referencedType) {
                const yF = LF.type,
                  VF = EF.get(LF.referencedType) ?? LF.childPrimitive;
                "ref" === yF ? jL.addField(FF, UF, LF.name, VF) : jL.addField(FF, UF, LF.name, {
                  [yF]: VF
                })
              } else jL.addField(FF, UF, LF.name, LF.type)
            }))
          })(VF, FF, pF), pF += FF.fields.length
        }))
      }));
      const VF = new(EF.get(yF.rootType || 0));
      return new jE(VF, EF)
    }, iE.makeEncodable = function(FF) {
      const LF = FF[Symbol.metadata];
      if (!LF) return FF;
      const yF = LF[fF];
      if (void 0 === yF) return FF;
      for (let EF = 0; EF <= yF; EF++) {
        const yF = LF[EF];
        yF && jL.defineField(FF, LF, EF, yF.name, yF.type)
      }
      return Object.prototype.hasOwnProperty.call(FF, qF) && delete FF[qF], FF
    };
    class LV {
      vr;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(FF) {
        this.vr = FF, this.vr.zK = this.zK.bind(this)
      }
      get callbacks() {
        return this.vr.root.callbacks
      }
      get state() {
        return this.vr.state
      }
      addCallback(FF, LF, yF) {
        return this.vr.root.addCallback(FF, LF, yF)
      }
      addCallbackOrWaitCollectionAvailable(FF, LF, yF, EF) {
        let UF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          ZF = () => {};
        const uF = () => ZF(),
          HF = FF[LF];
        if (HF && void 0 !== HF[pF]) return UF = UF && !1 === this.isTriggering, yF === VF.ADD && UF && HF.forEach(((FF, LF) => {
          EF(FF, LF)
        })), this.addCallback(HF[pF], yF, EF);
        {
          let VF;
          return VF = this.addCallback(FF[pF], LF, ((FF, LF) => {
            null !== FF && void 0 !== FF && (VF(), ZF = this.addCallback(FF[pF], yF, EF))
          })), ZF = VF, uF
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(FF, LF, yF) {
        let EF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        EF = EF && !1 === this.isTriggering;
        const VF = FF[LF];
        return EF && null !== VF && void 0 !== VF && yF(VF, void 0), this.addCallback(FF[pF], LF, yF)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const FF = arguments.length <= 0 ? void 0 : arguments[0],
            LF = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(FF[pF], VF.REPLACE, LF)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], VF.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], VF.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      cD() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], VF.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], VF.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      cW() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], VF.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], VF.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(FF, LF, yF) {
        let EF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const UF = FF.constructor[Symbol.metadata];
        yF || (yF = Object.keys(UF).filter((FF => !isNaN(Number(FF)))).map((FF => UF[FF].name)));
        const ZF = () => {
          for (const EF of yF) {
            const yF = FF[EF];
            void 0 !== yF && (LF[EF] = yF)
          }
        };
        return EF && ZF(), this.addCallback(FF[pF], VF.REPLACE, ZF)
      }
      zK(FF) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let LF = 0, yF = FF.length; LF < yF; LF++) {
          const yF = FF[LF],
            EF = yF.refId,
            UF = yF.ref,
            ZF = this.callbacks[EF];
          if (ZF) {
            if ((yF.op & VF.DELETE) === VF.DELETE && XE.isSchema(yF.previousValue)) {
              const FF = yF.previousValue[pF],
                LF = this.callbacks[FF]?.[VF.DELETE];
              if (LF)
                for (let yF = LF.length - 1; yF >= 0; yF--) try {
                  LF[yF]()
                } catch (UV) {
                  console.error(UV)
                }
            }
            if (XE.isSchema(UF)) {
              if (!this.uniqueRefIds.has(EF)) {
                const FF = ZF[VF.REPLACE];
                if (FF)
                  for (let LF = FF.length - 1; LF >= 0; LF--) try {
                    FF[LF]()
                  } catch (UV) {
                    console.error(UV)
                  }
              }
              const FF = ZF[yF.field];
              if (FF)
                for (let LF = FF.length - 1; LF >= 0; LF--) try {
                  FF[LF](yF.value, yF.previousValue)
                } catch (UV) {
                  console.error(UV)
                }
            } else {
              const FF = yF.dynamicIndex ?? yF.field;
              if ((yF.op & VF.DELETE) === VF.DELETE) {
                if (void 0 !== yF.previousValue) {
                  const LF = ZF[VF.DELETE];
                  if (LF)
                    for (let EF = LF.length - 1; EF >= 0; EF--) try {
                      LF[EF](yF.previousValue, FF)
                    } catch (UV) {
                      console.error(UV)
                    }
                }
                if ((yF.op & VF.ADD) === VF.ADD) {
                  const LF = ZF[VF.ADD];
                  if (LF)
                    for (let EF = LF.length - 1; EF >= 0; EF--) try {
                      LF[EF](yF.value, FF)
                    } catch (UV) {
                      console.error(UV)
                    }
                }
              } else if ((yF.op & VF.ADD) === VF.ADD && yF.previousValue !== yF.value) {
                const LF = ZF[VF.ADD];
                if (LF)
                  for (let EF = LF.length - 1; EF >= 0; EF--) try {
                    LF[EF](yF.value, FF)
                  } catch (UV) {
                    console.error(UV)
                  }
              }
              if (yF.value !== yF.previousValue) {
                const LF = ZF[VF.REPLACE];
                if (LF)
                  for (let EF = LF.length - 1; EF >= 0; EF--) try {
                    LF[EF](FF, yF.value)
                  } catch (UV) {
                    console.error(UV)
                  }
              }
            }
            this.uniqueRefIds.add(EF)
          }
        }
        this.isTriggering = !1
      }
    }
    const yV = {
      get(FF) {
        if (FF instanceof jE) return new LV(FF);
        if ("vr" in FF.xJ) return new LV(FF.xJ.vr);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(FF) {
        if (FF instanceof jE) return dE(FF);
        if ("vr" in FF.xJ) return dE(FF.xJ.vr);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (FF, LF) => FV(FF, LF)
    };
    class EV {
      _free = [];
      _factory;
      _maxSize;
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = FF, this._maxSize = LF.maxSize ?? 1 / 0;
        const yF = LF.preallocate ?? 0;
        for (let EF = 0; EF < yF; EF++) this._free.push(FF())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(FF) {
        XE.reset(FF), this._free.length < this._maxSize && this._free.push(FF)
      }
      get size() {
        return this._free.length
      }
    }

    function VV(FF) {
      return new EV((() => new FF), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    aL("map", {
      constructor: VE
    }), aL("array", {
      constructor: yE
    }), aL("set", {
      constructor: ZE
    }), aL("collection", {
      constructor: UE
    })
  },
  13319: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      __addDisposableResource: () => KF,
      __assign: () => UF,
      __asyncDelegator: () => gF,
      __asyncGenerator: () => qF,
      __asyncValues: () => fF,
      __await: () => RF,
      __awaiter: () => JF,
      __classPrivateFieldGet: () => IF,
      __classPrivateFieldIn: () => WF,
      __classPrivateFieldSet: () => DF,
      __createBinding: () => eF,
      __decorate: () => pF,
      __disposeResources: () => mF,
      __esDecorate: () => HF,
      __exportStar: () => bF,
      __extends: () => VF,
      __generator: () => GF,
      __importDefault: () => nF,
      __importStar: () => PF,
      __makeTemplateObject: () => tF,
      __metadata: () => CF,
      __param: () => uF,
      __propKey: () => rF,
      __read: () => QF,
      __rest: () => ZF,
      __rewriteRelativeImportExtension: () => hF,
      __runInitializers: () => NF,
      __setFunctionName: () => AF,
      __spread: () => MF,
      __spreadArray: () => aF,
      __spreadArrays: () => wF,
      __values: () => vF,
      default: () => zF
    });
    var EF = function(FF, LF) {
      return EF = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(FF, LF) {
        FF.__proto__ = LF
      } || function(FF, LF) {
        for (var yF in LF) Object.prototype.hasOwnProperty.call(LF, yF) && (FF[yF] = LF[yF])
      }, EF(FF, LF)
    };

    function VF(FF, LF) {
      if ("function" !== typeof LF && null !== LF) throw new TypeError("Class extends value " + String(LF) + " is not a constructor or null");

      function yF() {
        this.constructor = FF
      }
      EF(FF, LF), FF.prototype = null === LF ? Object.create(LF) : (yF.prototype = LF.prototype, new yF)
    }
    var UF = function() {
      return UF = Object.assign || function(FF) {
        for (var LF, yF = 1, EF = arguments.length; yF < EF; yF++)
          for (var VF in LF = arguments[yF]) Object.prototype.hasOwnProperty.call(LF, VF) && (FF[VF] = LF[VF]);
        return FF
      }, UF.apply(this, arguments)
    };

    function ZF(FF, LF) {
      var yF = {};
      for (var EF in FF) Object.prototype.hasOwnProperty.call(FF, EF) && LF.indexOf(EF) < 0 && (yF[EF] = FF[EF]);
      if (null != FF && "function" === typeof Object.getOwnPropertySymbols) {
        var VF = 0;
        for (EF = Object.getOwnPropertySymbols(FF); VF < EF.length; VF++) LF.indexOf(EF[VF]) < 0 && Object.prototype.propertyIsEnumerable.call(FF, EF[VF]) && (yF[EF[VF]] = FF[EF[VF]])
      }
      return yF
    }

    function pF(FF, LF, yF, EF) {
      var VF, UF = arguments.length,
        ZF = UF < 3 ? LF : null === EF ? EF = Object.getOwnPropertyDescriptor(LF, yF) : EF;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) ZF = Reflect.decorate(FF, LF, yF, EF);
      else
        for (var pF = FF.length - 1; pF >= 0; pF--)(VF = FF[pF]) && (ZF = (UF < 3 ? VF(ZF) : UF > 3 ? VF(LF, yF, ZF) : VF(LF, yF)) || ZF);
      return UF > 3 && ZF && Object.defineProperty(LF, yF, ZF), ZF
    }

    function uF(FF, LF) {
      return function(yF, EF) {
        LF(yF, EF, FF)
      }
    }

    function HF(FF, LF, yF, EF, VF, UF) {
      function ZF(FF) {
        if (void 0 !== FF && "function" !== typeof FF) throw new TypeError("Function expected");
        return FF
      }
      for (var pF, uF = EF.kind, HF = "getter" === uF ? "get" : "setter" === uF ? "set" : "value", NF = !LF && FF ? EF.static ? FF : FF.prototype : null, rF = LF || (NF ? Object.getOwnPropertyDescriptor(NF, EF.name) : {}), AF = !1, CF = yF.length - 1; CF >= 0; CF--) {
        var JF = {};
        for (var GF in EF) JF[GF] = "access" === GF ? {} : EF[GF];
        for (var GF in EF.access) JF.access[GF] = EF.access[GF];
        JF.addInitializer = function(FF) {
          if (AF) throw new TypeError("Cannot add initializers after decoration has completed");
          UF.push(ZF(FF || null))
        };
        var eF = (0, yF[CF])("accessor" === uF ? {
          get: rF.get,
          set: rF.set
        } : rF[HF], JF);
        if ("accessor" === uF) {
          if (void 0 === eF) continue;
          if (null === eF || "object" !== typeof eF) throw new TypeError("Object expected");
          (pF = ZF(eF.get)) && (rF.get = pF), (pF = ZF(eF.set)) && (rF.set = pF), (pF = ZF(eF.init)) && VF.unshift(pF)
        } else(pF = ZF(eF)) && ("field" === uF ? VF.unshift(pF) : rF[HF] = pF)
      }
      NF && Object.defineProperty(NF, EF.name, rF), AF = !0
    }

    function NF(FF, LF, yF) {
      for (var EF = arguments.length > 2, VF = 0; VF < LF.length; VF++) yF = EF ? LF[VF].call(FF, yF) : LF[VF].call(FF);
      return EF ? yF : void 0
    }

    function rF(FF) {
      return "symbol" === typeof FF ? FF : "".concat(FF)
    }

    function AF(FF, LF, yF) {
      return "symbol" === typeof LF && (LF = LF.description ? "[".concat(LF.description, "]") : ""), Object.defineProperty(FF, "name", {
        configurable: !0,
        value: yF ? "".concat(yF, " ", LF) : LF
      })
    }

    function CF(FF, LF) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(FF, LF)
    }

    function JF(FF, LF, yF, EF) {
      return new(yF || (yF = Promise))((function(VF, UF) {
        function ZF(FF) {
          try {
            uF(EF.next(FF))
          } catch (LF) {
            UF(LF)
          }
        }

        function pF(FF) {
          try {
            uF(EF.throw(FF))
          } catch (LF) {
            UF(LF)
          }
        }

        function uF(FF) {
          var LF;
          FF.done ? VF(FF.value) : (LF = FF.value, LF instanceof yF ? LF : new yF((function(FF) {
            FF(LF)
          }))).then(ZF, pF)
        }
        uF((EF = EF.apply(FF, LF || [])).next())
      }))
    }

    function GF(FF, LF) {
      var yF, EF, VF, UF = {
          label: 0,
          sent: function() {
            if (1 & VF[0]) throw VF[1];
            return VF[1]
          },
          trys: [],
          ops: []
        },
        ZF = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return ZF.next = pF(0), ZF.throw = pF(1), ZF.return = pF(2), "function" === typeof Symbol && (ZF[Symbol.iterator] = function() {
        return this
      }), ZF;

      function pF(pF) {
        return function(uF) {
          return function(pF) {
            if (yF) throw new TypeError("Generator is already executing.");
            for (; ZF && (ZF = 0, pF[0] && (UF = 0)), UF;) try {
              if (yF = 1, EF && (VF = 2 & pF[0] ? EF.return : pF[0] ? EF.throw || ((VF = EF.return) && VF.call(EF), 0) : EF.next) && !(VF = VF.call(EF, pF[1])).done) return VF;
              switch (EF = 0, VF && (pF = [2 & pF[0], VF.value]), pF[0]) {
                case 0:
                case 1:
                  VF = pF;
                  break;
                case 4:
                  return UF.label++, {
                    value: pF[1],
                    done: !1
                  };
                case 5:
                  UF.label++, EF = pF[1], pF = [0];
                  continue;
                case 7:
                  pF = UF.ops.pop(), UF.trys.pop();
                  continue;
                default:
                  if (!(VF = (VF = UF.trys).length > 0 && VF[VF.length - 1]) && (6 === pF[0] || 2 === pF[0])) {
                    UF = 0;
                    continue
                  }
                  if (3 === pF[0] && (!VF || pF[1] > VF[0] && pF[1] < VF[3])) {
                    UF.label = pF[1];
                    break
                  }
                  if (6 === pF[0] && UF.label < VF[1]) {
                    UF.label = VF[1], VF = pF;
                    break
                  }
                  if (VF && UF.label < VF[2]) {
                    UF.label = VF[2], UF.ops.push(pF);
                    break
                  }
                  VF[2] && UF.ops.pop(), UF.trys.pop();
                  continue
              }
              pF = LF.call(FF, UF)
            } catch (uF) {
              pF = [6, uF], EF = 0
            } finally {
              yF = VF = 0
            }
            if (5 & pF[0]) throw pF[1];
            return {
              value: pF[0] ? pF[1] : void 0,
              done: !0
            }
          }([pF, uF])
        }
      }
    }
    var eF = Object.create ? function(FF, LF, yF, EF) {
      void 0 === EF && (EF = yF);
      var VF = Object.getOwnPropertyDescriptor(LF, yF);
      VF && !("get" in VF ? !LF.__esModule : VF.writable || VF.configurable) || (VF = {
        enumerable: !0,
        get: function() {
          return LF[yF]
        }
      }), Object.defineProperty(FF, EF, VF)
    } : function(FF, LF, yF, EF) {
      void 0 === EF && (EF = yF), FF[EF] = LF[yF]
    };

    function bF(FF, LF) {
      for (var yF in FF) "default" === yF || Object.prototype.hasOwnProperty.call(LF, yF) || eF(LF, FF, yF)
    }

    function vF(FF) {
      var LF = "function" === typeof Symbol && Symbol.iterator,
        yF = LF && FF[LF],
        EF = 0;
      if (yF) return yF.call(FF);
      if (FF && "number" === typeof FF.length) return {
        next: function() {
          return FF && EF >= FF.length && (FF = void 0), {
            value: FF && FF[EF++],
            done: !FF
          }
        }
      };
      throw new TypeError(LF ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function QF(FF, LF) {
      var yF = "function" === typeof Symbol && FF[Symbol.iterator];
      if (!yF) return FF;
      var EF, VF, UF = yF.call(FF),
        ZF = [];
      try {
        for (;
          (void 0 === LF || LF-- > 0) && !(EF = UF.next()).done;) ZF.push(EF.value)
      } catch (pF) {
        VF = {
          error: pF
        }
      } finally {
        try {
          EF && !EF.done && (yF = UF.return) && yF.call(UF)
        } finally {
          if (VF) throw VF.error
        }
      }
      return ZF
    }

    function MF() {
      for (var FF = [], LF = 0; LF < arguments.length; LF++) FF = FF.concat(QF(arguments[LF]));
      return FF
    }

    function wF() {
      for (var FF = 0, LF = 0, yF = arguments.length; LF < yF; LF++) FF += arguments[LF].length;
      var EF = Array(FF),
        VF = 0;
      for (LF = 0; LF < yF; LF++)
        for (var UF = arguments[LF], ZF = 0, pF = UF.length; ZF < pF; ZF++, VF++) EF[VF] = UF[ZF];
      return EF
    }

    function aF(FF, LF, yF) {
      if (yF || 2 === arguments.length)
        for (var EF, VF = 0, UF = LF.length; VF < UF; VF++) !EF && VF in LF || (EF || (EF = Array.prototype.slice.call(LF, 0, VF)), EF[VF] = LF[VF]);
      return FF.concat(EF || Array.prototype.slice.call(LF))
    }

    function RF(FF) {
      return this instanceof RF ? (this.v = FF, this) : new RF(FF)
    }

    function qF(FF, LF, yF) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var EF, VF = yF.apply(FF, LF || []),
        UF = [];
      return EF = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), ZF("next"), ZF("throw"), ZF("return", (function(FF) {
        return function(LF) {
          return Promise.resolve(LF).then(FF, HF)
        }
      })), EF[Symbol.asyncIterator] = function() {
        return this
      }, EF;

      function ZF(FF, LF) {
        VF[FF] && (EF[FF] = function(LF) {
          return new Promise((function(yF, EF) {
            UF.push([FF, LF, yF, EF]) > 1 || pF(FF, LF)
          }))
        }, LF && (EF[FF] = LF(EF[FF])))
      }

      function pF(FF, LF) {
        try {
          (yF = VF[FF](LF)).value instanceof RF ? Promise.resolve(yF.value.v).then(uF, HF) : NF(UF[0][2], yF)
        } catch (EF) {
          NF(UF[0][3], EF)
        }
        var yF
      }

      function uF(FF) {
        pF("next", FF)
      }

      function HF(FF) {
        pF("throw", FF)
      }

      function NF(FF, LF) {
        FF(LF), UF.shift(), UF.length && pF(UF[0][0], UF[0][1])
      }
    }

    function gF(FF) {
      var LF, yF;
      return LF = {}, EF("next"), EF("throw", (function(FF) {
        throw FF
      })), EF("return"), LF[Symbol.iterator] = function() {
        return this
      }, LF;

      function EF(EF, VF) {
        LF[EF] = FF[EF] ? function(LF) {
          return (yF = !yF) ? {
            value: RF(FF[EF](LF)),
            done: !1
          } : VF ? VF(LF) : LF
        } : VF
      }
    }

    function fF(FF) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var LF, yF = FF[Symbol.asyncIterator];
      return yF ? yF.call(FF) : (FF = vF(FF), LF = {}, EF("next"), EF("throw"), EF("return"), LF[Symbol.asyncIterator] = function() {
        return this
      }, LF);

      function EF(yF) {
        LF[yF] = FF[yF] && function(LF) {
          return new Promise((function(EF, VF) {
            (function(FF, LF, yF, EF) {
              Promise.resolve(EF).then((function(LF) {
                FF({
                  value: LF,
                  done: yF
                })
              }), LF)
            })(EF, VF, (LF = FF[yF](LF)).done, LF.value)
          }))
        }
      }
    }

    function tF(FF, LF) {
      return Object.defineProperty ? Object.defineProperty(FF, "raw", {
        value: LF
      }) : FF.raw = LF, FF
    }
    var XF = Object.create ? function(FF, LF) {
        Object.defineProperty(FF, "default", {
          enumerable: !0,
          value: LF
        })
      } : function(FF, LF) {
        FF.default = LF
      },
      kF = function(FF) {
        return kF = Object.getOwnPropertyNames || function(FF) {
          var LF = [];
          for (var yF in FF) Object.prototype.hasOwnProperty.call(FF, yF) && (LF[LF.length] = yF);
          return LF
        }, kF(FF)
      };

    function PF(FF) {
      if (FF && FF.__esModule) return FF;
      var LF = {};
      if (null != FF)
        for (var yF = kF(FF), EF = 0; EF < yF.length; EF++) "default" !== yF[EF] && eF(LF, FF, yF[EF]);
      return XF(LF, FF), LF
    }

    function nF(FF) {
      return FF && FF.__esModule ? FF : {
        default: FF
      }
    }

    function IF(FF, LF, yF, EF) {
      if ("a" === yF && !EF) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof LF ? FF !== LF || !EF : !LF.has(FF)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === yF ? EF : "a" === yF ? EF.call(FF) : EF ? EF.value : LF.get(FF)
    }

    function DF(FF, LF, yF, EF, VF) {
      if ("m" === EF) throw new TypeError("Private method is not writable");
      if ("a" === EF && !VF) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof LF ? FF !== LF || !VF : !LF.has(FF)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === EF ? VF.call(FF, yF) : VF ? VF.value = yF : LF.set(FF, yF), yF
    }

    function WF(FF, LF) {
      if (null === LF || "object" !== typeof LF && "function" !== typeof LF) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof FF ? LF === FF : FF.has(LF)
    }

    function KF(FF, LF, yF) {
      if (null !== LF && void 0 !== LF) {
        if ("object" !== typeof LF && "function" !== typeof LF) throw new TypeError("Object expected.");
        var EF, VF;
        if (yF) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          EF = LF[Symbol.asyncDispose]
        }
        if (void 0 === EF) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          EF = LF[Symbol.dispose], yF && (VF = EF)
        }
        if ("function" !== typeof EF) throw new TypeError("Object not disposable.");
        VF && (EF = function() {
          try {
            VF.call(this)
          } catch (FF) {
            return Promise.reject(FF)
          }
        }), FF.stack.push({
          value: LF,
          dispose: EF,
          async: yF
        })
      } else yF && FF.stack.push({
        async: !0
      });
      return LF
    }
    var cF = "function" === typeof SuppressedError ? SuppressedError : function(FF, LF, yF) {
      var EF = new Error(yF);
      return EF.name = "SuppressedError", EF.error = FF, EF.suppressed = LF, EF
    };

    function mF(FF) {
      function LF(LF) {
        FF.error = FF.hasError ? new cF(LF, FF.error, "An error was suppressed during disposal.") : LF, FF.hasError = !0
      }
      var yF, EF = 0;
      return function VF() {
        for (; yF = FF.stack.pop();) try {
          if (!yF.async && 1 === EF) return EF = 0, FF.stack.push(yF), Promise.resolve().then(VF);
          if (yF.dispose) {
            var UF = yF.dispose.call(yF.value);
            if (yF.async) return EF |= 2, Promise.resolve(UF).then(VF, (function(FF) {
              return LF(FF), VF()
            }))
          } else EF |= 1
        } catch (ZF) {
          LF(ZF)
        }
        if (1 === EF) return FF.hasError ? Promise.reject(FF.error) : Promise.resolve();
        if (FF.hasError) throw FF.error
      }()
    }

    function hF(FF, LF) {
      return "string" === typeof FF && /^\.\.?\//.test(FF) ? FF.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(FF, yF, EF, VF, UF) {
        return yF ? LF ? ".jsx" : ".js" : !EF || VF && UF ? EF + VF + "." + UF.toLowerCase() + "js" : FF
      })) : FF
    }
    const zF = {
      __extends: VF,
      __assign: UF,
      __rest: ZF,
      __decorate: pF,
      __param: uF,
      __esDecorate: HF,
      __runInitializers: NF,
      __propKey: rF,
      __setFunctionName: AF,
      __metadata: CF,
      __awaiter: JF,
      __generator: GF,
      __createBinding: eF,
      __exportStar: bF,
      __values: vF,
      __read: QF,
      __spread: MF,
      __spreadArrays: wF,
      __spreadArray: aF,
      __await: RF,
      __asyncGenerator: qF,
      __asyncDelegator: gF,
      __asyncValues: fF,
      __makeTemplateObject: tF,
      __importStar: PF,
      __importDefault: nF,
      __classPrivateFieldGet: IF,
      __classPrivateFieldSet: DF,
      __classPrivateFieldIn: WF,
      __addDisposableResource: KF,
      __disposeResources: mF,
      __rewriteRelativeImportExtension: hF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);