export const id = 257;
export const ids = [257];
export const modules = {
  13453: (kk, mk) => {
    mk.discordURLBuilder = function(kk) {
      var mk;
      const Gk = (null === (mk = null === window || void 0 === window ? void 0 : window.location) || void 0 === mk ? void 0 : mk.hostname) || "localhost",
        Qk = kk.hostname.split("."),
        hk = !kk.hostname.includes("trycloudflare.com") && !kk.hostname.includes("discordsays.com") && Qk.length > 2 ? `/${Qk[0]}` : "";
      return kk.pathname.startsWith("/.proxy") ? `${kk.protocol}//${Gk}${hk}${kk.pathname}${kk.search}` : `${kk.protocol}//${Gk}/.proxy/colyseus${hk}${kk.pathname}${kk.search}`
    }
  },
  13442: (kk, mk, Gk) => {
    var Qk, hk, ck, xk, Hk = Gk(13351),
      Jk = Gk(13446),
      dk = Gk(13406);
    Qk = new WeakMap, hk = new WeakMap, ck = new WeakMap, xk = new WeakMap, mk.Auth = class {
      constructor(kk) {
        this.http = kk, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, Qk.set(this, !1), hk.set(this, void 0), ck.set(this, void 0), xk.set(this, dk.createNanoEvents()), Jk.getItem(this.settings.key, (kk => this.token = kk))
      }
      set token(kk) {
        this.http.authToken = kk
      }
      get token() {
        return this.http.authToken
      }
      onChange(kk) {
        const mk = Hk.__classPrivateFieldGet(this, xk, "f").on("change", kk);
        return Hk.__classPrivateFieldGet(this, Qk, "f") || Hk.__classPrivateFieldSet(this, hk, new Promise(((kk, mk) => {
          this.getUserData().then((kk => {
            this.emitChange(Object.assign(Object.assign({}, kk), {
              token: this.token
            }))
          })).catch((kk => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            kk()
          }))
        })), "f"), Hk.__classPrivateFieldSet(this, Qk, !0, "f"), mk
      }
      getUserData() {
        return Hk.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(kk, mk, Gk) {
        return Hk.__awaiter(this, void 0, void 0, (function*() {
          const Qk = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: kk,
              password: mk,
              options: Gk
            }
          })).data;
          return this.emitChange(Qk), Qk
        }))
      }
      signInWithEmailAndPassword(kk, mk) {
        return Hk.__awaiter(this, void 0, void 0, (function*() {
          const Gk = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: kk,
              password: mk
            }
          })).data;
          return this.emitChange(Gk), Gk
        }))
      }
      signInAnonymously(kk) {
        return Hk.__awaiter(this, void 0, void 0, (function*() {
          const mk = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: kk
            }
          })).data;
          return this.emitChange(mk), mk
        }))
      }
      sendPasswordResetEmail(kk) {
        return Hk.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: kk
            }
          })).data
        }))
      }
      signInWithProvider(kk) {
        return Hk.__awaiter(this, arguments, void 0, (function*(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((Gk, Qk) => {
            const hk = mk.width || 480,
              xk = mk.height || 768,
              Jk = this.token ? `?token=${this.token}` : "",
              dk = `Login with ${kk[0].toUpperCase()+kk.substring(1)}`,
              Zk = this.http.client.getHttpEndpoint(`${mk.prefix||`${this.settings.path}/provider`}/${kk}${Jk}`),
              jk = screen.width / 2 - hk / 2,
              Mk = screen.height / 2 - xk / 2;
            Hk.__classPrivateFieldSet(this, ck, window.open(Zk, dk, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + hk + ", height=" + xk + ", top=" + Mk + ", left=" + jk), "f");
            const nk = kk => {
                void 0 === kk.data.user && void 0 === kk.data.token || (clearInterval(ek), Hk.__classPrivateFieldGet(this, ck, "f").close(), Hk.__classPrivateFieldSet(this, ck, void 0, "f"), window.removeEventListener("message", nk), void 0 !== kk.data.error ? Qk(kk.data.error) : (Gk(kk.data), this.emitChange(kk.data)))
              },
              ek = setInterval((() => {
                Hk.__classPrivateFieldGet(this, ck, "f") && !Hk.__classPrivateFieldGet(this, ck, "f").closed || (Hk.__classPrivateFieldSet(this, ck, void 0, "f"), Qk("Nm"), window.removeEventListener("message", nk))
              }), 200);
            window.addEventListener("message", nk)
          }))
        }))
      }
      signOut() {
        return Hk.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(kk) {
        void 0 !== kk.token && (this.token = kk.token, null === kk.token ? Jk.removeItem(this.settings.key) : Jk.setItem(this.settings.key, kk.token)), Hk.__classPrivateFieldGet(this, xk, "f").emit("change", kk)
      }
    }
  },
  13342: (kk, mk, Gk) => {
    var Qk, hk = Gk(13351),
      ck = Gk(13354),
      xk = Gk(13356),
      Hk = Gk(13429),
      Jk = Gk(13442),
      dk = Gk(13453);
    class Zk extends Error {
      constructor(kk, mk) {
        super(kk), this.code = mk, this.name = "MatchMakeError", Object.setPrototypeOf(this, Zk.prototype)
      }
    }
    const jk = "undefined" !== typeof window && "undefined" !== typeof(null === (Qk = null === window || void 0 === window ? void 0 : window.location) || void 0 === Qk ? void 0 : Qk.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class Mk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jk,
          mk = arguments.length > 1 ? arguments[1] : void 0;
        var Gk, Qk;
        if ("string" === typeof kk) {
          const mk = kk.startsWith("/") ? new URL(kk, jk) : new URL(kk),
            Gk = "https:" === mk.protocol || "wss:" === mk.protocol,
            Qk = Number(mk.port || (Gk ? 443 : 80));
          this.settings = {
            hostname: mk.hostname,
            pathname: mk.pathname,
            port: Qk,
            secure: Gk,
            searchParams: mk.searchParams.toString() || void 0
          }
        } else void 0 === kk.port && (kk.port = kk.secure ? 443 : 80), void 0 === kk.pathname && (kk.pathname = ""), this.settings = kk;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new Hk.HTTP(this, (null === mk || void 0 === mk ? void 0 : mk.headers) || {}), this.auth = new Jk.Auth(this.http), this.urlBuilder = null === mk || void 0 === mk ? void 0 : mk.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (Qk = null === (Gk = null === window || void 0 === window ? void 0 : window.location) || void 0 === Gk ? void 0 : Gk.hostname) || void 0 === Qk ? void 0 : Qk.includes("discordsays.com")) && (this.urlBuilder = dk.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(kk) {
        return hk.__awaiter(this, arguments, void 0, (function*(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Gk = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", kk, mk, Gk)
        }))
      }
      create(kk) {
        return hk.__awaiter(this, arguments, void 0, (function*(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Gk = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", kk, mk, Gk)
        }))
      }
      join(kk) {
        return hk.__awaiter(this, arguments, void 0, (function*(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Gk = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", kk, mk, Gk)
        }))
      }
      joinById(kk) {
        return hk.__awaiter(this, arguments, void 0, (function*(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Gk = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", kk, mk, Gk)
        }))
      }
      reconnect(kk, mk) {
        return hk.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof kk && "string" === typeof mk) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [Gk, Qk] = kk.split(":");
          if (!Gk || !Qk) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", Gk, {
            reconnectionToken: Qk
          }, mk)
        }))
      }
      consumeSeatReservation(kk, mk, Gk) {
        return hk.__awaiter(this, void 0, void 0, (function*() {
          const Qk = this.createRoom(kk.room.name, mk);
          Qk.roomId = kk.room.roomId, Qk.sessionId = kk.sessionId;
          const xk = {
            sessionId: Qk.sessionId
          };
          kk.reconnectionToken && (xk.reconnectionToken = kk.reconnectionToken);
          const Hk = Gk || Qk;
          return Qk.connect(this.buildEndpoint(kk.room, xk, kk.protocol), kk.devMode && (() => hk.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${Qk.roomId}'...`);
            let Gk = 0;
            const ck = () => hk.__awaiter(this, void 0, void 0, (function*() {
              Gk++;
              try {
                yield this.consumeSeatReservation(kk, mk, Hk), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${Qk.roomId}'`)
              } catch (hk) {
                Gk < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${Gk} out of 8)`), setTimeout(ck, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(ck, 2e3)
          }))), Hk, kk, this.http.headers), new Promise(((kk, mk) => {
            const Gk = (kk, Gk) => mk(new ck.ServerError(kk, Gk));
            Hk.onError.once(Gk), Hk.onJoin.once((() => {
              Hk.onError.remove(Gk), setTimeout((() => {
                try {
                  const kk = [128, 133, 253, 99, 188, 98, 202, 90, 223, 124, 30, 245, 134, 175, 161, 134, 183, 140, 171, 37];
                  kk && Hk.gI(128, new Uint8Array(kk))
                } catch {}
              }), 3e3), kk(Hk)
            }))
          }))
        }))
      }
      createMatchMakeRequest(kk, mk) {
        return hk.__awaiter(this, arguments, void 0, (function*(kk, mk) {
          let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            Qk = arguments.length > 3 ? arguments[3] : void 0,
            hk = arguments.length > 4 ? arguments[4] : void 0;
          const ck = (yield this.http.post(`matchmake/${kk}/${mk}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(Gk)
          })).data;
          if (ck.error) throw new Zk(ck.error, ck.code);
          return "reconnect" === kk && (ck.reconnectionToken = Gk.reconnectionToken), yield this.consumeSeatReservation(ck, Qk, hk)
        }))
      }
      createRoom(kk, mk) {
        return new xk.ee(kk, mk)
      }
      buildEndpoint(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          Qk = this.settings.searchParams || "";
        this.http.authToken && (mk._authToken = this.http.authToken);
        for (const xk in mk) mk.hasOwnProperty(xk) && (Qk += (Qk ? "&" : "") + `${xk}=${mk[xk]}`);
        "h3" === Gk && (Gk = "http");
        let hk = this.settings.secure ? `${Gk}s://` : `${Gk}://`;
        kk.publicAddress ? hk += `${kk.publicAddress}` : hk += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const ck = `${hk}/${kk.processId}/${kk.roomId}?${Qk}`;
        return this.urlBuilder ? this.urlBuilder(new URL(ck)) : ck
      }
      getHttpEndpoint() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const mk = kk.startsWith("/") ? kk : `/${kk}`;
        let Gk = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${mk}`;
        return this.settings.searchParams && (Gk += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(Gk)) : Gk
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    Mk.VERSION = "0.16.22", mk.Client = Mk, mk.MatchMakeError = Zk
  },
  13359: (kk, mk, Gk) => {
    var Qk = Gk(13364),
      hk = Gk(13377);
    mk.Connection = class {
      constructor(kk) {
        if (this.events = {}, "h3" === kk) this.transport = new Qk.H3TransportTransport(this.events);
        else this.transport = new hk.WebSocketTransport(this.events)
      }
      connect(kk, mk) {
        this.transport.connect.call(this.transport, kk, mk)
      }
      send(kk) {
        this.transport.send(kk)
      }
      sendUnreliable(kk) {
        this.transport.sendUnreliable(kk)
      }
      close(kk, mk) {
        this.transport.close(kk, mk)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  13429: (kk, mk, Gk) => {
    var Qk = Gk(13354);

    function hk(kk) {
      var mk = Object.create(null);
      return kk && Object.keys(kk).forEach((function(Gk) {
        if ("default" !== Gk) {
          var Qk = Object.getOwnPropertyDescriptor(kk, Gk);
          Object.defineProperty(mk, Gk, Qk.get ? Qk : {
            enumerable: !0,
            get: function() {
              return kk[Gk]
            }
          })
        }
      })), mk.default = kk, Object.freeze(mk)
    }
    var ck = hk(Gk(13438));
    mk.HTTP = class {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = kk, this.headers = mk
      }
      get(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", kk, mk)
      }
      post(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", kk, mk)
      }
      del(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", kk, mk)
      }
      put(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", kk, mk)
      }
      request(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return ck[kk](this.client.getHttpEndpoint(mk), this.getOptions(Gk)).catch((kk => {
          var mk;
          if (kk.aborted) throw new Qk.AbortError("Request aborted");
          const Gk = kk.statusCode,
            hk = (null === (mk = kk.data) || void 0 === mk ? void 0 : mk.error) || kk.statusMessage || kk.message;
          if (!Gk && !hk) throw kk;
          throw new Qk.ServerError(Gk, hk)
        }))
      }
      getOptions(kk) {
        return kk.headers = Object.assign({}, this.headers, kk.headers), this.authToken && (kk.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (kk.withCredentials = !0), kk
      }
    }
  },
  13391: (kk, mk) => {
    var Gk, Qk;
    mk.Protocol = void 0, (Gk = mk.Protocol || (mk.Protocol = {}))[Gk.HANDSHAKE = 9] = "HANDSHAKE", Gk[Gk.JOIN_ROOM = 10] = "JOIN_ROOM", Gk[Gk.ERROR = 11] = "ERROR", Gk[Gk.LEAVE_ROOM = 12] = "LEAVE_ROOM", Gk[Gk.ROOM_DATA = 13] = "ROOM_DATA", Gk[Gk.ROOM_STATE = 14] = "ROOM_STATE", Gk[Gk.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", Gk[Gk.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", Gk[Gk.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", mk.ErrorCode = void 0, (Qk = mk.ErrorCode || (mk.ErrorCode = {}))[Qk.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", Qk[Qk.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", Qk[Qk.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", Qk[Qk.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", Qk[Qk.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", Qk[Qk.AUTH_FAILED = 4215] = "AUTH_FAILED", Qk[Qk.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  13356: (kk, mk, Gk) => {
    var Qk = Gk(13359),
      hk = Gk(13391),
      ck = Gk(13398),
      xk = Gk(13406),
      Hk = Gk(13414),
      Jk = Gk(13370),
      dk = Gk(13423),
      Zk = Gk(13354),
      jk = Gk(13427);
    class Mk {
      constructor(kk, mk) {
        this.onStateChange = Hk.createSignal(), this.onError = Hk.createSignal(), this.rC = Hk.createSignal(), this.onJoin = Hk.createSignal(), this.hasJoined = !1, this.onMessageHandlers = xk.createNanoEvents(), this.roomId = null, this.name = kk, this.packr = new jk.Packr, this.packr.encode(void 0), mk && (this.WU = new(ck.getSerializer("schema")), this.rootSchema = mk, this.WU.state = new mk), this.onError(((kk, mk) => {
          var Gk;
          return null === (Gk = console.warn) || void 0 === Gk ? void 0 : Gk.call(console, `colyseus.js - onError => (${kk}) ${mk}`)
        })), this.rC((() => this.PM()))
      }
      connect(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          hk = arguments.length > 3 ? arguments[3] : void 0,
          ck = arguments.length > 4 ? arguments[4] : void 0;
        const xk = new Qk.Connection(hk.protocol);
        if (Gk.connection = xk, xk.events.onmessage = Mk.prototype.onMessageCallback.bind(Gk), xk.events.onclose = function(kk) {
            var Qk;
            if (!Gk.hasJoined) return null === (Qk = console.warn) || void 0 === Qk || Qk.call(console, `Room connection was closed unexpectedly (${kk.code}): ${kk.reason}`), void Gk.onError.invoke(kk.code, kk.reason);
            kk.code === Zk.CloseCode.DEVMODE_RESTART && mk ? mk() : (Gk.rC.invoke(kk.code, kk.reason), Gk.destroy())
          }, xk.events.onerror = function(kk) {
            var mk;
            null === (mk = console.warn) || void 0 === mk || mk.call(console, `Room, onError (${kk.code}): ${kk.reason}`), Gk.onError.invoke(kk.code, kk.reason)
          }, "h3" === hk.protocol) {
          const mk = new URL(kk);
          xk.connect(mk.origin, hk)
        } else xk.connect(kk, ck)
      }
      leave() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((mk => {
          this.rC((kk => mk(kk))), this.connection ? kk ? (this.packr.buffer[0] = hk.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.rC.invoke(Zk.CloseCode.CONSENTED)
        }))
      }
      oM(kk, mk) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(kk), mk)
      }
      send(kk, mk) {
        const Gk = {
          offset: 1
        };
        this.packr.buffer[0] = hk.Protocol.ROOM_DATA, "string" === typeof kk ? Jk.encode.string(this.packr.buffer, kk, Gk) : Jk.encode.number(this.packr.buffer, kk, Gk), this.packr.position = 0;
        const Qk = void 0 !== mk ? this.packr.pack(mk, 2048 + Gk.offset) : this.packr.buffer.subarray(0, Gk.offset);
        this.connection.send(Qk)
      }
      sendUnreliable(kk, mk) {
        const Gk = {
          offset: 1
        };
        this.packr.buffer[0] = hk.Protocol.ROOM_DATA, "string" === typeof kk ? Jk.encode.string(this.packr.buffer, kk, Gk) : Jk.encode.number(this.packr.buffer, kk, Gk), this.packr.position = 0;
        const Qk = void 0 !== mk ? this.packr.pack(mk, 2048 + Gk.offset) : this.packr.buffer.subarray(0, Gk.offset);
        this.connection.sendUnreliable(Qk)
      }
      gI(kk, mk) {
        const Gk = {
          offset: 1
        };
        if (this.packr.buffer[0] = hk.Protocol.ROOM_DATA_BYTES, "string" === typeof kk ? Jk.encode.string(this.packr.buffer, kk, Gk) : Jk.encode.number(this.packr.buffer, kk, Gk), mk.byteLength + Gk.offset > this.packr.buffer.byteLength) {
          const kk = new Uint8Array(Gk.offset + mk.byteLength);
          kk.set(this.packr.buffer), this.packr.useBuffer(kk)
        }
        this.packr.buffer.set(mk, Gk.offset), this.connection.send(this.packr.buffer.subarray(0, Gk.offset + mk.byteLength))
      }
      get state() {
        return this.WU.getState()
      }
      PM() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.rC.clear(), this.onMessageHandlers.events = {}, this.WU instanceof dk.aY && (this.WU.Yj.root.callbacks = {})
      }
      onMessageCallback(kk) {
        const mk = new Uint8Array(kk.data),
          Gk = {
            offset: 1
          },
          Qk = mk[0];
        if (Qk === hk.Protocol.JOIN_ROOM) {
          const kk = Jk.decode.utf8Read(mk, Gk, mk[Gk.offset++]);
          if (this.serializerId = Jk.decode.utf8Read(mk, Gk, mk[Gk.offset++]), !this.WU) {
            const kk = ck.getSerializer(this.serializerId);
            this.WU = new kk
          }
          mk.byteLength > Gk.offset && this.WU.handshake && this.WU.handshake(mk, Gk), this.reconnectionToken = `${this.roomId}:${kk}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = hk.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (Qk === hk.Protocol.ERROR) {
          const kk = Jk.decode.number(mk, Gk),
            Qk = Jk.decode.string(mk, Gk);
          this.onError.invoke(kk, Qk)
        } else if (Qk === hk.Protocol.LEAVE_ROOM) this.leave();
        else if (Qk === hk.Protocol.ROOM_STATE) this.WU.setState(mk, Gk), this.onStateChange.invoke(this.WU.getState());
        else if (Qk === hk.Protocol.ROOM_STATE_PATCH) this.WU.patch(mk, Gk), this.onStateChange.invoke(this.WU.getState());
        else if (Qk === hk.Protocol.ROOM_DATA) {
          const kk = Jk.decode.stringCheck(mk, Gk) ? Jk.decode.string(mk, Gk) : Jk.decode.number(mk, Gk),
            Qk = mk.byteLength > Gk.offset ? jk.unpack(mk, {
              start: Gk.offset
            }) : void 0;
          this.dispatchMessage(kk, Qk)
        } else if (Qk === hk.Protocol.ROOM_DATA_BYTES) {
          const kk = Jk.decode.stringCheck(mk, Gk) ? Jk.decode.string(mk, Gk) : Jk.decode.number(mk, Gk);
          this.dispatchMessage(kk, mk.subarray(Gk.offset))
        }
      }
      dispatchMessage(kk, mk) {
        var Gk;
        const Qk = this.getMessageHandlerKey(kk);
        this.onMessageHandlers.events[Qk] ? this.onMessageHandlers.emit(Qk, mk) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", kk, mk) : null === (Gk = console.warn) || void 0 === Gk || Gk.call(console, `colyseus.js: onMessage() not registered for type '${kk}'.`)
      }
      destroy() {
        this.WU && this.WU.teardown()
      }
      getMessageHandlerKey(kk) {
        switch (typeof kk) {
          case "string":
            return kk;
          case "number":
            return `i${kk}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    mk.ee = Mk
  },
  13446: (kk, mk, Gk) => {
    var Qk = Gk(13351);
    let hk;

    function ck() {
      if (!hk) try {
        hk = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (kk) {}
      return hk || "undefined" === typeof globalThis.indexedDB || (hk = new xk), hk || (hk = {
        cache: {},
        setItem: function(kk, mk) {
          this.cache[kk] = mk
        },
        getItem: function(kk) {
          this.cache[kk]
        },
        removeItem: function(kk) {
          delete this.cache[kk]
        }
      }), hk
    }
    class xk {
      constructor() {
        this.dbPromise = new Promise((kk => {
          const mk = indexedDB.open("_colyseus_storage", 1);
          mk.onupgradeneeded = () => mk.result.createObjectStore("store"), mk.onsuccess = () => kk(mk.result)
        }))
      }
      tx(kk, mk) {
        return Qk.__awaiter(this, void 0, void 0, (function*() {
          const Gk = (yield this.dbPromise).transaction("store", kk).objectStore("store");
          return mk(Gk)
        }))
      }
      setItem(kk, mk) {
        return this.tx("readwrite", (Gk => Gk.put(mk, kk))).then()
      }
      getItem(kk) {
        return Qk.__awaiter(this, void 0, void 0, (function*() {
          const mk = yield this.tx("readonly", (mk => mk.get(kk)));
          return new Promise((kk => {
            mk.onsuccess = () => kk(mk.result)
          }))
        }))
      }
      removeItem(kk) {
        return this.tx("readwrite", (mk => mk.delete(kk))).then()
      }
    }
    mk.getItem = function(kk, mk) {
      const Gk = ck().getItem(kk);
      "undefined" !== typeof Promise && Gk instanceof Promise ? Gk.then((kk => mk(kk))) : mk(Gk)
    }, mk.removeItem = function(kk) {
      ck().removeItem(kk)
    }, mk.setItem = function(kk, mk) {
      ck().setItem(kk, mk)
    }
  },
  13406: (kk, mk) => {
    mk.createNanoEvents = () => ({
      emit(kk) {
        let mk = this.events[kk] || [];
        for (var Gk = arguments.length, Qk = new Array(Gk > 1 ? Gk - 1 : 0), hk = 1; hk < Gk; hk++) Qk[hk - 1] = arguments[hk];
        for (let ck = 0, xk = mk.length; ck < xk; ck++) mk[ck](...Qk)
      },
      events: {},
      on(kk, mk) {
        var Gk;
        return (null === (Gk = this.events[kk]) || void 0 === Gk ? void 0 : Gk.push(mk)) || (this.events[kk] = [mk]), () => {
          var Gk;
          this.events[kk] = null === (Gk = this.events[kk]) || void 0 === Gk ? void 0 : Gk.filter((kk => mk !== kk))
        }
      }
    })
  },
  13414: (kk, mk) => {
    class Gk {
      constructor() {
        this.handlers = []
      }
      register(kk) {
        return this.handlers.push(kk), this
      }
      invoke() {
        for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
        this.handlers.forEach((kk => kk.apply(this, mk)))
      }
      invokeAsync() {
        for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
        return Promise.all(this.handlers.map((kk => kk.apply(this, mk))))
      }
      remove(kk) {
        const mk = this.handlers.indexOf(kk);
        this.handlers[mk] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    mk.EventEmitter = Gk, mk.createSignal = function() {
      const kk = new Gk;

      function mk(mk) {
        return kk.register(mk, null === this)
      }
      return mk.once = mk => {
        const Gk = function() {
          for (var Qk = arguments.length, hk = new Array(Qk), ck = 0; ck < Qk; ck++) hk[ck] = arguments[ck];
          mk.apply(this, hk), kk.remove(Gk)
        };
        kk.register(Gk)
      }, mk.remove = mk => kk.remove(mk), mk.invoke = function() {
        return kk.invoke(...arguments)
      }, mk.invokeAsync = function() {
        return kk.invokeAsync(...arguments)
      }, mk.clear = () => kk.clear(), mk
    }
  },
  13354: (kk, mk) => {
    var Gk;
    mk.CloseCode = void 0, (Gk = mk.CloseCode || (mk.CloseCode = {}))[Gk.CONSENTED = 4e3] = "CONSENTED", Gk[Gk.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class Qk extends Error {
      constructor(kk, mk) {
        super(mk), this.name = "ServerError", this.code = kk
      }
    }
    class hk extends Error {
      constructor(kk) {
        super(kk), this.name = "AbortError"
      }
    }
    mk.AbortError = hk, mk.ServerError = Qk
  },
  13331: (kk, mk, Gk) => {
    Gk(13335);
    var Qk = Gk(13342),
      hk = Gk(13391),
      ck = Gk(13356),
      xk = Gk(13442),
      Hk = Gk(13354),
      Jk = Gk(13423),
      dk = Gk(13458),
      Zk = Gk(13398);
    Zk.registerSerializer("schema", Jk.aY), Zk.registerSerializer("none", dk.NoneSerializer), mk.Client = Qk.Client, mk.MatchMakeError = Qk.MatchMakeError, Object.defineProperty(mk, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return hk.ErrorCode
      }
    }), Object.defineProperty(mk, "Protocol", {
      enumerable: !0,
      get: function() {
        return hk.Protocol
      }
    }), mk.ee = ck.ee, mk.Auth = xk.Auth, mk.ServerError = Hk.ServerError, mk.aY = Jk.aY, mk.getStateCallbacks = Jk.getStateCallbacks, mk.registerSerializer = Zk.registerSerializer
  },
  13335: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = kk => null !== kk && "object" === typeof kk && kk.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  13458: (kk, mk) => {
    mk.NoneSerializer = class {
      setState(kk) {}
      getState() {
        return null
      }
      patch(kk) {}
      teardown() {}
      handshake(kk) {}
    }
  },
  13423: (kk, mk, Gk) => {
    var Qk = Gk(13370);
    mk.aY = class {
      setState(kk, mk) {
        this.Yj.decode(kk, mk)
      }
      getState() {
        return this.state
      }
      patch(kk, mk) {
        return this.Yj.decode(kk, mk)
      }
      teardown() {
        this.Yj.root.clearRefs()
      }
      handshake(kk, mk) {
        this.state ? (Qk.Reflection.decode(kk, mk), this.Yj = new Qk.Decoder(this.state)) : (this.Yj = Qk.Reflection.decode(kk, mk), this.state = this.Yj.state)
      }
    }, mk.getStateCallbacks = function(kk) {
      try {
        return Qk.getDecoderStateCallbacks(kk.WU.Yj)
      } catch (mk) {
        return
      }
    }
  },
  13398: (kk, mk) => {
    const Gk = {};
    mk.getSerializer = function(kk) {
      const mk = Gk[kk];
      if (!mk) throw new Error("missing serializer: " + kk);
      return mk
    }, mk.registerSerializer = function(kk, mk) {
      Gk[kk] = mk
    }
  },
  13364: (kk, mk, Gk) => {
    var Qk = Gk(13351),
      hk = Gk(13370);
    mk.H3TransportTransport = class {
      constructor(kk) {
        this.events = kk, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Gk = mk.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(mk.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(kk, Gk), this.wt.ready.then((kk => {
          console.log("WebTransport ready!", kk), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((kk => {
            this.reader = kk.value.readable.getReader(), this.writer = kk.value.writable.getWriter(), this.sendSeatReservation(mk.room.roomId, mk.sessionId, mk.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((kk => {
            console.error("failed to read incoming stream", kk), console.error("TODO: close the connection")
          }))
        })).catch((kk => {
          console.log("WebTransport not ready!", kk), this._close()
        })), this.wt.closed.then((kk => {
          console.log("WebTransport closed w/ success", kk), this.events.onclose({
            code: kk.closeCode,
            reason: kk.reason
          })
        })).catch((kk => {
          console.log("WebTransport closed w/ error", kk), this.events.onerror(kk), this.events.onclose({
            code: kk.closeCode,
            reason: kk.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(kk) {
        const mk = hk.encode.number(this.lengthPrefixBuffer, kk.length, {
            offset: 0
          }),
          Gk = new Uint8Array(mk + kk.length);
        Gk.set(this.lengthPrefixBuffer.subarray(0, mk), 0), Gk.set(kk, mk), this.writer.write(Gk)
      }
      sendUnreliable(kk) {
        const mk = hk.encode.number(this.lengthPrefixBuffer, kk.length, {
            offset: 0
          }),
          Gk = new Uint8Array(mk + kk.length);
        Gk.set(this.lengthPrefixBuffer.subarray(0, mk), 0), Gk.set(kk, mk), this.unreliableWriter.write(Gk)
      }
      close(kk, mk) {
        try {
          this.wt.close({
            closeCode: kk,
            reason: mk
          })
        } catch (Gk) {
          console.error(Gk)
        }
      }
      readIncomingData() {
        return Qk.__awaiter(this, void 0, void 0, (function*() {
          let kk;
          for (; this.isOpen;) {
            try {
              kk = yield this.reader.read();
              const mk = kk.value,
                Gk = {
                  offset: 0
                };
              do {
                const kk = hk.decode.number(mk, Gk);
                this.events.onmessage({
                  data: mk.subarray(Gk.offset, Gk.offset + kk)
                }), Gk.offset += kk
              } while (Gk.offset < mk.length)
            } catch (mk) {
              -1 === mk.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", mk);
              break
            }
            if (kk.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return Qk.__awaiter(this, void 0, void 0, (function*() {
          let kk;
          for (; this.isOpen;) {
            try {
              kk = yield this.unreliableReader.read();
              const mk = kk.value,
                Gk = {
                  offset: 0
                };
              do {
                const kk = hk.decode.number(mk, Gk);
                this.events.onmessage({
                  data: mk.subarray(Gk.offset, Gk.offset + kk)
                }), Gk.offset += kk
              } while (Gk.offset < mk.length)
            } catch (mk) {
              -1 === mk.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", mk);
              break
            }
            if (kk.done) break
          }
        }))
      }
      sendSeatReservation(kk, mk, Gk) {
        const Qk = {
            offset: 0
          },
          ck = [];
        hk.encode.string(ck, kk, Qk), hk.encode.string(ck, mk, Qk), Gk && hk.encode.string(ck, Gk, Qk), this.writer.write(new Uint8Array(ck).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  13377: (kk, mk, Gk) => {
    var Qk = Gk(13386);
    const hk = globalThis.WebSocket || Qk;
    mk.WebSocketTransport = class {
      constructor(kk) {
        this.events = kk
      }
      send(kk) {
        this.ws.send(kk)
      }
      sendUnreliable(kk) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(kk, mk) {
        try {
          this.ws = new hk(kk, {
            headers: mk,
            protocols: this.protocols
          })
        } catch (Gk) {
          this.ws = new hk(kk, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(kk, mk) {
        this.ws.close(kk, mk)
      }
      get isOpen() {
        return this.ws.readyState === hk.OPEN
      }
    }
  },
  13386: kk => {
    kk.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  13438: (kk, mk, Gk) => {
    function Qk(kk, mk) {
      mk.headers = kk.headers || {}, mk.statusMessage = kk.statusText, mk.statusCode = kk.status, mk.data = kk.response
    }

    function hk(kk, mk, Gk) {
      return new Promise((function(hk, ck) {
        Gk = Gk || {};
        var xk, Hk, Jk, dk = new XMLHttpRequest,
          Zk = Gk.body,
          jk = Gk.headers || {};
        for (xk in Gk.timeout && (dk.timeout = Gk.timeout), dk.ontimeout = dk.onerror = function(kk) {
            kk.timeout = "timeout" == kk.type, ck(kk)
          }, dk.onabort = function(kk) {
            kk.aborted = !0, ck(kk)
          }, dk.open(kk, mk.href || mk), dk.onload = function() {
            for (Jk = dk.getAllResponseHeaders().trim().split(/[\r\n]+/), Qk(dk, dk); Hk = Jk.shift();) Hk = Hk.split(": "), dk.headers[Hk.shift().toLowerCase()] = Hk.join(": ");
            if ((Hk = dk.headers["content-type"]) && ~Hk.indexOf("application/json")) try {
              dk.data = JSON.parse(dk.data, Gk.reviver)
            } catch (kk) {
              return Qk(dk, kk), ck(kk)
            }(dk.status >= 400 ? ck : hk)(dk)
          }, typeof FormData < "u" && Zk instanceof FormData || Zk && "object" == typeof Zk && (jk["content-type"] = "application/json", Zk = JSON.stringify(Zk)), dk.withCredentials = !!Gk.withCredentials, jk) dk.setRequestHeader(xk, jk[xk]);
        dk.send(Zk), Gk.signal && Gk.signal.addEventListener("abort", (function() {
          dk.abort()
        }))
      }))
    }
    Gk.r(mk), Gk.d(mk, {
      del: () => Jk,
      get: () => ck,
      patch: () => Hk,
      post: () => xk,
      put: () => dk,
      send: () => hk
    });
    var ck = hk.bind(hk, "GET"),
      xk = hk.bind(hk, "POST"),
      Hk = hk.bind(hk, "PATCH"),
      Jk = hk.bind(hk, "DELETE"),
      dk = hk.bind(hk, "PUT")
  },
  13427: (kk, mk, Gk) => {
    var Qk, hk, ck;
    Gk.r(mk), Gk.d(mk, {
      ALWAYS: () => ym,
      C1: () => Ck,
      DECIMAL_FIT: () => fm,
      DECIMAL_ROUND: () => Fm,
      Decoder: () => dm,
      Encoder: () => zm,
      FLOAT32_OPTIONS: () => em,
      NEVER: () => Am,
      Packr: () => Em,
      RESERVE_START_SPACE: () => kG,
      RESET_BUFFER_MODE: () => sm,
      REUSE_BUFFER_MODE: () => rm,
      Unpackr: () => Tk,
      addExtension: () => tm,
      clearSource: () => Hm,
      decode: () => nm,
      decodeIter: () => mG,
      encode: () => Vm,
      encodeIter: () => GG,
      isNativeAccelerationEnabled: () => tk,
      mapsAsObjects: () => hG,
      pack: () => Wm,
      roundFloat32: () => qm,
      unpack: () => jm,
      unpackMultiple: () => Mm,
      useRecords: () => QG
    });
    try {
      Qk = new TextDecoder
    } catch (cG) {}
    var xk = 0;
    const Hk = [];
    var Jk, dk, Zk, jk, Mk, nk = Hk,
      ek = 0,
      Xk = {},
      Uk = 0,
      gk = 0,
      lk = [],
      pk = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class qk {}
    const Ck = new qk;
    Ck.name = "MessagePack 0xC1";
    var Rk, Pk, Lk, ik = !1,
      Ik = 2;
    try {
      new Function("")
    } catch (cG) {
      Ik = 1 / 0
    }
    class Tk {
      constructor(kk) {
        kk && (!1 === kk.useRecords && void 0 === kk.mapsAsObjects && (kk.mapsAsObjects = !0), kk.sequential && !1 !== kk.trusted && (kk.trusted = !0, kk.structures || 0 == kk.useRecords || (kk.structures = [], kk.maxSharedStructures || (kk.maxSharedStructures = 0))), kk.structures ? kk.structures.sharedLength = kk.structures.length : kk.getStructures && ((kk.structures = []).uninitialized = !0, kk.structures.sharedLength = 0), kk.int64AsNumber && (kk.int64AsType = "number")), Object.assign(this, kk)
      }
      unpack(kk, mk) {
        if (hk) return xm((() => (Hm(), this ? this.unpack(kk, mk) : Tk.prototype.unpack.call(pk, kk, mk))));
        kk.buffer || kk.constructor !== ArrayBuffer || (kk = "undefined" !== typeof Buffer ? Buffer.from(kk) : new Uint8Array(kk)), "object" === typeof mk ? (ck = mk.end || kk.length, xk = mk.start || 0) : (xk = 0, ck = mk > -1 ? mk : kk.length), ek = 0, gk = 0, dk = null, nk = Hk, Zk = null, hk = kk;
        try {
          Mk = kk.dataView || (kk.dataView = new DataView(kk.buffer, kk.byteOffset, kk.byteLength))
        } catch (cG) {
          if (hk = null, kk instanceof Uint8Array) throw cG;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (kk && "object" == typeof kk ? kk.constructor.name : typeof kk))
        }
        if (this instanceof Tk) {
          if (Xk = this, this.structures) return Jk = this.structures, vk(mk);
          (!Jk || Jk.length > 0) && (Jk = [])
        } else Xk = pk, (!Jk || Jk.length > 0) && (Jk = []);
        return vk(mk)
      }
      unpackMultiple(kk, mk) {
        let Gk, Qk = 0;
        try {
          ik = !0;
          let hk = kk.length,
            ck = this ? this.unpack(kk, hk) : Zm.unpack(kk, hk);
          if (!mk) {
            for (Gk = [ck]; xk < hk;) Qk = xk, Gk.push(vk());
            return Gk
          }
          if (!1 === mk(ck, Qk, xk)) return;
          for (; xk < hk;)
            if (Qk = xk, !1 === mk(vk(), Qk, xk)) return
        } catch (cG) {
          throw cG.lastPosition = Qk, cG.values = Gk, cG
        } finally {
          ik = !1, Hm()
        }
      }
      _mergeStructures(kk, mk) {
        Pk && (kk = Pk.call(this, kk)), kk = kk || [], Object.isFrozen(kk) && (kk = kk.map((kk => kk.slice(0))));
        for (let Gk = 0, Qk = kk.length; Gk < Qk; Gk++) {
          let mk = kk[Gk];
          mk && (mk.isShared = !0, Gk >= 32 && (mk.highByte = Gk - 32 >> 5))
        }
        kk.sharedLength = kk.length;
        for (let Gk in mk || [])
          if (Gk >= 0) {
            let Qk = kk[Gk],
              hk = mk[Gk];
            hk && (Qk && ((kk.restoreStructures || (kk.restoreStructures = []))[Gk] = Qk), kk[Gk] = hk)
          } return this.structures = kk
      }
      decode(kk, mk) {
        return this.unpack(kk, mk)
      }
    }

    function vk(kk) {
      try {
        if (!Xk.trusted && !ik) {
          let kk = Jk.sharedLength || 0;
          kk < Jk.length && (Jk.length = kk)
        }
        let mk;
        if (Xk.randomAccessStructure && hk[xk] < 64 && hk[xk] >= 32 && Rk ? (mk = Rk(hk, xk, ck, Xk), hk = null, kk && kk.lazy || !mk || (mk = mk.toJSON()), xk = ck) : mk = uk(), Zk && (xk = Zk.postBundlePosition, Zk = null), ik && (Jk.restoreStructures = null), xk == ck) Jk && Jk.restoreStructures && Sk(), Jk = null, hk = null, jk && (jk = null);
        else {
          if (xk > ck) throw new Error("Unexpected end of MessagePack data");
          if (!ik) {
            let kk;
            try {
              kk = JSON.stringify(mk, ((kk, mk) => "bigint" === typeof mk ? `${mk}n` : mk)).slice(0, 100)
            } catch (cG) {
              kk = "(JSON view not available " + cG + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + kk)
          }
        }
        return mk
      } catch (cG) {
        throw Jk && Jk.restoreStructures && Sk(), Hm(), (cG instanceof RangeError || cG.message.startsWith("Unexpected end of buffer") || xk > ck) && (cG.incomplete = !0), cG
      }
    }

    function Sk() {
      for (let kk in Jk.restoreStructures) Jk[kk] = Jk.restoreStructures[kk];
      Jk.restoreStructures = null
    }

    function uk() {
      let kk = hk[xk++];
      if (kk < 160) {
        if (kk < 128) {
          if (kk < 64) return kk;
          {
            let mk = Jk[63 & kk] || Xk.getStructures && Ek()[63 & kk];
            return mk ? (mk.read || (mk.read = ak(mk, 63 & kk)), mk.read()) : kk
          }
        }
        if (kk < 144) {
          if (kk -= 128, Xk.mapsAsObjects) {
            let mk = {};
            for (let Gk = 0; Gk < kk; Gk++) {
              let kk = sk();
              "__proto__" === kk && (kk = "__proto_"), mk[kk] = uk()
            }
            return mk
          } {
            let mk = new Map;
            for (let Gk = 0; Gk < kk; Gk++) mk.set(uk(), uk());
            return mk
          }
        } {
          kk -= 144;
          let mk = new Array(kk);
          for (let Gk = 0; Gk < kk; Gk++) mk[Gk] = uk();
          return Xk.freezeData ? Object.freeze(mk) : mk
        }
      }
      if (kk < 192) {
        let mk = kk - 160;
        if (gk >= xk) return dk.slice(xk - Uk, (xk += mk) - Uk);
        if (0 == gk && ck < 140) {
          let kk = mk < 16 ? Ak(mk) : zk(mk);
          if (null != kk) return kk
        }
        return Yk(mk)
      } {
        let mk;
        switch (kk) {
          case 192:
            return null;
          case 193:
            return Zk ? (mk = uk(), mk > 0 ? Zk[1].slice(Zk.position1, Zk.position1 += mk) : Zk[0].slice(Zk.position0, Zk.position0 -= mk)) : Ck;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (mk = hk[xk++], void 0 === mk) throw new Error("Unexpected end of buffer");
            return Fk(mk);
          case 197:
            return mk = Mk.getUint16(xk), xk += 2, Fk(mk);
          case 198:
            return mk = Mk.getUint32(xk), xk += 4, Fk(mk);
          case 199:
            return fk(hk[xk++]);
          case 200:
            return mk = Mk.getUint16(xk), xk += 2, fk(mk);
          case 201:
            return mk = Mk.getUint32(xk), xk += 4, fk(mk);
          case 202:
            if (mk = Mk.getFloat32(xk), Xk.useFloat32 > 2) {
              let kk = Jm[(127 & hk[xk]) << 1 | hk[xk + 1] >> 7];
              return xk += 4, (kk * mk + (mk > 0 ? .5 : -.5) | 0) / kk
            }
            return xk += 4, mk;
          case 203:
            return mk = Mk.getFloat64(xk), xk += 8, mk;
          case 204:
            return hk[xk++];
          case 205:
            return mk = Mk.getUint16(xk), xk += 2, mk;
          case 206:
            return mk = Mk.getUint32(xk), xk += 4, mk;
          case 207:
            return "number" === Xk.int64AsType ? (mk = 4294967296 * Mk.getUint32(xk), mk += Mk.getUint32(xk + 4)) : "string" === Xk.int64AsType ? mk = Mk.getBigUint64(xk).toString() : "auto" === Xk.int64AsType ? (mk = Mk.getBigUint64(xk), mk <= BigInt(2) << BigInt(52) && (mk = Number(mk))) : mk = Mk.getBigUint64(xk), xk += 8, mk;
          case 208:
            return Mk.getInt8(xk++);
          case 209:
            return mk = Mk.getInt16(xk), xk += 2, mk;
          case 210:
            return mk = Mk.getInt32(xk), xk += 4, mk;
          case 211:
            return "number" === Xk.int64AsType ? (mk = 4294967296 * Mk.getInt32(xk), mk += Mk.getUint32(xk + 4)) : "string" === Xk.int64AsType ? mk = Mk.getBigInt64(xk).toString() : "auto" === Xk.int64AsType ? (mk = Mk.getBigInt64(xk), mk >= BigInt(-2) << BigInt(52) && mk <= BigInt(2) << BigInt(52) && (mk = Number(mk))) : mk = Mk.getBigInt64(xk), xk += 8, mk;
          case 212:
            if (mk = hk[xk++], 114 == mk) return mm(63 & hk[xk++]);
            {
              let kk = lk[mk];
              if (kk) return kk.read ? (xk++, kk.read(uk())) : kk.noBuffer ? (xk++, kk()) : kk(hk.subarray(xk, ++xk));
              throw new Error("Unknown extension " + mk)
            }
          case 213:
            return mk = hk[xk], 114 == mk ? (xk++, mm(63 & hk[xk++], hk[xk++])) : fk(2);
          case 214:
            return fk(4);
          case 215:
            return fk(8);
          case 216:
            return fk(16);
          case 217:
            return mk = hk[xk++], gk >= xk ? dk.slice(xk - Uk, (xk += mk) - Uk) : Ok(mk);
          case 218:
            return mk = Mk.getUint16(xk), gk >= (xk += 2) ? dk.slice(xk - Uk, (xk += mk) - Uk) : Kk(mk);
          case 219:
            return mk = Mk.getUint32(xk), gk >= (xk += 4) ? dk.slice(xk - Uk, (xk += mk) - Uk) : bk(mk);
          case 220:
            return mk = Mk.getUint16(xk), xk += 2, Nk(mk);
          case 221:
            return mk = Mk.getUint32(xk), xk += 4, Nk(mk);
          case 222:
            return mk = Mk.getUint16(xk), xk += 2, Wk(mk);
          case 223:
            return mk = Mk.getUint32(xk), xk += 4, Wk(mk);
          default:
            if (kk >= 224) return kk - 256;
            if (void 0 === kk) {
              let kk = new Error("Unexpected end of MessagePack data");
              throw kk.incomplete = !0, kk
            }
            throw new Error("Unknown MessagePack token " + kk)
        }
      }
    }
    const Dk = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function ak(kk, mk) {
      function Gk() {
        if (Gk.count++ > Ik) {
          let Gk = kk.read = new Function("r", "return function(){return " + (Xk.freezeData ? "Object.freeze" : "") + "({" + kk.map((kk => "__proto__" === kk ? "__proto_:r()" : Dk.test(kk) ? kk + ":r()" : "[" + JSON.stringify(kk) + "]:r()")).join(",") + "})}")(uk);
          return 0 === kk.highByte && (kk.read = wk(mk, kk.read)), Gk()
        }
        let Qk = {};
        for (let mk = 0, Gk = kk.length; mk < Gk; mk++) {
          let Gk = kk[mk];
          "__proto__" === Gk && (Gk = "__proto_"), Qk[Gk] = uk()
        }
        return Xk.freezeData ? Object.freeze(Qk) : Qk
      }
      return Gk.count = 0, 0 === kk.highByte ? wk(mk, Gk) : Gk
    }
    const wk = (kk, mk) => function() {
      let Gk = hk[xk++];
      if (0 === Gk) return mk();
      let Qk = kk < 32 ? -(kk + (Gk << 5)) : kk + (Gk << 5),
        ck = Jk[Qk] || Ek()[Qk];
      if (!ck) throw new Error("Record id is not defined for " + Qk);
      return ck.read || (ck.read = ak(ck, kk)), ck.read()
    };

    function Ek() {
      let kk = xm((() => (hk = null, Xk.getStructures())));
      return Jk = Xk._mergeStructures(kk, Jk)
    }
    var Yk = Bk,
      Ok = Bk,
      Kk = Bk,
      bk = Bk;
    let tk = !1;

    function Bk(kk) {
      let mk;
      if (kk < 16 && (mk = Ak(kk))) return mk;
      if (kk > 64 && Qk) return Qk.decode(hk.subarray(xk, xk += kk));
      const Gk = xk + kk,
        ck = [];
      for (mk = ""; xk < Gk;) {
        const kk = hk[xk++];
        if (0 === (128 & kk)) ck.push(kk);
        else if (192 === (224 & kk)) {
          const mk = 63 & hk[xk++];
          ck.push((31 & kk) << 6 | mk)
        } else if (224 === (240 & kk)) {
          const mk = 63 & hk[xk++],
            Gk = 63 & hk[xk++];
          ck.push((31 & kk) << 12 | mk << 6 | Gk)
        } else if (240 === (248 & kk)) {
          let mk = (7 & kk) << 18 | (63 & hk[xk++]) << 12 | (63 & hk[xk++]) << 6 | 63 & hk[xk++];
          mk > 65535 && (mk -= 65536, ck.push(mk >>> 10 & 1023 | 55296), mk = 56320 | 1023 & mk), ck.push(mk)
        } else ck.push(kk);
        ck.length >= 4096 && (mk += Vk.apply(String, ck), ck.length = 0)
      }
      return ck.length > 0 && (mk += Vk.apply(String, ck)), mk
    }

    function Nk(kk) {
      let mk = new Array(kk);
      for (let Gk = 0; Gk < kk; Gk++) mk[Gk] = uk();
      return Xk.freezeData ? Object.freeze(mk) : mk
    }

    function Wk(kk) {
      if (Xk.mapsAsObjects) {
        let mk = {};
        for (let Gk = 0; Gk < kk; Gk++) {
          let kk = sk();
          "__proto__" === kk && (kk = "__proto_"), mk[kk] = uk()
        }
        return mk
      } {
        let mk = new Map;
        for (let Gk = 0; Gk < kk; Gk++) mk.set(uk(), uk());
        return mk
      }
    }
    var Vk = String.fromCharCode;

    function zk(kk) {
      let mk = xk,
        Gk = new Array(kk);
      for (let Qk = 0; Qk < kk; Qk++) {
        const kk = hk[xk++];
        if ((128 & kk) > 0) return void(xk = mk);
        Gk[Qk] = kk
      }
      return Vk.apply(String, Gk)
    }

    function Ak(kk) {
      if (kk < 4) {
        if (kk < 2) {
          if (0 === kk) return "";
          {
            let kk = hk[xk++];
            return (128 & kk) > 1 ? void(xk -= 1) : Vk(kk)
          }
        } {
          let mk = hk[xk++],
            Gk = hk[xk++];
          if ((128 & mk) > 0 || (128 & Gk) > 0) return void(xk -= 2);
          if (kk < 3) return Vk(mk, Gk);
          let Qk = hk[xk++];
          return (128 & Qk) > 0 ? void(xk -= 3) : Vk(mk, Gk, Qk)
        }
      } {
        let mk = hk[xk++],
          Gk = hk[xk++],
          Qk = hk[xk++],
          ck = hk[xk++];
        if ((128 & mk) > 0 || (128 & Gk) > 0 || (128 & Qk) > 0 || (128 & ck) > 0) return void(xk -= 4);
        if (kk < 6) {
          if (4 === kk) return Vk(mk, Gk, Qk, ck);
          {
            let kk = hk[xk++];
            return (128 & kk) > 0 ? void(xk -= 5) : Vk(mk, Gk, Qk, ck, kk)
          }
        }
        if (kk < 8) {
          let Hk = hk[xk++],
            Jk = hk[xk++];
          if ((128 & Hk) > 0 || (128 & Jk) > 0) return void(xk -= 6);
          if (kk < 7) return Vk(mk, Gk, Qk, ck, Hk, Jk);
          let dk = hk[xk++];
          return (128 & dk) > 0 ? void(xk -= 7) : Vk(mk, Gk, Qk, ck, Hk, Jk, dk)
        } {
          let Hk = hk[xk++],
            Jk = hk[xk++],
            dk = hk[xk++],
            Zk = hk[xk++];
          if ((128 & Hk) > 0 || (128 & Jk) > 0 || (128 & dk) > 0 || (128 & Zk) > 0) return void(xk -= 8);
          if (kk < 10) {
            if (8 === kk) return Vk(mk, Gk, Qk, ck, Hk, Jk, dk, Zk);
            {
              let kk = hk[xk++];
              return (128 & kk) > 0 ? void(xk -= 9) : Vk(mk, Gk, Qk, ck, Hk, Jk, dk, Zk, kk)
            }
          }
          if (kk < 12) {
            let jk = hk[xk++],
              Mk = hk[xk++];
            if ((128 & jk) > 0 || (128 & Mk) > 0) return void(xk -= 10);
            if (kk < 11) return Vk(mk, Gk, Qk, ck, Hk, Jk, dk, Zk, jk, Mk);
            let nk = hk[xk++];
            return (128 & nk) > 0 ? void(xk -= 11) : Vk(mk, Gk, Qk, ck, Hk, Jk, dk, Zk, jk, Mk, nk)
          } {
            let jk = hk[xk++],
              Mk = hk[xk++],
              nk = hk[xk++],
              ek = hk[xk++];
            if ((128 & jk) > 0 || (128 & Mk) > 0 || (128 & nk) > 0 || (128 & ek) > 0) return void(xk -= 12);
            if (kk < 14) {
              if (12 === kk) return Vk(mk, Gk, Qk, ck, Hk, Jk, dk, Zk, jk, Mk, nk, ek);
              {
                let kk = hk[xk++];
                return (128 & kk) > 0 ? void(xk -= 13) : Vk(mk, Gk, Qk, ck, Hk, Jk, dk, Zk, jk, Mk, nk, ek, kk)
              }
            } {
              let Xk = hk[xk++],
                Uk = hk[xk++];
              if ((128 & Xk) > 0 || (128 & Uk) > 0) return void(xk -= 14);
              if (kk < 15) return Vk(mk, Gk, Qk, ck, Hk, Jk, dk, Zk, jk, Mk, nk, ek, Xk, Uk);
              let gk = hk[xk++];
              return (128 & gk) > 0 ? void(xk -= 15) : Vk(mk, Gk, Qk, ck, Hk, Jk, dk, Zk, jk, Mk, nk, ek, Xk, Uk, gk)
            }
          }
        }
      }
    }

    function yk() {
      let kk, mk = hk[xk++];
      if (mk < 192) kk = mk - 160;
      else switch (mk) {
        case 217:
          kk = hk[xk++];
          break;
        case 218:
          kk = Mk.getUint16(xk), xk += 2;
          break;
        case 219:
          kk = Mk.getUint32(xk), xk += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return Bk(kk)
    }

    function Fk(kk) {
      return Xk.copyBuffers ? Uint8Array.prototype.slice.call(hk, xk, xk += kk) : hk.subarray(xk, xk += kk)
    }

    function fk(kk) {
      let mk = hk[xk++];
      if (lk[mk]) {
        let Gk;
        return lk[mk](hk.subarray(xk, Gk = xk += kk), (kk => {
          xk = kk;
          try {
            return uk()
          } finally {
            xk = Gk
          }
        }))
      }
      throw new Error("Unknown extension type " + mk)
    }
    var rk = new Array(4096);

    function sk() {
      let kk = hk[xk++];
      if (!(kk >= 160 && kk < 192)) return xk--, km(uk());
      if (kk -= 160, gk >= xk) return dk.slice(xk - Uk, (xk += kk) - Uk);
      if (!(0 == gk && ck < 180)) return Yk(kk);
      let mk, Gk = 4095 & (kk << 5 ^ (kk > 1 ? Mk.getUint16(xk) : kk > 0 ? hk[xk] : 0)),
        Qk = rk[Gk],
        Hk = xk,
        Jk = xk + kk - 3,
        Zk = 0;
      if (Qk && Qk.bytes == kk) {
        for (; Hk < Jk;) {
          if (mk = Mk.getUint32(Hk), mk != Qk[Zk++]) {
            Hk = 1879048192;
            break
          }
          Hk += 4
        }
        for (Jk += 3; Hk < Jk;)
          if (mk = hk[Hk++], mk != Qk[Zk++]) {
            Hk = 1879048192;
            break
          } if (Hk === Jk) return xk = Hk, Qk.string;
        Jk -= 3, Hk = xk
      }
      for (Qk = [], rk[Gk] = Qk, Qk.bytes = kk; Hk < Jk;) mk = Mk.getUint32(Hk), Qk.push(mk), Hk += 4;
      for (Jk += 3; Hk < Jk;) mk = hk[Hk++], Qk.push(mk);
      let jk = kk < 16 ? Ak(kk) : zk(kk);
      return Qk.string = null != jk ? jk : Yk(kk)
    }

    function km(kk) {
      if ("string" === typeof kk) return kk;
      if ("number" === typeof kk || "boolean" === typeof kk || "bigint" === typeof kk) return kk.toString();
      if (null == kk) return kk + "";
      if (Xk.allowArraysInMapKeys && Array.isArray(kk) && kk.flat().every((kk => ["string", "number", "boolean", "bigint"].includes(typeof kk)))) return kk.flat().toString();
      throw new Error("Invalid property type for record: " + typeof kk)
    }
    const mm = (kk, mk) => {
      let Gk = uk().map(km),
        Qk = kk;
      void 0 !== mk && (kk = kk < 32 ? -((mk << 5) + kk) : (mk << 5) + kk, Gk.highByte = mk);
      let hk = Jk[kk];
      return hk && (hk.isShared || ik) && ((Jk.restoreStructures || (Jk.restoreStructures = []))[kk] = hk), Jk[kk] = Gk, Gk.read = ak(Gk, Qk), Gk.read()
    };
    lk[0] = () => {}, lk[0].noBuffer = !0, lk[66] = kk => {
      let mk = kk.length,
        Gk = BigInt(128 & kk[0] ? kk[0] - 256 : kk[0]);
      for (let Qk = 1; Qk < mk; Qk++) Gk <<= BigInt(8), Gk += BigInt(kk[Qk]);
      return Gk
    };
    let Gm = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    lk[101] = () => {
      let kk = uk();
      return (Gm[kk[0]] || Error)(kk[1], {
        cause: kk[2]
      })
    }, lk[105] = kk => {
      if (!1 === Xk.structuredClone) throw new Error("Structured clone extension is disabled");
      let mk = Mk.getUint32(xk - 4);
      jk || (jk = new Map);
      let Gk, Qk = hk[xk];
      Gk = Qk >= 144 && Qk < 160 || 220 == Qk || 221 == Qk ? [] : {};
      let ck = {
        target: Gk
      };
      jk.set(mk, ck);
      let Hk = uk();
      return ck.used ? Object.assign(Gk, Hk) : (ck.target = Hk, Hk)
    }, lk[112] = kk => {
      if (!1 === Xk.structuredClone) throw new Error("Structured clone extension is disabled");
      let mk = Mk.getUint32(xk - 4),
        Gk = jk.get(mk);
      return Gk.used = !0, Gk.target
    }, lk[115] = () => new Set(uk());
    const Qm = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((kk => kk + "Array"));
    let hm = "object" === typeof globalThis ? globalThis : window;
    lk[116] = kk => {
      let mk = kk[0],
        Gk = Qm[mk];
      if (!Gk) {
        if (16 === mk) {
          let mk = new ArrayBuffer(kk.length - 1);
          return new Uint8Array(mk).set(kk.subarray(1)), mk
        }
        throw new Error("Could not find typed array for code " + mk)
      }
      return new hm[Gk](Uint8Array.prototype.slice.call(kk, 1).buffer)
    }, lk[120] = () => {
      let kk = uk();
      return new RegExp(kk[0], kk[1])
    };
    const cm = [];

    function xm(kk) {
      Lk && Lk();
      let mk = ck,
        Gk = xk,
        Qk = ek,
        Hk = Uk,
        lk = gk,
        pk = dk,
        qk = nk,
        Ck = jk,
        Rk = Zk,
        Pk = new Uint8Array(hk.slice(0, ck)),
        Ik = Jk,
        Tk = Jk.slice(0, Jk.length),
        vk = Xk,
        Sk = ik,
        uk = kk();
      return ck = mk, xk = Gk, ek = Qk, Uk = Hk, gk = lk, dk = pk, nk = qk, jk = Ck, Zk = Rk, hk = Pk, ik = Sk, (Jk = Ik).splice(0, Jk.length, ...Tk), Xk = vk, Mk = new DataView(hk.buffer, hk.byteOffset, hk.byteLength), uk
    }

    function Hm() {
      hk = null, jk = null, Jk = null
    }
    lk[98] = kk => {
      let mk = (kk[0] << 24) + (kk[1] << 16) + (kk[2] << 8) + kk[3],
        Gk = xk;
      return xk += mk - kk.length, Zk = cm, (Zk = [yk(), yk()]).position0 = 0, Zk.position1 = 0, Zk.postBundlePosition = xk, xk = Gk, uk()
    }, lk[255] = kk => 4 == kk.length ? new Date(1e3 * (16777216 * kk[0] + (kk[1] << 16) + (kk[2] << 8) + kk[3])) : 8 == kk.length ? new Date(((kk[0] << 22) + (kk[1] << 14) + (kk[2] << 6) + (kk[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & kk[3]) + 16777216 * kk[4] + (kk[5] << 16) + (kk[6] << 8) + kk[7])) : 12 == kk.length ? new Date(((kk[0] << 24) + (kk[1] << 16) + (kk[2] << 8) + kk[3]) / 1e6 + 1e3 * ((128 & kk[4] ? -281474976710656 : 0) + 1099511627776 * kk[6] + 4294967296 * kk[7] + 16777216 * kk[8] + (kk[9] << 16) + (kk[10] << 8) + kk[11])) : new Date("invalid");
    const Jm = new Array(147);
    for (let xG = 0; xG < 256; xG++) Jm[xG] = +("1e" + Math.floor(45.15 - .30103 * xG));
    const dm = Tk;
    var Zm = new Tk({
      useRecords: !1
    });
    const jm = Zm.unpack,
      Mm = Zm.unpackMultiple,
      nm = Zm.unpack,
      em = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let Xm, Um, gm, lm = new Float32Array(1),
      pm = new Uint8Array(lm.buffer, 0, 4);

    function qm(kk) {
      lm[0] = kk;
      let mk = Jm[(127 & pm[3]) << 1 | pm[2] >> 7];
      return (mk * kk + (kk > 0 ? .5 : -.5) | 0) / mk
    }
    try {
      Xm = new TextEncoder
    } catch (cG) {}
    const Cm = "undefined" !== typeof Buffer,
      om = Cm ? function(kk) {
        return Buffer.allocUnsafeSlow(kk)
      } : Uint8Array,
      Rm = Cm ? Buffer : Uint8Array,
      Pm = Cm ? 4294967296 : 2144337920;
    let Lm, im, Im, Tm, Sm, um = 0,
      Dm = null;
    const am = /[\u0080-\uFFFF]/,
      wm = Symbol("record-id");
    class Em extends Tk {
      constructor(kk) {
        let mk, Gk, Qk, hk;
        super(kk), this.offset = 0;
        let ck = Rm.prototype.utf8Write ? function(kk, mk) {
            return Lm.utf8Write(kk, mk, Lm.byteLength - mk)
          } : !(!Xm || !Xm.encodeInto) && function(kk, mk) {
            return Xm.encodeInto(kk, Lm.subarray(mk)).written
          },
          xk = this;
        kk || (kk = {});
        let Hk = kk && kk.sequential,
          Jk = kk.structures || kk.saveStructures,
          dk = kk.maxSharedStructures;
        if (null == dk && (dk = Jk ? 32 : 0), dk > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        kk.structuredClone && void 0 == kk.moreTypes && (this.moreTypes = !0);
        let Zk = kk.maxOwnStructures;
        null == Zk && (Zk = Jk ? 32 : 64), this.structures || 0 == kk.useRecords || (this.structures = []);
        let jk = dk > 32 || Zk + dk > 64,
          Mk = dk + 64,
          nk = dk + Zk + 64;
        if (nk > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let ek = [],
          Xk = 0,
          Uk = 0;
        this.pack = this.encode = function(kk, ck) {
          if (Lm || (Lm = new om(8192), Im = Lm.dataView || (Lm.dataView = new DataView(Lm.buffer, 0, 8192)), um = 0), Tm = Lm.length - 10, Tm - um < 2048 ? (Lm = new om(Lm.length), Im = Lm.dataView || (Lm.dataView = new DataView(Lm.buffer, 0, Lm.length)), Tm = Lm.length - 10, um = 0) : um = um + 7 & 2147483640, mk = um, ck & kG && (um += 255 & ck), hk = xk.structuredClone ? new Map : null, xk.bundleStrings && "string" !== typeof kk ? (Dm = [], Dm.size = 1 / 0) : Dm = null, Qk = xk.structures, Qk) {
            Qk.uninitialized && (Qk = xk._mergeStructures(xk.getStructures()));
            let kk = Qk.sharedLength || 0;
            if (kk > dk) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + Qk.sharedLength);
            if (!Qk.transitions) {
              Qk.transitions = Object.create(null);
              for (let mk = 0; mk < kk; mk++) {
                let kk = Qk[mk];
                if (!kk) continue;
                let Gk, hk = Qk.transitions;
                for (let mk = 0, Qk = kk.length; mk < Qk; mk++) {
                  let Qk = kk[mk];
                  Gk = hk[Qk], Gk || (Gk = hk[Qk] = Object.create(null)), hk = Gk
                }
                hk[wm] = mk + 64
              }
              this.lastNamedStructuresLength = kk
            }
            Hk || (Qk.nextId = kk + 64)
          }
          let Jk;
          Gk && (Gk = !1);
          try {
            xk.randomAccessStructure && kk && kk.constructor && kk.constructor === Object ? Tk(kk) : pk(kk);
            let Gk = Dm;
            if (Dm && bm(mk, pk, 0), hk && hk.idsToInsert) {
              let kk = hk.idsToInsert.sort(((kk, mk) => kk.offset > mk.offset ? 1 : -1)),
                Qk = kk.length,
                ck = -1;
              for (; Gk && Qk > 0;) {
                let hk = kk[--Qk].offset + mk;
                hk < Gk.stringsPosition + mk && -1 === ck && (ck = 0), hk > Gk.position + mk ? ck >= 0 && (ck += 6) : (ck >= 0 && (Im.setUint32(Gk.position + mk, Im.getUint32(Gk.position + mk) + ck), ck = -1), Gk = Gk.previous, Qk++)
              }
              ck >= 0 && Gk && Im.setUint32(Gk.position + mk, Im.getUint32(Gk.position + mk) + ck), um += 6 * kk.length, um > Tm && Lk(um), xk.offset = um;
              let Hk = function(kk, mk) {
                let Gk, Qk = 6 * mk.length,
                  hk = kk.length - Qk;
                for (; Gk = mk.pop();) {
                  let mk = Gk.offset,
                    ck = Gk.id;
                  kk.copyWithin(mk + Qk, mk, hk), Qk -= 6;
                  let xk = mk + Qk;
                  kk[xk++] = 214, kk[xk++] = 105, kk[xk++] = ck >> 24, kk[xk++] = ck >> 16 & 255, kk[xk++] = ck >> 8 & 255, kk[xk++] = 255 & ck, hk = mk
                }
                return kk
              }(Lm.subarray(mk, um), kk);
              return hk = null, Hk
            }
            return xk.offset = um, ck & rm ? (Lm.start = mk, Lm.end = um, Lm) : Lm.subarray(mk, um)
          } catch (cG) {
            throw Jk = cG, cG
          } finally {
            if (Qk && (gk(), Gk && xk.saveStructures)) {
              let Gk = Qk.sharedLength || 0,
                hk = Lm.subarray(mk, um),
                Hk = Bm(Qk, xk);
              if (!Jk) return !1 === xk.saveStructures(Hk, Hk.isCompatible) ? xk.pack(kk, ck) : (xk.lastNamedStructuresLength = Gk, Lm.length > 1073741824 && (Lm = null), hk)
            }
            Lm.length > 1073741824 && (Lm = null), ck & sm && (um = mk)
          }
        };
        const gk = () => {
            Uk < 10 && Uk++;
            let kk = Qk.sharedLength || 0;
            if (Qk.length > kk && !Hk && (Qk.length = kk), Xk > 1e4) Qk.transitions = null, Uk = 0, Xk = 0, ek.length > 0 && (ek = []);
            else if (ek.length > 0 && !Hk) {
              for (let kk = 0, mk = ek.length; kk < mk; kk++) ek[kk][wm] = 0;
              ek = []
            }
          },
          lk = kk => {
            var mk = kk.length;
            mk < 16 ? Lm[um++] = 144 | mk : mk < 65536 ? (Lm[um++] = 220, Lm[um++] = mk >> 8, Lm[um++] = 255 & mk) : (Lm[um++] = 221, Im.setUint32(um, mk), um += 4);
            for (let Gk = 0; Gk < mk; Gk++) pk(kk[Gk])
          },
          pk = kk => {
            um > Tm && (Lm = Lk(um));
            var Gk, Qk = typeof kk;
            if ("string" === Qk) {
              let Qk, hk = kk.length;
              if (Dm && hk >= 4 && hk < 4096) {
                if ((Dm.size += hk) > 21760) {
                  let kk, Gk, Qk = (Dm[0] ? 3 * Dm[0].length + Dm[1].length : 0) + 10;
                  um + Qk > Tm && (Lm = Lk(um + Qk)), Dm.position ? (Gk = Dm, Lm[um] = 200, um += 3, Lm[um++] = 98, kk = um - mk, um += 4, bm(mk, pk, 0), Im.setUint16(kk + mk - 3, um - mk - kk)) : (Lm[um++] = 214, Lm[um++] = 98, kk = um - mk, um += 4), Dm = ["", ""], Dm.previous = Gk, Dm.size = 0, Dm.position = kk
                }
                let Gk = am.test(kk);
                return Dm[Gk ? 0 : 1] += kk, Lm[um++] = 193, void pk(Gk ? -hk : hk)
              }
              Qk = hk < 32 ? 1 : hk < 256 ? 2 : hk < 65536 ? 3 : 5;
              let xk = 3 * hk;
              if (um + xk > Tm && (Lm = Lk(um + xk)), hk < 64 || !ck) {
                let mk, ck, xk, Hk = um + Qk;
                for (mk = 0; mk < hk; mk++) ck = kk.charCodeAt(mk), ck < 128 ? Lm[Hk++] = ck : ck < 2048 ? (Lm[Hk++] = ck >> 6 | 192, Lm[Hk++] = 63 & ck | 128) : 55296 === (64512 & ck) && 56320 === (64512 & (xk = kk.charCodeAt(mk + 1))) ? (ck = 65536 + ((1023 & ck) << 10) + (1023 & xk), mk++, Lm[Hk++] = ck >> 18 | 240, Lm[Hk++] = ck >> 12 & 63 | 128, Lm[Hk++] = ck >> 6 & 63 | 128, Lm[Hk++] = 63 & ck | 128) : (Lm[Hk++] = ck >> 12 | 224, Lm[Hk++] = ck >> 6 & 63 | 128, Lm[Hk++] = 63 & ck | 128);
                Gk = Hk - um - Qk
              } else Gk = ck(kk, um + Qk);
              Gk < 32 ? Lm[um++] = 160 | Gk : Gk < 256 ? (Qk < 2 && Lm.copyWithin(um + 2, um + 1, um + 1 + Gk), Lm[um++] = 217, Lm[um++] = Gk) : Gk < 65536 ? (Qk < 3 && Lm.copyWithin(um + 3, um + 2, um + 2 + Gk), Lm[um++] = 218, Lm[um++] = Gk >> 8, Lm[um++] = 255 & Gk) : (Qk < 5 && Lm.copyWithin(um + 5, um + 3, um + 3 + Gk), Lm[um++] = 219, Im.setUint32(um, Gk), um += 4), um += Gk
            } else if ("number" === Qk)
              if (kk >>> 0 === kk) kk < 32 || kk < 128 && !1 === this.useRecords || kk < 64 && !this.randomAccessStructure ? Lm[um++] = kk : kk < 256 ? (Lm[um++] = 204, Lm[um++] = kk) : kk < 65536 ? (Lm[um++] = 205, Lm[um++] = kk >> 8, Lm[um++] = 255 & kk) : (Lm[um++] = 206, Im.setUint32(um, kk), um += 4);
              else if ((kk | 0) === kk) kk >= -32 ? Lm[um++] = 256 + kk : kk >= -128 ? (Lm[um++] = 208, Lm[um++] = kk + 256) : kk >= -32768 ? (Lm[um++] = 209, Im.setInt16(um, kk), um += 2) : (Lm[um++] = 210, Im.setInt32(um, kk), um += 4);
            else {
              let mk;
              if ((mk = this.useFloat32) > 0 && kk < 4294967296 && kk >= -2147483648) {
                let Gk;
                if (Lm[um++] = 202, Im.setFloat32(um, kk), mk < 4 || ((Gk = kk * Jm[(127 & Lm[um]) << 1 | Lm[um + 1] >> 7]) | 0) === Gk) return void(um += 4);
                um--
              }
              Lm[um++] = 203, Im.setFloat64(um, kk), um += 8
            } else if ("object" === Qk || "function" === Qk)
              if (kk) {
                if (hk) {
                  let Gk = hk.get(kk);
                  if (Gk) {
                    if (!Gk.id) {
                      let kk = hk.idsToInsert || (hk.idsToInsert = []);
                      Gk.id = kk.push(Gk)
                    }
                    return Lm[um++] = 214, Lm[um++] = 112, Im.setUint32(um, Gk.id), void(um += 4)
                  }
                  hk.set(kk, {
                    offset: um - mk
                  })
                }
                let ck = kk.constructor;
                if (ck === Object) Pk(kk);
                else if (ck === Array) lk(kk);
                else if (ck === Map)
                  if (this.mapAsEmptyObject) Lm[um++] = 128;
                  else {
                    (Gk = kk.size) < 16 ? Lm[um++] = 128 | Gk : Gk < 65536 ? (Lm[um++] = 222, Lm[um++] = Gk >> 8, Lm[um++] = 255 & Gk) : (Lm[um++] = 223, Im.setUint32(um, Gk), um += 4);
                    for (let [mk, Gk] of kk) pk(mk), pk(Gk)
                  }
                else {
                  for (let mk = 0, Gk = Um.length; mk < Gk; mk++) {
                    if (kk instanceof gm[mk]) {
                      let Gk = Um[mk];
                      if (Gk.write) {
                        Gk.type && (Lm[um++] = 212, Lm[um++] = Gk.type, Lm[um++] = 0);
                        let mk = Gk.write.call(this, kk);
                        return void(mk === kk ? Array.isArray(kk) ? lk(kk) : Pk(kk) : pk(mk))
                      }
                      let Qk, hk = Lm,
                        ck = Im,
                        xk = um;
                      Lm = null;
                      try {
                        Qk = Gk.pack.call(this, kk, (kk => (Lm = hk, hk = null, um += kk, um > Tm && Lk(um), {
                          target: Lm,
                          targetView: Im,
                          position: um - kk
                        })), pk)
                      } finally {
                        hk && (Lm = hk, Im = ck, um = xk, Tm = Lm.length - 10)
                      }
                      return void(Qk && (Qk.length + um > Tm && Lk(Qk.length + um), um = Km(Qk, Lm, um, Gk.type)))
                    }
                  }
                  if (Array.isArray(kk)) lk(kk);
                  else {
                    if (kk.toJSON) {
                      const mk = kk.toJSON();
                      if (mk !== kk) return pk(mk)
                    }
                    if ("function" === Qk) return pk(this.writeFunction && this.writeFunction(kk));
                    Pk(kk)
                  }
                }
              } else Lm[um++] = 192;
            else if ("boolean" === Qk) Lm[um++] = kk ? 195 : 194;
            else if ("bigint" === Qk) {
              if (kk < BigInt(1) << BigInt(63) && kk >= -(BigInt(1) << BigInt(63))) Lm[um++] = 211, Im.setBigInt64(um, kk);
              else if (kk < BigInt(1) << BigInt(64) && kk > 0) Lm[um++] = 207, Im.setBigUint64(um, kk);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return pk(kk.toString());
                  if (this.useBigIntExtension && kk < BigInt(2) ** BigInt(1023) && kk > -(BigInt(2) ** BigInt(1023))) {
                    Lm[um++] = 199, um++, Lm[um++] = 66;
                    let mk, Gk = [];
                    do {
                      let Qk = kk & BigInt(255);
                      mk = (Qk & BigInt(128)) === (kk < BigInt(0) ? BigInt(128) : BigInt(0)), Gk.push(Qk), kk >>= BigInt(8)
                    } while (kk !== BigInt(0) && kk !== BigInt(-1) || !mk);
                    Lm[um - 2] = Gk.length;
                    for (let kk = Gk.length; kk > 0;) Lm[um++] = Number(Gk[--kk]);
                    return
                  }
                  throw new RangeError(kk + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                Lm[um++] = 203, Im.setFloat64(um, Number(kk))
              }
              um += 8
            } else {
              if ("undefined" !== Qk) throw new Error("Unknown type: " + Qk);
              this.encodeUndefinedAsNil ? Lm[um++] = 192 : (Lm[um++] = 212, Lm[um++] = 0, Lm[um++] = 0)
            }
          },
          qk = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? kk => {
            let mk;
            if (this.skipValues) {
              mk = [];
              for (let Gk in kk) "function" === typeof kk.hasOwnProperty && !kk.hasOwnProperty(Gk) || this.skipValues.includes(kk[Gk]) || mk.push(Gk)
            } else mk = Object.keys(kk);
            let Gk, Qk = mk.length;
            if (Qk < 16 ? Lm[um++] = 128 | Qk : Qk < 65536 ? (Lm[um++] = 222, Lm[um++] = Qk >> 8, Lm[um++] = 255 & Qk) : (Lm[um++] = 223, Im.setUint32(um, Qk), um += 4), this.coercibleKeyAsNumber)
              for (let hk = 0; hk < Qk; hk++) {
                Gk = mk[hk];
                let Qk = Number(Gk);
                pk(isNaN(Qk) ? Gk : Qk), pk(kk[Gk])
              } else
                for (let hk = 0; hk < Qk; hk++) pk(Gk = mk[hk]), pk(kk[Gk])
          } : kk => {
            Lm[um++] = 222;
            let Gk = um - mk;
            um += 2;
            let Qk = 0;
            for (let mk in kk)("function" !== typeof kk.hasOwnProperty || kk.hasOwnProperty(mk)) && (pk(mk), pk(kk[mk]), Qk++);
            if (Qk > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            Lm[Gk++ + mk] = Qk >> 8, Lm[Gk + mk] = 255 & Qk
          },
          Ck = !1 === this.useRecords ? qk : kk.progressiveRecords && !jk ? kk => {
            let Gk, hk, ck = Qk.transitions || (Qk.transitions = Object.create(null)),
              xk = um++ - mk;
            for (let Hk in kk)
              if ("function" !== typeof kk.hasOwnProperty || kk.hasOwnProperty(Hk)) {
                if (Gk = ck[Hk], Gk) ck = Gk;
                else {
                  let Jk = Object.keys(kk),
                    dk = ck;
                  ck = Qk.transitions;
                  let Zk = 0;
                  for (let kk = 0, mk = Jk.length; kk < mk; kk++) {
                    let mk = Jk[kk];
                    Gk = ck[mk], Gk || (Gk = ck[mk] = Object.create(null), Zk++), ck = Gk
                  }
                  xk + mk + 1 == um ? (um--, ik(ck, Jk, Zk)) : Ik(ck, Jk, xk, Zk), hk = !0, ck = dk[Hk]
                }
                pk(kk[Hk])
              } if (!hk) {
              let Gk = ck[wm];
              Gk ? Lm[xk + mk] = Gk : Ik(ck, Object.keys(kk), xk, 0)
            }
          } : kk => {
            let mk, Gk = Qk.transitions || (Qk.transitions = Object.create(null)),
              hk = 0;
            for (let Qk in kk)("function" !== typeof kk.hasOwnProperty || kk.hasOwnProperty(Qk)) && (mk = Gk[Qk], mk || (mk = Gk[Qk] = Object.create(null), hk++), Gk = mk);
            let ck = Gk[wm];
            ck ? ck >= 96 && jk ? (Lm[um++] = 96 + (31 & (ck -= 96)), Lm[um++] = ck >> 5) : Lm[um++] = ck : ik(Gk, Gk.__keys__ || Object.keys(kk), hk);
            for (let Qk in kk)("function" !== typeof kk.hasOwnProperty || kk.hasOwnProperty(Qk)) && pk(kk[Qk])
          },
          Rk = "function" == typeof this.useRecords && this.useRecords,
          Pk = Rk ? kk => {
            Rk(kk) ? Ck(kk) : qk(kk)
          } : Ck,
          Lk = kk => {
            let Gk;
            if (kk > 16777216) {
              if (kk - mk > Pm) throw new Error("Packed buffer would be larger than maximum buffer size");
              Gk = Math.min(Pm, 4096 * Math.round(Math.max((kk - mk) * (kk > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else Gk = 1 + (Math.max(kk - mk << 2, Lm.length - 1) >> 12) << 12;
            let Qk = new om(Gk);
            return Im = Qk.dataView || (Qk.dataView = new DataView(Qk.buffer, 0, Gk)), kk = Math.min(kk, Lm.length), Lm.copy ? Lm.copy(Qk, 0, mk, kk) : Qk.set(Lm.slice(mk, kk)), um -= mk, mk = 0, Tm = Qk.length - 10, Lm = Qk
          },
          ik = (kk, mk, hk) => {
            let ck = Qk.nextId;
            ck || (ck = 64), ck < Mk && this.shouldShareStructure && !this.shouldShareStructure(mk) ? (ck = Qk.nextOwnId, ck < nk || (ck = Mk), Qk.nextOwnId = ck + 1) : (ck >= nk && (ck = Mk), Qk.nextId = ck + 1);
            let xk = mk.highByte = ck >= 96 && jk ? ck - 96 >> 5 : -1;
            kk[wm] = ck, kk.__keys__ = mk, Qk[ck - 64] = mk, ck < Mk ? (mk.isShared = !0, Qk.sharedLength = ck - 63, Gk = !0, xk >= 0 ? (Lm[um++] = 96 + (31 & ck), Lm[um++] = xk) : Lm[um++] = ck) : (xk >= 0 ? (Lm[um++] = 213, Lm[um++] = 114, Lm[um++] = 96 + (31 & ck), Lm[um++] = xk) : (Lm[um++] = 212, Lm[um++] = 114, Lm[um++] = ck), hk && (Xk += Uk * hk), ek.length >= Zk && (ek.shift()[wm] = 0), ek.push(kk), pk(mk))
          },
          Ik = (kk, Gk, Qk, hk) => {
            let ck = Lm,
              xk = um,
              Hk = Tm,
              Jk = mk;
            Lm = im, um = 0, mk = 0, Lm || (im = Lm = new om(8192)), Tm = Lm.length - 10, ik(kk, Gk, hk), im = Lm;
            let dk = um;
            if (Lm = ck, um = xk, Tm = Hk, mk = Jk, dk > 1) {
              let kk = um + dk - 1;
              kk > Tm && Lk(kk);
              let Gk = Qk + mk;
              Lm.copyWithin(Gk + dk, Gk + 1, um), Lm.set(im.slice(0, dk), Gk), um = kk
            } else Lm[Qk + mk] = im[0]
          },
          Tk = kk => {
            let hk = Sm(kk, Lm, mk, um, Qk, Lk, ((kk, mk, Qk) => {
              if (Qk) return Gk = !0;
              um = mk;
              let hk = Lm;
              return pk(kk), gk(), hk !== Lm ? {
                position: um,
                targetView: Im,
                target: Lm
              } : um
            }), this);
            if (0 === hk) return Pk(kk);
            um = hk
          }
      }
      useBuffer(kk) {
        Lm = kk, Im = Lm.dataView || (Lm.dataView = new DataView(Lm.buffer, Lm.byteOffset, Lm.byteLength)), um = 0
      }
      set position(kk) {
        um = kk
      }
      get position() {
        return um
      }
      set buffer(kk) {
        Lm = kk
      }
      get buffer() {
        return Lm
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function Ym(kk, mk, Gk, Qk) {
      let hk = kk.byteLength;
      if (hk + 1 < 256) {
        var {
          target: ck,
          position: xk
        } = Gk(4 + hk);
        ck[xk++] = 199, ck[xk++] = hk + 1
      } else if (hk + 1 < 65536) {
        var {
          target: ck,
          position: xk
        } = Gk(5 + hk);
        ck[xk++] = 200, ck[xk++] = hk + 1 >> 8, ck[xk++] = hk + 1 & 255
      } else {
        var {
          target: ck,
          position: xk,
          targetView: Hk
        } = Gk(7 + hk);
        ck[xk++] = 201, Hk.setUint32(xk, hk + 1), xk += 4
      }
      ck[xk++] = 116, ck[xk++] = mk, kk.buffer || (kk = new Uint8Array(kk)), ck.set(new Uint8Array(kk.buffer, kk.byteOffset, kk.byteLength), xk)
    }

    function Om(kk, mk) {
      let Gk = kk.byteLength;
      var Qk, hk;
      if (Gk < 256) {
        var {
          target: Qk,
          position: hk
        } = mk(Gk + 2);
        Qk[hk++] = 196, Qk[hk++] = Gk
      } else if (Gk < 65536) {
        var {
          target: Qk,
          position: hk
        } = mk(Gk + 3);
        Qk[hk++] = 197, Qk[hk++] = Gk >> 8, Qk[hk++] = 255 & Gk
      } else {
        var {
          target: Qk,
          position: hk,
          targetView: ck
        } = mk(Gk + 5);
        Qk[hk++] = 198, ck.setUint32(hk, Gk), hk += 4
      }
      Qk.set(kk, hk)
    }

    function Km(kk, mk, Gk, Qk) {
      let hk = kk.length;
      switch (hk) {
        case 1:
          mk[Gk++] = 212;
          break;
        case 2:
          mk[Gk++] = 213;
          break;
        case 4:
          mk[Gk++] = 214;
          break;
        case 8:
          mk[Gk++] = 215;
          break;
        case 16:
          mk[Gk++] = 216;
          break;
        default:
          hk < 256 ? (mk[Gk++] = 199, mk[Gk++] = hk) : hk < 65536 ? (mk[Gk++] = 200, mk[Gk++] = hk >> 8, mk[Gk++] = 255 & hk) : (mk[Gk++] = 201, mk[Gk++] = hk >> 24, mk[Gk++] = hk >> 16 & 255, mk[Gk++] = hk >> 8 & 255, mk[Gk++] = 255 & hk)
      }
      return mk[Gk++] = Qk, mk.set(kk, Gk), Gk += hk
    }

    function bm(kk, mk, Gk) {
      if (Dm.length > 0) {
        Im.setUint32(Dm.position + kk, um + Gk - Dm.position - kk), Dm.stringsPosition = um - kk;
        let Qk = Dm;
        Dm = null, mk(Qk[0]), mk(Qk[1])
      }
    }

    function tm(kk) {
      if (kk.Class) {
        if (!kk.pack && !kk.write) throw new Error("Extension has no pack or write function");
        if (kk.pack && !kk.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        gm.unshift(kk.Class), Um.unshift(kk)
      }! function(kk) {
        kk.unpack ? lk[kk.type] = kk.unpack : lk[kk.type] = kk
      }(kk)
    }

    function Bm(kk, mk) {
      return kk.isCompatible = kk => {
        let Gk = !kk || (mk.lastNamedStructuresLength || 0) === kk.length;
        return Gk || mk._mergeStructures(kk), Gk
      }, kk
    }
    gm = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, qk], Um = [{
      pack(kk, mk, Gk) {
        let Qk = kk.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === kk.getMilliseconds()) && Qk >= 0 && Qk < 4294967296) {
          let {
            target: kk,
            targetView: Gk,
            position: hk
          } = mk(6);
          kk[hk++] = 214, kk[hk++] = 255, Gk.setUint32(hk, Qk)
        } else if (Qk > 0 && Qk < 4294967296) {
          let {
            target: Gk,
            targetView: hk,
            position: ck
          } = mk(10);
          Gk[ck++] = 215, Gk[ck++] = 255, hk.setUint32(ck, 4e6 * kk.getMilliseconds() + (Qk / 1e3 / 4294967296 | 0)), hk.setUint32(ck + 4, Qk)
        } else if (isNaN(Qk)) {
          if (this.onInvalidDate) return mk(0), Gk(this.onInvalidDate());
          let {
            target: kk,
            targetView: Qk,
            position: hk
          } = mk(3);
          kk[hk++] = 212, kk[hk++] = 255, kk[hk++] = 255
        } else {
          let {
            target: Gk,
            targetView: hk,
            position: ck
          } = mk(15);
          Gk[ck++] = 199, Gk[ck++] = 12, Gk[ck++] = 255, hk.setUint32(ck, 1e6 * kk.getMilliseconds()), hk.setBigInt64(ck + 4, BigInt(Math.floor(Qk)))
        }
      }
    }, {
      pack(kk, mk, Gk) {
        if (this.setAsEmptyObject) return mk(0), Gk({});
        let Qk = Array.from(kk),
          {
            target: hk,
            position: ck
          } = mk(this.moreTypes ? 3 : 0);
        this.moreTypes && (hk[ck++] = 212, hk[ck++] = 115, hk[ck++] = 0), Gk(Qk)
      }
    }, {
      pack(kk, mk, Gk) {
        let {
          target: Qk,
          position: hk
        } = mk(this.moreTypes ? 3 : 0);
        this.moreTypes && (Qk[hk++] = 212, Qk[hk++] = 101, Qk[hk++] = 0), Gk([kk.name, kk.message, kk.cause])
      }
    }, {
      pack(kk, mk, Gk) {
        let {
          target: Qk,
          position: hk
        } = mk(this.moreTypes ? 3 : 0);
        this.moreTypes && (Qk[hk++] = 212, Qk[hk++] = 120, Qk[hk++] = 0), Gk([kk.source, kk.flags])
      }
    }, {
      pack(kk, mk) {
        this.moreTypes ? Ym(kk, 16, mk) : Om(Cm ? Buffer.from(kk) : new Uint8Array(kk), mk)
      }
    }, {
      pack(kk, mk) {
        let Gk = kk.constructor;
        Gk !== Rm && this.moreTypes ? Ym(kk, Qm.indexOf(Gk.name), mk) : Om(kk, mk)
      }
    }, {
      pack(kk, mk) {
        let {
          target: Gk,
          position: Qk
        } = mk(1);
        Gk[Qk] = 193
      }
    }];
    let Nm = new Em({
      useRecords: !1
    });
    const Wm = Nm.pack,
      Vm = Nm.pack,
      zm = Em,
      {
        NEVER: Am,
        ALWAYS: ym,
        DECIMAL_ROUND: Fm,
        DECIMAL_FIT: fm
      } = em,
      rm = 512,
      sm = 1024,
      kG = 2048;
    const mG = function(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!kk || "object" !== typeof kk) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const Gk = new Tk(mk);
        let Qk;
        const hk = kk => {
          let mk;
          Qk && (kk = Buffer.concat([Qk, kk]), Qk = void 0);
          try {
            mk = Gk.unpackMultiple(kk)
          } catch (hk) {
            if (!hk.incomplete) throw hk;
            Qk = kk.slice(hk.lastPosition), mk = hk.values
          }
          return mk
        };
        return "function" === typeof kk[Symbol.iterator] ? function*() {
          for (const mk of kk) yield* hk(mk)
        }() : "function" === typeof kk[Symbol.asyncIterator] ? async function*() {
          for await (const mk of kk) yield* hk(mk)
        }(): void 0
      },
      GG = function(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (kk && "object" === typeof kk) {
          if ("function" === typeof kk[Symbol.iterator]) return function*(kk, mk) {
            const Gk = new Em(mk);
            for (const Qk of kk) yield Gk.pack(Qk)
          }(kk, mk);
          if ("function" === typeof kk.then || "function" === typeof kk[Symbol.asyncIterator]) return async function*(kk, mk) {
            const Gk = new Em(mk);
            for await (const Qk of kk) yield Gk.pack(Qk)
          }(kk, mk);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      QG = !1,
      hG = !0
  },
  13370: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      $changes: () => Xk,
      $childType: () => Uk,
      $decoder: () => Zk,
      $deleteByIndex: () => nk,
      $encoder: () => dk,
      $filter: () => jk,
      $getByIndex: () => Mk,
      $numFields: () => Ik,
      $refId: () => Hk,
      $track: () => Jk,
      $values: () => Ck,
      ArraySchema: () => hQ,
      Callbacks: () => hh,
      ChangeTree: () => uG,
      CollectionSchema: () => HQ,
      Decoder: () => FQ,
      Encoder: () => VQ,
      FieldBuilder: () => ZQ,
      MapSchema: () => xQ,
      Metadata: () => Fm,
      OPERATION: () => hk,
      Reflection: () => kh,
      ReflectionField: () => rQ,
      ReflectionType: () => sQ,
      Root: () => DQ,
      Schema: () => SQ,
      SetSchema: () => JQ,
      StateCallbackStrategy: () => Qh,
      StateView: () => OQ,
      StreamSchema: () => dQ,
      TypeContext: () => Bm,
      createPool: () => xh,
      decode: () => qm,
      decodeKeyValueOperation: () => rG,
      decodeSchemaOperation: () => fG,
      defineCustomTypes: () => Pm,
      defineTypes: () => IQ,
      deprecated: () => LQ,
      dumpChanges: () => vQ,
      encode: () => Gm,
      encodeArray: () => bG,
      encodeIndexedEntry: () => OG,
      encodeKeyValueOperation: () => KG,
      encodeMapEntry: () => YG,
      encodeSchemaOperation: () => EG,
      LM: () => gQ,
      fullStateOnly: () => CQ,
      getDecoderStateCallbacks: () => mh,
      getEncodeDescriptor: () => GG,
      getRawChangesCallback: () => Gh,
      isBuilder: () => jQ,
      patchOnly: () => qQ,
      registerType: () => Rm,
      schema: () => TQ,
      t: () => XQ,
      type: () => oQ,
      unreliable: () => pQ,
      view: () => lQ
    });
    const Qk = 255;
    var hk;

    function ck(kk) {
      Object.defineProperty(kk, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(kk) {
      kk[kk.ADD = 128] = "ADD", kk[kk.REPLACE = 0] = "REPLACE", kk[kk.DELETE = 64] = "DELETE", kk[kk.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", kk[kk.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", kk[kk.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", kk[kk.CLEAR = 10] = "CLEAR", kk[kk.REVERSE = 15] = "REVERSE", kk[kk.MOVE = 32] = "MOVE", kk[kk.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", kk[kk.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(hk || (hk = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const xk = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const kk = "colyseus.symbolRegistry",
        mk = xk[kk] || (xk[kk] = Object.create(null));
      Symbol.for = function(kk) {
        return mk[kk] || (mk[kk] = Symbol(kk))
      }, Symbol.keyFor = function(kk) {
        for (const Gk in mk)
          if (mk[Gk] === kk) return Gk
      }
    }
    const Hk = Symbol.for("$refId"),
      Jk = "~track",
      dk = "~encoder",
      Zk = "~decoder",
      jk = "~filter",
      Mk = "~getByIndex",
      nk = "~deleteByIndex",
      ek = "~resyncPrune",
      Xk = Symbol.for("$changes"),
      Uk = Symbol.for("$childType"),
      gk = Symbol.for("$proxyTarget"),
      lk = "~onEncodeEnd",
      pk = "~reset",
      qk = "~onDecodeEnd",
      Ck = Symbol.for("$values"),
      Rk = "~builder",
      Pk = "~descriptors",
      Lk = "~__encodeDescriptor",
      ik = "~encoders",
      Ik = "~__numFields",
      Tk = "~__refTypeFieldIndexes",
      vk = "~__viewFieldIndexes",
      Sk = "$__fieldIndexesByViewTag",
      uk = "~__unreliableFieldIndexes",
      Dk = "~__patchOnlyFieldIndexes",
      ak = "~__fullSyncSkipIndexes",
      wk = "~__fullStateOnlyFieldIndexes",
      Ek = "~__streamFieldIndexes",
      Yk = "~__streamPriorities";
    let Ok;
    try {
      Ok = new TextEncoder
    } catch (Hh) {}
    const Kk = new ArrayBuffer(8),
      bk = new Int32Array(Kk),
      tk = new Float32Array(Kk),
      Bk = new Float64Array(Kk),
      Nk = new BigInt64Array(Kk),
      Wk = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(kk, mk) {
        for (var Gk = 0, Qk = 0, hk = 0, ck = kk.length; hk < ck; hk++)(Gk = kk.charCodeAt(hk)) < 128 ? Qk += 1 : Gk < 2048 ? Qk += 2 : Gk < 55296 || Gk >= 57344 ? Qk += 3 : (hk++, Qk += 4);
        return Qk
      };

    function Vk(kk, mk, Gk) {
      for (var Qk = 0, hk = 0, ck = mk.length; hk < ck; hk++)(Qk = mk.charCodeAt(hk)) < 128 ? kk[Gk.offset++] = Qk : Qk < 2048 ? (kk[Gk.offset] = 192 | Qk >> 6, kk[Gk.offset + 1] = 128 | 63 & Qk, Gk.offset += 2) : Qk < 55296 || Qk >= 57344 ? (kk[Gk.offset] = 224 | Qk >> 12, kk[Gk.offset + 1] = 128 | Qk >> 6 & 63, kk[Gk.offset + 2] = 128 | 63 & Qk, Gk.offset += 3) : (hk++, Qk = 65536 + ((1023 & Qk) << 10 | 1023 & mk.charCodeAt(hk)), kk[Gk.offset] = 240 | Qk >> 18, kk[Gk.offset + 1] = 128 | Qk >> 12 & 63, kk[Gk.offset + 2] = 128 | Qk >> 6 & 63, kk[Gk.offset + 3] = 128 | 63 & Qk, Gk.offset += 4)
    }

    function zk(kk, mk, Gk) {
      kk[Gk.offset++] = 255 & mk
    }

    function Ak(kk, mk, Gk) {
      kk[Gk.offset++] = 255 & mk, kk[Gk.offset++] = mk >> 8 & 255
    }

    function yk(kk, mk, Gk) {
      kk[Gk.offset++] = 255 & mk, kk[Gk.offset++] = mk >> 8 & 255
    }

    function Fk(kk, mk, Gk) {
      kk[Gk.offset++] = 255 & mk, kk[Gk.offset++] = mk >> 8 & 255, kk[Gk.offset++] = mk >> 16 & 255, kk[Gk.offset++] = mk >> 24 & 255
    }

    function fk(kk, mk, Gk) {
      const Qk = mk >> 24,
        hk = mk >> 16,
        ck = mk >> 8,
        xk = mk;
      kk[Gk.offset++] = 255 & xk, kk[Gk.offset++] = 255 & ck, kk[Gk.offset++] = 255 & hk, kk[Gk.offset++] = 255 & Qk
    }

    function rk(kk, mk, Gk) {
      const Qk = Math.floor(mk / Math.pow(2, 32));
      fk(kk, mk >>> 0, Gk), fk(kk, Qk, Gk)
    }

    function sk(kk, mk, Gk) {
      const Qk = mk / Math.pow(2, 32) | 0;
      fk(kk, mk >>> 0, Gk), fk(kk, Qk, Gk)
    }

    function km(kk, mk, Gk) {
      tk[0] = mk, Fk(kk, bk[0], Gk)
    }

    function mm(kk, mk, Gk) {
      Bk[0] = mk, Fk(kk, bk[0], Gk), Fk(kk, bk[1], Gk)
    }
    const Gm = {
        int8: zk,
        uint8: function(kk, mk, Gk) {
          kk[Gk.offset++] = 255 & mk
        },
        int16: Ak,
        uint16: yk,
        int32: Fk,
        uint32: fk,
        int64: rk,
        uint64: sk,
        bigint64: function(kk, mk, Gk) {
          Nk[0] = BigInt.asIntN(64, mk), Fk(kk, bk[0], Gk), Fk(kk, bk[1], Gk)
        },
        biguint64: function(kk, mk, Gk) {
          Nk[0] = BigInt.asIntN(64, mk), Fk(kk, bk[0], Gk), Fk(kk, bk[1], Gk)
        },
        float32: km,
        float64: mm,
        boolean: function(kk, mk, Gk) {
          kk[Gk.offset++] = mk ? 1 : 0
        },
        string: function(kk, mk, Gk) {
          mk || (mk = "");
          let Qk = Wk(mk, "utf8"),
            hk = 0;
          if (Qk < 32) kk[Gk.offset++] = 160 | Qk, hk = 1;
          else if (Qk < 256) kk[Gk.offset++] = 217, kk[Gk.offset++] = Qk, hk = 2;
          else if (Qk < 65536) kk[Gk.offset++] = 218, yk(kk, Qk, Gk), hk = 3;
          else {
            if (!(Qk < 4294967296)) throw new Error("String too long");
            kk[Gk.offset++] = 219, fk(kk, Qk, Gk), hk = 5
          }
          return Vk(kk, mk, Gk), hk + Qk
        },
        number: function kk(mk, Gk, Qk) {
          return isNaN(Gk) ? kk(mk, 0, Qk) : isFinite(Gk) ? Gk !== (0 | Gk) ? Math.abs(Gk) <= 34028235e31 && (tk[0] = Gk, Math.abs(Math.abs(tk[0]) - Math.abs(Gk)) < 1e-4) ? (mk[Qk.offset++] = 202, km(mk, Gk, Qk), 5) : (mk[Qk.offset++] = 203, mm(mk, Gk, Qk), 9) : Gk >= 0 ? Gk < 128 ? (mk[Qk.offset++] = 255 & Gk, 1) : Gk < 256 ? (mk[Qk.offset++] = 204, mk[Qk.offset++] = 255 & Gk, 2) : Gk < 65536 ? (mk[Qk.offset++] = 205, yk(mk, Gk, Qk), 3) : Gk < 4294967296 ? (mk[Qk.offset++] = 206, fk(mk, Gk, Qk), 5) : (mk[Qk.offset++] = 207, sk(mk, Gk, Qk), 9) : Gk >= -32 ? (mk[Qk.offset++] = 224 | Gk + 32, 1) : Gk >= -128 ? (mk[Qk.offset++] = 208, zk(mk, Gk, Qk), 2) : Gk >= -32768 ? (mk[Qk.offset++] = 209, Ak(mk, Gk, Qk), 3) : Gk >= -2147483648 ? (mk[Qk.offset++] = 210, Fk(mk, Gk, Qk), 5) : (mk[Qk.offset++] = 211, rk(mk, Gk, Qk), 9) : kk(mk, Gk > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, Qk)
        },
        utf8Write: Vk,
        utf8Length: Wk
      },
      Qm = new ArrayBuffer(8),
      hm = new Int32Array(Qm),
      cm = new Float32Array(Qm),
      xm = new Float64Array(Qm),
      Hm = new BigUint64Array(Qm),
      Jm = new BigInt64Array(Qm);

    function dm(kk, mk, Gk) {
      Gk > kk.length - mk.offset && (Gk = kk.length - mk.offset);
      for (var Qk = "", hk = 0, ck = mk.offset, xk = mk.offset + Gk; ck < xk; ck++) {
        var Hk = kk[ck];
        if (0 !== (128 & Hk))
          if (192 !== (224 & Hk))
            if (224 !== (240 & Hk)) {
              if (240 !== (248 & Hk)) {
                console.error("decode.utf8Read(): Invalid byte " + Hk + " at offset " + ck + ". Skip to end of string: " + (mk.offset + Gk));
                break
              }(hk = (7 & Hk) << 18 | (63 & kk[++ck]) << 12 | (63 & kk[++ck]) << 6 | 63 & kk[++ck]) >= 65536 ? (hk -= 65536, Qk += String.fromCharCode(55296 + (hk >>> 10), 56320 + (1023 & hk))) : Qk += String.fromCharCode(hk)
            } else Qk += String.fromCharCode((15 & Hk) << 12 | (63 & kk[++ck]) << 6 | 63 & kk[++ck]);
        else Qk += String.fromCharCode((31 & Hk) << 6 | 63 & kk[++ck]);
        else Qk += String.fromCharCode(Hk)
      }
      return mk.offset += Gk, Qk
    }

    function Zm(kk, mk) {
      return jm(kk, mk) << 24 >> 24
    }

    function jm(kk, mk) {
      return kk[mk.offset++]
    }

    function Mm(kk, mk) {
      return nm(kk, mk) << 16 >> 16
    }

    function nm(kk, mk) {
      return kk[mk.offset++] | kk[mk.offset++] << 8
    }

    function em(kk, mk) {
      return kk[mk.offset++] | kk[mk.offset++] << 8 | kk[mk.offset++] << 16 | kk[mk.offset++] << 24
    }

    function Xm(kk, mk) {
      return em(kk, mk) >>> 0
    }

    function Um(kk, mk) {
      return hm[0] = em(kk, mk), cm[0]
    }

    function gm(kk, mk) {
      return hm[0] = em(kk, mk), hm[1] = em(kk, mk), xm[0]
    }

    function lm(kk, mk) {
      const Gk = Xm(kk, mk);
      return em(kk, mk) * Math.pow(2, 32) + Gk
    }

    function pm(kk, mk) {
      const Gk = Xm(kk, mk);
      return Xm(kk, mk) * Math.pow(2, 32) + Gk
    }
    const qm = {
        utf8Read: dm,
        int8: Zm,
        uint8: jm,
        int16: Mm,
        uint16: nm,
        int32: em,
        uint32: Xm,
        float32: Um,
        float64: gm,
        int64: lm,
        uint64: pm,
        bigint64: function(kk, mk) {
          return hm[0] = em(kk, mk), hm[1] = em(kk, mk), Jm[0]
        },
        biguint64: function(kk, mk) {
          return hm[0] = em(kk, mk), hm[1] = em(kk, mk), Hm[0]
        },
        boolean: function(kk, mk) {
          return jm(kk, mk) > 0
        },
        string: function(kk, mk) {
          const Gk = kk[mk.offset++];
          let Qk;
          return Gk < 192 ? Qk = 31 & Gk : 217 === Gk ? Qk = jm(kk, mk) : 218 === Gk ? Qk = nm(kk, mk) : 219 === Gk && (Qk = Xm(kk, mk)), dm(kk, mk, Qk)
        },
        number: function(kk, mk) {
          const Gk = kk[mk.offset++];
          return Gk < 128 ? Gk : 202 === Gk ? Um(kk, mk) : 203 === Gk ? gm(kk, mk) : 204 === Gk ? jm(kk, mk) : 205 === Gk ? nm(kk, mk) : 206 === Gk ? Xm(kk, mk) : 207 === Gk ? pm(kk, mk) : 208 === Gk ? Zm(kk, mk) : 209 === Gk ? Mm(kk, mk) : 210 === Gk ? em(kk, mk) : 211 === Gk ? lm(kk, mk) : Gk > 223 ? -1 * (255 - Gk + 1) : void 0
        },
        stringCheck: function(kk, mk) {
          const Gk = kk[mk.offset];
          return Gk < 192 && Gk > 160 || 217 === Gk || 218 === Gk || 219 === Gk
        }
      },
      Cm = {},
      om = new Map;

    function Rm(kk, mk) {
      mk.constructor && (Object.prototype.hasOwnProperty.call(mk, "constructor") && null == mk.constructor[Symbol.metadata] && ck(mk.constructor), om.set(mk.constructor, kk), Cm[kk] = mk), mk.encode && (Gm[kk] = mk.encode), mk.decode && (qm[kk] = mk.decode)
    }

    function Pm(kk) {
      for (const mk in kk) Rm(mk, kk[mk]);
      return kk => oQ(kk)
    }
    const Lm = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function im() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function Im(kk) {
      return kk._stream ??= im()
    }

    function Tm(kk, mk, Gk) {
      0 === mk.activeViews.size && Im(kk).broadcastPending.add(Gk)
    }

    function Sm(kk, mk, Gk, Qk) {
      const ck = kk._stream;
      if (void 0 === ck) return !0;
      let xk = !1;
      return ck.broadcastPending.delete(Qk) ? xk = !0 : ck.sentBroadcast.delete(Qk) && ck.broadcastDeletes.add(Qk), mk.forEachActiveView((kk => {
        const mk = ck.pendingByView.get(kk.id);
        if (mk?.has(Qk)) return mk.delete(Qk), void(xk = !0);
        const Hk = ck.sentByView.get(kk.id);
        if (Hk?.has(Qk)) {
          Hk.delete(Qk);
          let mk = kk.changes.get(Gk);
          void 0 === mk && (mk = new Map, kk.changes.set(Gk, mk)), mk.set(Qk, hk.DELETE)
        }
      })), xk
    }

    function um(kk, mk) {
      const Gk = kk._stream?.pendingByView;
      if (void 0 === Gk) return !1;
      for (const [Qk, hk] of Gk)
        if (hk.size > 0 && void 0 !== mk.activeViews.get(Qk)?.deref()) return !0;
      return !1
    }

    function Dm(kk) {
      const mk = kk._stream;
      return void 0 !== mk && (mk.broadcastPending.size > 0 || mk.broadcastDeletes.size > 0)
    }

    function am(kk, mk, Gk) {
      const Qk = Im(kk);
      let hk = Qk.pendingByView.get(mk);
      void 0 === hk && (hk = new Set, Qk.pendingByView.set(mk, hk)), hk.add(Gk)
    }

    function wm(kk, mk) {
      const Gk = kk._stream;
      void 0 !== Gk && (Gk.pendingByView.delete(mk), Gk.sentByView.delete(mk), Gk.priorityByView?.delete(mk))
    }
    const Em = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function Ym(kk) {
      if (null == kk || "object" !== typeof kk) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: mk,
        max: Gk
      } = kk;
      if ("number" !== typeof mk || "number" !== typeof Gk || !(Gk > mk) || !Number.isFinite(mk) || !Number.isFinite(Gk)) throw new Error(`t.quantized(): require finite min < max (got min=${mk}, max=${Gk}).`);
      const Qk = kk.bits ?? 16;
      if (8 !== Qk && 16 !== Qk && 32 !== Qk) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${Qk}).`);
      const hk = kk.mode ?? "clamp";
      if ("clamp" !== hk && "wrap" !== hk) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(hk)}).`);
      const ck = "wrap" === hk,
        xk = Math.pow(2, Qk);
      return {
        min: mk,
        max: Gk,
        bits: Qk,
        wrap: ck,
        wire: Em[Qk],
        range: Gk - mk,
        span: ck ? xk : mk === -Gk ? xk - 2 : xk - 1
      }
    }

    function Om(kk) {
      return null !== kk && "object" === typeof kk && void 0 !== kk.quantized
    }

    function Km(kk, mk) {
      if (kk.wrap) {
        if (!Number.isFinite(mk)) return 0;
        const Gk = kk.range;
        let Qk = (mk - kk.min) % Gk;
        Qk < 0 && (Qk += Gk);
        const hk = kk.span;
        return Math.floor(Qk / Gk * hk + .5) % hk
      }
      if (mk !== mk) return 0;
      const Gk = mk < kk.min ? kk.min : mk > kk.max ? kk.max : mk;
      return Math.floor((Gk - kk.min) / kk.range * kk.span + .5)
    }

    function bm(kk, mk) {
      return kk.min + mk / kk.span * kk.range
    }

    function tm(kk) {
      const mk = Gm[kk.wire];
      return (Gk, Qk, hk) => mk(Gk, Km(kk, Qk), hk)
    }
    class Bm {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(kk) {
        const mk = Object.getPrototypeOf(kk);
        if (mk !== SQ) {
          let Gk = Bm.inheritedTypes.get(mk);
          Gk || (Gk = new Set, Bm.inheritedTypes.set(mk, Gk)), Gk.add(kk)
        }
      }
      static cache(kk) {
        let mk = Bm.cachedContexts.get(kk);
        return mk || (mk = new Bm(kk), Bm.cachedContexts.set(kk, mk)), mk
      }
      constructor(kk) {
        kk && this.discoverTypes(kk)
      }
      has(kk) {
        return this.schemas.has(kk)
      }
      get(kk) {
        return this.types[kk]
      }
      add(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(kk) && (this.types[mk] = kk, null == kk[Symbol.metadata] && Fm.initialize(kk), this.schemas.set(kk, mk), !0)
      }
      getTypeId(kk) {
        return this.schemas.get(kk)
      }
      discoverTypes(kk) {
        if (!this.add(kk)) return;
        Bm.inheritedTypes.get(kk)?.forEach((kk => {
          this.discoverTypes(kk)
        }));
        let mk = kk;
        for (;
          (mk = Object.getPrototypeOf(mk)) && mk !== SQ && mk !== Function.prototype;) this.discoverTypes(mk);
        const Gk = kk[Symbol.metadata];
        (Gk[vk] || Gk[Ek]) && (this.hasFilters = !0);
        for (const Qk in Gk) {
          const kk = Gk[Qk].type;
          if ("string" !== typeof kk && !Om(kk))
            if ("function" === typeof kk) this.discoverTypes(kk);
            else {
              const mk = Object.values(kk)[0];
              if ("string" === typeof mk) continue;
              this.discoverTypes(mk)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function Nm(kk) {
      const mk = Vm(kk);
      return mk ? {
        complexTypeKlass: Cm[mk],
        childType: kk[mk]
      } : {
        complexTypeKlass: !1,
        childType: kk
      }
    }

    function Wm(kk, mk) {
      const Gk = zm(kk),
        Qk = Vm(Gk),
        hk = Qk && Vm(Gk[Qk]);
      if (hk) throw new Error(`${mk?`${mk}: `:""}@colyseus/schema: nested collections are not supported ("${Qk}" of "${hk}"). Collections can only hold primitive types or Schema classes, wrap the inner ${hk} in a Schema class.`);
      return Gk
    }

    function Vm(kk) {
      return "object" === typeof kk && null !== kk ? Object.keys(kk).find((kk => void 0 !== Cm[kk])) : void 0
    }

    function zm(kk) {
      if ("object" !== typeof kk || null === kk) return kk;
      if (Array.isArray(kk)) return {
        array: zm(kk[0])
      };
      const mk = function(kk) {
        const mk = Object.keys(kk),
          Gk = mk.filter((kk => /\d+/.test(kk)));
        if (Gk.length > 0 && Gk.length === mk.length / 2 && kk[kk[Gk[0]]] == Gk[0]) return "number";
        if (mk.length > 0 && mk.every((mk => kk[mk] === mk))) return "string"
      }(kk);
      if (mk) return mk;
      if (Om(kk)) return "string" === typeof kk.quantized.wire ? kk : {
        quantized: Ym(kk.quantized)
      };
      if (void 0 !== kk.type) return zm(kk.type);
      const Gk = Vm(kk);
      return Gk && (kk[Gk] = zm(kk[Gk])), kk
    }
    const Am = [Tk, uk, Dk, ak, wk, Ek, ik];

    function ym(kk, mk, Gk) {
      kk[mk] || Object.defineProperty(kk, mk, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), kk[mk].push(Gk)
    }
    const Fm = {
        addField(kk, mk, Gk, Qk, hk) {
          if (mk >= 63) throw new Error(`Can't define field '${Gk}'.\nSchema instances may only have up to 63 fields.`);
          kk[mk] = Object.assign(kk[mk] || {}, {
            type: Qk,
            index: mk,
            name: Gk
          }), Object.defineProperty(kk, Pk, {
            value: kk[Pk] || {},
            enumerable: !1,
            configurable: !0
          }), kk[Pk][Gk] = hk || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(kk, Ik, {
            value: mk,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(kk, Gk, {
            value: mk,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof kk[mk].type || Om(kk[mk].type) || (void 0 === kk[Tk] && Object.defineProperty(kk, Tk, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), kk[Tk].push(mk));
          const ck = kk[mk].type;
          if (ck && "object" === typeof ck && void 0 !== ck.stream) {
            if (void 0 !== ck.array) throw new Error(Lm);
            kk[mk].stream = !0, kk[Ek] || Object.defineProperty(kk, Ek, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), kk[Ek].includes(mk) || kk[Ek].push(mk);
            const hk = Qk?.priority;
            "function" === typeof hk && Fm.setStreamPriority(kk, Gk, hk)
          }
        },
        setTag(kk, mk, Gk) {
          const Qk = kk[mk];
          if (kk[Qk].tag = Gk, kk[vk] || (Object.defineProperty(kk, vk, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(kk, Sk, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), kk[vk].push(Qk), Gk < 0) kk[Sk][Gk] || (kk[Sk][Gk] = []), kk[Sk][Gk].push(Qk);
          else
            for (let hk = Gk; hk > 0; hk &= hk - 1) {
              const mk = hk & -hk;
              kk[Sk][mk] || (kk[Sk][mk] = []), kk[Sk][mk].push(Qk)
            }
        },
        setUnreliable(kk, mk) {
          const Gk = kk[mk];
          if ("string" !== typeof kk[Gk].type) throw new Error(`@unreliable cannot be applied to ref-type field "${mk}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          kk[Gk].unreliable = !0, kk[uk] || Object.defineProperty(kk, uk, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), kk[uk].push(Gk)
        },
        setPatchOnly(kk, mk) {
          const Gk = kk[mk];
          if (kk[Gk].fullStateOnly) throw new Error(`field "${mk}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          kk[Gk].patchOnly = !0, ym(kk, Dk, Gk), ym(kk, ak, Gk)
        },
        setDeprecated(kk, mk) {
          const Gk = kk[mk];
          kk[Gk].deprecated = !0, ym(kk, ak, Gk), Object.defineProperty(kk, Gk, {
            value: kk[Gk],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(kk, mk) {
          const Gk = kk[mk];
          if (kk[Gk].patchOnly) throw new Error(`field "${mk}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          kk[Gk].fullStateOnly = !0, ym(kk, wk, Gk)
        },
        setStream(kk, mk) {
          const Gk = kk[mk];
          kk[Gk].stream = !0, kk[Ek] || Object.defineProperty(kk, Ek, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), kk[Ek].push(Gk)
        },
        setStreamPriority(kk, mk, Gk) {
          const Qk = kk[mk];
          kk[Yk] || Object.defineProperty(kk, Yk, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), kk[Yk][Qk] = Gk
        },
        getStreamPriority: (kk, mk) => kk?.[Yk]?.[mk],
        defineField(kk, mk, Gk, Qk, hk) {
          const ck = Wm(hk, `${kk.name}.${Qk}`),
            {
              complexTypeKlass: xk,
              childType: Hk
            } = Nm(ck);
          Fm.addField(mk, Gk, Qk, ck, PQ(Qk, Gk, Hk, xk)), mk[Pk][Qk] && Object.defineProperty(kk.prototype, Qk, mk[Pk][Qk]), ("string" === typeof ck || Om(ck)) && (mk[ik] || Object.defineProperty(mk, ik, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), mk[ik][Gk] = "string" === typeof ck ? Gm[ck] : tm(ck.quantized))
        },
        setFields(kk, mk) {
          const Gk = kk.prototype.constructor;
          Bm.register(Gk);
          const Qk = Object.getPrototypeOf(Gk),
            hk = Qk && Qk[Symbol.metadata],
            ck = Fm.initialize(Gk);
          Gk[Jk] || (Gk[Jk] = SQ[Jk]), Gk[dk] || (Gk[dk] = SQ[dk]), Gk[Zk] || (Gk[Zk] = SQ[Zk]), Gk.prototype.toJSON || (Gk.prototype.toJSON = SQ.prototype.toJSON);
          let xk = ck[Ik] ?? (hk && hk[Ik]) ?? -1;
          xk++, ck[ik] || Object.defineProperty(ck, ik, {
            value: hk?.[ik] ? [...hk[ik]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const Hk in mk) {
            if (void 0 !== ck[Hk]) throw new Error(`@colyseus/schema: Duplicate '${Hk}' definition on '${Gk.name||"(anonymous)"}'.`);
            Fm.defineField(Gk, ck, xk, Hk, mk[Hk]), xk++
          }
          return kk
        },
        isDeprecated: (kk, mk) => !0 === kk[mk].deprecated,
        initialize(kk) {
          const mk = Object.getPrototypeOf(kk),
            Gk = mk[Symbol.metadata];
          let Qk = kk[Symbol.metadata] ?? Object.create(null);
          if (mk !== SQ && Qk === Gk && (Qk = Object.create(null), Gk)) {
            Object.setPrototypeOf(Qk, Gk), Object.defineProperty(Qk, Ik, {
              value: Gk[Ik],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== Gk[vk] && (Object.defineProperty(Qk, vk, {
              value: [...Gk[vk]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(Qk, Sk, {
              value: {
                ...Gk[Sk]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const kk of Am) {
              const mk = Gk[kk];
              void 0 !== mk && Object.defineProperty(Qk, kk, {
                value: [...mk],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(Qk, Pk, {
              value: {
                ...Gk[Pk]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(kk, Symbol.metadata, {
            value: Qk,
            writable: !1,
            configurable: !0
          }), Qk
        },
        isValidInstance: kk => kk.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(kk.constructor[Symbol.metadata], Ik),
        getFields(kk) {
          const mk = kk[Symbol.metadata],
            Gk = {};
          for (let Qk = 0; Qk <= mk[Ik]; Qk++) Gk[mk[Qk].name] = mk[Qk].type;
          return Gk
        },
        hasViewTagAtIndex: (kk, mk) => kk?.[vk]?.includes(mk),
        hasUnreliableAtIndex: (kk, mk) => kk?.[uk]?.includes(mk),
        hasPatchOnlyAtIndex: (kk, mk) => kk?.[Dk]?.includes(mk),
        hasFullStateOnlyAtIndex: (kk, mk) => kk?.[wk]?.includes(mk),
        hasStreamAtIndex: (kk, mk) => kk?.[Ek]?.includes(mk)
      },
      fm = (kk, mk, Gk) => kk(mk, Gk);
    class rm {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(kk) {
        this.ops = new Uint8Array(Math.max(kk + 1, 1))
      }
      record(kk, mk) {
        const Gk = this.ops[kk];
        0 === Gk ? this.ops[kk] = mk : (Gk === hk.DELETE || Gk === hk.ADD && mk === hk.DELETE_AND_ADD) && (this.ops[kk] = hk.DELETE_AND_ADD), kk < 32 ? this.dirtyLow |= 1 << kk : this.dirtyHigh |= 1 << kk - 32
      }
      recordDelete(kk, mk) {
        this.ops[kk] = mk, kk < 32 ? this.dirtyLow |= 1 << kk : this.dirtyHigh |= 1 << kk - 32
      }
      recordRaw(kk, mk) {
        this.record(kk, mk)
      }
      operationAt(kk) {
        const mk = this.ops[kk];
        return 0 === mk ? void 0 : mk
      }
      setOperationAt(kk, mk) {
        this.ops[kk] = mk
      }
      forEach(kk) {
        this.forEachWithCtx(kk, fm)
      }
      forEachWithCtx(kk, mk) {
        let Gk = this.dirtyLow,
          Qk = this.dirtyHigh;
        const hk = this.ops;
        for (; 0 !== Gk;) {
          const Qk = Gk & -Gk,
            ck = 31 - Math.clz32(Qk);
          Gk ^= Qk, mk(kk, ck, hk[ck])
        }
        for (; 0 !== Qk;) {
          const Gk = Qk & -Qk,
            ck = 31 - Math.clz32(Gk) + 32;
          Qk ^= Gk, mk(kk, ck, hk[ck])
        }
      }
      size() {
        return kG(this.dirtyLow) + kG(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class sm {
      kE = new Map;
      pureOps = [];
      record(kk, mk) {
        const Gk = this.kE.get(kk);
        void 0 === Gk ? this.kE.set(kk, mk) : (Gk === hk.DELETE || Gk === hk.ADD && mk === hk.DELETE_AND_ADD) && this.kE.set(kk, hk.DELETE_AND_ADD)
      }
      recordDelete(kk, mk) {
        this.kE.set(kk, mk)
      }
      recordRaw(kk, mk) {
        this.kE.set(kk, mk)
      }
      recordPure(kk) {
        this.pureOps.push([this.kE.size, kk])
      }
      operationAt(kk) {
        return this.kE.get(kk)
      }
      setOperationAt(kk, mk) {
        this.kE.has(kk) && this.kE.set(kk, mk)
      }
      forEach(kk) {
        this.forEachWithCtx(kk, fm)
      }
      forEachWithCtx(kk, mk) {
        const Gk = this.pureOps;
        if (Gk.length > 0) {
          let Qk = 0,
            hk = 0;
          for (const [ck, xk] of this.kE) {
            for (; Qk < Gk.length && Gk[Qk][0] <= hk;) {
              const hk = Gk[Qk++][1];
              mk(kk, -hk, hk)
            }
            mk(kk, ck, xk), hk++
          }
          for (; Qk < Gk.length;) {
            const hk = Gk[Qk++][1];
            mk(kk, -hk, hk)
          }
        } else
          for (const [Qk, hk] of this.kE) mk(kk, Qk, hk)
      }
      size() {
        return this.kE.size + this.pureOps.length
      }
      has() {
        return this.kE.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.kE.clear(), this.pureOps.length = 0
      }
      shift(kk) {
        const mk = new Map;
        for (const [Gk, Qk] of this.kE) mk.set(Gk + kk, Qk);
        this.kE = mk
      }
    }

    function kG(kk) {
      return 16843009 * ((kk = (858993459 & (kk -= kk >>> 1 & 1431655765)) + (kk >>> 2 & 858993459)) + (kk >>> 4) & 252645135) >>> 24
    }

    function mG(kk) {
      if (void 0 === kk) return 0;
      let mk = 0;
      for (let Gk = 0, Qk = kk.length; Gk < Qk; Gk++) {
        const Qk = kk[Gk];
        Qk < 32 && (mk |= 1 << Qk)
      }
      return mk
    }

    function GG(kk) {
      const mk = kk.constructor;
      if (Object.prototype.hasOwnProperty.call(mk, Lk)) return mk[Lk];
      const Gk = mk[Symbol.metadata],
        Qk = Fm.isValidInstance(kk),
        hk = (Gk?.[vk]?.length ?? 0) > 0,
        ck = function(kk) {
          const mk = [],
            Gk = [],
            Qk = [],
            hk = [],
            ck = kk?.[Ik];
          if (void 0 === ck) return {
            names: mk,
            types: Gk,
            tags: Qk,
            encoders: hk
          };
          const xk = kk[ik];
          for (let Hk = 0; Hk <= ck; Hk++) {
            const ck = kk[Hk];
            void 0 !== ck ? (mk[Hk] = ck.name, Gk[Hk] = ck.type, Qk[Hk] = ck.tag, hk[Hk] = xk?.[Hk]) : (mk[Hk] = void 0, Gk[Hk] = void 0, Qk[Hk] = void 0, hk[Hk] = void 0)
          }
          return {
            names: mk,
            types: Gk,
            tags: Qk,
            encoders: hk
          }
        }(Gk),
        xk = Qk && !hk ? void 0 : mk[jk],
        Hk = {
          encoder: mk[dk],
          filter: xk,
          metadata: Gk,
          isSchema: Qk,
          filterBitmask: Qk ? mG(Gk?.[vk]) : 0,
          hasAnyFullStateOnly: (Gk?.[wk]?.length ?? 0) > 0,
          hasAnyUnreliable: (Gk?.[uk]?.length ?? 0) > 0,
          hasAnyStream: (Gk?.[Ek]?.length ?? 0) > 0,
          hasAnyView: hk,
          fullStateOnlyBitmask: mG(Gk?.[wk]),
          unreliableBitmask: mG(Gk?.[uk]),
          streamBitmask: mG(Gk?.[Ek]),
          names: ck.names,
          types: ck.types,
          tags: ck.tags,
          encoders: ck.encoders
        };
      return Object.defineProperty(mk, Lk, {
        value: Hk,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), Hk
    }

    function QG(kk, mk) {
      if (void 0 !== kk.parentRef && mk(kk.parentRef, kk._parentIndex)) return !0;
      for (let Gk = kk.extraParents; void 0 !== Gk; Gk = Gk.next)
        if (mk(Gk.ref, Gk.index)) return !0;
      return !1
    }
    const hG = (kk, mk) => {
        kk.isFieldUnreliable(mk) ? kk.ensureUnreliableRecorder().record(mk, hk.ADD) : kk.record(mk, hk.ADD)
      },
      cG = (kk, mk) => kk(mk);

    function xG(kk, mk, Gk) {
      const Qk = kk.refTarget;
      if (void 0 !== Qk[Uk]) {
        if (kk.isPatchOnly) return;
        if (Array.isArray(Qk.items)) {
          const kk = Qk.items;
          for (let Qk = 0, hk = kk.length; Qk < hk; Qk++) void 0 !== kk[Qk] && Gk(mk, Qk)
        } else if (void 0 !== Qk.journal)
          for (const [kk, hk] of Qk.journal.keyByIndex) Qk.$items.has(hk) && Gk(mk, kk);
        else if (void 0 !== Qk.$items)
          for (const kk of Qk.$items.keys()) Gk(mk, kk)
      } else {
        const hk = kk.metadata;
        if (!hk) return;
        const ck = hk[Ik] ?? -1,
          xk = hk[ak],
          Hk = kk.encDescriptor.names;
        for (let kk = 0; kk <= ck; kk++) {
          const hk = Hk[kk];
          if (void 0 === hk) continue;
          if (xk && xk.includes(kk)) continue;
          const ck = Qk[hk];
          void 0 !== ck && null !== ck && Gk(mk, kk)
        }
      }
    }

    function HG(kk, mk, Gk, Qk) {
      ! function(kk, mk, Gk) {
        if (!mk) return;
        const Qk = mk[Xk],
          hk = !Qk._isSchema;
        let ck;
        hk ? (mk = Qk.parent, Gk = Qk.parentIndex, ck = mk?.[Xk].metadata) : ck = Qk.metadata;
        const xk = (ck?.[Dk]?.includes(Gk) ? iG : 0) | (ck?.[wk]?.includes(Gk) ? IG : 0),
          Hk = Qk.flags & SG | xk,
          Jk = kk.flags;
        kk.flags = Jk | Hk;
        Hk & ~Jk & IG && (kk.reset(), kk.unreliableRecorder?.reset());
        const dk = kk.root?.types;
        if (!dk?.hasFilters) return;
        const Zk = ck?.[vk]?.includes(Gk) ?? !1,
          jk = ck?.[Ek]?.includes(Gk) ?? !1,
          Mk = Qk.isFiltered || Zk || jk;
        if (kk.isFiltered = Mk, jk && !hk) {
          kk.isStreamCollection = !0;
          const mk = Im(kk.ref);
          if (void 0 === mk.priority) {
            const kk = Fm.getStreamPriority(ck, Gk);
            void 0 !== kk && (mk.priority = kk)
          }
          kk.root?.registerStream(kk.ref)
        }
        if (Mk) {
          const mk = dG(kk);
          kk.isVisibilitySharedWithParent = Qk.isFiltered && mk && !jk && (!Zk || hk && ck[Gk].tag !== UQ)
        }
      }(kk, mk, Gk), kk.isFullStateOnly || (kk.has() && kk.root?.enqueueChangeTree(kk), kk.unreliableRecorder?.has() && kk.root?.enqueueUnreliable(kk), kk.has() || kk.unreliableRecorder?.has() || kk.root?.enqueueChangeTree(kk))
    }

    function JG(kk) {
      const mk = kk.pendingFilterRefresh;
      for (let Gk = 0; Gk < mk.length; Gk++) {
        const kk = mk[Gk];
        0 !== (kk.flags & vG) && ZG(kk)
      }
      mk.length = 0
    }

    function dG(kk) {
      return kk._isSchema || "string" !== typeof kk.refTarget[Uk]
    }

    function ZG(kk) {
      kk.flags &= ~vG;
      const mk = kk.root;
      if (void 0 === mk || void 0 === kk.parentRef) return;
      const Gk = dG(kk);
      let Qk = XG(kk, kk.parentRef, kk._parentIndex, Gk);
      for (let ck = kk.extraParents; void 0 !== ck && Qk !== eG; ck = ck.next) Qk |= XG(kk, ck.ref, ck.index, Gk);
      if (0 === Qk) return;
      kk.isVisibilitySharedWithParent = 0 !== (Qk & nG);
      const hk = 0 === (Qk & MG);
      hk !== kk.isFiltered && (kk.isFiltered = hk, hk || kk.isFullStateOnly || (kk.forEachLiveWithCtx(kk, hG), kk.has() && mk.enqueueChangeTree(kk), kk.unreliableRecorder?.has() && mk.enqueueUnreliable(kk)), kk.forEachChildWithCtx(kk, UG))
    }
    const jG = 1,
      MG = 2,
      nG = 4,
      eG = jG | MG | nG;

    function XG(kk, mk, Gk, Qk) {
      const hk = mk[Xk];
      if (hk.root !== kk.root || ! function(kk, mk, Gk) {
          const Qk = mk.refTarget;
          if (mk.isArray) {
            const mk = Qk.items,
              hk = mk[Gk];
            if (void 0 !== hk && hk[Xk] === kk) return !0;
            for (let Gk = 0, Qk = mk.length; Gk < Qk; Gk++) {
              const Qk = mk[Gk];
              if (void 0 !== Qk && Qk[Xk] === kk) return !0
            }
            return !1
          }
          const hk = mk.getValue(Gk);
          return void 0 !== hk && hk[Xk] === kk
        }(kk, hk, Gk)) return 0;
      hk.flags & vG && ZG(hk);
      let ck = jG;
      if (hk._isSchema) {
        void 0 !== hk.encDescriptor.tags[Gk] || hk.isFieldStream(Gk) || (hk.isFiltered ? Qk && (ck |= nG) : ck |= MG)
      } else if (hk.isFiltered) {
        if (Qk && !hk.isStreamCollection) {
          const kk = hk.parent?.[Xk];
          (kk?._isSchema ? kk.encDescriptor.tags[hk.parentIndex] : void 0) !== UQ && (ck |= nG)
        }
      } else ck |= MG;
      return ck
    }
    const UG = (kk, mk, Gk) => {
      ZG(mk)
    };

    function gG(kk, mk, Gk, Qk) {
      if (kk.addParent(mk, Qk), !Gk) return;
      const hk = Gk.add(kk);
      Gk !== kk.root && (kk.root = Gk, HG(kk, mk, Qk));
      const ck = mk?.[Xk];
      if (void 0 !== ck && void 0 !== ck.subscribedViews && void 0 !== mk[Uk] && function(kk, mk, Gk, Qk) {
          const hk = kk.subscribedViews;
          if (void 0 === hk) return;
          const ck = kk.isStreamCollection,
            xk = ck ? kk.ref : void 0,
            Hk = ck ? void 0 : Gk[Xk];
          for (let Jk = 0, dk = hk.length; Jk < dk; Jk++) {
            let kk = hk[Jk];
            for (; 0 !== kk;) {
              const Gk = kk & -kk;
              kk ^= Gk;
              const dk = 32 * Jk + (31 - Math.clz32(Gk)),
                Zk = Qk.activeViews.get(dk),
                jk = Zk?.deref();
              void 0 !== jk ? ck ? am(xk, dk, mk) : void 0 !== Hk && jk.markVisible(Hk) : hk[Jk] &= ~Gk
            }
          }
        }(ck, Qk, kk.ref, Gk), hk) {
        let mk = CG[oG];
        void 0 === mk && (mk = {
          parentRef: void 0,
          root: void 0
        }, CG[oG] = mk), mk.parentRef = kk.ref, mk.root = Gk, oG++, pG(kk, mk, RG), oG--
      }
    }

    function lG(kk, mk, Gk) {
      kk(mk, Gk)
    }

    function pG(kk, mk, Gk) {
      const Qk = kk.refTarget;
      if (Qk[Uk]) {
        if ("string" !== typeof Qk[Uk]) {
          const kk = Qk.items;
          if (void 0 !== kk)
            for (let Qk = 0, hk = kk.length; Qk < hk; Qk++) {
              const hk = kk[Qk];
              hk && Gk(mk, hk[Xk], Qk)
            } else {
              const kk = Qk.$items,
                hk = Qk._collectionIndexes;
              for (const Qk of kk.keys()) {
                const ck = kk.get(Qk);
                ck && Gk(mk, ck[Xk], hk?.[Qk] ?? Qk)
              }
            }
        }
      } else {
        const hk = kk.metadata,
          ck = hk?.[Tk];
        if (!ck) return;
        const xk = kk.encDescriptor.names;
        for (let kk = 0, Hk = ck.length; kk < Hk; kk++) {
          const hk = ck[kk],
            Hk = Qk[xk[hk]];
          Hk && Gk(mk, Hk[Xk], hk)
        }
      }
    }

    function qG(kk, mk, Gk) {
      mk.root !== kk ? mk.setRoot(kk) : kk.add(mk)
    }
    const CG = [];
    let oG = 0;

    function RG(kk, mk, Gk) {
      if (mk.root === kk.root) return kk.root.add(mk), void kk.root.moveNextToParent(mk);
      mk.setParent(kk.parentRef, kk.root, Gk)
    }

    function PG(kk, mk, Gk) {
      const Qk = (3 & Gk) << 3;
      return Gk < 4 ? kk >>> Qk & 255 : mk >>> Qk & 255
    }
    const LG = (kk, mk, Gk) => kk(mk, Gk);
    const iG = 16,
      IG = 32,
      TG = 128,
      vG = 256,
      SG = iG | IG;
    class uG {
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
      set isFiltered(kk) {
        this.flags = kk ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(kk) {
        this.flags = kk ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(kk) {
        this.flags = kk ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(kk) {
        this.flags = kk ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & iG)
      }
      set isPatchOnly(kk) {
        this.flags = kk ? this.flags | iG : this.flags & ~iG
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & IG)
      }
      set isFullStateOnly(kk) {
        this.flags = kk ? this.flags | IG : this.flags & ~IG
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(kk) {
        this.flags = kk ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & TG)
      }
      set needsRestage(kk) {
        this.flags = kk ? this.flags | TG : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new rm(this.metadata?.[Ik] ?? 0) : new sm), this.unreliableRecorder
      }
      isFieldUnreliable(kk) {
        const mk = this.encDescriptor;
        return !!mk.hasAnyUnreliable && (kk < 32 ? 0 !== (mk.unreliableBitmask & 1 << kk) : Fm.hasUnreliableAtIndex(this.metadata, kk))
      }
      isFieldFullStateOnly(kk) {
        if (this.isFullStateOnly) return !0;
        const mk = this.encDescriptor;
        return !!mk.hasAnyFullStateOnly && (kk < 32 ? 0 !== (mk.fullStateOnlyBitmask & 1 << kk) : Fm.hasFullStateOnlyAtIndex(this.metadata, kk))
      }
      isFieldStream(kk) {
        const mk = this.encDescriptor;
        return !!mk.hasAnyStream && (kk < 32 ? 0 !== (mk.streamBitmask & 1 << kk) : Fm.hasStreamAtIndex(this.metadata, kk))
      }
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
        this.ref = kk, this.refTarget = mk;
        const Gk = GG(kk);
        this.encDescriptor = Gk, this.metadata = Gk.metadata;
        const Qk = Gk.isSchema;
        if (this._isSchema = Qk, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, Qk) {
          const kk = this.metadata?.[Ik] ?? 0;
          kk > 7 && (this.ops = new Uint8Array(kk + 1))
        } else this.collDirty = new Map
      }
      _opAt(kk) {
        const mk = this.ops;
        if (void 0 !== mk) return mk[kk];
        const Gk = (3 & kk) << 3;
        return kk < 4 ? this.opsLow >>> Gk & 255 : this.opsHigh >>> Gk & 255
      }
      _opPut(kk, mk) {
        const Gk = this.ops;
        if (void 0 !== Gk) return void(Gk[kk] = mk);
        const Qk = (3 & kk) << 3,
          hk = ~(255 << Qk);
        kk < 4 ? this.opsLow = this.opsLow & hk | mk << Qk : this.opsHigh = this.opsHigh & hk | mk << Qk
      }
      _markDirty(kk) {
        kk < 32 ? this.dirtyLow |= 1 << kk : this.dirtyHigh |= 1 << kk - 32
      }
      record(kk, mk) {
        if (this._isSchema) {
          const Gk = this._opAt(kk);
          0 === Gk ? this._opPut(kk, mk) : (Gk === hk.DELETE || Gk === hk.ADD && mk === hk.DELETE_AND_ADD) && this._opPut(kk, hk.DELETE_AND_ADD), this._markDirty(kk)
        } else {
          const Gk = this.collDirty,
            Qk = Gk.get(kk);
          let ck;
          ck = void 0 === Qk ? mk : Qk === hk.DELETE || Qk === hk.ADD && mk === hk.DELETE_AND_ADD ? hk.DELETE_AND_ADD : Qk, Gk.set(kk, ck)
        }
      }
      recordDelete(kk, mk) {
        this._isSchema ? (this._opPut(kk, mk), this._markDirty(kk)) : this.collDirty.set(kk, mk)
      }
      recordRaw(kk, mk) {
        this._isSchema ? (this._opPut(kk, mk), this._markDirty(kk)) : this.collDirty.set(kk, mk)
      }
      recordPure(kk) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, kk])
      }
      operationAt(kk) {
        if (this._isSchema) {
          const mk = this._opAt(kk);
          return 0 === mk ? void 0 : mk
        }
        return this.collDirty.get(kk)
      }
      setOperationAt(kk, mk) {
        if (this._isSchema) this._opPut(kk, mk);
        else {
          const Gk = this.collDirty;
          Gk.has(kk) && Gk.set(kk, mk)
        }
      }
      forEach(kk) {
        this.forEachWithCtx(kk, LG)
      }
      forEachWithCtx(kk, mk) {
        if (this._isSchema) {
          let Gk = this.dirtyLow,
            Qk = this.dirtyHigh;
          const hk = this.ops;
          if (void 0 !== hk) {
            for (; 0 !== Gk;) {
              const Qk = Gk & -Gk,
                ck = 31 - Math.clz32(Qk);
              Gk ^= Qk, mk(kk, ck, hk[ck])
            }
            for (; 0 !== Qk;) {
              const Gk = Qk & -Qk,
                ck = 31 - Math.clz32(Gk) + 32;
              Qk ^= Gk, mk(kk, ck, hk[ck])
            }
          } else {
            const Qk = this.opsLow,
              hk = this.opsHigh;
            for (; 0 !== Gk;) {
              const ck = Gk & -Gk,
                xk = 31 - Math.clz32(ck);
              Gk ^= ck, mk(kk, xk, PG(Qk, hk, xk))
            }
          }
          return
        }
        const Gk = this.collDirty,
          Qk = this.collPureOps;
        if (void 0 !== Qk && Qk.length > 0) {
          let hk = 0,
            ck = 0;
          for (const [xk, Hk] of Gk) {
            for (; hk < Qk.length && Qk[hk][0] <= ck;) {
              const Gk = Qk[hk++][1];
              mk(kk, -Gk, Gk)
            }
            mk(kk, xk, Hk), ck++
          }
          for (; hk < Qk.length;) {
            const Gk = Qk[hk++][1];
            mk(kk, -Gk, Gk)
          }
        } else
          for (const [hk, ck] of Gk) mk(kk, hk, ck)
      }
      size() {
        return this._isSchema ? kG(this.dirtyLow) + kG(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(kk, mk) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const Gk = this.collDirty,
          Qk = new Map,
          ck = !this.paused && !this.isFullStateOnly;
        if (kk > 0)
          for (const [hk, xk] of Gk) hk < kk && Qk.set(hk, xk);
        if (ck)
          for (let xk = 0; xk < mk; xk++) Qk.set(kk + xk, hk.ADD);
        for (const [hk, xk] of Gk) hk >= kk && Qk.set(hk + mk, xk);
        this.collDirty = Qk, ck && this.root?.enqueueChangeTree(this)
      }
      removeAt(kk, mk) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const Gk = this.collDirty,
          Qk = kk + mk;
        let hk = !1;
        for (const xk of Gk.keys())
          if (xk >= Qk) {
            hk = !0;
            break
          } if (!hk) {
          for (let mk = kk; mk < Qk; mk++) Gk.delete(mk);
          return
        }
        const ck = new Map;
        for (const [xk, Hk] of Gk) xk < kk ? ck.set(xk, Hk) : xk >= Qk && ck.set(xk - mk, Hk);
        this.collDirty = ck
      }
      unshift(kk) {
        this.insertAt(0, kk)
      }
      setRoot(kk) {
        ! function(kk, mk) {
          kk.root = mk;
          const Gk = mk.add(kk);
          HG(kk, kk.parent, kk.parentIndex), Gk && pG(kk, mk, qG)
        }(this, kk)
      }
      setParent(kk, mk, Gk) {
        gG(this, kk, mk, Gk)
      }
      forEachChild(kk) {
        pG(this, kk, lG)
      }
      forEachChildWithCtx(kk, mk) {
        pG(this, kk, mk)
      }
      forEachLive(kk) {
        xG(this, kk, cG)
      }
      forEachLiveWithCtx(kk, mk) {
        xG(this, kk, mk)
      }
      operation(kk) {
        this.paused || this.isFullStateOnly || (this.recordPure(kk), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(kk, mk, Gk) {
        if (!this.paused && !this.isFieldFullStateOnly(kk)) {
          if (this.isFieldUnreliable(kk) && !this.isNew) {
            const Qk = this.ensureUnreliableRecorder();
            return Gk ? Qk.recordRaw(kk, mk) : Qk.record(kk, mk), void this.root?.enqueueUnreliable(this)
          }
          Gk ? this.recordRaw(kk, mk) : this.record(kk, mk), this.root?.enqueueChangeTree(this)
        }
      }
      change(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hk.ADD;
        this._routeAndRecord(kk, mk, !1)
      }
      indexedOperation(kk, mk) {
        this._routeAndRecord(kk, mk, !0)
      }
      getChange(kk) {
        return this.operationAt(kk)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(kk) {
        const mk = this.paused;
        this.paused = !0;
        try {
          return kk()
        } finally {
          this.paused = mk
        }
      }
      markDirty(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hk.ADD;
        const Gk = this.paused;
        this.paused = !1;
        try {
          this.change(kk, mk)
        } finally {
          this.paused = Gk
        }
      }
      getValue(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[Mk](kk, mk)
      }
      delete(kk, mk) {
        if (void 0 === kk) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${kk}'`)
          } catch (Hh) {
            console.warn(Hh)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(kk)) return this.getValue(kk);
        const Gk = this.isFieldUnreliable(kk) && !this.isNew;
        Gk ? this.ensureUnreliableRecorder().recordDelete(kk, mk ?? hk.DELETE) : this.recordDelete(kk, mk ?? hk.DELETE);
        const Qk = this.getValue(kk);
        return Qk && Qk[Xk] && this.root?.remove(Qk[Xk]), Gk ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), Qk
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[lk]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[lk]?.()
      }
      discard() {
        this._isSchema || this.refTarget[lk]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const kk = kk => {
          if (kk < 0) return;
          const mk = this.getValue(kk);
          mk && mk[Xk] && mk[Xk].discardAll()
        };
        this.forEach(kk), this.unreliableRecorder?.forEach(kk), this.discard()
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
      addParent(kk, mk) {
        ! function(kk, mk, Gk) {
          if (kk.parentRef) {
            if (kk.parentRef[Xk] === mk[Xk]) return void(kk._parentIndex = Gk);
            if (QG(kk, ((kk, Gk) => kk[Xk] === mk[Xk]))) return void(kk._parentIndex = Gk)
          }
          void 0 === kk.parentRef ? (kk.parentRef = mk, kk._parentIndex = Gk) : (kk.extraParents = {
            ref: kk.parentRef,
            index: kk._parentIndex,
            next: kk.extraParents
          }, kk.parentRef = mk, kk._parentIndex = Gk)
        }(this, kk, mk)
      }
      setParentIndex(kk, mk) {
        ! function(kk, mk, Gk) {
          if (void 0 !== kk.extraParents)
            if (kk.parentRef[Xk] !== mk[Xk]) {
              for (let Qk = kk.extraParents; void 0 !== Qk; Qk = Qk.next)
                if (Qk.ref[Xk] === mk[Xk]) return void(Qk.index = Gk)
            } else kk._parentIndex = Gk;
          else kk._parentIndex = Gk
        }(this, kk, mk)
      }
      removeParent() {
        return function(kk, mk) {
          if (kk.parentRef && kk.parentRef[Xk] === mk[Xk]) return kk.extraParents ? (kk.parentRef = kk.extraParents.ref, kk._parentIndex = kk.extraParents.index, kk.extraParents = kk.extraParents.next) : (kk.parentRef = void 0, kk._parentIndex = void 0), !0;
          let Gk = kk.extraParents,
            Qk = null;
          for (; Gk;) {
            if (Gk.ref[Xk] === mk[Xk]) return Qk ? Qk.next = Gk.next : kk.extraParents = Gk.next, !0;
            Qk = Gk, Gk = Gk.next
          }
          return void 0 === kk.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(kk) {
        return function(kk, mk) {
          if (void 0 !== kk.parentRef && mk(kk.parentRef, kk._parentIndex)) return {
            ref: kk.parentRef,
            index: kk._parentIndex
          };
          for (let Gk = kk.extraParents; void 0 !== Gk; Gk = Gk.next)
            if (mk(Gk.ref, Gk.index)) return {
              ref: Gk.ref,
              index: Gk.index
            }
        }(this, kk)
      }
      hasParent(kk) {
        return QG(this, kk)
      }
      indexInParent(kk) {
        return function(kk, mk) {
          if (kk.parentRef && kk.parentRef[Xk] === mk[Xk]) return kk._parentIndex;
          for (let Gk = kk.extraParents; void 0 !== Gk; Gk = Gk.next)
            if (Gk.ref[Xk] === mk[Xk]) return Gk.index
        }(this, kk)
      }
      getAllParents() {
        return function(kk) {
          const mk = [];
          kk.parentRef && mk.push({
            ref: kk.parentRef,
            index: kk._parentIndex
          });
          let Gk = kk.extraParents;
          for (; Gk;) mk.push({
            ref: Gk.ref,
            index: Gk.index
          }), Gk = Gk.next;
          return mk
        }(this)
      }
    }
    class DG {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(kk) {
        this.ref = kk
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
      untracked(kk) {
        return kk()
      }
      markDirty() {}
      forEachChild(kk) {
        const mk = this.ref;
        if (mk[Uk]) {
          if ("string" !== typeof mk[Uk])
            for (const [Gk, Qk] of mk.entries()) Qk && kk(Qk[Xk], mk._collectionIndexes?.[Gk] ?? Gk);
          return
        }
        const Gk = mk.constructor,
          Qk = Gk?.[Symbol.metadata];
        if (!Qk) return;
        const hk = Qk[Tk] ?? [];
        for (let ck = 0; ck < hk.length; ck++) {
          const Gk = hk[ck],
            xk = mk[Qk[Gk].name];
          xk && kk(xk[Xk], Gk)
        }
      }
      forEachChildWithCtx(kk, mk) {
        this.forEachChild(((Gk, Qk) => mk(kk, Gk, Qk)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function aG(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
      var Gk;
      Object.defineProperty(kk, Xk, {
        value: (Gk = mk, new DG(Gk)),
        enumerable: !1,
        writable: !0
      })
    }

    function wG(kk, mk, Gk, Qk, ck, xk, Jk) {
      void 0 !== Jk ? Jk(mk, Qk, xk) : "string" === typeof Gk ? Gm[Gk]?.(mk, Qk, xk) : null != Gk[Symbol.metadata] ? (Gm.number(mk, Qk[Hk], xk), (ck & hk.ADD) === hk.ADD && kk.tryEncodeTypeId(mk, Gk, Qk.constructor, xk)) : Gm.number(mk, Qk[Hk], xk)
    }
    const EG = function(kk, mk, Gk, Qk, ck, xk, Hk, Jk) {
        if (mk[xk.offset++] = 255 & (Qk | ck), ck === hk.DELETE) return;
        const dk = Gk.encDescriptor,
          Zk = Gk.ref,
          jk = Zk[Ck][Qk] ?? Zk[dk.names[Qk]];
        wG(kk, mk, dk.types[Qk], jk, ck, xk, dk.encoders[Qk])
      },
      YG = function(kk, mk, Gk, Qk, ck, xk) {
        if (mk[xk.offset++] = 255 & ck, Gm.number(mk, Qk, xk), ck === hk.DELETE) return;
        const Hk = Gk.ref;
        if ((ck & hk.ADD) === hk.ADD) {
          const kk = Hk.$indexes.get(Qk);
          Gm.string(mk, kk, xk)
        }
        wG(kk, mk, Hk[Uk], Hk[Mk](Qk), ck, xk)
      },
      OG = function(kk, mk, Gk, Qk, ck, xk) {
        if (mk[xk.offset++] = 255 & ck, Gm.number(mk, Qk, xk), ck === hk.DELETE) return;
        const Hk = Gk.ref;
        wG(kk, mk, Hk[Uk], Hk[Mk](Qk), ck, xk)
      },
      KG = function(kk, mk, Gk, Qk, ck, xk) {
        const Hk = Gk.ref;
        (ck & hk.ADD) === hk.ADD && "function" === typeof Hk.set ? YG(kk, mk, Gk, Qk, ck, xk) : OG(kk, mk, Gk, Qk, ck, xk)
      },
      bG = function(kk, mk, Gk, Qk, ck, xk, Jk, dk) {
        const Zk = Gk.refTarget,
          jk = Zk[Uk],
          nk = "string" !== typeof jk;
        let ek;
        if (dk && Gk.isFiltered && nk) {
          const kk = Zk.tmpItems[Qk];
          if (!kk) return;
          if (ek = kk[Hk], ck === hk.DELETE) ck = hk.DELETE_BY_REFID;
          else if ((ck & hk.ADD) === hk.ADD) ck = hk.ADD_BY_REFID;
          else if ((ck & hk.MOVE) === hk.MOVE) return
        } else if (ck === hk.DELETE && nk) {
          const kk = Zk.tmpItems[Qk];
          if (!kk) return;
          ek = kk[Hk], ck = hk.DELETE_BY_REFID
        } else ek = Qk;
        if (mk[xk.offset++] = 255 & ck, Gm.number(mk, ek, xk), ck === hk.DELETE || ck === hk.DELETE_BY_REFID) return;
        wG(kk, mk, jk, Zk[Mk](Qk, Jk), ck, xk)
      };

    function tG(kk, mk, Gk, Qk, ck, xk, Jk) {
      const dk = kk.resyncVisited;
      let Zk = dk.get(kk.currentRefId);
      if (void 0 === Zk && dk.set(kk.currentRefId, Zk = new Set), Zk.add(Qk), void 0 !== ck && Gk === hk.ADD && ck !== xk) {
        const Gk = ck[Hk];
        void 0 !== Gk && (kk.root.removeRef(Gk), Jk?.push({
          ref: mk,
          refId: kk.currentRefId,
          op: hk.DELETE,
          dynamicIndex: Qk,
          value: void 0,
          previousValue: ck
        }))
      }
    }

    function BG(kk, mk, Gk, Qk) {
      const hk = mk[Hk];
      if (void 0 === hk || Gk.has(hk)) return;
      Gk.add(hk);
      const ck = mk.constructor[Symbol.metadata],
        xk = ck?.[Tk];
      if (void 0 === xk) return;
      const Jk = ck[Dk];
      for (let Hk = 0; Hk < xk.length; Hk++) {
        const hk = xk[Hk];
        if (void 0 !== Jk && Jk.includes(hk)) continue;
        const dk = ck[hk],
          Zk = mk[dk.name];
        Zk && (SQ.is(dk.type) ? BG(kk, Zk, Gk, Qk) : NG(kk, Zk, Gk, Qk))
      }
    }

    function NG(kk, mk, Gk, Qk) {
      const ck = mk[gk] ?? mk,
        xk = ck[Hk];
      if (void 0 === xk || Gk.has(xk)) return;
      Gk.add(xk);
      const Jk = kk.resyncVisited.get(xk);
      if (void 0 === Jk) return;
      const dk = kk.root;
      ck[ek](Jk, ((kk, Gk) => {
        Qk?.push({
          ref: mk,
          refId: xk,
          op: hk.DELETE,
          dynamicIndex: Gk,
          value: void 0,
          previousValue: kk
        });
        const ck = kk?.[Hk];
        void 0 !== ck && dk.removeRef(ck)
      }), (mk => {
        SQ.isSchema(mk) && BG(kk, mk, Gk, Qk)
      }))
    }
    const WG = 1,
      VG = 2,
      zG = 3,
      AG = 4,
      yG = 5;

    function FG(kk, mk, Gk, Qk, ck, xk, Jk, dk, Zk) {
      const jk = kk.root;
      let Mk;
      if ((mk & hk.DELETE) === hk.DELETE) {
        const kk = ck?.[Hk];
        void 0 !== kk && jk.removeRef(kk), mk !== hk.DELETE_AND_ADD && Gk[nk](Qk), Mk = void 0
      }
      if (mk === hk.DELETE);
      else if ("string" === typeof xk) Mk = qm[xk](Jk, dk);
      else if (Om(xk)) Mk = function(kk, mk, Gk) {
        return bm(kk, (0, qm[kk.wire])(mk, Gk))
      }(xk.quantized, Jk, dk);
      else if (SQ.is(xk)) {
        const Gk = qm.number(Jk, dk);
        if (Mk = jk.refs.get(Gk), (mk & hk.ADD) === hk.ADD) {
          const Qk = kk.getInstanceType(Jk, dk, xk);
          Mk || (Mk = kk.createInstanceOfType(Qk)), jk.addRef(Gk, Mk, Mk !== ck || mk === hk.DELETE_AND_ADD && Mk === ck)
        }
      } else {
        const Gk = (ek = Object.keys(xk)[0], Cm[ek]),
          Qk = qm.number(Jk, dk);
        null !== kk.resyncVisited && function(kk, mk) {
          const Gk = kk.resyncVisited;
          Gk.has(mk) || Gk.set(mk, new Set)
        }(kk, Qk);
        const nk = jk.refs.has(Qk) ? ck || jk.refs.get(Qk) : Gk.constructor.initializeForDecoder();
        if (Mk = nk.clone(!0), Mk[Uk] = Object.values(xk)[0], ck) {
          let kk = ck[Hk];
          if (void 0 !== kk && Qk !== kk) {
            (mk & hk.DELETE) !== hk.DELETE && jk.removeRef(kk);
            const Gk = ck.entries();
            let Qk;
            for (;
              (Qk = Gk.next()) && !Qk.done;) {
              const [mk, Gk] = Qk.value;
              "object" === typeof Gk && (kk = Gk[Hk]), Zk?.push({
                ref: ck,
                refId: kk,
                op: hk.DELETE,
                field: mk,
                value: void 0,
                previousValue: Gk
              })
            }
          }
        }
        jk.addRef(Qk, Mk, nk !== ck || mk === hk.DELETE_AND_ADD && nk === ck)
      }
      var ek;
      return Mk
    }
    const fG = function(kk, mk, Gk, Qk, hk) {
        const ck = mk[Gk.offset++],
          xk = Qk.constructor[Symbol.metadata],
          Hk = ck >> 6 << 6,
          Jk = ck % (Hk || 255),
          dk = xk[Jk];
        if (void 0 === dk) return console.warn("@colyseus/schema: field not defined at", {
          index: Jk,
          ref: Qk.constructor.name,
          metadata: xk
        }), -1;
        const Zk = !0 === dk.deprecated,
          jk = Zk ? void 0 : Qk[Mk](Jk),
          nk = FG(kk, Hk, Qk, Jk, jk, dk.type, mk, Gk, hk);
        Zk || (null !== nk && void 0 !== nk && (Qk[dk.name] = nk), jk !== nk && hk?.push({
          ref: Qk,
          refId: kk.currentRefId,
          op: Hk,
          field: dk.name,
          value: nk,
          previousValue: jk
        }))
      },
      rG = function(kk, mk, Gk, Qk, ck) {
        const xk = Qk[gk] ?? Qk,
          Hk = mk[Gk.offset++];
        if (Hk === hk.CLEAR) return kk.removeChildRefs(xk, ck), void xk.clear();
        const Jk = qm.number(mk, Gk),
          dk = xk[Uk],
          Zk = xk.constructor.COLLECTION_KIND;
        let jk;
        (Hk & hk.ADD) === hk.ADD ? Zk === WG ? (jk = qm.string(mk, Gk), xk.setIndex(Jk, jk)) : jk = Jk : jk = xk.getIndex(Jk);
        const nk = xk[Mk](Jk),
          ek = FG(kk, Hk, Qk, Jk, nk, dk, mk, Gk, ck);
        if (null !== kk.resyncVisited && tG(kk, Qk, Hk, jk, nk, ek, ck), null !== ek && void 0 !== ek) switch (Zk) {
          case WG:
            xk.$items.set(jk, ek);
            break;
          case VG:
            xk.$setAt(Jk, ek, null !== kk.resyncVisited && Hk === hk.ADD ? hk.REPLACE : Hk);
            break;
          case zG:
          case AG:
          case yG:
            xk.$items.has(Jk) || (xk.$items.set(Jk, ek), "number" === typeof xk.$refId && Jk >= xk.$refId && (xk.$refId = Jk + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${xk.constructor?.name} \u2014 item at index ${Jk} was not stored.`)
        }
        nk !== ek && ck?.push({
          ref: Qk,
          refId: kk.currentRefId,
          op: Hk,
          dynamicIndex: jk,
          value: ek,
          previousValue: nk
        })
      },
      sG = function(kk, mk, Gk, Qk, ck) {
        const xk = Qk[gk] ?? Qk;
        let Hk, Jk = mk[Gk.offset++];
        if (Jk === hk.CLEAR) return kk.removeChildRefs(xk, ck), void xk.clear();
        if (Jk === hk.REVERSE) return void xk.items.reverse();
        if (Jk === hk.DELETE_BY_REFID) {
          const Jk = qm.number(mk, Gk),
            dk = kk.root.refs.get(Jk);
          if (void 0 === dk) return;
          if (kk.root.removeRef(Jk), Hk = xk.findIndex((kk => kk === dk)), -1 === Hk) return;
          return xk[nk](Hk), void ck?.push({
            ref: Qk,
            refId: kk.currentRefId,
            op: hk.DELETE,
            dynamicIndex: Hk,
            value: void 0,
            previousValue: dk
          })
        }
        if (Jk === hk.ADD_BY_REFID) {
          const Qk = qm.number(mk, Gk),
            hk = kk.root.refs.get(Qk);
          hk && (Hk = xk.findIndex((kk => kk === hk))), -1 !== Hk && void 0 !== Hk || (Hk = xk.length)
        } else Hk = qm.number(mk, Gk);
        const dk = xk[Uk];
        let Zk = Hk;
        const jk = xk.items[Hk],
          Mk = FG(kk, Jk, Qk, Hk, jk, dk, mk, Gk, ck);
        null !== kk.resyncVisited && tG(kk, Qk, Jk, Hk, jk, Mk, ck), null !== Mk && void 0 !== Mk && Mk !== jk && xk.$setAt(Hk, Mk, null !== kk.resyncVisited && Jk === hk.ADD ? hk.REPLACE : Jk), jk !== Mk && ck?.push({
          ref: Qk,
          refId: kk.currentRefId,
          op: Jk,
          dynamicIndex: Zk,
          value: Mk,
          previousValue: jk
        })
      };
    class kQ extends Error {}

    function mQ(kk, mk, Gk, Qk) {
      if (!(kk instanceof mk)) throw new kQ(`a '${mk.name}' was expected, but '${kk&&kk.constructor.name}' was provided in ${Gk.constructor.name}#${Qk}`)
    }
    const GQ = (kk, mk) => {
        const Gk = kk.toString(),
          Qk = mk.toString();
        return Gk < Qk ? -1 : Gk > Qk ? 1 : 0
      },
      QQ = {
        get: (kk, mk) => "symbol" === typeof mk || isNaN(mk) ? Reflect.get(kk, mk) : kk.items[mk],
        set: (kk, mk, Gk) => {
          if ("symbol" !== typeof mk && !isNaN(mk)) {
            if (void 0 === Gk || null === Gk) kk.$deleteAt(mk);
            else {
              let Qk;
              if (Gk[Xk]) {
                mQ(Gk, kk[Uk], kk, mk);
                const ck = kk.items[mk];
                kk.isMovingItems ? (Qk = kk.$wireIndex(Number(mk)), void 0 !== ck ? Gk[Xk].isNew ? kk[Xk].indexedOperation(Qk, hk.MOVE_AND_ADD) : (kk[Xk].getChange(Qk) & hk.DELETE) === hk.DELETE ? kk[Xk].indexedOperation(Qk, hk.DELETE_AND_MOVE) : kk[Xk].indexedOperation(Qk, hk.MOVE) : Gk[Xk].isNew && kk[Xk].indexedOperation(Qk, hk.ADD), Gk[Xk].setParent(kk, kk[Xk].root, Qk)) : Qk = kk.$changeAt(Number(mk), Gk), void 0 !== ck && ck[Xk].root?.remove(ck[Xk])
              } else Qk = kk.$changeAt(Number(mk), Gk);
              kk.items[mk] = Gk, void 0 !== Qk && (kk.tmpItems[Qk] = Gk)
            }
            return !0
          }
          return Reflect.set(kk, mk, Gk)
        },
        deleteProperty: (kk, mk) => ("number" === typeof mk ? kk.$deleteAt(mk) : delete kk[mk], !0),
        has: (kk, mk) => "symbol" === typeof mk || isNaN(Number(mk)) ? Reflect.has(kk, mk) : Reflect.has(kk.items, mk)
      };
    class hQ {
      [Xk];
      [Hk];
      [gk];
      [Uk];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[dk] = bG;
      static[Zk] = sG;
      static COLLECTION_KIND = VG;
      static[jk](kk, mk, Gk) {
        if (!Gk) return !0;
        const Qk = kk[gk] ?? kk;
        return "string" === typeof Qk[Uk] || Gk.isChangeTreeVisible(Qk.tmpItems[mk]?.[Xk])
      }
      static is(kk) {
        return Array.isArray(kk) || void 0 !== kk.array
      }
      static from(kk) {
        return new hQ(...Array.from(kk))
      }
      constructor() {
        this[Uk] = void 0, this[gk] = this;
        const kk = new Proxy(this, QQ);
        return Object.defineProperty(this, Xk, {
          value: new uG(kk, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), kk
      }
      static initializeForDecoder() {
        const kk = Object.create(hQ.prototype);
        kk.items = [], kk.isMovingItems = !1, kk._needsCompaction = !1, kk[Uk] = void 0, kk[gk] = kk;
        const mk = new Proxy(kk, QQ);
        return aG(kk, mk), mk
      }
      set length(kk) {
        0 === kk ? this.clear() : kk < this.items.length ? this.splice(kk, this.length - kk) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[Xk].pause()
      }
      resumeTracking() {
        this[Xk].resume()
      }
      untracked(kk) {
        return this[Xk].untracked(kk)
      }
      get isTrackingPaused() {
        return this[Xk].paused
      }
      push() {
        const kk = this[gk],
          mk = kk.items,
          Gk = kk.tmpItems,
          Qk = kk[Xk],
          ck = kk[Uk];
        let xk = Gk.length;
        for (let Hk = 0, Jk = arguments.length; Hk < Jk; Hk++, xk++) {
          const Jk = Hk < 0 || arguments.length <= Hk ? void 0 : arguments[Hk];
          if (void 0 === Jk || null === Jk) return;
          "object" === typeof Jk && ck && mQ(Jk, ck, kk, Hk), Qk.indexedOperation(xk, hk.ADD), mk.push(Jk), Gk.push(Jk), Jk[Xk]?.setParent(this, Qk.root, xk)
        }
        return xk
      }
      pop() {
        const kk = this[gk],
          mk = kk.tmpItems,
          Gk = kk.deletedIndexes;
        let Qk = -1;
        for (let ck = mk.length - 1; ck >= 0; ck--)
          if (!0 !== Gk[ck]) {
            Qk = ck;
            break
          } if (Qk < 0) return;
        const hk = kk.$isUnsentAdd(Qk);
        return kk[Xk].delete(Qk), hk ? kk.$cancelAdd(Qk) : Gk[Qk] = !0, kk.items.pop()
      }
      at(kk) {
        return kk < 0 && (kk += this.length), this.items[kk]
      }
      $wireIndex(kk) {
        const mk = this.deletedIndexes;
        if (0 === mk.length) return kk;
        const Gk = this.tmpItems;
        let Qk = 0;
        for (let hk = 0; hk < Gk.length; hk++)
          if (!0 !== mk[hk]) {
            if (Qk === kk) return hk;
            Qk++
          } return Gk.length + (kk - Qk)
      }
      $isUnsentAdd(kk) {
        const mk = this[Xk];
        return 0 === (576 & mk.flags) && !mk.paused && "string" !== typeof this[Uk] && mk.operationAt(kk) === hk.ADD
      }
      $cancelAdd(kk) {
        let mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Gk = this[Xk],
          Qk = this.tmpItems[kk];
        this.tmpItems.splice(kk, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(kk, 1), Gk.removeAt(kk, 1);
        const hk = Qk?.[Xk];
        void 0 !== hk && void 0 === hk.root && hk.removeParent(this), mk && this.$reindexChildren(kk)
      }
      $reindexChildren(kk, mk) {
        if (!this[Xk].hasFilteredFields) return;
        if ("string" === typeof this[Uk]) return;
        const Gk = this.tmpItems,
          Qk = Gk.length;
        if (void 0 !== mk)
          for (; kk < Qk && Gk[kk] === mk[kk];) kk++;
        for (let hk = kk; hk < Qk; hk++) Gk[hk]?.[Xk]?.setParentIndex(this, hk)
      }
      $changeAt(kk, mk) {
        if (void 0 === mk || null === mk) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[kk] === mk) return;
        const Gk = void 0 !== this.items[kk] ? "object" === typeof mk ? hk.DELETE_AND_ADD : hk.REPLACE : hk.ADD,
          Qk = this.$wireIndex(kk),
          ck = this[Xk];
        return ck.change(Qk, Gk), mk[Xk]?.setParent(this, ck.root, Qk), Qk
      }
      $deleteAt(kk, mk) {
        this[Xk].delete(this.$wireIndex(kk), mk)
      }
      $setAt(kk, mk, Gk) {
        Gk === hk.ADD && void 0 !== this.items[kk] ? this.items.splice(kk, 0, mk) : Gk === hk.DELETE_AND_MOVE ? (this.items.splice(kk, 1), this.items[kk] = mk) : (kk > this.items.length && (this._needsCompaction = !0), this.items[kk] = mk)
      }
      clear() {
        const kk = this[gk];
        if (0 === kk.items.length) return;
        const mk = kk[Xk];
        mk.forEachChild(((kk, Gk) => {
          mk.root?.remove(kk)
        })), mk.discard(), mk.operation(hk.CLEAR), kk.items.length = 0, kk.tmpItems.length = 0
      } [pk]() {
        const kk = this[gk] ?? this,
          mk = kk[Xk];
        if (mk.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const Gk = kk.items;
        for (let Qk = 0; Qk < Gk.length; Qk++) Gk[Qk]?.[pk]?.();
        kk.items.length = 0, kk.tmpItems.length = 0, kk.deletedIndexes.length = 0, mk.recycle(), kk[Hk] = void 0
      }
      concat() {
        return new hQ(...this.items.concat(...arguments))
      }
      join(kk) {
        return this.items.join(kk)
      }
      reverse() {
        const kk = this[gk],
          mk = kk[Xk];
        if (mk.has() || kk.deletedIndexes.length > 0) {
          const mk = kk.items.slice().reverse();
          return this.clear(), this.push(...mk), this
        }
        return mk.operation(hk.REVERSE), kk.items.reverse(), kk.tmpItems.reverse(), kk.$reindexChildren(0), this
      }
      shift() {
        const kk = this[gk],
          mk = kk.items;
        if (0 === mk.length) return;
        const Gk = kk[Xk],
          Qk = kk.deletedIndexes;
        let ck = 0;
        for (; !0 === Qk[ck];) ck++;
        const xk = kk.$isUnsentAdd(ck);
        return Gk.delete(ck, hk.DELETE), xk ? kk.$cancelAdd(ck) : Qk[ck] = !0, mk.shift()
      }
      slice(kk, mk) {
        const Gk = new hQ;
        return Gk.push(...this.items.slice(kk, mk)), Gk
      }
      sort() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GQ;
        const mk = this[gk];
        mk.isMovingItems = !0;
        const Gk = mk[Xk];
        return mk.items.sort(kk).forEach(((kk, mk) => Gk.change(mk, hk.REPLACE))), mk.tmpItems.sort(kk), mk.$reindexChildren(0), mk.isMovingItems = !1, this
      }
      splice(kk, mk) {
        const Gk = this[gk],
          Qk = Gk[Xk],
          ck = Gk.items,
          xk = Gk.tmpItems,
          Hk = Gk.deletedIndexes,
          Jk = ck.length,
          dk = xk.length;
        for (var Zk = arguments.length, jk = new Array(Zk > 2 ? Zk - 2 : 0), Mk = 2; Mk < Zk; Mk++) jk[Mk - 2] = arguments[Mk];
        const nk = jk.length,
          ek = [];
        for (let hk = 0; hk < dk; hk++) !0 !== Hk[hk] && ek.push(hk);
        let Uk;
        if (Jk > kk) {
          void 0 === mk && (mk = Jk - kk);
          for (let ck = kk; ck < kk + mk; ck++) {
            const kk = ek[ck],
              mk = Gk.$isUnsentAdd(kk);
            Qk.delete(kk, hk.DELETE), mk ? (Uk ??= []).push(kk) : Hk[kk] = !0
          }
        } else mk = 0;
        if (nk > 0) {
          const ck = ek[kk] ?? Jk,
            dk = Math.min(nk, mk);
          for (let kk = 0; kk < dk; kk++) {
            const mk = ck + kk;
            let Gk;
            const Jk = void 0 !== Uk ? Uk.indexOf(mk) : -1; - 1 !== Jk ? (Uk.splice(Jk, 1), Gk = hk.ADD) : Gk = Hk[mk] ? hk.DELETE_AND_ADD : hk.ADD, Qk.indexedOperation(mk, Gk), xk[mk] = jk[kk], Hk[mk] = !1, jk[kk][Xk]?.setParent(this, Qk.root, mk)
          }
          const Zk = nk - dk;
          if (Zk > 0) {
            const kk = ck + dk;
            Qk.insertAt(kk, Zk);
            for (let mk = 0; mk < Zk; mk++) jk[dk + mk][Xk]?.setParent(this, Qk.root, kk + mk);
            Hk.length > 0 && Hk.splice(kk, 0, ...new Array(Zk).fill(!1)), xk.splice(kk, 0, ...jk.slice(dk)), Gk.$reindexChildren(kk + Zk)
          }
        }
        if (void 0 !== Uk && Uk.length > 0) {
          for (let kk = Uk.length - 1; kk >= 0; kk--) Gk.$cancelAdd(Uk[kk], !1);
          Gk.$reindexChildren(Uk[0])
        }
        return Qk.root?.enqueueChangeTree(Qk), ck.splice(kk, mk, ...jk)
      }
      unshift() {
        const kk = this[gk],
          mk = kk[Xk];
        mk.unshift(arguments.length);
        for (let Qk = 0; Qk < arguments.length; Qk++)(Qk < 0 || arguments.length <= Qk ? void 0 : arguments[Qk])?.[Xk]?.setParent(this, mk.root, Qk);
        const Gk = kk.deletedIndexes;
        return Gk.length > 0 && Gk.unshift(...new Array(arguments.length).fill(!1)), kk.tmpItems.unshift(...arguments), kk.$reindexChildren(arguments.length), kk.items.unshift(...arguments)
      }
      indexOf(kk, mk) {
        return this.items.indexOf(kk, mk)
      }
      lastIndexOf(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(kk, mk)
      }
      every(kk, mk) {
        return this.items.every(kk, mk)
      }
      some(kk, mk) {
        return this.items.some(kk, mk)
      }
      forEach(kk, mk) {
        return this.items.forEach(kk, mk)
      }
      map(kk, mk) {
        return this.items.map(kk, mk)
      }
      filter(kk, mk) {
        return this.items.filter(kk, mk)
      }
      reduce(kk, mk) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(kk, mk) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(kk, mk) {
        return this.items.find(kk, mk)
      }
      findIndex(kk, mk) {
        return this.items.findIndex(kk, mk)
      }
      fill(kk, mk, Gk) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(kk, mk, Gk) {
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
        return hQ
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
      includes(kk, mk) {
        return this.items.includes(kk, mk)
      }
      flatMap(kk, mk) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(kk) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(kk, mk) {
        const Gk = this.items.slice();
        return kk < 0 && (kk += this.length), Gk[kk] = mk, new hQ(...Gk)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(kk) {
        return this.items.slice().sort(kk)
      }
      toSpliced(kk, mk) {
        for (var Gk = arguments.length, Qk = new Array(Gk > 2 ? Gk - 2 : 0), hk = 2; hk < Gk; hk++) Qk[hk - 2] = arguments[hk];
        const ck = this.items.slice();
        return ck.splice.apply(ck, arguments), ck
      }
      shuffle() {
        return this.move((kk => {
          let mk = this.items.length;
          for (; 0 != mk;) {
            let kk = Math.floor(Math.random() * mk);
            mk--, [this[mk], this[kk]] = [this[kk], this[mk]]
          }
        }))
      }
      move(kk) {
        return this.isMovingItems = !0, kk(this), this.isMovingItems = !1, this
      } [Mk](kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Gk = this[gk] ?? this;
        return mk || Gk.deletedIndexes[kk] ? Gk.items[kk] : Gk.tmpItems[kk] || Gk.items[kk]
      } [nk](kk) {
        const mk = this[gk] ?? this;
        mk.items[kk] = void 0, mk._needsCompaction = !0
      } [lk]() {
        const kk = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, kk), this.deletedIndexes.length = 0)
      } [qk]() {
        const kk = this[gk] ?? this;
        kk._needsCompaction && (kk._needsCompaction = !1, kk.items = kk.items.filter((kk => void 0 !== kk)))
      } [ek](kk, mk, Gk) {
        const Qk = this[gk] ?? this,
          hk = Qk.items;
        let ck = !1;
        for (let xk = 0; xk < hk.length; xk++) {
          const Hk = hk[xk];
          kk.has(xk) ? Gk(Hk) : (ck = !0, mk(Hk, xk), Qk[nk](xk))
        }
        ck && Qk[qk]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((kk => "function" === typeof kk.toJSON ? kk.toJSON() : kk))
      }
      clone(kk) {
        let mk;
        return kk ? (mk = new hQ, mk.push(...this.items)) : mk = new hQ(...this.map((kk => kk[Xk] ? kk.clone() : kk))), mk
      }
    }
    Rm("array", {
      constructor: hQ
    });
    class cQ {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(kk) {
        const mk = this.indexByKey[kk];
        return void 0 === mk ? void 0 : mk
      }
      assign(kk) {
        const mk = this.nextIndex++;
        return this.indexByKey[kk] = mk, this.keyByIndex.set(mk, kk), mk
      }
      snapshot(kk, mk) {
        (this.snapshots ??= new Map).set(kk, mk)
      }
      forgetSnapshot(kk) {
        this.snapshots?.delete(kk)
      }
      snapshotAt(kk) {
        return this.snapshots?.get(kk)
      }
      setIndex(kk, mk) {
        this.keyByIndex.set(kk, mk), this.indexByKey[mk] = kk
      }
      keyOf(kk) {
        return this.keyByIndex.get(kk)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [kk] of this.snapshots) {
            const mk = this.keyByIndex.get(kk);
            void 0 !== mk && (delete this.indexByKey[mk], this.keyByIndex.delete(kk))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class xQ {
      [Xk];
      [Hk];
      childType;
      [Uk];
      $items = new Map;
      journal = new cQ;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(kk) {
        (this._stream ??= im()).maxPerTick = kk
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(kk) {
        (this._stream ??= im()).priority = kk
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[dk] = YG;
      static[Zk] = rG;
      static COLLECTION_KIND = WG;
      static[jk](kk, mk, Gk) {
        if (!Gk || "string" === typeof kk[Uk]) return !0;
        const Qk = kk[Mk](mk) ?? kk.journal.snapshotAt(mk);
        return Gk.isChangeTreeVisible(Qk[Xk])
      }
      static is(kk) {
        return void 0 !== kk.map
      }
      constructor(kk) {
        if (Object.defineProperty(this, Xk, {
            value: new uG(this),
            enumerable: !1,
            writable: !0
          }), this[Uk] = void 0, kk)
          if (kk instanceof Map || kk instanceof xQ) kk.forEach(((kk, mk) => this.set(mk, kk)));
          else
            for (const mk in kk) this.set(mk, kk[mk])
      }
      static initializeForDecoder() {
        const kk = Object.create(xQ.prototype);
        return kk.$items = new Map, kk.journal = new cQ, kk[Uk] = void 0, aG(kk), kk
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return xQ
      }
      set(kk, mk) {
        if (void 0 === mk || null === mk) throw new Error(`MapSchema#set('${kk}', ${mk}): trying to set ${mk} value on '${kk}'.`);
        "object" === typeof mk && this[Uk] && mQ(mk, this[Uk], this, kk), kk = kk.toString();
        const Gk = this[Xk],
          Qk = void 0 !== mk[Xk],
          ck = this.journal;
        let xk, Hk = ck.indexOf(kk);
        if (void 0 !== Hk) {
          xk = hk.REPLACE;
          const Gk = this.$items.get(kk);
          if (Gk === mk) return;
          Qk && (xk = hk.DELETE_AND_ADD, void 0 !== Gk && Gk[Xk].root?.remove(Gk[Xk])), void 0 !== ck.snapshotAt(Hk) && ck.forgetSnapshot(Hk)
        } else Hk = ck.assign(kk), xk = hk.ADD;
        return this.$items.set(kk, mk), xk === hk.ADD && Gk.isStreamCollection ? void 0 !== Gk.root && Tm(this, Gk.root, Hk) : Gk.change(Hk, xk), Qk && mk[Xk].setParent(this, Gk.root, Hk), this
      }
      get(kk) {
        return this.$items.get(kk)
      }
      getOrInsert(kk, mk) {
        return this.$items.has(kk) ? this.$items.get(kk) : (this.set(kk, mk), mk)
      }
      getOrInsertComputed(kk, mk) {
        if (this.$items.has(kk)) return this.$items.get(kk);
        const Gk = mk(kk);
        return this.set(kk, Gk), Gk
      }
      delete(kk) {
        if (!this.$items.has(kk)) return !1;
        const mk = this.journal.indexOf(kk),
          Gk = this.$items.get(kk),
          Qk = this[Xk];
        if (Qk.isStreamCollection) {
          const hk = Qk.root;
          let ck = !1;
          return void 0 !== hk && (ck = Sm(this, hk, this[Hk], mk)), void 0 !== Gk?.[Xk] && hk?.remove(Gk[Xk]), this.$items.delete(kk), ck || this.journal.snapshot(mk, Gk), !0
        }
        return this.journal.snapshot(mk, Gk), Qk.delete(mk), this.$items.delete(kk)
      }
      clear() {
        const kk = this[Xk];
        kk.discard(), kk.forEachChild(((mk, Gk) => {
          kk.root?.remove(mk)
        })), this.journal.reset(), this.$items.clear(), kk.operation(hk.CLEAR)
      } [pk]() {
        const kk = this[Xk];
        if (kk.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((kk => kk?.[pk]?.())), this.$items.clear(), this.journal.reset(), kk.recycle(), this[Hk] = void 0
      }
      has(kk) {
        return this.$items.has(kk)
      }
      forEach(kk) {
        this.$items.forEach(kk)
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
        this[Xk].pause()
      }
      resumeTracking() {
        this[Xk].resume()
      }
      untracked(kk) {
        return this[Xk].untracked(kk)
      }
      get isTrackingPaused() {
        return this[Xk].paused
      }
      setIndex(kk, mk) {
        this.journal.setIndex(kk, mk)
      }
      getIndex(kk) {
        return this.journal.keyOf(kk)
      } [Mk](kk) {
        const mk = this.journal.keyOf(kk);
        return void 0 !== mk ? this.$items.get(mk) : void 0
      } [nk](kk) {
        const mk = this.journal.keyOf(kk);
        void 0 !== mk && (this.$items.delete(mk), this.journal.keyByIndex.delete(kk))
      } [ek](kk, mk, Gk) {
        let Qk = null;
        if (this.$items.forEach(((hk, ck) => {
            kk.has(ck) ? Gk(hk) : ((Qk ??= new Set).add(ck), mk(hk, ck))
          })), null !== Qk) {
          Qk.forEach((kk => {
            this.$items.delete(kk), delete this.journal.indexByKey[kk]
          }));
          const kk = [];
          this.journal.keyByIndex.forEach(((mk, Gk) => {
            Qk.has(mk) && kk.push(Gk)
          }));
          for (let mk = 0; mk < kk.length; mk++) this.journal.keyByIndex.delete(kk[mk])
        }
      } [lk]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(kk) {
        wm(this, kk)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (kk => {
          let [mk, Gk] = kk;
          return [mk, "function" === typeof Gk.toJSON ? Gk.toJSON() : Gk]
        })))
      }
      clone(kk) {
        let mk;
        return kk ? mk = Object.assign(new xQ, this) : (mk = new xQ, this.forEach(((kk, Gk) => {
          kk[Xk] ? mk.set(Gk, kk.clone()) : mk.set(Gk, kk)
        }))), mk
      }
    }
    Rm("map", {
      constructor: xQ
    });
    class HQ {
      [Xk];
      [Hk];
      [Uk];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(kk) {
        (this._stream ??= im()).maxPerTick = kk
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(kk) {
        (this._stream ??= im()).priority = kk
      }
      static[dk] = OG;
      static[Zk] = rG;
      static COLLECTION_KIND = AG;
      static[jk](kk, mk, Gk) {
        return !Gk || "string" === typeof kk[Uk] || Gk.isChangeTreeVisible((kk[Mk](mk) ?? kk.deletedItems[mk])[Xk])
      }
      static is(kk) {
        return void 0 !== kk.collection
      }
      constructor(kk) {
        Object.defineProperty(this, Xk, {
          value: new uG(this),
          enumerable: !1,
          writable: !0
        }), this[Uk] = void 0, kk && kk.forEach((kk => this.add(kk)))
      }
      static initializeForDecoder() {
        const kk = Object.create(HQ.prototype);
        return kk.$items = new Map, kk.deletedItems = {}, kk.$refId = 0, kk[Uk] = void 0, aG(kk), kk
      }
      add(kk) {
        const mk = this.$refId++,
          Gk = this[Xk];
        return this.$items.set(mk, kk), Gk.isStreamCollection ? void 0 !== Gk.root && Tm(this, Gk.root, mk) : Gk.change(mk), void 0 !== kk[Xk] && kk[Xk].setParent(this, Gk.root, mk), mk
      }
      at(kk) {
        const mk = Array.from(this.$items.keys())[kk];
        return this.$items.get(mk)
      }
      entries() {
        return this.$items.entries()
      }
      delete(kk) {
        const mk = this.$items.entries();
        let Gk, Qk;
        for (;
          (Qk = mk.next()) && !Qk.done;)
          if (kk === Qk.value[1]) {
            Gk = Qk.value[0];
            break
          } if (void 0 === Gk) return !1;
        const hk = this[Xk];
        if (hk.isStreamCollection) {
          const kk = hk.root,
            mk = this.$items.get(Gk);
          return void 0 !== kk && Sm(this, kk, this[Hk], Gk), void 0 !== mk?.[Xk] && kk?.remove(mk[Xk]), this.deletedItems[Gk] = mk, this.$items.delete(Gk)
        }
        return this.deletedItems[Gk] = hk.delete(Gk), this.$items.delete(Gk)
      }
      clear() {
        const kk = this[Xk];
        kk.discard(), kk.forEachChild(((mk, Gk) => {
          kk.root?.remove(mk)
        })), this.$items.clear(), kk.operation(hk.CLEAR)
      } [pk]() {
        const kk = this[Xk];
        if (kk.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((kk => kk?.[pk]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, kk.recycle(), this[Hk] = void 0
      }
      has(kk) {
        return Array.from(this.$items.values()).some((mk => mk === kk))
      }
      forEach(kk) {
        this.$items.forEach(((mk, Gk, Qk) => kk(mk, Gk, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Xk].pause()
      }
      resumeTracking() {
        this[Xk].resume()
      }
      untracked(kk) {
        return this[Xk].untracked(kk)
      }
      get isTrackingPaused() {
        return this[Xk].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(kk, mk) {}
      getIndex(kk) {
        return kk
      } [Mk](kk) {
        return this.$items.get(kk)
      } [nk](kk) {
        this.$items.delete(kk)
      } [ek](kk, mk, Gk) {
        let Qk = null;
        if (this.$items.forEach(((hk, ck) => {
            kk.has(ck) ? Gk(hk) : ((Qk ??= []).push(ck), mk(hk, ck))
          })), null !== Qk)
          for (let hk = 0; hk < Qk.length; hk++) this[nk](Qk[hk])
      } [lk]() {
        for (const kk in this.deletedItems) delete this.deletedItems[kk]
      }
      _dropView(kk) {
        wm(this, kk)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const kk = [];
        return this.forEach(((mk, Gk) => {
          kk.push("function" === typeof mk.toJSON ? mk.toJSON() : mk)
        })), kk
      }
      clone(kk) {
        let mk;
        return kk ? mk = Object.assign(new HQ, this) : (mk = new HQ, this.forEach((kk => {
          kk[Xk] ? mk.add(kk.clone()) : mk.add(kk)
        }))), mk
      }
    }
    Rm("collection", {
      constructor: HQ
    });
    class JQ {
      [Xk];
      [Hk];
      [Uk];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(kk) {
        (this._stream ??= im()).maxPerTick = kk
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(kk) {
        (this._stream ??= im()).priority = kk
      }
      static[dk] = OG;
      static[Zk] = rG;
      static COLLECTION_KIND = zG;
      static[jk](kk, mk, Gk) {
        return !Gk || "string" === typeof kk[Uk] || Gk.isVisible((kk[Mk](mk) ?? kk.deletedItems[mk])[Xk])
      }
      static is(kk) {
        return void 0 !== kk.set
      }
      constructor(kk) {
        Object.defineProperty(this, Xk, {
          value: new uG(this),
          enumerable: !1,
          writable: !0
        }), this[Uk] = void 0, kk && kk.forEach((kk => this.add(kk)))
      }
      static initializeForDecoder() {
        const kk = Object.create(JQ.prototype);
        return kk.$items = new Map, kk.deletedItems = {}, kk.$refId = 0, kk[Uk] = void 0, aG(kk), kk
      }
      add(kk) {
        if (this.has(kk)) return !1;
        const mk = this.$refId++,
          Gk = this[Xk];
        return this.$items.set(mk, kk), Gk.isStreamCollection ? void 0 !== Gk.root && Tm(this, Gk.root, mk) : Gk.change(mk, hk.ADD), void 0 !== kk[Xk] && kk[Xk].setParent(this, Gk.root, mk), mk
      }
      entries() {
        return this.$items.entries()
      }
      delete(kk) {
        const mk = this.$items.entries();
        let Gk, Qk;
        for (;
          (Qk = mk.next()) && !Qk.done;)
          if (kk === Qk.value[1]) {
            Gk = Qk.value[0];
            break
          } if (void 0 === Gk) return !1;
        const hk = this[Xk];
        if (hk.isStreamCollection) {
          const kk = hk.root,
            mk = this.$items.get(Gk);
          return void 0 !== kk && Sm(this, kk, this[Hk], Gk), void 0 !== mk?.[Xk] && kk?.remove(mk[Xk]), this.deletedItems[Gk] = mk, this.$items.delete(Gk)
        }
        return this.deletedItems[Gk] = hk.delete(Gk), this.$items.delete(Gk)
      }
      clear() {
        const kk = this[Xk];
        kk.discard(), this.$items.clear(), kk.operation(hk.CLEAR)
      } [pk]() {
        const kk = this[Xk];
        if (kk.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((kk => kk?.[pk]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, kk.recycle(), this[Hk] = void 0
      }
      has(kk) {
        const mk = this.$items.values();
        let Gk, Qk = !1;
        for (;
          (Gk = mk.next()) && !Gk.done;)
          if (kk === Gk.value) {
            Qk = !0;
            break
          } return Qk
      }
      forEach(kk) {
        this.$items.forEach(((mk, Gk, Qk) => kk(mk, Gk, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Xk].pause()
      }
      resumeTracking() {
        this[Xk].resume()
      }
      untracked(kk) {
        return this[Xk].untracked(kk)
      }
      get isTrackingPaused() {
        return this[Xk].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(kk, mk) {}
      getIndex(kk) {
        return kk
      } [Mk](kk) {
        return this.$items.get(kk)
      } [nk](kk) {
        this.$items.delete(kk)
      } [ek](kk, mk, Gk) {
        let Qk = null;
        if (this.$items.forEach(((hk, ck) => {
            kk.has(ck) ? Gk(hk) : ((Qk ??= []).push(ck), mk(hk, ck))
          })), null !== Qk)
          for (let hk = 0; hk < Qk.length; hk++) this[nk](Qk[hk])
      } [lk]() {
        for (const kk in this.deletedItems) delete this.deletedItems[kk]
      }
      _dropView(kk) {
        wm(this, kk)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const kk = [];
        return this.forEach(((mk, Gk) => {
          kk.push("function" === typeof mk.toJSON ? mk.toJSON() : mk)
        })), kk
      }
      clone(kk) {
        let mk;
        return kk ? mk = Object.assign(new JQ, this) : (mk = new JQ, this.forEach((kk => {
          kk[Xk] ? mk.add(kk.clone()) : mk.add(kk)
        }))), mk
      }
    }
    Rm("set", {
      constructor: JQ
    });
    class dQ {
      [Xk];
      [Hk];
      [Uk];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(kk) {
        (this._stream ??= im()).maxPerTick = kk
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(kk) {
        (this._stream ??= im()).priority = kk
      }
      static $isStream = !0;
      static[dk] = OG;
      static[Zk] = rG;
      static COLLECTION_KIND = yG;
      static[jk](kk, mk, Gk) {
        if (!Gk) return !0;
        const Qk = kk[Mk](mk);
        return void 0 !== Qk && Gk.isVisible(Qk[Xk])
      }
      static is(kk) {
        return kk && void 0 !== kk.stream
      }
      constructor() {
        Object.defineProperty(this, Xk, {
          value: new uG(this),
          enumerable: !1,
          writable: !0
        }), this[Uk] = void 0
      }
      static initializeForDecoder() {
        const kk = Object.create(dQ.prototype);
        return kk.$items = new Map, kk.$nextPosition = 0, kk._itemIndex = new Map, kk[Uk] = void 0, aG(kk), kk
      }
      add(kk) {
        if (this._itemIndex.has(kk)) return -1;
        const mk = this.$nextPosition++;
        this.$items.set(mk, kk), this._itemIndex.set(kk, mk);
        const Gk = this[Xk].root;
        return void 0 !== kk[Xk] && kk[Xk].setParent(this, Gk, mk), void 0 !== Gk && Tm(this, Gk, mk), mk
      }
      remove(kk) {
        const mk = this._itemIndex.get(kk);
        if (void 0 === mk) return !1;
        this._itemIndex.delete(kk), this.$items.delete(mk);
        const Gk = this[Xk].root;
        return void 0 !== Gk && (Sm(this, Gk, this[Hk], mk), void 0 !== kk[Xk] && Gk.remove(kk[Xk])), !0
      }
      has(kk) {
        return this._itemIndex.has(kk)
      }
      clear() {
        const kk = this[Xk].root;
        if (void 0 !== kk) {
          ! function(kk, mk, Gk) {
            const Qk = kk._stream;
            if (void 0 !== Qk) {
              Qk.broadcastPending.clear();
              for (const kk of Qk.sentBroadcast) Qk.broadcastDeletes.add(kk);
              Qk.sentBroadcast.clear(), mk.forEachActiveView((kk => {
                Qk.pendingByView.get(kk.id)?.clear();
                const mk = Qk.sentByView.get(kk.id);
                if (void 0 !== mk && mk.size > 0) {
                  let Qk = kk.changes.get(Gk);
                  void 0 === Qk && (Qk = new Map, kk.changes.set(Gk, Qk));
                  for (const kk of mk) Qk.set(kk, hk.DELETE);
                  mk.clear()
                }
              }))
            }
          }(this, kk, this[Hk]);
          for (const mk of this.$items.values()) void 0 !== mk[Xk] && kk.remove(mk[Xk])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(kk) {
        for (const [mk, Gk] of this.$items) kk(Gk, mk, this)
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
      setIndex(kk, mk) {}
      getIndex(kk) {
        return kk
      } [Mk](kk) {
        return this.$items.get(kk)
      } [nk](kk) {
        const mk = this.$items.get(kk);
        void 0 !== mk && (this._itemIndex.delete(mk), this.$items.delete(kk))
      } [ek]() {} [lk]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const kk = [];
        return this.forEach((mk => {
          kk.push("function" === typeof mk?.toJSON ? mk.toJSON() : mk)
        })), kk
      }
      clone(kk) {
        if (kk) {
          return Object.assign(new dQ, this)
        }
        const mk = new dQ;
        return mk.maxPerTick = this.maxPerTick, this.forEach((kk => {
          mk.add("function" === typeof kk?.clone ? kk.clone() : kk)
        })), mk
      }
      _dropView(kk) {
        wm(this, kk)
      }
      _unregister() {}
    }
    Rm("stream", {
      constructor: dQ
    });
    class ZQ {
      [Rk] = !0;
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
      constructor(kk) {
        this._type = kk
      }
      default (kk) {
        return this._default = kk, this._hasDefault = !0, this
      }
      view(kk) {
        return this._view = kk ?? -1, this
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
        const kk = this._type;
        if (kk && "object" === typeof kk && void 0 !== kk.array) throw new Error(Lm);
        return this._stream = !0, this
      }
      priority(kk) {
        return this._streamPriority = kk, this
      }
      deprecated() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = kk, this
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

    function jQ(kk) {
      return null != kk && !0 === kk[Rk]
    }

    function MQ(kk) {
      return () => new ZQ(kk)
    }

    function nQ(kk) {
      if (jQ(kk)) {
        const mk = kk._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof mk?`use the type name instead: t.array("${mk}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return kk
    }

    function eQ(kk) {
      return new ZQ({
        quantized: Ym(kk)
      })
    }
    const XQ = Object.freeze({
        string: MQ("string"),
        number: MQ("number"),
        boolean: MQ("boolean"),
        int8: MQ("int8"),
        uint8: MQ("uint8"),
        int16: MQ("int16"),
        uint16: MQ("uint16"),
        int32: MQ("int32"),
        uint32: MQ("uint32"),
        int64: MQ("int64"),
        uint64: MQ("uint64"),
        float32: MQ("float32"),
        float64: MQ("float64"),
        bigint64: MQ("bigint64"),
        biguint64: MQ("biguint64"),
        ref: kk => new ZQ(kk),
        array: kk => new ZQ({
          array: nQ(kk)
        }),
        map: kk => new ZQ({
          map: nQ(kk)
        }),
        set: kk => new ZQ({
          set: nQ(kk)
        }),
        collection: kk => new ZQ({
          collection: nQ(kk)
        }),
        stream: kk => {
          const mk = new ZQ({
            stream: nQ(kk)
          });
          return mk._stream = !0, mk
        },
        quantized: eQ,
        angle: kk => eQ({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: kk?.bits ?? 16
        })
      }),
      UQ = -1;

    function gQ(kk) {
      return Bm.register(kk), kk
    }

    function lQ() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UQ;
      return function(mk, Gk) {
        const Qk = Fm.initialize(mk.constructor);
        Fm.setTag(Qk, Gk, kk)
      }
    }

    function pQ(kk, mk) {
      const Gk = Fm.initialize(kk.constructor);
      Fm.setUnreliable(Gk, mk)
    }

    function qQ(kk, mk) {
      const Gk = Fm.initialize(kk.constructor);
      Fm.setPatchOnly(Gk, mk)
    }

    function CQ(kk, mk) {
      const Gk = Fm.initialize(kk.constructor);
      Fm.setFullStateOnly(Gk, mk)
    }

    function oQ(kk, mk) {
      return function(Gk, Qk) {
        const hk = Gk.constructor;
        if (!kk) throw new Error(`${hk.name}: @type() reference provided for "${Qk}" is undefined. Make sure you don't have any circular dependencies.`);
        kk = Wm(kk, `${hk.name}.${Qk}`), Bm.register(hk);
        const ck = Object.getPrototypeOf(hk)[Symbol.metadata],
          xk = Fm.initialize(hk);
        let Hk = xk[Qk];
        if (void 0 !== xk[Hk]) {
          if (xk[Hk].deprecated) return;
          if (void 0 !== xk[Hk].type) {
            const kk = new Error(`@colyseus/schema: Duplicate '${Qk}' definition on '${hk.name}'.\nCheck @type() annotation`);
            throw new Error(`${kk.message} ${kk.stack.split("\n")[4].trim()}`)
          }
        } else Hk = xk[Ik] ?? (ck && ck[Ik]) ?? -1, Hk++;
        if (mk && mk.manual) Fm.addField(xk, Hk, Qk, kk, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: mk,
            childType: Gk
          } = Nm(kk);
          Fm.addField(xk, Hk, Qk, kk, PQ(Qk, Hk, Gk, mk))
        }
        xk[Pk][Qk] && Object.defineProperty(Gk, Qk, xk[Pk][Qk]), ("string" === typeof kk || Om(kk)) && (xk[ik] || Object.defineProperty(xk, ik, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), xk[ik][Hk] = "string" === typeof kk ? Gm[kk] : tm(kk.quantized))
      }
    }
    const RQ = {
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

    function PQ(kk, mk, Gk, Qk) {
      let ck;
      return ck = Qk ? function(kk, mk, Gk, Qk) {
        const ck = Qk.constructor === hQ,
          xk = Qk.constructor === xQ;
        return function(kk) {
          const Qk = this[Ck],
            Hk = Qk[mk];
          if (kk !== Hk) {
            if (void 0 !== kk && null !== kk) {
              if (!ck || kk instanceof hQ)
                if (!xk || kk instanceof xQ) kk[Uk] = Gk;
                else {
                  const mk = new xQ;
                  if (mk[Uk] = Gk, kk instanceof Map) kk.forEach(((kk, Gk) => mk.set(Gk, kk)));
                  else
                    for (const Gk in kk) mk.set(Gk, kk[Gk]);
                  kk = mk
                }
              else {
                const mk = new hQ;
                mk[Uk] = Gk, mk.push(...kk), kk = mk
              }
              const Qk = this[Xk],
                dk = this.constructor;
              void 0 !== Hk && null !== Hk && Hk[Xk] ? (Qk.root?.remove(Hk[Xk]), dk[Jk](Qk, mk, hk.DELETE_AND_ADD)) : dk[Jk](Qk, mk, hk.ADD), kk[Xk]?.setParent(this, Qk.root, mk)
            } else void 0 !== Hk && null !== Hk && this[Xk].delete(mk);
            Qk[mk] = kk
          }
        }
      }(0, mk, Gk, Qk) : "string" === typeof Gk ? function(kk, mk, Gk) {
        const Qk = RQ[Gk],
          ck = "string" === Gk,
          xk = "boolean" === Gk;
        return function(Gk) {
          const Hk = this[Ck],
            dk = Hk[mk];
          if (Gk !== dk) {
            if (void 0 !== Gk && null !== Gk) {
              if (!xk && void 0 !== Qk && typeof Gk !== Qk && (!ck || null !== Gk)) {
                const mk = Gk && Gk.constructor ? ` (${Gk.constructor.name})` : "";
                throw new kQ(`a '${Qk}' was expected, but '${JSON.stringify(Gk)}'${mk} was provided in ${this.constructor.name}#${kk}`)
              }
              this.constructor[Jk](this[Xk], mk, hk.ADD)
            } else void 0 !== dk && null !== dk && this[Xk].delete(mk);
            Hk[mk] = Gk
          }
        }
      }(kk, mk, Gk) : Om(Gk) ? function(kk, mk, Gk) {
        return function(Qk) {
          const ck = this[Ck],
            xk = ck[mk];
          if (void 0 !== Qk && null !== Qk) {
            if ("number" !== typeof Qk) throw new kQ(`a 'number' was expected, but '${JSON.stringify(Qk)}' was provided in ${this.constructor.name}#${kk}`);
            if ((Qk = bm(Gk, Km(Gk, Qk))) === xk) return;
            this.constructor[Jk](this[Xk], mk, hk.ADD)
          } else {
            if (Qk === xk) return;
            void 0 !== xk && null !== xk && this[Xk].delete(mk)
          }
          ck[mk] = Qk
        }
      }(kk, mk, Gk.quantized) : function(kk, mk, Gk) {
        return function(Qk) {
          const ck = this[Ck],
            xk = ck[mk];
          if (Qk !== xk) {
            if (void 0 !== Qk && null !== Qk) {
              mQ(Qk, Gk, this, kk);
              const ck = this[Xk],
                Hk = this.constructor;
              void 0 !== xk && null !== xk && xk[Xk] ? (ck.root?.remove(xk[Xk]), Hk[Jk](ck, mk, hk.DELETE_AND_ADD)) : Hk[Jk](ck, mk, hk.ADD), Qk[Xk]?.setParent(this, ck.root, mk)
            } else void 0 !== xk && null !== xk && this[Xk].delete(mk);
            ck[mk] = Qk
          }
        }
      }(kk, mk, Gk), {
        get: function() {
          return this[Ck][mk]
        },
        set: ck,
        enumerable: !0,
        configurable: !0
      }
    }

    function LQ() {
      let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(mk, Gk) {
        const Qk = Fm.initialize(mk.constructor);
        Fm.setDeprecated(Qk, Gk), kk && (Qk[Pk] ??= {}, Qk[Pk][Gk] = {
          get: function() {
            throw new Error(`${Gk} is deprecated.`)
          },
          set: function(kk) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(mk, Gk, Qk[Pk][Gk]))
      }
    }
    let iQ = !1;

    function IQ(kk, mk, Gk) {
      iQ || (iQ = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let Qk in mk) oQ(mk[Qk], Gk)(kk.prototype, Qk);
      return kk
    }

    function TQ(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : SQ;
      if (null == kk || "object" !== typeof kk) throw new Error(`schema(): first argument must be a fields object (got ${typeof kk}).`);
      const Qk = {},
        hk = {},
        ck = {},
        xk = {},
        Hk = (kk, mk) => {
          if (mk.hasDefault)((kk, mk) => {
            "function" === typeof mk ? xk[kk] = mk : mk && "function" === typeof mk.clone ? xk[kk] = () => mk.clone() : ck[kk] = mk
          })(kk, mk.default);
          else if (!mk.optional) {
            const Gk = function(kk) {
              if (kk && "object" === typeof kk) {
                if (void 0 !== kk.array) return () => new hQ;
                if (void 0 !== kk.map) return () => new xQ;
                if (void 0 !== kk.set) return () => new JQ;
                if (void 0 !== kk.collection) return () => new HQ;
                if (void 0 !== kk.stream) return () => new dQ
              } else if ("function" === typeof kk && SQ.is(kk) && (!kk.prototype.initialize || 0 === kk.prototype.initialize.length)) return () => new kk
            }(mk.type);
            Gk && (xk[kk] = Gk)
          }
        },
        Jk = {},
        dk = [],
        Zk = [],
        jk = {},
        Mk = [],
        nk = [],
        ek = {},
        Xk = [];
      for (const Ck in kk) {
        const Gk = kk[Ck],
          ck = `schema(${mk?`'${mk}'`:""}): field '${Ck}'`;
        if (jQ(Gk)) {
          const kk = Gk.toDefinition();
          if (kk.noSync) {
            if (void 0 !== kk.view || kk.unreliable || kk.patchOnly || kk.fullStateOnly || kk.stream) throw new Error(`${ck} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            Hk(Ck, kk);
            continue
          }
          if (kk.patchOnly && kk.fullStateOnly) throw new Error(`${ck} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const mk = Wm(kk.type, ck);
          if ("function" === typeof mk && !SQ.is(mk)) throw new Error(`${ck} is a synced ref to non-Schema class '${mk.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          Qk[Ck] = mk, void 0 !== kk.view && (Jk[Ck] = kk.view), kk.unreliable && dk.push(Ck), kk.patchOnly && Zk.push(Ck), kk.deprecated && (jk[Ck] = kk.deprecatedThrows), kk.fullStateOnly && Mk.push(Ck), kk.stream && nk.push(Ck), void 0 !== kk.streamPriority && (ek[Ck] = kk.streamPriority), kk.optional && Xk.push(Ck), Hk(Ck, kk)
        } else {
          if ("function" !== typeof Gk) throw new Error(`${ck} must be a t.* builder, Schema subclass, or method (got ${typeof Gk}).`);
          SQ.is(Gk) ? (Qk[Ck] = Gk, Gk.prototype.initialize && 0 !== Gk.prototype.initialize.length || (xk[Ck] = () => new Gk)) : hk[Ck] = Gk
        }
      }
      const Uk = kk => {
          for (const mk in ck) kk[mk] = ck[mk];
          for (const mk in xk) kk[mk] = xk[mk]()
        },
        gk = () => {
          const kk = {};
          return Uk(kk), kk
        },
        lk = "function" === typeof hk.initialize,
        pk = hk.initialize ?? Gk._initialize,
        qk = class extends Gk {
          constructor() {
            for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
            const hk = mk[0];
            void 0 === hk ? (super(), Uk(this)) : super(Object.assign(gk(), lk ? (kk => {
              const mk = Object.keys(Qk),
                Gk = {};
              for (const Qk in kk) mk.includes(Qk) || (Gk[Qk] = kk[Qk]);
              return Gk
            })(hk) : hk)), pk && new.target === qk && pk.apply(this, mk)
          }
        };
      mk && Object.defineProperty(qk, "name", {
        value: mk
      }), Fm.setFields(qk, Qk), qk._getDefaultValues = gk, qk._initialize = pk, Object.assign(qk.prototype, hk);
      for (const Ck in Jk) lQ(Jk[Ck])(qk.prototype, Ck);
      for (const Ck of dk) pQ(qk.prototype, Ck);
      for (const Ck of Zk) qQ(qk.prototype, Ck);
      for (const Ck in jk) LQ(jk[Ck])(qk.prototype, Ck);
      if (Mk.length > 0 || nk.length > 0) {
        const kk = qk[Symbol.metadata];
        for (const mk of Mk) Fm.setFullStateOnly(kk, mk);
        for (const mk of nk) Fm.setStream(kk, mk);
        for (const mk in ek) Fm.setStreamPriority(kk, mk, ek[mk])
      }
      if (Xk.length > 0) {
        const kk = qk[Symbol.metadata];
        for (const mk of Xk) kk[kk[mk]].optional = !0
      }
      return qk.extend = (kk, mk) => TQ(kk, mk, qk), qk
    }

    function vQ(kk) {
      const mk = kk[Xk].root,
        Gk = {
          ops: {},
          refs: []
        };
      let Qk = mk.changes.next;
      for (; Qk;) {
        const kk = Qk.changeTree;
        void 0 !== kk ? (Gk.refs.push(`refId#${kk.ref[Hk]}`), kk.forEach(((kk, mk) => {
          if (kk < 0 || !mk) return;
          const Qk = hk[mk];
          Gk.ops[Qk] || (Gk.ops[Qk] = 0), Gk.ops[Qk]++
        })), Qk = Qk.next) : Qk = Qk.next
      }
      return Gk
    }
    class SQ {
      static[dk] = EG;
      static[Zk] = fG;
      [Hk];
      [Ck];
      static initialize(kk) {
        Object.defineProperty(kk, Xk, {
          value: new uG(kk),
          enumerable: !1,
          writable: !0
        }), kk[Ck] = []
      }
      static initializeForDecoder() {
        const kk = Object.create(this.prototype);
        return aG(kk), kk[Ck] = [], kk
      }
      static reset(kk) {
        const mk = kk?.[Xk];
        if (void 0 === mk || "function" !== typeof mk.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== mk.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${kk.constructor.name}) with multiple parents.`);
        kk[pk]()
      } [pk]() {
        const kk = this.constructor[Symbol.metadata],
          mk = kk?.[Tk] ?? [],
          Gk = this[Ck];
        for (let Qk = 0; Qk < mk.length; Qk++) {
          const kk = Gk[mk[Qk]];
          kk?.[pk]?.()
        }
        this[Xk].recycle(), this[Hk] = void 0
      }
      static is(kk) {
        const mk = kk[Symbol.metadata];
        return "object" === typeof mk && null !== mk
      }
      static isSchema(kk) {
        return "function" === typeof kk?.assign
      }
      static[Jk](kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hk.ADD;
        kk.change(mk, Gk)
      }
      static[jk](kk, mk, Gk) {
        const Qk = kk.constructor[Symbol.metadata],
          hk = Qk[mk]?.tag;
        return void 0 === Gk ? void 0 === hk : void 0 === hk || (hk === UQ ? Gk.isChangeTreeVisible(kk[Xk]) : Gk.hasTagOnTree(kk[Xk], hk))
      }
      constructor(kk) {
        SQ.initialize(this), kk && SQ.assignProps(this, kk)
      }
      assign(kk) {
        return SQ.assignProps(this, kk), this
      }
      static assignProps(kk, mk) {
        const Gk = kk.constructor[Symbol.metadata];
        if (Gk && void 0 !== Gk[Ik])
          for (let hk = 0; hk <= Gk[Ik]; hk++) {
            const Qk = Gk[hk];
            if (!Qk) continue;
            const ck = mk[Qk.name];
            void 0 !== ck && (kk[Qk.name] = ck)
          }
        const Qk = Object.keys(mk);
        for (let hk = 0; hk < Qk.length; hk++) {
          const ck = Qk[hk];
          Gk && void 0 !== Gk[ck] || (kk[ck] = mk[ck])
        }
      }
      restore(kk) {
        const mk = this.constructor[Symbol.metadata];
        for (const Gk in mk) {
          const Qk = mk[Gk],
            hk = Qk.name,
            ck = Qk.type,
            xk = kk[hk];
          if (void 0 !== xk && null !== xk)
            if ("string" === typeof ck) this[hk] = xk;
            else if (SQ.is(ck)) {
            const kk = new ck;
            kk.restore(xk), this[hk] = kk
          } else if ("object" === typeof ck) {
            const kk = Object.keys(ck)[0],
              mk = ck[kk];
            if ("map" === kk) {
              const kk = this[hk];
              for (const Gk in xk)
                if (SQ.is(mk)) {
                  const Qk = new mk;
                  Qk.restore(xk[Gk]), kk.set(Gk, Qk)
                } else kk.set(Gk, xk[Gk])
            } else if ("array" === kk) {
              const kk = this[hk];
              for (let Gk = 0; Gk < xk.length; Gk++)
                if (SQ.is(mk)) {
                  const Qk = new mk;
                  Qk.restore(xk[Gk]), kk.push(Qk)
                } else kk.push(xk[Gk])
            }
          }
        }
        return this
      }
      setDirty(kk, mk) {
        const Gk = this.constructor[Symbol.metadata];
        this[Xk].change(Gk[Gk[kk]].index, mk)
      }
      pauseTracking() {
        this[Xk].pause()
      }
      resumeTracking() {
        this[Xk].resume()
      }
      untracked(kk) {
        return this[Xk].untracked(kk)
      }
      get isTrackingPaused() {
        return this[Xk].paused
      }
      clone() {
        const kk = Object.create(this.constructor.prototype);
        SQ.initialize(kk);
        const mk = this.constructor[Symbol.metadata];
        for (const Gk in mk) {
          const Qk = mk[Gk].name;
          "object" === typeof this[Qk] && "function" === typeof this[Qk]?.clone ? kk[Qk] = this[Qk].clone() : kk[Qk] = this[Qk]
        }
        return kk
      }
      toJSON() {
        const kk = {},
          mk = this.constructor[Symbol.metadata];
        for (const Gk in mk) {
          const Qk = mk[Gk],
            hk = Qk.name;
          Qk.deprecated || null === this[hk] || "undefined" === typeof this[hk] || (kk[hk] = "function" === typeof this[hk].toJSON ? this[hk].toJSON() : this[hk])
        }
        return kk
      }
      discardAllChanges() {
        this[Xk].discardAll()
      } [Mk](kk) {
        return this[this.constructor[Symbol.metadata][kk].name]
      } [nk](kk) {
        this[this.constructor[Symbol.metadata][kk].name] = void 0
      }
      static debugRefIds(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Qk = arguments.length > 3 ? arguments[3] : void 0,
          hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const ck = mk ? ` - ${JSON.stringify(kk.toJSON())}` : "",
          xk = kk[Xk],
          Jk = kk[Hk],
          dk = Qk ? Qk.root.refCount[Jk] : xk.refCount,
          Zk = dk > 1 ? ` [\xd7${dk}]` : "";
        let jk = `${function(kk){return new Array(kk).fill(0).map(((mk,Gk)=>Gk===kk-1?"\u2514\u2500 ":"   ")).join("")}(Gk)}${hk}${kk.constructor.name} (refId: ${Jk})${Zk}${ck}\n`;
        return xk.forEachChild(((hk, ck) => {
          let xk = ck;
          "number" === typeof ck && kk.$indexes && (xk = kk.$indexes.get(ck) ?? ck);
          const Hk = void 0 !== kk.forEach && void 0 !== xk ? `["${xk}"]: ` : "";
          jk += this.debugRefIds(hk.ref, mk, Gk + 1, Qk, Hk)
        })), jk
      }
      static debugRefIdEncodingOrder(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const Gk = [],
          Qk = kk[Xk];
        if ("changes" === mk) {
          let kk = Qk.root.changes?.next;
          for (; kk;) kk.changeTree && Gk.push(kk.changeTree.ref[Hk]), kk = kk.next;
          return Gk
        }
        const hk = "allFilteredChanges" === mk,
          ck = new Set,
          xk = kk => {
            ck.has(kk) || (ck.add(kk), kk.isFiltered === hk && Gk.push(kk.ref[Hk]), kk.forEachChild(((kk, mk) => xk(kk))))
          };
        return xk(Qk), Gk
      }
      static debugRefIdsFromDecoder(kk) {
        return this.debugRefIds(kk.state, !1, 0, kk)
      }
      static debugChanges(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Gk = kk[Xk],
          Qk = mk ? "allChanges" : "changes";
        let ck = `${kk.constructor.name} (${kk[Hk]}) -> .${Qk}:\n`;
        return mk ? Gk.forEachLive((kk => {
          ck += `- [${kk}]: ADD (${JSON.stringify(Gk.getValue(Number(kk),!0))})\n`
        })) : Gk.forEach(((kk, mk) => {
          kk < 0 || !mk || (ck += `- [${kk}]: ${hk[mk]} (${JSON.stringify(Gk.getValue(Number(kk),!1))})\n`)
        })), ck
      }
    }
    ck(SQ);
    const uQ = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class DQ {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const kk = {};
        for (const mk in this.changeTrees) kk[mk] = this.changeTrees[mk].refCount;
        return kk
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
      enqueueFilterRefresh(kk) {
        this.types.hasFilters && (kk.flags & vG || (kk.flags |= vG, this.pendingFilterRefresh.push(kk)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(kk) {
        this._freeViewIds.push(kk)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(kk) {
        this.activeViews.set(kk.id, new WeakRef(kk))
      }
      unregisterView(kk) {
        this.activeViews.delete(kk.id);
        const mk = kk.id;
        for (const Gk of this.streamTrees) Gk._dropView(mk)
      }
      forEachActiveView(kk) {
        for (const [mk, Gk] of this.activeViews) {
          const Qk = Gk.deref();
          if (void 0 !== Qk) kk(Qk);
          else {
            this.activeViews.delete(mk);
            for (const kk of this.streamTrees) kk._dropView(mk)
          }
        }
      }
      registerStream(kk) {
        this.streamTrees.add(kk)
      }
      unregisterStream(kk) {
        this.streamTrees.delete(kk)
      }
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = kk, this.nextUniqueId = mk
      }
      add(kk) {
        const mk = kk.ref;
        void 0 === mk[Hk] && (uQ.value = this.nextUniqueId++, Object.defineProperty(mk, Hk, uQ));
        const Gk = mk[Hk],
          Qk = void 0 === this.changeTrees[Gk];
        Qk && (this.changeTrees[Gk] = kk), kk.needsRestage && (kk.needsRestage = !1, kk.forEachLiveWithCtx(kk, hG));
        const hk = Qk ? 0 : kk.refCount;
        return kk.refCount = hk + 1, hk > 0 && this.enqueueFilterRefresh(kk), Qk
      }
      remove(kk) {
        const mk = kk.refCount - 1;
        if (mk <= 0) {
          if (kk.root = void 0, delete this.changeTrees[kk.ref[Hk]], kk.isStreamCollection) {
            const mk = kk.ref;
            mk._unregister?.(), this.unregisterStream(mk)
          }
          this.removeFromQueue(kk), this.removeFromUnreliableQueue(kk), kk.refCount = 0, kk.needsRestage = !0, kk.forEachChild(((mk, Gk) => {
            mk.removeParent(kk.ref) && (void 0 === mk.parentRef || mk.refCount > 0 ? this.remove(mk) : this.moveNextToParent(mk))
          }))
        } else kk.refCount = mk, this.enqueueFilterRefresh(kk), this.recursivelyMoveNextToParent(kk);
        return mk
      }
      recursivelyMoveNextToParent(kk) {
        this.moveNextToParent(kk), kk.forEachChild(((kk, mk) => this.recursivelyMoveNextToParent(kk)))
      }
      moveNextToParent(kk) {
        kk.changesNode && this._moveNextToParentInList(this.changes, kk, kk.changesNode, "changesNode"), kk.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, kk, kk.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(kk, mk, Gk, Qk) {
        const hk = mk.parent;
        if (!hk || !hk[Xk]) return;
        const ck = hk[Xk][Qk];
        ck && ck !== Gk && (Gk.position > ck.position || (Gk.prev ? Gk.prev.next = Gk.next : kk.next = Gk.next, Gk.next ? Gk.next.prev = Gk.prev : kk.tail = Gk.prev, Gk.prev = kk.tail, Gk.next = void 0, kk.tail.next = Gk, kk.tail = Gk, Gk.position = kk.nextPosition++))
      }
      enqueueChangeTree(kk) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk.changesNode) || (kk.changesNode = this._appendToList(this.changes, kk))
      }
      enqueueUnreliable(kk) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk.unreliableChangesNode) || (kk.unreliableChangesNode = this._appendToList(this.unreliableChanges, kk))
      }
      _appendToList(kk, mk) {
        const Gk = this._nodePool;
        let Qk;
        return Gk.length > 0 ? (Qk = Gk.pop(), Qk.changeTree = mk, Qk.next = void 0, Qk.prev = void 0) : Qk = {
          changeTree: mk,
          next: void 0,
          prev: void 0,
          position: 0
        }, kk.next ? (Qk.prev = kk.tail, kk.tail.next = Qk, kk.tail = Qk) : (kk.nextPosition = 0, kk.next = Qk, kk.tail = Qk), Qk.position = kk.nextPosition++, Qk
      }
      releaseNode(kk) {
        kk.changeTree = void 0, kk.prev = void 0, kk.next = void 0, this._nodePool.push(kk)
      }
      removeFromQueue(kk) {
        return this._removeNode(this.changes, kk, kk.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(kk) {
        return this._removeNode(this.unreliableChanges, kk, kk.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(kk, mk, Gk, Qk) {
        return !(!Gk || Gk.changeTree !== mk) && (Gk.prev ? Gk.prev.next = Gk.next : kk.next = Gk.next, Gk.next ? Gk.next.prev = Gk.prev : kk.tail = Gk.prev, mk[Qk] = void 0, this.releaseNode(Gk), !0)
      }
    }

    function aQ(kk, mk) {
      if (-1 === mk || mk >= kk.length) return !1;
      const Gk = kk.length - 1;
      for (let Qk = mk; Qk < Gk; Qk++) kk[Qk] = kk[Qk + 1];
      return kk.length = Gk, !0
    }

    function wQ(kk, mk, Gk) {
      const Qk = ~Gk,
        hk = kk.changeTrees;
      for (const ck in hk) {
        const kk = hk[ck],
          Gk = kk.visibleViews;
        void 0 !== Gk && mk < Gk.length && (Gk[mk] &= Qk);
        const xk = kk.subscribedViews;
        void 0 !== xk && mk < xk.length && (xk[mk] &= Qk);
        const Hk = kk.tagViews;
        void 0 !== Hk && Hk.forEach((kk => {
          mk < kk.length && (kk[mk] &= Qk)
        }))
      }
    }
    const EQ = new FinalizationRegistry((kk => {
      let {
        root: mk,
        id: Gk,
        slot: Qk,
        bit: hk
      } = kk;
      wQ(mk, Qk, hk), mk.activeViews.delete(Gk);
      for (const ck of mk.streamTrees) ck._dropView(Gk);
      mk.releaseViewId(Gk)
    }));

    function YQ(kk) {
      if (void 0 === kk) return "undefined";
      if (null === kk) return "null";
      const mk = typeof kk;
      return "string" === mk ? JSON.stringify(kk.length > 30 ? `${kk.slice(0,30)}\u2026` : kk) : "object" !== mk && "function" !== mk ? `${mk} ${String(kk)}` : Array.isArray(kk) ? `Array(${kk.length})` : kk.constructor?.name ?? "Object"
    }
    class OQ {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = kk, kk && (this.items = [])
      }
      _bindRoot(kk) {
        void 0 === this._root && (this._root = kk, this.id = kk.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), kk.registerView(this), EQ.register(this, {
          root: kk,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), wQ(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), EQ.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(kk) {
        const mk = kk.visibleViews,
          Gk = this._slot;
        return void 0 !== mk && Gk < mk.length && 0 !== (mk[Gk] & this._bit)
      }
      markVisible(kk) {
        const mk = this._slot;
        let Gk = kk.visibleViews;
        for (void 0 === Gk && (Gk = kk.visibleViews = []); Gk.length <= mk;) Gk.push(0);
        Gk[mk] |= this._bit
      }
      unmarkVisible(kk) {
        const mk = kk.visibleViews;
        if (void 0 === mk) return;
        const Gk = this._slot;
        Gk < mk.length && (mk[Gk] &= ~this._bit)
      }
      isSubscribed(kk) {
        const mk = kk.subscribedViews,
          Gk = this._slot;
        return void 0 !== mk && Gk < mk.length && 0 !== (mk[Gk] & this._bit)
      }
      _setSubscribed(kk) {
        const mk = this._slot;
        let Gk = kk.subscribedViews;
        for (void 0 === Gk && (Gk = kk.subscribedViews = []); Gk.length <= mk;) Gk.push(0);
        Gk[mk] |= this._bit
      }
      _clearSubscribed(kk) {
        const mk = kk.subscribedViews;
        if (void 0 === mk) return;
        const Gk = this._slot;
        Gk < mk.length && (mk[Gk] &= ~this._bit)
      }
      hasTagOnTree(kk, mk) {
        const Gk = kk.tagViews;
        if (void 0 === Gk) return !1;
        const Qk = this._slot,
          hk = this._bit;
        for (let ck = mk; 0 !== ck; ck &= ck - 1) {
          const kk = Gk.get(ck & -ck);
          if (void 0 !== kk && Qk < kk.length && 0 !== (kk[Qk] & hk)) return !0
        }
        return !1
      }
      addTag(kk, mk) {
        if (mk === UQ) return;
        let Gk = kk.tagViews;
        void 0 === Gk && (Gk = kk.tagViews = new Map);
        const Qk = this._slot,
          hk = this._bit;
        for (let ck = mk; ck > 0; ck &= ck - 1) {
          const kk = ck & -ck;
          let mk = Gk.get(kk);
          for (void 0 === mk && (mk = [], Gk.set(kk, mk)); mk.length <= Qk;) mk.push(0);
          mk[Qk] |= hk
        }
      }
      removeTag(kk, mk) {
        if (mk === UQ) return;
        const Gk = kk.tagViews;
        if (void 0 === Gk) return;
        const Qk = this._slot,
          hk = ~this._bit;
        for (let ck = mk; ck > 0; ck &= ck - 1) {
          const kk = Gk.get(ck & -ck);
          void 0 !== kk && Qk < kk.length && (kk[Qk] &= hk)
        }
      }
      removeAllTagsOnTree(kk) {
        const mk = kk.tagViews;
        if (void 0 === mk) return;
        const Gk = this._slot,
          Qk = ~this._bit;
        mk.forEach((kk => {
          Gk < kk.length && (kk[Gk] &= Qk)
        }))
      }
      add(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UQ,
          Gk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(kk, mk, Gk, !1)
      }
      _addImmediate(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UQ;
        this._add(kk, mk, !0, !0)
      }
      _add(kk, mk, Gk, Qk) {
        const ck = kk?.[Xk];
        if (!ck) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${YQ(kk)}`), !1;
        const xk = ck.parent;
        if (!xk && 0 !== kk[Hk]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${ck.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== ck.root && this._bindRoot(ck.root);
        const Jk = xk?.[Xk];
        if (!Qk && Jk?.isStreamCollection) return am(xk, this.id, ck.parentIndex), !0;
        const dk = kk.constructor[Symbol.metadata],
          Zk = this.isVisible(ck);
        if (!this.iterable || !Gk || Zk && -1 !== this.items.indexOf(kk) || this.items.push(kk), this.markVisible(ck), Gk && xk && this.addParentOf(ck, mk), !Qk && ck.isStreamCollection) return !0;
        if (mk === UQ && ck.isNew) return this._markSubtreeVisible(ck, mk), !1;
        let jk = this.changes.get(kk[Hk]);
        void 0 === jk && (jk = new Map, this.changes.set(kk[Hk], jk));
        let Mk = !1;
        const nk = ck.encDescriptor.tags;
        if (ck.forEachChild(((kk, Gk) => {
            const Qk = nk[Gk];
            if (void 0 !== Qk) {
              if (!(Qk === UQ || mk !== UQ && 0 !== (Qk & mk))) return
            }
            this.add(kk.ref, mk, !1) && (Mk = !0)
          })), mk !== UQ) {
          this.addTag(ck, mk);
          const kk = dk?.[Sk];
          if (void 0 !== kk)
            for (let Gk = mk; Gk > 0; Gk &= Gk - 1) kk[Gk & -Gk]?.forEach((kk => {
              ck.getChange(kk) !== hk.DELETE && jk.set(kk, hk.ADD)
            }))
        }
        if ((mk === UQ || !Zk) && (!ck.isNew || Mk))
          if (ck.isArray && "string" !== typeof ck.refTarget[Uk]) ck.refTarget.items.length > 0 && (jk.set(-1, hk.ADD), Mk = !0);
          else {
            const kk = ck.encDescriptor.tags;
            ck.forEachLive((Gk => {
              const Qk = kk[Gk];
              (void 0 === Qk || Qk === UQ || mk !== UQ && 0 !== (Qk & mk)) && (jk.set(Gk, hk.ADD), Mk = !0)
            }))
          } return Mk
      }
      _markSubtreeVisible(kk, mk) {
        const Gk = kk.encDescriptor.tags;
        kk.forEachChild(((kk, Qk) => {
          const hk = Gk[Qk];
          if (void 0 !== hk) {
            if (!(hk === UQ || mk !== UQ && 0 !== (hk & mk))) return
          }
          kk.isNew ? (this.markVisible(kk), this._markSubtreeVisible(kk, mk)) : this._add(kk.ref, mk, !1, !1)
        }))
      }
      addParentOf(kk, mk) {
        const Gk = kk.parent[Xk],
          Qk = kk.parentIndex;
        this.isVisible(Gk) || this.markVisible(Gk);
        const ck = Gk.parent?.[Xk];
        if (ck && this.addParentOf(Gk, mk), Gk.hasFilteredFields && Gk.getChange(Qk) !== hk.DELETE) {
          let ck = this.changes.get(Gk.ref[Hk]);
          void 0 === ck && (ck = new Map, this.changes.set(Gk.ref[Hk], ck));
          const xk = Gk.encDescriptor.tags[Qk];
          void 0 !== xk && xk !== UQ && 0 !== (xk & mk) && this.addTag(Gk, mk), ck.set(Gk.isArray ? kk : Qk, hk.ADD)
        }
      }
      _touchAncestorsOf(kk) {
        let mk = kk.parent?.[Xk];
        if (void 0 === mk) return;
        const Gk = [];
        for (; void 0 !== mk;) {
          if (mk.hasFilteredFields) {
            const kk = mk.ref[Hk];
            if (this.changes.has(kk)) break;
            Gk.push(mk)
          }
          mk = mk.parent?.[Xk]
        }
        for (let Qk = Gk.length - 1; Qk >= 0; Qk--) this.changes.set(Gk[Qk].ref[Hk], new Map)
      }
      remove(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UQ,
          Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Qk = kk?.[Xk];
        if (!Qk) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${YQ(kk)}`), this;
        const ck = Qk.parent?.[Xk];
        if (ck?.isStreamCollection) return this.unmarkVisible(Qk), this.iterable && !Gk && aQ(this.items, this.items.indexOf(kk)),
          function(kk, mk, Gk, Qk, ck) {
            const xk = kk._stream;
            if (void 0 === xk) return !1;
            const Hk = xk.pendingByView.get(mk);
            if (Hk?.has(Qk)) return Hk.delete(Qk), !1;
            const Jk = xk.sentByView.get(mk);
            if (Jk?.has(Qk)) {
              Jk.delete(Qk);
              let kk = ck.get(Gk);
              return void 0 === kk && (kk = new Map, ck.set(Gk, kk)), kk.set(Qk, hk.DELETE), !0
            }
          }(Qk.parent, this.id, Qk.parent[Hk], Qk.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(Qk), this;
        if (Qk.isStreamCollection) {
          this.unmarkVisible(Qk), this.iterable && !Gk && aQ(this.items, this.items.indexOf(kk));
          const mk = Qk.ref,
            ck = mk._stream;
          if (void 0 !== ck) {
            ck.pendingByView.get(this.id)?.clear();
            const kk = ck.sentByView.get(this.id);
            if (void 0 !== kk && kk.size > 0) {
              const Gk = mk[Hk];
              let Qk = this.changes.get(Gk);
              void 0 === Qk && (Qk = new Map, this.changes.set(Gk, Qk));
              for (const mk of kk) Qk.set(mk, hk.DELETE);
              kk.clear()
            }
          }
          return this
        }
        this.unmarkVisible(Qk), this.iterable && !Gk && aQ(this.items, this.items.indexOf(kk));
        const xk = Qk.ref,
          Jk = xk.constructor[Symbol.metadata],
          dk = xk[Hk];
        this._touchAncestorsOf(Qk);
        let Zk = this.changes.get(dk);
        if (void 0 === Zk && (Zk = new Map, this.changes.set(dk, Zk)), mk === UQ) {
          const kk = Qk.parent;
          if (kk && !Fm.isValidInstance(kk) && Qk.isFiltered) {
            const mk = ck.isArray ? Qk : Qk.parentIndex,
              Gk = kk[Hk];
            let xk = this.changes.get(Gk);
            void 0 === xk ? (xk = new Map, this.changes.set(Gk, xk)) : xk.get(mk) === hk.ADD && this._dropPendingEntries(Qk), xk.set(mk, hk.DELETE), this._recursiveDeleteVisibleChangeTree(Qk)
          } else Jk?.[vk]?.forEach((kk => this._removeViewField(Qk, Zk, kk)))
        } else {
          const kk = Jk?.[Sk];
          if (void 0 !== kk)
            for (let Gk = mk; Gk > 0; Gk &= Gk - 1) kk[Gk & -Gk]?.forEach((kk => this._removeViewField(Qk, Zk, kk)))
        }
        return void 0 === mk ? this.removeAllTagsOnTree(Qk) : this.removeTag(Qk, mk), this
      }
      has(kk) {
        return this.isVisible(kk[Xk])
      }
      hasTag(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UQ;
        return this.hasTagOnTree(kk[Xk], mk)
      }
      subscribe(kk, mk) {
        const Gk = kk?.[Xk];
        if (!Gk) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${YQ(kk)}`), this;
        if (void 0 === this._root && void 0 !== Gk.root && this._bindRoot(Gk.root), void 0 !== mk)
          if (Gk.isStreamCollection) {
            const Gk = Im(kk);
            null === mk ? Gk.priorityByView?.delete(this.id) : (Gk.priorityByView ??= new Map).set(this.id, mk)
          } else {
            const mk = kk?.constructor?.name ?? "collection",
              Qk = Gk.parent;
            if (void 0 === Qk) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${mk} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const kk = Qk?.constructor?.[Symbol.metadata]?.[Gk.parentIndex]?.name,
                hk = kk ? `${Qk.constructor.name}#${kk}` : mk;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${hk} is a ${mk}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(Gk)) return this;
        const Qk = void 0 !== Gk.parent && !this.isVisible(Gk);
        if (Qk ? (this.addParentOf(Gk, UQ), this._add(kk, UQ, !1, !1)) : this.markVisible(Gk), this._setSubscribed(Gk), Gk.isStreamCollection) {
          const mk = kk;
          Gk.forEachChild(((kk, Gk) => {
            am(mk, this.id, Gk)
          }))
        } else Qk || Gk.forEachChild((kk => {
          this.markVisible(kk)
        }));
        return this
      }
      unsubscribe(kk) {
        const mk = kk?.[Xk];
        if (!mk) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${YQ(kk)}`), this;
        if (!this.isSubscribed(mk)) return this;
        this._clearSubscribed(mk);
        const Gk = mk.ref[Hk];
        if (mk.isStreamCollection) {
          const mk = kk._stream;
          if (void 0 !== mk) {
            mk.pendingByView.get(this.id)?.clear();
            const kk = mk.sentByView.get(this.id);
            if (void 0 !== kk && kk.size > 0) {
              let mk = this.changes.get(Gk);
              void 0 === mk && (mk = new Map, this.changes.set(Gk, mk));
              for (const Gk of kk) mk.set(Gk, hk.DELETE);
              kk.clear()
            }
          }
        } else {
          const kk = mk.isArray;
          let Qk = this.changes.get(Gk);
          mk.forEachChild(((mk, ck) => {
            void 0 === Qk && (Qk = new Map, this.changes.set(Gk, Qk)), Qk.set(kk ? mk : ck, hk.DELETE), this.unmarkVisible(mk)
          }))
        }
        return this.unmarkVisible(mk), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let kk = 0, mk = this.items.length; kk < mk; kk++) this.remove(this.items[kk], UQ, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(kk) {
        let mk = this.isVisible(kk);
        if (!mk && kk.isVisibilitySharedWithParent)
          if (this.isVisible(kk.parent[Xk])) this.markVisible(kk), mk = !0;
          else
            for (let Gk = kk.extraParents; void 0 !== Gk; Gk = Gk.next) {
              const Qk = Gk.ref[Xk];
              if (Qk.isFiltered && this.isVisible(Qk)) {
                this.markVisible(kk), mk = !0;
                break
              }
            }
        return mk
      }
      _recursiveDeleteVisibleChangeTree(kk) {
        kk.forEachChild((kk => {
          this.unmarkVisible(kk), this._recursiveDeleteVisibleChangeTree(kk)
        }))
      }
      _dropPendingEntries(kk) {
        this.changes.delete(kk.ref[Hk]), kk.forEachChild((kk => this._dropPendingEntries(kk)))
      }
      _removeViewField(kk, mk, Gk) {
        const Qk = mk.get(Gk) === hk.ADD;
        mk.set(Gk, hk.DELETE);
        const ck = kk.ref[kk.encDescriptor.names[Gk]],
          xk = ck?.[Xk];
        xk && (this.unmarkVisible(xk), this._recursiveDeleteVisibleChangeTree(xk), Qk && this._dropPendingEntries(xk))
      }
    }

    function KQ(kk) {
      kk.structSwitchEmitted || (kk.shouldEmitSwitch && (kk.buffer[kk.it.offset++] = 255, Gm.number(kk.buffer, kk.ref[Hk], kk.it)), kk.structSwitchEmitted = !0)
    }

    function bQ(kk, mk) {
      NQ(kk, mk, hk.ADD)
    }

    function tQ(kk, mk) {
      if (mk._fullSyncGen === kk.gen) return;
      mk._fullSyncGen = kk.gen;
      if (!kk.hasView || kk.view.isChangeTreeVisible(mk)) {
        const Gk = mk.encDescriptor;
        kk.changeTree = mk, kk.ref = mk.ref, kk.encoder = Gk.encoder, kk.filter = Gk.filter, kk.metadata = Gk.metadata, kk.treeIsFiltered = mk.isFiltered, kk.isSchema = Gk.isSchema, kk.filterBitmask = Gk.filterBitmask, kk.tags = Gk.tags, kk.structSwitchEmitted = !1, kk.shouldEmitSwitch = kk.hasView || kk.it.offset > kk.initialOffset || mk !== kk.rootChangeTree, mk.isArray && mk.collDirty.size > 0 && (mk.flags |= 512), xG(mk, kk, bQ)
      }
      pG(mk, kk, BQ)
    }

    function BQ(kk, mk, Gk) {
      tQ(kk, mk)
    }

    function NQ(kk, mk, Gk) {
      if (mk < 0) {
        if (kk.treeIsFiltered !== kk.emitFiltered) return;
        return KQ(kk), void(kk.buffer[kk.it.offset++] = 255 & Math.abs(mk))
      }
      if ((kk.isSchema ? kk.treeIsFiltered || (mk < 32 ? 0 !== (kk.filterBitmask & 1 << mk) : void 0 !== kk.tags[mk]) : kk.treeIsFiltered) !== kk.emitFiltered) return;
      const Qk = kk.isEncodeAll ? hk.ADD : Gk;
      void 0 !== Qk && (void 0 === kk.filter || kk.filter(kk.ref, mk, kk.view)) && (KQ(kk), kk.encoder(kk.self, kk.buffer, kk.changeTree, mk, Qk, kk.it, kk.isEncodeAll, kk.hasView, kk.metadata))
    }

    function WQ(kk, mk) {
      const Gk = new Uint8Array(kk.length + mk.length);
      return Gk.set(kk, 0), Gk.set(mk, kk.length), Gk
    }
    class VQ {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(VQ.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(kk, mk) {
        this.context = Bm.cache(kk.constructor), this.root = mk ?? new DQ(this.context), this.setState(kk)
      }
      setState(kk) {
        this.state = kk, this.state[Xk].setRoot(this.root)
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
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          mk = arguments.length > 1 ? arguments[1] : void 0,
          Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kk.offset;
        return this._encodeChannel(kk, mk, Gk, Qk, !1)
      }
      encodeUnreliable() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          mk = arguments.length > 1 ? arguments[1] : void 0,
          Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kk.offset;
        return this._encodeChannel(kk, mk, Gk, Qk, !0)
      }
      _encodeChannel(kk, mk, Gk, Qk, hk) {
        this.root.pendingFilterRefresh.length > 0 && JG(this.root);
        const ck = void 0 !== mk,
          xk = this.state[Xk],
          Hk = this._encodeCtx;
        Hk.self = this, Hk.buffer = Gk, Hk.it = kk, Hk.view = mk, Hk.isEncodeAll = !1, Hk.hasView = ck, Hk.emitFiltered = ck;
        let Jk = hk ? this.root.unreliableChanges : this.root.changes;
        for (; Jk = Jk.next;) {
          const Gk = Jk.changeTree;
          if (ck && !mk.isChangeTreeVisible(Gk)) continue;
          const dk = hk ? Gk.unreliableRecorder : Gk;
          if (!dk || !dk.has()) continue;
          const Zk = Gk.encDescriptor;
          Hk.changeTree = Gk, Hk.ref = Gk.ref, Hk.encoder = Zk.encoder, Hk.filter = Zk.filter, Hk.metadata = Zk.metadata, Hk.treeIsFiltered = Gk.isFiltered, Hk.isSchema = Zk.isSchema, Hk.filterBitmask = Zk.filterBitmask, Hk.tags = Zk.tags, Hk.structSwitchEmitted = !1, Hk.isRootTree = Gk === xk, Hk.shouldEmitSwitch = ck || kk.offset > Qk || !Hk.isRootTree, dk.forEachWithCtx(Hk, NQ)
        }
        return hk || ck || !this._isStreamBroadcastMode || this._emitStreamBroadcast(Gk, kk), kk.offset > Gk.byteLength ? (Gk = this._resizeBuffer(Gk, kk.offset), kk.offset = Qk, this._encodeChannel(kk, mk, Gk, Qk, hk)) : Gk.subarray(0, kk.offset)
      }
      encodeFullSync(kk, mk, Gk, Qk) {
        let hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kk.offset;
        this.root.pendingFilterRefresh.length > 0 && JG(this.root);
        const ck = void 0 !== Qk,
          xk = this.state[Xk],
          Hk = this._encodeCtx;
        return Hk.self = this, Hk.buffer = mk, Hk.it = kk, Hk.view = Qk, Hk.isEncodeAll = !0, Hk.hasView = ck, Hk.emitFiltered = Gk, Hk.gen = ++this._fullSyncGen, Hk.initialOffset = hk, Hk.rootChangeTree = xk, tQ(Hk, xk), kk.offset > mk.byteLength ? (mk = this._resizeBuffer(mk, kk.offset), kk.offset = hk, this.encodeFullSync(kk, mk, Gk, Qk, hk)) : mk.subarray(0, kk.offset)
      }
      _resizeBuffer(kk, mk) {
        const Gk = Math.ceil(mk / VQ.BUFFER_SIZE) * VQ.BUFFER_SIZE,
          Qk = new Uint8Array(Gk);
        return Qk.set(kk), kk === this.sharedBuffer && (this.sharedBuffer = Qk), Qk
      }
      encodeAll() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(kk, mk, !1)
      }
      encodeAllView(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const hk = Gk.offset;
        return Qk = this.encodeFullSync(Gk, Qk, !0, kk, hk), WQ(Qk.subarray(0, mk), Qk.subarray(hk, Gk.offset))
      }
      ensureCapacity(kk, mk) {
        if (mk + VQ.BUFFER_SIZE <= kk.byteLength) return kk;
        const Gk = Math.ceil((mk + VQ.BUFFER_SIZE) / VQ.BUFFER_SIZE) * VQ.BUFFER_SIZE,
          Qk = new Uint8Array(Gk);
        return Qk.set(kk.subarray(0, mk)), kk === this.sharedBuffer && (this.sharedBuffer = Qk), Qk
      }
      encodeView(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          ck = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const xk = Gk.offset;
        this._emitStreamPriority(kk);
        for (const Jk of kk.changes.keys()) {
          const mk = kk.changes.get(Jk),
            ck = this.root.changeTrees[Jk];
          if (void 0 === ck) {
            kk.changes.delete(Jk);
            continue
          }
          if (0 === mk.size) continue;
          const xk = ck.encDescriptor,
            dk = xk.encoder,
            Zk = xk.metadata,
            jk = ck.ref,
            nk = ck.refTarget;
          Qk = this.ensureCapacity(Qk, Gk.offset), Qk[Gk.offset++] = 255, Gm.number(Qk, jk[Hk], Gk);
          for (const [Jk, ek] of mk) {
            let mk;
            if (-1 === Jk) {
              const kk = nk.tmpItems,
                mk = nk.deletedIndexes;
              for (let xk = 0; xk < kk.length; xk++) void 0 !== kk[xk] && !0 !== mk[xk] && dk(this, Qk, ck, xk, hk.ADD, Gk, !1, !0, Zk);
              continue
            }
            if ("number" === typeof Jk) mk = Jk;
            else {
              const Gk = Jk.indexInParent(jk);
              if (void 0 === Gk) continue;
              if (mk = Gk, ek === hk.ADD && ck.getChange(mk) === hk.DELETE) {
                kk.changes.delete(Jk.ref[Hk]);
                continue
              }
            }
            dk(this, Qk, ck, mk, void 0 !== nk[Mk](mk) && ek || hk.DELETE, Gk, !1, !0, Zk)
          }
        }
        return kk.changes.clear(), Qk = this.encode(Gk, kk, Qk), ck ? WQ(Qk.subarray(0, mk), Qk.subarray(xk, Gk.offset)) : Qk.subarray(xk, Gk.offset)
      }
      encodeUnreliableView(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const hk = Gk.offset;
        return Qk = this.encodeUnreliable(Gk, kk, Qk, hk), WQ(Qk.subarray(0, mk), Qk.subarray(hk, Gk.offset))
      }
      _emitStreamBroadcast(kk, mk) {
        const Gk = this.root.streamTrees;
        for (const Qk of Gk) {
          const Gk = Qk,
            ck = Gk[Xk],
            xk = Gk[Hk];
          if (void 0 === xk) continue;
          const Jk = Gk._stream,
            dk = Jk.broadcastDeletes,
            Zk = Jk.broadcastPending,
            jk = Jk.sentBroadcast,
            nk = dk.size > 0,
            ek = Zk.size > 0,
            Uk = ck.encDescriptor,
            gk = Uk.encoder,
            lk = Uk.metadata;
          if (nk || ek) {
            if (kk[mk.offset++] = 255, Gm.number(kk, xk, mk), nk) {
              for (const Gk of dk) gk(this, kk, ck, Gk, hk.DELETE, mk, !1, !1, lk);
              dk.clear()
            }
            const Qk = Jk.maxPerTick,
              ek = [];
            let Uk = 0;
            const pk = [];
            for (const xk of Zk) {
              if (Uk >= Qk) break;
              const Hk = Gk[Mk](xk);
              void 0 !== Hk ? (gk(this, kk, ck, xk, hk.ADD, mk, !1, !1, lk), jk.add(xk), ek.push(Hk), pk.push(xk), Uk++) : pk.push(xk)
            }
            for (const kk of pk) Zk.delete(kk);
            for (const Gk of ek) {
              const Qk = Gk[Xk];
              if (void 0 === Qk) continue;
              const ck = Gk[Hk];
              if (void 0 === ck) continue;
              kk[mk.offset++] = 255, Gm.number(kk, ck, mk);
              const xk = Qk.encDescriptor,
                Jk = xk.encoder,
                dk = xk.metadata;
              Qk.forEachLive((Gk => {
                Fm.hasUnreliableAtIndex(dk, Gk) || Jk(this, kk, Qk, Gk, hk.ADD, mk, !1, !1, dk)
              }))
            }
          }
          for (const Qk of jk) {
            const hk = Gk[Mk](Qk);
            if (void 0 === hk) continue;
            const ck = hk[Xk];
            if (void 0 === ck || !ck.has()) continue;
            const xk = hk[Hk];
            if (void 0 === xk) continue;
            kk[mk.offset++] = 255, Gm.number(kk, xk, mk);
            const Jk = ck.encDescriptor,
              dk = Jk.encoder,
              Zk = Jk.metadata;
            ck.forEach(((Gk, Qk) => {
              Gk < 0 || Fm.hasUnreliableAtIndex(Zk, Gk) || dk(this, kk, ck, Gk, Qk, mk, !1, !1, Zk)
            }))
          }
        }
      }
      _emitStreamPriority(kk) {
        const mk = this.root.streamTrees;
        if (0 === mk.size) return;
        const Gk = kk.id;
        for (const Qk of mk) {
          const mk = Qk,
            ck = mk._stream,
            xk = ck.pendingByView.get(Gk);
          if (void 0 === xk || 0 === xk.size) continue;
          const Jk = ck.priorityByView?.get(Gk),
            dk = void 0 !== Jk,
            Zk = ck.priority,
            jk = ck.maxPerTick,
            nk = [],
            ek = [];
          if (dk || void 0 !== Zk) {
            const Gk = [],
              Qk = [];
            let hk = 0;
            for (const ck of xk) {
              const xk = mk[Mk](ck);
              if (void 0 === xk) {
                ek.push(ck);
                continue
              }
              const Hk = dk ? Jk(xk) : Zk(kk, xk);
              if (hk < jk) {
                let kk = hk++;
                for (; kk > 0 && Qk[kk - 1] < Hk;) Qk[kk] = Qk[kk - 1], Gk[kk] = Gk[kk - 1], kk--;
                Qk[kk] = Hk, Gk[kk] = ck
              } else if (Hk > Qk[jk - 1]) {
                let kk = jk - 1;
                for (; kk > 0 && Qk[kk - 1] < Hk;) Qk[kk] = Qk[kk - 1], Gk[kk] = Gk[kk - 1], kk--;
                Qk[kk] = Hk, Gk[kk] = ck
              }
            }
            for (let kk = 0; kk < hk; kk++) nk.push(Gk[kk])
          } else
            for (const kk of xk) {
              if (nk.length >= jk) break;
              nk.push(kk)
            }
          for (const kk of ek) xk.delete(kk);
          const Uk = nk.length;
          let gk = ck.sentByView.get(Gk);
          void 0 === gk && (gk = new Set, ck.sentByView.set(Gk, gk));
          for (let Gk = 0; Gk < Uk; Gk++) {
            const Qk = nk[Gk],
              ck = mk[Mk](Qk);
            if (void 0 === ck) {
              xk.delete(Qk);
              continue
            }
            kk._addImmediate(ck);
            const Jk = ck[Xk];
            if (void 0 !== Jk) {
              const mk = ck[Hk];
              let Gk = kk.changes.get(mk);
              void 0 === Gk && (Gk = new Map, kk.changes.set(mk, Gk));
              const Qk = Jk.metadata;
              Jk.forEachLive((kk => {
                Fm.hasUnreliableAtIndex(Qk, kk) || Gk.set(kk, hk.ADD)
              }))
            }
            xk.delete(Qk), gk.add(Qk)
          }
        }
      }
      discardChanges() {
        const kk = this.root.changes;
        let mk = kk.next;
        const Gk = this.root;
        for (; mk;) {
          const kk = mk.next;
          mk.changeTree.endEncode(), Gk.releaseNode(mk), mk = kk
        }
        kk.next = void 0, kk.tail = void 0
      }
      discardUnreliableChanges() {
        const kk = this.root.unreliableChanges;
        let mk = kk.next;
        const Gk = this.root;
        for (; mk;) {
          const kk = mk.next;
          mk.changeTree.endEncodeUnreliable(), Gk.releaseNode(mk), mk = kk
        }
        kk.next = void 0, kk.tail = void 0
      }
      tryEncodeTypeId(kk, mk, Gk, Qk) {
        const hk = this.context.getTypeId(mk),
          ck = this.context.getTypeId(Gk);
        void 0 !== ck ? hk !== ck && (kk[Qk.offset++] = 213, Gm.number(kk, ck, Qk)) : console.warn(`@colyseus/schema WARNING: Class "${Gk.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const kk = this.root;
        if (0 === kk.streamTrees.size) return !1;
        const mk = 0 === kk.activeViews.size;
        for (const Gk of kk.streamTrees)
          if (mk ? Dm(Gk) : um(Gk, kk)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class zQ extends Error {
      constructor(kk) {
        super(kk), this.name = "DecodingWarning"
      }
    }
    const AQ = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class yQ {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(kk, mk) {
        let Gk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(kk, mk), void 0 === mk[Hk] ? (AQ.value = kk, Object.defineProperty(mk, Hk, AQ)) : mk[Hk] !== kk && (mk[Hk] = kk), Gk && (this.refCount[kk] = (this.refCount[kk] || 0) + 1), this.deletedRefs.has(kk) && this.deletedRefs.delete(kk)
      }
      removeRef(kk) {
        const mk = this.refCount[kk];
        if (void 0 !== mk)
          if (0 !== mk)(this.refCount[kk] = mk - 1) <= 0 && this.deletedRefs.add(kk);
          else try {
            const mk = this.refs.get(kk);
            throw new zQ(`trying to remove refId '${kk}' with 0 refCount (${mk.constructor.name}: ${JSON.stringify(mk)})`)
          } catch (Hh) {
            console.warn(Hh)
          } else try {
            throw new zQ("trying to remove refId that doesn't exist: " + kk)
          } catch (Hh) {
            console.warn(Hh)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((kk => {
          if (this.refCount[kk] > 0) return;
          const mk = this.refs.get(kk),
            Gk = mk.constructor[Symbol.metadata];
          if (null != Gk)
            for (const Qk in Gk) {
              const kk = mk[Gk[Qk].name];
              if ("object" === typeof kk && kk) {
                const mk = kk[Hk];
                void 0 === mk || this.deletedRefs.has(mk) || this.removeRef(mk)
              }
            } else "function" === typeof mk[Uk] && Array.from(mk.values()).forEach((kk => {
              const mk = kk[Hk];
              void 0 === mk || this.deletedRefs.has(mk) || this.removeRef(mk)
            }));
          this.refs.delete(kk), delete this.refCount[kk], delete this.callbacks[kk]
        })), this.deletedRefs.clear()
      }
      addCallback(kk, mk, Gk) {
        if (void 0 === kk) {
          const kk = "number" === typeof mk ? hk[mk] : mk;
          throw new Error(`Can't addCallback on '${kk}' (refId is undefined)`)
        }
        return this.callbacks[kk] || (this.callbacks[kk] = {}), this.callbacks[kk][mk] || (this.callbacks[kk][mk] = []), this.callbacks[kk][mk].push(Gk), () => this.removeCallback(kk, mk, Gk)
      }
      removeCallback(kk, mk, Gk) {
        const Qk = this.callbacks?.[kk]?.[mk]?.indexOf(Gk);
        void 0 !== Qk && -1 !== Qk && aQ(this.callbacks[kk][mk], Qk)
      }
    }
    class FQ {
      context;
      state;
      root;
      currentRefId = 0;
      EY;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(kk, mk) {
        this.setState(kk), this.context = mk || new Bm(kk.constructor)
      }
      setState(kk) {
        this.state = kk, this.root = new yQ, this.root.addRef(0, kk)
      }
      decode(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const hk = void 0 !== this.EY ? [] : null,
          ck = this.root,
          xk = kk.byteLength;
        let Hk = Gk.constructor[Zk];
        for (this.currentRefId = 0; mk.offset < xk;) {
          if (kk[mk.offset] == Qk) {
            mk.offset++, Gk[qk]?.();
            const Qk = qm.number(kk, mk),
              hk = ck.refs.get(Qk);
            hk ? (Gk = hk, Hk = Gk.constructor[Zk], this.currentRefId = Qk) : (console.error(`"refId" not found: ${Qk}`, {
              previousRef: Gk,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(kk, mk, xk));
            continue
          } - 1 !== Hk(this, kk, mk, Gk, hk) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(kk, mk, xk))
        }
        return Gk[qk]?.(), null !== this.resyncVisited && function(kk, mk) {
          kk.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : BG(kk, kk.state, new Set, mk)
        }(this, hk), null !== hk && this.EY?.(hk), ck.garbageCollectDeletedRefs(), hk
      }
      decodeResync(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(kk, mk)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(kk, mk, Gk) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const hk = {
          offset: mk.offset
        };
        for (; mk.offset < Gk && (kk[mk.offset] !== Qk || (hk.offset = mk.offset + 1, !this.root.refs.has(qm.number(kk, hk))));) mk.offset++
      }
      getInstanceType(kk, mk, Gk) {
        let Qk;
        if (213 === kk[mk.offset]) {
          mk.offset++;
          const Gk = qm.number(kk, mk);
          Qk = this.context.get(Gk)
        }
        return Qk || Gk
      }
      createInstanceOfType(kk) {
        return kk.initializeForDecoder()
      }
      removeChildRefs(kk, mk) {
        const Gk = "string" !== typeof kk[Uk],
          Qk = kk[Hk];
        kk.forEach(((ck, xk) => {
          mk?.push({
            ref: kk,
            refId: Qk,
            op: hk.DELETE,
            field: xk,
            value: void 0,
            previousValue: ck
          }), Gk && this.root.removeRef(ck[Hk])
        }))
      }
    }
    const fQ = TQ({
        min: XQ.float64(),
        max: XQ.float64(),
        bits: XQ.uint8(),
        mode: XQ.uint8()
      }, "QuantizedDescriptor"),
      rQ = TQ({
        name: XQ.string(),
        type: XQ.string(),
        referencedType: XQ.number(),
        childPrimitive: XQ.string(),
        quantized: XQ.ref(fQ).optional()
      }, "ReflectionField"),
      sQ = TQ({
        id: XQ.number(),
        extendsId: XQ.number(),
        fields: XQ.array(rQ)
      }, "ReflectionType"),
      kh = TQ({
        types: XQ.array(sQ),
        rootType: XQ.number()
      }, "Reflection");

    function mh(kk) {
      const mk = kk.root,
        Gk = mk.callbacks,
        Qk = new WeakMap;
      let ck;

      function xk(kk, Gk) {
        let dk = Gk.instance?.constructor[Symbol.metadata] || kk,
          Zk = Gk.instance && "function" === typeof Gk.instance.forEach || kk && !SQ.is(kk);
        if (dk && !Zk) {
          const kk = function(kk, hk, xk, Jk) {
            return Jk && void 0 !== Gk.instance[hk] && !Qk.has(ck) && xk(Gk.instance[hk], void 0), mk.addCallback(kk[Hk], hk, xk)
          };
          return new Proxy({
            listen: function(mk, hk) {
              let xk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (Gk.instance) return kk(Gk.instance, mk, hk, xk);
              {
                let Hk = () => {};
                return Gk.onInstanceAvailable(((Gk, Jk) => {
                  Hk = kk(Gk, mk, hk, xk && Jk && !Qk.has(ck))
                })), () => Hk()
              }
            },
            onChange: function(kk) {
              return mk.addCallback(Gk.instance[Hk], hk.REPLACE, kk)
            },
            bindTo: function(kk, Qk) {
              return Qk || (Qk = Object.keys(dk).map((kk => dk[kk].name))), mk.addCallback(Gk.instance[Hk], hk.REPLACE, (() => {
                Qk.forEach((mk => kk[mk] = Gk.instance[mk]))
              }))
            }
          }, {
            get(kk, mk) {
              const Qk = dk[dk[mk]];
              if (Qk) {
                const kk = Gk.instance?.[mk],
                  hk = Qk => {
                    const hk = Jk(Gk.instance).listen(mk, ((kk, mk) => {
                      Qk(kk, !1), hk?.()
                    }), !1);
                    void 0 !== kk?.[Hk] && Qk(kk, !0)
                  };
                return xk(Qk.type, {
                  instance: void 0 !== kk?.[Hk] && kk,
                  parentInstance: Gk.instance,
                  onInstanceAvailable: hk
                })
              }
              return kk[mk]
            },
            has: (kk, mk) => void 0 !== dk[mk],
            set(kk, mk, Gk) {
              throw new Error("not allowed")
            },
            deleteProperty(kk, mk) {
              throw new Error("not allowed")
            }
          })
        } {
          const kk = function(kk, Gk, xk) {
              return xk && kk.forEach(((kk, mk) => Gk(kk, mk))), mk.addCallback(kk[Hk], hk.ADD, ((kk, mk) => {
                Qk.set(Gk, !0), ck = Gk, Gk(kk, mk), Qk.delete(Gk), ck = void 0
              }))
            },
            xk = function(kk, Gk) {
              return mk.addCallback(kk[Hk], hk.DELETE, Gk)
            },
            Jk = function(kk, Gk) {
              return mk.addCallback(kk[Hk], hk.REPLACE, Gk)
            };
          return new Proxy({
            rD: function(mk) {
              let hk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (Gk.instance) return kk(Gk.instance, mk, hk && !Qk.has(ck));
              if (Gk.onInstanceAvailable) {
                let xk = () => {};
                return Gk.onInstanceAvailable(((Gk, Hk) => {
                  xk = kk(Gk, mk, hk && Hk && !Qk.has(ck))
                })), () => xk()
              }
            },
            qE: function(kk) {
              if (Gk.instance) return xk(Gk.instance, kk);
              if (Gk.onInstanceAvailable) {
                let mk = () => {};
                return Gk.onInstanceAvailable((Gk => {
                  mk = xk(Gk, kk)
                })), () => mk()
              }
            },
            onChange: function(kk) {
              if (Gk.instance) return Jk(Gk.instance, kk);
              if (Gk.onInstanceAvailable) {
                let mk = () => {};
                return Gk.onInstanceAvailable((Gk => {
                  mk = Jk(Gk, kk)
                })), () => mk()
              }
            }
          }, {
            get(kk, mk) {
              if (!kk[mk]) throw new Error(`Can't access '${mk}' through callback proxy. access the instance directly.`);
              return kk[mk]
            },
            has: (kk, mk) => void 0 !== kk[mk],
            set(kk, mk, Gk) {
              throw new Error("not allowed")
            },
            deleteProperty(kk, mk) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function Jk(kk) {
        return xk(void 0, {
          instance: kk
        })
      }
      return kk.EY = function(kk) {
        const mk = new Set;
        for (let Qk = 0, ck = kk.length; Qk < ck; Qk++) {
          const ck = kk[Qk],
            xk = ck.refId,
            Jk = ck.ref,
            dk = Gk[xk];
          if (dk) {
            if ((ck.op & hk.DELETE) === hk.DELETE && SQ.isSchema(ck.previousValue)) {
              const kk = Gk[ck.previousValue[Hk]]?.[hk.DELETE];
              for (let mk = kk?.length - 1; mk >= 0; mk--) kk[mk]()
            }
            if (SQ.isSchema(Jk)) {
              if (!mk.has(xk)) {
                const kk = dk?.[hk.REPLACE];
                for (let mk = kk?.length - 1; mk >= 0; mk--) kk[mk]()
              }
              if (dk.hasOwnProperty(ck.field)) {
                const kk = dk[ck.field];
                for (let mk = kk?.length - 1; mk >= 0; mk--) kk[mk](ck.value, ck.previousValue)
              }
            } else {
              if ((ck.op & hk.DELETE) === hk.DELETE) {
                if (void 0 !== ck.previousValue) {
                  const kk = dk[hk.DELETE];
                  for (let mk = kk?.length - 1; mk >= 0; mk--) kk[mk](ck.previousValue, ck.dynamicIndex ?? ck.field)
                }
                if ((ck.op & hk.ADD) === hk.ADD) {
                  const kk = dk[hk.ADD];
                  for (let mk = kk?.length - 1; mk >= 0; mk--) kk[mk](ck.value, ck.dynamicIndex ?? ck.field)
                }
              } else if ((ck.op & hk.ADD) === hk.ADD && ck.previousValue !== ck.value) {
                const kk = dk[hk.ADD];
                for (let mk = kk?.length - 1; mk >= 0; mk--) kk[mk](ck.value, ck.dynamicIndex ?? ck.field)
              }
              if (ck.value !== ck.previousValue && (void 0 !== ck.value || void 0 !== ck.previousValue)) {
                const kk = dk[hk.REPLACE];
                for (let mk = kk?.length - 1; mk >= 0; mk--) kk[mk](ck.value, ck.dynamicIndex ?? ck.field)
              }
            }
            mk.add(xk)
          }
        }
      }, Jk
    }

    function Gh(kk, mk) {
      kk.EY = mk
    }
    kh.encode = function(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const Gk = kk.context,
        Qk = new kh,
        hk = new VQ(Qk),
        ck = Gk.schemas.get(kk.state.constructor);
      ck > 0 && (Qk.rootType = ck);
      const xk = new Set,
        Hk = {},
        Jk = kk => {
          if (void 0 === kk.extendsId || xk.has(kk.extendsId)) {
            xk.add(kk.id), Qk.types.push(kk);
            const mk = Hk[kk.id];
            void 0 !== mk && (delete Hk[kk.id], mk.forEach((kk => Jk(kk))))
          } else void 0 === Hk[kk.extendsId] && (Hk[kk.extendsId] = []), Hk[kk.extendsId].push(kk)
        };
      Gk.schemas.forEach(((kk, mk) => {
        const Qk = new sQ;
        Qk.id = Number(kk);
        const hk = Object.getPrototypeOf(mk);
        hk !== SQ && (Qk.extendsId = Gk.schemas.get(hk));
        const ck = mk[Symbol.metadata];
        if (ck !== hk[Symbol.metadata]) {
          const kk = ck[Ik] ?? -1;
          for (let mk = 0; mk <= kk; mk++) {
            const kk = ck[mk];
            if (void 0 === kk) continue;
            const hk = kk.name;
            if (!Object.prototype.hasOwnProperty.call(ck, hk)) continue;
            const xk = new rQ;
            let Hk;
            if (xk.name = hk, "string" === typeof kk.type) Hk = kk.type;
            else if (Om(kk.type)) {
              const mk = kk.type.quantized;
              Hk = "quantized";
              const Gk = new fQ;
              Gk.min = mk.min, Gk.max = mk.max, Gk.bits = mk.bits, Gk.mode = mk.wrap ? 1 : 0, xk.quantized = Gk
            } else {
              let mk;
              SQ.is(kk.type) ? (Hk = "ref", mk = kk.type) : (Hk = Object.keys(kk.type)[0], "string" === typeof kk.type[Hk] ? xk.childPrimitive = kk.type[Hk] : mk = kk.type[Hk]), xk.referencedType = mk ? Gk.getTypeId(mk) : -1
            }
            xk.type = Hk, Qk.fields.push(xk)
          }
        }
        Jk(Qk)
      }));
      for (const dk in Hk) Hk[dk].forEach((kk => Qk.types.push(kk)));
      return hk.encodeAll(mk).slice(0, mk.offset)
    }, kh.decode = function(kk, mk) {
      const Gk = new kh;
      new FQ(Gk).decode(kk, mk);
      const Qk = new Bm;
      Gk.types.forEach((kk => {
        const mk = Qk.get(kk.extendsId) ?? SQ,
          Gk = class extends mk {};
        Bm.register(Gk), Qk.add(Gk, kk.id)
      }), {});
      Gk.types.forEach((kk => {
        const mk = Qk.get(kk.id),
          hk = Fm.initialize(mk),
          ck = [];
        let xk = kk;
        do {
          ck.push(xk), xk = Gk.types.find((kk => kk.id === xk.extendsId))
        } while (xk);
        let Hk = 0;
        ck.reverse().forEach((kk => {
          ((kk, mk, Gk) => {
            mk.fields.forEach(((mk, hk) => {
              const ck = Gk + hk;
              if (void 0 !== mk.quantized) {
                const Gk = mk.quantized;
                Fm.addField(kk, ck, mk.name, {
                  quantized: Ym({
                    min: Gk.min,
                    max: Gk.max,
                    bits: Gk.bits,
                    mode: 1 === Gk.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== mk.referencedType) {
                const Gk = mk.type,
                  hk = Qk.get(mk.referencedType) ?? mk.childPrimitive;
                "ref" === Gk ? Fm.addField(kk, ck, mk.name, hk) : Fm.addField(kk, ck, mk.name, {
                  [Gk]: hk
                })
              } else Fm.addField(kk, ck, mk.name, mk.type)
            }))
          })(hk, kk, Hk), Hk += kk.fields.length
        }))
      }));
      const hk = new(Qk.get(Gk.rootType || 0));
      return new FQ(hk, Qk)
    }, kh.makeEncodable = function(kk) {
      const mk = kk[Symbol.metadata];
      if (!mk) return kk;
      const Gk = mk[Ik];
      if (void 0 === Gk) return kk;
      for (let Qk = 0; Qk <= Gk; Qk++) {
        const Gk = mk[Qk];
        Gk && Fm.defineField(kk, mk, Qk, Gk.name, Gk.type)
      }
      return Object.prototype.hasOwnProperty.call(kk, Lk) && delete kk[Lk], kk
    };
    class Qh {
      Yj;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(kk) {
        this.Yj = kk, this.Yj.EY = this.EY.bind(this)
      }
      get callbacks() {
        return this.Yj.root.callbacks
      }
      get state() {
        return this.Yj.state
      }
      addCallback(kk, mk, Gk) {
        return this.Yj.root.addCallback(kk, mk, Gk)
      }
      addCallbackOrWaitCollectionAvailable(kk, mk, Gk, Qk) {
        let ck = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          xk = () => {};
        const Jk = () => xk(),
          dk = kk[mk];
        if (dk && void 0 !== dk[Hk]) return ck = ck && !1 === this.isTriggering, Gk === hk.ADD && ck && dk.forEach(((kk, mk) => {
          Qk(kk, mk)
        })), this.addCallback(dk[Hk], Gk, Qk);
        {
          let hk;
          return hk = this.addCallback(kk[Hk], mk, ((kk, mk) => {
            null !== kk && void 0 !== kk && (hk(), xk = this.addCallback(kk[Hk], Gk, Qk))
          })), xk = hk, Jk
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(kk, mk, Gk) {
        let Qk = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        Qk = Qk && !1 === this.isTriggering;
        const hk = kk[mk];
        return Qk && null !== hk && void 0 !== hk && Gk(hk, void 0), this.addCallback(kk[Hk], mk, Gk)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const kk = arguments.length <= 0 ? void 0 : arguments[0],
            mk = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(kk[Hk], hk.REPLACE, mk)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], hk.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], hk.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      rD() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], hk.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], hk.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      qE() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], hk.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], hk.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(kk, mk, Gk) {
        let Qk = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const ck = kk.constructor[Symbol.metadata];
        Gk || (Gk = Object.keys(ck).filter((kk => !isNaN(Number(kk)))).map((kk => ck[kk].name)));
        const xk = () => {
          for (const Qk of Gk) {
            const Gk = kk[Qk];
            void 0 !== Gk && (mk[Qk] = Gk)
          }
        };
        return Qk && xk(), this.addCallback(kk[Hk], hk.REPLACE, xk)
      }
      EY(kk) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let mk = 0, Gk = kk.length; mk < Gk; mk++) {
          const Gk = kk[mk],
            Qk = Gk.refId,
            ck = Gk.ref,
            xk = this.callbacks[Qk];
          if (xk) {
            if ((Gk.op & hk.DELETE) === hk.DELETE && SQ.isSchema(Gk.previousValue)) {
              const kk = Gk.previousValue[Hk],
                mk = this.callbacks[kk]?.[hk.DELETE];
              if (mk)
                for (let Gk = mk.length - 1; Gk >= 0; Gk--) try {
                  mk[Gk]()
                } catch (Hh) {
                  console.error(Hh)
                }
            }
            if (SQ.isSchema(ck)) {
              if (!this.uniqueRefIds.has(Qk)) {
                const kk = xk[hk.REPLACE];
                if (kk)
                  for (let mk = kk.length - 1; mk >= 0; mk--) try {
                    kk[mk]()
                  } catch (Hh) {
                    console.error(Hh)
                  }
              }
              const kk = xk[Gk.field];
              if (kk)
                for (let mk = kk.length - 1; mk >= 0; mk--) try {
                  kk[mk](Gk.value, Gk.previousValue)
                } catch (Hh) {
                  console.error(Hh)
                }
            } else {
              const kk = Gk.dynamicIndex ?? Gk.field;
              if ((Gk.op & hk.DELETE) === hk.DELETE) {
                if (void 0 !== Gk.previousValue) {
                  const mk = xk[hk.DELETE];
                  if (mk)
                    for (let Qk = mk.length - 1; Qk >= 0; Qk--) try {
                      mk[Qk](Gk.previousValue, kk)
                    } catch (Hh) {
                      console.error(Hh)
                    }
                }
                if ((Gk.op & hk.ADD) === hk.ADD) {
                  const mk = xk[hk.ADD];
                  if (mk)
                    for (let Qk = mk.length - 1; Qk >= 0; Qk--) try {
                      mk[Qk](Gk.value, kk)
                    } catch (Hh) {
                      console.error(Hh)
                    }
                }
              } else if ((Gk.op & hk.ADD) === hk.ADD && Gk.previousValue !== Gk.value) {
                const mk = xk[hk.ADD];
                if (mk)
                  for (let Qk = mk.length - 1; Qk >= 0; Qk--) try {
                    mk[Qk](Gk.value, kk)
                  } catch (Hh) {
                    console.error(Hh)
                  }
              }
              if (Gk.value !== Gk.previousValue) {
                const mk = xk[hk.REPLACE];
                if (mk)
                  for (let Qk = mk.length - 1; Qk >= 0; Qk--) try {
                    mk[Qk](kk, Gk.value)
                  } catch (Hh) {
                    console.error(Hh)
                  }
              }
            }
            this.uniqueRefIds.add(Qk)
          }
        }
        this.isTriggering = !1
      }
    }
    const hh = {
      get(kk) {
        if (kk instanceof FQ) return new Qh(kk);
        if ("Yj" in kk.WU) return new Qh(kk.WU.Yj);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(kk) {
        if (kk instanceof FQ) return mh(kk);
        if ("Yj" in kk.WU) return mh(kk.WU.Yj);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (kk, mk) => Gh(kk, mk)
    };
    class ch {
      _free = [];
      _factory;
      _maxSize;
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = kk, this._maxSize = mk.maxSize ?? 1 / 0;
        const Gk = mk.preallocate ?? 0;
        for (let Qk = 0; Qk < Gk; Qk++) this._free.push(kk())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(kk) {
        SQ.reset(kk), this._free.length < this._maxSize && this._free.push(kk)
      }
      get size() {
        return this._free.length
      }
    }

    function xh(kk) {
      return new ch((() => new kk), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    Rm("map", {
      constructor: xQ
    }), Rm("array", {
      constructor: hQ
    }), Rm("set", {
      constructor: JQ
    }), Rm("collection", {
      constructor: HQ
    })
  },
  13351: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      __addDisposableResource: () => Yk,
      __assign: () => ck,
      __asyncDelegator: () => ik,
      __asyncGenerator: () => Lk,
      __asyncValues: () => Ik,
      __await: () => Pk,
      __awaiter: () => ek,
      __classPrivateFieldGet: () => ak,
      __classPrivateFieldIn: () => Ek,
      __classPrivateFieldSet: () => wk,
      __createBinding: () => Uk,
      __decorate: () => Hk,
      __disposeResources: () => Kk,
      __esDecorate: () => dk,
      __exportStar: () => gk,
      __extends: () => hk,
      __generator: () => Xk,
      __importDefault: () => Dk,
      __importStar: () => uk,
      __makeTemplateObject: () => Tk,
      __metadata: () => nk,
      __param: () => Jk,
      __propKey: () => jk,
      __read: () => pk,
      __rest: () => xk,
      __rewriteRelativeImportExtension: () => bk,
      __runInitializers: () => Zk,
      __setFunctionName: () => Mk,
      __spread: () => qk,
      __spreadArray: () => Rk,
      __spreadArrays: () => Ck,
      __values: () => lk,
      default: () => tk
    });
    var Qk = function(kk, mk) {
      return Qk = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(kk, mk) {
        kk.__proto__ = mk
      } || function(kk, mk) {
        for (var Gk in mk) Object.prototype.hasOwnProperty.call(mk, Gk) && (kk[Gk] = mk[Gk])
      }, Qk(kk, mk)
    };

    function hk(kk, mk) {
      if ("function" !== typeof mk && null !== mk) throw new TypeError("Class extends value " + String(mk) + " is not a constructor or null");

      function Gk() {
        this.constructor = kk
      }
      Qk(kk, mk), kk.prototype = null === mk ? Object.create(mk) : (Gk.prototype = mk.prototype, new Gk)
    }
    var ck = function() {
      return ck = Object.assign || function(kk) {
        for (var mk, Gk = 1, Qk = arguments.length; Gk < Qk; Gk++)
          for (var hk in mk = arguments[Gk]) Object.prototype.hasOwnProperty.call(mk, hk) && (kk[hk] = mk[hk]);
        return kk
      }, ck.apply(this, arguments)
    };

    function xk(kk, mk) {
      var Gk = {};
      for (var Qk in kk) Object.prototype.hasOwnProperty.call(kk, Qk) && mk.indexOf(Qk) < 0 && (Gk[Qk] = kk[Qk]);
      if (null != kk && "function" === typeof Object.getOwnPropertySymbols) {
        var hk = 0;
        for (Qk = Object.getOwnPropertySymbols(kk); hk < Qk.length; hk++) mk.indexOf(Qk[hk]) < 0 && Object.prototype.propertyIsEnumerable.call(kk, Qk[hk]) && (Gk[Qk[hk]] = kk[Qk[hk]])
      }
      return Gk
    }

    function Hk(kk, mk, Gk, Qk) {
      var hk, ck = arguments.length,
        xk = ck < 3 ? mk : null === Qk ? Qk = Object.getOwnPropertyDescriptor(mk, Gk) : Qk;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) xk = Reflect.decorate(kk, mk, Gk, Qk);
      else
        for (var Hk = kk.length - 1; Hk >= 0; Hk--)(hk = kk[Hk]) && (xk = (ck < 3 ? hk(xk) : ck > 3 ? hk(mk, Gk, xk) : hk(mk, Gk)) || xk);
      return ck > 3 && xk && Object.defineProperty(mk, Gk, xk), xk
    }

    function Jk(kk, mk) {
      return function(Gk, Qk) {
        mk(Gk, Qk, kk)
      }
    }

    function dk(kk, mk, Gk, Qk, hk, ck) {
      function xk(kk) {
        if (void 0 !== kk && "function" !== typeof kk) throw new TypeError("Function expected");
        return kk
      }
      for (var Hk, Jk = Qk.kind, dk = "getter" === Jk ? "get" : "setter" === Jk ? "set" : "value", Zk = !mk && kk ? Qk.static ? kk : kk.prototype : null, jk = mk || (Zk ? Object.getOwnPropertyDescriptor(Zk, Qk.name) : {}), Mk = !1, nk = Gk.length - 1; nk >= 0; nk--) {
        var ek = {};
        for (var Xk in Qk) ek[Xk] = "access" === Xk ? {} : Qk[Xk];
        for (var Xk in Qk.access) ek.access[Xk] = Qk.access[Xk];
        ek.addInitializer = function(kk) {
          if (Mk) throw new TypeError("Cannot add initializers after decoration has completed");
          ck.push(xk(kk || null))
        };
        var Uk = (0, Gk[nk])("accessor" === Jk ? {
          get: jk.get,
          set: jk.set
        } : jk[dk], ek);
        if ("accessor" === Jk) {
          if (void 0 === Uk) continue;
          if (null === Uk || "object" !== typeof Uk) throw new TypeError("Object expected");
          (Hk = xk(Uk.get)) && (jk.get = Hk), (Hk = xk(Uk.set)) && (jk.set = Hk), (Hk = xk(Uk.init)) && hk.unshift(Hk)
        } else(Hk = xk(Uk)) && ("field" === Jk ? hk.unshift(Hk) : jk[dk] = Hk)
      }
      Zk && Object.defineProperty(Zk, Qk.name, jk), Mk = !0
    }

    function Zk(kk, mk, Gk) {
      for (var Qk = arguments.length > 2, hk = 0; hk < mk.length; hk++) Gk = Qk ? mk[hk].call(kk, Gk) : mk[hk].call(kk);
      return Qk ? Gk : void 0
    }

    function jk(kk) {
      return "symbol" === typeof kk ? kk : "".concat(kk)
    }

    function Mk(kk, mk, Gk) {
      return "symbol" === typeof mk && (mk = mk.description ? "[".concat(mk.description, "]") : ""), Object.defineProperty(kk, "name", {
        configurable: !0,
        value: Gk ? "".concat(Gk, " ", mk) : mk
      })
    }

    function nk(kk, mk) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(kk, mk)
    }

    function ek(kk, mk, Gk, Qk) {
      return new(Gk || (Gk = Promise))((function(hk, ck) {
        function xk(kk) {
          try {
            Jk(Qk.next(kk))
          } catch (mk) {
            ck(mk)
          }
        }

        function Hk(kk) {
          try {
            Jk(Qk.throw(kk))
          } catch (mk) {
            ck(mk)
          }
        }

        function Jk(kk) {
          var mk;
          kk.done ? hk(kk.value) : (mk = kk.value, mk instanceof Gk ? mk : new Gk((function(kk) {
            kk(mk)
          }))).then(xk, Hk)
        }
        Jk((Qk = Qk.apply(kk, mk || [])).next())
      }))
    }

    function Xk(kk, mk) {
      var Gk, Qk, hk, ck = {
          label: 0,
          sent: function() {
            if (1 & hk[0]) throw hk[1];
            return hk[1]
          },
          trys: [],
          ops: []
        },
        xk = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return xk.next = Hk(0), xk.throw = Hk(1), xk.return = Hk(2), "function" === typeof Symbol && (xk[Symbol.iterator] = function() {
        return this
      }), xk;

      function Hk(Hk) {
        return function(Jk) {
          return function(Hk) {
            if (Gk) throw new TypeError("Generator is already executing.");
            for (; xk && (xk = 0, Hk[0] && (ck = 0)), ck;) try {
              if (Gk = 1, Qk && (hk = 2 & Hk[0] ? Qk.return : Hk[0] ? Qk.throw || ((hk = Qk.return) && hk.call(Qk), 0) : Qk.next) && !(hk = hk.call(Qk, Hk[1])).done) return hk;
              switch (Qk = 0, hk && (Hk = [2 & Hk[0], hk.value]), Hk[0]) {
                case 0:
                case 1:
                  hk = Hk;
                  break;
                case 4:
                  return ck.label++, {
                    value: Hk[1],
                    done: !1
                  };
                case 5:
                  ck.label++, Qk = Hk[1], Hk = [0];
                  continue;
                case 7:
                  Hk = ck.ops.pop(), ck.trys.pop();
                  continue;
                default:
                  if (!(hk = (hk = ck.trys).length > 0 && hk[hk.length - 1]) && (6 === Hk[0] || 2 === Hk[0])) {
                    ck = 0;
                    continue
                  }
                  if (3 === Hk[0] && (!hk || Hk[1] > hk[0] && Hk[1] < hk[3])) {
                    ck.label = Hk[1];
                    break
                  }
                  if (6 === Hk[0] && ck.label < hk[1]) {
                    ck.label = hk[1], hk = Hk;
                    break
                  }
                  if (hk && ck.label < hk[2]) {
                    ck.label = hk[2], ck.ops.push(Hk);
                    break
                  }
                  hk[2] && ck.ops.pop(), ck.trys.pop();
                  continue
              }
              Hk = mk.call(kk, ck)
            } catch (Jk) {
              Hk = [6, Jk], Qk = 0
            } finally {
              Gk = hk = 0
            }
            if (5 & Hk[0]) throw Hk[1];
            return {
              value: Hk[0] ? Hk[1] : void 0,
              done: !0
            }
          }([Hk, Jk])
        }
      }
    }
    var Uk = Object.create ? function(kk, mk, Gk, Qk) {
      void 0 === Qk && (Qk = Gk);
      var hk = Object.getOwnPropertyDescriptor(mk, Gk);
      hk && !("get" in hk ? !mk.__esModule : hk.writable || hk.configurable) || (hk = {
        enumerable: !0,
        get: function() {
          return mk[Gk]
        }
      }), Object.defineProperty(kk, Qk, hk)
    } : function(kk, mk, Gk, Qk) {
      void 0 === Qk && (Qk = Gk), kk[Qk] = mk[Gk]
    };

    function gk(kk, mk) {
      for (var Gk in kk) "default" === Gk || Object.prototype.hasOwnProperty.call(mk, Gk) || Uk(mk, kk, Gk)
    }

    function lk(kk) {
      var mk = "function" === typeof Symbol && Symbol.iterator,
        Gk = mk && kk[mk],
        Qk = 0;
      if (Gk) return Gk.call(kk);
      if (kk && "number" === typeof kk.length) return {
        next: function() {
          return kk && Qk >= kk.length && (kk = void 0), {
            value: kk && kk[Qk++],
            done: !kk
          }
        }
      };
      throw new TypeError(mk ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function pk(kk, mk) {
      var Gk = "function" === typeof Symbol && kk[Symbol.iterator];
      if (!Gk) return kk;
      var Qk, hk, ck = Gk.call(kk),
        xk = [];
      try {
        for (;
          (void 0 === mk || mk-- > 0) && !(Qk = ck.next()).done;) xk.push(Qk.value)
      } catch (Hk) {
        hk = {
          error: Hk
        }
      } finally {
        try {
          Qk && !Qk.done && (Gk = ck.return) && Gk.call(ck)
        } finally {
          if (hk) throw hk.error
        }
      }
      return xk
    }

    function qk() {
      for (var kk = [], mk = 0; mk < arguments.length; mk++) kk = kk.concat(pk(arguments[mk]));
      return kk
    }

    function Ck() {
      for (var kk = 0, mk = 0, Gk = arguments.length; mk < Gk; mk++) kk += arguments[mk].length;
      var Qk = Array(kk),
        hk = 0;
      for (mk = 0; mk < Gk; mk++)
        for (var ck = arguments[mk], xk = 0, Hk = ck.length; xk < Hk; xk++, hk++) Qk[hk] = ck[xk];
      return Qk
    }

    function Rk(kk, mk, Gk) {
      if (Gk || 2 === arguments.length)
        for (var Qk, hk = 0, ck = mk.length; hk < ck; hk++) !Qk && hk in mk || (Qk || (Qk = Array.prototype.slice.call(mk, 0, hk)), Qk[hk] = mk[hk]);
      return kk.concat(Qk || Array.prototype.slice.call(mk))
    }

    function Pk(kk) {
      return this instanceof Pk ? (this.v = kk, this) : new Pk(kk)
    }

    function Lk(kk, mk, Gk) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var Qk, hk = Gk.apply(kk, mk || []),
        ck = [];
      return Qk = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), xk("next"), xk("throw"), xk("return", (function(kk) {
        return function(mk) {
          return Promise.resolve(mk).then(kk, dk)
        }
      })), Qk[Symbol.asyncIterator] = function() {
        return this
      }, Qk;

      function xk(kk, mk) {
        hk[kk] && (Qk[kk] = function(mk) {
          return new Promise((function(Gk, Qk) {
            ck.push([kk, mk, Gk, Qk]) > 1 || Hk(kk, mk)
          }))
        }, mk && (Qk[kk] = mk(Qk[kk])))
      }

      function Hk(kk, mk) {
        try {
          (Gk = hk[kk](mk)).value instanceof Pk ? Promise.resolve(Gk.value.v).then(Jk, dk) : Zk(ck[0][2], Gk)
        } catch (Qk) {
          Zk(ck[0][3], Qk)
        }
        var Gk
      }

      function Jk(kk) {
        Hk("next", kk)
      }

      function dk(kk) {
        Hk("throw", kk)
      }

      function Zk(kk, mk) {
        kk(mk), ck.shift(), ck.length && Hk(ck[0][0], ck[0][1])
      }
    }

    function ik(kk) {
      var mk, Gk;
      return mk = {}, Qk("next"), Qk("throw", (function(kk) {
        throw kk
      })), Qk("return"), mk[Symbol.iterator] = function() {
        return this
      }, mk;

      function Qk(Qk, hk) {
        mk[Qk] = kk[Qk] ? function(mk) {
          return (Gk = !Gk) ? {
            value: Pk(kk[Qk](mk)),
            done: !1
          } : hk ? hk(mk) : mk
        } : hk
      }
    }

    function Ik(kk) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var mk, Gk = kk[Symbol.asyncIterator];
      return Gk ? Gk.call(kk) : (kk = lk(kk), mk = {}, Qk("next"), Qk("throw"), Qk("return"), mk[Symbol.asyncIterator] = function() {
        return this
      }, mk);

      function Qk(Gk) {
        mk[Gk] = kk[Gk] && function(mk) {
          return new Promise((function(Qk, hk) {
            (function(kk, mk, Gk, Qk) {
              Promise.resolve(Qk).then((function(mk) {
                kk({
                  value: mk,
                  done: Gk
                })
              }), mk)
            })(Qk, hk, (mk = kk[Gk](mk)).done, mk.value)
          }))
        }
      }
    }

    function Tk(kk, mk) {
      return Object.defineProperty ? Object.defineProperty(kk, "raw", {
        value: mk
      }) : kk.raw = mk, kk
    }
    var vk = Object.create ? function(kk, mk) {
        Object.defineProperty(kk, "default", {
          enumerable: !0,
          value: mk
        })
      } : function(kk, mk) {
        kk.default = mk
      },
      Sk = function(kk) {
        return Sk = Object.getOwnPropertyNames || function(kk) {
          var mk = [];
          for (var Gk in kk) Object.prototype.hasOwnProperty.call(kk, Gk) && (mk[mk.length] = Gk);
          return mk
        }, Sk(kk)
      };

    function uk(kk) {
      if (kk && kk.__esModule) return kk;
      var mk = {};
      if (null != kk)
        for (var Gk = Sk(kk), Qk = 0; Qk < Gk.length; Qk++) "default" !== Gk[Qk] && Uk(mk, kk, Gk[Qk]);
      return vk(mk, kk), mk
    }

    function Dk(kk) {
      return kk && kk.__esModule ? kk : {
        default: kk
      }
    }

    function ak(kk, mk, Gk, Qk) {
      if ("a" === Gk && !Qk) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof mk ? kk !== mk || !Qk : !mk.has(kk)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === Gk ? Qk : "a" === Gk ? Qk.call(kk) : Qk ? Qk.value : mk.get(kk)
    }

    function wk(kk, mk, Gk, Qk, hk) {
      if ("m" === Qk) throw new TypeError("Private method is not writable");
      if ("a" === Qk && !hk) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof mk ? kk !== mk || !hk : !mk.has(kk)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === Qk ? hk.call(kk, Gk) : hk ? hk.value = Gk : mk.set(kk, Gk), Gk
    }

    function Ek(kk, mk) {
      if (null === mk || "object" !== typeof mk && "function" !== typeof mk) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof kk ? mk === kk : kk.has(mk)
    }

    function Yk(kk, mk, Gk) {
      if (null !== mk && void 0 !== mk) {
        if ("object" !== typeof mk && "function" !== typeof mk) throw new TypeError("Object expected.");
        var Qk, hk;
        if (Gk) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          Qk = mk[Symbol.asyncDispose]
        }
        if (void 0 === Qk) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          Qk = mk[Symbol.dispose], Gk && (hk = Qk)
        }
        if ("function" !== typeof Qk) throw new TypeError("Object not disposable.");
        hk && (Qk = function() {
          try {
            hk.call(this)
          } catch (kk) {
            return Promise.reject(kk)
          }
        }), kk.stack.push({
          value: mk,
          dispose: Qk,
          async: Gk
        })
      } else Gk && kk.stack.push({
        async: !0
      });
      return mk
    }
    var Ok = "function" === typeof SuppressedError ? SuppressedError : function(kk, mk, Gk) {
      var Qk = new Error(Gk);
      return Qk.name = "SuppressedError", Qk.error = kk, Qk.suppressed = mk, Qk
    };

    function Kk(kk) {
      function mk(mk) {
        kk.error = kk.hasError ? new Ok(mk, kk.error, "An error was suppressed during disposal.") : mk, kk.hasError = !0
      }
      var Gk, Qk = 0;
      return function hk() {
        for (; Gk = kk.stack.pop();) try {
          if (!Gk.async && 1 === Qk) return Qk = 0, kk.stack.push(Gk), Promise.resolve().then(hk);
          if (Gk.dispose) {
            var ck = Gk.dispose.call(Gk.value);
            if (Gk.async) return Qk |= 2, Promise.resolve(ck).then(hk, (function(kk) {
              return mk(kk), hk()
            }))
          } else Qk |= 1
        } catch (xk) {
          mk(xk)
        }
        if (1 === Qk) return kk.hasError ? Promise.reject(kk.error) : Promise.resolve();
        if (kk.hasError) throw kk.error
      }()
    }

    function bk(kk, mk) {
      return "string" === typeof kk && /^\.\.?\//.test(kk) ? kk.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(kk, Gk, Qk, hk, ck) {
        return Gk ? mk ? ".jsx" : ".js" : !Qk || hk && ck ? Qk + hk + "." + ck.toLowerCase() + "js" : kk
      })) : kk
    }
    const tk = {
      __extends: hk,
      __assign: ck,
      __rest: xk,
      __decorate: Hk,
      __param: Jk,
      __esDecorate: dk,
      __runInitializers: Zk,
      __propKey: jk,
      __setFunctionName: Mk,
      __metadata: nk,
      __awaiter: ek,
      __generator: Xk,
      __createBinding: Uk,
      __exportStar: gk,
      __values: lk,
      __read: pk,
      __spread: qk,
      __spreadArrays: Ck,
      __spreadArray: Rk,
      __await: Pk,
      __asyncGenerator: Lk,
      __asyncDelegator: ik,
      __asyncValues: Ik,
      __makeTemplateObject: Tk,
      __importStar: uk,
      __importDefault: Dk,
      __classPrivateFieldGet: ak,
      __classPrivateFieldSet: wk,
      __classPrivateFieldIn: Ek,
      __addDisposableResource: Yk,
      __disposeResources: Kk,
      __rewriteRelativeImportExtension: bk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);