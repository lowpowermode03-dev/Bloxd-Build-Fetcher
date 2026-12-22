export const id = 257;
export const ids = [257];
export const modules = {
  13247: (II, LI) => {
    LI.discordURLBuilder = function(II) {
      var LI;
      const eI = (null === (LI = null === window || void 0 === window ? void 0 : window.location) || void 0 === LI ? void 0 : LI.hostname) || "localhost",
        AI = II.hostname.split("."),
        XI = !II.hostname.includes("trycloudflare.com") && !II.hostname.includes("discordsays.com") && AI.length > 2 ? `/${AI[0]}` : "";
      return II.pathname.startsWith("/.proxy") ? `${II.protocol}//${eI}${XI}${II.pathname}${II.search}` : `${II.protocol}//${eI}/.proxy/colyseus${XI}${II.pathname}${II.search}`
    }
  },
  13239: (II, LI, eI) => {
    var AI, XI, aI, KI, SI = eI(13155),
      fI = eI(13243),
      GI = eI(13203);
    AI = new WeakMap, XI = new WeakMap, aI = new WeakMap, KI = new WeakMap, LI.Auth = class {
      constructor(II) {
        this.http = II, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, AI.set(this, !1), XI.set(this, void 0), aI.set(this, void 0), KI.set(this, GI.createNanoEvents()), fI.getItem(this.settings.key, (II => this.token = II))
      }
      set token(II) {
        this.http.authToken = II
      }
      get token() {
        return this.http.authToken
      }
      onChange(II) {
        const LI = SI.__classPrivateFieldGet(this, KI, "f").on("change", II);
        return SI.__classPrivateFieldGet(this, AI, "f") || SI.__classPrivateFieldSet(this, XI, new Promise(((II, LI) => {
          this.getUserData().then((II => {
            this.emitChange(Object.assign(Object.assign({}, II), {
              token: this.token
            }))
          })).catch((II => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            II()
          }))
        })), "f"), SI.__classPrivateFieldSet(this, AI, !0, "f"), LI
      }
      getUserData() {
        return SI.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(II, LI, eI) {
        return SI.__awaiter(this, void 0, void 0, (function*() {
          const AI = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: II,
              password: LI,
              options: eI
            }
          })).data;
          return this.emitChange(AI), AI
        }))
      }
      signInWithEmailAndPassword(II, LI) {
        return SI.__awaiter(this, void 0, void 0, (function*() {
          const eI = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: II,
              password: LI
            }
          })).data;
          return this.emitChange(eI), eI
        }))
      }
      signInAnonymously(II) {
        return SI.__awaiter(this, void 0, void 0, (function*() {
          const LI = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: II
            }
          })).data;
          return this.emitChange(LI), LI
        }))
      }
      sendPasswordResetEmail(II) {
        return SI.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: II
            }
          })).data
        }))
      }
      signInWithProvider(II) {
        return SI.__awaiter(this, arguments, void 0, (function*(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((eI, AI) => {
            const XI = LI.width || 480,
              KI = LI.height || 768,
              fI = this.token ? `?token=${this.token}` : "",
              GI = `Login with ${II[0].toUpperCase()+II.substring(1)}`,
              uI = this.http.client.getHttpEndpoint(`${LI.prefix||`${this.settings.path}/provider`}/${II}${fI}`),
              yI = screen.width / 2 - XI / 2,
              TI = screen.height / 2 - KI / 2;
            SI.__classPrivateFieldSet(this, aI, window.open(uI, GI, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + XI + ", height=" + KI + ", top=" + TI + ", left=" + yI), "f");
            const HI = II => {
                void 0 === II.data.user && void 0 === II.data.token || (clearInterval(vI), SI.__classPrivateFieldGet(this, aI, "f").close(), SI.__classPrivateFieldSet(this, aI, void 0, "f"), window.removeEventListener("message", HI), void 0 !== II.data.error ? AI(II.data.error) : (eI(II.data), this.emitChange(II.data)))
              },
              vI = setInterval((() => {
                SI.__classPrivateFieldGet(this, aI, "f") && !SI.__classPrivateFieldGet(this, aI, "f").closed || (SI.__classPrivateFieldSet(this, aI, void 0, "f"), AI("VL"), window.removeEventListener("message", HI))
              }), 200);
            window.addEventListener("message", HI)
          }))
        }))
      }
      signOut() {
        return SI.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(II) {
        void 0 !== II.token && (this.token = II.token, null === II.token ? fI.removeItem(this.settings.key) : fI.setItem(this.settings.key, II.token)), SI.__classPrivateFieldGet(this, KI, "f").emit("change", II)
      }
    }
  },
  13146: (II, LI, eI) => {
    var AI, XI = eI(13155),
      aI = eI(13158),
      KI = eI(13160),
      SI = eI(13222),
      fI = eI(13239),
      GI = eI(13247);
    class uI extends Error {
      constructor(II, LI) {
        super(II), this.code = LI, this.name = "MatchMakeError", Object.setPrototypeOf(this, uI.prototype)
      }
    }
    const yI = "undefined" !== typeof window && "undefined" !== typeof(null === (AI = null === window || void 0 === window ? void 0 : window.location) || void 0 === AI ? void 0 : AI.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class TI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yI,
          LI = arguments.length > 1 ? arguments[1] : void 0;
        var eI, AI;
        if ("string" === typeof II) {
          const LI = II.startsWith("/") ? new URL(II, yI) : new URL(II),
            eI = "https:" === LI.protocol || "wss:" === LI.protocol,
            AI = Number(LI.port || (eI ? 443 : 80));
          this.settings = {
            hostname: LI.hostname,
            pathname: LI.pathname,
            port: AI,
            secure: eI,
            searchParams: LI.searchParams.toString() || void 0
          }
        } else void 0 === II.port && (II.port = II.secure ? 443 : 80), void 0 === II.pathname && (II.pathname = ""), this.settings = II;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new SI.HTTP(this, (null === LI || void 0 === LI ? void 0 : LI.headers) || {}), this.auth = new fI.Auth(this.http), this.urlBuilder = null === LI || void 0 === LI ? void 0 : LI.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (AI = null === (eI = null === window || void 0 === window ? void 0 : window.location) || void 0 === eI ? void 0 : eI.hostname) || void 0 === AI ? void 0 : AI.includes("discordsays.com")) && (this.urlBuilder = GI.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(II) {
        return XI.__awaiter(this, arguments, void 0, (function*(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            eI = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", II, LI, eI)
        }))
      }
      create(II) {
        return XI.__awaiter(this, arguments, void 0, (function*(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            eI = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", II, LI, eI)
        }))
      }
      join(II) {
        return XI.__awaiter(this, arguments, void 0, (function*(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            eI = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", II, LI, eI)
        }))
      }
      joinById(II) {
        return XI.__awaiter(this, arguments, void 0, (function*(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            eI = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", II, LI, eI)
        }))
      }
      reconnect(II, LI) {
        return XI.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof II && "string" === typeof LI) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [eI, AI] = II.split(":");
          if (!eI || !AI) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", eI, {
            reconnectionToken: AI
          }, LI)
        }))
      }
      consumeSeatReservation(II, LI, eI) {
        return XI.__awaiter(this, void 0, void 0, (function*() {
          const AI = this.createRoom(II.room.name, LI);
          AI.roomId = II.room.roomId, AI.sessionId = II.sessionId;
          const KI = {
            sessionId: AI.sessionId
          };
          II.reconnectionToken && (KI.reconnectionToken = II.reconnectionToken);
          const SI = eI || AI;
          return AI.connect(this.buildEndpoint(II.room, KI, II.protocol), II.devMode && (() => XI.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${AI.roomId}'...`);
            let eI = 0;
            const aI = () => XI.__awaiter(this, void 0, void 0, (function*() {
              eI++;
              try {
                yield this.consumeSeatReservation(II, LI, SI), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${AI.roomId}'`)
              } catch (XI) {
                eI < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${eI} out of 8)`), setTimeout(aI, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(aI, 2e3)
          }))), SI, II, this.http.headers), new Promise(((II, LI) => {
            const eI = (II, eI) => LI(new aI.ServerError(II, eI));
            SI.onError.once(eI), SI.onJoin.once((() => {
              SI.onError.remove(eI), setTimeout((() => {
                try {
                  const II = [128, 133, 253, 99, 188, 98, 202, 90, 223, 124, 30, 245, 134, 175, 161, 134, 183, 140, 171, 37];
                  II && SI.pU(128, new Uint8Array(II))
                } catch {}
              }), 3e3), II(SI)
            }))
          }))
        }))
      }
      createMatchMakeRequest(II, LI) {
        return XI.__awaiter(this, arguments, void 0, (function*(II, LI) {
          let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            AI = arguments.length > 3 ? arguments[3] : void 0,
            XI = arguments.length > 4 ? arguments[4] : void 0;
          const aI = (yield this.http.post(`matchmake/${II}/${LI}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(eI)
          })).data;
          if (aI.error) throw new uI(aI.error, aI.code);
          return "reconnect" === II && (aI.reconnectionToken = eI.reconnectionToken), yield this.consumeSeatReservation(aI, AI, XI)
        }))
      }
      createRoom(II, LI) {
        return new KI.ev(II, LI)
      }
      buildEndpoint(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          AI = this.settings.searchParams || "";
        this.http.authToken && (LI._authToken = this.http.authToken);
        for (const KI in LI) LI.hasOwnProperty(KI) && (AI += (AI ? "&" : "") + `${KI}=${LI[KI]}`);
        "h3" === eI && (eI = "http");
        let XI = this.settings.secure ? `${eI}s://` : `${eI}://`;
        II.publicAddress ? XI += `${II.publicAddress}` : XI += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const aI = `${XI}/${II.processId}/${II.roomId}?${AI}`;
        return this.urlBuilder ? this.urlBuilder(new URL(aI)) : aI
      }
      getHttpEndpoint() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const LI = II.startsWith("/") ? II : `/${II}`;
        let eI = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${LI}`;
        return this.settings.searchParams && (eI += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(eI)) : eI
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    TI.VERSION = "0.16.22", LI.Client = TI, LI.MatchMakeError = uI
  },
  13164: (II, LI, eI) => {
    var AI = eI(13168),
      XI = eI(13181);
    LI.Connection = class {
      constructor(II) {
        if (this.events = {}, "h3" === II) this.transport = new AI.H3TransportTransport(this.events);
        else this.transport = new XI.WebSocketTransport(this.events)
      }
      connect(II, LI) {
        this.transport.connect.call(this.transport, II, LI)
      }
      send(II) {
        this.transport.send(II)
      }
      sendUnreliable(II) {
        this.transport.sendUnreliable(II)
      }
      close(II, LI) {
        this.transport.close(II, LI)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  13222: (II, LI, eI) => {
    var AI = eI(13158);

    function XI(II) {
      var LI = Object.create(null);
      return II && Object.keys(II).forEach((function(eI) {
        if ("default" !== eI) {
          var AI = Object.getOwnPropertyDescriptor(II, eI);
          Object.defineProperty(LI, eI, AI.get ? AI : {
            enumerable: !0,
            get: function() {
              return II[eI]
            }
          })
        }
      })), LI.default = II, Object.freeze(LI)
    }
    var aI = XI(eI(13231));
    LI.HTTP = class {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = II, this.headers = LI
      }
      get(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", II, LI)
      }
      post(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", II, LI)
      }
      del(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", II, LI)
      }
      put(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", II, LI)
      }
      request(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return aI[II](this.client.getHttpEndpoint(LI), this.getOptions(eI)).catch((II => {
          var LI;
          if (II.aborted) throw new AI.AbortError("Request aborted");
          const eI = II.statusCode,
            XI = (null === (LI = II.data) || void 0 === LI ? void 0 : LI.error) || II.statusMessage || II.message;
          if (!eI && !XI) throw II;
          throw new AI.ServerError(eI, XI)
        }))
      }
      getOptions(II) {
        return II.headers = Object.assign({}, this.headers, II.headers), this.authToken && (II.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (II.withCredentials = !0), II
      }
    }
  },
  13190: (II, LI) => {
    var eI, AI;
    LI.Protocol = void 0, (eI = LI.Protocol || (LI.Protocol = {}))[eI.HANDSHAKE = 9] = "HANDSHAKE", eI[eI.JOIN_ROOM = 10] = "JOIN_ROOM", eI[eI.ERROR = 11] = "ERROR", eI[eI.LEAVE_ROOM = 12] = "LEAVE_ROOM", eI[eI.ROOM_DATA = 13] = "ROOM_DATA", eI[eI.ROOM_STATE = 14] = "ROOM_STATE", eI[eI.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", eI[eI.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", eI[eI.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", LI.ErrorCode = void 0, (AI = LI.ErrorCode || (LI.ErrorCode = {}))[AI.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", AI[AI.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", AI[AI.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", AI[AI.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", AI[AI.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", AI[AI.AUTH_FAILED = 4215] = "AUTH_FAILED", AI[AI.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  13160: (II, LI, eI) => {
    var AI = eI(13164),
      XI = eI(13190),
      aI = eI(13195),
      KI = eI(13203),
      SI = eI(13211),
      fI = eI(13173),
      GI = eI(13216),
      uI = eI(13158),
      yI = eI(13220);
    class TI {
      constructor(II, LI) {
        this.onStateChange = SI.createSignal(), this.onError = SI.createSignal(), this.pC = SI.createSignal(), this.onJoin = SI.createSignal(), this.hasJoined = !1, this.onMessageHandlers = KI.createNanoEvents(), this.roomId = null, this.name = II, this.packr = new yI.Packr, this.packr.encode(void 0), LI && (this.iJ = new(aI.getSerializer("schema")), this.rootSchema = LI, this.iJ.state = new LI), this.onError(((II, LI) => {
          var eI;
          return null === (eI = console.warn) || void 0 === eI ? void 0 : eI.call(console, `colyseus.js - onError => (${II}) ${LI}`)
        })), this.pC((() => this.JT()))
      }
      connect(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          XI = arguments.length > 3 ? arguments[3] : void 0,
          aI = arguments.length > 4 ? arguments[4] : void 0;
        const KI = new AI.Connection(XI.protocol);
        if (eI.connection = KI, KI.events.onmessage = TI.prototype.onMessageCallback.bind(eI), KI.events.onclose = function(II) {
            var AI;
            if (!eI.hasJoined) return null === (AI = console.warn) || void 0 === AI || AI.call(console, `Room connection was closed unexpectedly (${II.code}): ${II.reason}`), void eI.onError.invoke(II.code, II.reason);
            II.code === uI.CloseCode.DEVMODE_RESTART && LI ? LI() : (eI.pC.invoke(II.code, II.reason), eI.destroy())
          }, KI.events.onerror = function(II) {
            var LI;
            null === (LI = console.warn) || void 0 === LI || LI.call(console, `Room, onError (${II.code}): ${II.reason}`), eI.onError.invoke(II.code, II.reason)
          }, "h3" === XI.protocol) {
          const LI = new URL(II);
          KI.connect(LI.origin, XI)
        } else KI.connect(II, aI)
      }
      leave() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((LI => {
          this.pC((II => LI(II))), this.connection ? II ? (this.packr.buffer[0] = XI.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.pC.invoke(uI.CloseCode.CONSENTED)
        }))
      }
      vT(II, LI) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(II), LI)
      }
      send(II, LI) {
        const eI = {
          offset: 1
        };
        this.packr.buffer[0] = XI.Protocol.ROOM_DATA, "string" === typeof II ? fI.encode.string(this.packr.buffer, II, eI) : fI.encode.number(this.packr.buffer, II, eI), this.packr.position = 0;
        const AI = void 0 !== LI ? this.packr.pack(LI, 2048 + eI.offset) : this.packr.buffer.subarray(0, eI.offset);
        this.connection.send(AI)
      }
      sendUnreliable(II, LI) {
        const eI = {
          offset: 1
        };
        this.packr.buffer[0] = XI.Protocol.ROOM_DATA, "string" === typeof II ? fI.encode.string(this.packr.buffer, II, eI) : fI.encode.number(this.packr.buffer, II, eI), this.packr.position = 0;
        const AI = void 0 !== LI ? this.packr.pack(LI, 2048 + eI.offset) : this.packr.buffer.subarray(0, eI.offset);
        this.connection.sendUnreliable(AI)
      }
      pU(II, LI) {
        const eI = {
          offset: 1
        };
        if (this.packr.buffer[0] = XI.Protocol.ROOM_DATA_BYTES, "string" === typeof II ? fI.encode.string(this.packr.buffer, II, eI) : fI.encode.number(this.packr.buffer, II, eI), LI.byteLength + eI.offset > this.packr.buffer.byteLength) {
          const II = new Uint8Array(eI.offset + LI.byteLength);
          II.set(this.packr.buffer), this.packr.useBuffer(II)
        }
        this.packr.buffer.set(LI, eI.offset), this.connection.send(this.packr.buffer.subarray(0, eI.offset + LI.byteLength))
      }
      get state() {
        return this.iJ.getState()
      }
      JT() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.pC.clear(), this.onMessageHandlers.events = {}, this.iJ instanceof GI.iN && (this.iJ.ny.root.callbacks = {})
      }
      onMessageCallback(II) {
        const LI = new Uint8Array(II.data),
          eI = {
            offset: 1
          },
          AI = LI[0];
        if (AI === XI.Protocol.JOIN_ROOM) {
          const II = fI.decode.utf8Read(LI, eI, LI[eI.offset++]);
          if (this.serializerId = fI.decode.utf8Read(LI, eI, LI[eI.offset++]), !this.iJ) {
            const II = aI.getSerializer(this.serializerId);
            this.iJ = new II
          }
          LI.byteLength > eI.offset && this.iJ.handshake && this.iJ.handshake(LI, eI), this.reconnectionToken = `${this.roomId}:${II}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = XI.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (AI === XI.Protocol.ERROR) {
          const II = fI.decode.number(LI, eI),
            AI = fI.decode.string(LI, eI);
          this.onError.invoke(II, AI)
        } else if (AI === XI.Protocol.LEAVE_ROOM) this.leave();
        else if (AI === XI.Protocol.ROOM_STATE) this.iJ.setState(LI, eI), this.onStateChange.invoke(this.iJ.getState());
        else if (AI === XI.Protocol.ROOM_STATE_PATCH) this.iJ.patch(LI, eI), this.onStateChange.invoke(this.iJ.getState());
        else if (AI === XI.Protocol.ROOM_DATA) {
          const II = fI.decode.stringCheck(LI, eI) ? fI.decode.string(LI, eI) : fI.decode.number(LI, eI),
            AI = LI.byteLength > eI.offset ? yI.unpack(LI, {
              start: eI.offset
            }) : void 0;
          this.dispatchMessage(II, AI)
        } else if (AI === XI.Protocol.ROOM_DATA_BYTES) {
          const II = fI.decode.stringCheck(LI, eI) ? fI.decode.string(LI, eI) : fI.decode.number(LI, eI);
          this.dispatchMessage(II, LI.subarray(eI.offset))
        }
      }
      dispatchMessage(II, LI) {
        var eI;
        const AI = this.getMessageHandlerKey(II);
        this.onMessageHandlers.events[AI] ? this.onMessageHandlers.emit(AI, LI) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", II, LI) : null === (eI = console.warn) || void 0 === eI || eI.call(console, `colyseus.js: onMessage() not registered for type '${II}'.`)
      }
      destroy() {
        this.iJ && this.iJ.teardown()
      }
      getMessageHandlerKey(II) {
        switch (typeof II) {
          case "string":
            return II;
          case "number":
            return `i${II}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    LI.ev = TI
  },
  13243: (II, LI, eI) => {
    var AI = eI(13155);
    let XI;

    function aI() {
      if (!XI) try {
        XI = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (II) {}
      return XI || "undefined" === typeof globalThis.indexedDB || (XI = new KI), XI || (XI = {
        cache: {},
        setItem: function(II, LI) {
          this.cache[II] = LI
        },
        getItem: function(II) {
          this.cache[II]
        },
        removeItem: function(II) {
          delete this.cache[II]
        }
      }), XI
    }
    class KI {
      constructor() {
        this.dbPromise = new Promise((II => {
          const LI = indexedDB.open("_colyseus_storage", 1);
          LI.onupgradeneeded = () => LI.result.createObjectStore("store"), LI.onsuccess = () => II(LI.result)
        }))
      }
      tx(II, LI) {
        return AI.__awaiter(this, void 0, void 0, (function*() {
          const eI = (yield this.dbPromise).transaction("store", II).objectStore("store");
          return LI(eI)
        }))
      }
      setItem(II, LI) {
        return this.tx("readwrite", (eI => eI.put(LI, II))).then()
      }
      getItem(II) {
        return AI.__awaiter(this, void 0, void 0, (function*() {
          const LI = yield this.tx("readonly", (LI => LI.get(II)));
          return new Promise((II => {
            LI.onsuccess = () => II(LI.result)
          }))
        }))
      }
      removeItem(II) {
        return this.tx("readwrite", (LI => LI.delete(II))).then()
      }
    }
    LI.getItem = function(II, LI) {
      const eI = aI().getItem(II);
      "undefined" !== typeof Promise && eI instanceof Promise ? eI.then((II => LI(II))) : LI(eI)
    }, LI.removeItem = function(II) {
      aI().removeItem(II)
    }, LI.setItem = function(II, LI) {
      aI().setItem(II, LI)
    }
  },
  13203: (II, LI) => {
    LI.createNanoEvents = () => ({
      emit(II) {
        let LI = this.events[II] || [];
        for (var eI = arguments.length, AI = new Array(eI > 1 ? eI - 1 : 0), XI = 1; XI < eI; XI++) AI[XI - 1] = arguments[XI];
        for (let aI = 0, KI = LI.length; aI < KI; aI++) LI[aI](...AI)
      },
      events: {},
      on(II, LI) {
        var eI;
        return (null === (eI = this.events[II]) || void 0 === eI ? void 0 : eI.push(LI)) || (this.events[II] = [LI]), () => {
          var eI;
          this.events[II] = null === (eI = this.events[II]) || void 0 === eI ? void 0 : eI.filter((II => LI !== II))
        }
      }
    })
  },
  13211: (II, LI) => {
    class eI {
      constructor() {
        this.handlers = []
      }
      register(II) {
        return this.handlers.push(II), this
      }
      invoke() {
        for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
        this.handlers.forEach((II => II.apply(this, LI)))
      }
      invokeAsync() {
        for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
        return Promise.all(this.handlers.map((II => II.apply(this, LI))))
      }
      remove(II) {
        const LI = this.handlers.indexOf(II);
        this.handlers[LI] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    LI.EventEmitter = eI, LI.createSignal = function() {
      const II = new eI;

      function LI(LI) {
        return II.register(LI, null === this)
      }
      return LI.once = LI => {
        const eI = function() {
          for (var AI = arguments.length, XI = new Array(AI), aI = 0; aI < AI; aI++) XI[aI] = arguments[aI];
          LI.apply(this, XI), II.remove(eI)
        };
        II.register(eI)
      }, LI.remove = LI => II.remove(LI), LI.invoke = function() {
        return II.invoke(...arguments)
      }, LI.invokeAsync = function() {
        return II.invokeAsync(...arguments)
      }, LI.clear = () => II.clear(), LI
    }
  },
  13158: (II, LI) => {
    var eI;
    LI.CloseCode = void 0, (eI = LI.CloseCode || (LI.CloseCode = {}))[eI.CONSENTED = 4e3] = "CONSENTED", eI[eI.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class AI extends Error {
      constructor(II, LI) {
        super(LI), this.name = "ServerError", this.code = II
      }
    }
    class XI extends Error {
      constructor(II) {
        super(II), this.name = "AbortError"
      }
    }
    LI.AbortError = XI, LI.ServerError = AI
  },
  13130: (II, LI, eI) => {
    eI(13139);
    var AI = eI(13146),
      XI = eI(13190),
      aI = eI(13160),
      KI = eI(13239),
      SI = eI(13158),
      fI = eI(13216),
      GI = eI(13256),
      uI = eI(13195);
    uI.registerSerializer("schema", fI.iN), uI.registerSerializer("none", GI.NoneSerializer), LI.Client = AI.Client, LI.MatchMakeError = AI.MatchMakeError, Object.defineProperty(LI, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return XI.ErrorCode
      }
    }), Object.defineProperty(LI, "Protocol", {
      enumerable: !0,
      get: function() {
        return XI.Protocol
      }
    }), LI.ev = aI.ev, LI.Auth = KI.Auth, LI.ServerError = SI.ServerError, LI.iN = fI.iN, LI.getStateCallbacks = fI.getStateCallbacks, LI.registerSerializer = uI.registerSerializer
  },
  13139: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = II => null !== II && "object" === typeof II && II.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  13256: (II, LI) => {
    LI.NoneSerializer = class {
      setState(II) {}
      getState() {
        return null
      }
      patch(II) {}
      teardown() {}
      handshake(II) {}
    }
  },
  13216: (II, LI, eI) => {
    var AI = eI(13173);
    LI.iN = class {
      setState(II, LI) {
        this.ny.decode(II, LI)
      }
      getState() {
        return this.state
      }
      patch(II, LI) {
        return this.ny.decode(II, LI)
      }
      teardown() {
        this.ny.root.clearRefs()
      }
      handshake(II, LI) {
        this.state ? (AI.Reflection.decode(II, LI), this.ny = new AI.Decoder(this.state)) : (this.ny = AI.Reflection.decode(II, LI), this.state = this.ny.state)
      }
    }, LI.getStateCallbacks = function(II) {
      try {
        return AI.getDecoderStateCallbacks(II.iJ.ny)
      } catch (LI) {
        return
      }
    }
  },
  13195: (II, LI) => {
    const eI = {};
    LI.getSerializer = function(II) {
      const LI = eI[II];
      if (!LI) throw new Error("missing serializer: " + II);
      return LI
    }, LI.registerSerializer = function(II, LI) {
      eI[II] = LI
    }
  },
  13168: (II, LI, eI) => {
    var AI = eI(13155),
      XI = eI(13173);
    LI.H3TransportTransport = class {
      constructor(II) {
        this.events = II, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const eI = LI.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(LI.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(II, eI), this.wt.ready.then((II => {
          console.log("WebTransport ready!", II), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((II => {
            this.reader = II.value.readable.getReader(), this.writer = II.value.writable.getWriter(), this.sendSeatReservation(LI.room.roomId, LI.sessionId, LI.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((II => {
            console.error("failed to read incoming stream", II), console.error("TODO: close the connection")
          }))
        })).catch((II => {
          console.log("WebTransport not ready!", II), this._close()
        })), this.wt.closed.then((II => {
          console.log("WebTransport closed w/ success", II), this.events.onclose({
            code: II.closeCode,
            reason: II.reason
          })
        })).catch((II => {
          console.log("WebTransport closed w/ error", II), this.events.onerror(II), this.events.onclose({
            code: II.closeCode,
            reason: II.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(II) {
        const LI = XI.encode.number(this.lengthPrefixBuffer, II.length, {
            offset: 0
          }),
          eI = new Uint8Array(LI + II.length);
        eI.set(this.lengthPrefixBuffer.subarray(0, LI), 0), eI.set(II, LI), this.writer.write(eI)
      }
      sendUnreliable(II) {
        const LI = XI.encode.number(this.lengthPrefixBuffer, II.length, {
            offset: 0
          }),
          eI = new Uint8Array(LI + II.length);
        eI.set(this.lengthPrefixBuffer.subarray(0, LI), 0), eI.set(II, LI), this.unreliableWriter.write(eI)
      }
      close(II, LI) {
        try {
          this.wt.close({
            closeCode: II,
            reason: LI
          })
        } catch (eI) {
          console.error(eI)
        }
      }
      readIncomingData() {
        return AI.__awaiter(this, void 0, void 0, (function*() {
          let II;
          for (; this.isOpen;) {
            try {
              II = yield this.reader.read();
              const LI = II.value,
                eI = {
                  offset: 0
                };
              do {
                const II = XI.decode.number(LI, eI);
                this.events.onmessage({
                  data: LI.subarray(eI.offset, eI.offset + II)
                }), eI.offset += II
              } while (eI.offset < LI.length)
            } catch (LI) {
              -1 === LI.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", LI);
              break
            }
            if (II.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return AI.__awaiter(this, void 0, void 0, (function*() {
          let II;
          for (; this.isOpen;) {
            try {
              II = yield this.unreliableReader.read();
              const LI = II.value,
                eI = {
                  offset: 0
                };
              do {
                const II = XI.decode.number(LI, eI);
                this.events.onmessage({
                  data: LI.subarray(eI.offset, eI.offset + II)
                }), eI.offset += II
              } while (eI.offset < LI.length)
            } catch (LI) {
              -1 === LI.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", LI);
              break
            }
            if (II.done) break
          }
        }))
      }
      sendSeatReservation(II, LI, eI) {
        const AI = {
            offset: 0
          },
          aI = [];
        XI.encode.string(aI, II, AI), XI.encode.string(aI, LI, AI), eI && XI.encode.string(aI, eI, AI), this.writer.write(new Uint8Array(aI).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  13181: (II, LI, eI) => {
    var AI = eI(13184);
    const XI = globalThis.WebSocket || AI;
    LI.WebSocketTransport = class {
      constructor(II) {
        this.events = II
      }
      send(II) {
        this.ws.send(II)
      }
      sendUnreliable(II) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(II, LI) {
        try {
          this.ws = new XI(II, {
            headers: LI,
            protocols: this.protocols
          })
        } catch (eI) {
          this.ws = new XI(II, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(II, LI) {
        this.ws.close(II, LI)
      }
      get isOpen() {
        return this.ws.readyState === XI.OPEN
      }
    }
  },
  13184: II => {
    II.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  13231: (II, LI, eI) => {
    function AI(II, LI) {
      LI.headers = II.headers || {}, LI.statusMessage = II.statusText, LI.statusCode = II.status, LI.data = II.response
    }

    function XI(II, LI, eI) {
      return new Promise((function(XI, aI) {
        eI = eI || {};
        var KI, SI, fI, GI = new XMLHttpRequest,
          uI = eI.body,
          yI = eI.headers || {};
        for (KI in eI.timeout && (GI.timeout = eI.timeout), GI.ontimeout = GI.onerror = function(II) {
            II.timeout = "timeout" == II.type, aI(II)
          }, GI.onabort = function(II) {
            II.aborted = !0, aI(II)
          }, GI.open(II, LI.href || LI), GI.onload = function() {
            for (fI = GI.getAllResponseHeaders().trim().split(/[\r\n]+/), AI(GI, GI); SI = fI.shift();) SI = SI.split(": "), GI.headers[SI.shift().toLowerCase()] = SI.join(": ");
            if ((SI = GI.headers["content-type"]) && ~SI.indexOf("application/json")) try {
              GI.data = JSON.parse(GI.data, eI.reviver)
            } catch (II) {
              return AI(GI, II), aI(II)
            }(GI.status >= 400 ? aI : XI)(GI)
          }, typeof FormData < "u" && uI instanceof FormData || uI && "object" == typeof uI && (yI["content-type"] = "application/json", uI = JSON.stringify(uI)), GI.withCredentials = !!eI.withCredentials, yI) GI.setRequestHeader(KI, yI[KI]);
        GI.send(uI), eI.signal && eI.signal.addEventListener("abort", (function() {
          GI.abort()
        }))
      }))
    }
    eI.r(LI), eI.d(LI, {
      del: () => fI,
      get: () => aI,
      patch: () => SI,
      post: () => KI,
      put: () => GI,
      send: () => XI
    });
    var aI = XI.bind(XI, "GET"),
      KI = XI.bind(XI, "POST"),
      SI = XI.bind(XI, "PATCH"),
      fI = XI.bind(XI, "DELETE"),
      GI = XI.bind(XI, "PUT")
  },
  13220: (II, LI, eI) => {
    var AI, XI, aI;
    eI.r(LI), eI.d(LI, {
      ALWAYS: () => qL,
      C1: () => dI,
      DECIMAL_FIT: () => gL,
      DECIMAL_ROUND: () => tL,
      Decoder: () => fL,
      Encoder: () => rL,
      FLOAT32_OPTIONS: () => HL,
      NEVER: () => RL,
      Packr: () => ML,
      RESERVE_START_SPACE: () => kL,
      RESET_BUFFER_MODE: () => bL,
      REUSE_BUFFER_MODE: () => PL,
      Unpackr: () => WI,
      addExtension: () => iL,
      clearSource: () => KL,
      decode: () => TL,
      decodeIter: () => oL,
      encode: () => YL,
      encodeIter: () => Ie,
      isNativeAccelerationEnabled: () => VI,
      mapsAsObjects: () => ee,
      pack: () => xL,
      roundFloat32: () => pL,
      unpack: () => uL,
      unpackMultiple: () => yL,
      useRecords: () => Le
    });
    try {
      AI = new TextDecoder
    } catch (Ae) {}
    var KI = 0;
    const SI = [];
    var fI, GI, uI, yI, TI, HI = SI,
      vI = 0,
      cI = {},
      JI = 0,
      BI = 0,
      hI = [],
      pI = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class zI {}
    const dI = new zI;
    dI.name = "MessagePack 0xC1";
    var CI, wI, mI, UI = !1,
      sI = 2;
    try {
      new Function("")
    } catch (Ae) {
      sI = 1 / 0
    }
    class WI {
      constructor(II) {
        II && (!1 === II.useRecords && void 0 === II.mapsAsObjects && (II.mapsAsObjects = !0), II.sequential && !1 !== II.trusted && (II.trusted = !0, II.structures || 0 == II.useRecords || (II.structures = [], II.maxSharedStructures || (II.maxSharedStructures = 0))), II.structures ? II.structures.sharedLength = II.structures.length : II.getStructures && ((II.structures = []).uninitialized = !0, II.structures.sharedLength = 0), II.int64AsNumber && (II.int64AsType = "number")), Object.assign(this, II)
      }
      unpack(II, LI) {
        if (XI) return aL((() => (KL(), this ? this.unpack(II, LI) : WI.prototype.unpack.call(pI, II, LI))));
        II.buffer || II.constructor !== ArrayBuffer || (II = "undefined" !== typeof Buffer ? Buffer.from(II) : new Uint8Array(II)), "object" === typeof LI ? (aI = LI.end || II.length, KI = LI.start || 0) : (KI = 0, aI = LI > -1 ? LI : II.length), vI = 0, BI = 0, GI = null, HI = SI, uI = null, XI = II;
        try {
          TI = II.dataView || (II.dataView = new DataView(II.buffer, II.byteOffset, II.byteLength))
        } catch (Ae) {
          if (XI = null, II instanceof Uint8Array) throw Ae;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (II && "object" == typeof II ? II.constructor.name : typeof II))
        }
        if (this instanceof WI) {
          if (cI = this, this.structures) return fI = this.structures, FI(LI);
          (!fI || fI.length > 0) && (fI = [])
        } else cI = pI, (!fI || fI.length > 0) && (fI = []);
        return FI(LI)
      }
      unpackMultiple(II, LI) {
        let eI, AI = 0;
        try {
          UI = !0;
          let XI = II.length,
            aI = this ? this.unpack(II, XI) : GL.unpack(II, XI);
          if (!LI) {
            for (eI = [aI]; KI < XI;) AI = KI, eI.push(FI());
            return eI
          }
          if (!1 === LI(aI, AI, KI)) return;
          for (; KI < XI;)
            if (AI = KI, !1 === LI(FI(), AI, KI)) return
        } catch (Ae) {
          throw Ae.lastPosition = AI, Ae.values = eI, Ae
        } finally {
          UI = !1, KL()
        }
      }
      _mergeStructures(II, LI) {
        wI && (II = wI.call(this, II)), II = II || [], Object.isFrozen(II) && (II = II.map((II => II.slice(0))));
        for (let eI = 0, AI = II.length; eI < AI; eI++) {
          let LI = II[eI];
          LI && (LI.isShared = !0, eI >= 32 && (LI.highByte = eI - 32 >> 5))
        }
        II.sharedLength = II.length;
        for (let eI in LI || [])
          if (eI >= 0) {
            let AI = II[eI],
              XI = LI[eI];
            XI && (AI && ((II.restoreStructures || (II.restoreStructures = []))[eI] = AI), II[eI] = XI)
          } return this.structures = II
      }
      decode(II, LI) {
        return this.unpack(II, LI)
      }
    }

    function FI(II) {
      try {
        if (!cI.trusted && !UI) {
          let II = fI.sharedLength || 0;
          II < fI.length && (fI.length = II)
        }
        let LI;
        if (cI.randomAccessStructure && XI[KI] < 64 && XI[KI] >= 32 && CI ? (LI = CI(XI, KI, aI, cI), XI = null, II && II.lazy || !LI || (LI = LI.toJSON()), KI = aI) : LI = nI(), uI && (KI = uI.postBundlePosition, uI = null), UI && (fI.restoreStructures = null), KI == aI) fI && fI.restoreStructures && lI(), fI = null, XI = null, yI && (yI = null);
        else {
          if (KI > aI) throw new Error("Unexpected end of MessagePack data");
          if (!UI) {
            let II;
            try {
              II = JSON.stringify(LI, ((II, LI) => "bigint" === typeof LI ? `${LI}n` : LI)).slice(0, 100)
            } catch (Ae) {
              II = "(JSON view not available " + Ae + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + II)
          }
        }
        return LI
      } catch (Ae) {
        throw fI && fI.restoreStructures && lI(), KL(), (Ae instanceof RangeError || Ae.message.startsWith("Unexpected end of buffer") || KI > aI) && (Ae.incomplete = !0), Ae
      }
    }

    function lI() {
      for (let II in fI.restoreStructures) fI[II] = fI.restoreStructures[II];
      fI.restoreStructures = null
    }

    function nI() {
      let II = XI[KI++];
      if (II < 160) {
        if (II < 128) {
          if (II < 64) return II;
          {
            let LI = fI[63 & II] || cI.getStructures && NI()[63 & II];
            return LI ? (LI.read || (LI.read = OI(LI, 63 & II)), LI.read()) : II
          }
        }
        if (II < 144) {
          if (II -= 128, cI.mapsAsObjects) {
            let LI = {};
            for (let eI = 0; eI < II; eI++) {
              let II = kI();
              "__proto__" === II && (II = "__proto_"), LI[II] = nI()
            }
            return LI
          } {
            let LI = new Map;
            for (let eI = 0; eI < II; eI++) LI.set(nI(), nI());
            return LI
          }
        } {
          II -= 144;
          let LI = new Array(II);
          for (let eI = 0; eI < II; eI++) LI[eI] = nI();
          return cI.freezeData ? Object.freeze(LI) : LI
        }
      }
      if (II < 192) {
        let LI = II - 160;
        if (BI >= KI) return GI.slice(KI - JI, (KI += LI) - JI);
        if (0 == BI && aI < 140) {
          let II = LI < 16 ? qI(LI) : RI(LI);
          if (null != II) return II
        }
        return ZI(LI)
      } {
        let LI;
        switch (II) {
          case 192:
            return null;
          case 193:
            return uI ? (LI = nI(), LI > 0 ? uI[1].slice(uI.position1, uI.position1 += LI) : uI[0].slice(uI.position0, uI.position0 -= LI)) : dI;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (LI = XI[KI++], void 0 === LI) throw new Error("Unexpected end of buffer");
            return gI(LI);
          case 197:
            return LI = TI.getUint16(KI), KI += 2, gI(LI);
          case 198:
            return LI = TI.getUint32(KI), KI += 4, gI(LI);
          case 199:
            return PI(XI[KI++]);
          case 200:
            return LI = TI.getUint16(KI), KI += 2, PI(LI);
          case 201:
            return LI = TI.getUint32(KI), KI += 4, PI(LI);
          case 202:
            if (LI = TI.getFloat32(KI), cI.useFloat32 > 2) {
              let II = SL[(127 & XI[KI]) << 1 | XI[KI + 1] >> 7];
              return KI += 4, (II * LI + (LI > 0 ? .5 : -.5) | 0) / II
            }
            return KI += 4, LI;
          case 203:
            return LI = TI.getFloat64(KI), KI += 8, LI;
          case 204:
            return XI[KI++];
          case 205:
            return LI = TI.getUint16(KI), KI += 2, LI;
          case 206:
            return LI = TI.getUint32(KI), KI += 4, LI;
          case 207:
            return "number" === cI.int64AsType ? (LI = 4294967296 * TI.getUint32(KI), LI += TI.getUint32(KI + 4)) : "string" === cI.int64AsType ? LI = TI.getBigUint64(KI).toString() : "auto" === cI.int64AsType ? (LI = TI.getBigUint64(KI), LI <= BigInt(2) << BigInt(52) && (LI = Number(LI))) : LI = TI.getBigUint64(KI), KI += 8, LI;
          case 208:
            return TI.getInt8(KI++);
          case 209:
            return LI = TI.getInt16(KI), KI += 2, LI;
          case 210:
            return LI = TI.getInt32(KI), KI += 4, LI;
          case 211:
            return "number" === cI.int64AsType ? (LI = 4294967296 * TI.getInt32(KI), LI += TI.getUint32(KI + 4)) : "string" === cI.int64AsType ? LI = TI.getBigInt64(KI).toString() : "auto" === cI.int64AsType ? (LI = TI.getBigInt64(KI), LI >= BigInt(-2) << BigInt(52) && LI <= BigInt(2) << BigInt(52) && (LI = Number(LI))) : LI = TI.getBigInt64(KI), KI += 8, LI;
          case 212:
            if (LI = XI[KI++], 114 == LI) return IL(63 & XI[KI++]);
            {
              let II = hI[LI];
              if (II) return II.read ? (KI++, II.read(nI())) : II.noBuffer ? (KI++, II()) : II(XI.subarray(KI, ++KI));
              throw new Error("Unknown extension " + LI)
            }
          case 213:
            return LI = XI[KI], 114 == LI ? (KI++, IL(63 & XI[KI++], XI[KI++])) : PI(2);
          case 214:
            return PI(4);
          case 215:
            return PI(8);
          case 216:
            return PI(16);
          case 217:
            return LI = XI[KI++], BI >= KI ? GI.slice(KI - JI, (KI += LI) - JI) : jI(LI);
          case 218:
            return LI = TI.getUint16(KI), BI >= (KI += 2) ? GI.slice(KI - JI, (KI += LI) - JI) : QI(LI);
          case 219:
            return LI = TI.getUint32(KI), BI >= (KI += 4) ? GI.slice(KI - JI, (KI += LI) - JI) : iI(LI);
          case 220:
            return LI = TI.getUint16(KI), KI += 2, xI(LI);
          case 221:
            return LI = TI.getUint32(KI), KI += 4, xI(LI);
          case 222:
            return LI = TI.getUint16(KI), KI += 2, YI(LI);
          case 223:
            return LI = TI.getUint32(KI), KI += 4, YI(LI);
          default:
            if (II >= 224) return II - 256;
            if (void 0 === II) {
              let II = new Error("Unexpected end of MessagePack data");
              throw II.incomplete = !0, II
            }
            throw new Error("Unknown MessagePack token " + II)
        }
      }
    }
    const DI = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function OI(II, LI) {
      function eI() {
        if (eI.count++ > sI) {
          let eI = II.read = new Function("r", "return function(){return " + (cI.freezeData ? "Object.freeze" : "") + "({" + II.map((II => "__proto__" === II ? "__proto_:r()" : DI.test(II) ? II + ":r()" : "[" + JSON.stringify(II) + "]:r()")).join(",") + "})}")(nI);
          return 0 === II.highByte && (II.read = MI(LI, II.read)), eI()
        }
        let AI = {};
        for (let LI = 0, eI = II.length; LI < eI; LI++) {
          let eI = II[LI];
          "__proto__" === eI && (eI = "__proto_"), AI[eI] = nI()
        }
        return cI.freezeData ? Object.freeze(AI) : AI
      }
      return eI.count = 0, 0 === II.highByte ? MI(LI, eI) : eI
    }
    const MI = (II, LI) => function() {
      let eI = XI[KI++];
      if (0 === eI) return LI();
      let AI = II < 32 ? -(II + (eI << 5)) : II + (eI << 5),
        aI = fI[AI] || NI()[AI];
      if (!aI) throw new Error("Record id is not defined for " + AI);
      return aI.read || (aI.read = OI(aI, II)), aI.read()
    };

    function NI() {
      let II = aL((() => (XI = null, cI.getStructures())));
      return fI = cI._mergeStructures(II, fI)
    }
    var ZI = EI,
      jI = EI,
      QI = EI,
      iI = EI;
    let VI = !1;

    function EI(II) {
      let LI;
      if (II < 16 && (LI = qI(II))) return LI;
      if (II > 64 && AI) return AI.decode(XI.subarray(KI, KI += II));
      const eI = KI + II,
        aI = [];
      for (LI = ""; KI < eI;) {
        const II = XI[KI++];
        if (0 === (128 & II)) aI.push(II);
        else if (192 === (224 & II)) {
          const LI = 63 & XI[KI++];
          aI.push((31 & II) << 6 | LI)
        } else if (224 === (240 & II)) {
          const LI = 63 & XI[KI++],
            eI = 63 & XI[KI++];
          aI.push((31 & II) << 12 | LI << 6 | eI)
        } else if (240 === (248 & II)) {
          let LI = (7 & II) << 18 | (63 & XI[KI++]) << 12 | (63 & XI[KI++]) << 6 | 63 & XI[KI++];
          LI > 65535 && (LI -= 65536, aI.push(LI >>> 10 & 1023 | 55296), LI = 56320 | 1023 & LI), aI.push(LI)
        } else aI.push(II);
        aI.length >= 4096 && (LI += rI.apply(String, aI), aI.length = 0)
      }
      return aI.length > 0 && (LI += rI.apply(String, aI)), LI
    }

    function xI(II) {
      let LI = new Array(II);
      for (let eI = 0; eI < II; eI++) LI[eI] = nI();
      return cI.freezeData ? Object.freeze(LI) : LI
    }

    function YI(II) {
      if (cI.mapsAsObjects) {
        let LI = {};
        for (let eI = 0; eI < II; eI++) {
          let II = kI();
          "__proto__" === II && (II = "__proto_"), LI[II] = nI()
        }
        return LI
      } {
        let LI = new Map;
        for (let eI = 0; eI < II; eI++) LI.set(nI(), nI());
        return LI
      }
    }
    var rI = String.fromCharCode;

    function RI(II) {
      let LI = KI,
        eI = new Array(II);
      for (let AI = 0; AI < II; AI++) {
        const II = XI[KI++];
        if ((128 & II) > 0) return void(KI = LI);
        eI[AI] = II
      }
      return rI.apply(String, eI)
    }

    function qI(II) {
      if (II < 4) {
        if (II < 2) {
          if (0 === II) return "";
          {
            let II = XI[KI++];
            return (128 & II) > 1 ? void(KI -= 1) : rI(II)
          }
        } {
          let LI = XI[KI++],
            eI = XI[KI++];
          if ((128 & LI) > 0 || (128 & eI) > 0) return void(KI -= 2);
          if (II < 3) return rI(LI, eI);
          let AI = XI[KI++];
          return (128 & AI) > 0 ? void(KI -= 3) : rI(LI, eI, AI)
        }
      } {
        let LI = XI[KI++],
          eI = XI[KI++],
          AI = XI[KI++],
          aI = XI[KI++];
        if ((128 & LI) > 0 || (128 & eI) > 0 || (128 & AI) > 0 || (128 & aI) > 0) return void(KI -= 4);
        if (II < 6) {
          if (4 === II) return rI(LI, eI, AI, aI);
          {
            let II = XI[KI++];
            return (128 & II) > 0 ? void(KI -= 5) : rI(LI, eI, AI, aI, II)
          }
        }
        if (II < 8) {
          let SI = XI[KI++],
            fI = XI[KI++];
          if ((128 & SI) > 0 || (128 & fI) > 0) return void(KI -= 6);
          if (II < 7) return rI(LI, eI, AI, aI, SI, fI);
          let GI = XI[KI++];
          return (128 & GI) > 0 ? void(KI -= 7) : rI(LI, eI, AI, aI, SI, fI, GI)
        } {
          let SI = XI[KI++],
            fI = XI[KI++],
            GI = XI[KI++],
            uI = XI[KI++];
          if ((128 & SI) > 0 || (128 & fI) > 0 || (128 & GI) > 0 || (128 & uI) > 0) return void(KI -= 8);
          if (II < 10) {
            if (8 === II) return rI(LI, eI, AI, aI, SI, fI, GI, uI);
            {
              let II = XI[KI++];
              return (128 & II) > 0 ? void(KI -= 9) : rI(LI, eI, AI, aI, SI, fI, GI, uI, II)
            }
          }
          if (II < 12) {
            let yI = XI[KI++],
              TI = XI[KI++];
            if ((128 & yI) > 0 || (128 & TI) > 0) return void(KI -= 10);
            if (II < 11) return rI(LI, eI, AI, aI, SI, fI, GI, uI, yI, TI);
            let HI = XI[KI++];
            return (128 & HI) > 0 ? void(KI -= 11) : rI(LI, eI, AI, aI, SI, fI, GI, uI, yI, TI, HI)
          } {
            let yI = XI[KI++],
              TI = XI[KI++],
              HI = XI[KI++],
              vI = XI[KI++];
            if ((128 & yI) > 0 || (128 & TI) > 0 || (128 & HI) > 0 || (128 & vI) > 0) return void(KI -= 12);
            if (II < 14) {
              if (12 === II) return rI(LI, eI, AI, aI, SI, fI, GI, uI, yI, TI, HI, vI);
              {
                let II = XI[KI++];
                return (128 & II) > 0 ? void(KI -= 13) : rI(LI, eI, AI, aI, SI, fI, GI, uI, yI, TI, HI, vI, II)
              }
            } {
              let cI = XI[KI++],
                JI = XI[KI++];
              if ((128 & cI) > 0 || (128 & JI) > 0) return void(KI -= 14);
              if (II < 15) return rI(LI, eI, AI, aI, SI, fI, GI, uI, yI, TI, HI, vI, cI, JI);
              let BI = XI[KI++];
              return (128 & BI) > 0 ? void(KI -= 15) : rI(LI, eI, AI, aI, SI, fI, GI, uI, yI, TI, HI, vI, cI, JI, BI)
            }
          }
        }
      }
    }

    function tI() {
      let II, LI = XI[KI++];
      if (LI < 192) II = LI - 160;
      else switch (LI) {
        case 217:
          II = XI[KI++];
          break;
        case 218:
          II = TI.getUint16(KI), KI += 2;
          break;
        case 219:
          II = TI.getUint32(KI), KI += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return EI(II)
    }

    function gI(II) {
      return cI.copyBuffers ? Uint8Array.prototype.slice.call(XI, KI, KI += II) : XI.subarray(KI, KI += II)
    }

    function PI(II) {
      let LI = XI[KI++];
      if (hI[LI]) {
        let eI;
        return hI[LI](XI.subarray(KI, eI = KI += II), (II => {
          KI = II;
          try {
            return nI()
          } finally {
            KI = eI
          }
        }))
      }
      throw new Error("Unknown extension type " + LI)
    }
    var bI = new Array(4096);

    function kI() {
      let II = XI[KI++];
      if (!(II >= 160 && II < 192)) return KI--, oI(nI());
      if (II -= 160, BI >= KI) return GI.slice(KI - JI, (KI += II) - JI);
      if (!(0 == BI && aI < 180)) return ZI(II);
      let LI, eI = 4095 & (II << 5 ^ (II > 1 ? TI.getUint16(KI) : II > 0 ? XI[KI] : 0)),
        AI = bI[eI],
        SI = KI,
        fI = KI + II - 3,
        uI = 0;
      if (AI && AI.bytes == II) {
        for (; SI < fI;) {
          if (LI = TI.getUint32(SI), LI != AI[uI++]) {
            SI = 1879048192;
            break
          }
          SI += 4
        }
        for (fI += 3; SI < fI;)
          if (LI = XI[SI++], LI != AI[uI++]) {
            SI = 1879048192;
            break
          } if (SI === fI) return KI = SI, AI.string;
        fI -= 3, SI = KI
      }
      for (AI = [], bI[eI] = AI, AI.bytes = II; SI < fI;) LI = TI.getUint32(SI), AI.push(LI), SI += 4;
      for (fI += 3; SI < fI;) LI = XI[SI++], AI.push(LI);
      let yI = II < 16 ? qI(II) : RI(II);
      return AI.string = null != yI ? yI : ZI(II)
    }

    function oI(II) {
      if ("string" === typeof II) return II;
      if ("number" === typeof II || "boolean" === typeof II || "bigint" === typeof II) return II.toString();
      if (null == II) return II + "";
      if (cI.allowArraysInMapKeys && Array.isArray(II) && II.flat().every((II => ["string", "number", "boolean", "bigint"].includes(typeof II)))) return II.flat().toString();
      throw new Error("Invalid property type for record: " + typeof II)
    }
    const IL = (II, LI) => {
      let eI = nI().map(oI),
        AI = II;
      void 0 !== LI && (II = II < 32 ? -((LI << 5) + II) : (LI << 5) + II, eI.highByte = LI);
      let XI = fI[II];
      return XI && (XI.isShared || UI) && ((fI.restoreStructures || (fI.restoreStructures = []))[II] = XI), fI[II] = eI, eI.read = OI(eI, AI), eI.read()
    };
    hI[0] = () => {}, hI[0].noBuffer = !0, hI[66] = II => {
      let LI = II.length,
        eI = BigInt(128 & II[0] ? II[0] - 256 : II[0]);
      for (let AI = 1; AI < LI; AI++) eI <<= BigInt(8), eI += BigInt(II[AI]);
      return eI
    };
    let LL = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    hI[101] = () => {
      let II = nI();
      return (LL[II[0]] || Error)(II[1], {
        cause: II[2]
      })
    }, hI[105] = II => {
      if (!1 === cI.structuredClone) throw new Error("Structured clone extension is disabled");
      let LI = TI.getUint32(KI - 4);
      yI || (yI = new Map);
      let eI, AI = XI[KI];
      eI = AI >= 144 && AI < 160 || 220 == AI || 221 == AI ? [] : {};
      let aI = {
        target: eI
      };
      yI.set(LI, aI);
      let SI = nI();
      return aI.used ? Object.assign(eI, SI) : (aI.target = SI, SI)
    }, hI[112] = II => {
      if (!1 === cI.structuredClone) throw new Error("Structured clone extension is disabled");
      let LI = TI.getUint32(KI - 4),
        eI = yI.get(LI);
      return eI.used = !0, eI.target
    }, hI[115] = () => new Set(nI());
    const eL = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((II => II + "Array"));
    let AL = "object" === typeof globalThis ? globalThis : window;
    hI[116] = II => {
      let LI = II[0],
        eI = eL[LI];
      if (!eI) {
        if (16 === LI) {
          let LI = new ArrayBuffer(II.length - 1);
          return new Uint8Array(LI).set(II.subarray(1)), LI
        }
        throw new Error("Could not find typed array for code " + LI)
      }
      return new AL[eI](Uint8Array.prototype.slice.call(II, 1).buffer)
    }, hI[120] = () => {
      let II = nI();
      return new RegExp(II[0], II[1])
    };
    const XL = [];

    function aL(II) {
      mI && mI();
      let LI = aI,
        eI = KI,
        AI = vI,
        SI = JI,
        hI = BI,
        pI = GI,
        zI = HI,
        dI = yI,
        CI = uI,
        wI = new Uint8Array(XI.slice(0, aI)),
        sI = fI,
        WI = fI.slice(0, fI.length),
        FI = cI,
        lI = UI,
        nI = II();
      return aI = LI, KI = eI, vI = AI, JI = SI, BI = hI, GI = pI, HI = zI, yI = dI, uI = CI, XI = wI, UI = lI, (fI = sI).splice(0, fI.length, ...WI), cI = FI, TI = new DataView(XI.buffer, XI.byteOffset, XI.byteLength), nI
    }

    function KL() {
      XI = null, yI = null, fI = null
    }
    hI[98] = II => {
      let LI = (II[0] << 24) + (II[1] << 16) + (II[2] << 8) + II[3],
        eI = KI;
      return KI += LI - II.length, uI = XL, (uI = [tI(), tI()]).position0 = 0, uI.position1 = 0, uI.postBundlePosition = KI, KI = eI, nI()
    }, hI[255] = II => 4 == II.length ? new Date(1e3 * (16777216 * II[0] + (II[1] << 16) + (II[2] << 8) + II[3])) : 8 == II.length ? new Date(((II[0] << 22) + (II[1] << 14) + (II[2] << 6) + (II[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & II[3]) + 16777216 * II[4] + (II[5] << 16) + (II[6] << 8) + II[7])) : 12 == II.length ? new Date(((II[0] << 24) + (II[1] << 16) + (II[2] << 8) + II[3]) / 1e6 + 1e3 * ((128 & II[4] ? -281474976710656 : 0) + 1099511627776 * II[6] + 4294967296 * II[7] + 16777216 * II[8] + (II[9] << 16) + (II[10] << 8) + II[11])) : new Date("invalid");
    const SL = new Array(147);
    for (let Xe = 0; Xe < 256; Xe++) SL[Xe] = +("1e" + Math.floor(45.15 - .30103 * Xe));
    const fL = WI;
    var GL = new WI({
      useRecords: !1
    });
    const uL = GL.unpack,
      yL = GL.unpackMultiple,
      TL = GL.unpack,
      HL = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let vL, cL, JL, BL = new Float32Array(1),
      hL = new Uint8Array(BL.buffer, 0, 4);

    function pL(II) {
      BL[0] = II;
      let LI = SL[(127 & hL[3]) << 1 | hL[2] >> 7];
      return (LI * II + (II > 0 ? .5 : -.5) | 0) / LI
    }
    try {
      vL = new TextEncoder
    } catch (Ae) {}
    const zL = "undefined" !== typeof Buffer,
      dL = zL ? function(II) {
        return Buffer.allocUnsafeSlow(II)
      } : Uint8Array,
      CL = zL ? Buffer : Uint8Array,
      wL = zL ? 4294967296 : 2144337920;
    let mL, UL, sL, WL, FL, lL = 0,
      nL = null;
    const DL = /[\u0080-\uFFFF]/,
      OL = Symbol("record-id");
    class ML extends WI {
      constructor(II) {
        let LI, eI, AI, XI;
        super(II), this.offset = 0;
        let aI = CL.prototype.utf8Write ? function(II, LI) {
            return mL.utf8Write(II, LI, mL.byteLength - LI)
          } : !(!vL || !vL.encodeInto) && function(II, LI) {
            return vL.encodeInto(II, mL.subarray(LI)).written
          },
          KI = this;
        II || (II = {});
        let SI = II && II.sequential,
          fI = II.structures || II.saveStructures,
          GI = II.maxSharedStructures;
        if (null == GI && (GI = fI ? 32 : 0), GI > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        II.structuredClone && void 0 == II.moreTypes && (this.moreTypes = !0);
        let uI = II.maxOwnStructures;
        null == uI && (uI = fI ? 32 : 64), this.structures || 0 == II.useRecords || (this.structures = []);
        let yI = GI > 32 || uI + GI > 64,
          TI = GI + 64,
          HI = GI + uI + 64;
        if (HI > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let vI = [],
          cI = 0,
          JI = 0;
        this.pack = this.encode = function(II, aI) {
          if (mL || (mL = new dL(8192), sL = mL.dataView || (mL.dataView = new DataView(mL.buffer, 0, 8192)), lL = 0), WL = mL.length - 10, WL - lL < 2048 ? (mL = new dL(mL.length), sL = mL.dataView || (mL.dataView = new DataView(mL.buffer, 0, mL.length)), WL = mL.length - 10, lL = 0) : lL = lL + 7 & 2147483640, LI = lL, aI & kL && (lL += 255 & aI), XI = KI.structuredClone ? new Map : null, KI.bundleStrings && "string" !== typeof II ? (nL = [], nL.size = 1 / 0) : nL = null, AI = KI.structures, AI) {
            AI.uninitialized && (AI = KI._mergeStructures(KI.getStructures()));
            let II = AI.sharedLength || 0;
            if (II > GI) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + AI.sharedLength);
            if (!AI.transitions) {
              AI.transitions = Object.create(null);
              for (let LI = 0; LI < II; LI++) {
                let II = AI[LI];
                if (!II) continue;
                let eI, XI = AI.transitions;
                for (let LI = 0, AI = II.length; LI < AI; LI++) {
                  let AI = II[LI];
                  eI = XI[AI], eI || (eI = XI[AI] = Object.create(null)), XI = eI
                }
                XI[OL] = LI + 64
              }
              this.lastNamedStructuresLength = II
            }
            SI || (AI.nextId = II + 64)
          }
          let fI;
          eI && (eI = !1);
          try {
            KI.randomAccessStructure && II && II.constructor && II.constructor === Object ? WI(II) : pI(II);
            let eI = nL;
            if (nL && QL(LI, pI, 0), XI && XI.idsToInsert) {
              let II = XI.idsToInsert.sort(((II, LI) => II.offset > LI.offset ? 1 : -1)),
                AI = II.length,
                aI = -1;
              for (; eI && AI > 0;) {
                let XI = II[--AI].offset + LI;
                XI < eI.stringsPosition + LI && -1 === aI && (aI = 0), XI > eI.position + LI ? aI >= 0 && (aI += 6) : (aI >= 0 && (sL.setUint32(eI.position + LI, sL.getUint32(eI.position + LI) + aI), aI = -1), eI = eI.previous, AI++)
              }
              aI >= 0 && eI && sL.setUint32(eI.position + LI, sL.getUint32(eI.position + LI) + aI), lL += 6 * II.length, lL > WL && mI(lL), KI.offset = lL;
              let SI = function(II, LI) {
                let eI, AI = 6 * LI.length,
                  XI = II.length - AI;
                for (; eI = LI.pop();) {
                  let LI = eI.offset,
                    aI = eI.id;
                  II.copyWithin(LI + AI, LI, XI), AI -= 6;
                  let KI = LI + AI;
                  II[KI++] = 214, II[KI++] = 105, II[KI++] = aI >> 24, II[KI++] = aI >> 16 & 255, II[KI++] = aI >> 8 & 255, II[KI++] = 255 & aI, XI = LI
                }
                return II
              }(mL.subarray(LI, lL), II);
              return XI = null, SI
            }
            return KI.offset = lL, aI & PL ? (mL.start = LI, mL.end = lL, mL) : mL.subarray(LI, lL)
          } catch (Ae) {
            throw fI = Ae, Ae
          } finally {
            if (AI && (BI(), eI && KI.saveStructures)) {
              let eI = AI.sharedLength || 0,
                XI = mL.subarray(LI, lL),
                SI = VL(AI, KI);
              if (!fI) return !1 === KI.saveStructures(SI, SI.isCompatible) ? KI.pack(II, aI) : (KI.lastNamedStructuresLength = eI, mL.length > 1073741824 && (mL = null), XI)
            }
            mL.length > 1073741824 && (mL = null), aI & bL && (lL = LI)
          }
        };
        const BI = () => {
            JI < 10 && JI++;
            let II = AI.sharedLength || 0;
            if (AI.length > II && !SI && (AI.length = II), cI > 1e4) AI.transitions = null, JI = 0, cI = 0, vI.length > 0 && (vI = []);
            else if (vI.length > 0 && !SI) {
              for (let II = 0, LI = vI.length; II < LI; II++) vI[II][OL] = 0;
              vI = []
            }
          },
          hI = II => {
            var LI = II.length;
            LI < 16 ? mL[lL++] = 144 | LI : LI < 65536 ? (mL[lL++] = 220, mL[lL++] = LI >> 8, mL[lL++] = 255 & LI) : (mL[lL++] = 221, sL.setUint32(lL, LI), lL += 4);
            for (let eI = 0; eI < LI; eI++) pI(II[eI])
          },
          pI = II => {
            lL > WL && (mL = mI(lL));
            var eI, AI = typeof II;
            if ("string" === AI) {
              let AI, XI = II.length;
              if (nL && XI >= 4 && XI < 4096) {
                if ((nL.size += XI) > 21760) {
                  let II, eI, AI = (nL[0] ? 3 * nL[0].length + nL[1].length : 0) + 10;
                  lL + AI > WL && (mL = mI(lL + AI)), nL.position ? (eI = nL, mL[lL] = 200, lL += 3, mL[lL++] = 98, II = lL - LI, lL += 4, QL(LI, pI, 0), sL.setUint16(II + LI - 3, lL - LI - II)) : (mL[lL++] = 214, mL[lL++] = 98, II = lL - LI, lL += 4), nL = ["", ""], nL.previous = eI, nL.size = 0, nL.position = II
                }
                let eI = DL.test(II);
                return nL[eI ? 0 : 1] += II, mL[lL++] = 193, void pI(eI ? -XI : XI)
              }
              AI = XI < 32 ? 1 : XI < 256 ? 2 : XI < 65536 ? 3 : 5;
              let KI = 3 * XI;
              if (lL + KI > WL && (mL = mI(lL + KI)), XI < 64 || !aI) {
                let LI, aI, KI, SI = lL + AI;
                for (LI = 0; LI < XI; LI++) aI = II.charCodeAt(LI), aI < 128 ? mL[SI++] = aI : aI < 2048 ? (mL[SI++] = aI >> 6 | 192, mL[SI++] = 63 & aI | 128) : 55296 === (64512 & aI) && 56320 === (64512 & (KI = II.charCodeAt(LI + 1))) ? (aI = 65536 + ((1023 & aI) << 10) + (1023 & KI), LI++, mL[SI++] = aI >> 18 | 240, mL[SI++] = aI >> 12 & 63 | 128, mL[SI++] = aI >> 6 & 63 | 128, mL[SI++] = 63 & aI | 128) : (mL[SI++] = aI >> 12 | 224, mL[SI++] = aI >> 6 & 63 | 128, mL[SI++] = 63 & aI | 128);
                eI = SI - lL - AI
              } else eI = aI(II, lL + AI);
              eI < 32 ? mL[lL++] = 160 | eI : eI < 256 ? (AI < 2 && mL.copyWithin(lL + 2, lL + 1, lL + 1 + eI), mL[lL++] = 217, mL[lL++] = eI) : eI < 65536 ? (AI < 3 && mL.copyWithin(lL + 3, lL + 2, lL + 2 + eI), mL[lL++] = 218, mL[lL++] = eI >> 8, mL[lL++] = 255 & eI) : (AI < 5 && mL.copyWithin(lL + 5, lL + 3, lL + 3 + eI), mL[lL++] = 219, sL.setUint32(lL, eI), lL += 4), lL += eI
            } else if ("number" === AI)
              if (II >>> 0 === II) II < 32 || II < 128 && !1 === this.useRecords || II < 64 && !this.randomAccessStructure ? mL[lL++] = II : II < 256 ? (mL[lL++] = 204, mL[lL++] = II) : II < 65536 ? (mL[lL++] = 205, mL[lL++] = II >> 8, mL[lL++] = 255 & II) : (mL[lL++] = 206, sL.setUint32(lL, II), lL += 4);
              else if ((II | 0) === II) II >= -32 ? mL[lL++] = 256 + II : II >= -128 ? (mL[lL++] = 208, mL[lL++] = II + 256) : II >= -32768 ? (mL[lL++] = 209, sL.setInt16(lL, II), lL += 2) : (mL[lL++] = 210, sL.setInt32(lL, II), lL += 4);
            else {
              let LI;
              if ((LI = this.useFloat32) > 0 && II < 4294967296 && II >= -2147483648) {
                let eI;
                if (mL[lL++] = 202, sL.setFloat32(lL, II), LI < 4 || ((eI = II * SL[(127 & mL[lL]) << 1 | mL[lL + 1] >> 7]) | 0) === eI) return void(lL += 4);
                lL--
              }
              mL[lL++] = 203, sL.setFloat64(lL, II), lL += 8
            } else if ("object" === AI || "function" === AI)
              if (II) {
                if (XI) {
                  let eI = XI.get(II);
                  if (eI) {
                    if (!eI.id) {
                      let II = XI.idsToInsert || (XI.idsToInsert = []);
                      eI.id = II.push(eI)
                    }
                    return mL[lL++] = 214, mL[lL++] = 112, sL.setUint32(lL, eI.id), void(lL += 4)
                  }
                  XI.set(II, {
                    offset: lL - LI
                  })
                }
                let aI = II.constructor;
                if (aI === Object) wI(II);
                else if (aI === Array) hI(II);
                else if (aI === Map)
                  if (this.mapAsEmptyObject) mL[lL++] = 128;
                  else {
                    (eI = II.size) < 16 ? mL[lL++] = 128 | eI : eI < 65536 ? (mL[lL++] = 222, mL[lL++] = eI >> 8, mL[lL++] = 255 & eI) : (mL[lL++] = 223, sL.setUint32(lL, eI), lL += 4);
                    for (let [LI, eI] of II) pI(LI), pI(eI)
                  }
                else {
                  for (let LI = 0, eI = cL.length; LI < eI; LI++) {
                    if (II instanceof JL[LI]) {
                      let eI = cL[LI];
                      if (eI.write) {
                        eI.type && (mL[lL++] = 212, mL[lL++] = eI.type, mL[lL++] = 0);
                        let LI = eI.write.call(this, II);
                        return void(LI === II ? Array.isArray(II) ? hI(II) : wI(II) : pI(LI))
                      }
                      let AI, XI = mL,
                        aI = sL,
                        KI = lL;
                      mL = null;
                      try {
                        AI = eI.pack.call(this, II, (II => (mL = XI, XI = null, lL += II, lL > WL && mI(lL), {
                          target: mL,
                          targetView: sL,
                          position: lL - II
                        })), pI)
                      } finally {
                        XI && (mL = XI, sL = aI, lL = KI, WL = mL.length - 10)
                      }
                      return void(AI && (AI.length + lL > WL && mI(AI.length + lL), lL = jL(AI, mL, lL, eI.type)))
                    }
                  }
                  if (Array.isArray(II)) hI(II);
                  else {
                    if (II.toJSON) {
                      const LI = II.toJSON();
                      if (LI !== II) return pI(LI)
                    }
                    if ("function" === AI) return pI(this.writeFunction && this.writeFunction(II));
                    wI(II)
                  }
                }
              } else mL[lL++] = 192;
            else if ("boolean" === AI) mL[lL++] = II ? 195 : 194;
            else if ("bigint" === AI) {
              if (II < BigInt(1) << BigInt(63) && II >= -(BigInt(1) << BigInt(63))) mL[lL++] = 211, sL.setBigInt64(lL, II);
              else if (II < BigInt(1) << BigInt(64) && II > 0) mL[lL++] = 207, sL.setBigUint64(lL, II);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return pI(II.toString());
                  if (this.useBigIntExtension && II < BigInt(2) ** BigInt(1023) && II > -(BigInt(2) ** BigInt(1023))) {
                    mL[lL++] = 199, lL++, mL[lL++] = 66;
                    let LI, eI = [];
                    do {
                      let AI = II & BigInt(255);
                      LI = (AI & BigInt(128)) === (II < BigInt(0) ? BigInt(128) : BigInt(0)), eI.push(AI), II >>= BigInt(8)
                    } while (II !== BigInt(0) && II !== BigInt(-1) || !LI);
                    mL[lL - 2] = eI.length;
                    for (let II = eI.length; II > 0;) mL[lL++] = Number(eI[--II]);
                    return
                  }
                  throw new RangeError(II + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                mL[lL++] = 203, sL.setFloat64(lL, Number(II))
              }
              lL += 8
            } else {
              if ("undefined" !== AI) throw new Error("Unknown type: " + AI);
              this.encodeUndefinedAsNil ? mL[lL++] = 192 : (mL[lL++] = 212, mL[lL++] = 0, mL[lL++] = 0)
            }
          },
          zI = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? II => {
            let LI;
            if (this.skipValues) {
              LI = [];
              for (let eI in II) "function" === typeof II.hasOwnProperty && !II.hasOwnProperty(eI) || this.skipValues.includes(II[eI]) || LI.push(eI)
            } else LI = Object.keys(II);
            let eI, AI = LI.length;
            if (AI < 16 ? mL[lL++] = 128 | AI : AI < 65536 ? (mL[lL++] = 222, mL[lL++] = AI >> 8, mL[lL++] = 255 & AI) : (mL[lL++] = 223, sL.setUint32(lL, AI), lL += 4), this.coercibleKeyAsNumber)
              for (let XI = 0; XI < AI; XI++) {
                eI = LI[XI];
                let AI = Number(eI);
                pI(isNaN(AI) ? eI : AI), pI(II[eI])
              } else
                for (let XI = 0; XI < AI; XI++) pI(eI = LI[XI]), pI(II[eI])
          } : II => {
            mL[lL++] = 222;
            let eI = lL - LI;
            lL += 2;
            let AI = 0;
            for (let LI in II)("function" !== typeof II.hasOwnProperty || II.hasOwnProperty(LI)) && (pI(LI), pI(II[LI]), AI++);
            if (AI > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            mL[eI++ + LI] = AI >> 8, mL[eI + LI] = 255 & AI
          },
          dI = !1 === this.useRecords ? zI : II.progressiveRecords && !yI ? II => {
            let eI, XI, aI = AI.transitions || (AI.transitions = Object.create(null)),
              KI = lL++ - LI;
            for (let SI in II)
              if ("function" !== typeof II.hasOwnProperty || II.hasOwnProperty(SI)) {
                if (eI = aI[SI], eI) aI = eI;
                else {
                  let fI = Object.keys(II),
                    GI = aI;
                  aI = AI.transitions;
                  let uI = 0;
                  for (let II = 0, LI = fI.length; II < LI; II++) {
                    let LI = fI[II];
                    eI = aI[LI], eI || (eI = aI[LI] = Object.create(null), uI++), aI = eI
                  }
                  KI + LI + 1 == lL ? (lL--, UI(aI, fI, uI)) : sI(aI, fI, KI, uI), XI = !0, aI = GI[SI]
                }
                pI(II[SI])
              } if (!XI) {
              let eI = aI[OL];
              eI ? mL[KI + LI] = eI : sI(aI, Object.keys(II), KI, 0)
            }
          } : II => {
            let LI, eI = AI.transitions || (AI.transitions = Object.create(null)),
              XI = 0;
            for (let AI in II)("function" !== typeof II.hasOwnProperty || II.hasOwnProperty(AI)) && (LI = eI[AI], LI || (LI = eI[AI] = Object.create(null), XI++), eI = LI);
            let aI = eI[OL];
            aI ? aI >= 96 && yI ? (mL[lL++] = 96 + (31 & (aI -= 96)), mL[lL++] = aI >> 5) : mL[lL++] = aI : UI(eI, eI.__keys__ || Object.keys(II), XI);
            for (let AI in II)("function" !== typeof II.hasOwnProperty || II.hasOwnProperty(AI)) && pI(II[AI])
          },
          CI = "function" == typeof this.useRecords && this.useRecords,
          wI = CI ? II => {
            CI(II) ? dI(II) : zI(II)
          } : dI,
          mI = II => {
            let eI;
            if (II > 16777216) {
              if (II - LI > wL) throw new Error("Packed buffer would be larger than maximum buffer size");
              eI = Math.min(wL, 4096 * Math.round(Math.max((II - LI) * (II > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else eI = 1 + (Math.max(II - LI << 2, mL.length - 1) >> 12) << 12;
            let AI = new dL(eI);
            return sL = AI.dataView || (AI.dataView = new DataView(AI.buffer, 0, eI)), II = Math.min(II, mL.length), mL.copy ? mL.copy(AI, 0, LI, II) : AI.set(mL.slice(LI, II)), lL -= LI, LI = 0, WL = AI.length - 10, mL = AI
          },
          UI = (II, LI, XI) => {
            let aI = AI.nextId;
            aI || (aI = 64), aI < TI && this.shouldShareStructure && !this.shouldShareStructure(LI) ? (aI = AI.nextOwnId, aI < HI || (aI = TI), AI.nextOwnId = aI + 1) : (aI >= HI && (aI = TI), AI.nextId = aI + 1);
            let KI = LI.highByte = aI >= 96 && yI ? aI - 96 >> 5 : -1;
            II[OL] = aI, II.__keys__ = LI, AI[aI - 64] = LI, aI < TI ? (LI.isShared = !0, AI.sharedLength = aI - 63, eI = !0, KI >= 0 ? (mL[lL++] = 96 + (31 & aI), mL[lL++] = KI) : mL[lL++] = aI) : (KI >= 0 ? (mL[lL++] = 213, mL[lL++] = 114, mL[lL++] = 96 + (31 & aI), mL[lL++] = KI) : (mL[lL++] = 212, mL[lL++] = 114, mL[lL++] = aI), XI && (cI += JI * XI), vI.length >= uI && (vI.shift()[OL] = 0), vI.push(II), pI(LI))
          },
          sI = (II, eI, AI, XI) => {
            let aI = mL,
              KI = lL,
              SI = WL,
              fI = LI;
            mL = UL, lL = 0, LI = 0, mL || (UL = mL = new dL(8192)), WL = mL.length - 10, UI(II, eI, XI), UL = mL;
            let GI = lL;
            if (mL = aI, lL = KI, WL = SI, LI = fI, GI > 1) {
              let II = lL + GI - 1;
              II > WL && mI(II);
              let eI = AI + LI;
              mL.copyWithin(eI + GI, eI + 1, lL), mL.set(UL.slice(0, GI), eI), lL = II
            } else mL[AI + LI] = UL[0]
          },
          WI = II => {
            let XI = FL(II, mL, LI, lL, AI, mI, ((II, LI, AI) => {
              if (AI) return eI = !0;
              lL = LI;
              let XI = mL;
              return pI(II), BI(), XI !== mL ? {
                position: lL,
                targetView: sL,
                target: mL
              } : lL
            }), this);
            if (0 === XI) return wI(II);
            lL = XI
          }
      }
      useBuffer(II) {
        mL = II, sL = mL.dataView || (mL.dataView = new DataView(mL.buffer, mL.byteOffset, mL.byteLength)), lL = 0
      }
      set position(II) {
        lL = II
      }
      get position() {
        return lL
      }
      set buffer(II) {
        mL = II
      }
      get buffer() {
        return mL
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function NL(II, LI, eI, AI) {
      let XI = II.byteLength;
      if (XI + 1 < 256) {
        var {
          target: aI,
          position: KI
        } = eI(4 + XI);
        aI[KI++] = 199, aI[KI++] = XI + 1
      } else if (XI + 1 < 65536) {
        var {
          target: aI,
          position: KI
        } = eI(5 + XI);
        aI[KI++] = 200, aI[KI++] = XI + 1 >> 8, aI[KI++] = XI + 1 & 255
      } else {
        var {
          target: aI,
          position: KI,
          targetView: SI
        } = eI(7 + XI);
        aI[KI++] = 201, SI.setUint32(KI, XI + 1), KI += 4
      }
      aI[KI++] = 116, aI[KI++] = LI, II.buffer || (II = new Uint8Array(II)), aI.set(new Uint8Array(II.buffer, II.byteOffset, II.byteLength), KI)
    }

    function ZL(II, LI) {
      let eI = II.byteLength;
      var AI, XI;
      if (eI < 256) {
        var {
          target: AI,
          position: XI
        } = LI(eI + 2);
        AI[XI++] = 196, AI[XI++] = eI
      } else if (eI < 65536) {
        var {
          target: AI,
          position: XI
        } = LI(eI + 3);
        AI[XI++] = 197, AI[XI++] = eI >> 8, AI[XI++] = 255 & eI
      } else {
        var {
          target: AI,
          position: XI,
          targetView: aI
        } = LI(eI + 5);
        AI[XI++] = 198, aI.setUint32(XI, eI), XI += 4
      }
      AI.set(II, XI)
    }

    function jL(II, LI, eI, AI) {
      let XI = II.length;
      switch (XI) {
        case 1:
          LI[eI++] = 212;
          break;
        case 2:
          LI[eI++] = 213;
          break;
        case 4:
          LI[eI++] = 214;
          break;
        case 8:
          LI[eI++] = 215;
          break;
        case 16:
          LI[eI++] = 216;
          break;
        default:
          XI < 256 ? (LI[eI++] = 199, LI[eI++] = XI) : XI < 65536 ? (LI[eI++] = 200, LI[eI++] = XI >> 8, LI[eI++] = 255 & XI) : (LI[eI++] = 201, LI[eI++] = XI >> 24, LI[eI++] = XI >> 16 & 255, LI[eI++] = XI >> 8 & 255, LI[eI++] = 255 & XI)
      }
      return LI[eI++] = AI, LI.set(II, eI), eI += XI
    }

    function QL(II, LI, eI) {
      if (nL.length > 0) {
        sL.setUint32(nL.position + II, lL + eI - nL.position - II), nL.stringsPosition = lL - II;
        let AI = nL;
        nL = null, LI(AI[0]), LI(AI[1])
      }
    }

    function iL(II) {
      if (II.Class) {
        if (!II.pack && !II.write) throw new Error("Extension has no pack or write function");
        if (II.pack && !II.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        JL.unshift(II.Class), cL.unshift(II)
      }! function(II) {
        II.unpack ? hI[II.type] = II.unpack : hI[II.type] = II
      }(II)
    }

    function VL(II, LI) {
      return II.isCompatible = II => {
        let eI = !II || (LI.lastNamedStructuresLength || 0) === II.length;
        return eI || LI._mergeStructures(II), eI
      }, II
    }
    JL = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, zI], cL = [{
      pack(II, LI, eI) {
        let AI = II.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === II.getMilliseconds()) && AI >= 0 && AI < 4294967296) {
          let {
            target: II,
            targetView: eI,
            position: XI
          } = LI(6);
          II[XI++] = 214, II[XI++] = 255, eI.setUint32(XI, AI)
        } else if (AI > 0 && AI < 4294967296) {
          let {
            target: eI,
            targetView: XI,
            position: aI
          } = LI(10);
          eI[aI++] = 215, eI[aI++] = 255, XI.setUint32(aI, 4e6 * II.getMilliseconds() + (AI / 1e3 / 4294967296 | 0)), XI.setUint32(aI + 4, AI)
        } else if (isNaN(AI)) {
          if (this.onInvalidDate) return LI(0), eI(this.onInvalidDate());
          let {
            target: II,
            targetView: AI,
            position: XI
          } = LI(3);
          II[XI++] = 212, II[XI++] = 255, II[XI++] = 255
        } else {
          let {
            target: eI,
            targetView: XI,
            position: aI
          } = LI(15);
          eI[aI++] = 199, eI[aI++] = 12, eI[aI++] = 255, XI.setUint32(aI, 1e6 * II.getMilliseconds()), XI.setBigInt64(aI + 4, BigInt(Math.floor(AI)))
        }
      }
    }, {
      pack(II, LI, eI) {
        if (this.setAsEmptyObject) return LI(0), eI({});
        let AI = Array.from(II),
          {
            target: XI,
            position: aI
          } = LI(this.moreTypes ? 3 : 0);
        this.moreTypes && (XI[aI++] = 212, XI[aI++] = 115, XI[aI++] = 0), eI(AI)
      }
    }, {
      pack(II, LI, eI) {
        let {
          target: AI,
          position: XI
        } = LI(this.moreTypes ? 3 : 0);
        this.moreTypes && (AI[XI++] = 212, AI[XI++] = 101, AI[XI++] = 0), eI([II.name, II.message, II.cause])
      }
    }, {
      pack(II, LI, eI) {
        let {
          target: AI,
          position: XI
        } = LI(this.moreTypes ? 3 : 0);
        this.moreTypes && (AI[XI++] = 212, AI[XI++] = 120, AI[XI++] = 0), eI([II.source, II.flags])
      }
    }, {
      pack(II, LI) {
        this.moreTypes ? NL(II, 16, LI) : ZL(zL ? Buffer.from(II) : new Uint8Array(II), LI)
      }
    }, {
      pack(II, LI) {
        let eI = II.constructor;
        eI !== CL && this.moreTypes ? NL(II, eL.indexOf(eI.name), LI) : ZL(II, LI)
      }
    }, {
      pack(II, LI) {
        let {
          target: eI,
          position: AI
        } = LI(1);
        eI[AI] = 193
      }
    }];
    let EL = new ML({
      useRecords: !1
    });
    const xL = EL.pack,
      YL = EL.pack,
      rL = ML,
      {
        NEVER: RL,
        ALWAYS: qL,
        DECIMAL_ROUND: tL,
        DECIMAL_FIT: gL
      } = HL,
      PL = 512,
      bL = 1024,
      kL = 2048;
    const oL = function(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!II || "object" !== typeof II) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const eI = new WI(LI);
        let AI;
        const XI = II => {
          let LI;
          AI && (II = Buffer.concat([AI, II]), AI = void 0);
          try {
            LI = eI.unpackMultiple(II)
          } catch (XI) {
            if (!XI.incomplete) throw XI;
            AI = II.slice(XI.lastPosition), LI = XI.values
          }
          return LI
        };
        return "function" === typeof II[Symbol.iterator] ? function*() {
          for (const LI of II) yield* XI(LI)
        }() : "function" === typeof II[Symbol.asyncIterator] ? async function*() {
          for await (const LI of II) yield* XI(LI)
        }(): void 0
      },
      Ie = function(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (II && "object" === typeof II) {
          if ("function" === typeof II[Symbol.iterator]) return function*(II, LI) {
            const eI = new ML(LI);
            for (const AI of II) yield eI.pack(AI)
          }(II, LI);
          if ("function" === typeof II.then || "function" === typeof II[Symbol.asyncIterator]) return async function*(II, LI) {
            const eI = new ML(LI);
            for await (const AI of II) yield eI.pack(AI)
          }(II, LI);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      Le = !1,
      ee = !0
  },
  13173: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      $changes: () => cI,
      $childType: () => JI,
      $decoder: () => uI,
      $deleteByIndex: () => HI,
      $encoder: () => GI,
      $filter: () => yI,
      $getByIndex: () => TI,
      $numFields: () => sI,
      $refId: () => SI,
      $track: () => fI,
      $values: () => dI,
      ArraySchema: () => eA,
      Callbacks: () => eX,
      ChangeTree: () => le,
      CollectionSchema: () => aA,
      Decoder: () => tA,
      Encoder: () => YA,
      FieldBuilder: () => fA,
      MapSchema: () => XA,
      Metadata: () => tL,
      OPERATION: () => XI,
      Reflection: () => kA,
      ReflectionField: () => PA,
      ReflectionType: () => bA,
      Root: () => nA,
      Schema: () => FA,
      SetSchema: () => KA,
      StateCallbackStrategy: () => LX,
      StateView: () => ZA,
      StreamSchema: () => SA,
      TypeContext: () => VL,
      createPool: () => XX,
      decode: () => pL,
      decodeKeyValueOperation: () => Pe,
      decodeSchemaOperation: () => ge,
      defineCustomTypes: () => wL,
      defineTypes: () => UA,
      deprecated: () => wA,
      dumpChanges: () => WA,
      encode: () => LL,
      encodeArray: () => Qe,
      encodeIndexedEntry: () => Ze,
      encodeKeyValueOperation: () => je,
      encodeMapEntry: () => Ne,
      encodeSchemaOperation: () => Me,
      BT: () => cA,
      fullStateOnly: () => pA,
      getDecoderStateCallbacks: () => oA,
      getEncodeDescriptor: () => Ie,
      getRawChangesCallback: () => IX,
      isBuilder: () => GA,
      patchOnly: () => hA,
      registerType: () => CL,
      schema: () => sA,
      t: () => HA,
      type: () => zA,
      unreliable: () => BA,
      view: () => JA
    });
    const AI = 255;
    var XI;

    function aI(II) {
      Object.defineProperty(II, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(II) {
      II[II.ADD = 128] = "ADD", II[II.REPLACE = 0] = "REPLACE", II[II.DELETE = 64] = "DELETE", II[II.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", II[II.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", II[II.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", II[II.CLEAR = 10] = "CLEAR", II[II.REVERSE = 15] = "REVERSE", II[II.MOVE = 32] = "MOVE", II[II.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", II[II.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(XI || (XI = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const KI = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const II = "colyseus.symbolRegistry",
        LI = KI[II] || (KI[II] = Object.create(null));
      Symbol.for = function(II) {
        return LI[II] || (LI[II] = Symbol(II))
      }, Symbol.keyFor = function(II) {
        for (const eI in LI)
          if (LI[eI] === II) return eI
      }
    }
    const SI = Symbol.for("$refId"),
      fI = "~track",
      GI = "~encoder",
      uI = "~decoder",
      yI = "~filter",
      TI = "~getByIndex",
      HI = "~deleteByIndex",
      vI = "~resyncPrune",
      cI = Symbol.for("$changes"),
      JI = Symbol.for("$childType"),
      BI = Symbol.for("$proxyTarget"),
      hI = "~onEncodeEnd",
      pI = "~reset",
      zI = "~onDecodeEnd",
      dI = Symbol.for("$values"),
      CI = "~builder",
      wI = "~descriptors",
      mI = "~__encodeDescriptor",
      UI = "~encoders",
      sI = "~__numFields",
      WI = "~__refTypeFieldIndexes",
      FI = "~__viewFieldIndexes",
      lI = "$__fieldIndexesByViewTag",
      nI = "~__unreliableFieldIndexes",
      DI = "~__patchOnlyFieldIndexes",
      OI = "~__fullSyncSkipIndexes",
      MI = "~__fullStateOnlyFieldIndexes",
      NI = "~__streamFieldIndexes",
      ZI = "~__streamPriorities";
    let jI;
    try {
      jI = new TextEncoder
    } catch (aX) {}
    const QI = new ArrayBuffer(8),
      iI = new Int32Array(QI),
      VI = new Float32Array(QI),
      EI = new Float64Array(QI),
      xI = new BigInt64Array(QI),
      YI = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(II, LI) {
        for (var eI = 0, AI = 0, XI = 0, aI = II.length; XI < aI; XI++)(eI = II.charCodeAt(XI)) < 128 ? AI += 1 : eI < 2048 ? AI += 2 : eI < 55296 || eI >= 57344 ? AI += 3 : (XI++, AI += 4);
        return AI
      };

    function rI(II, LI, eI) {
      for (var AI = 0, XI = 0, aI = LI.length; XI < aI; XI++)(AI = LI.charCodeAt(XI)) < 128 ? II[eI.offset++] = AI : AI < 2048 ? (II[eI.offset] = 192 | AI >> 6, II[eI.offset + 1] = 128 | 63 & AI, eI.offset += 2) : AI < 55296 || AI >= 57344 ? (II[eI.offset] = 224 | AI >> 12, II[eI.offset + 1] = 128 | AI >> 6 & 63, II[eI.offset + 2] = 128 | 63 & AI, eI.offset += 3) : (XI++, AI = 65536 + ((1023 & AI) << 10 | 1023 & LI.charCodeAt(XI)), II[eI.offset] = 240 | AI >> 18, II[eI.offset + 1] = 128 | AI >> 12 & 63, II[eI.offset + 2] = 128 | AI >> 6 & 63, II[eI.offset + 3] = 128 | 63 & AI, eI.offset += 4)
    }

    function RI(II, LI, eI) {
      II[eI.offset++] = 255 & LI
    }

    function qI(II, LI, eI) {
      II[eI.offset++] = 255 & LI, II[eI.offset++] = LI >> 8 & 255
    }

    function tI(II, LI, eI) {
      II[eI.offset++] = 255 & LI, II[eI.offset++] = LI >> 8 & 255
    }

    function gI(II, LI, eI) {
      II[eI.offset++] = 255 & LI, II[eI.offset++] = LI >> 8 & 255, II[eI.offset++] = LI >> 16 & 255, II[eI.offset++] = LI >> 24 & 255
    }

    function PI(II, LI, eI) {
      const AI = LI >> 24,
        XI = LI >> 16,
        aI = LI >> 8,
        KI = LI;
      II[eI.offset++] = 255 & KI, II[eI.offset++] = 255 & aI, II[eI.offset++] = 255 & XI, II[eI.offset++] = 255 & AI
    }

    function bI(II, LI, eI) {
      const AI = Math.floor(LI / Math.pow(2, 32));
      PI(II, LI >>> 0, eI), PI(II, AI, eI)
    }

    function kI(II, LI, eI) {
      const AI = LI / Math.pow(2, 32) | 0;
      PI(II, LI >>> 0, eI), PI(II, AI, eI)
    }

    function oI(II, LI, eI) {
      VI[0] = LI, gI(II, iI[0], eI)
    }

    function IL(II, LI, eI) {
      EI[0] = LI, gI(II, iI[0], eI), gI(II, iI[1], eI)
    }
    const LL = {
        int8: RI,
        uint8: function(II, LI, eI) {
          II[eI.offset++] = 255 & LI
        },
        int16: qI,
        uint16: tI,
        int32: gI,
        uint32: PI,
        int64: bI,
        uint64: kI,
        bigint64: function(II, LI, eI) {
          xI[0] = BigInt.asIntN(64, LI), gI(II, iI[0], eI), gI(II, iI[1], eI)
        },
        biguint64: function(II, LI, eI) {
          xI[0] = BigInt.asIntN(64, LI), gI(II, iI[0], eI), gI(II, iI[1], eI)
        },
        float32: oI,
        float64: IL,
        boolean: function(II, LI, eI) {
          II[eI.offset++] = LI ? 1 : 0
        },
        string: function(II, LI, eI) {
          LI || (LI = "");
          let AI = YI(LI, "utf8"),
            XI = 0;
          if (AI < 32) II[eI.offset++] = 160 | AI, XI = 1;
          else if (AI < 256) II[eI.offset++] = 217, II[eI.offset++] = AI, XI = 2;
          else if (AI < 65536) II[eI.offset++] = 218, tI(II, AI, eI), XI = 3;
          else {
            if (!(AI < 4294967296)) throw new Error("String too long");
            II[eI.offset++] = 219, PI(II, AI, eI), XI = 5
          }
          return rI(II, LI, eI), XI + AI
        },
        number: function II(LI, eI, AI) {
          return isNaN(eI) ? II(LI, 0, AI) : isFinite(eI) ? eI !== (0 | eI) ? Math.abs(eI) <= 34028235e31 && (VI[0] = eI, Math.abs(Math.abs(VI[0]) - Math.abs(eI)) < 1e-4) ? (LI[AI.offset++] = 202, oI(LI, eI, AI), 5) : (LI[AI.offset++] = 203, IL(LI, eI, AI), 9) : eI >= 0 ? eI < 128 ? (LI[AI.offset++] = 255 & eI, 1) : eI < 256 ? (LI[AI.offset++] = 204, LI[AI.offset++] = 255 & eI, 2) : eI < 65536 ? (LI[AI.offset++] = 205, tI(LI, eI, AI), 3) : eI < 4294967296 ? (LI[AI.offset++] = 206, PI(LI, eI, AI), 5) : (LI[AI.offset++] = 207, kI(LI, eI, AI), 9) : eI >= -32 ? (LI[AI.offset++] = 224 | eI + 32, 1) : eI >= -128 ? (LI[AI.offset++] = 208, RI(LI, eI, AI), 2) : eI >= -32768 ? (LI[AI.offset++] = 209, qI(LI, eI, AI), 3) : eI >= -2147483648 ? (LI[AI.offset++] = 210, gI(LI, eI, AI), 5) : (LI[AI.offset++] = 211, bI(LI, eI, AI), 9) : II(LI, eI > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, AI)
        },
        utf8Write: rI,
        utf8Length: YI
      },
      eL = new ArrayBuffer(8),
      AL = new Int32Array(eL),
      XL = new Float32Array(eL),
      aL = new Float64Array(eL),
      KL = new BigUint64Array(eL),
      SL = new BigInt64Array(eL);

    function fL(II, LI, eI) {
      eI > II.length - LI.offset && (eI = II.length - LI.offset);
      for (var AI = "", XI = 0, aI = LI.offset, KI = LI.offset + eI; aI < KI; aI++) {
        var SI = II[aI];
        if (0 !== (128 & SI))
          if (192 !== (224 & SI))
            if (224 !== (240 & SI)) {
              if (240 !== (248 & SI)) {
                console.error("decode.utf8Read(): Invalid byte " + SI + " at offset " + aI + ". Skip to end of string: " + (LI.offset + eI));
                break
              }(XI = (7 & SI) << 18 | (63 & II[++aI]) << 12 | (63 & II[++aI]) << 6 | 63 & II[++aI]) >= 65536 ? (XI -= 65536, AI += String.fromCharCode(55296 + (XI >>> 10), 56320 + (1023 & XI))) : AI += String.fromCharCode(XI)
            } else AI += String.fromCharCode((15 & SI) << 12 | (63 & II[++aI]) << 6 | 63 & II[++aI]);
        else AI += String.fromCharCode((31 & SI) << 6 | 63 & II[++aI]);
        else AI += String.fromCharCode(SI)
      }
      return LI.offset += eI, AI
    }

    function GL(II, LI) {
      return uL(II, LI) << 24 >> 24
    }

    function uL(II, LI) {
      return II[LI.offset++]
    }

    function yL(II, LI) {
      return TL(II, LI) << 16 >> 16
    }

    function TL(II, LI) {
      return II[LI.offset++] | II[LI.offset++] << 8
    }

    function HL(II, LI) {
      return II[LI.offset++] | II[LI.offset++] << 8 | II[LI.offset++] << 16 | II[LI.offset++] << 24
    }

    function vL(II, LI) {
      return HL(II, LI) >>> 0
    }

    function cL(II, LI) {
      return AL[0] = HL(II, LI), XL[0]
    }

    function JL(II, LI) {
      return AL[0] = HL(II, LI), AL[1] = HL(II, LI), aL[0]
    }

    function BL(II, LI) {
      const eI = vL(II, LI);
      return HL(II, LI) * Math.pow(2, 32) + eI
    }

    function hL(II, LI) {
      const eI = vL(II, LI);
      return vL(II, LI) * Math.pow(2, 32) + eI
    }
    const pL = {
        utf8Read: fL,
        int8: GL,
        uint8: uL,
        int16: yL,
        uint16: TL,
        int32: HL,
        uint32: vL,
        float32: cL,
        float64: JL,
        int64: BL,
        uint64: hL,
        bigint64: function(II, LI) {
          return AL[0] = HL(II, LI), AL[1] = HL(II, LI), SL[0]
        },
        biguint64: function(II, LI) {
          return AL[0] = HL(II, LI), AL[1] = HL(II, LI), KL[0]
        },
        boolean: function(II, LI) {
          return uL(II, LI) > 0
        },
        string: function(II, LI) {
          const eI = II[LI.offset++];
          let AI;
          return eI < 192 ? AI = 31 & eI : 217 === eI ? AI = uL(II, LI) : 218 === eI ? AI = TL(II, LI) : 219 === eI && (AI = vL(II, LI)), fL(II, LI, AI)
        },
        number: function(II, LI) {
          const eI = II[LI.offset++];
          return eI < 128 ? eI : 202 === eI ? cL(II, LI) : 203 === eI ? JL(II, LI) : 204 === eI ? uL(II, LI) : 205 === eI ? TL(II, LI) : 206 === eI ? vL(II, LI) : 207 === eI ? hL(II, LI) : 208 === eI ? GL(II, LI) : 209 === eI ? yL(II, LI) : 210 === eI ? HL(II, LI) : 211 === eI ? BL(II, LI) : eI > 223 ? -1 * (255 - eI + 1) : void 0
        },
        stringCheck: function(II, LI) {
          const eI = II[LI.offset];
          return eI < 192 && eI > 160 || 217 === eI || 218 === eI || 219 === eI
        }
      },
      zL = {},
      dL = new Map;

    function CL(II, LI) {
      LI.constructor && (Object.prototype.hasOwnProperty.call(LI, "constructor") && null == LI.constructor[Symbol.metadata] && aI(LI.constructor), dL.set(LI.constructor, II), zL[II] = LI), LI.encode && (LL[II] = LI.encode), LI.decode && (pL[II] = LI.decode)
    }

    function wL(II) {
      for (const LI in II) CL(LI, II[LI]);
      return II => zA(II)
    }
    const mL = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function UL() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function sL(II) {
      return II._stream ??= UL()
    }

    function WL(II, LI, eI) {
      0 === LI.activeViews.size && sL(II).broadcastPending.add(eI)
    }

    function FL(II, LI, eI, AI) {
      const aI = II._stream;
      if (void 0 === aI) return !0;
      let KI = !1;
      return aI.broadcastPending.delete(AI) ? KI = !0 : aI.sentBroadcast.delete(AI) && aI.broadcastDeletes.add(AI), LI.forEachActiveView((II => {
        const LI = aI.pendingByView.get(II.id);
        if (LI?.has(AI)) return LI.delete(AI), void(KI = !0);
        const SI = aI.sentByView.get(II.id);
        if (SI?.has(AI)) {
          SI.delete(AI);
          let LI = II.changes.get(eI);
          void 0 === LI && (LI = new Map, II.changes.set(eI, LI)), LI.set(AI, XI.DELETE)
        }
      })), KI
    }

    function lL(II, LI) {
      const eI = II._stream?.pendingByView;
      if (void 0 === eI) return !1;
      for (const [AI, XI] of eI)
        if (XI.size > 0 && void 0 !== LI.activeViews.get(AI)?.deref()) return !0;
      return !1
    }

    function nL(II) {
      const LI = II._stream;
      return void 0 !== LI && (LI.broadcastPending.size > 0 || LI.broadcastDeletes.size > 0)
    }

    function DL(II, LI, eI) {
      const AI = sL(II);
      let XI = AI.pendingByView.get(LI);
      void 0 === XI && (XI = new Set, AI.pendingByView.set(LI, XI)), XI.add(eI)
    }

    function OL(II, LI) {
      const eI = II._stream;
      void 0 !== eI && (eI.pendingByView.delete(LI), eI.sentByView.delete(LI), eI.priorityByView?.delete(LI))
    }
    const ML = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function NL(II) {
      if (null == II || "object" !== typeof II) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: LI,
        max: eI
      } = II;
      if ("number" !== typeof LI || "number" !== typeof eI || !(eI > LI) || !Number.isFinite(LI) || !Number.isFinite(eI)) throw new Error(`t.quantized(): require finite min < max (got min=${LI}, max=${eI}).`);
      const AI = II.bits ?? 16;
      if (8 !== AI && 16 !== AI && 32 !== AI) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${AI}).`);
      const XI = II.mode ?? "clamp";
      if ("clamp" !== XI && "wrap" !== XI) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(XI)}).`);
      const aI = "wrap" === XI,
        KI = Math.pow(2, AI);
      return {
        min: LI,
        max: eI,
        bits: AI,
        wrap: aI,
        wire: ML[AI],
        range: eI - LI,
        span: aI ? KI : LI === -eI ? KI - 2 : KI - 1
      }
    }

    function ZL(II) {
      return null !== II && "object" === typeof II && void 0 !== II.quantized
    }

    function jL(II, LI) {
      if (II.wrap) {
        if (!Number.isFinite(LI)) return 0;
        const eI = II.range;
        let AI = (LI - II.min) % eI;
        AI < 0 && (AI += eI);
        const XI = II.span;
        return Math.floor(AI / eI * XI + .5) % XI
      }
      if (LI !== LI) return 0;
      const eI = LI < II.min ? II.min : LI > II.max ? II.max : LI;
      return Math.floor((eI - II.min) / II.range * II.span + .5)
    }

    function QL(II, LI) {
      return II.min + LI / II.span * II.range
    }

    function iL(II) {
      const LI = LL[II.wire];
      return (eI, AI, XI) => LI(eI, jL(II, AI), XI)
    }
    class VL {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(II) {
        const LI = Object.getPrototypeOf(II);
        if (LI !== FA) {
          let eI = VL.inheritedTypes.get(LI);
          eI || (eI = new Set, VL.inheritedTypes.set(LI, eI)), eI.add(II)
        }
      }
      static cache(II) {
        let LI = VL.cachedContexts.get(II);
        return LI || (LI = new VL(II), VL.cachedContexts.set(II, LI)), LI
      }
      constructor(II) {
        II && this.discoverTypes(II)
      }
      has(II) {
        return this.schemas.has(II)
      }
      get(II) {
        return this.types[II]
      }
      add(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(II) && (this.types[LI] = II, null == II[Symbol.metadata] && tL.initialize(II), this.schemas.set(II, LI), !0)
      }
      getTypeId(II) {
        return this.schemas.get(II)
      }
      discoverTypes(II) {
        if (!this.add(II)) return;
        VL.inheritedTypes.get(II)?.forEach((II => {
          this.discoverTypes(II)
        }));
        let LI = II;
        for (;
          (LI = Object.getPrototypeOf(LI)) && LI !== FA && LI !== Function.prototype;) this.discoverTypes(LI);
        const eI = II[Symbol.metadata];
        (eI[FI] || eI[NI]) && (this.hasFilters = !0);
        for (const AI in eI) {
          const II = eI[AI].type;
          if ("string" !== typeof II && !ZL(II))
            if ("function" === typeof II) this.discoverTypes(II);
            else {
              const LI = Object.values(II)[0];
              if ("string" === typeof LI) continue;
              this.discoverTypes(LI)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function EL(II) {
      const LI = YL(II);
      return LI ? {
        complexTypeKlass: zL[LI],
        childType: II[LI]
      } : {
        complexTypeKlass: !1,
        childType: II
      }
    }

    function xL(II, LI) {
      const eI = rL(II),
        AI = YL(eI),
        XI = AI && YL(eI[AI]);
      if (XI) throw new Error(`${LI?`${LI}: `:""}@colyseus/schema: nested collections are not supported ("${AI}" of "${XI}"). Collections can only hold primitive types or Schema classes, wrap the inner ${XI} in a Schema class.`);
      return eI
    }

    function YL(II) {
      return "object" === typeof II && null !== II ? Object.keys(II).find((II => void 0 !== zL[II])) : void 0
    }

    function rL(II) {
      if ("object" !== typeof II || null === II) return II;
      if (Array.isArray(II)) return {
        array: rL(II[0])
      };
      const LI = function(II) {
        const LI = Object.keys(II),
          eI = LI.filter((II => /\d+/.test(II)));
        if (eI.length > 0 && eI.length === LI.length / 2 && II[II[eI[0]]] == eI[0]) return "number";
        if (LI.length > 0 && LI.every((LI => II[LI] === LI))) return "string"
      }(II);
      if (LI) return LI;
      if (ZL(II)) return "string" === typeof II.quantized.wire ? II : {
        quantized: NL(II.quantized)
      };
      if (void 0 !== II.type) return rL(II.type);
      const eI = YL(II);
      return eI && (II[eI] = rL(II[eI])), II
    }
    const RL = [WI, nI, DI, OI, MI, NI, UI];

    function qL(II, LI, eI) {
      II[LI] || Object.defineProperty(II, LI, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), II[LI].push(eI)
    }
    const tL = {
        addField(II, LI, eI, AI, XI) {
          if (LI >= 63) throw new Error(`Can't define field '${eI}'.\nSchema instances may only have up to 63 fields.`);
          II[LI] = Object.assign(II[LI] || {}, {
            type: AI,
            index: LI,
            name: eI
          }), Object.defineProperty(II, wI, {
            value: II[wI] || {},
            enumerable: !1,
            configurable: !0
          }), II[wI][eI] = XI || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(II, sI, {
            value: LI,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(II, eI, {
            value: LI,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof II[LI].type || ZL(II[LI].type) || (void 0 === II[WI] && Object.defineProperty(II, WI, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), II[WI].push(LI));
          const aI = II[LI].type;
          if (aI && "object" === typeof aI && void 0 !== aI.stream) {
            if (void 0 !== aI.array) throw new Error(mL);
            II[LI].stream = !0, II[NI] || Object.defineProperty(II, NI, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), II[NI].includes(LI) || II[NI].push(LI);
            const XI = AI?.priority;
            "function" === typeof XI && tL.setStreamPriority(II, eI, XI)
          }
        },
        setTag(II, LI, eI) {
          const AI = II[LI];
          if (II[AI].tag = eI, II[FI] || (Object.defineProperty(II, FI, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(II, lI, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), II[FI].push(AI), eI < 0) II[lI][eI] || (II[lI][eI] = []), II[lI][eI].push(AI);
          else
            for (let XI = eI; XI > 0; XI &= XI - 1) {
              const LI = XI & -XI;
              II[lI][LI] || (II[lI][LI] = []), II[lI][LI].push(AI)
            }
        },
        setUnreliable(II, LI) {
          const eI = II[LI];
          if ("string" !== typeof II[eI].type) throw new Error(`@unreliable cannot be applied to ref-type field "${LI}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          II[eI].unreliable = !0, II[nI] || Object.defineProperty(II, nI, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), II[nI].push(eI)
        },
        setPatchOnly(II, LI) {
          const eI = II[LI];
          if (II[eI].fullStateOnly) throw new Error(`field "${LI}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          II[eI].patchOnly = !0, qL(II, DI, eI), qL(II, OI, eI)
        },
        setDeprecated(II, LI) {
          const eI = II[LI];
          II[eI].deprecated = !0, qL(II, OI, eI), Object.defineProperty(II, eI, {
            value: II[eI],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(II, LI) {
          const eI = II[LI];
          if (II[eI].patchOnly) throw new Error(`field "${LI}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          II[eI].fullStateOnly = !0, qL(II, MI, eI)
        },
        setStream(II, LI) {
          const eI = II[LI];
          II[eI].stream = !0, II[NI] || Object.defineProperty(II, NI, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), II[NI].push(eI)
        },
        setStreamPriority(II, LI, eI) {
          const AI = II[LI];
          II[ZI] || Object.defineProperty(II, ZI, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), II[ZI][AI] = eI
        },
        getStreamPriority: (II, LI) => II?.[ZI]?.[LI],
        defineField(II, LI, eI, AI, XI) {
          const aI = xL(XI, `${II.name}.${AI}`),
            {
              complexTypeKlass: KI,
              childType: SI
            } = EL(aI);
          tL.addField(LI, eI, AI, aI, CA(AI, eI, SI, KI)), LI[wI][AI] && Object.defineProperty(II.prototype, AI, LI[wI][AI]), ("string" === typeof aI || ZL(aI)) && (LI[UI] || Object.defineProperty(LI, UI, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), LI[UI][eI] = "string" === typeof aI ? LL[aI] : iL(aI.quantized))
        },
        setFields(II, LI) {
          const eI = II.prototype.constructor;
          VL.register(eI);
          const AI = Object.getPrototypeOf(eI),
            XI = AI && AI[Symbol.metadata],
            aI = tL.initialize(eI);
          eI[fI] || (eI[fI] = FA[fI]), eI[GI] || (eI[GI] = FA[GI]), eI[uI] || (eI[uI] = FA[uI]), eI.prototype.toJSON || (eI.prototype.toJSON = FA.prototype.toJSON);
          let KI = aI[sI] ?? (XI && XI[sI]) ?? -1;
          KI++, aI[UI] || Object.defineProperty(aI, UI, {
            value: XI?.[UI] ? [...XI[UI]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const SI in LI) {
            if (void 0 !== aI[SI]) throw new Error(`@colyseus/schema: Duplicate '${SI}' definition on '${eI.name||"(anonymous)"}'.`);
            tL.defineField(eI, aI, KI, SI, LI[SI]), KI++
          }
          return II
        },
        isDeprecated: (II, LI) => !0 === II[LI].deprecated,
        initialize(II) {
          const LI = Object.getPrototypeOf(II),
            eI = LI[Symbol.metadata];
          let AI = II[Symbol.metadata] ?? Object.create(null);
          if (LI !== FA && AI === eI && (AI = Object.create(null), eI)) {
            Object.setPrototypeOf(AI, eI), Object.defineProperty(AI, sI, {
              value: eI[sI],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== eI[FI] && (Object.defineProperty(AI, FI, {
              value: [...eI[FI]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(AI, lI, {
              value: {
                ...eI[lI]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const II of RL) {
              const LI = eI[II];
              void 0 !== LI && Object.defineProperty(AI, II, {
                value: [...LI],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(AI, wI, {
              value: {
                ...eI[wI]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(II, Symbol.metadata, {
            value: AI,
            writable: !1,
            configurable: !0
          }), AI
        },
        isValidInstance: II => II.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(II.constructor[Symbol.metadata], sI),
        getFields(II) {
          const LI = II[Symbol.metadata],
            eI = {};
          for (let AI = 0; AI <= LI[sI]; AI++) eI[LI[AI].name] = LI[AI].type;
          return eI
        },
        hasViewTagAtIndex: (II, LI) => II?.[FI]?.includes(LI),
        hasUnreliableAtIndex: (II, LI) => II?.[nI]?.includes(LI),
        hasPatchOnlyAtIndex: (II, LI) => II?.[DI]?.includes(LI),
        hasFullStateOnlyAtIndex: (II, LI) => II?.[MI]?.includes(LI),
        hasStreamAtIndex: (II, LI) => II?.[NI]?.includes(LI)
      },
      gL = (II, LI, eI) => II(LI, eI);
    class PL {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(II) {
        this.ops = new Uint8Array(Math.max(II + 1, 1))
      }
      record(II, LI) {
        const eI = this.ops[II];
        0 === eI ? this.ops[II] = LI : (eI === XI.DELETE || eI === XI.ADD && LI === XI.DELETE_AND_ADD) && (this.ops[II] = XI.DELETE_AND_ADD), II < 32 ? this.dirtyLow |= 1 << II : this.dirtyHigh |= 1 << II - 32
      }
      recordDelete(II, LI) {
        this.ops[II] = LI, II < 32 ? this.dirtyLow |= 1 << II : this.dirtyHigh |= 1 << II - 32
      }
      recordRaw(II, LI) {
        this.record(II, LI)
      }
      operationAt(II) {
        const LI = this.ops[II];
        return 0 === LI ? void 0 : LI
      }
      setOperationAt(II, LI) {
        this.ops[II] = LI
      }
      forEach(II) {
        this.forEachWithCtx(II, gL)
      }
      forEachWithCtx(II, LI) {
        let eI = this.dirtyLow,
          AI = this.dirtyHigh;
        const XI = this.ops;
        for (; 0 !== eI;) {
          const AI = eI & -eI,
            aI = 31 - Math.clz32(AI);
          eI ^= AI, LI(II, aI, XI[aI])
        }
        for (; 0 !== AI;) {
          const eI = AI & -AI,
            aI = 31 - Math.clz32(eI) + 32;
          AI ^= eI, LI(II, aI, XI[aI])
        }
      }
      size() {
        return kL(this.dirtyLow) + kL(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class bL {
      mD = new Map;
      pureOps = [];
      record(II, LI) {
        const eI = this.mD.get(II);
        void 0 === eI ? this.mD.set(II, LI) : (eI === XI.DELETE || eI === XI.ADD && LI === XI.DELETE_AND_ADD) && this.mD.set(II, XI.DELETE_AND_ADD)
      }
      recordDelete(II, LI) {
        this.mD.set(II, LI)
      }
      recordRaw(II, LI) {
        this.mD.set(II, LI)
      }
      recordPure(II) {
        this.pureOps.push([this.mD.size, II])
      }
      operationAt(II) {
        return this.mD.get(II)
      }
      setOperationAt(II, LI) {
        this.mD.has(II) && this.mD.set(II, LI)
      }
      forEach(II) {
        this.forEachWithCtx(II, gL)
      }
      forEachWithCtx(II, LI) {
        const eI = this.pureOps;
        if (eI.length > 0) {
          let AI = 0,
            XI = 0;
          for (const [aI, KI] of this.mD) {
            for (; AI < eI.length && eI[AI][0] <= XI;) {
              const XI = eI[AI++][1];
              LI(II, -XI, XI)
            }
            LI(II, aI, KI), XI++
          }
          for (; AI < eI.length;) {
            const XI = eI[AI++][1];
            LI(II, -XI, XI)
          }
        } else
          for (const [AI, XI] of this.mD) LI(II, AI, XI)
      }
      size() {
        return this.mD.size + this.pureOps.length
      }
      has() {
        return this.mD.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.mD.clear(), this.pureOps.length = 0
      }
      shift(II) {
        const LI = new Map;
        for (const [eI, AI] of this.mD) LI.set(eI + II, AI);
        this.mD = LI
      }
    }

    function kL(II) {
      return 16843009 * ((II = (858993459 & (II -= II >>> 1 & 1431655765)) + (II >>> 2 & 858993459)) + (II >>> 4) & 252645135) >>> 24
    }

    function oL(II) {
      if (void 0 === II) return 0;
      let LI = 0;
      for (let eI = 0, AI = II.length; eI < AI; eI++) {
        const AI = II[eI];
        AI < 32 && (LI |= 1 << AI)
      }
      return LI
    }

    function Ie(II) {
      const LI = II.constructor;
      if (Object.prototype.hasOwnProperty.call(LI, mI)) return LI[mI];
      const eI = LI[Symbol.metadata],
        AI = tL.isValidInstance(II),
        XI = (eI?.[FI]?.length ?? 0) > 0,
        aI = function(II) {
          const LI = [],
            eI = [],
            AI = [],
            XI = [],
            aI = II?.[sI];
          if (void 0 === aI) return {
            names: LI,
            types: eI,
            tags: AI,
            encoders: XI
          };
          const KI = II[UI];
          for (let SI = 0; SI <= aI; SI++) {
            const aI = II[SI];
            void 0 !== aI ? (LI[SI] = aI.name, eI[SI] = aI.type, AI[SI] = aI.tag, XI[SI] = KI?.[SI]) : (LI[SI] = void 0, eI[SI] = void 0, AI[SI] = void 0, XI[SI] = void 0)
          }
          return {
            names: LI,
            types: eI,
            tags: AI,
            encoders: XI
          }
        }(eI),
        KI = AI && !XI ? void 0 : LI[yI],
        SI = {
          encoder: LI[GI],
          filter: KI,
          metadata: eI,
          isSchema: AI,
          filterBitmask: AI ? oL(eI?.[FI]) : 0,
          hasAnyFullStateOnly: (eI?.[MI]?.length ?? 0) > 0,
          hasAnyUnreliable: (eI?.[nI]?.length ?? 0) > 0,
          hasAnyStream: (eI?.[NI]?.length ?? 0) > 0,
          hasAnyView: XI,
          fullStateOnlyBitmask: oL(eI?.[MI]),
          unreliableBitmask: oL(eI?.[nI]),
          streamBitmask: oL(eI?.[NI]),
          names: aI.names,
          types: aI.types,
          tags: aI.tags,
          encoders: aI.encoders
        };
      return Object.defineProperty(LI, mI, {
        value: SI,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), SI
    }

    function Le(II, LI) {
      if (void 0 !== II.parentRef && LI(II.parentRef, II._parentIndex)) return !0;
      for (let eI = II.extraParents; void 0 !== eI; eI = eI.next)
        if (LI(eI.ref, eI.index)) return !0;
      return !1
    }
    const ee = (II, LI) => {
        II.isFieldUnreliable(LI) ? II.ensureUnreliableRecorder().record(LI, XI.ADD) : II.record(LI, XI.ADD)
      },
      Ae = (II, LI) => II(LI);

    function Xe(II, LI, eI) {
      const AI = II.refTarget;
      if (void 0 !== AI[JI]) {
        if (II.isPatchOnly) return;
        if (Array.isArray(AI.items)) {
          const II = AI.items;
          for (let AI = 0, XI = II.length; AI < XI; AI++) void 0 !== II[AI] && eI(LI, AI)
        } else if (void 0 !== AI.journal)
          for (const [II, XI] of AI.journal.keyByIndex) AI.$items.has(XI) && eI(LI, II);
        else if (void 0 !== AI.$items)
          for (const II of AI.$items.keys()) eI(LI, II)
      } else {
        const XI = II.metadata;
        if (!XI) return;
        const aI = XI[sI] ?? -1,
          KI = XI[OI],
          SI = II.encDescriptor.names;
        for (let II = 0; II <= aI; II++) {
          const XI = SI[II];
          if (void 0 === XI) continue;
          if (KI && KI.includes(II)) continue;
          const aI = AI[XI];
          void 0 !== aI && null !== aI && eI(LI, II)
        }
      }
    }

    function ae(II, LI, eI, AI) {
      ! function(II, LI, eI) {
        if (!LI) return;
        const AI = LI[cI],
          XI = !AI._isSchema;
        let aI;
        XI ? (LI = AI.parent, eI = AI.parentIndex, aI = LI?.[cI].metadata) : aI = AI.metadata;
        const KI = (aI?.[DI]?.includes(eI) ? me : 0) | (aI?.[MI]?.includes(eI) ? Ue : 0),
          SI = AI.flags & Fe | KI,
          fI = II.flags;
        II.flags = fI | SI;
        SI & ~fI & Ue && (II.reset(), II.unreliableRecorder?.reset());
        const GI = II.root?.types;
        if (!GI?.hasFilters) return;
        const uI = aI?.[FI]?.includes(eI) ?? !1,
          yI = aI?.[NI]?.includes(eI) ?? !1,
          TI = AI.isFiltered || uI || yI;
        if (II.isFiltered = TI, yI && !XI) {
          II.isStreamCollection = !0;
          const LI = sL(II.ref);
          if (void 0 === LI.priority) {
            const II = tL.getStreamPriority(aI, eI);
            void 0 !== II && (LI.priority = II)
          }
          II.root?.registerStream(II.ref)
        }
        if (TI) {
          const LI = Se(II);
          II.isVisibilitySharedWithParent = AI.isFiltered && LI && !yI && (!uI || XI && aI[eI].tag !== vA)
        }
      }(II, LI, eI), II.isFullStateOnly || (II.has() && II.root?.enqueueChangeTree(II), II.unreliableRecorder?.has() && II.root?.enqueueUnreliable(II), II.has() || II.unreliableRecorder?.has() || II.root?.enqueueChangeTree(II))
    }

    function Ke(II) {
      const LI = II.pendingFilterRefresh;
      for (let eI = 0; eI < LI.length; eI++) {
        const II = LI[eI];
        0 !== (II.flags & We) && fe(II)
      }
      LI.length = 0
    }

    function Se(II) {
      return II._isSchema || "string" !== typeof II.refTarget[JI]
    }

    function fe(II) {
      II.flags &= ~We;
      const LI = II.root;
      if (void 0 === LI || void 0 === II.parentRef) return;
      const eI = Se(II);
      let AI = He(II, II.parentRef, II._parentIndex, eI);
      for (let aI = II.extraParents; void 0 !== aI && AI !== Te; aI = aI.next) AI |= He(II, aI.ref, aI.index, eI);
      if (0 === AI) return;
      II.isVisibilitySharedWithParent = 0 !== (AI & ye);
      const XI = 0 === (AI & ue);
      XI !== II.isFiltered && (II.isFiltered = XI, XI || II.isFullStateOnly || (II.forEachLiveWithCtx(II, ee), II.has() && LI.enqueueChangeTree(II), II.unreliableRecorder?.has() && LI.enqueueUnreliable(II)), II.forEachChildWithCtx(II, ve))
    }
    const Ge = 1,
      ue = 2,
      ye = 4,
      Te = Ge | ue | ye;

    function He(II, LI, eI, AI) {
      const XI = LI[cI];
      if (XI.root !== II.root || ! function(II, LI, eI) {
          const AI = LI.refTarget;
          if (LI.isArray) {
            const LI = AI.items,
              XI = LI[eI];
            if (void 0 !== XI && XI[cI] === II) return !0;
            for (let eI = 0, AI = LI.length; eI < AI; eI++) {
              const AI = LI[eI];
              if (void 0 !== AI && AI[cI] === II) return !0
            }
            return !1
          }
          const XI = LI.getValue(eI);
          return void 0 !== XI && XI[cI] === II
        }(II, XI, eI)) return 0;
      XI.flags & We && fe(XI);
      let aI = Ge;
      if (XI._isSchema) {
        void 0 !== XI.encDescriptor.tags[eI] || XI.isFieldStream(eI) || (XI.isFiltered ? AI && (aI |= ye) : aI |= ue)
      } else if (XI.isFiltered) {
        if (AI && !XI.isStreamCollection) {
          const II = XI.parent?.[cI];
          (II?._isSchema ? II.encDescriptor.tags[XI.parentIndex] : void 0) !== vA && (aI |= ye)
        }
      } else aI |= ue;
      return aI
    }
    const ve = (II, LI, eI) => {
      fe(LI)
    };

    function ce(II, LI, eI, AI) {
      if (II.addParent(LI, AI), !eI) return;
      const XI = eI.add(II);
      eI !== II.root && (II.root = eI, ae(II, LI, AI));
      const aI = LI?.[cI];
      if (void 0 !== aI && void 0 !== aI.subscribedViews && void 0 !== LI[JI] && function(II, LI, eI, AI) {
          const XI = II.subscribedViews;
          if (void 0 === XI) return;
          const aI = II.isStreamCollection,
            KI = aI ? II.ref : void 0,
            SI = aI ? void 0 : eI[cI];
          for (let fI = 0, GI = XI.length; fI < GI; fI++) {
            let II = XI[fI];
            for (; 0 !== II;) {
              const eI = II & -II;
              II ^= eI;
              const GI = 32 * fI + (31 - Math.clz32(eI)),
                uI = AI.activeViews.get(GI),
                yI = uI?.deref();
              void 0 !== yI ? aI ? DL(KI, GI, LI) : void 0 !== SI && yI.markVisible(SI) : XI[fI] &= ~eI
            }
          }
        }(aI, AI, II.ref, eI), XI) {
        let LI = pe[ze];
        void 0 === LI && (LI = {
          parentRef: void 0,
          root: void 0
        }, pe[ze] = LI), LI.parentRef = II.ref, LI.root = eI, ze++, Be(II, LI, de), ze--
      }
    }

    function Je(II, LI, eI) {
      II(LI, eI)
    }

    function Be(II, LI, eI) {
      const AI = II.refTarget;
      if (AI[JI]) {
        if ("string" !== typeof AI[JI]) {
          const II = AI.items;
          if (void 0 !== II)
            for (let AI = 0, XI = II.length; AI < XI; AI++) {
              const XI = II[AI];
              XI && eI(LI, XI[cI], AI)
            } else {
              const II = AI.$items,
                XI = AI._collectionIndexes;
              for (const AI of II.keys()) {
                const aI = II.get(AI);
                aI && eI(LI, aI[cI], XI?.[AI] ?? AI)
              }
            }
        }
      } else {
        const XI = II.metadata,
          aI = XI?.[WI];
        if (!aI) return;
        const KI = II.encDescriptor.names;
        for (let II = 0, SI = aI.length; II < SI; II++) {
          const XI = aI[II],
            SI = AI[KI[XI]];
          SI && eI(LI, SI[cI], XI)
        }
      }
    }

    function he(II, LI, eI) {
      LI.root !== II ? LI.setRoot(II) : II.add(LI)
    }
    const pe = [];
    let ze = 0;

    function de(II, LI, eI) {
      if (LI.root === II.root) return II.root.add(LI), void II.root.moveNextToParent(LI);
      LI.setParent(II.parentRef, II.root, eI)
    }

    function Ce(II, LI, eI) {
      const AI = (3 & eI) << 3;
      return eI < 4 ? II >>> AI & 255 : LI >>> AI & 255
    }
    const we = (II, LI, eI) => II(LI, eI);
    const me = 16,
      Ue = 32,
      se = 128,
      We = 256,
      Fe = me | Ue;
    class le {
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
      set isFiltered(II) {
        this.flags = II ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(II) {
        this.flags = II ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(II) {
        this.flags = II ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(II) {
        this.flags = II ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & me)
      }
      set isPatchOnly(II) {
        this.flags = II ? this.flags | me : this.flags & ~me
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & Ue)
      }
      set isFullStateOnly(II) {
        this.flags = II ? this.flags | Ue : this.flags & ~Ue
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(II) {
        this.flags = II ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & se)
      }
      set needsRestage(II) {
        this.flags = II ? this.flags | se : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new PL(this.metadata?.[sI] ?? 0) : new bL), this.unreliableRecorder
      }
      isFieldUnreliable(II) {
        const LI = this.encDescriptor;
        return !!LI.hasAnyUnreliable && (II < 32 ? 0 !== (LI.unreliableBitmask & 1 << II) : tL.hasUnreliableAtIndex(this.metadata, II))
      }
      isFieldFullStateOnly(II) {
        if (this.isFullStateOnly) return !0;
        const LI = this.encDescriptor;
        return !!LI.hasAnyFullStateOnly && (II < 32 ? 0 !== (LI.fullStateOnlyBitmask & 1 << II) : tL.hasFullStateOnlyAtIndex(this.metadata, II))
      }
      isFieldStream(II) {
        const LI = this.encDescriptor;
        return !!LI.hasAnyStream && (II < 32 ? 0 !== (LI.streamBitmask & 1 << II) : tL.hasStreamAtIndex(this.metadata, II))
      }
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
        this.ref = II, this.refTarget = LI;
        const eI = Ie(II);
        this.encDescriptor = eI, this.metadata = eI.metadata;
        const AI = eI.isSchema;
        if (this._isSchema = AI, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, AI) {
          const II = this.metadata?.[sI] ?? 0;
          II > 7 && (this.ops = new Uint8Array(II + 1))
        } else this.collDirty = new Map
      }
      _opAt(II) {
        const LI = this.ops;
        if (void 0 !== LI) return LI[II];
        const eI = (3 & II) << 3;
        return II < 4 ? this.opsLow >>> eI & 255 : this.opsHigh >>> eI & 255
      }
      _opPut(II, LI) {
        const eI = this.ops;
        if (void 0 !== eI) return void(eI[II] = LI);
        const AI = (3 & II) << 3,
          XI = ~(255 << AI);
        II < 4 ? this.opsLow = this.opsLow & XI | LI << AI : this.opsHigh = this.opsHigh & XI | LI << AI
      }
      _markDirty(II) {
        II < 32 ? this.dirtyLow |= 1 << II : this.dirtyHigh |= 1 << II - 32
      }
      record(II, LI) {
        if (this._isSchema) {
          const eI = this._opAt(II);
          0 === eI ? this._opPut(II, LI) : (eI === XI.DELETE || eI === XI.ADD && LI === XI.DELETE_AND_ADD) && this._opPut(II, XI.DELETE_AND_ADD), this._markDirty(II)
        } else {
          const eI = this.collDirty,
            AI = eI.get(II);
          let aI;
          aI = void 0 === AI ? LI : AI === XI.DELETE || AI === XI.ADD && LI === XI.DELETE_AND_ADD ? XI.DELETE_AND_ADD : AI, eI.set(II, aI)
        }
      }
      recordDelete(II, LI) {
        this._isSchema ? (this._opPut(II, LI), this._markDirty(II)) : this.collDirty.set(II, LI)
      }
      recordRaw(II, LI) {
        this._isSchema ? (this._opPut(II, LI), this._markDirty(II)) : this.collDirty.set(II, LI)
      }
      recordPure(II) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, II])
      }
      operationAt(II) {
        if (this._isSchema) {
          const LI = this._opAt(II);
          return 0 === LI ? void 0 : LI
        }
        return this.collDirty.get(II)
      }
      setOperationAt(II, LI) {
        if (this._isSchema) this._opPut(II, LI);
        else {
          const eI = this.collDirty;
          eI.has(II) && eI.set(II, LI)
        }
      }
      forEach(II) {
        this.forEachWithCtx(II, we)
      }
      forEachWithCtx(II, LI) {
        if (this._isSchema) {
          let eI = this.dirtyLow,
            AI = this.dirtyHigh;
          const XI = this.ops;
          if (void 0 !== XI) {
            for (; 0 !== eI;) {
              const AI = eI & -eI,
                aI = 31 - Math.clz32(AI);
              eI ^= AI, LI(II, aI, XI[aI])
            }
            for (; 0 !== AI;) {
              const eI = AI & -AI,
                aI = 31 - Math.clz32(eI) + 32;
              AI ^= eI, LI(II, aI, XI[aI])
            }
          } else {
            const AI = this.opsLow,
              XI = this.opsHigh;
            for (; 0 !== eI;) {
              const aI = eI & -eI,
                KI = 31 - Math.clz32(aI);
              eI ^= aI, LI(II, KI, Ce(AI, XI, KI))
            }
          }
          return
        }
        const eI = this.collDirty,
          AI = this.collPureOps;
        if (void 0 !== AI && AI.length > 0) {
          let XI = 0,
            aI = 0;
          for (const [KI, SI] of eI) {
            for (; XI < AI.length && AI[XI][0] <= aI;) {
              const eI = AI[XI++][1];
              LI(II, -eI, eI)
            }
            LI(II, KI, SI), aI++
          }
          for (; XI < AI.length;) {
            const eI = AI[XI++][1];
            LI(II, -eI, eI)
          }
        } else
          for (const [XI, aI] of eI) LI(II, XI, aI)
      }
      size() {
        return this._isSchema ? kL(this.dirtyLow) + kL(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(II, LI) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const eI = this.collDirty,
          AI = new Map,
          aI = !this.paused && !this.isFullStateOnly;
        if (II > 0)
          for (const [XI, KI] of eI) XI < II && AI.set(XI, KI);
        if (aI)
          for (let KI = 0; KI < LI; KI++) AI.set(II + KI, XI.ADD);
        for (const [XI, KI] of eI) XI >= II && AI.set(XI + LI, KI);
        this.collDirty = AI, aI && this.root?.enqueueChangeTree(this)
      }
      removeAt(II, LI) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const eI = this.collDirty,
          AI = II + LI;
        let XI = !1;
        for (const KI of eI.keys())
          if (KI >= AI) {
            XI = !0;
            break
          } if (!XI) {
          for (let LI = II; LI < AI; LI++) eI.delete(LI);
          return
        }
        const aI = new Map;
        for (const [KI, SI] of eI) KI < II ? aI.set(KI, SI) : KI >= AI && aI.set(KI - LI, SI);
        this.collDirty = aI
      }
      unshift(II) {
        this.insertAt(0, II)
      }
      setRoot(II) {
        ! function(II, LI) {
          II.root = LI;
          const eI = LI.add(II);
          ae(II, II.parent, II.parentIndex), eI && Be(II, LI, he)
        }(this, II)
      }
      setParent(II, LI, eI) {
        ce(this, II, LI, eI)
      }
      forEachChild(II) {
        Be(this, II, Je)
      }
      forEachChildWithCtx(II, LI) {
        Be(this, II, LI)
      }
      forEachLive(II) {
        Xe(this, II, Ae)
      }
      forEachLiveWithCtx(II, LI) {
        Xe(this, II, LI)
      }
      operation(II) {
        this.paused || this.isFullStateOnly || (this.recordPure(II), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(II, LI, eI) {
        if (!this.paused && !this.isFieldFullStateOnly(II)) {
          if (this.isFieldUnreliable(II) && !this.isNew) {
            const AI = this.ensureUnreliableRecorder();
            return eI ? AI.recordRaw(II, LI) : AI.record(II, LI), void this.root?.enqueueUnreliable(this)
          }
          eI ? this.recordRaw(II, LI) : this.record(II, LI), this.root?.enqueueChangeTree(this)
        }
      }
      change(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XI.ADD;
        this._routeAndRecord(II, LI, !1)
      }
      indexedOperation(II, LI) {
        this._routeAndRecord(II, LI, !0)
      }
      getChange(II) {
        return this.operationAt(II)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(II) {
        const LI = this.paused;
        this.paused = !0;
        try {
          return II()
        } finally {
          this.paused = LI
        }
      }
      markDirty(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XI.ADD;
        const eI = this.paused;
        this.paused = !1;
        try {
          this.change(II, LI)
        } finally {
          this.paused = eI
        }
      }
      getValue(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[TI](II, LI)
      }
      delete(II, LI) {
        if (void 0 === II) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${II}'`)
          } catch (aX) {
            console.warn(aX)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(II)) return this.getValue(II);
        const eI = this.isFieldUnreliable(II) && !this.isNew;
        eI ? this.ensureUnreliableRecorder().recordDelete(II, LI ?? XI.DELETE) : this.recordDelete(II, LI ?? XI.DELETE);
        const AI = this.getValue(II);
        return AI && AI[cI] && this.root?.remove(AI[cI]), eI ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), AI
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[hI]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[hI]?.()
      }
      discard() {
        this._isSchema || this.refTarget[hI]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const II = II => {
          if (II < 0) return;
          const LI = this.getValue(II);
          LI && LI[cI] && LI[cI].discardAll()
        };
        this.forEach(II), this.unreliableRecorder?.forEach(II), this.discard()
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
      addParent(II, LI) {
        ! function(II, LI, eI) {
          if (II.parentRef) {
            if (II.parentRef[cI] === LI[cI]) return void(II._parentIndex = eI);
            if (Le(II, ((II, eI) => II[cI] === LI[cI]))) return void(II._parentIndex = eI)
          }
          void 0 === II.parentRef ? (II.parentRef = LI, II._parentIndex = eI) : (II.extraParents = {
            ref: II.parentRef,
            index: II._parentIndex,
            next: II.extraParents
          }, II.parentRef = LI, II._parentIndex = eI)
        }(this, II, LI)
      }
      setParentIndex(II, LI) {
        ! function(II, LI, eI) {
          if (void 0 !== II.extraParents)
            if (II.parentRef[cI] !== LI[cI]) {
              for (let AI = II.extraParents; void 0 !== AI; AI = AI.next)
                if (AI.ref[cI] === LI[cI]) return void(AI.index = eI)
            } else II._parentIndex = eI;
          else II._parentIndex = eI
        }(this, II, LI)
      }
      removeParent() {
        return function(II, LI) {
          if (II.parentRef && II.parentRef[cI] === LI[cI]) return II.extraParents ? (II.parentRef = II.extraParents.ref, II._parentIndex = II.extraParents.index, II.extraParents = II.extraParents.next) : (II.parentRef = void 0, II._parentIndex = void 0), !0;
          let eI = II.extraParents,
            AI = null;
          for (; eI;) {
            if (eI.ref[cI] === LI[cI]) return AI ? AI.next = eI.next : II.extraParents = eI.next, !0;
            AI = eI, eI = eI.next
          }
          return void 0 === II.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(II) {
        return function(II, LI) {
          if (void 0 !== II.parentRef && LI(II.parentRef, II._parentIndex)) return {
            ref: II.parentRef,
            index: II._parentIndex
          };
          for (let eI = II.extraParents; void 0 !== eI; eI = eI.next)
            if (LI(eI.ref, eI.index)) return {
              ref: eI.ref,
              index: eI.index
            }
        }(this, II)
      }
      hasParent(II) {
        return Le(this, II)
      }
      indexInParent(II) {
        return function(II, LI) {
          if (II.parentRef && II.parentRef[cI] === LI[cI]) return II._parentIndex;
          for (let eI = II.extraParents; void 0 !== eI; eI = eI.next)
            if (eI.ref[cI] === LI[cI]) return eI.index
        }(this, II)
      }
      getAllParents() {
        return function(II) {
          const LI = [];
          II.parentRef && LI.push({
            ref: II.parentRef,
            index: II._parentIndex
          });
          let eI = II.extraParents;
          for (; eI;) LI.push({
            ref: eI.ref,
            index: eI.index
          }), eI = eI.next;
          return LI
        }(this)
      }
    }
    class ne {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(II) {
        this.ref = II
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
      untracked(II) {
        return II()
      }
      markDirty() {}
      forEachChild(II) {
        const LI = this.ref;
        if (LI[JI]) {
          if ("string" !== typeof LI[JI])
            for (const [eI, AI] of LI.entries()) AI && II(AI[cI], LI._collectionIndexes?.[eI] ?? eI);
          return
        }
        const eI = LI.constructor,
          AI = eI?.[Symbol.metadata];
        if (!AI) return;
        const XI = AI[WI] ?? [];
        for (let aI = 0; aI < XI.length; aI++) {
          const eI = XI[aI],
            KI = LI[AI[eI].name];
          KI && II(KI[cI], eI)
        }
      }
      forEachChildWithCtx(II, LI) {
        this.forEachChild(((eI, AI) => LI(II, eI, AI)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function De(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
      var eI;
      Object.defineProperty(II, cI, {
        value: (eI = LI, new ne(eI)),
        enumerable: !1,
        writable: !0
      })
    }

    function Oe(II, LI, eI, AI, aI, KI, fI) {
      void 0 !== fI ? fI(LI, AI, KI) : "string" === typeof eI ? LL[eI]?.(LI, AI, KI) : null != eI[Symbol.metadata] ? (LL.number(LI, AI[SI], KI), (aI & XI.ADD) === XI.ADD && II.tryEncodeTypeId(LI, eI, AI.constructor, KI)) : LL.number(LI, AI[SI], KI)
    }
    const Me = function(II, LI, eI, AI, aI, KI, SI, fI) {
        if (LI[KI.offset++] = 255 & (AI | aI), aI === XI.DELETE) return;
        const GI = eI.encDescriptor,
          uI = eI.ref,
          yI = uI[dI][AI] ?? uI[GI.names[AI]];
        Oe(II, LI, GI.types[AI], yI, aI, KI, GI.encoders[AI])
      },
      Ne = function(II, LI, eI, AI, aI, KI) {
        if (LI[KI.offset++] = 255 & aI, LL.number(LI, AI, KI), aI === XI.DELETE) return;
        const SI = eI.ref;
        if ((aI & XI.ADD) === XI.ADD) {
          const II = SI.$indexes.get(AI);
          LL.string(LI, II, KI)
        }
        Oe(II, LI, SI[JI], SI[TI](AI), aI, KI)
      },
      Ze = function(II, LI, eI, AI, aI, KI) {
        if (LI[KI.offset++] = 255 & aI, LL.number(LI, AI, KI), aI === XI.DELETE) return;
        const SI = eI.ref;
        Oe(II, LI, SI[JI], SI[TI](AI), aI, KI)
      },
      je = function(II, LI, eI, AI, aI, KI) {
        const SI = eI.ref;
        (aI & XI.ADD) === XI.ADD && "function" === typeof SI.set ? Ne(II, LI, eI, AI, aI, KI) : Ze(II, LI, eI, AI, aI, KI)
      },
      Qe = function(II, LI, eI, AI, aI, KI, fI, GI) {
        const uI = eI.refTarget,
          yI = uI[JI],
          HI = "string" !== typeof yI;
        let vI;
        if (GI && eI.isFiltered && HI) {
          const II = uI.tmpItems[AI];
          if (!II) return;
          if (vI = II[SI], aI === XI.DELETE) aI = XI.DELETE_BY_REFID;
          else if ((aI & XI.ADD) === XI.ADD) aI = XI.ADD_BY_REFID;
          else if ((aI & XI.MOVE) === XI.MOVE) return
        } else if (aI === XI.DELETE && HI) {
          const II = uI.tmpItems[AI];
          if (!II) return;
          vI = II[SI], aI = XI.DELETE_BY_REFID
        } else vI = AI;
        if (LI[KI.offset++] = 255 & aI, LL.number(LI, vI, KI), aI === XI.DELETE || aI === XI.DELETE_BY_REFID) return;
        Oe(II, LI, yI, uI[TI](AI, fI), aI, KI)
      };

    function ie(II, LI, eI, AI, aI, KI, fI) {
      const GI = II.resyncVisited;
      let uI = GI.get(II.currentRefId);
      if (void 0 === uI && GI.set(II.currentRefId, uI = new Set), uI.add(AI), void 0 !== aI && eI === XI.ADD && aI !== KI) {
        const eI = aI[SI];
        void 0 !== eI && (II.root.removeRef(eI), fI?.push({
          ref: LI,
          refId: II.currentRefId,
          op: XI.DELETE,
          dynamicIndex: AI,
          value: void 0,
          previousValue: aI
        }))
      }
    }

    function Ve(II, LI, eI, AI) {
      const XI = LI[SI];
      if (void 0 === XI || eI.has(XI)) return;
      eI.add(XI);
      const aI = LI.constructor[Symbol.metadata],
        KI = aI?.[WI];
      if (void 0 === KI) return;
      const fI = aI[DI];
      for (let SI = 0; SI < KI.length; SI++) {
        const XI = KI[SI];
        if (void 0 !== fI && fI.includes(XI)) continue;
        const GI = aI[XI],
          uI = LI[GI.name];
        uI && (FA.is(GI.type) ? Ve(II, uI, eI, AI) : Ee(II, uI, eI, AI))
      }
    }

    function Ee(II, LI, eI, AI) {
      const aI = LI[BI] ?? LI,
        KI = aI[SI];
      if (void 0 === KI || eI.has(KI)) return;
      eI.add(KI);
      const fI = II.resyncVisited.get(KI);
      if (void 0 === fI) return;
      const GI = II.root;
      aI[vI](fI, ((II, eI) => {
        AI?.push({
          ref: LI,
          refId: KI,
          op: XI.DELETE,
          dynamicIndex: eI,
          value: void 0,
          previousValue: II
        });
        const aI = II?.[SI];
        void 0 !== aI && GI.removeRef(aI)
      }), (LI => {
        FA.isSchema(LI) && Ve(II, LI, eI, AI)
      }))
    }
    const xe = 1,
      Ye = 2,
      re = 3,
      Re = 4,
      qe = 5;

    function te(II, LI, eI, AI, aI, KI, fI, GI, uI) {
      const yI = II.root;
      let TI;
      if ((LI & XI.DELETE) === XI.DELETE) {
        const II = aI?.[SI];
        void 0 !== II && yI.removeRef(II), LI !== XI.DELETE_AND_ADD && eI[HI](AI), TI = void 0
      }
      if (LI === XI.DELETE);
      else if ("string" === typeof KI) TI = pL[KI](fI, GI);
      else if (ZL(KI)) TI = function(II, LI, eI) {
        return QL(II, (0, pL[II.wire])(LI, eI))
      }(KI.quantized, fI, GI);
      else if (FA.is(KI)) {
        const eI = pL.number(fI, GI);
        if (TI = yI.refs.get(eI), (LI & XI.ADD) === XI.ADD) {
          const AI = II.getInstanceType(fI, GI, KI);
          TI || (TI = II.createInstanceOfType(AI)), yI.addRef(eI, TI, TI !== aI || LI === XI.DELETE_AND_ADD && TI === aI)
        }
      } else {
        const eI = (vI = Object.keys(KI)[0], zL[vI]),
          AI = pL.number(fI, GI);
        null !== II.resyncVisited && function(II, LI) {
          const eI = II.resyncVisited;
          eI.has(LI) || eI.set(LI, new Set)
        }(II, AI);
        const HI = yI.refs.has(AI) ? aI || yI.refs.get(AI) : eI.constructor.initializeForDecoder();
        if (TI = HI.clone(!0), TI[JI] = Object.values(KI)[0], aI) {
          let II = aI[SI];
          if (void 0 !== II && AI !== II) {
            (LI & XI.DELETE) !== XI.DELETE && yI.removeRef(II);
            const eI = aI.entries();
            let AI;
            for (;
              (AI = eI.next()) && !AI.done;) {
              const [LI, eI] = AI.value;
              "object" === typeof eI && (II = eI[SI]), uI?.push({
                ref: aI,
                refId: II,
                op: XI.DELETE,
                field: LI,
                value: void 0,
                previousValue: eI
              })
            }
          }
        }
        yI.addRef(AI, TI, HI !== aI || LI === XI.DELETE_AND_ADD && HI === aI)
      }
      var vI;
      return TI
    }
    const ge = function(II, LI, eI, AI, XI) {
        const aI = LI[eI.offset++],
          KI = AI.constructor[Symbol.metadata],
          SI = aI >> 6 << 6,
          fI = aI % (SI || 255),
          GI = KI[fI];
        if (void 0 === GI) return console.warn("@colyseus/schema: field not defined at", {
          index: fI,
          ref: AI.constructor.name,
          metadata: KI
        }), -1;
        const uI = !0 === GI.deprecated,
          yI = uI ? void 0 : AI[TI](fI),
          HI = te(II, SI, AI, fI, yI, GI.type, LI, eI, XI);
        uI || (null !== HI && void 0 !== HI && (AI[GI.name] = HI), yI !== HI && XI?.push({
          ref: AI,
          refId: II.currentRefId,
          op: SI,
          field: GI.name,
          value: HI,
          previousValue: yI
        }))
      },
      Pe = function(II, LI, eI, AI, aI) {
        const KI = AI[BI] ?? AI,
          SI = LI[eI.offset++];
        if (SI === XI.CLEAR) return II.removeChildRefs(KI, aI), void KI.clear();
        const fI = pL.number(LI, eI),
          GI = KI[JI],
          uI = KI.constructor.COLLECTION_KIND;
        let yI;
        (SI & XI.ADD) === XI.ADD ? uI === xe ? (yI = pL.string(LI, eI), KI.setIndex(fI, yI)) : yI = fI : yI = KI.getIndex(fI);
        const HI = KI[TI](fI),
          vI = te(II, SI, AI, fI, HI, GI, LI, eI, aI);
        if (null !== II.resyncVisited && ie(II, AI, SI, yI, HI, vI, aI), null !== vI && void 0 !== vI) switch (uI) {
          case xe:
            KI.$items.set(yI, vI);
            break;
          case Ye:
            KI.$setAt(fI, vI, null !== II.resyncVisited && SI === XI.ADD ? XI.REPLACE : SI);
            break;
          case re:
          case Re:
          case qe:
            KI.$items.has(fI) || (KI.$items.set(fI, vI), "number" === typeof KI.$refId && fI >= KI.$refId && (KI.$refId = fI + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${KI.constructor?.name} \u2014 item at index ${fI} was not stored.`)
        }
        HI !== vI && aI?.push({
          ref: AI,
          refId: II.currentRefId,
          op: SI,
          dynamicIndex: yI,
          value: vI,
          previousValue: HI
        })
      },
      be = function(II, LI, eI, AI, aI) {
        const KI = AI[BI] ?? AI;
        let SI, fI = LI[eI.offset++];
        if (fI === XI.CLEAR) return II.removeChildRefs(KI, aI), void KI.clear();
        if (fI === XI.REVERSE) return void KI.items.reverse();
        if (fI === XI.DELETE_BY_REFID) {
          const fI = pL.number(LI, eI),
            GI = II.root.refs.get(fI);
          if (void 0 === GI) return;
          if (II.root.removeRef(fI), SI = KI.findIndex((II => II === GI)), -1 === SI) return;
          return KI[HI](SI), void aI?.push({
            ref: AI,
            refId: II.currentRefId,
            op: XI.DELETE,
            dynamicIndex: SI,
            value: void 0,
            previousValue: GI
          })
        }
        if (fI === XI.ADD_BY_REFID) {
          const AI = pL.number(LI, eI),
            XI = II.root.refs.get(AI);
          XI && (SI = KI.findIndex((II => II === XI))), -1 !== SI && void 0 !== SI || (SI = KI.length)
        } else SI = pL.number(LI, eI);
        const GI = KI[JI];
        let uI = SI;
        const yI = KI.items[SI],
          TI = te(II, fI, AI, SI, yI, GI, LI, eI, aI);
        null !== II.resyncVisited && ie(II, AI, fI, SI, yI, TI, aI), null !== TI && void 0 !== TI && TI !== yI && KI.$setAt(SI, TI, null !== II.resyncVisited && fI === XI.ADD ? XI.REPLACE : fI), yI !== TI && aI?.push({
          ref: AI,
          refId: II.currentRefId,
          op: fI,
          dynamicIndex: uI,
          value: TI,
          previousValue: yI
        })
      };
    class ke extends Error {}

    function oe(II, LI, eI, AI) {
      if (!(II instanceof LI)) throw new ke(`a '${LI.name}' was expected, but '${II&&II.constructor.name}' was provided in ${eI.constructor.name}#${AI}`)
    }
    const IA = (II, LI) => {
        const eI = II.toString(),
          AI = LI.toString();
        return eI < AI ? -1 : eI > AI ? 1 : 0
      },
      LA = {
        get: (II, LI) => "symbol" === typeof LI || isNaN(LI) ? Reflect.get(II, LI) : II.items[LI],
        set: (II, LI, eI) => {
          if ("symbol" !== typeof LI && !isNaN(LI)) {
            if (void 0 === eI || null === eI) II.$deleteAt(LI);
            else {
              let AI;
              if (eI[cI]) {
                oe(eI, II[JI], II, LI);
                const aI = II.items[LI];
                II.isMovingItems ? (AI = II.$wireIndex(Number(LI)), void 0 !== aI ? eI[cI].isNew ? II[cI].indexedOperation(AI, XI.MOVE_AND_ADD) : (II[cI].getChange(AI) & XI.DELETE) === XI.DELETE ? II[cI].indexedOperation(AI, XI.DELETE_AND_MOVE) : II[cI].indexedOperation(AI, XI.MOVE) : eI[cI].isNew && II[cI].indexedOperation(AI, XI.ADD), eI[cI].setParent(II, II[cI].root, AI)) : AI = II.$changeAt(Number(LI), eI), void 0 !== aI && aI[cI].root?.remove(aI[cI])
              } else AI = II.$changeAt(Number(LI), eI);
              II.items[LI] = eI, void 0 !== AI && (II.tmpItems[AI] = eI)
            }
            return !0
          }
          return Reflect.set(II, LI, eI)
        },
        deleteProperty: (II, LI) => ("number" === typeof LI ? II.$deleteAt(LI) : delete II[LI], !0),
        has: (II, LI) => "symbol" === typeof LI || isNaN(Number(LI)) ? Reflect.has(II, LI) : Reflect.has(II.items, LI)
      };
    class eA {
      [cI];
      [SI];
      [BI];
      [JI];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[GI] = Qe;
      static[uI] = be;
      static COLLECTION_KIND = Ye;
      static[yI](II, LI, eI) {
        if (!eI) return !0;
        const AI = II[BI] ?? II;
        return "string" === typeof AI[JI] || eI.isChangeTreeVisible(AI.tmpItems[LI]?.[cI])
      }
      static is(II) {
        return Array.isArray(II) || void 0 !== II.array
      }
      static from(II) {
        return new eA(...Array.from(II))
      }
      constructor() {
        this[JI] = void 0, this[BI] = this;
        const II = new Proxy(this, LA);
        return Object.defineProperty(this, cI, {
          value: new le(II, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), II
      }
      static initializeForDecoder() {
        const II = Object.create(eA.prototype);
        II.items = [], II.isMovingItems = !1, II._needsCompaction = !1, II[JI] = void 0, II[BI] = II;
        const LI = new Proxy(II, LA);
        return De(II, LI), LI
      }
      set length(II) {
        0 === II ? this.clear() : II < this.items.length ? this.splice(II, this.length - II) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[cI].pause()
      }
      resumeTracking() {
        this[cI].resume()
      }
      untracked(II) {
        return this[cI].untracked(II)
      }
      get isTrackingPaused() {
        return this[cI].paused
      }
      push() {
        const II = this[BI],
          LI = II.items,
          eI = II.tmpItems,
          AI = II[cI],
          aI = II[JI];
        let KI = eI.length;
        for (let SI = 0, fI = arguments.length; SI < fI; SI++, KI++) {
          const fI = SI < 0 || arguments.length <= SI ? void 0 : arguments[SI];
          if (void 0 === fI || null === fI) return;
          "object" === typeof fI && aI && oe(fI, aI, II, SI), AI.indexedOperation(KI, XI.ADD), LI.push(fI), eI.push(fI), fI[cI]?.setParent(this, AI.root, KI)
        }
        return KI
      }
      pop() {
        const II = this[BI],
          LI = II.tmpItems,
          eI = II.deletedIndexes;
        let AI = -1;
        for (let aI = LI.length - 1; aI >= 0; aI--)
          if (!0 !== eI[aI]) {
            AI = aI;
            break
          } if (AI < 0) return;
        const XI = II.$isUnsentAdd(AI);
        return II[cI].delete(AI), XI ? II.$cancelAdd(AI) : eI[AI] = !0, II.items.pop()
      }
      at(II) {
        return II < 0 && (II += this.length), this.items[II]
      }
      $wireIndex(II) {
        const LI = this.deletedIndexes;
        if (0 === LI.length) return II;
        const eI = this.tmpItems;
        let AI = 0;
        for (let XI = 0; XI < eI.length; XI++)
          if (!0 !== LI[XI]) {
            if (AI === II) return XI;
            AI++
          } return eI.length + (II - AI)
      }
      $isUnsentAdd(II) {
        const LI = this[cI];
        return 0 === (576 & LI.flags) && !LI.paused && "string" !== typeof this[JI] && LI.operationAt(II) === XI.ADD
      }
      $cancelAdd(II) {
        let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const eI = this[cI],
          AI = this.tmpItems[II];
        this.tmpItems.splice(II, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(II, 1), eI.removeAt(II, 1);
        const XI = AI?.[cI];
        void 0 !== XI && void 0 === XI.root && XI.removeParent(this), LI && this.$reindexChildren(II)
      }
      $reindexChildren(II, LI) {
        if (!this[cI].hasFilteredFields) return;
        if ("string" === typeof this[JI]) return;
        const eI = this.tmpItems,
          AI = eI.length;
        if (void 0 !== LI)
          for (; II < AI && eI[II] === LI[II];) II++;
        for (let XI = II; XI < AI; XI++) eI[XI]?.[cI]?.setParentIndex(this, XI)
      }
      $changeAt(II, LI) {
        if (void 0 === LI || null === LI) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[II] === LI) return;
        const eI = void 0 !== this.items[II] ? "object" === typeof LI ? XI.DELETE_AND_ADD : XI.REPLACE : XI.ADD,
          AI = this.$wireIndex(II),
          aI = this[cI];
        return aI.change(AI, eI), LI[cI]?.setParent(this, aI.root, AI), AI
      }
      $deleteAt(II, LI) {
        this[cI].delete(this.$wireIndex(II), LI)
      }
      $setAt(II, LI, eI) {
        eI === XI.ADD && void 0 !== this.items[II] ? this.items.splice(II, 0, LI) : eI === XI.DELETE_AND_MOVE ? (this.items.splice(II, 1), this.items[II] = LI) : (II > this.items.length && (this._needsCompaction = !0), this.items[II] = LI)
      }
      clear() {
        const II = this[BI];
        if (0 === II.items.length) return;
        const LI = II[cI];
        LI.forEachChild(((II, eI) => {
          LI.root?.remove(II)
        })), LI.discard(), LI.operation(XI.CLEAR), II.items.length = 0, II.tmpItems.length = 0
      } [pI]() {
        const II = this[BI] ?? this,
          LI = II[cI];
        if (LI.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const eI = II.items;
        for (let AI = 0; AI < eI.length; AI++) eI[AI]?.[pI]?.();
        II.items.length = 0, II.tmpItems.length = 0, II.deletedIndexes.length = 0, LI.recycle(), II[SI] = void 0
      }
      concat() {
        return new eA(...this.items.concat(...arguments))
      }
      join(II) {
        return this.items.join(II)
      }
      reverse() {
        const II = this[BI],
          LI = II[cI];
        if (LI.has() || II.deletedIndexes.length > 0) {
          const LI = II.items.slice().reverse();
          return this.clear(), this.push(...LI), this
        }
        return LI.operation(XI.REVERSE), II.items.reverse(), II.tmpItems.reverse(), II.$reindexChildren(0), this
      }
      shift() {
        const II = this[BI],
          LI = II.items;
        if (0 === LI.length) return;
        const eI = II[cI],
          AI = II.deletedIndexes;
        let aI = 0;
        for (; !0 === AI[aI];) aI++;
        const KI = II.$isUnsentAdd(aI);
        return eI.delete(aI, XI.DELETE), KI ? II.$cancelAdd(aI) : AI[aI] = !0, LI.shift()
      }
      slice(II, LI) {
        const eI = new eA;
        return eI.push(...this.items.slice(II, LI)), eI
      }
      sort() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IA;
        const LI = this[BI];
        LI.isMovingItems = !0;
        const eI = LI[cI];
        return LI.items.sort(II).forEach(((II, LI) => eI.change(LI, XI.REPLACE))), LI.tmpItems.sort(II), LI.$reindexChildren(0), LI.isMovingItems = !1, this
      }
      splice(II, LI) {
        const eI = this[BI],
          AI = eI[cI],
          aI = eI.items,
          KI = eI.tmpItems,
          SI = eI.deletedIndexes,
          fI = aI.length,
          GI = KI.length;
        for (var uI = arguments.length, yI = new Array(uI > 2 ? uI - 2 : 0), TI = 2; TI < uI; TI++) yI[TI - 2] = arguments[TI];
        const HI = yI.length,
          vI = [];
        for (let XI = 0; XI < GI; XI++) !0 !== SI[XI] && vI.push(XI);
        let JI;
        if (fI > II) {
          void 0 === LI && (LI = fI - II);
          for (let aI = II; aI < II + LI; aI++) {
            const II = vI[aI],
              LI = eI.$isUnsentAdd(II);
            AI.delete(II, XI.DELETE), LI ? (JI ??= []).push(II) : SI[II] = !0
          }
        } else LI = 0;
        if (HI > 0) {
          const aI = vI[II] ?? fI,
            GI = Math.min(HI, LI);
          for (let II = 0; II < GI; II++) {
            const LI = aI + II;
            let eI;
            const fI = void 0 !== JI ? JI.indexOf(LI) : -1; - 1 !== fI ? (JI.splice(fI, 1), eI = XI.ADD) : eI = SI[LI] ? XI.DELETE_AND_ADD : XI.ADD, AI.indexedOperation(LI, eI), KI[LI] = yI[II], SI[LI] = !1, yI[II][cI]?.setParent(this, AI.root, LI)
          }
          const uI = HI - GI;
          if (uI > 0) {
            const II = aI + GI;
            AI.insertAt(II, uI);
            for (let LI = 0; LI < uI; LI++) yI[GI + LI][cI]?.setParent(this, AI.root, II + LI);
            SI.length > 0 && SI.splice(II, 0, ...new Array(uI).fill(!1)), KI.splice(II, 0, ...yI.slice(GI)), eI.$reindexChildren(II + uI)
          }
        }
        if (void 0 !== JI && JI.length > 0) {
          for (let II = JI.length - 1; II >= 0; II--) eI.$cancelAdd(JI[II], !1);
          eI.$reindexChildren(JI[0])
        }
        return AI.root?.enqueueChangeTree(AI), aI.splice(II, LI, ...yI)
      }
      unshift() {
        const II = this[BI],
          LI = II[cI];
        LI.unshift(arguments.length);
        for (let AI = 0; AI < arguments.length; AI++)(AI < 0 || arguments.length <= AI ? void 0 : arguments[AI])?.[cI]?.setParent(this, LI.root, AI);
        const eI = II.deletedIndexes;
        return eI.length > 0 && eI.unshift(...new Array(arguments.length).fill(!1)), II.tmpItems.unshift(...arguments), II.$reindexChildren(arguments.length), II.items.unshift(...arguments)
      }
      indexOf(II, LI) {
        return this.items.indexOf(II, LI)
      }
      lastIndexOf(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(II, LI)
      }
      every(II, LI) {
        return this.items.every(II, LI)
      }
      some(II, LI) {
        return this.items.some(II, LI)
      }
      forEach(II, LI) {
        return this.items.forEach(II, LI)
      }
      map(II, LI) {
        return this.items.map(II, LI)
      }
      filter(II, LI) {
        return this.items.filter(II, LI)
      }
      reduce(II, LI) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(II, LI) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(II, LI) {
        return this.items.find(II, LI)
      }
      findIndex(II, LI) {
        return this.items.findIndex(II, LI)
      }
      fill(II, LI, eI) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(II, LI, eI) {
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
        return eA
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
      includes(II, LI) {
        return this.items.includes(II, LI)
      }
      flatMap(II, LI) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(II) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(II, LI) {
        const eI = this.items.slice();
        return II < 0 && (II += this.length), eI[II] = LI, new eA(...eI)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(II) {
        return this.items.slice().sort(II)
      }
      toSpliced(II, LI) {
        for (var eI = arguments.length, AI = new Array(eI > 2 ? eI - 2 : 0), XI = 2; XI < eI; XI++) AI[XI - 2] = arguments[XI];
        const aI = this.items.slice();
        return aI.splice.apply(aI, arguments), aI
      }
      shuffle() {
        return this.move((II => {
          let LI = this.items.length;
          for (; 0 != LI;) {
            let II = Math.floor(Math.random() * LI);
            LI--, [this[LI], this[II]] = [this[II], this[LI]]
          }
        }))
      }
      move(II) {
        return this.isMovingItems = !0, II(this), this.isMovingItems = !1, this
      } [TI](II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eI = this[BI] ?? this;
        return LI || eI.deletedIndexes[II] ? eI.items[II] : eI.tmpItems[II] || eI.items[II]
      } [HI](II) {
        const LI = this[BI] ?? this;
        LI.items[II] = void 0, LI._needsCompaction = !0
      } [hI]() {
        const II = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, II), this.deletedIndexes.length = 0)
      } [zI]() {
        const II = this[BI] ?? this;
        II._needsCompaction && (II._needsCompaction = !1, II.items = II.items.filter((II => void 0 !== II)))
      } [vI](II, LI, eI) {
        const AI = this[BI] ?? this,
          XI = AI.items;
        let aI = !1;
        for (let KI = 0; KI < XI.length; KI++) {
          const SI = XI[KI];
          II.has(KI) ? eI(SI) : (aI = !0, LI(SI, KI), AI[HI](KI))
        }
        aI && AI[zI]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((II => "function" === typeof II.toJSON ? II.toJSON() : II))
      }
      clone(II) {
        let LI;
        return II ? (LI = new eA, LI.push(...this.items)) : LI = new eA(...this.map((II => II[cI] ? II.clone() : II))), LI
      }
    }
    CL("array", {
      constructor: eA
    });
    class AA {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(II) {
        const LI = this.indexByKey[II];
        return void 0 === LI ? void 0 : LI
      }
      assign(II) {
        const LI = this.nextIndex++;
        return this.indexByKey[II] = LI, this.keyByIndex.set(LI, II), LI
      }
      snapshot(II, LI) {
        (this.snapshots ??= new Map).set(II, LI)
      }
      forgetSnapshot(II) {
        this.snapshots?.delete(II)
      }
      snapshotAt(II) {
        return this.snapshots?.get(II)
      }
      setIndex(II, LI) {
        this.keyByIndex.set(II, LI), this.indexByKey[LI] = II
      }
      keyOf(II) {
        return this.keyByIndex.get(II)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [II] of this.snapshots) {
            const LI = this.keyByIndex.get(II);
            void 0 !== LI && (delete this.indexByKey[LI], this.keyByIndex.delete(II))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class XA {
      [cI];
      [SI];
      childType;
      [JI];
      $items = new Map;
      journal = new AA;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(II) {
        (this._stream ??= UL()).maxPerTick = II
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(II) {
        (this._stream ??= UL()).priority = II
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[GI] = Ne;
      static[uI] = Pe;
      static COLLECTION_KIND = xe;
      static[yI](II, LI, eI) {
        if (!eI || "string" === typeof II[JI]) return !0;
        const AI = II[TI](LI) ?? II.journal.snapshotAt(LI);
        return eI.isChangeTreeVisible(AI[cI])
      }
      static is(II) {
        return void 0 !== II.map
      }
      constructor(II) {
        if (Object.defineProperty(this, cI, {
            value: new le(this),
            enumerable: !1,
            writable: !0
          }), this[JI] = void 0, II)
          if (II instanceof Map || II instanceof XA) II.forEach(((II, LI) => this.set(LI, II)));
          else
            for (const LI in II) this.set(LI, II[LI])
      }
      static initializeForDecoder() {
        const II = Object.create(XA.prototype);
        return II.$items = new Map, II.journal = new AA, II[JI] = void 0, De(II), II
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return XA
      }
      set(II, LI) {
        if (void 0 === LI || null === LI) throw new Error(`MapSchema#set('${II}', ${LI}): trying to set ${LI} value on '${II}'.`);
        "object" === typeof LI && this[JI] && oe(LI, this[JI], this, II), II = II.toString();
        const eI = this[cI],
          AI = void 0 !== LI[cI],
          aI = this.journal;
        let KI, SI = aI.indexOf(II);
        if (void 0 !== SI) {
          KI = XI.REPLACE;
          const eI = this.$items.get(II);
          if (eI === LI) return;
          AI && (KI = XI.DELETE_AND_ADD, void 0 !== eI && eI[cI].root?.remove(eI[cI])), void 0 !== aI.snapshotAt(SI) && aI.forgetSnapshot(SI)
        } else SI = aI.assign(II), KI = XI.ADD;
        return this.$items.set(II, LI), KI === XI.ADD && eI.isStreamCollection ? void 0 !== eI.root && WL(this, eI.root, SI) : eI.change(SI, KI), AI && LI[cI].setParent(this, eI.root, SI), this
      }
      get(II) {
        return this.$items.get(II)
      }
      getOrInsert(II, LI) {
        return this.$items.has(II) ? this.$items.get(II) : (this.set(II, LI), LI)
      }
      getOrInsertComputed(II, LI) {
        if (this.$items.has(II)) return this.$items.get(II);
        const eI = LI(II);
        return this.set(II, eI), eI
      }
      delete(II) {
        if (!this.$items.has(II)) return !1;
        const LI = this.journal.indexOf(II),
          eI = this.$items.get(II),
          AI = this[cI];
        if (AI.isStreamCollection) {
          const XI = AI.root;
          let aI = !1;
          return void 0 !== XI && (aI = FL(this, XI, this[SI], LI)), void 0 !== eI?.[cI] && XI?.remove(eI[cI]), this.$items.delete(II), aI || this.journal.snapshot(LI, eI), !0
        }
        return this.journal.snapshot(LI, eI), AI.delete(LI), this.$items.delete(II)
      }
      clear() {
        const II = this[cI];
        II.discard(), II.forEachChild(((LI, eI) => {
          II.root?.remove(LI)
        })), this.journal.reset(), this.$items.clear(), II.operation(XI.CLEAR)
      } [pI]() {
        const II = this[cI];
        if (II.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((II => II?.[pI]?.())), this.$items.clear(), this.journal.reset(), II.recycle(), this[SI] = void 0
      }
      has(II) {
        return this.$items.has(II)
      }
      forEach(II) {
        this.$items.forEach(II)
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
        this[cI].pause()
      }
      resumeTracking() {
        this[cI].resume()
      }
      untracked(II) {
        return this[cI].untracked(II)
      }
      get isTrackingPaused() {
        return this[cI].paused
      }
      setIndex(II, LI) {
        this.journal.setIndex(II, LI)
      }
      getIndex(II) {
        return this.journal.keyOf(II)
      } [TI](II) {
        const LI = this.journal.keyOf(II);
        return void 0 !== LI ? this.$items.get(LI) : void 0
      } [HI](II) {
        const LI = this.journal.keyOf(II);
        void 0 !== LI && (this.$items.delete(LI), this.journal.keyByIndex.delete(II))
      } [vI](II, LI, eI) {
        let AI = null;
        if (this.$items.forEach(((XI, aI) => {
            II.has(aI) ? eI(XI) : ((AI ??= new Set).add(aI), LI(XI, aI))
          })), null !== AI) {
          AI.forEach((II => {
            this.$items.delete(II), delete this.journal.indexByKey[II]
          }));
          const II = [];
          this.journal.keyByIndex.forEach(((LI, eI) => {
            AI.has(LI) && II.push(eI)
          }));
          for (let LI = 0; LI < II.length; LI++) this.journal.keyByIndex.delete(II[LI])
        }
      } [hI]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(II) {
        OL(this, II)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (II => {
          let [LI, eI] = II;
          return [LI, "function" === typeof eI.toJSON ? eI.toJSON() : eI]
        })))
      }
      clone(II) {
        let LI;
        return II ? LI = Object.assign(new XA, this) : (LI = new XA, this.forEach(((II, eI) => {
          II[cI] ? LI.set(eI, II.clone()) : LI.set(eI, II)
        }))), LI
      }
    }
    CL("map", {
      constructor: XA
    });
    class aA {
      [cI];
      [SI];
      [JI];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(II) {
        (this._stream ??= UL()).maxPerTick = II
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(II) {
        (this._stream ??= UL()).priority = II
      }
      static[GI] = Ze;
      static[uI] = Pe;
      static COLLECTION_KIND = Re;
      static[yI](II, LI, eI) {
        return !eI || "string" === typeof II[JI] || eI.isChangeTreeVisible((II[TI](LI) ?? II.deletedItems[LI])[cI])
      }
      static is(II) {
        return void 0 !== II.collection
      }
      constructor(II) {
        Object.defineProperty(this, cI, {
          value: new le(this),
          enumerable: !1,
          writable: !0
        }), this[JI] = void 0, II && II.forEach((II => this.add(II)))
      }
      static initializeForDecoder() {
        const II = Object.create(aA.prototype);
        return II.$items = new Map, II.deletedItems = {}, II.$refId = 0, II[JI] = void 0, De(II), II
      }
      add(II) {
        const LI = this.$refId++,
          eI = this[cI];
        return this.$items.set(LI, II), eI.isStreamCollection ? void 0 !== eI.root && WL(this, eI.root, LI) : eI.change(LI), void 0 !== II[cI] && II[cI].setParent(this, eI.root, LI), LI
      }
      at(II) {
        const LI = Array.from(this.$items.keys())[II];
        return this.$items.get(LI)
      }
      entries() {
        return this.$items.entries()
      }
      delete(II) {
        const LI = this.$items.entries();
        let eI, AI;
        for (;
          (AI = LI.next()) && !AI.done;)
          if (II === AI.value[1]) {
            eI = AI.value[0];
            break
          } if (void 0 === eI) return !1;
        const XI = this[cI];
        if (XI.isStreamCollection) {
          const II = XI.root,
            LI = this.$items.get(eI);
          return void 0 !== II && FL(this, II, this[SI], eI), void 0 !== LI?.[cI] && II?.remove(LI[cI]), this.deletedItems[eI] = LI, this.$items.delete(eI)
        }
        return this.deletedItems[eI] = XI.delete(eI), this.$items.delete(eI)
      }
      clear() {
        const II = this[cI];
        II.discard(), II.forEachChild(((LI, eI) => {
          II.root?.remove(LI)
        })), this.$items.clear(), II.operation(XI.CLEAR)
      } [pI]() {
        const II = this[cI];
        if (II.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((II => II?.[pI]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, II.recycle(), this[SI] = void 0
      }
      has(II) {
        return Array.from(this.$items.values()).some((LI => LI === II))
      }
      forEach(II) {
        this.$items.forEach(((LI, eI, AI) => II(LI, eI, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[cI].pause()
      }
      resumeTracking() {
        this[cI].resume()
      }
      untracked(II) {
        return this[cI].untracked(II)
      }
      get isTrackingPaused() {
        return this[cI].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(II, LI) {}
      getIndex(II) {
        return II
      } [TI](II) {
        return this.$items.get(II)
      } [HI](II) {
        this.$items.delete(II)
      } [vI](II, LI, eI) {
        let AI = null;
        if (this.$items.forEach(((XI, aI) => {
            II.has(aI) ? eI(XI) : ((AI ??= []).push(aI), LI(XI, aI))
          })), null !== AI)
          for (let XI = 0; XI < AI.length; XI++) this[HI](AI[XI])
      } [hI]() {
        for (const II in this.deletedItems) delete this.deletedItems[II]
      }
      _dropView(II) {
        OL(this, II)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const II = [];
        return this.forEach(((LI, eI) => {
          II.push("function" === typeof LI.toJSON ? LI.toJSON() : LI)
        })), II
      }
      clone(II) {
        let LI;
        return II ? LI = Object.assign(new aA, this) : (LI = new aA, this.forEach((II => {
          II[cI] ? LI.add(II.clone()) : LI.add(II)
        }))), LI
      }
    }
    CL("collection", {
      constructor: aA
    });
    class KA {
      [cI];
      [SI];
      [JI];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(II) {
        (this._stream ??= UL()).maxPerTick = II
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(II) {
        (this._stream ??= UL()).priority = II
      }
      static[GI] = Ze;
      static[uI] = Pe;
      static COLLECTION_KIND = re;
      static[yI](II, LI, eI) {
        return !eI || "string" === typeof II[JI] || eI.isVisible((II[TI](LI) ?? II.deletedItems[LI])[cI])
      }
      static is(II) {
        return void 0 !== II.set
      }
      constructor(II) {
        Object.defineProperty(this, cI, {
          value: new le(this),
          enumerable: !1,
          writable: !0
        }), this[JI] = void 0, II && II.forEach((II => this.add(II)))
      }
      static initializeForDecoder() {
        const II = Object.create(KA.prototype);
        return II.$items = new Map, II.deletedItems = {}, II.$refId = 0, II[JI] = void 0, De(II), II
      }
      add(II) {
        if (this.has(II)) return !1;
        const LI = this.$refId++,
          eI = this[cI];
        return this.$items.set(LI, II), eI.isStreamCollection ? void 0 !== eI.root && WL(this, eI.root, LI) : eI.change(LI, XI.ADD), void 0 !== II[cI] && II[cI].setParent(this, eI.root, LI), LI
      }
      entries() {
        return this.$items.entries()
      }
      delete(II) {
        const LI = this.$items.entries();
        let eI, AI;
        for (;
          (AI = LI.next()) && !AI.done;)
          if (II === AI.value[1]) {
            eI = AI.value[0];
            break
          } if (void 0 === eI) return !1;
        const XI = this[cI];
        if (XI.isStreamCollection) {
          const II = XI.root,
            LI = this.$items.get(eI);
          return void 0 !== II && FL(this, II, this[SI], eI), void 0 !== LI?.[cI] && II?.remove(LI[cI]), this.deletedItems[eI] = LI, this.$items.delete(eI)
        }
        return this.deletedItems[eI] = XI.delete(eI), this.$items.delete(eI)
      }
      clear() {
        const II = this[cI];
        II.discard(), this.$items.clear(), II.operation(XI.CLEAR)
      } [pI]() {
        const II = this[cI];
        if (II.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((II => II?.[pI]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, II.recycle(), this[SI] = void 0
      }
      has(II) {
        const LI = this.$items.values();
        let eI, AI = !1;
        for (;
          (eI = LI.next()) && !eI.done;)
          if (II === eI.value) {
            AI = !0;
            break
          } return AI
      }
      forEach(II) {
        this.$items.forEach(((LI, eI, AI) => II(LI, eI, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[cI].pause()
      }
      resumeTracking() {
        this[cI].resume()
      }
      untracked(II) {
        return this[cI].untracked(II)
      }
      get isTrackingPaused() {
        return this[cI].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(II, LI) {}
      getIndex(II) {
        return II
      } [TI](II) {
        return this.$items.get(II)
      } [HI](II) {
        this.$items.delete(II)
      } [vI](II, LI, eI) {
        let AI = null;
        if (this.$items.forEach(((XI, aI) => {
            II.has(aI) ? eI(XI) : ((AI ??= []).push(aI), LI(XI, aI))
          })), null !== AI)
          for (let XI = 0; XI < AI.length; XI++) this[HI](AI[XI])
      } [hI]() {
        for (const II in this.deletedItems) delete this.deletedItems[II]
      }
      _dropView(II) {
        OL(this, II)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const II = [];
        return this.forEach(((LI, eI) => {
          II.push("function" === typeof LI.toJSON ? LI.toJSON() : LI)
        })), II
      }
      clone(II) {
        let LI;
        return II ? LI = Object.assign(new KA, this) : (LI = new KA, this.forEach((II => {
          II[cI] ? LI.add(II.clone()) : LI.add(II)
        }))), LI
      }
    }
    CL("set", {
      constructor: KA
    });
    class SA {
      [cI];
      [SI];
      [JI];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(II) {
        (this._stream ??= UL()).maxPerTick = II
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(II) {
        (this._stream ??= UL()).priority = II
      }
      static $isStream = !0;
      static[GI] = Ze;
      static[uI] = Pe;
      static COLLECTION_KIND = qe;
      static[yI](II, LI, eI) {
        if (!eI) return !0;
        const AI = II[TI](LI);
        return void 0 !== AI && eI.isVisible(AI[cI])
      }
      static is(II) {
        return II && void 0 !== II.stream
      }
      constructor() {
        Object.defineProperty(this, cI, {
          value: new le(this),
          enumerable: !1,
          writable: !0
        }), this[JI] = void 0
      }
      static initializeForDecoder() {
        const II = Object.create(SA.prototype);
        return II.$items = new Map, II.$nextPosition = 0, II._itemIndex = new Map, II[JI] = void 0, De(II), II
      }
      add(II) {
        if (this._itemIndex.has(II)) return -1;
        const LI = this.$nextPosition++;
        this.$items.set(LI, II), this._itemIndex.set(II, LI);
        const eI = this[cI].root;
        return void 0 !== II[cI] && II[cI].setParent(this, eI, LI), void 0 !== eI && WL(this, eI, LI), LI
      }
      remove(II) {
        const LI = this._itemIndex.get(II);
        if (void 0 === LI) return !1;
        this._itemIndex.delete(II), this.$items.delete(LI);
        const eI = this[cI].root;
        return void 0 !== eI && (FL(this, eI, this[SI], LI), void 0 !== II[cI] && eI.remove(II[cI])), !0
      }
      has(II) {
        return this._itemIndex.has(II)
      }
      clear() {
        const II = this[cI].root;
        if (void 0 !== II) {
          ! function(II, LI, eI) {
            const AI = II._stream;
            if (void 0 !== AI) {
              AI.broadcastPending.clear();
              for (const II of AI.sentBroadcast) AI.broadcastDeletes.add(II);
              AI.sentBroadcast.clear(), LI.forEachActiveView((II => {
                AI.pendingByView.get(II.id)?.clear();
                const LI = AI.sentByView.get(II.id);
                if (void 0 !== LI && LI.size > 0) {
                  let AI = II.changes.get(eI);
                  void 0 === AI && (AI = new Map, II.changes.set(eI, AI));
                  for (const II of LI) AI.set(II, XI.DELETE);
                  LI.clear()
                }
              }))
            }
          }(this, II, this[SI]);
          for (const LI of this.$items.values()) void 0 !== LI[cI] && II.remove(LI[cI])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(II) {
        for (const [LI, eI] of this.$items) II(eI, LI, this)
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
      setIndex(II, LI) {}
      getIndex(II) {
        return II
      } [TI](II) {
        return this.$items.get(II)
      } [HI](II) {
        const LI = this.$items.get(II);
        void 0 !== LI && (this._itemIndex.delete(LI), this.$items.delete(II))
      } [vI]() {} [hI]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const II = [];
        return this.forEach((LI => {
          II.push("function" === typeof LI?.toJSON ? LI.toJSON() : LI)
        })), II
      }
      clone(II) {
        if (II) {
          return Object.assign(new SA, this)
        }
        const LI = new SA;
        return LI.maxPerTick = this.maxPerTick, this.forEach((II => {
          LI.add("function" === typeof II?.clone ? II.clone() : II)
        })), LI
      }
      _dropView(II) {
        OL(this, II)
      }
      _unregister() {}
    }
    CL("stream", {
      constructor: SA
    });
    class fA {
      [CI] = !0;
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
      constructor(II) {
        this._type = II
      }
      default (II) {
        return this._default = II, this._hasDefault = !0, this
      }
      view(II) {
        return this._view = II ?? -1, this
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
        const II = this._type;
        if (II && "object" === typeof II && void 0 !== II.array) throw new Error(mL);
        return this._stream = !0, this
      }
      priority(II) {
        return this._streamPriority = II, this
      }
      deprecated() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = II, this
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

    function GA(II) {
      return null != II && !0 === II[CI]
    }

    function uA(II) {
      return () => new fA(II)
    }

    function yA(II) {
      if (GA(II)) {
        const LI = II._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof LI?`use the type name instead: t.array("${LI}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return II
    }

    function TA(II) {
      return new fA({
        quantized: NL(II)
      })
    }
    const HA = Object.freeze({
        string: uA("string"),
        number: uA("number"),
        boolean: uA("boolean"),
        int8: uA("int8"),
        uint8: uA("uint8"),
        int16: uA("int16"),
        uint16: uA("uint16"),
        int32: uA("int32"),
        uint32: uA("uint32"),
        int64: uA("int64"),
        uint64: uA("uint64"),
        float32: uA("float32"),
        float64: uA("float64"),
        bigint64: uA("bigint64"),
        biguint64: uA("biguint64"),
        ref: II => new fA(II),
        array: II => new fA({
          array: yA(II)
        }),
        map: II => new fA({
          map: yA(II)
        }),
        set: II => new fA({
          set: yA(II)
        }),
        collection: II => new fA({
          collection: yA(II)
        }),
        stream: II => {
          const LI = new fA({
            stream: yA(II)
          });
          return LI._stream = !0, LI
        },
        quantized: TA,
        angle: II => TA({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: II?.bits ?? 16
        })
      }),
      vA = -1;

    function cA(II) {
      return VL.register(II), II
    }

    function JA() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vA;
      return function(LI, eI) {
        const AI = tL.initialize(LI.constructor);
        tL.setTag(AI, eI, II)
      }
    }

    function BA(II, LI) {
      const eI = tL.initialize(II.constructor);
      tL.setUnreliable(eI, LI)
    }

    function hA(II, LI) {
      const eI = tL.initialize(II.constructor);
      tL.setPatchOnly(eI, LI)
    }

    function pA(II, LI) {
      const eI = tL.initialize(II.constructor);
      tL.setFullStateOnly(eI, LI)
    }

    function zA(II, LI) {
      return function(eI, AI) {
        const XI = eI.constructor;
        if (!II) throw new Error(`${XI.name}: @type() reference provided for "${AI}" is undefined. Make sure you don't have any circular dependencies.`);
        II = xL(II, `${XI.name}.${AI}`), VL.register(XI);
        const aI = Object.getPrototypeOf(XI)[Symbol.metadata],
          KI = tL.initialize(XI);
        let SI = KI[AI];
        if (void 0 !== KI[SI]) {
          if (KI[SI].deprecated) return;
          if (void 0 !== KI[SI].type) {
            const II = new Error(`@colyseus/schema: Duplicate '${AI}' definition on '${XI.name}'.\nCheck @type() annotation`);
            throw new Error(`${II.message} ${II.stack.split("\n")[4].trim()}`)
          }
        } else SI = KI[sI] ?? (aI && aI[sI]) ?? -1, SI++;
        if (LI && LI.manual) tL.addField(KI, SI, AI, II, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: LI,
            childType: eI
          } = EL(II);
          tL.addField(KI, SI, AI, II, CA(AI, SI, eI, LI))
        }
        KI[wI][AI] && Object.defineProperty(eI, AI, KI[wI][AI]), ("string" === typeof II || ZL(II)) && (KI[UI] || Object.defineProperty(KI, UI, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), KI[UI][SI] = "string" === typeof II ? LL[II] : iL(II.quantized))
      }
    }
    const dA = {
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

    function CA(II, LI, eI, AI) {
      let aI;
      return aI = AI ? function(II, LI, eI, AI) {
        const aI = AI.constructor === eA,
          KI = AI.constructor === XA;
        return function(II) {
          const AI = this[dI],
            SI = AI[LI];
          if (II !== SI) {
            if (void 0 !== II && null !== II) {
              if (!aI || II instanceof eA)
                if (!KI || II instanceof XA) II[JI] = eI;
                else {
                  const LI = new XA;
                  if (LI[JI] = eI, II instanceof Map) II.forEach(((II, eI) => LI.set(eI, II)));
                  else
                    for (const eI in II) LI.set(eI, II[eI]);
                  II = LI
                }
              else {
                const LI = new eA;
                LI[JI] = eI, LI.push(...II), II = LI
              }
              const AI = this[cI],
                GI = this.constructor;
              void 0 !== SI && null !== SI && SI[cI] ? (AI.root?.remove(SI[cI]), GI[fI](AI, LI, XI.DELETE_AND_ADD)) : GI[fI](AI, LI, XI.ADD), II[cI]?.setParent(this, AI.root, LI)
            } else void 0 !== SI && null !== SI && this[cI].delete(LI);
            AI[LI] = II
          }
        }
      }(0, LI, eI, AI) : "string" === typeof eI ? function(II, LI, eI) {
        const AI = dA[eI],
          aI = "string" === eI,
          KI = "boolean" === eI;
        return function(eI) {
          const SI = this[dI],
            GI = SI[LI];
          if (eI !== GI) {
            if (void 0 !== eI && null !== eI) {
              if (!KI && void 0 !== AI && typeof eI !== AI && (!aI || null !== eI)) {
                const LI = eI && eI.constructor ? ` (${eI.constructor.name})` : "";
                throw new ke(`a '${AI}' was expected, but '${JSON.stringify(eI)}'${LI} was provided in ${this.constructor.name}#${II}`)
              }
              this.constructor[fI](this[cI], LI, XI.ADD)
            } else void 0 !== GI && null !== GI && this[cI].delete(LI);
            SI[LI] = eI
          }
        }
      }(II, LI, eI) : ZL(eI) ? function(II, LI, eI) {
        return function(AI) {
          const aI = this[dI],
            KI = aI[LI];
          if (void 0 !== AI && null !== AI) {
            if ("number" !== typeof AI) throw new ke(`a 'number' was expected, but '${JSON.stringify(AI)}' was provided in ${this.constructor.name}#${II}`);
            if ((AI = QL(eI, jL(eI, AI))) === KI) return;
            this.constructor[fI](this[cI], LI, XI.ADD)
          } else {
            if (AI === KI) return;
            void 0 !== KI && null !== KI && this[cI].delete(LI)
          }
          aI[LI] = AI
        }
      }(II, LI, eI.quantized) : function(II, LI, eI) {
        return function(AI) {
          const aI = this[dI],
            KI = aI[LI];
          if (AI !== KI) {
            if (void 0 !== AI && null !== AI) {
              oe(AI, eI, this, II);
              const aI = this[cI],
                SI = this.constructor;
              void 0 !== KI && null !== KI && KI[cI] ? (aI.root?.remove(KI[cI]), SI[fI](aI, LI, XI.DELETE_AND_ADD)) : SI[fI](aI, LI, XI.ADD), AI[cI]?.setParent(this, aI.root, LI)
            } else void 0 !== KI && null !== KI && this[cI].delete(LI);
            aI[LI] = AI
          }
        }
      }(II, LI, eI), {
        get: function() {
          return this[dI][LI]
        },
        set: aI,
        enumerable: !0,
        configurable: !0
      }
    }

    function wA() {
      let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(LI, eI) {
        const AI = tL.initialize(LI.constructor);
        tL.setDeprecated(AI, eI), II && (AI[wI] ??= {}, AI[wI][eI] = {
          get: function() {
            throw new Error(`${eI} is deprecated.`)
          },
          set: function(II) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(LI, eI, AI[wI][eI]))
      }
    }
    let mA = !1;

    function UA(II, LI, eI) {
      mA || (mA = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let AI in LI) zA(LI[AI], eI)(II.prototype, AI);
      return II
    }

    function sA(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FA;
      if (null == II || "object" !== typeof II) throw new Error(`schema(): first argument must be a fields object (got ${typeof II}).`);
      const AI = {},
        XI = {},
        aI = {},
        KI = {},
        SI = (II, LI) => {
          if (LI.hasDefault)((II, LI) => {
            "function" === typeof LI ? KI[II] = LI : LI && "function" === typeof LI.clone ? KI[II] = () => LI.clone() : aI[II] = LI
          })(II, LI.default);
          else if (!LI.optional) {
            const eI = function(II) {
              if (II && "object" === typeof II) {
                if (void 0 !== II.array) return () => new eA;
                if (void 0 !== II.map) return () => new XA;
                if (void 0 !== II.set) return () => new KA;
                if (void 0 !== II.collection) return () => new aA;
                if (void 0 !== II.stream) return () => new SA
              } else if ("function" === typeof II && FA.is(II) && (!II.prototype.initialize || 0 === II.prototype.initialize.length)) return () => new II
            }(LI.type);
            eI && (KI[II] = eI)
          }
        },
        fI = {},
        GI = [],
        uI = [],
        yI = {},
        TI = [],
        HI = [],
        vI = {},
        cI = [];
      for (const dI in II) {
        const eI = II[dI],
          aI = `schema(${LI?`'${LI}'`:""}): field '${dI}'`;
        if (GA(eI)) {
          const II = eI.toDefinition();
          if (II.noSync) {
            if (void 0 !== II.view || II.unreliable || II.patchOnly || II.fullStateOnly || II.stream) throw new Error(`${aI} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            SI(dI, II);
            continue
          }
          if (II.patchOnly && II.fullStateOnly) throw new Error(`${aI} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const LI = xL(II.type, aI);
          if ("function" === typeof LI && !FA.is(LI)) throw new Error(`${aI} is a synced ref to non-Schema class '${LI.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          AI[dI] = LI, void 0 !== II.view && (fI[dI] = II.view), II.unreliable && GI.push(dI), II.patchOnly && uI.push(dI), II.deprecated && (yI[dI] = II.deprecatedThrows), II.fullStateOnly && TI.push(dI), II.stream && HI.push(dI), void 0 !== II.streamPriority && (vI[dI] = II.streamPriority), II.optional && cI.push(dI), SI(dI, II)
        } else {
          if ("function" !== typeof eI) throw new Error(`${aI} must be a t.* builder, Schema subclass, or method (got ${typeof eI}).`);
          FA.is(eI) ? (AI[dI] = eI, eI.prototype.initialize && 0 !== eI.prototype.initialize.length || (KI[dI] = () => new eI)) : XI[dI] = eI
        }
      }
      const JI = II => {
          for (const LI in aI) II[LI] = aI[LI];
          for (const LI in KI) II[LI] = KI[LI]()
        },
        BI = () => {
          const II = {};
          return JI(II), II
        },
        hI = "function" === typeof XI.initialize,
        pI = XI.initialize ?? eI._initialize,
        zI = class extends eI {
          constructor() {
            for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
            const XI = LI[0];
            void 0 === XI ? (super(), JI(this)) : super(Object.assign(BI(), hI ? (II => {
              const LI = Object.keys(AI),
                eI = {};
              for (const AI in II) LI.includes(AI) || (eI[AI] = II[AI]);
              return eI
            })(XI) : XI)), pI && new.target === zI && pI.apply(this, LI)
          }
        };
      LI && Object.defineProperty(zI, "name", {
        value: LI
      }), tL.setFields(zI, AI), zI._getDefaultValues = BI, zI._initialize = pI, Object.assign(zI.prototype, XI);
      for (const dI in fI) JA(fI[dI])(zI.prototype, dI);
      for (const dI of GI) BA(zI.prototype, dI);
      for (const dI of uI) hA(zI.prototype, dI);
      for (const dI in yI) wA(yI[dI])(zI.prototype, dI);
      if (TI.length > 0 || HI.length > 0) {
        const II = zI[Symbol.metadata];
        for (const LI of TI) tL.setFullStateOnly(II, LI);
        for (const LI of HI) tL.setStream(II, LI);
        for (const LI in vI) tL.setStreamPriority(II, LI, vI[LI])
      }
      if (cI.length > 0) {
        const II = zI[Symbol.metadata];
        for (const LI of cI) II[II[LI]].optional = !0
      }
      return zI.extend = (II, LI) => sA(II, LI, zI), zI
    }

    function WA(II) {
      const LI = II[cI].root,
        eI = {
          ops: {},
          refs: []
        };
      let AI = LI.changes.next;
      for (; AI;) {
        const II = AI.changeTree;
        void 0 !== II ? (eI.refs.push(`refId#${II.ref[SI]}`), II.forEach(((II, LI) => {
          if (II < 0 || !LI) return;
          const AI = XI[LI];
          eI.ops[AI] || (eI.ops[AI] = 0), eI.ops[AI]++
        })), AI = AI.next) : AI = AI.next
      }
      return eI
    }
    class FA {
      static[GI] = Me;
      static[uI] = ge;
      [SI];
      [dI];
      static initialize(II) {
        Object.defineProperty(II, cI, {
          value: new le(II),
          enumerable: !1,
          writable: !0
        }), II[dI] = []
      }
      static initializeForDecoder() {
        const II = Object.create(this.prototype);
        return De(II), II[dI] = [], II
      }
      static reset(II) {
        const LI = II?.[cI];
        if (void 0 === LI || "function" !== typeof LI.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== LI.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${II.constructor.name}) with multiple parents.`);
        II[pI]()
      } [pI]() {
        const II = this.constructor[Symbol.metadata],
          LI = II?.[WI] ?? [],
          eI = this[dI];
        for (let AI = 0; AI < LI.length; AI++) {
          const II = eI[LI[AI]];
          II?.[pI]?.()
        }
        this[cI].recycle(), this[SI] = void 0
      }
      static is(II) {
        const LI = II[Symbol.metadata];
        return "object" === typeof LI && null !== LI
      }
      static isSchema(II) {
        return "function" === typeof II?.assign
      }
      static[fI](II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XI.ADD;
        II.change(LI, eI)
      }
      static[yI](II, LI, eI) {
        const AI = II.constructor[Symbol.metadata],
          XI = AI[LI]?.tag;
        return void 0 === eI ? void 0 === XI : void 0 === XI || (XI === vA ? eI.isChangeTreeVisible(II[cI]) : eI.hasTagOnTree(II[cI], XI))
      }
      constructor(II) {
        FA.initialize(this), II && FA.assignProps(this, II)
      }
      assign(II) {
        return FA.assignProps(this, II), this
      }
      static assignProps(II, LI) {
        const eI = II.constructor[Symbol.metadata];
        if (eI && void 0 !== eI[sI])
          for (let XI = 0; XI <= eI[sI]; XI++) {
            const AI = eI[XI];
            if (!AI) continue;
            const aI = LI[AI.name];
            void 0 !== aI && (II[AI.name] = aI)
          }
        const AI = Object.keys(LI);
        for (let XI = 0; XI < AI.length; XI++) {
          const aI = AI[XI];
          eI && void 0 !== eI[aI] || (II[aI] = LI[aI])
        }
      }
      restore(II) {
        const LI = this.constructor[Symbol.metadata];
        for (const eI in LI) {
          const AI = LI[eI],
            XI = AI.name,
            aI = AI.type,
            KI = II[XI];
          if (void 0 !== KI && null !== KI)
            if ("string" === typeof aI) this[XI] = KI;
            else if (FA.is(aI)) {
            const II = new aI;
            II.restore(KI), this[XI] = II
          } else if ("object" === typeof aI) {
            const II = Object.keys(aI)[0],
              LI = aI[II];
            if ("map" === II) {
              const II = this[XI];
              for (const eI in KI)
                if (FA.is(LI)) {
                  const AI = new LI;
                  AI.restore(KI[eI]), II.set(eI, AI)
                } else II.set(eI, KI[eI])
            } else if ("array" === II) {
              const II = this[XI];
              for (let eI = 0; eI < KI.length; eI++)
                if (FA.is(LI)) {
                  const AI = new LI;
                  AI.restore(KI[eI]), II.push(AI)
                } else II.push(KI[eI])
            }
          }
        }
        return this
      }
      setDirty(II, LI) {
        const eI = this.constructor[Symbol.metadata];
        this[cI].change(eI[eI[II]].index, LI)
      }
      pauseTracking() {
        this[cI].pause()
      }
      resumeTracking() {
        this[cI].resume()
      }
      untracked(II) {
        return this[cI].untracked(II)
      }
      get isTrackingPaused() {
        return this[cI].paused
      }
      clone() {
        const II = Object.create(this.constructor.prototype);
        FA.initialize(II);
        const LI = this.constructor[Symbol.metadata];
        for (const eI in LI) {
          const AI = LI[eI].name;
          "object" === typeof this[AI] && "function" === typeof this[AI]?.clone ? II[AI] = this[AI].clone() : II[AI] = this[AI]
        }
        return II
      }
      toJSON() {
        const II = {},
          LI = this.constructor[Symbol.metadata];
        for (const eI in LI) {
          const AI = LI[eI],
            XI = AI.name;
          AI.deprecated || null === this[XI] || "undefined" === typeof this[XI] || (II[XI] = "function" === typeof this[XI].toJSON ? this[XI].toJSON() : this[XI])
        }
        return II
      }
      discardAllChanges() {
        this[cI].discardAll()
      } [TI](II) {
        return this[this.constructor[Symbol.metadata][II].name]
      } [HI](II) {
        this[this.constructor[Symbol.metadata][II].name] = void 0
      }
      static debugRefIds(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          AI = arguments.length > 3 ? arguments[3] : void 0,
          XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const aI = LI ? ` - ${JSON.stringify(II.toJSON())}` : "",
          KI = II[cI],
          fI = II[SI],
          GI = AI ? AI.root.refCount[fI] : KI.refCount,
          uI = GI > 1 ? ` [\xd7${GI}]` : "";
        let yI = `${function(II){return new Array(II).fill(0).map(((LI,eI)=>eI===II-1?"\u2514\u2500 ":"   ")).join("")}(eI)}${XI}${II.constructor.name} (refId: ${fI})${uI}${aI}\n`;
        return KI.forEachChild(((XI, aI) => {
          let KI = aI;
          "number" === typeof aI && II.$indexes && (KI = II.$indexes.get(aI) ?? aI);
          const SI = void 0 !== II.forEach && void 0 !== KI ? `["${KI}"]: ` : "";
          yI += this.debugRefIds(XI.ref, LI, eI + 1, AI, SI)
        })), yI
      }
      static debugRefIdEncodingOrder(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const eI = [],
          AI = II[cI];
        if ("changes" === LI) {
          let II = AI.root.changes?.next;
          for (; II;) II.changeTree && eI.push(II.changeTree.ref[SI]), II = II.next;
          return eI
        }
        const XI = "allFilteredChanges" === LI,
          aI = new Set,
          KI = II => {
            aI.has(II) || (aI.add(II), II.isFiltered === XI && eI.push(II.ref[SI]), II.forEachChild(((II, LI) => KI(II))))
          };
        return KI(AI), eI
      }
      static debugRefIdsFromDecoder(II) {
        return this.debugRefIds(II.state, !1, 0, II)
      }
      static debugChanges(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eI = II[cI],
          AI = LI ? "allChanges" : "changes";
        let aI = `${II.constructor.name} (${II[SI]}) -> .${AI}:\n`;
        return LI ? eI.forEachLive((II => {
          aI += `- [${II}]: ADD (${JSON.stringify(eI.getValue(Number(II),!0))})\n`
        })) : eI.forEach(((II, LI) => {
          II < 0 || !LI || (aI += `- [${II}]: ${XI[LI]} (${JSON.stringify(eI.getValue(Number(II),!1))})\n`)
        })), aI
      }
    }
    aI(FA);
    const lA = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class nA {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const II = {};
        for (const LI in this.changeTrees) II[LI] = this.changeTrees[LI].refCount;
        return II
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
      enqueueFilterRefresh(II) {
        this.types.hasFilters && (II.flags & We || (II.flags |= We, this.pendingFilterRefresh.push(II)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(II) {
        this._freeViewIds.push(II)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(II) {
        this.activeViews.set(II.id, new WeakRef(II))
      }
      unregisterView(II) {
        this.activeViews.delete(II.id);
        const LI = II.id;
        for (const eI of this.streamTrees) eI._dropView(LI)
      }
      forEachActiveView(II) {
        for (const [LI, eI] of this.activeViews) {
          const AI = eI.deref();
          if (void 0 !== AI) II(AI);
          else {
            this.activeViews.delete(LI);
            for (const II of this.streamTrees) II._dropView(LI)
          }
        }
      }
      registerStream(II) {
        this.streamTrees.add(II)
      }
      unregisterStream(II) {
        this.streamTrees.delete(II)
      }
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = II, this.nextUniqueId = LI
      }
      add(II) {
        const LI = II.ref;
        void 0 === LI[SI] && (lA.value = this.nextUniqueId++, Object.defineProperty(LI, SI, lA));
        const eI = LI[SI],
          AI = void 0 === this.changeTrees[eI];
        AI && (this.changeTrees[eI] = II), II.needsRestage && (II.needsRestage = !1, II.forEachLiveWithCtx(II, ee));
        const XI = AI ? 0 : II.refCount;
        return II.refCount = XI + 1, XI > 0 && this.enqueueFilterRefresh(II), AI
      }
      remove(II) {
        const LI = II.refCount - 1;
        if (LI <= 0) {
          if (II.root = void 0, delete this.changeTrees[II.ref[SI]], II.isStreamCollection) {
            const LI = II.ref;
            LI._unregister?.(), this.unregisterStream(LI)
          }
          this.removeFromQueue(II), this.removeFromUnreliableQueue(II), II.refCount = 0, II.needsRestage = !0, II.forEachChild(((LI, eI) => {
            LI.removeParent(II.ref) && (void 0 === LI.parentRef || LI.refCount > 0 ? this.remove(LI) : this.moveNextToParent(LI))
          }))
        } else II.refCount = LI, this.enqueueFilterRefresh(II), this.recursivelyMoveNextToParent(II);
        return LI
      }
      recursivelyMoveNextToParent(II) {
        this.moveNextToParent(II), II.forEachChild(((II, LI) => this.recursivelyMoveNextToParent(II)))
      }
      moveNextToParent(II) {
        II.changesNode && this._moveNextToParentInList(this.changes, II, II.changesNode, "changesNode"), II.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, II, II.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(II, LI, eI, AI) {
        const XI = LI.parent;
        if (!XI || !XI[cI]) return;
        const aI = XI[cI][AI];
        aI && aI !== eI && (eI.position > aI.position || (eI.prev ? eI.prev.next = eI.next : II.next = eI.next, eI.next ? eI.next.prev = eI.prev : II.tail = eI.prev, eI.prev = II.tail, eI.next = void 0, II.tail.next = eI, II.tail = eI, eI.position = II.nextPosition++))
      }
      enqueueChangeTree(II) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II.changesNode) || (II.changesNode = this._appendToList(this.changes, II))
      }
      enqueueUnreliable(II) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II.unreliableChangesNode) || (II.unreliableChangesNode = this._appendToList(this.unreliableChanges, II))
      }
      _appendToList(II, LI) {
        const eI = this._nodePool;
        let AI;
        return eI.length > 0 ? (AI = eI.pop(), AI.changeTree = LI, AI.next = void 0, AI.prev = void 0) : AI = {
          changeTree: LI,
          next: void 0,
          prev: void 0,
          position: 0
        }, II.next ? (AI.prev = II.tail, II.tail.next = AI, II.tail = AI) : (II.nextPosition = 0, II.next = AI, II.tail = AI), AI.position = II.nextPosition++, AI
      }
      releaseNode(II) {
        II.changeTree = void 0, II.prev = void 0, II.next = void 0, this._nodePool.push(II)
      }
      removeFromQueue(II) {
        return this._removeNode(this.changes, II, II.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(II) {
        return this._removeNode(this.unreliableChanges, II, II.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(II, LI, eI, AI) {
        return !(!eI || eI.changeTree !== LI) && (eI.prev ? eI.prev.next = eI.next : II.next = eI.next, eI.next ? eI.next.prev = eI.prev : II.tail = eI.prev, LI[AI] = void 0, this.releaseNode(eI), !0)
      }
    }

    function DA(II, LI) {
      if (-1 === LI || LI >= II.length) return !1;
      const eI = II.length - 1;
      for (let AI = LI; AI < eI; AI++) II[AI] = II[AI + 1];
      return II.length = eI, !0
    }

    function OA(II, LI, eI) {
      const AI = ~eI,
        XI = II.changeTrees;
      for (const aI in XI) {
        const II = XI[aI],
          eI = II.visibleViews;
        void 0 !== eI && LI < eI.length && (eI[LI] &= AI);
        const KI = II.subscribedViews;
        void 0 !== KI && LI < KI.length && (KI[LI] &= AI);
        const SI = II.tagViews;
        void 0 !== SI && SI.forEach((II => {
          LI < II.length && (II[LI] &= AI)
        }))
      }
    }
    const MA = new FinalizationRegistry((II => {
      let {
        root: LI,
        id: eI,
        slot: AI,
        bit: XI
      } = II;
      OA(LI, AI, XI), LI.activeViews.delete(eI);
      for (const aI of LI.streamTrees) aI._dropView(eI);
      LI.releaseViewId(eI)
    }));

    function NA(II) {
      if (void 0 === II) return "undefined";
      if (null === II) return "null";
      const LI = typeof II;
      return "string" === LI ? JSON.stringify(II.length > 30 ? `${II.slice(0,30)}\u2026` : II) : "object" !== LI && "function" !== LI ? `${LI} ${String(II)}` : Array.isArray(II) ? `Array(${II.length})` : II.constructor?.name ?? "Object"
    }
    class ZA {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = II, II && (this.items = [])
      }
      _bindRoot(II) {
        void 0 === this._root && (this._root = II, this.id = II.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), II.registerView(this), MA.register(this, {
          root: II,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), OA(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), MA.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(II) {
        const LI = II.visibleViews,
          eI = this._slot;
        return void 0 !== LI && eI < LI.length && 0 !== (LI[eI] & this._bit)
      }
      markVisible(II) {
        const LI = this._slot;
        let eI = II.visibleViews;
        for (void 0 === eI && (eI = II.visibleViews = []); eI.length <= LI;) eI.push(0);
        eI[LI] |= this._bit
      }
      unmarkVisible(II) {
        const LI = II.visibleViews;
        if (void 0 === LI) return;
        const eI = this._slot;
        eI < LI.length && (LI[eI] &= ~this._bit)
      }
      isSubscribed(II) {
        const LI = II.subscribedViews,
          eI = this._slot;
        return void 0 !== LI && eI < LI.length && 0 !== (LI[eI] & this._bit)
      }
      _setSubscribed(II) {
        const LI = this._slot;
        let eI = II.subscribedViews;
        for (void 0 === eI && (eI = II.subscribedViews = []); eI.length <= LI;) eI.push(0);
        eI[LI] |= this._bit
      }
      _clearSubscribed(II) {
        const LI = II.subscribedViews;
        if (void 0 === LI) return;
        const eI = this._slot;
        eI < LI.length && (LI[eI] &= ~this._bit)
      }
      hasTagOnTree(II, LI) {
        const eI = II.tagViews;
        if (void 0 === eI) return !1;
        const AI = this._slot,
          XI = this._bit;
        for (let aI = LI; 0 !== aI; aI &= aI - 1) {
          const II = eI.get(aI & -aI);
          if (void 0 !== II && AI < II.length && 0 !== (II[AI] & XI)) return !0
        }
        return !1
      }
      addTag(II, LI) {
        if (LI === vA) return;
        let eI = II.tagViews;
        void 0 === eI && (eI = II.tagViews = new Map);
        const AI = this._slot,
          XI = this._bit;
        for (let aI = LI; aI > 0; aI &= aI - 1) {
          const II = aI & -aI;
          let LI = eI.get(II);
          for (void 0 === LI && (LI = [], eI.set(II, LI)); LI.length <= AI;) LI.push(0);
          LI[AI] |= XI
        }
      }
      removeTag(II, LI) {
        if (LI === vA) return;
        const eI = II.tagViews;
        if (void 0 === eI) return;
        const AI = this._slot,
          XI = ~this._bit;
        for (let aI = LI; aI > 0; aI &= aI - 1) {
          const II = eI.get(aI & -aI);
          void 0 !== II && AI < II.length && (II[AI] &= XI)
        }
      }
      removeAllTagsOnTree(II) {
        const LI = II.tagViews;
        if (void 0 === LI) return;
        const eI = this._slot,
          AI = ~this._bit;
        LI.forEach((II => {
          eI < II.length && (II[eI] &= AI)
        }))
      }
      add(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vA,
          eI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(II, LI, eI, !1)
      }
      _addImmediate(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vA;
        this._add(II, LI, !0, !0)
      }
      _add(II, LI, eI, AI) {
        const aI = II?.[cI];
        if (!aI) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${NA(II)}`), !1;
        const KI = aI.parent;
        if (!KI && 0 !== II[SI]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${aI.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== aI.root && this._bindRoot(aI.root);
        const fI = KI?.[cI];
        if (!AI && fI?.isStreamCollection) return DL(KI, this.id, aI.parentIndex), !0;
        const GI = II.constructor[Symbol.metadata],
          uI = this.isVisible(aI);
        if (!this.iterable || !eI || uI && -1 !== this.items.indexOf(II) || this.items.push(II), this.markVisible(aI), eI && KI && this.addParentOf(aI, LI), !AI && aI.isStreamCollection) return !0;
        if (LI === vA && aI.isNew) return this._markSubtreeVisible(aI, LI), !1;
        let yI = this.changes.get(II[SI]);
        void 0 === yI && (yI = new Map, this.changes.set(II[SI], yI));
        let TI = !1;
        const HI = aI.encDescriptor.tags;
        if (aI.forEachChild(((II, eI) => {
            const AI = HI[eI];
            if (void 0 !== AI) {
              if (!(AI === vA || LI !== vA && 0 !== (AI & LI))) return
            }
            this.add(II.ref, LI, !1) && (TI = !0)
          })), LI !== vA) {
          this.addTag(aI, LI);
          const II = GI?.[lI];
          if (void 0 !== II)
            for (let eI = LI; eI > 0; eI &= eI - 1) II[eI & -eI]?.forEach((II => {
              aI.getChange(II) !== XI.DELETE && yI.set(II, XI.ADD)
            }))
        }
        if ((LI === vA || !uI) && (!aI.isNew || TI))
          if (aI.isArray && "string" !== typeof aI.refTarget[JI]) aI.refTarget.items.length > 0 && (yI.set(-1, XI.ADD), TI = !0);
          else {
            const II = aI.encDescriptor.tags;
            aI.forEachLive((eI => {
              const AI = II[eI];
              (void 0 === AI || AI === vA || LI !== vA && 0 !== (AI & LI)) && (yI.set(eI, XI.ADD), TI = !0)
            }))
          } return TI
      }
      _markSubtreeVisible(II, LI) {
        const eI = II.encDescriptor.tags;
        II.forEachChild(((II, AI) => {
          const XI = eI[AI];
          if (void 0 !== XI) {
            if (!(XI === vA || LI !== vA && 0 !== (XI & LI))) return
          }
          II.isNew ? (this.markVisible(II), this._markSubtreeVisible(II, LI)) : this._add(II.ref, LI, !1, !1)
        }))
      }
      addParentOf(II, LI) {
        const eI = II.parent[cI],
          AI = II.parentIndex;
        this.isVisible(eI) || this.markVisible(eI);
        const aI = eI.parent?.[cI];
        if (aI && this.addParentOf(eI, LI), eI.hasFilteredFields && eI.getChange(AI) !== XI.DELETE) {
          let aI = this.changes.get(eI.ref[SI]);
          void 0 === aI && (aI = new Map, this.changes.set(eI.ref[SI], aI));
          const KI = eI.encDescriptor.tags[AI];
          void 0 !== KI && KI !== vA && 0 !== (KI & LI) && this.addTag(eI, LI), aI.set(eI.isArray ? II : AI, XI.ADD)
        }
      }
      _touchAncestorsOf(II) {
        let LI = II.parent?.[cI];
        if (void 0 === LI) return;
        const eI = [];
        for (; void 0 !== LI;) {
          if (LI.hasFilteredFields) {
            const II = LI.ref[SI];
            if (this.changes.has(II)) break;
            eI.push(LI)
          }
          LI = LI.parent?.[cI]
        }
        for (let AI = eI.length - 1; AI >= 0; AI--) this.changes.set(eI[AI].ref[SI], new Map)
      }
      remove(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vA,
          eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const AI = II?.[cI];
        if (!AI) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${NA(II)}`), this;
        const aI = AI.parent?.[cI];
        if (aI?.isStreamCollection) return this.unmarkVisible(AI), this.iterable && !eI && DA(this.items, this.items.indexOf(II)),
          function(II, LI, eI, AI, aI) {
            const KI = II._stream;
            if (void 0 === KI) return !1;
            const SI = KI.pendingByView.get(LI);
            if (SI?.has(AI)) return SI.delete(AI), !1;
            const fI = KI.sentByView.get(LI);
            if (fI?.has(AI)) {
              fI.delete(AI);
              let II = aI.get(eI);
              return void 0 === II && (II = new Map, aI.set(eI, II)), II.set(AI, XI.DELETE), !0
            }
          }(AI.parent, this.id, AI.parent[SI], AI.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(AI), this;
        if (AI.isStreamCollection) {
          this.unmarkVisible(AI), this.iterable && !eI && DA(this.items, this.items.indexOf(II));
          const LI = AI.ref,
            aI = LI._stream;
          if (void 0 !== aI) {
            aI.pendingByView.get(this.id)?.clear();
            const II = aI.sentByView.get(this.id);
            if (void 0 !== II && II.size > 0) {
              const eI = LI[SI];
              let AI = this.changes.get(eI);
              void 0 === AI && (AI = new Map, this.changes.set(eI, AI));
              for (const LI of II) AI.set(LI, XI.DELETE);
              II.clear()
            }
          }
          return this
        }
        this.unmarkVisible(AI), this.iterable && !eI && DA(this.items, this.items.indexOf(II));
        const KI = AI.ref,
          fI = KI.constructor[Symbol.metadata],
          GI = KI[SI];
        this._touchAncestorsOf(AI);
        let uI = this.changes.get(GI);
        if (void 0 === uI && (uI = new Map, this.changes.set(GI, uI)), LI === vA) {
          const II = AI.parent;
          if (II && !tL.isValidInstance(II) && AI.isFiltered) {
            const LI = aI.isArray ? AI : AI.parentIndex,
              eI = II[SI];
            let KI = this.changes.get(eI);
            void 0 === KI ? (KI = new Map, this.changes.set(eI, KI)) : KI.get(LI) === XI.ADD && this._dropPendingEntries(AI), KI.set(LI, XI.DELETE), this._recursiveDeleteVisibleChangeTree(AI)
          } else fI?.[FI]?.forEach((II => this._removeViewField(AI, uI, II)))
        } else {
          const II = fI?.[lI];
          if (void 0 !== II)
            for (let eI = LI; eI > 0; eI &= eI - 1) II[eI & -eI]?.forEach((II => this._removeViewField(AI, uI, II)))
        }
        return void 0 === LI ? this.removeAllTagsOnTree(AI) : this.removeTag(AI, LI), this
      }
      has(II) {
        return this.isVisible(II[cI])
      }
      hasTag(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vA;
        return this.hasTagOnTree(II[cI], LI)
      }
      subscribe(II, LI) {
        const eI = II?.[cI];
        if (!eI) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${NA(II)}`), this;
        if (void 0 === this._root && void 0 !== eI.root && this._bindRoot(eI.root), void 0 !== LI)
          if (eI.isStreamCollection) {
            const eI = sL(II);
            null === LI ? eI.priorityByView?.delete(this.id) : (eI.priorityByView ??= new Map).set(this.id, LI)
          } else {
            const LI = II?.constructor?.name ?? "collection",
              AI = eI.parent;
            if (void 0 === AI) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${LI} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const II = AI?.constructor?.[Symbol.metadata]?.[eI.parentIndex]?.name,
                XI = II ? `${AI.constructor.name}#${II}` : LI;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${XI} is a ${LI}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(eI)) return this;
        const AI = void 0 !== eI.parent && !this.isVisible(eI);
        if (AI ? (this.addParentOf(eI, vA), this._add(II, vA, !1, !1)) : this.markVisible(eI), this._setSubscribed(eI), eI.isStreamCollection) {
          const LI = II;
          eI.forEachChild(((II, eI) => {
            DL(LI, this.id, eI)
          }))
        } else AI || eI.forEachChild((II => {
          this.markVisible(II)
        }));
        return this
      }
      unsubscribe(II) {
        const LI = II?.[cI];
        if (!LI) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${NA(II)}`), this;
        if (!this.isSubscribed(LI)) return this;
        this._clearSubscribed(LI);
        const eI = LI.ref[SI];
        if (LI.isStreamCollection) {
          const LI = II._stream;
          if (void 0 !== LI) {
            LI.pendingByView.get(this.id)?.clear();
            const II = LI.sentByView.get(this.id);
            if (void 0 !== II && II.size > 0) {
              let LI = this.changes.get(eI);
              void 0 === LI && (LI = new Map, this.changes.set(eI, LI));
              for (const eI of II) LI.set(eI, XI.DELETE);
              II.clear()
            }
          }
        } else {
          const II = LI.isArray;
          let AI = this.changes.get(eI);
          LI.forEachChild(((LI, aI) => {
            void 0 === AI && (AI = new Map, this.changes.set(eI, AI)), AI.set(II ? LI : aI, XI.DELETE), this.unmarkVisible(LI)
          }))
        }
        return this.unmarkVisible(LI), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let II = 0, LI = this.items.length; II < LI; II++) this.remove(this.items[II], vA, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(II) {
        let LI = this.isVisible(II);
        if (!LI && II.isVisibilitySharedWithParent)
          if (this.isVisible(II.parent[cI])) this.markVisible(II), LI = !0;
          else
            for (let eI = II.extraParents; void 0 !== eI; eI = eI.next) {
              const AI = eI.ref[cI];
              if (AI.isFiltered && this.isVisible(AI)) {
                this.markVisible(II), LI = !0;
                break
              }
            }
        return LI
      }
      _recursiveDeleteVisibleChangeTree(II) {
        II.forEachChild((II => {
          this.unmarkVisible(II), this._recursiveDeleteVisibleChangeTree(II)
        }))
      }
      _dropPendingEntries(II) {
        this.changes.delete(II.ref[SI]), II.forEachChild((II => this._dropPendingEntries(II)))
      }
      _removeViewField(II, LI, eI) {
        const AI = LI.get(eI) === XI.ADD;
        LI.set(eI, XI.DELETE);
        const aI = II.ref[II.encDescriptor.names[eI]],
          KI = aI?.[cI];
        KI && (this.unmarkVisible(KI), this._recursiveDeleteVisibleChangeTree(KI), AI && this._dropPendingEntries(KI))
      }
    }

    function jA(II) {
      II.structSwitchEmitted || (II.shouldEmitSwitch && (II.buffer[II.it.offset++] = 255, LL.number(II.buffer, II.ref[SI], II.it)), II.structSwitchEmitted = !0)
    }

    function QA(II, LI) {
      EA(II, LI, XI.ADD)
    }

    function iA(II, LI) {
      if (LI._fullSyncGen === II.gen) return;
      LI._fullSyncGen = II.gen;
      if (!II.hasView || II.view.isChangeTreeVisible(LI)) {
        const eI = LI.encDescriptor;
        II.changeTree = LI, II.ref = LI.ref, II.encoder = eI.encoder, II.filter = eI.filter, II.metadata = eI.metadata, II.treeIsFiltered = LI.isFiltered, II.isSchema = eI.isSchema, II.filterBitmask = eI.filterBitmask, II.tags = eI.tags, II.structSwitchEmitted = !1, II.shouldEmitSwitch = II.hasView || II.it.offset > II.initialOffset || LI !== II.rootChangeTree, LI.isArray && LI.collDirty.size > 0 && (LI.flags |= 512), Xe(LI, II, QA)
      }
      Be(LI, II, VA)
    }

    function VA(II, LI, eI) {
      iA(II, LI)
    }

    function EA(II, LI, eI) {
      if (LI < 0) {
        if (II.treeIsFiltered !== II.emitFiltered) return;
        return jA(II), void(II.buffer[II.it.offset++] = 255 & Math.abs(LI))
      }
      if ((II.isSchema ? II.treeIsFiltered || (LI < 32 ? 0 !== (II.filterBitmask & 1 << LI) : void 0 !== II.tags[LI]) : II.treeIsFiltered) !== II.emitFiltered) return;
      const AI = II.isEncodeAll ? XI.ADD : eI;
      void 0 !== AI && (void 0 === II.filter || II.filter(II.ref, LI, II.view)) && (jA(II), II.encoder(II.self, II.buffer, II.changeTree, LI, AI, II.it, II.isEncodeAll, II.hasView, II.metadata))
    }

    function xA(II, LI) {
      const eI = new Uint8Array(II.length + LI.length);
      return eI.set(II, 0), eI.set(LI, II.length), eI
    }
    class YA {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(YA.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(II, LI) {
        this.context = VL.cache(II.constructor), this.root = LI ?? new nA(this.context), this.setState(II)
      }
      setState(II) {
        this.state = II, this.state[cI].setRoot(this.root)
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
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          LI = arguments.length > 1 ? arguments[1] : void 0,
          eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II.offset;
        return this._encodeChannel(II, LI, eI, AI, !1)
      }
      encodeUnreliable() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          LI = arguments.length > 1 ? arguments[1] : void 0,
          eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II.offset;
        return this._encodeChannel(II, LI, eI, AI, !0)
      }
      _encodeChannel(II, LI, eI, AI, XI) {
        this.root.pendingFilterRefresh.length > 0 && Ke(this.root);
        const aI = void 0 !== LI,
          KI = this.state[cI],
          SI = this._encodeCtx;
        SI.self = this, SI.buffer = eI, SI.it = II, SI.view = LI, SI.isEncodeAll = !1, SI.hasView = aI, SI.emitFiltered = aI;
        let fI = XI ? this.root.unreliableChanges : this.root.changes;
        for (; fI = fI.next;) {
          const eI = fI.changeTree;
          if (aI && !LI.isChangeTreeVisible(eI)) continue;
          const GI = XI ? eI.unreliableRecorder : eI;
          if (!GI || !GI.has()) continue;
          const uI = eI.encDescriptor;
          SI.changeTree = eI, SI.ref = eI.ref, SI.encoder = uI.encoder, SI.filter = uI.filter, SI.metadata = uI.metadata, SI.treeIsFiltered = eI.isFiltered, SI.isSchema = uI.isSchema, SI.filterBitmask = uI.filterBitmask, SI.tags = uI.tags, SI.structSwitchEmitted = !1, SI.isRootTree = eI === KI, SI.shouldEmitSwitch = aI || II.offset > AI || !SI.isRootTree, GI.forEachWithCtx(SI, EA)
        }
        return XI || aI || !this._isStreamBroadcastMode || this._emitStreamBroadcast(eI, II), II.offset > eI.byteLength ? (eI = this._resizeBuffer(eI, II.offset), II.offset = AI, this._encodeChannel(II, LI, eI, AI, XI)) : eI.subarray(0, II.offset)
      }
      encodeFullSync(II, LI, eI, AI) {
        let XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : II.offset;
        this.root.pendingFilterRefresh.length > 0 && Ke(this.root);
        const aI = void 0 !== AI,
          KI = this.state[cI],
          SI = this._encodeCtx;
        return SI.self = this, SI.buffer = LI, SI.it = II, SI.view = AI, SI.isEncodeAll = !0, SI.hasView = aI, SI.emitFiltered = eI, SI.gen = ++this._fullSyncGen, SI.initialOffset = XI, SI.rootChangeTree = KI, iA(SI, KI), II.offset > LI.byteLength ? (LI = this._resizeBuffer(LI, II.offset), II.offset = XI, this.encodeFullSync(II, LI, eI, AI, XI)) : LI.subarray(0, II.offset)
      }
      _resizeBuffer(II, LI) {
        const eI = Math.ceil(LI / YA.BUFFER_SIZE) * YA.BUFFER_SIZE,
          AI = new Uint8Array(eI);
        return AI.set(II), II === this.sharedBuffer && (this.sharedBuffer = AI), AI
      }
      encodeAll() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(II, LI, !1)
      }
      encodeAllView(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const XI = eI.offset;
        return AI = this.encodeFullSync(eI, AI, !0, II, XI), xA(AI.subarray(0, LI), AI.subarray(XI, eI.offset))
      }
      ensureCapacity(II, LI) {
        if (LI + YA.BUFFER_SIZE <= II.byteLength) return II;
        const eI = Math.ceil((LI + YA.BUFFER_SIZE) / YA.BUFFER_SIZE) * YA.BUFFER_SIZE,
          AI = new Uint8Array(eI);
        return AI.set(II.subarray(0, LI)), II === this.sharedBuffer && (this.sharedBuffer = AI), AI
      }
      encodeView(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          aI = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const KI = eI.offset;
        this._emitStreamPriority(II);
        for (const fI of II.changes.keys()) {
          const LI = II.changes.get(fI),
            aI = this.root.changeTrees[fI];
          if (void 0 === aI) {
            II.changes.delete(fI);
            continue
          }
          if (0 === LI.size) continue;
          const KI = aI.encDescriptor,
            GI = KI.encoder,
            uI = KI.metadata,
            yI = aI.ref,
            HI = aI.refTarget;
          AI = this.ensureCapacity(AI, eI.offset), AI[eI.offset++] = 255, LL.number(AI, yI[SI], eI);
          for (const [fI, vI] of LI) {
            let LI;
            if (-1 === fI) {
              const II = HI.tmpItems,
                LI = HI.deletedIndexes;
              for (let KI = 0; KI < II.length; KI++) void 0 !== II[KI] && !0 !== LI[KI] && GI(this, AI, aI, KI, XI.ADD, eI, !1, !0, uI);
              continue
            }
            if ("number" === typeof fI) LI = fI;
            else {
              const eI = fI.indexInParent(yI);
              if (void 0 === eI) continue;
              if (LI = eI, vI === XI.ADD && aI.getChange(LI) === XI.DELETE) {
                II.changes.delete(fI.ref[SI]);
                continue
              }
            }
            GI(this, AI, aI, LI, void 0 !== HI[TI](LI) && vI || XI.DELETE, eI, !1, !0, uI)
          }
        }
        return II.changes.clear(), AI = this.encode(eI, II, AI), aI ? xA(AI.subarray(0, LI), AI.subarray(KI, eI.offset)) : AI.subarray(KI, eI.offset)
      }
      encodeUnreliableView(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const XI = eI.offset;
        return AI = this.encodeUnreliable(eI, II, AI, XI), xA(AI.subarray(0, LI), AI.subarray(XI, eI.offset))
      }
      _emitStreamBroadcast(II, LI) {
        const eI = this.root.streamTrees;
        for (const AI of eI) {
          const eI = AI,
            aI = eI[cI],
            KI = eI[SI];
          if (void 0 === KI) continue;
          const fI = eI._stream,
            GI = fI.broadcastDeletes,
            uI = fI.broadcastPending,
            yI = fI.sentBroadcast,
            HI = GI.size > 0,
            vI = uI.size > 0,
            JI = aI.encDescriptor,
            BI = JI.encoder,
            hI = JI.metadata;
          if (HI || vI) {
            if (II[LI.offset++] = 255, LL.number(II, KI, LI), HI) {
              for (const eI of GI) BI(this, II, aI, eI, XI.DELETE, LI, !1, !1, hI);
              GI.clear()
            }
            const AI = fI.maxPerTick,
              vI = [];
            let JI = 0;
            const pI = [];
            for (const KI of uI) {
              if (JI >= AI) break;
              const SI = eI[TI](KI);
              void 0 !== SI ? (BI(this, II, aI, KI, XI.ADD, LI, !1, !1, hI), yI.add(KI), vI.push(SI), pI.push(KI), JI++) : pI.push(KI)
            }
            for (const II of pI) uI.delete(II);
            for (const eI of vI) {
              const AI = eI[cI];
              if (void 0 === AI) continue;
              const aI = eI[SI];
              if (void 0 === aI) continue;
              II[LI.offset++] = 255, LL.number(II, aI, LI);
              const KI = AI.encDescriptor,
                fI = KI.encoder,
                GI = KI.metadata;
              AI.forEachLive((eI => {
                tL.hasUnreliableAtIndex(GI, eI) || fI(this, II, AI, eI, XI.ADD, LI, !1, !1, GI)
              }))
            }
          }
          for (const AI of yI) {
            const XI = eI[TI](AI);
            if (void 0 === XI) continue;
            const aI = XI[cI];
            if (void 0 === aI || !aI.has()) continue;
            const KI = XI[SI];
            if (void 0 === KI) continue;
            II[LI.offset++] = 255, LL.number(II, KI, LI);
            const fI = aI.encDescriptor,
              GI = fI.encoder,
              uI = fI.metadata;
            aI.forEach(((eI, AI) => {
              eI < 0 || tL.hasUnreliableAtIndex(uI, eI) || GI(this, II, aI, eI, AI, LI, !1, !1, uI)
            }))
          }
        }
      }
      _emitStreamPriority(II) {
        const LI = this.root.streamTrees;
        if (0 === LI.size) return;
        const eI = II.id;
        for (const AI of LI) {
          const LI = AI,
            aI = LI._stream,
            KI = aI.pendingByView.get(eI);
          if (void 0 === KI || 0 === KI.size) continue;
          const fI = aI.priorityByView?.get(eI),
            GI = void 0 !== fI,
            uI = aI.priority,
            yI = aI.maxPerTick,
            HI = [],
            vI = [];
          if (GI || void 0 !== uI) {
            const eI = [],
              AI = [];
            let XI = 0;
            for (const aI of KI) {
              const KI = LI[TI](aI);
              if (void 0 === KI) {
                vI.push(aI);
                continue
              }
              const SI = GI ? fI(KI) : uI(II, KI);
              if (XI < yI) {
                let II = XI++;
                for (; II > 0 && AI[II - 1] < SI;) AI[II] = AI[II - 1], eI[II] = eI[II - 1], II--;
                AI[II] = SI, eI[II] = aI
              } else if (SI > AI[yI - 1]) {
                let II = yI - 1;
                for (; II > 0 && AI[II - 1] < SI;) AI[II] = AI[II - 1], eI[II] = eI[II - 1], II--;
                AI[II] = SI, eI[II] = aI
              }
            }
            for (let II = 0; II < XI; II++) HI.push(eI[II])
          } else
            for (const II of KI) {
              if (HI.length >= yI) break;
              HI.push(II)
            }
          for (const II of vI) KI.delete(II);
          const JI = HI.length;
          let BI = aI.sentByView.get(eI);
          void 0 === BI && (BI = new Set, aI.sentByView.set(eI, BI));
          for (let eI = 0; eI < JI; eI++) {
            const AI = HI[eI],
              aI = LI[TI](AI);
            if (void 0 === aI) {
              KI.delete(AI);
              continue
            }
            II._addImmediate(aI);
            const fI = aI[cI];
            if (void 0 !== fI) {
              const LI = aI[SI];
              let eI = II.changes.get(LI);
              void 0 === eI && (eI = new Map, II.changes.set(LI, eI));
              const AI = fI.metadata;
              fI.forEachLive((II => {
                tL.hasUnreliableAtIndex(AI, II) || eI.set(II, XI.ADD)
              }))
            }
            KI.delete(AI), BI.add(AI)
          }
        }
      }
      discardChanges() {
        const II = this.root.changes;
        let LI = II.next;
        const eI = this.root;
        for (; LI;) {
          const II = LI.next;
          LI.changeTree.endEncode(), eI.releaseNode(LI), LI = II
        }
        II.next = void 0, II.tail = void 0
      }
      discardUnreliableChanges() {
        const II = this.root.unreliableChanges;
        let LI = II.next;
        const eI = this.root;
        for (; LI;) {
          const II = LI.next;
          LI.changeTree.endEncodeUnreliable(), eI.releaseNode(LI), LI = II
        }
        II.next = void 0, II.tail = void 0
      }
      tryEncodeTypeId(II, LI, eI, AI) {
        const XI = this.context.getTypeId(LI),
          aI = this.context.getTypeId(eI);
        void 0 !== aI ? XI !== aI && (II[AI.offset++] = 213, LL.number(II, aI, AI)) : console.warn(`@colyseus/schema WARNING: Class "${eI.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const II = this.root;
        if (0 === II.streamTrees.size) return !1;
        const LI = 0 === II.activeViews.size;
        for (const eI of II.streamTrees)
          if (LI ? nL(eI) : lL(eI, II)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class rA extends Error {
      constructor(II) {
        super(II), this.name = "DecodingWarning"
      }
    }
    const RA = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class qA {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(II, LI) {
        let eI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(II, LI), void 0 === LI[SI] ? (RA.value = II, Object.defineProperty(LI, SI, RA)) : LI[SI] !== II && (LI[SI] = II), eI && (this.refCount[II] = (this.refCount[II] || 0) + 1), this.deletedRefs.has(II) && this.deletedRefs.delete(II)
      }
      removeRef(II) {
        const LI = this.refCount[II];
        if (void 0 !== LI)
          if (0 !== LI)(this.refCount[II] = LI - 1) <= 0 && this.deletedRefs.add(II);
          else try {
            const LI = this.refs.get(II);
            throw new rA(`trying to remove refId '${II}' with 0 refCount (${LI.constructor.name}: ${JSON.stringify(LI)})`)
          } catch (aX) {
            console.warn(aX)
          } else try {
            throw new rA("trying to remove refId that doesn't exist: " + II)
          } catch (aX) {
            console.warn(aX)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((II => {
          if (this.refCount[II] > 0) return;
          const LI = this.refs.get(II),
            eI = LI.constructor[Symbol.metadata];
          if (null != eI)
            for (const AI in eI) {
              const II = LI[eI[AI].name];
              if ("object" === typeof II && II) {
                const LI = II[SI];
                void 0 === LI || this.deletedRefs.has(LI) || this.removeRef(LI)
              }
            } else "function" === typeof LI[JI] && Array.from(LI.values()).forEach((II => {
              const LI = II[SI];
              void 0 === LI || this.deletedRefs.has(LI) || this.removeRef(LI)
            }));
          this.refs.delete(II), delete this.refCount[II], delete this.callbacks[II]
        })), this.deletedRefs.clear()
      }
      addCallback(II, LI, eI) {
        if (void 0 === II) {
          const II = "number" === typeof LI ? XI[LI] : LI;
          throw new Error(`Can't addCallback on '${II}' (refId is undefined)`)
        }
        return this.callbacks[II] || (this.callbacks[II] = {}), this.callbacks[II][LI] || (this.callbacks[II][LI] = []), this.callbacks[II][LI].push(eI), () => this.removeCallback(II, LI, eI)
      }
      removeCallback(II, LI, eI) {
        const AI = this.callbacks?.[II]?.[LI]?.indexOf(eI);
        void 0 !== AI && -1 !== AI && DA(this.callbacks[II][LI], AI)
      }
    }
    class tA {
      context;
      state;
      root;
      currentRefId = 0;
      qN;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(II, LI) {
        this.setState(II), this.context = LI || new VL(II.constructor)
      }
      setState(II) {
        this.state = II, this.root = new qA, this.root.addRef(0, II)
      }
      decode(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const XI = void 0 !== this.qN ? [] : null,
          aI = this.root,
          KI = II.byteLength;
        let SI = eI.constructor[uI];
        for (this.currentRefId = 0; LI.offset < KI;) {
          if (II[LI.offset] == AI) {
            LI.offset++, eI[zI]?.();
            const AI = pL.number(II, LI),
              XI = aI.refs.get(AI);
            XI ? (eI = XI, SI = eI.constructor[uI], this.currentRefId = AI) : (console.error(`"refId" not found: ${AI}`, {
              previousRef: eI,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(II, LI, KI));
            continue
          } - 1 !== SI(this, II, LI, eI, XI) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(II, LI, KI))
        }
        return eI[zI]?.(), null !== this.resyncVisited && function(II, LI) {
          II.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : Ve(II, II.state, new Set, LI)
        }(this, XI), null !== XI && this.qN?.(XI), aI.garbageCollectDeletedRefs(), XI
      }
      decodeResync(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(II, LI)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(II, LI, eI) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const XI = {
          offset: LI.offset
        };
        for (; LI.offset < eI && (II[LI.offset] !== AI || (XI.offset = LI.offset + 1, !this.root.refs.has(pL.number(II, XI))));) LI.offset++
      }
      getInstanceType(II, LI, eI) {
        let AI;
        if (213 === II[LI.offset]) {
          LI.offset++;
          const eI = pL.number(II, LI);
          AI = this.context.get(eI)
        }
        return AI || eI
      }
      createInstanceOfType(II) {
        return II.initializeForDecoder()
      }
      removeChildRefs(II, LI) {
        const eI = "string" !== typeof II[JI],
          AI = II[SI];
        II.forEach(((aI, KI) => {
          LI?.push({
            ref: II,
            refId: AI,
            op: XI.DELETE,
            field: KI,
            value: void 0,
            previousValue: aI
          }), eI && this.root.removeRef(aI[SI])
        }))
      }
    }
    const gA = sA({
        min: HA.float64(),
        max: HA.float64(),
        bits: HA.uint8(),
        mode: HA.uint8()
      }, "QuantizedDescriptor"),
      PA = sA({
        name: HA.string(),
        type: HA.string(),
        referencedType: HA.number(),
        childPrimitive: HA.string(),
        quantized: HA.ref(gA).optional()
      }, "ReflectionField"),
      bA = sA({
        id: HA.number(),
        extendsId: HA.number(),
        fields: HA.array(PA)
      }, "ReflectionType"),
      kA = sA({
        types: HA.array(bA),
        rootType: HA.number()
      }, "Reflection");

    function oA(II) {
      const LI = II.root,
        eI = LI.callbacks,
        AI = new WeakMap;
      let aI;

      function KI(II, eI) {
        let GI = eI.instance?.constructor[Symbol.metadata] || II,
          uI = eI.instance && "function" === typeof eI.instance.forEach || II && !FA.is(II);
        if (GI && !uI) {
          const II = function(II, XI, KI, fI) {
            return fI && void 0 !== eI.instance[XI] && !AI.has(aI) && KI(eI.instance[XI], void 0), LI.addCallback(II[SI], XI, KI)
          };
          return new Proxy({
            listen: function(LI, XI) {
              let KI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (eI.instance) return II(eI.instance, LI, XI, KI);
              {
                let SI = () => {};
                return eI.onInstanceAvailable(((eI, fI) => {
                  SI = II(eI, LI, XI, KI && fI && !AI.has(aI))
                })), () => SI()
              }
            },
            onChange: function(II) {
              return LI.addCallback(eI.instance[SI], XI.REPLACE, II)
            },
            bindTo: function(II, AI) {
              return AI || (AI = Object.keys(GI).map((II => GI[II].name))), LI.addCallback(eI.instance[SI], XI.REPLACE, (() => {
                AI.forEach((LI => II[LI] = eI.instance[LI]))
              }))
            }
          }, {
            get(II, LI) {
              const AI = GI[GI[LI]];
              if (AI) {
                const II = eI.instance?.[LI],
                  XI = AI => {
                    const XI = fI(eI.instance).listen(LI, ((II, LI) => {
                      AI(II, !1), XI?.()
                    }), !1);
                    void 0 !== II?.[SI] && AI(II, !0)
                  };
                return KI(AI.type, {
                  instance: void 0 !== II?.[SI] && II,
                  parentInstance: eI.instance,
                  onInstanceAvailable: XI
                })
              }
              return II[LI]
            },
            has: (II, LI) => void 0 !== GI[LI],
            set(II, LI, eI) {
              throw new Error("not allowed")
            },
            deleteProperty(II, LI) {
              throw new Error("not allowed")
            }
          })
        } {
          const II = function(II, eI, KI) {
              return KI && II.forEach(((II, LI) => eI(II, LI))), LI.addCallback(II[SI], XI.ADD, ((II, LI) => {
                AI.set(eI, !0), aI = eI, eI(II, LI), AI.delete(eI), aI = void 0
              }))
            },
            KI = function(II, eI) {
              return LI.addCallback(II[SI], XI.DELETE, eI)
            },
            fI = function(II, eI) {
              return LI.addCallback(II[SI], XI.REPLACE, eI)
            };
          return new Proxy({
            fn: function(LI) {
              let XI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (eI.instance) return II(eI.instance, LI, XI && !AI.has(aI));
              if (eI.onInstanceAvailable) {
                let KI = () => {};
                return eI.onInstanceAvailable(((eI, SI) => {
                  KI = II(eI, LI, XI && SI && !AI.has(aI))
                })), () => KI()
              }
            },
            bD: function(II) {
              if (eI.instance) return KI(eI.instance, II);
              if (eI.onInstanceAvailable) {
                let LI = () => {};
                return eI.onInstanceAvailable((eI => {
                  LI = KI(eI, II)
                })), () => LI()
              }
            },
            onChange: function(II) {
              if (eI.instance) return fI(eI.instance, II);
              if (eI.onInstanceAvailable) {
                let LI = () => {};
                return eI.onInstanceAvailable((eI => {
                  LI = fI(eI, II)
                })), () => LI()
              }
            }
          }, {
            get(II, LI) {
              if (!II[LI]) throw new Error(`Can't access '${LI}' through callback proxy. access the instance directly.`);
              return II[LI]
            },
            has: (II, LI) => void 0 !== II[LI],
            set(II, LI, eI) {
              throw new Error("not allowed")
            },
            deleteProperty(II, LI) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function fI(II) {
        return KI(void 0, {
          instance: II
        })
      }
      return II.qN = function(II) {
        const LI = new Set;
        for (let AI = 0, aI = II.length; AI < aI; AI++) {
          const aI = II[AI],
            KI = aI.refId,
            fI = aI.ref,
            GI = eI[KI];
          if (GI) {
            if ((aI.op & XI.DELETE) === XI.DELETE && FA.isSchema(aI.previousValue)) {
              const II = eI[aI.previousValue[SI]]?.[XI.DELETE];
              for (let LI = II?.length - 1; LI >= 0; LI--) II[LI]()
            }
            if (FA.isSchema(fI)) {
              if (!LI.has(KI)) {
                const II = GI?.[XI.REPLACE];
                for (let LI = II?.length - 1; LI >= 0; LI--) II[LI]()
              }
              if (GI.hasOwnProperty(aI.field)) {
                const II = GI[aI.field];
                for (let LI = II?.length - 1; LI >= 0; LI--) II[LI](aI.value, aI.previousValue)
              }
            } else {
              if ((aI.op & XI.DELETE) === XI.DELETE) {
                if (void 0 !== aI.previousValue) {
                  const II = GI[XI.DELETE];
                  for (let LI = II?.length - 1; LI >= 0; LI--) II[LI](aI.previousValue, aI.dynamicIndex ?? aI.field)
                }
                if ((aI.op & XI.ADD) === XI.ADD) {
                  const II = GI[XI.ADD];
                  for (let LI = II?.length - 1; LI >= 0; LI--) II[LI](aI.value, aI.dynamicIndex ?? aI.field)
                }
              } else if ((aI.op & XI.ADD) === XI.ADD && aI.previousValue !== aI.value) {
                const II = GI[XI.ADD];
                for (let LI = II?.length - 1; LI >= 0; LI--) II[LI](aI.value, aI.dynamicIndex ?? aI.field)
              }
              if (aI.value !== aI.previousValue && (void 0 !== aI.value || void 0 !== aI.previousValue)) {
                const II = GI[XI.REPLACE];
                for (let LI = II?.length - 1; LI >= 0; LI--) II[LI](aI.value, aI.dynamicIndex ?? aI.field)
              }
            }
            LI.add(KI)
          }
        }
      }, fI
    }

    function IX(II, LI) {
      II.qN = LI
    }
    kA.encode = function(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const eI = II.context,
        AI = new kA,
        XI = new YA(AI),
        aI = eI.schemas.get(II.state.constructor);
      aI > 0 && (AI.rootType = aI);
      const KI = new Set,
        SI = {},
        fI = II => {
          if (void 0 === II.extendsId || KI.has(II.extendsId)) {
            KI.add(II.id), AI.types.push(II);
            const LI = SI[II.id];
            void 0 !== LI && (delete SI[II.id], LI.forEach((II => fI(II))))
          } else void 0 === SI[II.extendsId] && (SI[II.extendsId] = []), SI[II.extendsId].push(II)
        };
      eI.schemas.forEach(((II, LI) => {
        const AI = new bA;
        AI.id = Number(II);
        const XI = Object.getPrototypeOf(LI);
        XI !== FA && (AI.extendsId = eI.schemas.get(XI));
        const aI = LI[Symbol.metadata];
        if (aI !== XI[Symbol.metadata]) {
          const II = aI[sI] ?? -1;
          for (let LI = 0; LI <= II; LI++) {
            const II = aI[LI];
            if (void 0 === II) continue;
            const XI = II.name;
            if (!Object.prototype.hasOwnProperty.call(aI, XI)) continue;
            const KI = new PA;
            let SI;
            if (KI.name = XI, "string" === typeof II.type) SI = II.type;
            else if (ZL(II.type)) {
              const LI = II.type.quantized;
              SI = "quantized";
              const eI = new gA;
              eI.min = LI.min, eI.max = LI.max, eI.bits = LI.bits, eI.mode = LI.wrap ? 1 : 0, KI.quantized = eI
            } else {
              let LI;
              FA.is(II.type) ? (SI = "ref", LI = II.type) : (SI = Object.keys(II.type)[0], "string" === typeof II.type[SI] ? KI.childPrimitive = II.type[SI] : LI = II.type[SI]), KI.referencedType = LI ? eI.getTypeId(LI) : -1
            }
            KI.type = SI, AI.fields.push(KI)
          }
        }
        fI(AI)
      }));
      for (const GI in SI) SI[GI].forEach((II => AI.types.push(II)));
      return XI.encodeAll(LI).slice(0, LI.offset)
    }, kA.decode = function(II, LI) {
      const eI = new kA;
      new tA(eI).decode(II, LI);
      const AI = new VL;
      eI.types.forEach((II => {
        const LI = AI.get(II.extendsId) ?? FA,
          eI = class extends LI {};
        VL.register(eI), AI.add(eI, II.id)
      }), {});
      eI.types.forEach((II => {
        const LI = AI.get(II.id),
          XI = tL.initialize(LI),
          aI = [];
        let KI = II;
        do {
          aI.push(KI), KI = eI.types.find((II => II.id === KI.extendsId))
        } while (KI);
        let SI = 0;
        aI.reverse().forEach((II => {
          ((II, LI, eI) => {
            LI.fields.forEach(((LI, XI) => {
              const aI = eI + XI;
              if (void 0 !== LI.quantized) {
                const eI = LI.quantized;
                tL.addField(II, aI, LI.name, {
                  quantized: NL({
                    min: eI.min,
                    max: eI.max,
                    bits: eI.bits,
                    mode: 1 === eI.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== LI.referencedType) {
                const eI = LI.type,
                  XI = AI.get(LI.referencedType) ?? LI.childPrimitive;
                "ref" === eI ? tL.addField(II, aI, LI.name, XI) : tL.addField(II, aI, LI.name, {
                  [eI]: XI
                })
              } else tL.addField(II, aI, LI.name, LI.type)
            }))
          })(XI, II, SI), SI += II.fields.length
        }))
      }));
      const XI = new(AI.get(eI.rootType || 0));
      return new tA(XI, AI)
    }, kA.makeEncodable = function(II) {
      const LI = II[Symbol.metadata];
      if (!LI) return II;
      const eI = LI[sI];
      if (void 0 === eI) return II;
      for (let AI = 0; AI <= eI; AI++) {
        const eI = LI[AI];
        eI && tL.defineField(II, LI, AI, eI.name, eI.type)
      }
      return Object.prototype.hasOwnProperty.call(II, mI) && delete II[mI], II
    };
    class LX {
      ny;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(II) {
        this.ny = II, this.ny.qN = this.qN.bind(this)
      }
      get callbacks() {
        return this.ny.root.callbacks
      }
      get state() {
        return this.ny.state
      }
      addCallback(II, LI, eI) {
        return this.ny.root.addCallback(II, LI, eI)
      }
      addCallbackOrWaitCollectionAvailable(II, LI, eI, AI) {
        let aI = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          KI = () => {};
        const fI = () => KI(),
          GI = II[LI];
        if (GI && void 0 !== GI[SI]) return aI = aI && !1 === this.isTriggering, eI === XI.ADD && aI && GI.forEach(((II, LI) => {
          AI(II, LI)
        })), this.addCallback(GI[SI], eI, AI);
        {
          let XI;
          return XI = this.addCallback(II[SI], LI, ((II, LI) => {
            null !== II && void 0 !== II && (XI(), KI = this.addCallback(II[SI], eI, AI))
          })), KI = XI, fI
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(II, LI, eI) {
        let AI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        AI = AI && !1 === this.isTriggering;
        const XI = II[LI];
        return AI && null !== XI && void 0 !== XI && eI(XI, void 0), this.addCallback(II[SI], LI, eI)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const II = arguments.length <= 0 ? void 0 : arguments[0],
            LI = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(II[SI], XI.REPLACE, LI)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], XI.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], XI.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      fn() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], XI.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], XI.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      bD() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], XI.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], XI.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(II, LI, eI) {
        let AI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const aI = II.constructor[Symbol.metadata];
        eI || (eI = Object.keys(aI).filter((II => !isNaN(Number(II)))).map((II => aI[II].name)));
        const KI = () => {
          for (const AI of eI) {
            const eI = II[AI];
            void 0 !== eI && (LI[AI] = eI)
          }
        };
        return AI && KI(), this.addCallback(II[SI], XI.REPLACE, KI)
      }
      qN(II) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let LI = 0, eI = II.length; LI < eI; LI++) {
          const eI = II[LI],
            AI = eI.refId,
            aI = eI.ref,
            KI = this.callbacks[AI];
          if (KI) {
            if ((eI.op & XI.DELETE) === XI.DELETE && FA.isSchema(eI.previousValue)) {
              const II = eI.previousValue[SI],
                LI = this.callbacks[II]?.[XI.DELETE];
              if (LI)
                for (let eI = LI.length - 1; eI >= 0; eI--) try {
                  LI[eI]()
                } catch (aX) {
                  console.error(aX)
                }
            }
            if (FA.isSchema(aI)) {
              if (!this.uniqueRefIds.has(AI)) {
                const II = KI[XI.REPLACE];
                if (II)
                  for (let LI = II.length - 1; LI >= 0; LI--) try {
                    II[LI]()
                  } catch (aX) {
                    console.error(aX)
                  }
              }
              const II = KI[eI.field];
              if (II)
                for (let LI = II.length - 1; LI >= 0; LI--) try {
                  II[LI](eI.value, eI.previousValue)
                } catch (aX) {
                  console.error(aX)
                }
            } else {
              const II = eI.dynamicIndex ?? eI.field;
              if ((eI.op & XI.DELETE) === XI.DELETE) {
                if (void 0 !== eI.previousValue) {
                  const LI = KI[XI.DELETE];
                  if (LI)
                    for (let AI = LI.length - 1; AI >= 0; AI--) try {
                      LI[AI](eI.previousValue, II)
                    } catch (aX) {
                      console.error(aX)
                    }
                }
                if ((eI.op & XI.ADD) === XI.ADD) {
                  const LI = KI[XI.ADD];
                  if (LI)
                    for (let AI = LI.length - 1; AI >= 0; AI--) try {
                      LI[AI](eI.value, II)
                    } catch (aX) {
                      console.error(aX)
                    }
                }
              } else if ((eI.op & XI.ADD) === XI.ADD && eI.previousValue !== eI.value) {
                const LI = KI[XI.ADD];
                if (LI)
                  for (let AI = LI.length - 1; AI >= 0; AI--) try {
                    LI[AI](eI.value, II)
                  } catch (aX) {
                    console.error(aX)
                  }
              }
              if (eI.value !== eI.previousValue) {
                const LI = KI[XI.REPLACE];
                if (LI)
                  for (let AI = LI.length - 1; AI >= 0; AI--) try {
                    LI[AI](II, eI.value)
                  } catch (aX) {
                    console.error(aX)
                  }
              }
            }
            this.uniqueRefIds.add(AI)
          }
        }
        this.isTriggering = !1
      }
    }
    const eX = {
      get(II) {
        if (II instanceof tA) return new LX(II);
        if ("ny" in II.iJ) return new LX(II.iJ.ny);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(II) {
        if (II instanceof tA) return oA(II);
        if ("ny" in II.iJ) return oA(II.iJ.ny);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (II, LI) => IX(II, LI)
    };
    class AX {
      _free = [];
      _factory;
      _maxSize;
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = II, this._maxSize = LI.maxSize ?? 1 / 0;
        const eI = LI.preallocate ?? 0;
        for (let AI = 0; AI < eI; AI++) this._free.push(II())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(II) {
        FA.reset(II), this._free.length < this._maxSize && this._free.push(II)
      }
      get size() {
        return this._free.length
      }
    }

    function XX(II) {
      return new AX((() => new II), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    CL("map", {
      constructor: XA
    }), CL("array", {
      constructor: eA
    }), CL("set", {
      constructor: KA
    }), CL("collection", {
      constructor: aA
    })
  },
  13155: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      __addDisposableResource: () => ZI,
      __assign: () => aI,
      __asyncDelegator: () => UI,
      __asyncGenerator: () => mI,
      __asyncValues: () => sI,
      __await: () => wI,
      __awaiter: () => vI,
      __classPrivateFieldGet: () => OI,
      __classPrivateFieldIn: () => NI,
      __classPrivateFieldSet: () => MI,
      __createBinding: () => JI,
      __decorate: () => SI,
      __disposeResources: () => QI,
      __esDecorate: () => GI,
      __exportStar: () => BI,
      __extends: () => XI,
      __generator: () => cI,
      __importDefault: () => DI,
      __importStar: () => nI,
      __makeTemplateObject: () => WI,
      __metadata: () => HI,
      __param: () => fI,
      __propKey: () => yI,
      __read: () => pI,
      __rest: () => KI,
      __rewriteRelativeImportExtension: () => iI,
      __runInitializers: () => uI,
      __setFunctionName: () => TI,
      __spread: () => zI,
      __spreadArray: () => CI,
      __spreadArrays: () => dI,
      __values: () => hI,
      default: () => VI
    });
    var AI = function(II, LI) {
      return AI = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(II, LI) {
        II.__proto__ = LI
      } || function(II, LI) {
        for (var eI in LI) Object.prototype.hasOwnProperty.call(LI, eI) && (II[eI] = LI[eI])
      }, AI(II, LI)
    };

    function XI(II, LI) {
      if ("function" !== typeof LI && null !== LI) throw new TypeError("Class extends value " + String(LI) + " is not a constructor or null");

      function eI() {
        this.constructor = II
      }
      AI(II, LI), II.prototype = null === LI ? Object.create(LI) : (eI.prototype = LI.prototype, new eI)
    }
    var aI = function() {
      return aI = Object.assign || function(II) {
        for (var LI, eI = 1, AI = arguments.length; eI < AI; eI++)
          for (var XI in LI = arguments[eI]) Object.prototype.hasOwnProperty.call(LI, XI) && (II[XI] = LI[XI]);
        return II
      }, aI.apply(this, arguments)
    };

    function KI(II, LI) {
      var eI = {};
      for (var AI in II) Object.prototype.hasOwnProperty.call(II, AI) && LI.indexOf(AI) < 0 && (eI[AI] = II[AI]);
      if (null != II && "function" === typeof Object.getOwnPropertySymbols) {
        var XI = 0;
        for (AI = Object.getOwnPropertySymbols(II); XI < AI.length; XI++) LI.indexOf(AI[XI]) < 0 && Object.prototype.propertyIsEnumerable.call(II, AI[XI]) && (eI[AI[XI]] = II[AI[XI]])
      }
      return eI
    }

    function SI(II, LI, eI, AI) {
      var XI, aI = arguments.length,
        KI = aI < 3 ? LI : null === AI ? AI = Object.getOwnPropertyDescriptor(LI, eI) : AI;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) KI = Reflect.decorate(II, LI, eI, AI);
      else
        for (var SI = II.length - 1; SI >= 0; SI--)(XI = II[SI]) && (KI = (aI < 3 ? XI(KI) : aI > 3 ? XI(LI, eI, KI) : XI(LI, eI)) || KI);
      return aI > 3 && KI && Object.defineProperty(LI, eI, KI), KI
    }

    function fI(II, LI) {
      return function(eI, AI) {
        LI(eI, AI, II)
      }
    }

    function GI(II, LI, eI, AI, XI, aI) {
      function KI(II) {
        if (void 0 !== II && "function" !== typeof II) throw new TypeError("Function expected");
        return II
      }
      for (var SI, fI = AI.kind, GI = "getter" === fI ? "get" : "setter" === fI ? "set" : "value", uI = !LI && II ? AI.static ? II : II.prototype : null, yI = LI || (uI ? Object.getOwnPropertyDescriptor(uI, AI.name) : {}), TI = !1, HI = eI.length - 1; HI >= 0; HI--) {
        var vI = {};
        for (var cI in AI) vI[cI] = "access" === cI ? {} : AI[cI];
        for (var cI in AI.access) vI.access[cI] = AI.access[cI];
        vI.addInitializer = function(II) {
          if (TI) throw new TypeError("Cannot add initializers after decoration has completed");
          aI.push(KI(II || null))
        };
        var JI = (0, eI[HI])("accessor" === fI ? {
          get: yI.get,
          set: yI.set
        } : yI[GI], vI);
        if ("accessor" === fI) {
          if (void 0 === JI) continue;
          if (null === JI || "object" !== typeof JI) throw new TypeError("Object expected");
          (SI = KI(JI.get)) && (yI.get = SI), (SI = KI(JI.set)) && (yI.set = SI), (SI = KI(JI.init)) && XI.unshift(SI)
        } else(SI = KI(JI)) && ("field" === fI ? XI.unshift(SI) : yI[GI] = SI)
      }
      uI && Object.defineProperty(uI, AI.name, yI), TI = !0
    }

    function uI(II, LI, eI) {
      for (var AI = arguments.length > 2, XI = 0; XI < LI.length; XI++) eI = AI ? LI[XI].call(II, eI) : LI[XI].call(II);
      return AI ? eI : void 0
    }

    function yI(II) {
      return "symbol" === typeof II ? II : "".concat(II)
    }

    function TI(II, LI, eI) {
      return "symbol" === typeof LI && (LI = LI.description ? "[".concat(LI.description, "]") : ""), Object.defineProperty(II, "name", {
        configurable: !0,
        value: eI ? "".concat(eI, " ", LI) : LI
      })
    }

    function HI(II, LI) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(II, LI)
    }

    function vI(II, LI, eI, AI) {
      return new(eI || (eI = Promise))((function(XI, aI) {
        function KI(II) {
          try {
            fI(AI.next(II))
          } catch (LI) {
            aI(LI)
          }
        }

        function SI(II) {
          try {
            fI(AI.throw(II))
          } catch (LI) {
            aI(LI)
          }
        }

        function fI(II) {
          var LI;
          II.done ? XI(II.value) : (LI = II.value, LI instanceof eI ? LI : new eI((function(II) {
            II(LI)
          }))).then(KI, SI)
        }
        fI((AI = AI.apply(II, LI || [])).next())
      }))
    }

    function cI(II, LI) {
      var eI, AI, XI, aI = {
          label: 0,
          sent: function() {
            if (1 & XI[0]) throw XI[1];
            return XI[1]
          },
          trys: [],
          ops: []
        },
        KI = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return KI.next = SI(0), KI.throw = SI(1), KI.return = SI(2), "function" === typeof Symbol && (KI[Symbol.iterator] = function() {
        return this
      }), KI;

      function SI(SI) {
        return function(fI) {
          return function(SI) {
            if (eI) throw new TypeError("Generator is already executing.");
            for (; KI && (KI = 0, SI[0] && (aI = 0)), aI;) try {
              if (eI = 1, AI && (XI = 2 & SI[0] ? AI.return : SI[0] ? AI.throw || ((XI = AI.return) && XI.call(AI), 0) : AI.next) && !(XI = XI.call(AI, SI[1])).done) return XI;
              switch (AI = 0, XI && (SI = [2 & SI[0], XI.value]), SI[0]) {
                case 0:
                case 1:
                  XI = SI;
                  break;
                case 4:
                  return aI.label++, {
                    value: SI[1],
                    done: !1
                  };
                case 5:
                  aI.label++, AI = SI[1], SI = [0];
                  continue;
                case 7:
                  SI = aI.ops.pop(), aI.trys.pop();
                  continue;
                default:
                  if (!(XI = (XI = aI.trys).length > 0 && XI[XI.length - 1]) && (6 === SI[0] || 2 === SI[0])) {
                    aI = 0;
                    continue
                  }
                  if (3 === SI[0] && (!XI || SI[1] > XI[0] && SI[1] < XI[3])) {
                    aI.label = SI[1];
                    break
                  }
                  if (6 === SI[0] && aI.label < XI[1]) {
                    aI.label = XI[1], XI = SI;
                    break
                  }
                  if (XI && aI.label < XI[2]) {
                    aI.label = XI[2], aI.ops.push(SI);
                    break
                  }
                  XI[2] && aI.ops.pop(), aI.trys.pop();
                  continue
              }
              SI = LI.call(II, aI)
            } catch (fI) {
              SI = [6, fI], AI = 0
            } finally {
              eI = XI = 0
            }
            if (5 & SI[0]) throw SI[1];
            return {
              value: SI[0] ? SI[1] : void 0,
              done: !0
            }
          }([SI, fI])
        }
      }
    }
    var JI = Object.create ? function(II, LI, eI, AI) {
      void 0 === AI && (AI = eI);
      var XI = Object.getOwnPropertyDescriptor(LI, eI);
      XI && !("get" in XI ? !LI.__esModule : XI.writable || XI.configurable) || (XI = {
        enumerable: !0,
        get: function() {
          return LI[eI]
        }
      }), Object.defineProperty(II, AI, XI)
    } : function(II, LI, eI, AI) {
      void 0 === AI && (AI = eI), II[AI] = LI[eI]
    };

    function BI(II, LI) {
      for (var eI in II) "default" === eI || Object.prototype.hasOwnProperty.call(LI, eI) || JI(LI, II, eI)
    }

    function hI(II) {
      var LI = "function" === typeof Symbol && Symbol.iterator,
        eI = LI && II[LI],
        AI = 0;
      if (eI) return eI.call(II);
      if (II && "number" === typeof II.length) return {
        next: function() {
          return II && AI >= II.length && (II = void 0), {
            value: II && II[AI++],
            done: !II
          }
        }
      };
      throw new TypeError(LI ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function pI(II, LI) {
      var eI = "function" === typeof Symbol && II[Symbol.iterator];
      if (!eI) return II;
      var AI, XI, aI = eI.call(II),
        KI = [];
      try {
        for (;
          (void 0 === LI || LI-- > 0) && !(AI = aI.next()).done;) KI.push(AI.value)
      } catch (SI) {
        XI = {
          error: SI
        }
      } finally {
        try {
          AI && !AI.done && (eI = aI.return) && eI.call(aI)
        } finally {
          if (XI) throw XI.error
        }
      }
      return KI
    }

    function zI() {
      for (var II = [], LI = 0; LI < arguments.length; LI++) II = II.concat(pI(arguments[LI]));
      return II
    }

    function dI() {
      for (var II = 0, LI = 0, eI = arguments.length; LI < eI; LI++) II += arguments[LI].length;
      var AI = Array(II),
        XI = 0;
      for (LI = 0; LI < eI; LI++)
        for (var aI = arguments[LI], KI = 0, SI = aI.length; KI < SI; KI++, XI++) AI[XI] = aI[KI];
      return AI
    }

    function CI(II, LI, eI) {
      if (eI || 2 === arguments.length)
        for (var AI, XI = 0, aI = LI.length; XI < aI; XI++) !AI && XI in LI || (AI || (AI = Array.prototype.slice.call(LI, 0, XI)), AI[XI] = LI[XI]);
      return II.concat(AI || Array.prototype.slice.call(LI))
    }

    function wI(II) {
      return this instanceof wI ? (this.v = II, this) : new wI(II)
    }

    function mI(II, LI, eI) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var AI, XI = eI.apply(II, LI || []),
        aI = [];
      return AI = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), KI("next"), KI("throw"), KI("return", (function(II) {
        return function(LI) {
          return Promise.resolve(LI).then(II, GI)
        }
      })), AI[Symbol.asyncIterator] = function() {
        return this
      }, AI;

      function KI(II, LI) {
        XI[II] && (AI[II] = function(LI) {
          return new Promise((function(eI, AI) {
            aI.push([II, LI, eI, AI]) > 1 || SI(II, LI)
          }))
        }, LI && (AI[II] = LI(AI[II])))
      }

      function SI(II, LI) {
        try {
          (eI = XI[II](LI)).value instanceof wI ? Promise.resolve(eI.value.v).then(fI, GI) : uI(aI[0][2], eI)
        } catch (AI) {
          uI(aI[0][3], AI)
        }
        var eI
      }

      function fI(II) {
        SI("next", II)
      }

      function GI(II) {
        SI("throw", II)
      }

      function uI(II, LI) {
        II(LI), aI.shift(), aI.length && SI(aI[0][0], aI[0][1])
      }
    }

    function UI(II) {
      var LI, eI;
      return LI = {}, AI("next"), AI("throw", (function(II) {
        throw II
      })), AI("return"), LI[Symbol.iterator] = function() {
        return this
      }, LI;

      function AI(AI, XI) {
        LI[AI] = II[AI] ? function(LI) {
          return (eI = !eI) ? {
            value: wI(II[AI](LI)),
            done: !1
          } : XI ? XI(LI) : LI
        } : XI
      }
    }

    function sI(II) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var LI, eI = II[Symbol.asyncIterator];
      return eI ? eI.call(II) : (II = hI(II), LI = {}, AI("next"), AI("throw"), AI("return"), LI[Symbol.asyncIterator] = function() {
        return this
      }, LI);

      function AI(eI) {
        LI[eI] = II[eI] && function(LI) {
          return new Promise((function(AI, XI) {
            (function(II, LI, eI, AI) {
              Promise.resolve(AI).then((function(LI) {
                II({
                  value: LI,
                  done: eI
                })
              }), LI)
            })(AI, XI, (LI = II[eI](LI)).done, LI.value)
          }))
        }
      }
    }

    function WI(II, LI) {
      return Object.defineProperty ? Object.defineProperty(II, "raw", {
        value: LI
      }) : II.raw = LI, II
    }
    var FI = Object.create ? function(II, LI) {
        Object.defineProperty(II, "default", {
          enumerable: !0,
          value: LI
        })
      } : function(II, LI) {
        II.default = LI
      },
      lI = function(II) {
        return lI = Object.getOwnPropertyNames || function(II) {
          var LI = [];
          for (var eI in II) Object.prototype.hasOwnProperty.call(II, eI) && (LI[LI.length] = eI);
          return LI
        }, lI(II)
      };

    function nI(II) {
      if (II && II.__esModule) return II;
      var LI = {};
      if (null != II)
        for (var eI = lI(II), AI = 0; AI < eI.length; AI++) "default" !== eI[AI] && JI(LI, II, eI[AI]);
      return FI(LI, II), LI
    }

    function DI(II) {
      return II && II.__esModule ? II : {
        default: II
      }
    }

    function OI(II, LI, eI, AI) {
      if ("a" === eI && !AI) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof LI ? II !== LI || !AI : !LI.has(II)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === eI ? AI : "a" === eI ? AI.call(II) : AI ? AI.value : LI.get(II)
    }

    function MI(II, LI, eI, AI, XI) {
      if ("m" === AI) throw new TypeError("Private method is not writable");
      if ("a" === AI && !XI) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof LI ? II !== LI || !XI : !LI.has(II)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === AI ? XI.call(II, eI) : XI ? XI.value = eI : LI.set(II, eI), eI
    }

    function NI(II, LI) {
      if (null === LI || "object" !== typeof LI && "function" !== typeof LI) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof II ? LI === II : II.has(LI)
    }

    function ZI(II, LI, eI) {
      if (null !== LI && void 0 !== LI) {
        if ("object" !== typeof LI && "function" !== typeof LI) throw new TypeError("Object expected.");
        var AI, XI;
        if (eI) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          AI = LI[Symbol.asyncDispose]
        }
        if (void 0 === AI) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          AI = LI[Symbol.dispose], eI && (XI = AI)
        }
        if ("function" !== typeof AI) throw new TypeError("Object not disposable.");
        XI && (AI = function() {
          try {
            XI.call(this)
          } catch (II) {
            return Promise.reject(II)
          }
        }), II.stack.push({
          value: LI,
          dispose: AI,
          async: eI
        })
      } else eI && II.stack.push({
        async: !0
      });
      return LI
    }
    var jI = "function" === typeof SuppressedError ? SuppressedError : function(II, LI, eI) {
      var AI = new Error(eI);
      return AI.name = "SuppressedError", AI.error = II, AI.suppressed = LI, AI
    };

    function QI(II) {
      function LI(LI) {
        II.error = II.hasError ? new jI(LI, II.error, "An error was suppressed during disposal.") : LI, II.hasError = !0
      }
      var eI, AI = 0;
      return function XI() {
        for (; eI = II.stack.pop();) try {
          if (!eI.async && 1 === AI) return AI = 0, II.stack.push(eI), Promise.resolve().then(XI);
          if (eI.dispose) {
            var aI = eI.dispose.call(eI.value);
            if (eI.async) return AI |= 2, Promise.resolve(aI).then(XI, (function(II) {
              return LI(II), XI()
            }))
          } else AI |= 1
        } catch (KI) {
          LI(KI)
        }
        if (1 === AI) return II.hasError ? Promise.reject(II.error) : Promise.resolve();
        if (II.hasError) throw II.error
      }()
    }

    function iI(II, LI) {
      return "string" === typeof II && /^\.\.?\//.test(II) ? II.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(II, eI, AI, XI, aI) {
        return eI ? LI ? ".jsx" : ".js" : !AI || XI && aI ? AI + XI + "." + aI.toLowerCase() + "js" : II
      })) : II
    }
    const VI = {
      __extends: XI,
      __assign: aI,
      __rest: KI,
      __decorate: SI,
      __param: fI,
      __esDecorate: GI,
      __runInitializers: uI,
      __propKey: yI,
      __setFunctionName: TI,
      __metadata: HI,
      __awaiter: vI,
      __generator: cI,
      __createBinding: JI,
      __exportStar: BI,
      __values: hI,
      __read: pI,
      __spread: zI,
      __spreadArrays: dI,
      __spreadArray: CI,
      __await: wI,
      __asyncGenerator: mI,
      __asyncDelegator: UI,
      __asyncValues: sI,
      __makeTemplateObject: WI,
      __importStar: nI,
      __importDefault: DI,
      __classPrivateFieldGet: OI,
      __classPrivateFieldSet: MI,
      __classPrivateFieldIn: NI,
      __addDisposableResource: ZI,
      __disposeResources: QI,
      __rewriteRelativeImportExtension: iI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);