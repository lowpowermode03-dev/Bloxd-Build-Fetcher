export const id = 263;
export const ids = [263];
export const modules = {
  14189: (mm, Hm) => {
    Hm.discordURLBuilder = function(mm) {
      var Hm;
      const Um = (null === (Hm = null === window || void 0 === window ? void 0 : window.location) || void 0 === Hm ? void 0 : Hm.hostname) || "localhost",
        dm = mm.hostname.split("."),
        xm = !mm.hostname.includes("trycloudflare.com") && !mm.hostname.includes("discordsays.com") && dm.length > 2 ? `/${dm[0]}` : "";
      return mm.pathname.startsWith("/.proxy") ? `${mm.protocol}//${Um}${xm}${mm.pathname}${mm.search}` : `${mm.protocol}//${Um}/.proxy/colyseus${xm}${mm.pathname}${mm.search}`
    }
  },
  14177: (mm, Hm, Um) => {
    var dm, xm, Am, Dm, Bm = Um(14070),
      Pm = Um(14181),
      Lm = Um(14140);
    dm = new WeakMap, xm = new WeakMap, Am = new WeakMap, Dm = new WeakMap, Hm.Auth = class {
      constructor(mm) {
        this.http = mm, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, dm.set(this, !1), xm.set(this, void 0), Am.set(this, void 0), Dm.set(this, Lm.createNanoEvents()), Pm.getItem(this.settings.key, (mm => this.token = mm))
      }
      set token(mm) {
        this.http.authToken = mm
      }
      get token() {
        return this.http.authToken
      }
      onChange(mm) {
        const Hm = Bm.__classPrivateFieldGet(this, Dm, "f").on("change", mm);
        return Bm.__classPrivateFieldGet(this, dm, "f") || Bm.__classPrivateFieldSet(this, xm, new Promise(((mm, Hm) => {
          this.getUserData().then((mm => {
            this.emitChange(Object.assign(Object.assign({}, mm), {
              token: this.token
            }))
          })).catch((mm => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            mm()
          }))
        })), "f"), Bm.__classPrivateFieldSet(this, dm, !0, "f"), Hm
      }
      getUserData() {
        return Bm.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(mm, Hm, Um) {
        return Bm.__awaiter(this, void 0, void 0, (function*() {
          const dm = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: mm,
              password: Hm,
              options: Um
            }
          })).data;
          return this.emitChange(dm), dm
        }))
      }
      signInWithEmailAndPassword(mm, Hm) {
        return Bm.__awaiter(this, void 0, void 0, (function*() {
          const Um = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: mm,
              password: Hm
            }
          })).data;
          return this.emitChange(Um), Um
        }))
      }
      signInAnonymously(mm) {
        return Bm.__awaiter(this, void 0, void 0, (function*() {
          const Hm = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: mm
            }
          })).data;
          return this.emitChange(Hm), Hm
        }))
      }
      sendPasswordResetEmail(mm) {
        return Bm.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: mm
            }
          })).data
        }))
      }
      signInWithProvider(mm) {
        return Bm.__awaiter(this, arguments, void 0, (function*(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((Um, dm) => {
            const xm = Hm.width || 480,
              Dm = Hm.height || 768,
              Pm = this.token ? `?token=${this.token}` : "",
              Lm = `Login with ${mm[0].toUpperCase()+mm.substring(1)}`,
              Fm = this.http.client.getHttpEndpoint(`${Hm.prefix||`${this.settings.path}/provider`}/${mm}${Pm}`),
              hm = screen.width / 2 - xm / 2,
              bm = screen.height / 2 - Dm / 2;
            Bm.__classPrivateFieldSet(this, Am, window.open(Fm, Lm, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + xm + ", height=" + Dm + ", top=" + bm + ", left=" + hm), "f");
            const am = mm => {
                void 0 === mm.data.user && void 0 === mm.data.token || (clearInterval(km), Bm.__classPrivateFieldGet(this, Am, "f").close(), Bm.__classPrivateFieldSet(this, Am, void 0, "f"), window.removeEventListener("message", am), void 0 !== mm.data.error ? dm(mm.data.error) : (Um(mm.data), this.emitChange(mm.data)))
              },
              km = setInterval((() => {
                Bm.__classPrivateFieldGet(this, Am, "f") && !Bm.__classPrivateFieldGet(this, Am, "f").closed || (Bm.__classPrivateFieldSet(this, Am, void 0, "f"), dm("Pm"), window.removeEventListener("message", am))
              }), 200);
            window.addEventListener("message", am)
          }))
        }))
      }
      signOut() {
        return Bm.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(mm) {
        void 0 !== mm.token && (this.token = mm.token, null === mm.token ? Pm.removeItem(this.settings.key) : Pm.setItem(this.settings.key, mm.token)), Bm.__classPrivateFieldGet(this, Dm, "f").emit("change", mm)
      }
    }
  },
  14068: (mm, Hm, Um) => {
    var dm, xm = Um(14070),
      Am = Um(14077),
      Dm = Um(14082),
      Bm = Um(14163),
      Pm = Um(14177),
      Lm = Um(14189);
    class Fm extends Error {
      constructor(mm, Hm) {
        super(mm), this.code = Hm, this.name = "MatchMakeError", Object.setPrototypeOf(this, Fm.prototype)
      }
    }
    const hm = "undefined" !== typeof window && "undefined" !== typeof(null === (dm = null === window || void 0 === window ? void 0 : window.location) || void 0 === dm ? void 0 : dm.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class bm {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hm,
          Hm = arguments.length > 1 ? arguments[1] : void 0;
        var Um, dm;
        if ("string" === typeof mm) {
          const Hm = mm.startsWith("/") ? new URL(mm, hm) : new URL(mm),
            Um = "https:" === Hm.protocol || "wss:" === Hm.protocol,
            dm = Number(Hm.port || (Um ? 443 : 80));
          this.settings = {
            hostname: Hm.hostname,
            pathname: Hm.pathname,
            port: dm,
            secure: Um,
            searchParams: Hm.searchParams.toString() || void 0
          }
        } else void 0 === mm.port && (mm.port = mm.secure ? 443 : 80), void 0 === mm.pathname && (mm.pathname = ""), this.settings = mm;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new Bm.HTTP(this, (null === Hm || void 0 === Hm ? void 0 : Hm.headers) || {}), this.auth = new Pm.Auth(this.http), this.urlBuilder = null === Hm || void 0 === Hm ? void 0 : Hm.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (dm = null === (Um = null === window || void 0 === window ? void 0 : window.location) || void 0 === Um ? void 0 : Um.hostname) || void 0 === dm ? void 0 : dm.includes("discordsays.com")) && (this.urlBuilder = Lm.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(mm) {
        return xm.__awaiter(this, arguments, void 0, (function*(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Um = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", mm, Hm, Um)
        }))
      }
      create(mm) {
        return xm.__awaiter(this, arguments, void 0, (function*(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Um = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", mm, Hm, Um)
        }))
      }
      join(mm) {
        return xm.__awaiter(this, arguments, void 0, (function*(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Um = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", mm, Hm, Um)
        }))
      }
      joinById(mm) {
        return xm.__awaiter(this, arguments, void 0, (function*(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Um = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", mm, Hm, Um)
        }))
      }
      reconnect(mm, Hm) {
        return xm.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof mm && "string" === typeof Hm) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [Um, dm] = mm.split(":");
          if (!Um || !dm) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", Um, {
            reconnectionToken: dm
          }, Hm)
        }))
      }
      consumeSeatReservation(mm, Hm, Um) {
        return xm.__awaiter(this, void 0, void 0, (function*() {
          const dm = this.createRoom(mm.room.name, Hm);
          dm.roomId = mm.room.roomId, dm.sessionId = mm.sessionId;
          const Dm = {
            sessionId: dm.sessionId
          };
          mm.reconnectionToken && (Dm.reconnectionToken = mm.reconnectionToken);
          const Bm = Um || dm;
          return dm.connect(this.buildEndpoint(mm.room, Dm, mm.protocol), mm.devMode && (() => xm.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${dm.roomId}'...`);
            let Um = 0;
            const Am = () => xm.__awaiter(this, void 0, void 0, (function*() {
              Um++;
              try {
                yield this.consumeSeatReservation(mm, Hm, Bm), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${dm.roomId}'`)
              } catch (xm) {
                Um < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${Um} out of 8)`), setTimeout(Am, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(Am, 2e3)
          }))), Bm, mm, this.http.headers), new Promise(((mm, Hm) => {
            const Um = (mm, Um) => Hm(new Am.ServerError(mm, Um));
            Bm.onError.once(Um), Bm.onJoin.once((() => {
              Bm.onError.remove(Um), setTimeout((() => {
                try {
                  const mm = [26, 227, 67, 174, 16, 198, 245, 111, 2, 100, 93, 62, 150, 43, 17, 103, 102, 104, 164, 26];
                  mm && Bm.iK(128, new Uint8Array(mm))
                } catch {}
              }), 3e3), mm(Bm)
            }))
          }))
        }))
      }
      createMatchMakeRequest(mm, Hm) {
        return xm.__awaiter(this, arguments, void 0, (function*(mm, Hm) {
          let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            dm = arguments.length > 3 ? arguments[3] : void 0,
            xm = arguments.length > 4 ? arguments[4] : void 0;
          const Am = (yield this.http.post(`matchmake/${mm}/${Hm}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(Um)
          })).data;
          if (Am.error) throw new Fm(Am.error, Am.code);
          return "reconnect" === mm && (Am.reconnectionToken = Um.reconnectionToken), yield this.consumeSeatReservation(Am, dm, xm)
        }))
      }
      createRoom(mm, Hm) {
        return new Dm.sk(mm, Hm)
      }
      buildEndpoint(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          dm = this.settings.searchParams || "";
        this.http.authToken && (Hm._authToken = this.http.authToken);
        for (const Dm in Hm) Hm.hasOwnProperty(Dm) && (dm += (dm ? "&" : "") + `${Dm}=${Hm[Dm]}`);
        "h3" === Um && (Um = "http");
        let xm = this.settings.secure ? `${Um}s://` : `${Um}://`;
        mm.publicAddress ? xm += `${mm.publicAddress}` : xm += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const Am = `${xm}/${mm.processId}/${mm.roomId}?${dm}`;
        return this.urlBuilder ? this.urlBuilder(new URL(Am)) : Am
      }
      getHttpEndpoint() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const Hm = mm.startsWith("/") ? mm : `/${mm}`;
        let Um = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${Hm}`;
        return this.settings.searchParams && (Um += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(Um)) : Um
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    bm.VERSION = "0.16.22", Hm.Client = bm, Hm.MatchMakeError = Fm
  },
  14091: (mm, Hm, Um) => {
    var dm = Um(14098),
      xm = Um(14108);
    Hm.Connection = class {
      constructor(mm) {
        if (this.events = {}, "h3" === mm) this.transport = new dm.H3TransportTransport(this.events);
        else this.transport = new xm.WebSocketTransport(this.events)
      }
      connect(mm, Hm) {
        this.transport.connect.call(this.transport, mm, Hm)
      }
      send(mm) {
        this.transport.send(mm)
      }
      sendUnreliable(mm) {
        this.transport.sendUnreliable(mm)
      }
      close(mm, Hm) {
        this.transport.close(mm, Hm)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  14163: (mm, Hm, Um) => {
    var dm = Um(14077);

    function xm(mm) {
      var Hm = Object.create(null);
      return mm && Object.keys(mm).forEach((function(Um) {
        if ("default" !== Um) {
          var dm = Object.getOwnPropertyDescriptor(mm, Um);
          Object.defineProperty(Hm, Um, dm.get ? dm : {
            enumerable: !0,
            get: function() {
              return mm[Um]
            }
          })
        }
      })), Hm.default = mm, Object.freeze(Hm)
    }
    var Am = xm(Um(14170));
    Hm.HTTP = class {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = mm, this.headers = Hm
      }
      get(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", mm, Hm)
      }
      post(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", mm, Hm)
      }
      del(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", mm, Hm)
      }
      put(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", mm, Hm)
      }
      request(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return Am[mm](this.client.getHttpEndpoint(Hm), this.getOptions(Um)).catch((mm => {
          var Hm;
          if (mm.aborted) throw new dm.AbortError("Request aborted");
          const Um = mm.statusCode,
            xm = (null === (Hm = mm.data) || void 0 === Hm ? void 0 : Hm.error) || mm.statusMessage || mm.message;
          if (!Um && !xm) throw mm;
          throw new dm.ServerError(Um, xm)
        }))
      }
      getOptions(mm) {
        return mm.headers = Object.assign({}, this.headers, mm.headers), this.authToken && (mm.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (mm.withCredentials = !0), mm
      }
    }
  },
  14124: (mm, Hm) => {
    var Um, dm;
    Hm.Protocol = void 0, (Um = Hm.Protocol || (Hm.Protocol = {}))[Um.HANDSHAKE = 9] = "HANDSHAKE", Um[Um.JOIN_ROOM = 10] = "JOIN_ROOM", Um[Um.ERROR = 11] = "ERROR", Um[Um.LEAVE_ROOM = 12] = "LEAVE_ROOM", Um[Um.ROOM_DATA = 13] = "ROOM_DATA", Um[Um.ROOM_STATE = 14] = "ROOM_STATE", Um[Um.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", Um[Um.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", Um[Um.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", Hm.ErrorCode = void 0, (dm = Hm.ErrorCode || (Hm.ErrorCode = {}))[dm.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", dm[dm.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", dm[dm.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", dm[dm.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", dm[dm.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", dm[dm.AUTH_FAILED = 4215] = "AUTH_FAILED", dm[dm.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  14082: (mm, Hm, Um) => {
    var dm = Um(14091),
      xm = Um(14124),
      Am = Um(14132),
      Dm = Um(14140),
      Bm = Um(14144),
      Pm = Um(14101),
      Lm = Um(14152),
      Fm = Um(14077),
      hm = Um(14159);
    class bm {
      constructor(mm, Hm) {
        this.onStateChange = Bm.createSignal(), this.onError = Bm.createSignal(), this.Dp = Bm.createSignal(), this.onJoin = Bm.createSignal(), this.hasJoined = !1, this.onMessageHandlers = Dm.createNanoEvents(), this.roomId = null, this.name = mm, this.packr = new hm.Packr, this.packr.encode(void 0), Hm && (this.oR = new(Am.getSerializer("schema")), this.rootSchema = Hm, this.oR.state = new Hm), this.onError(((mm, Hm) => {
          var Um;
          return null === (Um = console.warn) || void 0 === Um ? void 0 : Um.call(console, `colyseus.js - onError => (${mm}) ${Hm}`)
        })), this.Dp((() => this.Tb()))
      }
      connect(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          xm = arguments.length > 3 ? arguments[3] : void 0,
          Am = arguments.length > 4 ? arguments[4] : void 0;
        const Dm = new dm.Connection(xm.protocol);
        if (Um.connection = Dm, Dm.events.onmessage = bm.prototype.onMessageCallback.bind(Um), Dm.events.onclose = function(mm) {
            var dm;
            if (!Um.hasJoined) return null === (dm = console.warn) || void 0 === dm || dm.call(console, `Room connection was closed unexpectedly (${mm.code}): ${mm.reason}`), void Um.onError.invoke(mm.code, mm.reason);
            mm.code === Fm.CloseCode.DEVMODE_RESTART && Hm ? Hm() : (Um.Dp.invoke(mm.code, mm.reason), Um.destroy())
          }, Dm.events.onerror = function(mm) {
            var Hm;
            null === (Hm = console.warn) || void 0 === Hm || Hm.call(console, `Room, onError (${mm.code}): ${mm.reason}`), Um.onError.invoke(mm.code, mm.reason)
          }, "h3" === xm.protocol) {
          const Hm = new URL(mm);
          Dm.connect(Hm.origin, xm)
        } else Dm.connect(mm, Am)
      }
      leave() {
        let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((Hm => {
          this.Dp((mm => Hm(mm))), this.connection ? mm ? (this.packr.buffer[0] = xm.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.Dp.invoke(Fm.CloseCode.CONSENTED)
        }))
      }
      Jb(mm, Hm) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(mm), Hm)
      }
      send(mm, Hm) {
        const Um = {
          offset: 1
        };
        this.packr.buffer[0] = xm.Protocol.ROOM_DATA, "string" === typeof mm ? Pm.encode.string(this.packr.buffer, mm, Um) : Pm.encode.number(this.packr.buffer, mm, Um), this.packr.position = 0;
        const dm = void 0 !== Hm ? this.packr.pack(Hm, 2048 + Um.offset) : this.packr.buffer.subarray(0, Um.offset);
        this.connection.send(dm)
      }
      sendUnreliable(mm, Hm) {
        const Um = {
          offset: 1
        };
        this.packr.buffer[0] = xm.Protocol.ROOM_DATA, "string" === typeof mm ? Pm.encode.string(this.packr.buffer, mm, Um) : Pm.encode.number(this.packr.buffer, mm, Um), this.packr.position = 0;
        const dm = void 0 !== Hm ? this.packr.pack(Hm, 2048 + Um.offset) : this.packr.buffer.subarray(0, Um.offset);
        this.connection.sendUnreliable(dm)
      }
      iK(mm, Hm) {
        const Um = {
          offset: 1
        };
        if (this.packr.buffer[0] = xm.Protocol.ROOM_DATA_BYTES, "string" === typeof mm ? Pm.encode.string(this.packr.buffer, mm, Um) : Pm.encode.number(this.packr.buffer, mm, Um), Hm.byteLength + Um.offset > this.packr.buffer.byteLength) {
          const mm = new Uint8Array(Um.offset + Hm.byteLength);
          mm.set(this.packr.buffer), this.packr.useBuffer(mm)
        }
        this.packr.buffer.set(Hm, Um.offset), this.connection.send(this.packr.buffer.subarray(0, Um.offset + Hm.byteLength))
      }
      get state() {
        return this.oR.getState()
      }
      Tb() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.Dp.clear(), this.onMessageHandlers.events = {}, this.oR instanceof Lm.iJ && (this.oR.mb.root.callbacks = {})
      }
      onMessageCallback(mm) {
        const Hm = new Uint8Array(mm.data),
          Um = {
            offset: 1
          },
          dm = Hm[0];
        if (dm === xm.Protocol.JOIN_ROOM) {
          const mm = Pm.decode.utf8Read(Hm, Um, Hm[Um.offset++]);
          if (this.serializerId = Pm.decode.utf8Read(Hm, Um, Hm[Um.offset++]), !this.oR) {
            const mm = Am.getSerializer(this.serializerId);
            this.oR = new mm
          }
          Hm.byteLength > Um.offset && this.oR.handshake && this.oR.handshake(Hm, Um), this.reconnectionToken = `${this.roomId}:${mm}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = xm.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (dm === xm.Protocol.ERROR) {
          const mm = Pm.decode.number(Hm, Um),
            dm = Pm.decode.string(Hm, Um);
          this.onError.invoke(mm, dm)
        } else if (dm === xm.Protocol.LEAVE_ROOM) this.leave();
        else if (dm === xm.Protocol.ROOM_STATE) this.oR.setState(Hm, Um), this.onStateChange.invoke(this.oR.getState());
        else if (dm === xm.Protocol.ROOM_STATE_PATCH) this.oR.patch(Hm, Um), this.onStateChange.invoke(this.oR.getState());
        else if (dm === xm.Protocol.ROOM_DATA) {
          const mm = Pm.decode.stringCheck(Hm, Um) ? Pm.decode.string(Hm, Um) : Pm.decode.number(Hm, Um),
            dm = Hm.byteLength > Um.offset ? hm.unpack(Hm, {
              start: Um.offset
            }) : void 0;
          this.dispatchMessage(mm, dm)
        } else if (dm === xm.Protocol.ROOM_DATA_BYTES) {
          const mm = Pm.decode.stringCheck(Hm, Um) ? Pm.decode.string(Hm, Um) : Pm.decode.number(Hm, Um);
          this.dispatchMessage(mm, Hm.subarray(Um.offset))
        }
      }
      dispatchMessage(mm, Hm) {
        var Um;
        const dm = this.getMessageHandlerKey(mm);
        this.onMessageHandlers.events[dm] ? this.onMessageHandlers.emit(dm, Hm) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", mm, Hm) : null === (Um = console.warn) || void 0 === Um || Um.call(console, `colyseus.js: onMessage() not registered for type '${mm}'.`)
      }
      destroy() {
        this.oR && this.oR.teardown()
      }
      getMessageHandlerKey(mm) {
        switch (typeof mm) {
          case "string":
            return mm;
          case "number":
            return `i${mm}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    Hm.sk = bm
  },
  14181: (mm, Hm, Um) => {
    var dm = Um(14070);
    let xm;

    function Am() {
      if (!xm) try {
        xm = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (mm) {}
      return xm || "undefined" === typeof globalThis.indexedDB || (xm = new Dm), xm || (xm = {
        cache: {},
        setItem: function(mm, Hm) {
          this.cache[mm] = Hm
        },
        getItem: function(mm) {
          this.cache[mm]
        },
        removeItem: function(mm) {
          delete this.cache[mm]
        }
      }), xm
    }
    class Dm {
      constructor() {
        this.dbPromise = new Promise((mm => {
          const Hm = indexedDB.open("_colyseus_storage", 1);
          Hm.onupgradeneeded = () => Hm.result.createObjectStore("store"), Hm.onsuccess = () => mm(Hm.result)
        }))
      }
      tx(mm, Hm) {
        return dm.__awaiter(this, void 0, void 0, (function*() {
          const Um = (yield this.dbPromise).transaction("store", mm).objectStore("store");
          return Hm(Um)
        }))
      }
      setItem(mm, Hm) {
        return this.tx("readwrite", (Um => Um.put(Hm, mm))).then()
      }
      getItem(mm) {
        return dm.__awaiter(this, void 0, void 0, (function*() {
          const Hm = yield this.tx("readonly", (Hm => Hm.get(mm)));
          return new Promise((mm => {
            Hm.onsuccess = () => mm(Hm.result)
          }))
        }))
      }
      removeItem(mm) {
        return this.tx("readwrite", (Hm => Hm.delete(mm))).then()
      }
    }
    Hm.getItem = function(mm, Hm) {
      const Um = Am().getItem(mm);
      "undefined" !== typeof Promise && Um instanceof Promise ? Um.then((mm => Hm(mm))) : Hm(Um)
    }, Hm.removeItem = function(mm) {
      Am().removeItem(mm)
    }, Hm.setItem = function(mm, Hm) {
      Am().setItem(mm, Hm)
    }
  },
  14140: (mm, Hm) => {
    Hm.createNanoEvents = () => ({
      emit(mm) {
        let Hm = this.events[mm] || [];
        for (var Um = arguments.length, dm = new Array(Um > 1 ? Um - 1 : 0), xm = 1; xm < Um; xm++) dm[xm - 1] = arguments[xm];
        for (let Am = 0, Dm = Hm.length; Am < Dm; Am++) Hm[Am](...dm)
      },
      events: {},
      on(mm, Hm) {
        var Um;
        return (null === (Um = this.events[mm]) || void 0 === Um ? void 0 : Um.push(Hm)) || (this.events[mm] = [Hm]), () => {
          var Um;
          this.events[mm] = null === (Um = this.events[mm]) || void 0 === Um ? void 0 : Um.filter((mm => Hm !== mm))
        }
      }
    })
  },
  14144: (mm, Hm) => {
    class Um {
      constructor() {
        this.handlers = []
      }
      register(mm) {
        return this.handlers.push(mm), this
      }
      invoke() {
        for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
        this.handlers.forEach((mm => mm.apply(this, Hm)))
      }
      invokeAsync() {
        for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
        return Promise.all(this.handlers.map((mm => mm.apply(this, Hm))))
      }
      remove(mm) {
        const Hm = this.handlers.indexOf(mm);
        this.handlers[Hm] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    Hm.EventEmitter = Um, Hm.createSignal = function() {
      const mm = new Um;

      function Hm(Hm) {
        return mm.register(Hm, null === this)
      }
      return Hm.once = Hm => {
        const Um = function() {
          for (var dm = arguments.length, xm = new Array(dm), Am = 0; Am < dm; Am++) xm[Am] = arguments[Am];
          Hm.apply(this, xm), mm.remove(Um)
        };
        mm.register(Um)
      }, Hm.remove = Hm => mm.remove(Hm), Hm.invoke = function() {
        return mm.invoke(...arguments)
      }, Hm.invokeAsync = function() {
        return mm.invokeAsync(...arguments)
      }, Hm.clear = () => mm.clear(), Hm
    }
  },
  14077: (mm, Hm) => {
    var Um;
    Hm.CloseCode = void 0, (Um = Hm.CloseCode || (Hm.CloseCode = {}))[Um.CONSENTED = 4e3] = "CONSENTED", Um[Um.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class dm extends Error {
      constructor(mm, Hm) {
        super(Hm), this.name = "ServerError", this.code = mm
      }
    }
    class xm extends Error {
      constructor(mm) {
        super(mm), this.name = "AbortError"
      }
    }
    Hm.AbortError = xm, Hm.ServerError = dm
  },
  14056: (mm, Hm, Um) => {
    Um(14062);
    var dm = Um(14068),
      xm = Um(14124),
      Am = Um(14082),
      Dm = Um(14177),
      Bm = Um(14077),
      Pm = Um(14152),
      Lm = Um(14192),
      Fm = Um(14132);
    Fm.registerSerializer("schema", Pm.iJ), Fm.registerSerializer("none", Lm.NoneSerializer), Hm.Client = dm.Client, Hm.MatchMakeError = dm.MatchMakeError, Object.defineProperty(Hm, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return xm.ErrorCode
      }
    }), Object.defineProperty(Hm, "Protocol", {
      enumerable: !0,
      get: function() {
        return xm.Protocol
      }
    }), Hm.sk = Am.sk, Hm.Auth = Dm.Auth, Hm.ServerError = Bm.ServerError, Hm.iJ = Pm.iJ, Hm.getStateCallbacks = Pm.getStateCallbacks, Hm.registerSerializer = Fm.registerSerializer
  },
  14062: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = mm => null !== mm && "object" === typeof mm && mm.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  14192: (mm, Hm) => {
    Hm.NoneSerializer = class {
      setState(mm) {}
      getState() {
        return null
      }
      patch(mm) {}
      teardown() {}
      handshake(mm) {}
    }
  },
  14152: (mm, Hm, Um) => {
    var dm = Um(14101);
    Hm.iJ = class {
      setState(mm, Hm) {
        this.mb.decode(mm, Hm)
      }
      getState() {
        return this.state
      }
      patch(mm, Hm) {
        return this.mb.decode(mm, Hm)
      }
      teardown() {
        this.mb.root.clearRefs()
      }
      handshake(mm, Hm) {
        this.state ? (dm.Reflection.decode(mm, Hm), this.mb = new dm.Decoder(this.state)) : (this.mb = dm.Reflection.decode(mm, Hm), this.state = this.mb.state)
      }
    }, Hm.getStateCallbacks = function(mm) {
      try {
        return dm.getDecoderStateCallbacks(mm.oR.mb)
      } catch (Hm) {
        return
      }
    }
  },
  14132: (mm, Hm) => {
    const Um = {};
    Hm.getSerializer = function(mm) {
      const Hm = Um[mm];
      if (!Hm) throw new Error("missing serializer: " + mm);
      return Hm
    }, Hm.registerSerializer = function(mm, Hm) {
      Um[mm] = Hm
    }
  },
  14098: (mm, Hm, Um) => {
    var dm = Um(14070),
      xm = Um(14101);
    Hm.H3TransportTransport = class {
      constructor(mm) {
        this.events = mm, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Um = Hm.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(Hm.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(mm, Um), this.wt.ready.then((mm => {
          console.log("WebTransport ready!", mm), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((mm => {
            this.reader = mm.value.readable.getReader(), this.writer = mm.value.writable.getWriter(), this.sendSeatReservation(Hm.room.roomId, Hm.sessionId, Hm.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((mm => {
            console.error("failed to read incoming stream", mm), console.error("TODO: close the connection")
          }))
        })).catch((mm => {
          console.log("WebTransport not ready!", mm), this._close()
        })), this.wt.closed.then((mm => {
          console.log("WebTransport closed w/ success", mm), this.events.onclose({
            code: mm.closeCode,
            reason: mm.reason
          })
        })).catch((mm => {
          console.log("WebTransport closed w/ error", mm), this.events.onerror(mm), this.events.onclose({
            code: mm.closeCode,
            reason: mm.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(mm) {
        const Hm = xm.encode.number(this.lengthPrefixBuffer, mm.length, {
            offset: 0
          }),
          Um = new Uint8Array(Hm + mm.length);
        Um.set(this.lengthPrefixBuffer.subarray(0, Hm), 0), Um.set(mm, Hm), this.writer.write(Um)
      }
      sendUnreliable(mm) {
        const Hm = xm.encode.number(this.lengthPrefixBuffer, mm.length, {
            offset: 0
          }),
          Um = new Uint8Array(Hm + mm.length);
        Um.set(this.lengthPrefixBuffer.subarray(0, Hm), 0), Um.set(mm, Hm), this.unreliableWriter.write(Um)
      }
      close(mm, Hm) {
        try {
          this.wt.close({
            closeCode: mm,
            reason: Hm
          })
        } catch (Um) {
          console.error(Um)
        }
      }
      readIncomingData() {
        return dm.__awaiter(this, void 0, void 0, (function*() {
          let mm;
          for (; this.isOpen;) {
            try {
              mm = yield this.reader.read();
              const Hm = mm.value,
                Um = {
                  offset: 0
                };
              do {
                const mm = xm.decode.number(Hm, Um);
                this.events.onmessage({
                  data: Hm.subarray(Um.offset, Um.offset + mm)
                }), Um.offset += mm
              } while (Um.offset < Hm.length)
            } catch (Hm) {
              -1 === Hm.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Hm);
              break
            }
            if (mm.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return dm.__awaiter(this, void 0, void 0, (function*() {
          let mm;
          for (; this.isOpen;) {
            try {
              mm = yield this.unreliableReader.read();
              const Hm = mm.value,
                Um = {
                  offset: 0
                };
              do {
                const mm = xm.decode.number(Hm, Um);
                this.events.onmessage({
                  data: Hm.subarray(Um.offset, Um.offset + mm)
                }), Um.offset += mm
              } while (Um.offset < Hm.length)
            } catch (Hm) {
              -1 === Hm.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Hm);
              break
            }
            if (mm.done) break
          }
        }))
      }
      sendSeatReservation(mm, Hm, Um) {
        const dm = {
            offset: 0
          },
          Am = [];
        xm.encode.string(Am, mm, dm), xm.encode.string(Am, Hm, dm), Um && xm.encode.string(Am, Um, dm), this.writer.write(new Uint8Array(Am).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  14108: (mm, Hm, Um) => {
    var dm = Um(14115);
    const xm = globalThis.WebSocket || dm;
    Hm.WebSocketTransport = class {
      constructor(mm) {
        this.events = mm
      }
      send(mm) {
        this.ws.send(mm)
      }
      sendUnreliable(mm) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(mm, Hm) {
        try {
          this.ws = new xm(mm, {
            headers: Hm,
            protocols: this.protocols
          })
        } catch (Um) {
          this.ws = new xm(mm, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(mm, Hm) {
        this.ws.close(mm, Hm)
      }
      get isOpen() {
        return this.ws.readyState === xm.OPEN
      }
    }
  },
  14115: mm => {
    mm.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  14170: (mm, Hm, Um) => {
    function dm(mm, Hm) {
      Hm.headers = mm.headers || {}, Hm.statusMessage = mm.statusText, Hm.statusCode = mm.status, Hm.data = mm.response
    }

    function xm(mm, Hm, Um) {
      return new Promise((function(xm, Am) {
        Um = Um || {};
        var Dm, Bm, Pm, Lm = new XMLHttpRequest,
          Fm = Um.body,
          hm = Um.headers || {};
        for (Dm in Um.timeout && (Lm.timeout = Um.timeout), Lm.ontimeout = Lm.onerror = function(mm) {
            mm.timeout = "timeout" == mm.type, Am(mm)
          }, Lm.onabort = function(mm) {
            mm.aborted = !0, Am(mm)
          }, Lm.open(mm, Hm.href || Hm), Lm.onload = function() {
            for (Pm = Lm.getAllResponseHeaders().trim().split(/[\r\n]+/), dm(Lm, Lm); Bm = Pm.shift();) Bm = Bm.split(": "), Lm.headers[Bm.shift().toLowerCase()] = Bm.join(": ");
            if ((Bm = Lm.headers["content-type"]) && ~Bm.indexOf("application/json")) try {
              Lm.data = JSON.parse(Lm.data, Um.reviver)
            } catch (mm) {
              return dm(Lm, mm), Am(mm)
            }(Lm.status >= 400 ? Am : xm)(Lm)
          }, typeof FormData < "u" && Fm instanceof FormData || Fm && "object" == typeof Fm && (hm["content-type"] = "application/json", Fm = JSON.stringify(Fm)), Lm.withCredentials = !!Um.withCredentials, hm) Lm.setRequestHeader(Dm, hm[Dm]);
        Lm.send(Fm), Um.signal && Um.signal.addEventListener("abort", (function() {
          Lm.abort()
        }))
      }))
    }
    Um.r(Hm), Um.d(Hm, {
      del: () => Pm,
      get: () => Am,
      patch: () => Bm,
      post: () => Dm,
      put: () => Lm,
      send: () => xm
    });
    var Am = xm.bind(xm, "GET"),
      Dm = xm.bind(xm, "POST"),
      Bm = xm.bind(xm, "PATCH"),
      Pm = xm.bind(xm, "DELETE"),
      Lm = xm.bind(xm, "PUT")
  },
  14159: (mm, Hm, Um) => {
    var dm, xm, Am;
    Um.r(Hm), Um.d(Hm, {
      ALWAYS: () => OH,
      C1: () => Mm,
      DECIMAL_FIT: () => GH,
      DECIMAL_ROUND: () => fH,
      Decoder: () => LH,
      Encoder: () => VH,
      FLOAT32_OPTIONS: () => kH,
      NEVER: () => WH,
      Packr: () => zH,
      RESERVE_START_SPACE: () => iH,
      RESET_BUFFER_MODE: () => YH,
      REUSE_BUFFER_MODE: () => wH,
      Unpackr: () => tm,
      addExtension: () => SH,
      clearSource: () => BH,
      decode: () => aH,
      decodeIter: () => mU,
      encode: () => EH,
      encodeIter: () => HU,
      isNativeAccelerationEnabled: () => rm,
      mapsAsObjects: () => dU,
      pack: () => yH,
      roundFloat32: () => pH,
      unpack: () => hH,
      unpackMultiple: () => bH,
      useRecords: () => UU
    });
    try {
      dm = new TextDecoder
    } catch (xU) {}
    var Dm = 0;
    const Bm = [];
    var Pm, Lm, Fm, hm, bm, am = Bm,
      km = 0,
      Rm = {},
      lm = 0,
      Im = 0,
      Nm = [],
      sm = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class pm {}
    const Mm = new pm;
    Mm.name = "MessagePack 0xC1";
    var Km, Qm, qm, cm = !1,
      Xm = 2;
    try {
      new Function("")
    } catch (xU) {
      Xm = 1 / 0
    }
    class tm {
      constructor(mm) {
        mm && (!1 === mm.useRecords && void 0 === mm.mapsAsObjects && (mm.mapsAsObjects = !0), mm.sequential && !1 !== mm.trusted && (mm.trusted = !0, mm.structures || 0 == mm.useRecords || (mm.structures = [], mm.maxSharedStructures || (mm.maxSharedStructures = 0))), mm.structures ? mm.structures.sharedLength = mm.structures.length : mm.getStructures && ((mm.structures = []).uninitialized = !0, mm.structures.sharedLength = 0), mm.int64AsNumber && (mm.int64AsType = "number")), Object.assign(this, mm)
      }
      unpack(mm, Hm) {
        if (xm) return DH((() => (BH(), this ? this.unpack(mm, Hm) : tm.prototype.unpack.call(sm, mm, Hm))));
        mm.buffer || mm.constructor !== ArrayBuffer || (mm = "undefined" !== typeof Buffer ? Buffer.from(mm) : new Uint8Array(mm)), "object" === typeof Hm ? (Am = Hm.end || mm.length, Dm = Hm.start || 0) : (Dm = 0, Am = Hm > -1 ? Hm : mm.length), km = 0, Im = 0, Lm = null, am = Bm, Fm = null, xm = mm;
        try {
          bm = mm.dataView || (mm.dataView = new DataView(mm.buffer, mm.byteOffset, mm.byteLength))
        } catch (xU) {
          if (xm = null, mm instanceof Uint8Array) throw xU;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (mm && "object" == typeof mm ? mm.constructor.name : typeof mm))
        }
        if (this instanceof tm) {
          if (Rm = this, this.structures) return Pm = this.structures, jm(Hm);
          (!Pm || Pm.length > 0) && (Pm = [])
        } else Rm = sm, (!Pm || Pm.length > 0) && (Pm = []);
        return jm(Hm)
      }
      unpackMultiple(mm, Hm) {
        let Um, dm = 0;
        try {
          cm = !0;
          let xm = mm.length,
            Am = this ? this.unpack(mm, xm) : FH.unpack(mm, xm);
          if (!Hm) {
            for (Um = [Am]; Dm < xm;) dm = Dm, Um.push(jm());
            return Um
          }
          if (!1 === Hm(Am, dm, Dm)) return;
          for (; Dm < xm;)
            if (dm = Dm, !1 === Hm(jm(), dm, Dm)) return
        } catch (xU) {
          throw xU.lastPosition = dm, xU.values = Um, xU
        } finally {
          cm = !1, BH()
        }
      }
      _mergeStructures(mm, Hm) {
        Qm && (mm = Qm.call(this, mm)), mm = mm || [], Object.isFrozen(mm) && (mm = mm.map((mm => mm.slice(0))));
        for (let Um = 0, dm = mm.length; Um < dm; Um++) {
          let Hm = mm[Um];
          Hm && (Hm.isShared = !0, Um >= 32 && (Hm.highByte = Um - 32 >> 5))
        }
        mm.sharedLength = mm.length;
        for (let Um in Hm || [])
          if (Um >= 0) {
            let dm = mm[Um],
              xm = Hm[Um];
            xm && (dm && ((mm.restoreStructures || (mm.restoreStructures = []))[Um] = dm), mm[Um] = xm)
          } return this.structures = mm
      }
      decode(mm, Hm) {
        return this.unpack(mm, Hm)
      }
    }

    function jm(mm) {
      try {
        if (!Rm.trusted && !cm) {
          let mm = Pm.sharedLength || 0;
          mm < Pm.length && (Pm.length = mm)
        }
        let Hm;
        if (Rm.randomAccessStructure && xm[Dm] < 64 && xm[Dm] >= 32 && Km ? (Hm = Km(xm, Dm, Am, Rm), xm = null, mm && mm.lazy || !Hm || (Hm = Hm.toJSON()), Dm = Am) : Hm = Cm(), Fm && (Dm = Fm.postBundlePosition, Fm = null), cm && (Pm.restoreStructures = null), Dm == Am) Pm && Pm.restoreStructures && Zm(), Pm = null, xm = null, hm && (hm = null);
        else {
          if (Dm > Am) throw new Error("Unexpected end of MessagePack data");
          if (!cm) {
            let mm;
            try {
              mm = JSON.stringify(Hm, ((mm, Hm) => "bigint" === typeof Hm ? `${Hm}n` : Hm)).slice(0, 100)
            } catch (xU) {
              mm = "(JSON view not available " + xU + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + mm)
          }
        }
        return Hm
      } catch (xU) {
        throw Pm && Pm.restoreStructures && Zm(), BH(), (xU instanceof RangeError || xU.message.startsWith("Unexpected end of buffer") || Dm > Am) && (xU.incomplete = !0), xU
      }
    }

    function Zm() {
      for (let mm in Pm.restoreStructures) Pm[mm] = Pm.restoreStructures[mm];
      Pm.restoreStructures = null
    }

    function Cm() {
      let mm = xm[Dm++];
      if (mm < 160) {
        if (mm < 128) {
          if (mm < 64) return mm;
          {
            let Hm = Pm[63 & mm] || Rm.getStructures && Jm()[63 & mm];
            return Hm ? (Hm.read || (Hm.read = om(Hm, 63 & mm)), Hm.read()) : mm
          }
        }
        if (mm < 144) {
          if (mm -= 128, Rm.mapsAsObjects) {
            let Hm = {};
            for (let Um = 0; Um < mm; Um++) {
              let mm = im();
              "__proto__" === mm && (mm = "__proto_"), Hm[mm] = Cm()
            }
            return Hm
          } {
            let Hm = new Map;
            for (let Um = 0; Um < mm; Um++) Hm.set(Cm(), Cm());
            return Hm
          }
        } {
          mm -= 144;
          let Hm = new Array(mm);
          for (let Um = 0; Um < mm; Um++) Hm[Um] = Cm();
          return Rm.freezeData ? Object.freeze(Hm) : Hm
        }
      }
      if (mm < 192) {
        let Hm = mm - 160;
        if (Im >= Dm) return Lm.slice(Dm - lm, (Dm += Hm) - lm);
        if (0 == Im && Am < 140) {
          let mm = Hm < 16 ? Om(Hm) : Wm(Hm);
          if (null != mm) return mm
        }
        return um(Hm)
      } {
        let Hm;
        switch (mm) {
          case 192:
            return null;
          case 193:
            return Fm ? (Hm = Cm(), Hm > 0 ? Fm[1].slice(Fm.position1, Fm.position1 += Hm) : Fm[0].slice(Fm.position0, Fm.position0 -= Hm)) : Mm;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (Hm = xm[Dm++], void 0 === Hm) throw new Error("Unexpected end of buffer");
            return Gm(Hm);
          case 197:
            return Hm = bm.getUint16(Dm), Dm += 2, Gm(Hm);
          case 198:
            return Hm = bm.getUint32(Dm), Dm += 4, Gm(Hm);
          case 199:
            return wm(xm[Dm++]);
          case 200:
            return Hm = bm.getUint16(Dm), Dm += 2, wm(Hm);
          case 201:
            return Hm = bm.getUint32(Dm), Dm += 4, wm(Hm);
          case 202:
            if (Hm = bm.getFloat32(Dm), Rm.useFloat32 > 2) {
              let mm = PH[(127 & xm[Dm]) << 1 | xm[Dm + 1] >> 7];
              return Dm += 4, (mm * Hm + (Hm > 0 ? .5 : -.5) | 0) / mm
            }
            return Dm += 4, Hm;
          case 203:
            return Hm = bm.getFloat64(Dm), Dm += 8, Hm;
          case 204:
            return xm[Dm++];
          case 205:
            return Hm = bm.getUint16(Dm), Dm += 2, Hm;
          case 206:
            return Hm = bm.getUint32(Dm), Dm += 4, Hm;
          case 207:
            return "number" === Rm.int64AsType ? (Hm = 4294967296 * bm.getUint32(Dm), Hm += bm.getUint32(Dm + 4)) : "string" === Rm.int64AsType ? Hm = bm.getBigUint64(Dm).toString() : "auto" === Rm.int64AsType ? (Hm = bm.getBigUint64(Dm), Hm <= BigInt(2) << BigInt(52) && (Hm = Number(Hm))) : Hm = bm.getBigUint64(Dm), Dm += 8, Hm;
          case 208:
            return bm.getInt8(Dm++);
          case 209:
            return Hm = bm.getInt16(Dm), Dm += 2, Hm;
          case 210:
            return Hm = bm.getInt32(Dm), Dm += 4, Hm;
          case 211:
            return "number" === Rm.int64AsType ? (Hm = 4294967296 * bm.getInt32(Dm), Hm += bm.getUint32(Dm + 4)) : "string" === Rm.int64AsType ? Hm = bm.getBigInt64(Dm).toString() : "auto" === Rm.int64AsType ? (Hm = bm.getBigInt64(Dm), Hm >= BigInt(-2) << BigInt(52) && Hm <= BigInt(2) << BigInt(52) && (Hm = Number(Hm))) : Hm = bm.getBigInt64(Dm), Dm += 8, Hm;
          case 212:
            if (Hm = xm[Dm++], 114 == Hm) return HH(63 & xm[Dm++]);
            {
              let mm = Nm[Hm];
              if (mm) return mm.read ? (Dm++, mm.read(Cm())) : mm.noBuffer ? (Dm++, mm()) : mm(xm.subarray(Dm, ++Dm));
              throw new Error("Unknown extension " + Hm)
            }
          case 213:
            return Hm = xm[Dm], 114 == Hm ? (Dm++, HH(63 & xm[Dm++], xm[Dm++])) : wm(2);
          case 214:
            return wm(4);
          case 215:
            return wm(8);
          case 216:
            return wm(16);
          case 217:
            return Hm = xm[Dm++], Im >= Dm ? Lm.slice(Dm - lm, (Dm += Hm) - lm) : Tm(Hm);
          case 218:
            return Hm = bm.getUint16(Dm), Im >= (Dm += 2) ? Lm.slice(Dm - lm, (Dm += Hm) - lm) : em(Hm);
          case 219:
            return Hm = bm.getUint32(Dm), Im >= (Dm += 4) ? Lm.slice(Dm - lm, (Dm += Hm) - lm) : Sm(Hm);
          case 220:
            return Hm = bm.getUint16(Dm), Dm += 2, ym(Hm);
          case 221:
            return Hm = bm.getUint32(Dm), Dm += 4, ym(Hm);
          case 222:
            return Hm = bm.getUint16(Dm), Dm += 2, Em(Hm);
          case 223:
            return Hm = bm.getUint32(Dm), Dm += 4, Em(Hm);
          default:
            if (mm >= 224) return mm - 256;
            if (void 0 === mm) {
              let mm = new Error("Unexpected end of MessagePack data");
              throw mm.incomplete = !0, mm
            }
            throw new Error("Unknown MessagePack token " + mm)
        }
      }
    }
    const nm = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function om(mm, Hm) {
      function Um() {
        if (Um.count++ > Xm) {
          let Um = mm.read = new Function("r", "return function(){return " + (Rm.freezeData ? "Object.freeze" : "") + "({" + mm.map((mm => "__proto__" === mm ? "__proto_:r()" : nm.test(mm) ? mm + ":r()" : "[" + JSON.stringify(mm) + "]:r()")).join(",") + "})}")(Cm);
          return 0 === mm.highByte && (mm.read = zm(Hm, mm.read)), Um()
        }
        let dm = {};
        for (let Hm = 0, Um = mm.length; Hm < Um; Hm++) {
          let Um = mm[Hm];
          "__proto__" === Um && (Um = "__proto_"), dm[Um] = Cm()
        }
        return Rm.freezeData ? Object.freeze(dm) : dm
      }
      return Um.count = 0, 0 === mm.highByte ? zm(Hm, Um) : Um
    }
    const zm = (mm, Hm) => function() {
      let Um = xm[Dm++];
      if (0 === Um) return Hm();
      let dm = mm < 32 ? -(mm + (Um << 5)) : mm + (Um << 5),
        Am = Pm[dm] || Jm()[dm];
      if (!Am) throw new Error("Record id is not defined for " + dm);
      return Am.read || (Am.read = om(Am, mm)), Am.read()
    };

    function Jm() {
      let mm = DH((() => (xm = null, Rm.getStructures())));
      return Pm = Rm._mergeStructures(mm, Pm)
    }
    var um = gm,
      Tm = gm,
      em = gm,
      Sm = gm;
    let rm = !1;

    function gm(mm) {
      let Hm;
      if (mm < 16 && (Hm = Om(mm))) return Hm;
      if (mm > 64 && dm) return dm.decode(xm.subarray(Dm, Dm += mm));
      const Um = Dm + mm,
        Am = [];
      for (Hm = ""; Dm < Um;) {
        const mm = xm[Dm++];
        if (0 === (128 & mm)) Am.push(mm);
        else if (192 === (224 & mm)) {
          const Hm = 63 & xm[Dm++];
          Am.push((31 & mm) << 6 | Hm)
        } else if (224 === (240 & mm)) {
          const Hm = 63 & xm[Dm++],
            Um = 63 & xm[Dm++];
          Am.push((31 & mm) << 12 | Hm << 6 | Um)
        } else if (240 === (248 & mm)) {
          let Hm = (7 & mm) << 18 | (63 & xm[Dm++]) << 12 | (63 & xm[Dm++]) << 6 | 63 & xm[Dm++];
          Hm > 65535 && (Hm -= 65536, Am.push(Hm >>> 10 & 1023 | 55296), Hm = 56320 | 1023 & Hm), Am.push(Hm)
        } else Am.push(mm);
        Am.length >= 4096 && (Hm += Vm.apply(String, Am), Am.length = 0)
      }
      return Am.length > 0 && (Hm += Vm.apply(String, Am)), Hm
    }

    function ym(mm) {
      let Hm = new Array(mm);
      for (let Um = 0; Um < mm; Um++) Hm[Um] = Cm();
      return Rm.freezeData ? Object.freeze(Hm) : Hm
    }

    function Em(mm) {
      if (Rm.mapsAsObjects) {
        let Hm = {};
        for (let Um = 0; Um < mm; Um++) {
          let mm = im();
          "__proto__" === mm && (mm = "__proto_"), Hm[mm] = Cm()
        }
        return Hm
      } {
        let Hm = new Map;
        for (let Um = 0; Um < mm; Um++) Hm.set(Cm(), Cm());
        return Hm
      }
    }
    var Vm = String.fromCharCode;

    function Wm(mm) {
      let Hm = Dm,
        Um = new Array(mm);
      for (let dm = 0; dm < mm; dm++) {
        const mm = xm[Dm++];
        if ((128 & mm) > 0) return void(Dm = Hm);
        Um[dm] = mm
      }
      return Vm.apply(String, Um)
    }

    function Om(mm) {
      if (mm < 4) {
        if (mm < 2) {
          if (0 === mm) return "";
          {
            let mm = xm[Dm++];
            return (128 & mm) > 1 ? void(Dm -= 1) : Vm(mm)
          }
        } {
          let Hm = xm[Dm++],
            Um = xm[Dm++];
          if ((128 & Hm) > 0 || (128 & Um) > 0) return void(Dm -= 2);
          if (mm < 3) return Vm(Hm, Um);
          let dm = xm[Dm++];
          return (128 & dm) > 0 ? void(Dm -= 3) : Vm(Hm, Um, dm)
        }
      } {
        let Hm = xm[Dm++],
          Um = xm[Dm++],
          dm = xm[Dm++],
          Am = xm[Dm++];
        if ((128 & Hm) > 0 || (128 & Um) > 0 || (128 & dm) > 0 || (128 & Am) > 0) return void(Dm -= 4);
        if (mm < 6) {
          if (4 === mm) return Vm(Hm, Um, dm, Am);
          {
            let mm = xm[Dm++];
            return (128 & mm) > 0 ? void(Dm -= 5) : Vm(Hm, Um, dm, Am, mm)
          }
        }
        if (mm < 8) {
          let Bm = xm[Dm++],
            Pm = xm[Dm++];
          if ((128 & Bm) > 0 || (128 & Pm) > 0) return void(Dm -= 6);
          if (mm < 7) return Vm(Hm, Um, dm, Am, Bm, Pm);
          let Lm = xm[Dm++];
          return (128 & Lm) > 0 ? void(Dm -= 7) : Vm(Hm, Um, dm, Am, Bm, Pm, Lm)
        } {
          let Bm = xm[Dm++],
            Pm = xm[Dm++],
            Lm = xm[Dm++],
            Fm = xm[Dm++];
          if ((128 & Bm) > 0 || (128 & Pm) > 0 || (128 & Lm) > 0 || (128 & Fm) > 0) return void(Dm -= 8);
          if (mm < 10) {
            if (8 === mm) return Vm(Hm, Um, dm, Am, Bm, Pm, Lm, Fm);
            {
              let mm = xm[Dm++];
              return (128 & mm) > 0 ? void(Dm -= 9) : Vm(Hm, Um, dm, Am, Bm, Pm, Lm, Fm, mm)
            }
          }
          if (mm < 12) {
            let hm = xm[Dm++],
              bm = xm[Dm++];
            if ((128 & hm) > 0 || (128 & bm) > 0) return void(Dm -= 10);
            if (mm < 11) return Vm(Hm, Um, dm, Am, Bm, Pm, Lm, Fm, hm, bm);
            let am = xm[Dm++];
            return (128 & am) > 0 ? void(Dm -= 11) : Vm(Hm, Um, dm, Am, Bm, Pm, Lm, Fm, hm, bm, am)
          } {
            let hm = xm[Dm++],
              bm = xm[Dm++],
              am = xm[Dm++],
              km = xm[Dm++];
            if ((128 & hm) > 0 || (128 & bm) > 0 || (128 & am) > 0 || (128 & km) > 0) return void(Dm -= 12);
            if (mm < 14) {
              if (12 === mm) return Vm(Hm, Um, dm, Am, Bm, Pm, Lm, Fm, hm, bm, am, km);
              {
                let mm = xm[Dm++];
                return (128 & mm) > 0 ? void(Dm -= 13) : Vm(Hm, Um, dm, Am, Bm, Pm, Lm, Fm, hm, bm, am, km, mm)
              }
            } {
              let Rm = xm[Dm++],
                lm = xm[Dm++];
              if ((128 & Rm) > 0 || (128 & lm) > 0) return void(Dm -= 14);
              if (mm < 15) return Vm(Hm, Um, dm, Am, Bm, Pm, Lm, Fm, hm, bm, am, km, Rm, lm);
              let Im = xm[Dm++];
              return (128 & Im) > 0 ? void(Dm -= 15) : Vm(Hm, Um, dm, Am, Bm, Pm, Lm, Fm, hm, bm, am, km, Rm, lm, Im)
            }
          }
        }
      }
    }

    function fm() {
      let mm, Hm = xm[Dm++];
      if (Hm < 192) mm = Hm - 160;
      else switch (Hm) {
        case 217:
          mm = xm[Dm++];
          break;
        case 218:
          mm = bm.getUint16(Dm), Dm += 2;
          break;
        case 219:
          mm = bm.getUint32(Dm), Dm += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return gm(mm)
    }

    function Gm(mm) {
      return Rm.copyBuffers ? Uint8Array.prototype.slice.call(xm, Dm, Dm += mm) : xm.subarray(Dm, Dm += mm)
    }

    function wm(mm) {
      let Hm = xm[Dm++];
      if (Nm[Hm]) {
        let Um;
        return Nm[Hm](xm.subarray(Dm, Um = Dm += mm), (mm => {
          Dm = mm;
          try {
            return Cm()
          } finally {
            Dm = Um
          }
        }))
      }
      throw new Error("Unknown extension type " + Hm)
    }
    var Ym = new Array(4096);

    function im() {
      let mm = xm[Dm++];
      if (!(mm >= 160 && mm < 192)) return Dm--, mH(Cm());
      if (mm -= 160, Im >= Dm) return Lm.slice(Dm - lm, (Dm += mm) - lm);
      if (!(0 == Im && Am < 180)) return um(mm);
      let Hm, Um = 4095 & (mm << 5 ^ (mm > 1 ? bm.getUint16(Dm) : mm > 0 ? xm[Dm] : 0)),
        dm = Ym[Um],
        Bm = Dm,
        Pm = Dm + mm - 3,
        Fm = 0;
      if (dm && dm.bytes == mm) {
        for (; Bm < Pm;) {
          if (Hm = bm.getUint32(Bm), Hm != dm[Fm++]) {
            Bm = 1879048192;
            break
          }
          Bm += 4
        }
        for (Pm += 3; Bm < Pm;)
          if (Hm = xm[Bm++], Hm != dm[Fm++]) {
            Bm = 1879048192;
            break
          } if (Bm === Pm) return Dm = Bm, dm.string;
        Pm -= 3, Bm = Dm
      }
      for (dm = [], Ym[Um] = dm, dm.bytes = mm; Bm < Pm;) Hm = bm.getUint32(Bm), dm.push(Hm), Bm += 4;
      for (Pm += 3; Bm < Pm;) Hm = xm[Bm++], dm.push(Hm);
      let hm = mm < 16 ? Om(mm) : Wm(mm);
      return dm.string = null != hm ? hm : um(mm)
    }

    function mH(mm) {
      if ("string" === typeof mm) return mm;
      if ("number" === typeof mm || "boolean" === typeof mm || "bigint" === typeof mm) return mm.toString();
      if (null == mm) return mm + "";
      if (Rm.allowArraysInMapKeys && Array.isArray(mm) && mm.flat().every((mm => ["string", "number", "boolean", "bigint"].includes(typeof mm)))) return mm.flat().toString();
      throw new Error("Invalid property type for record: " + typeof mm)
    }
    const HH = (mm, Hm) => {
      let Um = Cm().map(mH),
        dm = mm;
      void 0 !== Hm && (mm = mm < 32 ? -((Hm << 5) + mm) : (Hm << 5) + mm, Um.highByte = Hm);
      let xm = Pm[mm];
      return xm && (xm.isShared || cm) && ((Pm.restoreStructures || (Pm.restoreStructures = []))[mm] = xm), Pm[mm] = Um, Um.read = om(Um, dm), Um.read()
    };
    Nm[0] = () => {}, Nm[0].noBuffer = !0, Nm[66] = mm => {
      let Hm = mm.length,
        Um = BigInt(128 & mm[0] ? mm[0] - 256 : mm[0]);
      for (let dm = 1; dm < Hm; dm++) Um <<= BigInt(8), Um += BigInt(mm[dm]);
      return Um
    };
    let UH = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    Nm[101] = () => {
      let mm = Cm();
      return (UH[mm[0]] || Error)(mm[1], {
        cause: mm[2]
      })
    }, Nm[105] = mm => {
      if (!1 === Rm.structuredClone) throw new Error("Structured clone extension is disabled");
      let Hm = bm.getUint32(Dm - 4);
      hm || (hm = new Map);
      let Um, dm = xm[Dm];
      Um = dm >= 144 && dm < 160 || 220 == dm || 221 == dm ? [] : {};
      let Am = {
        target: Um
      };
      hm.set(Hm, Am);
      let Bm = Cm();
      return Am.used ? Object.assign(Um, Bm) : (Am.target = Bm, Bm)
    }, Nm[112] = mm => {
      if (!1 === Rm.structuredClone) throw new Error("Structured clone extension is disabled");
      let Hm = bm.getUint32(Dm - 4),
        Um = hm.get(Hm);
      return Um.used = !0, Um.target
    }, Nm[115] = () => new Set(Cm());
    const dH = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((mm => mm + "Array"));
    let xH = "object" === typeof globalThis ? globalThis : window;
    Nm[116] = mm => {
      let Hm = mm[0],
        Um = dH[Hm];
      if (!Um) {
        if (16 === Hm) {
          let Hm = new ArrayBuffer(mm.length - 1);
          return new Uint8Array(Hm).set(mm.subarray(1)), Hm
        }
        throw new Error("Could not find typed array for code " + Hm)
      }
      return new xH[Um](Uint8Array.prototype.slice.call(mm, 1).buffer)
    }, Nm[120] = () => {
      let mm = Cm();
      return new RegExp(mm[0], mm[1])
    };
    const AH = [];

    function DH(mm) {
      qm && qm();
      let Hm = Am,
        Um = Dm,
        dm = km,
        Bm = lm,
        Nm = Im,
        sm = Lm,
        pm = am,
        Mm = hm,
        Km = Fm,
        Qm = new Uint8Array(xm.slice(0, Am)),
        Xm = Pm,
        tm = Pm.slice(0, Pm.length),
        jm = Rm,
        Zm = cm,
        Cm = mm();
      return Am = Hm, Dm = Um, km = dm, lm = Bm, Im = Nm, Lm = sm, am = pm, hm = Mm, Fm = Km, xm = Qm, cm = Zm, (Pm = Xm).splice(0, Pm.length, ...tm), Rm = jm, bm = new DataView(xm.buffer, xm.byteOffset, xm.byteLength), Cm
    }

    function BH() {
      xm = null, hm = null, Pm = null
    }
    Nm[98] = mm => {
      let Hm = (mm[0] << 24) + (mm[1] << 16) + (mm[2] << 8) + mm[3],
        Um = Dm;
      return Dm += Hm - mm.length, Fm = AH, (Fm = [fm(), fm()]).position0 = 0, Fm.position1 = 0, Fm.postBundlePosition = Dm, Dm = Um, Cm()
    }, Nm[255] = mm => 4 == mm.length ? new Date(1e3 * (16777216 * mm[0] + (mm[1] << 16) + (mm[2] << 8) + mm[3])) : 8 == mm.length ? new Date(((mm[0] << 22) + (mm[1] << 14) + (mm[2] << 6) + (mm[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & mm[3]) + 16777216 * mm[4] + (mm[5] << 16) + (mm[6] << 8) + mm[7])) : 12 == mm.length ? new Date(((mm[0] << 24) + (mm[1] << 16) + (mm[2] << 8) + mm[3]) / 1e6 + 1e3 * ((128 & mm[4] ? -281474976710656 : 0) + 1099511627776 * mm[6] + 4294967296 * mm[7] + 16777216 * mm[8] + (mm[9] << 16) + (mm[10] << 8) + mm[11])) : new Date("invalid");
    const PH = new Array(147);
    for (let AU = 0; AU < 256; AU++) PH[AU] = +("1e" + Math.floor(45.15 - .30103 * AU));
    const LH = tm;
    var FH = new tm({
      useRecords: !1
    });
    const hH = FH.unpack,
      bH = FH.unpackMultiple,
      aH = FH.unpack,
      kH = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let RH, lH, IH, NH = new Float32Array(1),
      sH = new Uint8Array(NH.buffer, 0, 4);

    function pH(mm) {
      NH[0] = mm;
      let Hm = PH[(127 & sH[3]) << 1 | sH[2] >> 7];
      return (Hm * mm + (mm > 0 ? .5 : -.5) | 0) / Hm
    }
    try {
      RH = new TextEncoder
    } catch (xU) {}
    const MH = "undefined" !== typeof Buffer,
      KH = MH ? function(mm) {
        return Buffer.allocUnsafeSlow(mm)
      } : Uint8Array,
      QH = MH ? Buffer : Uint8Array,
      qH = MH ? 4294967296 : 2144337920;
    let cH, vH, XH, tH, jH, ZH = 0,
      CH = null;
    const nH = /[\u0080-\uFFFF]/,
      oH = Symbol("record-id");
    class zH extends tm {
      constructor(mm) {
        let Hm, Um, dm, xm;
        super(mm), this.offset = 0;
        let Am = QH.prototype.utf8Write ? function(mm, Hm) {
            return cH.utf8Write(mm, Hm, cH.byteLength - Hm)
          } : !(!RH || !RH.encodeInto) && function(mm, Hm) {
            return RH.encodeInto(mm, cH.subarray(Hm)).written
          },
          Dm = this;
        mm || (mm = {});
        let Bm = mm && mm.sequential,
          Pm = mm.structures || mm.saveStructures,
          Lm = mm.maxSharedStructures;
        if (null == Lm && (Lm = Pm ? 32 : 0), Lm > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        mm.structuredClone && void 0 == mm.moreTypes && (this.moreTypes = !0);
        let Fm = mm.maxOwnStructures;
        null == Fm && (Fm = Pm ? 32 : 64), this.structures || 0 == mm.useRecords || (this.structures = []);
        let hm = Lm > 32 || Fm + Lm > 64,
          bm = Lm + 64,
          am = Lm + Fm + 64;
        if (am > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let km = [],
          Rm = 0,
          lm = 0;
        this.pack = this.encode = function(mm, Am) {
          if (cH || (cH = new KH(8192), XH = cH.dataView || (cH.dataView = new DataView(cH.buffer, 0, 8192)), ZH = 0), tH = cH.length - 10, tH - ZH < 2048 ? (cH = new KH(cH.length), XH = cH.dataView || (cH.dataView = new DataView(cH.buffer, 0, cH.length)), tH = cH.length - 10, ZH = 0) : ZH = ZH + 7 & 2147483640, Hm = ZH, Am & iH && (ZH += 255 & Am), xm = Dm.structuredClone ? new Map : null, Dm.bundleStrings && "string" !== typeof mm ? (CH = [], CH.size = 1 / 0) : CH = null, dm = Dm.structures, dm) {
            dm.uninitialized && (dm = Dm._mergeStructures(Dm.getStructures()));
            let mm = dm.sharedLength || 0;
            if (mm > Lm) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + dm.sharedLength);
            if (!dm.transitions) {
              dm.transitions = Object.create(null);
              for (let Hm = 0; Hm < mm; Hm++) {
                let mm = dm[Hm];
                if (!mm) continue;
                let Um, xm = dm.transitions;
                for (let Hm = 0, dm = mm.length; Hm < dm; Hm++) {
                  let dm = mm[Hm];
                  Um = xm[dm], Um || (Um = xm[dm] = Object.create(null)), xm = Um
                }
                xm[oH] = Hm + 64
              }
              this.lastNamedStructuresLength = mm
            }
            Bm || (dm.nextId = mm + 64)
          }
          let Pm;
          Um && (Um = !1);
          try {
            Dm.randomAccessStructure && mm && mm.constructor && mm.constructor === Object ? tm(mm) : sm(mm);
            let Um = CH;
            if (CH && eH(Hm, sm, 0), xm && xm.idsToInsert) {
              let mm = xm.idsToInsert.sort(((mm, Hm) => mm.offset > Hm.offset ? 1 : -1)),
                dm = mm.length,
                Am = -1;
              for (; Um && dm > 0;) {
                let xm = mm[--dm].offset + Hm;
                xm < Um.stringsPosition + Hm && -1 === Am && (Am = 0), xm > Um.position + Hm ? Am >= 0 && (Am += 6) : (Am >= 0 && (XH.setUint32(Um.position + Hm, XH.getUint32(Um.position + Hm) + Am), Am = -1), Um = Um.previous, dm++)
              }
              Am >= 0 && Um && XH.setUint32(Um.position + Hm, XH.getUint32(Um.position + Hm) + Am), ZH += 6 * mm.length, ZH > tH && qm(ZH), Dm.offset = ZH;
              let Bm = function(mm, Hm) {
                let Um, dm = 6 * Hm.length,
                  xm = mm.length - dm;
                for (; Um = Hm.pop();) {
                  let Hm = Um.offset,
                    Am = Um.id;
                  mm.copyWithin(Hm + dm, Hm, xm), dm -= 6;
                  let Dm = Hm + dm;
                  mm[Dm++] = 214, mm[Dm++] = 105, mm[Dm++] = Am >> 24, mm[Dm++] = Am >> 16 & 255, mm[Dm++] = Am >> 8 & 255, mm[Dm++] = 255 & Am, xm = Hm
                }
                return mm
              }(cH.subarray(Hm, ZH), mm);
              return xm = null, Bm
            }
            return Dm.offset = ZH, Am & wH ? (cH.start = Hm, cH.end = ZH, cH) : cH.subarray(Hm, ZH)
          } catch (xU) {
            throw Pm = xU, xU
          } finally {
            if (dm && (Im(), Um && Dm.saveStructures)) {
              let Um = dm.sharedLength || 0,
                xm = cH.subarray(Hm, ZH),
                Bm = rH(dm, Dm);
              if (!Pm) return !1 === Dm.saveStructures(Bm, Bm.isCompatible) ? Dm.pack(mm, Am) : (Dm.lastNamedStructuresLength = Um, cH.length > 1073741824 && (cH = null), xm)
            }
            cH.length > 1073741824 && (cH = null), Am & YH && (ZH = Hm)
          }
        };
        const Im = () => {
            lm < 10 && lm++;
            let mm = dm.sharedLength || 0;
            if (dm.length > mm && !Bm && (dm.length = mm), Rm > 1e4) dm.transitions = null, lm = 0, Rm = 0, km.length > 0 && (km = []);
            else if (km.length > 0 && !Bm) {
              for (let mm = 0, Hm = km.length; mm < Hm; mm++) km[mm][oH] = 0;
              km = []
            }
          },
          Nm = mm => {
            var Hm = mm.length;
            Hm < 16 ? cH[ZH++] = 144 | Hm : Hm < 65536 ? (cH[ZH++] = 220, cH[ZH++] = Hm >> 8, cH[ZH++] = 255 & Hm) : (cH[ZH++] = 221, XH.setUint32(ZH, Hm), ZH += 4);
            for (let Um = 0; Um < Hm; Um++) sm(mm[Um])
          },
          sm = mm => {
            ZH > tH && (cH = qm(ZH));
            var Um, dm = typeof mm;
            if ("string" === dm) {
              let dm, xm = mm.length;
              if (CH && xm >= 4 && xm < 4096) {
                if ((CH.size += xm) > 21760) {
                  let mm, Um, dm = (CH[0] ? 3 * CH[0].length + CH[1].length : 0) + 10;
                  ZH + dm > tH && (cH = qm(ZH + dm)), CH.position ? (Um = CH, cH[ZH] = 200, ZH += 3, cH[ZH++] = 98, mm = ZH - Hm, ZH += 4, eH(Hm, sm, 0), XH.setUint16(mm + Hm - 3, ZH - Hm - mm)) : (cH[ZH++] = 214, cH[ZH++] = 98, mm = ZH - Hm, ZH += 4), CH = ["", ""], CH.previous = Um, CH.size = 0, CH.position = mm
                }
                let Um = nH.test(mm);
                return CH[Um ? 0 : 1] += mm, cH[ZH++] = 193, void sm(Um ? -xm : xm)
              }
              dm = xm < 32 ? 1 : xm < 256 ? 2 : xm < 65536 ? 3 : 5;
              let Dm = 3 * xm;
              if (ZH + Dm > tH && (cH = qm(ZH + Dm)), xm < 64 || !Am) {
                let Hm, Am, Dm, Bm = ZH + dm;
                for (Hm = 0; Hm < xm; Hm++) Am = mm.charCodeAt(Hm), Am < 128 ? cH[Bm++] = Am : Am < 2048 ? (cH[Bm++] = Am >> 6 | 192, cH[Bm++] = 63 & Am | 128) : 55296 === (64512 & Am) && 56320 === (64512 & (Dm = mm.charCodeAt(Hm + 1))) ? (Am = 65536 + ((1023 & Am) << 10) + (1023 & Dm), Hm++, cH[Bm++] = Am >> 18 | 240, cH[Bm++] = Am >> 12 & 63 | 128, cH[Bm++] = Am >> 6 & 63 | 128, cH[Bm++] = 63 & Am | 128) : (cH[Bm++] = Am >> 12 | 224, cH[Bm++] = Am >> 6 & 63 | 128, cH[Bm++] = 63 & Am | 128);
                Um = Bm - ZH - dm
              } else Um = Am(mm, ZH + dm);
              Um < 32 ? cH[ZH++] = 160 | Um : Um < 256 ? (dm < 2 && cH.copyWithin(ZH + 2, ZH + 1, ZH + 1 + Um), cH[ZH++] = 217, cH[ZH++] = Um) : Um < 65536 ? (dm < 3 && cH.copyWithin(ZH + 3, ZH + 2, ZH + 2 + Um), cH[ZH++] = 218, cH[ZH++] = Um >> 8, cH[ZH++] = 255 & Um) : (dm < 5 && cH.copyWithin(ZH + 5, ZH + 3, ZH + 3 + Um), cH[ZH++] = 219, XH.setUint32(ZH, Um), ZH += 4), ZH += Um
            } else if ("number" === dm)
              if (mm >>> 0 === mm) mm < 32 || mm < 128 && !1 === this.useRecords || mm < 64 && !this.randomAccessStructure ? cH[ZH++] = mm : mm < 256 ? (cH[ZH++] = 204, cH[ZH++] = mm) : mm < 65536 ? (cH[ZH++] = 205, cH[ZH++] = mm >> 8, cH[ZH++] = 255 & mm) : (cH[ZH++] = 206, XH.setUint32(ZH, mm), ZH += 4);
              else if ((mm | 0) === mm) mm >= -32 ? cH[ZH++] = 256 + mm : mm >= -128 ? (cH[ZH++] = 208, cH[ZH++] = mm + 256) : mm >= -32768 ? (cH[ZH++] = 209, XH.setInt16(ZH, mm), ZH += 2) : (cH[ZH++] = 210, XH.setInt32(ZH, mm), ZH += 4);
            else {
              let Hm;
              if ((Hm = this.useFloat32) > 0 && mm < 4294967296 && mm >= -2147483648) {
                let Um;
                if (cH[ZH++] = 202, XH.setFloat32(ZH, mm), Hm < 4 || ((Um = mm * PH[(127 & cH[ZH]) << 1 | cH[ZH + 1] >> 7]) | 0) === Um) return void(ZH += 4);
                ZH--
              }
              cH[ZH++] = 203, XH.setFloat64(ZH, mm), ZH += 8
            } else if ("object" === dm || "function" === dm)
              if (mm) {
                if (xm) {
                  let Um = xm.get(mm);
                  if (Um) {
                    if (!Um.id) {
                      let mm = xm.idsToInsert || (xm.idsToInsert = []);
                      Um.id = mm.push(Um)
                    }
                    return cH[ZH++] = 214, cH[ZH++] = 112, XH.setUint32(ZH, Um.id), void(ZH += 4)
                  }
                  xm.set(mm, {
                    offset: ZH - Hm
                  })
                }
                let Am = mm.constructor;
                if (Am === Object) Qm(mm);
                else if (Am === Array) Nm(mm);
                else if (Am === Map)
                  if (this.mapAsEmptyObject) cH[ZH++] = 128;
                  else {
                    (Um = mm.size) < 16 ? cH[ZH++] = 128 | Um : Um < 65536 ? (cH[ZH++] = 222, cH[ZH++] = Um >> 8, cH[ZH++] = 255 & Um) : (cH[ZH++] = 223, XH.setUint32(ZH, Um), ZH += 4);
                    for (let [Hm, Um] of mm) sm(Hm), sm(Um)
                  }
                else {
                  for (let Hm = 0, Um = lH.length; Hm < Um; Hm++) {
                    if (mm instanceof IH[Hm]) {
                      let Um = lH[Hm];
                      if (Um.write) {
                        Um.type && (cH[ZH++] = 212, cH[ZH++] = Um.type, cH[ZH++] = 0);
                        let Hm = Um.write.call(this, mm);
                        return void(Hm === mm ? Array.isArray(mm) ? Nm(mm) : Qm(mm) : sm(Hm))
                      }
                      let dm, xm = cH,
                        Am = XH,
                        Dm = ZH;
                      cH = null;
                      try {
                        dm = Um.pack.call(this, mm, (mm => (cH = xm, xm = null, ZH += mm, ZH > tH && qm(ZH), {
                          target: cH,
                          targetView: XH,
                          position: ZH - mm
                        })), sm)
                      } finally {
                        xm && (cH = xm, XH = Am, ZH = Dm, tH = cH.length - 10)
                      }
                      return void(dm && (dm.length + ZH > tH && qm(dm.length + ZH), ZH = TH(dm, cH, ZH, Um.type)))
                    }
                  }
                  if (Array.isArray(mm)) Nm(mm);
                  else {
                    if (mm.toJSON) {
                      const Hm = mm.toJSON();
                      if (Hm !== mm) return sm(Hm)
                    }
                    if ("function" === dm) return sm(this.writeFunction && this.writeFunction(mm));
                    Qm(mm)
                  }
                }
              } else cH[ZH++] = 192;
            else if ("boolean" === dm) cH[ZH++] = mm ? 195 : 194;
            else if ("bigint" === dm) {
              if (mm < BigInt(1) << BigInt(63) && mm >= -(BigInt(1) << BigInt(63))) cH[ZH++] = 211, XH.setBigInt64(ZH, mm);
              else if (mm < BigInt(1) << BigInt(64) && mm > 0) cH[ZH++] = 207, XH.setBigUint64(ZH, mm);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return sm(mm.toString());
                  if (this.useBigIntExtension && mm < BigInt(2) ** BigInt(1023) && mm > -(BigInt(2) ** BigInt(1023))) {
                    cH[ZH++] = 199, ZH++, cH[ZH++] = 66;
                    let Hm, Um = [];
                    do {
                      let dm = mm & BigInt(255);
                      Hm = (dm & BigInt(128)) === (mm < BigInt(0) ? BigInt(128) : BigInt(0)), Um.push(dm), mm >>= BigInt(8)
                    } while (mm !== BigInt(0) && mm !== BigInt(-1) || !Hm);
                    cH[ZH - 2] = Um.length;
                    for (let mm = Um.length; mm > 0;) cH[ZH++] = Number(Um[--mm]);
                    return
                  }
                  throw new RangeError(mm + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                cH[ZH++] = 203, XH.setFloat64(ZH, Number(mm))
              }
              ZH += 8
            } else {
              if ("undefined" !== dm) throw new Error("Unknown type: " + dm);
              this.encodeUndefinedAsNil ? cH[ZH++] = 192 : (cH[ZH++] = 212, cH[ZH++] = 0, cH[ZH++] = 0)
            }
          },
          pm = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? mm => {
            let Hm;
            if (this.skipValues) {
              Hm = [];
              for (let Um in mm) "function" === typeof mm.hasOwnProperty && !mm.hasOwnProperty(Um) || this.skipValues.includes(mm[Um]) || Hm.push(Um)
            } else Hm = Object.keys(mm);
            let Um, dm = Hm.length;
            if (dm < 16 ? cH[ZH++] = 128 | dm : dm < 65536 ? (cH[ZH++] = 222, cH[ZH++] = dm >> 8, cH[ZH++] = 255 & dm) : (cH[ZH++] = 223, XH.setUint32(ZH, dm), ZH += 4), this.coercibleKeyAsNumber)
              for (let xm = 0; xm < dm; xm++) {
                Um = Hm[xm];
                let dm = Number(Um);
                sm(isNaN(dm) ? Um : dm), sm(mm[Um])
              } else
                for (let xm = 0; xm < dm; xm++) sm(Um = Hm[xm]), sm(mm[Um])
          } : mm => {
            cH[ZH++] = 222;
            let Um = ZH - Hm;
            ZH += 2;
            let dm = 0;
            for (let Hm in mm)("function" !== typeof mm.hasOwnProperty || mm.hasOwnProperty(Hm)) && (sm(Hm), sm(mm[Hm]), dm++);
            if (dm > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            cH[Um++ + Hm] = dm >> 8, cH[Um + Hm] = 255 & dm
          },
          Mm = !1 === this.useRecords ? pm : mm.progressiveRecords && !hm ? mm => {
            let Um, xm, Am = dm.transitions || (dm.transitions = Object.create(null)),
              Dm = ZH++ - Hm;
            for (let Bm in mm)
              if ("function" !== typeof mm.hasOwnProperty || mm.hasOwnProperty(Bm)) {
                if (Um = Am[Bm], Um) Am = Um;
                else {
                  let Pm = Object.keys(mm),
                    Lm = Am;
                  Am = dm.transitions;
                  let Fm = 0;
                  for (let mm = 0, Hm = Pm.length; mm < Hm; mm++) {
                    let Hm = Pm[mm];
                    Um = Am[Hm], Um || (Um = Am[Hm] = Object.create(null), Fm++), Am = Um
                  }
                  Dm + Hm + 1 == ZH ? (ZH--, cm(Am, Pm, Fm)) : Xm(Am, Pm, Dm, Fm), xm = !0, Am = Lm[Bm]
                }
                sm(mm[Bm])
              } if (!xm) {
              let Um = Am[oH];
              Um ? cH[Dm + Hm] = Um : Xm(Am, Object.keys(mm), Dm, 0)
            }
          } : mm => {
            let Hm, Um = dm.transitions || (dm.transitions = Object.create(null)),
              xm = 0;
            for (let dm in mm)("function" !== typeof mm.hasOwnProperty || mm.hasOwnProperty(dm)) && (Hm = Um[dm], Hm || (Hm = Um[dm] = Object.create(null), xm++), Um = Hm);
            let Am = Um[oH];
            Am ? Am >= 96 && hm ? (cH[ZH++] = 96 + (31 & (Am -= 96)), cH[ZH++] = Am >> 5) : cH[ZH++] = Am : cm(Um, Um.__keys__ || Object.keys(mm), xm);
            for (let dm in mm)("function" !== typeof mm.hasOwnProperty || mm.hasOwnProperty(dm)) && sm(mm[dm])
          },
          Km = "function" == typeof this.useRecords && this.useRecords,
          Qm = Km ? mm => {
            Km(mm) ? Mm(mm) : pm(mm)
          } : Mm,
          qm = mm => {
            let Um;
            if (mm > 16777216) {
              if (mm - Hm > qH) throw new Error("Packed buffer would be larger than maximum buffer size");
              Um = Math.min(qH, 4096 * Math.round(Math.max((mm - Hm) * (mm > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else Um = 1 + (Math.max(mm - Hm << 2, cH.length - 1) >> 12) << 12;
            let dm = new KH(Um);
            return XH = dm.dataView || (dm.dataView = new DataView(dm.buffer, 0, Um)), mm = Math.min(mm, cH.length), cH.copy ? cH.copy(dm, 0, Hm, mm) : dm.set(cH.slice(Hm, mm)), ZH -= Hm, Hm = 0, tH = dm.length - 10, cH = dm
          },
          cm = (mm, Hm, xm) => {
            let Am = dm.nextId;
            Am || (Am = 64), Am < bm && this.shouldShareStructure && !this.shouldShareStructure(Hm) ? (Am = dm.nextOwnId, Am < am || (Am = bm), dm.nextOwnId = Am + 1) : (Am >= am && (Am = bm), dm.nextId = Am + 1);
            let Dm = Hm.highByte = Am >= 96 && hm ? Am - 96 >> 5 : -1;
            mm[oH] = Am, mm.__keys__ = Hm, dm[Am - 64] = Hm, Am < bm ? (Hm.isShared = !0, dm.sharedLength = Am - 63, Um = !0, Dm >= 0 ? (cH[ZH++] = 96 + (31 & Am), cH[ZH++] = Dm) : cH[ZH++] = Am) : (Dm >= 0 ? (cH[ZH++] = 213, cH[ZH++] = 114, cH[ZH++] = 96 + (31 & Am), cH[ZH++] = Dm) : (cH[ZH++] = 212, cH[ZH++] = 114, cH[ZH++] = Am), xm && (Rm += lm * xm), km.length >= Fm && (km.shift()[oH] = 0), km.push(mm), sm(Hm))
          },
          Xm = (mm, Um, dm, xm) => {
            let Am = cH,
              Dm = ZH,
              Bm = tH,
              Pm = Hm;
            cH = vH, ZH = 0, Hm = 0, cH || (vH = cH = new KH(8192)), tH = cH.length - 10, cm(mm, Um, xm), vH = cH;
            let Lm = ZH;
            if (cH = Am, ZH = Dm, tH = Bm, Hm = Pm, Lm > 1) {
              let mm = ZH + Lm - 1;
              mm > tH && qm(mm);
              let Um = dm + Hm;
              cH.copyWithin(Um + Lm, Um + 1, ZH), cH.set(vH.slice(0, Lm), Um), ZH = mm
            } else cH[dm + Hm] = vH[0]
          },
          tm = mm => {
            let xm = jH(mm, cH, Hm, ZH, dm, qm, ((mm, Hm, dm) => {
              if (dm) return Um = !0;
              ZH = Hm;
              let xm = cH;
              return sm(mm), Im(), xm !== cH ? {
                position: ZH,
                targetView: XH,
                target: cH
              } : ZH
            }), this);
            if (0 === xm) return Qm(mm);
            ZH = xm
          }
      }
      useBuffer(mm) {
        cH = mm, XH = cH.dataView || (cH.dataView = new DataView(cH.buffer, cH.byteOffset, cH.byteLength)), ZH = 0
      }
      set position(mm) {
        ZH = mm
      }
      get position() {
        return ZH
      }
      set buffer(mm) {
        cH = mm
      }
      get buffer() {
        return cH
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function JH(mm, Hm, Um, dm) {
      let xm = mm.byteLength;
      if (xm + 1 < 256) {
        var {
          target: Am,
          position: Dm
        } = Um(4 + xm);
        Am[Dm++] = 199, Am[Dm++] = xm + 1
      } else if (xm + 1 < 65536) {
        var {
          target: Am,
          position: Dm
        } = Um(5 + xm);
        Am[Dm++] = 200, Am[Dm++] = xm + 1 >> 8, Am[Dm++] = xm + 1 & 255
      } else {
        var {
          target: Am,
          position: Dm,
          targetView: Bm
        } = Um(7 + xm);
        Am[Dm++] = 201, Bm.setUint32(Dm, xm + 1), Dm += 4
      }
      Am[Dm++] = 116, Am[Dm++] = Hm, mm.buffer || (mm = new Uint8Array(mm)), Am.set(new Uint8Array(mm.buffer, mm.byteOffset, mm.byteLength), Dm)
    }

    function uH(mm, Hm) {
      let Um = mm.byteLength;
      var dm, xm;
      if (Um < 256) {
        var {
          target: dm,
          position: xm
        } = Hm(Um + 2);
        dm[xm++] = 196, dm[xm++] = Um
      } else if (Um < 65536) {
        var {
          target: dm,
          position: xm
        } = Hm(Um + 3);
        dm[xm++] = 197, dm[xm++] = Um >> 8, dm[xm++] = 255 & Um
      } else {
        var {
          target: dm,
          position: xm,
          targetView: Am
        } = Hm(Um + 5);
        dm[xm++] = 198, Am.setUint32(xm, Um), xm += 4
      }
      dm.set(mm, xm)
    }

    function TH(mm, Hm, Um, dm) {
      let xm = mm.length;
      switch (xm) {
        case 1:
          Hm[Um++] = 212;
          break;
        case 2:
          Hm[Um++] = 213;
          break;
        case 4:
          Hm[Um++] = 214;
          break;
        case 8:
          Hm[Um++] = 215;
          break;
        case 16:
          Hm[Um++] = 216;
          break;
        default:
          xm < 256 ? (Hm[Um++] = 199, Hm[Um++] = xm) : xm < 65536 ? (Hm[Um++] = 200, Hm[Um++] = xm >> 8, Hm[Um++] = 255 & xm) : (Hm[Um++] = 201, Hm[Um++] = xm >> 24, Hm[Um++] = xm >> 16 & 255, Hm[Um++] = xm >> 8 & 255, Hm[Um++] = 255 & xm)
      }
      return Hm[Um++] = dm, Hm.set(mm, Um), Um += xm
    }

    function eH(mm, Hm, Um) {
      if (CH.length > 0) {
        XH.setUint32(CH.position + mm, ZH + Um - CH.position - mm), CH.stringsPosition = ZH - mm;
        let dm = CH;
        CH = null, Hm(dm[0]), Hm(dm[1])
      }
    }

    function SH(mm) {
      if (mm.Class) {
        if (!mm.pack && !mm.write) throw new Error("Extension has no pack or write function");
        if (mm.pack && !mm.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        IH.unshift(mm.Class), lH.unshift(mm)
      }! function(mm) {
        mm.unpack ? Nm[mm.type] = mm.unpack : Nm[mm.type] = mm
      }(mm)
    }

    function rH(mm, Hm) {
      return mm.isCompatible = mm => {
        let Um = !mm || (Hm.lastNamedStructuresLength || 0) === mm.length;
        return Um || Hm._mergeStructures(mm), Um
      }, mm
    }
    IH = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, pm], lH = [{
      pack(mm, Hm, Um) {
        let dm = mm.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === mm.getMilliseconds()) && dm >= 0 && dm < 4294967296) {
          let {
            target: mm,
            targetView: Um,
            position: xm
          } = Hm(6);
          mm[xm++] = 214, mm[xm++] = 255, Um.setUint32(xm, dm)
        } else if (dm > 0 && dm < 4294967296) {
          let {
            target: Um,
            targetView: xm,
            position: Am
          } = Hm(10);
          Um[Am++] = 215, Um[Am++] = 255, xm.setUint32(Am, 4e6 * mm.getMilliseconds() + (dm / 1e3 / 4294967296 | 0)), xm.setUint32(Am + 4, dm)
        } else if (isNaN(dm)) {
          if (this.onInvalidDate) return Hm(0), Um(this.onInvalidDate());
          let {
            target: mm,
            targetView: dm,
            position: xm
          } = Hm(3);
          mm[xm++] = 212, mm[xm++] = 255, mm[xm++] = 255
        } else {
          let {
            target: Um,
            targetView: xm,
            position: Am
          } = Hm(15);
          Um[Am++] = 199, Um[Am++] = 12, Um[Am++] = 255, xm.setUint32(Am, 1e6 * mm.getMilliseconds()), xm.setBigInt64(Am + 4, BigInt(Math.floor(dm)))
        }
      }
    }, {
      pack(mm, Hm, Um) {
        if (this.setAsEmptyObject) return Hm(0), Um({});
        let dm = Array.from(mm),
          {
            target: xm,
            position: Am
          } = Hm(this.moreTypes ? 3 : 0);
        this.moreTypes && (xm[Am++] = 212, xm[Am++] = 115, xm[Am++] = 0), Um(dm)
      }
    }, {
      pack(mm, Hm, Um) {
        let {
          target: dm,
          position: xm
        } = Hm(this.moreTypes ? 3 : 0);
        this.moreTypes && (dm[xm++] = 212, dm[xm++] = 101, dm[xm++] = 0), Um([mm.name, mm.message, mm.cause])
      }
    }, {
      pack(mm, Hm, Um) {
        let {
          target: dm,
          position: xm
        } = Hm(this.moreTypes ? 3 : 0);
        this.moreTypes && (dm[xm++] = 212, dm[xm++] = 120, dm[xm++] = 0), Um([mm.source, mm.flags])
      }
    }, {
      pack(mm, Hm) {
        this.moreTypes ? JH(mm, 16, Hm) : uH(MH ? Buffer.from(mm) : new Uint8Array(mm), Hm)
      }
    }, {
      pack(mm, Hm) {
        let Um = mm.constructor;
        Um !== QH && this.moreTypes ? JH(mm, dH.indexOf(Um.name), Hm) : uH(mm, Hm)
      }
    }, {
      pack(mm, Hm) {
        let {
          target: Um,
          position: dm
        } = Hm(1);
        Um[dm] = 193
      }
    }];
    let gH = new zH({
      useRecords: !1
    });
    const yH = gH.pack,
      EH = gH.pack,
      VH = zH,
      {
        NEVER: WH,
        ALWAYS: OH,
        DECIMAL_ROUND: fH,
        DECIMAL_FIT: GH
      } = kH,
      wH = 512,
      YH = 1024,
      iH = 2048;
    const mU = function(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!mm || "object" !== typeof mm) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const Um = new tm(Hm);
        let dm;
        const xm = mm => {
          let Hm;
          dm && (mm = Buffer.concat([dm, mm]), dm = void 0);
          try {
            Hm = Um.unpackMultiple(mm)
          } catch (xm) {
            if (!xm.incomplete) throw xm;
            dm = mm.slice(xm.lastPosition), Hm = xm.values
          }
          return Hm
        };
        return "function" === typeof mm[Symbol.iterator] ? function*() {
          for (const Hm of mm) yield* xm(Hm)
        }() : "function" === typeof mm[Symbol.asyncIterator] ? async function*() {
          for await (const Hm of mm) yield* xm(Hm)
        }(): void 0
      },
      HU = function(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (mm && "object" === typeof mm) {
          if ("function" === typeof mm[Symbol.iterator]) return function*(mm, Hm) {
            const Um = new zH(Hm);
            for (const dm of mm) yield Um.pack(dm)
          }(mm, Hm);
          if ("function" === typeof mm.then || "function" === typeof mm[Symbol.asyncIterator]) return async function*(mm, Hm) {
            const Um = new zH(Hm);
            for await (const dm of mm) yield Um.pack(dm)
          }(mm, Hm);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      UU = !1,
      dU = !0
  },
  14101: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      $changes: () => Rm,
      $childType: () => lm,
      $decoder: () => Fm,
      $deleteByIndex: () => am,
      $encoder: () => Lm,
      $filter: () => hm,
      $getByIndex: () => bm,
      $numFields: () => Xm,
      $refId: () => Bm,
      $track: () => Pm,
      $values: () => Mm,
      ArraySchema: () => dd,
      Callbacks: () => Ax,
      ChangeTree: () => ZU,
      CollectionSchema: () => Dd,
      Decoder: () => Gd,
      Encoder: () => Vd,
      FieldBuilder: () => Ld,
      MapSchema: () => Ad,
      Metadata: () => fH,
      OPERATION: () => xm,
      Reflection: () => Hx,
      ReflectionField: () => Yd,
      ReflectionType: () => mx,
      Root: () => nd,
      Schema: () => Zd,
      SetSchema: () => Bd,
      StateCallbackStrategy: () => xx,
      StateView: () => Td,
      StreamSchema: () => Pd,
      TypeContext: () => rH,
      createPool: () => Bx,
      decode: () => pH,
      decodeKeyValueOperation: () => wU,
      decodeSchemaOperation: () => GU,
      defineCustomTypes: () => qH,
      defineTypes: () => Xd,
      deprecated: () => cd,
      dumpChanges: () => jd,
      encode: () => UH,
      encodeArray: () => eU,
      encodeIndexedEntry: () => uU,
      encodeKeyValueOperation: () => TU,
      encodeMapEntry: () => JU,
      encodeSchemaOperation: () => zU,
      eb: () => Id,
      fullStateOnly: () => Md,
      getDecoderStateCallbacks: () => Ux,
      getEncodeDescriptor: () => HU,
      getRawChangesCallback: () => dx,
      isBuilder: () => Fd,
      patchOnly: () => pd,
      registerType: () => QH,
      schema: () => td,
      t: () => Rd,
      type: () => Kd,
      unreliable: () => sd,
      view: () => Nd
    });
    const dm = 255;
    var xm;

    function Am(mm) {
      Object.defineProperty(mm, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(mm) {
      mm[mm.ADD = 128] = "ADD", mm[mm.REPLACE = 0] = "REPLACE", mm[mm.DELETE = 64] = "DELETE", mm[mm.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", mm[mm.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", mm[mm.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", mm[mm.CLEAR = 10] = "CLEAR", mm[mm.REVERSE = 15] = "REVERSE", mm[mm.MOVE = 32] = "MOVE", mm[mm.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", mm[mm.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(xm || (xm = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const Dm = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const mm = "colyseus.symbolRegistry",
        Hm = Dm[mm] || (Dm[mm] = Object.create(null));
      Symbol.for = function(mm) {
        return Hm[mm] || (Hm[mm] = Symbol(mm))
      }, Symbol.keyFor = function(mm) {
        for (const Um in Hm)
          if (Hm[Um] === mm) return Um
      }
    }
    const Bm = Symbol.for("$refId"),
      Pm = "~track",
      Lm = "~encoder",
      Fm = "~decoder",
      hm = "~filter",
      bm = "~getByIndex",
      am = "~deleteByIndex",
      km = "~resyncPrune",
      Rm = Symbol.for("$changes"),
      lm = Symbol.for("$childType"),
      Im = Symbol.for("$proxyTarget"),
      Nm = "~onEncodeEnd",
      sm = "~reset",
      pm = "~onDecodeEnd",
      Mm = Symbol.for("$values"),
      Km = "~builder",
      Qm = "~descriptors",
      qm = "~__encodeDescriptor",
      cm = "~encoders",
      Xm = "~__numFields",
      tm = "~__refTypeFieldIndexes",
      jm = "~__viewFieldIndexes",
      Zm = "$__fieldIndexesByViewTag",
      Cm = "~__unreliableFieldIndexes",
      nm = "~__patchOnlyFieldIndexes",
      om = "~__fullSyncSkipIndexes",
      zm = "~__fullStateOnlyFieldIndexes",
      Jm = "~__streamFieldIndexes",
      um = "~__streamPriorities";
    let Tm;
    try {
      Tm = new TextEncoder
    } catch (Px) {}
    const em = new ArrayBuffer(8),
      Sm = new Int32Array(em),
      rm = new Float32Array(em),
      gm = new Float64Array(em),
      ym = new BigInt64Array(em),
      Em = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(mm, Hm) {
        for (var Um = 0, dm = 0, xm = 0, Am = mm.length; xm < Am; xm++)(Um = mm.charCodeAt(xm)) < 128 ? dm += 1 : Um < 2048 ? dm += 2 : Um < 55296 || Um >= 57344 ? dm += 3 : (xm++, dm += 4);
        return dm
      };

    function Vm(mm, Hm, Um) {
      for (var dm = 0, xm = 0, Am = Hm.length; xm < Am; xm++)(dm = Hm.charCodeAt(xm)) < 128 ? mm[Um.offset++] = dm : dm < 2048 ? (mm[Um.offset] = 192 | dm >> 6, mm[Um.offset + 1] = 128 | 63 & dm, Um.offset += 2) : dm < 55296 || dm >= 57344 ? (mm[Um.offset] = 224 | dm >> 12, mm[Um.offset + 1] = 128 | dm >> 6 & 63, mm[Um.offset + 2] = 128 | 63 & dm, Um.offset += 3) : (xm++, dm = 65536 + ((1023 & dm) << 10 | 1023 & Hm.charCodeAt(xm)), mm[Um.offset] = 240 | dm >> 18, mm[Um.offset + 1] = 128 | dm >> 12 & 63, mm[Um.offset + 2] = 128 | dm >> 6 & 63, mm[Um.offset + 3] = 128 | 63 & dm, Um.offset += 4)
    }

    function Wm(mm, Hm, Um) {
      mm[Um.offset++] = 255 & Hm
    }

    function Om(mm, Hm, Um) {
      mm[Um.offset++] = 255 & Hm, mm[Um.offset++] = Hm >> 8 & 255
    }

    function fm(mm, Hm, Um) {
      mm[Um.offset++] = 255 & Hm, mm[Um.offset++] = Hm >> 8 & 255
    }

    function Gm(mm, Hm, Um) {
      mm[Um.offset++] = 255 & Hm, mm[Um.offset++] = Hm >> 8 & 255, mm[Um.offset++] = Hm >> 16 & 255, mm[Um.offset++] = Hm >> 24 & 255
    }

    function wm(mm, Hm, Um) {
      const dm = Hm >> 24,
        xm = Hm >> 16,
        Am = Hm >> 8,
        Dm = Hm;
      mm[Um.offset++] = 255 & Dm, mm[Um.offset++] = 255 & Am, mm[Um.offset++] = 255 & xm, mm[Um.offset++] = 255 & dm
    }

    function Ym(mm, Hm, Um) {
      const dm = Math.floor(Hm / Math.pow(2, 32));
      wm(mm, Hm >>> 0, Um), wm(mm, dm, Um)
    }

    function im(mm, Hm, Um) {
      const dm = Hm / Math.pow(2, 32) | 0;
      wm(mm, Hm >>> 0, Um), wm(mm, dm, Um)
    }

    function mH(mm, Hm, Um) {
      rm[0] = Hm, Gm(mm, Sm[0], Um)
    }

    function HH(mm, Hm, Um) {
      gm[0] = Hm, Gm(mm, Sm[0], Um), Gm(mm, Sm[1], Um)
    }
    const UH = {
        int8: Wm,
        uint8: function(mm, Hm, Um) {
          mm[Um.offset++] = 255 & Hm
        },
        int16: Om,
        uint16: fm,
        int32: Gm,
        uint32: wm,
        int64: Ym,
        uint64: im,
        bigint64: function(mm, Hm, Um) {
          ym[0] = BigInt.asIntN(64, Hm), Gm(mm, Sm[0], Um), Gm(mm, Sm[1], Um)
        },
        biguint64: function(mm, Hm, Um) {
          ym[0] = BigInt.asIntN(64, Hm), Gm(mm, Sm[0], Um), Gm(mm, Sm[1], Um)
        },
        float32: mH,
        float64: HH,
        boolean: function(mm, Hm, Um) {
          mm[Um.offset++] = Hm ? 1 : 0
        },
        string: function(mm, Hm, Um) {
          Hm || (Hm = "");
          let dm = Em(Hm, "utf8"),
            xm = 0;
          if (dm < 32) mm[Um.offset++] = 160 | dm, xm = 1;
          else if (dm < 256) mm[Um.offset++] = 217, mm[Um.offset++] = dm, xm = 2;
          else if (dm < 65536) mm[Um.offset++] = 218, fm(mm, dm, Um), xm = 3;
          else {
            if (!(dm < 4294967296)) throw new Error("String too long");
            mm[Um.offset++] = 219, wm(mm, dm, Um), xm = 5
          }
          return Vm(mm, Hm, Um), xm + dm
        },
        number: function mm(Hm, Um, dm) {
          return isNaN(Um) ? mm(Hm, 0, dm) : isFinite(Um) ? Um !== (0 | Um) ? Math.abs(Um) <= 34028235e31 && (rm[0] = Um, Math.abs(Math.abs(rm[0]) - Math.abs(Um)) < 1e-4) ? (Hm[dm.offset++] = 202, mH(Hm, Um, dm), 5) : (Hm[dm.offset++] = 203, HH(Hm, Um, dm), 9) : Um >= 0 ? Um < 128 ? (Hm[dm.offset++] = 255 & Um, 1) : Um < 256 ? (Hm[dm.offset++] = 204, Hm[dm.offset++] = 255 & Um, 2) : Um < 65536 ? (Hm[dm.offset++] = 205, fm(Hm, Um, dm), 3) : Um < 4294967296 ? (Hm[dm.offset++] = 206, wm(Hm, Um, dm), 5) : (Hm[dm.offset++] = 207, im(Hm, Um, dm), 9) : Um >= -32 ? (Hm[dm.offset++] = 224 | Um + 32, 1) : Um >= -128 ? (Hm[dm.offset++] = 208, Wm(Hm, Um, dm), 2) : Um >= -32768 ? (Hm[dm.offset++] = 209, Om(Hm, Um, dm), 3) : Um >= -2147483648 ? (Hm[dm.offset++] = 210, Gm(Hm, Um, dm), 5) : (Hm[dm.offset++] = 211, Ym(Hm, Um, dm), 9) : mm(Hm, Um > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, dm)
        },
        utf8Write: Vm,
        utf8Length: Em
      },
      dH = new ArrayBuffer(8),
      xH = new Int32Array(dH),
      AH = new Float32Array(dH),
      DH = new Float64Array(dH),
      BH = new BigUint64Array(dH),
      PH = new BigInt64Array(dH);

    function LH(mm, Hm, Um) {
      Um > mm.length - Hm.offset && (Um = mm.length - Hm.offset);
      for (var dm = "", xm = 0, Am = Hm.offset, Dm = Hm.offset + Um; Am < Dm; Am++) {
        var Bm = mm[Am];
        if (0 !== (128 & Bm))
          if (192 !== (224 & Bm))
            if (224 !== (240 & Bm)) {
              if (240 !== (248 & Bm)) {
                console.error("decode.utf8Read(): Invalid byte " + Bm + " at offset " + Am + ". Skip to end of string: " + (Hm.offset + Um));
                break
              }(xm = (7 & Bm) << 18 | (63 & mm[++Am]) << 12 | (63 & mm[++Am]) << 6 | 63 & mm[++Am]) >= 65536 ? (xm -= 65536, dm += String.fromCharCode(55296 + (xm >>> 10), 56320 + (1023 & xm))) : dm += String.fromCharCode(xm)
            } else dm += String.fromCharCode((15 & Bm) << 12 | (63 & mm[++Am]) << 6 | 63 & mm[++Am]);
        else dm += String.fromCharCode((31 & Bm) << 6 | 63 & mm[++Am]);
        else dm += String.fromCharCode(Bm)
      }
      return Hm.offset += Um, dm
    }

    function FH(mm, Hm) {
      return hH(mm, Hm) << 24 >> 24
    }

    function hH(mm, Hm) {
      return mm[Hm.offset++]
    }

    function bH(mm, Hm) {
      return aH(mm, Hm) << 16 >> 16
    }

    function aH(mm, Hm) {
      return mm[Hm.offset++] | mm[Hm.offset++] << 8
    }

    function kH(mm, Hm) {
      return mm[Hm.offset++] | mm[Hm.offset++] << 8 | mm[Hm.offset++] << 16 | mm[Hm.offset++] << 24
    }

    function RH(mm, Hm) {
      return kH(mm, Hm) >>> 0
    }

    function lH(mm, Hm) {
      return xH[0] = kH(mm, Hm), AH[0]
    }

    function IH(mm, Hm) {
      return xH[0] = kH(mm, Hm), xH[1] = kH(mm, Hm), DH[0]
    }

    function NH(mm, Hm) {
      const Um = RH(mm, Hm);
      return kH(mm, Hm) * Math.pow(2, 32) + Um
    }

    function sH(mm, Hm) {
      const Um = RH(mm, Hm);
      return RH(mm, Hm) * Math.pow(2, 32) + Um
    }
    const pH = {
        utf8Read: LH,
        int8: FH,
        uint8: hH,
        int16: bH,
        uint16: aH,
        int32: kH,
        uint32: RH,
        float32: lH,
        float64: IH,
        int64: NH,
        uint64: sH,
        bigint64: function(mm, Hm) {
          return xH[0] = kH(mm, Hm), xH[1] = kH(mm, Hm), PH[0]
        },
        biguint64: function(mm, Hm) {
          return xH[0] = kH(mm, Hm), xH[1] = kH(mm, Hm), BH[0]
        },
        boolean: function(mm, Hm) {
          return hH(mm, Hm) > 0
        },
        string: function(mm, Hm) {
          const Um = mm[Hm.offset++];
          let dm;
          return Um < 192 ? dm = 31 & Um : 217 === Um ? dm = hH(mm, Hm) : 218 === Um ? dm = aH(mm, Hm) : 219 === Um && (dm = RH(mm, Hm)), LH(mm, Hm, dm)
        },
        number: function(mm, Hm) {
          const Um = mm[Hm.offset++];
          return Um < 128 ? Um : 202 === Um ? lH(mm, Hm) : 203 === Um ? IH(mm, Hm) : 204 === Um ? hH(mm, Hm) : 205 === Um ? aH(mm, Hm) : 206 === Um ? RH(mm, Hm) : 207 === Um ? sH(mm, Hm) : 208 === Um ? FH(mm, Hm) : 209 === Um ? bH(mm, Hm) : 210 === Um ? kH(mm, Hm) : 211 === Um ? NH(mm, Hm) : Um > 223 ? -1 * (255 - Um + 1) : void 0
        },
        stringCheck: function(mm, Hm) {
          const Um = mm[Hm.offset];
          return Um < 192 && Um > 160 || 217 === Um || 218 === Um || 219 === Um
        }
      },
      MH = {},
      KH = new Map;

    function QH(mm, Hm) {
      Hm.constructor && (Object.prototype.hasOwnProperty.call(Hm, "constructor") && null == Hm.constructor[Symbol.metadata] && Am(Hm.constructor), KH.set(Hm.constructor, mm), MH[mm] = Hm), Hm.encode && (UH[mm] = Hm.encode), Hm.decode && (pH[mm] = Hm.decode)
    }

    function qH(mm) {
      for (const Hm in mm) QH(Hm, mm[Hm]);
      return mm => Kd(mm)
    }
    const cH = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function vH() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function XH(mm) {
      return mm._stream ??= vH()
    }

    function tH(mm, Hm, Um) {
      0 === Hm.activeViews.size && XH(mm).broadcastPending.add(Um)
    }

    function jH(mm, Hm, Um, dm) {
      const Am = mm._stream;
      if (void 0 === Am) return !0;
      let Dm = !1;
      return Am.broadcastPending.delete(dm) ? Dm = !0 : Am.sentBroadcast.delete(dm) && Am.broadcastDeletes.add(dm), Hm.forEachActiveView((mm => {
        const Hm = Am.pendingByView.get(mm.id);
        if (Hm?.has(dm)) return Hm.delete(dm), void(Dm = !0);
        const Bm = Am.sentByView.get(mm.id);
        if (Bm?.has(dm)) {
          Bm.delete(dm);
          let Hm = mm.changes.get(Um);
          void 0 === Hm && (Hm = new Map, mm.changes.set(Um, Hm)), Hm.set(dm, xm.DELETE)
        }
      })), Dm
    }

    function ZH(mm, Hm) {
      const Um = mm._stream?.pendingByView;
      if (void 0 === Um) return !1;
      for (const [dm, xm] of Um)
        if (xm.size > 0 && void 0 !== Hm.activeViews.get(dm)?.deref()) return !0;
      return !1
    }

    function CH(mm) {
      const Hm = mm._stream;
      return void 0 !== Hm && (Hm.broadcastPending.size > 0 || Hm.broadcastDeletes.size > 0)
    }

    function nH(mm, Hm, Um) {
      const dm = XH(mm);
      let xm = dm.pendingByView.get(Hm);
      void 0 === xm && (xm = new Set, dm.pendingByView.set(Hm, xm)), xm.add(Um)
    }

    function oH(mm, Hm) {
      const Um = mm._stream;
      void 0 !== Um && (Um.pendingByView.delete(Hm), Um.sentByView.delete(Hm), Um.priorityByView?.delete(Hm))
    }
    const zH = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function JH(mm) {
      if (null == mm || "object" !== typeof mm) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: Hm,
        max: Um
      } = mm;
      if ("number" !== typeof Hm || "number" !== typeof Um || !(Um > Hm) || !Number.isFinite(Hm) || !Number.isFinite(Um)) throw new Error(`t.quantized(): require finite min < max (got min=${Hm}, max=${Um}).`);
      const dm = mm.bits ?? 16;
      if (8 !== dm && 16 !== dm && 32 !== dm) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${dm}).`);
      const xm = mm.mode ?? "clamp";
      if ("clamp" !== xm && "wrap" !== xm) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(xm)}).`);
      const Am = "wrap" === xm,
        Dm = Math.pow(2, dm);
      return {
        min: Hm,
        max: Um,
        bits: dm,
        wrap: Am,
        wire: zH[dm],
        range: Um - Hm,
        span: Am ? Dm : Hm === -Um ? Dm - 2 : Dm - 1
      }
    }

    function uH(mm) {
      return null !== mm && "object" === typeof mm && void 0 !== mm.quantized
    }

    function TH(mm, Hm) {
      if (mm.wrap) {
        if (!Number.isFinite(Hm)) return 0;
        const Um = mm.range;
        let dm = (Hm - mm.min) % Um;
        dm < 0 && (dm += Um);
        const xm = mm.span;
        return Math.floor(dm / Um * xm + .5) % xm
      }
      if (Hm !== Hm) return 0;
      const Um = Hm < mm.min ? mm.min : Hm > mm.max ? mm.max : Hm;
      return Math.floor((Um - mm.min) / mm.range * mm.span + .5)
    }

    function eH(mm, Hm) {
      return mm.min + Hm / mm.span * mm.range
    }

    function SH(mm) {
      const Hm = UH[mm.wire];
      return (Um, dm, xm) => Hm(Um, TH(mm, dm), xm)
    }
    class rH {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(mm) {
        const Hm = Object.getPrototypeOf(mm);
        if (Hm !== Zd) {
          let Um = rH.inheritedTypes.get(Hm);
          Um || (Um = new Set, rH.inheritedTypes.set(Hm, Um)), Um.add(mm)
        }
      }
      static cache(mm) {
        let Hm = rH.cachedContexts.get(mm);
        return Hm || (Hm = new rH(mm), rH.cachedContexts.set(mm, Hm)), Hm
      }
      constructor(mm) {
        mm && this.discoverTypes(mm)
      }
      has(mm) {
        return this.schemas.has(mm)
      }
      get(mm) {
        return this.types[mm]
      }
      add(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(mm) && (this.types[Hm] = mm, null == mm[Symbol.metadata] && fH.initialize(mm), this.schemas.set(mm, Hm), !0)
      }
      getTypeId(mm) {
        return this.schemas.get(mm)
      }
      discoverTypes(mm) {
        if (!this.add(mm)) return;
        rH.inheritedTypes.get(mm)?.forEach((mm => {
          this.discoverTypes(mm)
        }));
        let Hm = mm;
        for (;
          (Hm = Object.getPrototypeOf(Hm)) && Hm !== Zd && Hm !== Function.prototype;) this.discoverTypes(Hm);
        const Um = mm[Symbol.metadata];
        (Um[jm] || Um[Jm]) && (this.hasFilters = !0);
        for (const dm in Um) {
          const mm = Um[dm].type;
          if ("string" !== typeof mm && !uH(mm))
            if ("function" === typeof mm) this.discoverTypes(mm);
            else {
              const Hm = Object.values(mm)[0];
              if ("string" === typeof Hm) continue;
              this.discoverTypes(Hm)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function gH(mm) {
      const Hm = EH(mm);
      return Hm ? {
        complexTypeKlass: MH[Hm],
        childType: mm[Hm]
      } : {
        complexTypeKlass: !1,
        childType: mm
      }
    }

    function yH(mm, Hm) {
      const Um = VH(mm),
        dm = EH(Um),
        xm = dm && EH(Um[dm]);
      if (xm) throw new Error(`${Hm?`${Hm}: `:""}@colyseus/schema: nested collections are not supported ("${dm}" of "${xm}"). Collections can only hold primitive types or Schema classes, wrap the inner ${xm} in a Schema class.`);
      return Um
    }

    function EH(mm) {
      return "object" === typeof mm && null !== mm ? Object.keys(mm).find((mm => void 0 !== MH[mm])) : void 0
    }

    function VH(mm) {
      if ("object" !== typeof mm || null === mm) return mm;
      if (Array.isArray(mm)) return {
        array: VH(mm[0])
      };
      const Hm = function(mm) {
        const Hm = Object.keys(mm),
          Um = Hm.filter((mm => /\d+/.test(mm)));
        if (Um.length > 0 && Um.length === Hm.length / 2 && mm[mm[Um[0]]] == Um[0]) return "number";
        if (Hm.length > 0 && Hm.every((Hm => mm[Hm] === Hm))) return "string"
      }(mm);
      if (Hm) return Hm;
      if (uH(mm)) return "string" === typeof mm.quantized.wire ? mm : {
        quantized: JH(mm.quantized)
      };
      if (void 0 !== mm.type) return VH(mm.type);
      const Um = EH(mm);
      return Um && (mm[Um] = VH(mm[Um])), mm
    }
    const WH = [tm, Cm, nm, om, zm, Jm, cm];

    function OH(mm, Hm, Um) {
      mm[Hm] || Object.defineProperty(mm, Hm, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), mm[Hm].push(Um)
    }
    const fH = {
        addField(mm, Hm, Um, dm, xm) {
          if (Hm >= 63) throw new Error(`Can't define field '${Um}'.\nSchema instances may only have up to 63 fields.`);
          mm[Hm] = Object.assign(mm[Hm] || {}, {
            type: dm,
            index: Hm,
            name: Um
          }), Object.defineProperty(mm, Qm, {
            value: mm[Qm] || {},
            enumerable: !1,
            configurable: !0
          }), mm[Qm][Um] = xm || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(mm, Xm, {
            value: Hm,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(mm, Um, {
            value: Hm,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof mm[Hm].type || uH(mm[Hm].type) || (void 0 === mm[tm] && Object.defineProperty(mm, tm, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), mm[tm].push(Hm));
          const Am = mm[Hm].type;
          if (Am && "object" === typeof Am && void 0 !== Am.stream) {
            if (void 0 !== Am.array) throw new Error(cH);
            mm[Hm].stream = !0, mm[Jm] || Object.defineProperty(mm, Jm, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), mm[Jm].includes(Hm) || mm[Jm].push(Hm);
            const xm = dm?.priority;
            "function" === typeof xm && fH.setStreamPriority(mm, Um, xm)
          }
        },
        setTag(mm, Hm, Um) {
          const dm = mm[Hm];
          if (mm[dm].tag = Um, mm[jm] || (Object.defineProperty(mm, jm, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(mm, Zm, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), mm[jm].push(dm), Um < 0) mm[Zm][Um] || (mm[Zm][Um] = []), mm[Zm][Um].push(dm);
          else
            for (let xm = Um; xm > 0; xm &= xm - 1) {
              const Hm = xm & -xm;
              mm[Zm][Hm] || (mm[Zm][Hm] = []), mm[Zm][Hm].push(dm)
            }
        },
        setUnreliable(mm, Hm) {
          const Um = mm[Hm];
          if ("string" !== typeof mm[Um].type) throw new Error(`@unreliable cannot be applied to ref-type field "${Hm}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          mm[Um].unreliable = !0, mm[Cm] || Object.defineProperty(mm, Cm, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), mm[Cm].push(Um)
        },
        setPatchOnly(mm, Hm) {
          const Um = mm[Hm];
          if (mm[Um].fullStateOnly) throw new Error(`field "${Hm}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          mm[Um].patchOnly = !0, OH(mm, nm, Um), OH(mm, om, Um)
        },
        setDeprecated(mm, Hm) {
          const Um = mm[Hm];
          mm[Um].deprecated = !0, OH(mm, om, Um), Object.defineProperty(mm, Um, {
            value: mm[Um],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(mm, Hm) {
          const Um = mm[Hm];
          if (mm[Um].patchOnly) throw new Error(`field "${Hm}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          mm[Um].fullStateOnly = !0, OH(mm, zm, Um)
        },
        setStream(mm, Hm) {
          const Um = mm[Hm];
          mm[Um].stream = !0, mm[Jm] || Object.defineProperty(mm, Jm, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), mm[Jm].push(Um)
        },
        setStreamPriority(mm, Hm, Um) {
          const dm = mm[Hm];
          mm[um] || Object.defineProperty(mm, um, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), mm[um][dm] = Um
        },
        getStreamPriority: (mm, Hm) => mm?.[um]?.[Hm],
        defineField(mm, Hm, Um, dm, xm) {
          const Am = yH(xm, `${mm.name}.${dm}`),
            {
              complexTypeKlass: Dm,
              childType: Bm
            } = gH(Am);
          fH.addField(Hm, Um, dm, Am, qd(dm, Um, Bm, Dm)), Hm[Qm][dm] && Object.defineProperty(mm.prototype, dm, Hm[Qm][dm]), ("string" === typeof Am || uH(Am)) && (Hm[cm] || Object.defineProperty(Hm, cm, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), Hm[cm][Um] = "string" === typeof Am ? UH[Am] : SH(Am.quantized))
        },
        setFields(mm, Hm) {
          const Um = mm.prototype.constructor;
          rH.register(Um);
          const dm = Object.getPrototypeOf(Um),
            xm = dm && dm[Symbol.metadata],
            Am = fH.initialize(Um);
          Um[Pm] || (Um[Pm] = Zd[Pm]), Um[Lm] || (Um[Lm] = Zd[Lm]), Um[Fm] || (Um[Fm] = Zd[Fm]), Um.prototype.toJSON || (Um.prototype.toJSON = Zd.prototype.toJSON);
          let Dm = Am[Xm] ?? (xm && xm[Xm]) ?? -1;
          Dm++, Am[cm] || Object.defineProperty(Am, cm, {
            value: xm?.[cm] ? [...xm[cm]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const Bm in Hm) {
            if (void 0 !== Am[Bm]) throw new Error(`@colyseus/schema: Duplicate '${Bm}' definition on '${Um.name||"(anonymous)"}'.`);
            fH.defineField(Um, Am, Dm, Bm, Hm[Bm]), Dm++
          }
          return mm
        },
        isDeprecated: (mm, Hm) => !0 === mm[Hm].deprecated,
        initialize(mm) {
          const Hm = Object.getPrototypeOf(mm),
            Um = Hm[Symbol.metadata];
          let dm = mm[Symbol.metadata] ?? Object.create(null);
          if (Hm !== Zd && dm === Um && (dm = Object.create(null), Um)) {
            Object.setPrototypeOf(dm, Um), Object.defineProperty(dm, Xm, {
              value: Um[Xm],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== Um[jm] && (Object.defineProperty(dm, jm, {
              value: [...Um[jm]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(dm, Zm, {
              value: {
                ...Um[Zm]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const mm of WH) {
              const Hm = Um[mm];
              void 0 !== Hm && Object.defineProperty(dm, mm, {
                value: [...Hm],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(dm, Qm, {
              value: {
                ...Um[Qm]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(mm, Symbol.metadata, {
            value: dm,
            writable: !1,
            configurable: !0
          }), dm
        },
        isValidInstance: mm => mm.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(mm.constructor[Symbol.metadata], Xm),
        getFields(mm) {
          const Hm = mm[Symbol.metadata],
            Um = {};
          for (let dm = 0; dm <= Hm[Xm]; dm++) Um[Hm[dm].name] = Hm[dm].type;
          return Um
        },
        hasViewTagAtIndex: (mm, Hm) => mm?.[jm]?.includes(Hm),
        hasUnreliableAtIndex: (mm, Hm) => mm?.[Cm]?.includes(Hm),
        hasPatchOnlyAtIndex: (mm, Hm) => mm?.[nm]?.includes(Hm),
        hasFullStateOnlyAtIndex: (mm, Hm) => mm?.[zm]?.includes(Hm),
        hasStreamAtIndex: (mm, Hm) => mm?.[Jm]?.includes(Hm)
      },
      GH = (mm, Hm, Um) => mm(Hm, Um);
    class wH {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(mm) {
        this.ops = new Uint8Array(Math.max(mm + 1, 1))
      }
      record(mm, Hm) {
        const Um = this.ops[mm];
        0 === Um ? this.ops[mm] = Hm : (Um === xm.DELETE || Um === xm.ADD && Hm === xm.DELETE_AND_ADD) && (this.ops[mm] = xm.DELETE_AND_ADD), mm < 32 ? this.dirtyLow |= 1 << mm : this.dirtyHigh |= 1 << mm - 32
      }
      recordDelete(mm, Hm) {
        this.ops[mm] = Hm, mm < 32 ? this.dirtyLow |= 1 << mm : this.dirtyHigh |= 1 << mm - 32
      }
      recordRaw(mm, Hm) {
        this.record(mm, Hm)
      }
      operationAt(mm) {
        const Hm = this.ops[mm];
        return 0 === Hm ? void 0 : Hm
      }
      setOperationAt(mm, Hm) {
        this.ops[mm] = Hm
      }
      forEach(mm) {
        this.forEachWithCtx(mm, GH)
      }
      forEachWithCtx(mm, Hm) {
        let Um = this.dirtyLow,
          dm = this.dirtyHigh;
        const xm = this.ops;
        for (; 0 !== Um;) {
          const dm = Um & -Um,
            Am = 31 - Math.clz32(dm);
          Um ^= dm, Hm(mm, Am, xm[Am])
        }
        for (; 0 !== dm;) {
          const Um = dm & -dm,
            Am = 31 - Math.clz32(Um) + 32;
          dm ^= Um, Hm(mm, Am, xm[Am])
        }
      }
      size() {
        return iH(this.dirtyLow) + iH(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class YH {
      rC = new Map;
      pureOps = [];
      record(mm, Hm) {
        const Um = this.rC.get(mm);
        void 0 === Um ? this.rC.set(mm, Hm) : (Um === xm.DELETE || Um === xm.ADD && Hm === xm.DELETE_AND_ADD) && this.rC.set(mm, xm.DELETE_AND_ADD)
      }
      recordDelete(mm, Hm) {
        this.rC.set(mm, Hm)
      }
      recordRaw(mm, Hm) {
        this.rC.set(mm, Hm)
      }
      recordPure(mm) {
        this.pureOps.push([this.rC.size, mm])
      }
      operationAt(mm) {
        return this.rC.get(mm)
      }
      setOperationAt(mm, Hm) {
        this.rC.has(mm) && this.rC.set(mm, Hm)
      }
      forEach(mm) {
        this.forEachWithCtx(mm, GH)
      }
      forEachWithCtx(mm, Hm) {
        const Um = this.pureOps;
        if (Um.length > 0) {
          let dm = 0,
            xm = 0;
          for (const [Am, Dm] of this.rC) {
            for (; dm < Um.length && Um[dm][0] <= xm;) {
              const xm = Um[dm++][1];
              Hm(mm, -xm, xm)
            }
            Hm(mm, Am, Dm), xm++
          }
          for (; dm < Um.length;) {
            const xm = Um[dm++][1];
            Hm(mm, -xm, xm)
          }
        } else
          for (const [dm, xm] of this.rC) Hm(mm, dm, xm)
      }
      size() {
        return this.rC.size + this.pureOps.length
      }
      has() {
        return this.rC.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.rC.clear(), this.pureOps.length = 0
      }
      shift(mm) {
        const Hm = new Map;
        for (const [Um, dm] of this.rC) Hm.set(Um + mm, dm);
        this.rC = Hm
      }
    }

    function iH(mm) {
      return 16843009 * ((mm = (858993459 & (mm -= mm >>> 1 & 1431655765)) + (mm >>> 2 & 858993459)) + (mm >>> 4) & 252645135) >>> 24
    }

    function mU(mm) {
      if (void 0 === mm) return 0;
      let Hm = 0;
      for (let Um = 0, dm = mm.length; Um < dm; Um++) {
        const dm = mm[Um];
        dm < 32 && (Hm |= 1 << dm)
      }
      return Hm
    }

    function HU(mm) {
      const Hm = mm.constructor;
      if (Object.prototype.hasOwnProperty.call(Hm, qm)) return Hm[qm];
      const Um = Hm[Symbol.metadata],
        dm = fH.isValidInstance(mm),
        xm = (Um?.[jm]?.length ?? 0) > 0,
        Am = function(mm) {
          const Hm = [],
            Um = [],
            dm = [],
            xm = [],
            Am = mm?.[Xm];
          if (void 0 === Am) return {
            names: Hm,
            types: Um,
            tags: dm,
            encoders: xm
          };
          const Dm = mm[cm];
          for (let Bm = 0; Bm <= Am; Bm++) {
            const Am = mm[Bm];
            void 0 !== Am ? (Hm[Bm] = Am.name, Um[Bm] = Am.type, dm[Bm] = Am.tag, xm[Bm] = Dm?.[Bm]) : (Hm[Bm] = void 0, Um[Bm] = void 0, dm[Bm] = void 0, xm[Bm] = void 0)
          }
          return {
            names: Hm,
            types: Um,
            tags: dm,
            encoders: xm
          }
        }(Um),
        Dm = dm && !xm ? void 0 : Hm[hm],
        Bm = {
          encoder: Hm[Lm],
          filter: Dm,
          metadata: Um,
          isSchema: dm,
          filterBitmask: dm ? mU(Um?.[jm]) : 0,
          hasAnyFullStateOnly: (Um?.[zm]?.length ?? 0) > 0,
          hasAnyUnreliable: (Um?.[Cm]?.length ?? 0) > 0,
          hasAnyStream: (Um?.[Jm]?.length ?? 0) > 0,
          hasAnyView: xm,
          fullStateOnlyBitmask: mU(Um?.[zm]),
          unreliableBitmask: mU(Um?.[Cm]),
          streamBitmask: mU(Um?.[Jm]),
          names: Am.names,
          types: Am.types,
          tags: Am.tags,
          encoders: Am.encoders
        };
      return Object.defineProperty(Hm, qm, {
        value: Bm,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), Bm
    }

    function UU(mm, Hm) {
      if (void 0 !== mm.parentRef && Hm(mm.parentRef, mm._parentIndex)) return !0;
      for (let Um = mm.extraParents; void 0 !== Um; Um = Um.next)
        if (Hm(Um.ref, Um.index)) return !0;
      return !1
    }
    const dU = (mm, Hm) => {
        mm.isFieldUnreliable(Hm) ? mm.ensureUnreliableRecorder().record(Hm, xm.ADD) : mm.record(Hm, xm.ADD)
      },
      xU = (mm, Hm) => mm(Hm);

    function AU(mm, Hm, Um) {
      const dm = mm.refTarget;
      if (void 0 !== dm[lm]) {
        if (mm.isPatchOnly) return;
        if (Array.isArray(dm.items)) {
          const mm = dm.items;
          for (let dm = 0, xm = mm.length; dm < xm; dm++) void 0 !== mm[dm] && Um(Hm, dm)
        } else if (void 0 !== dm.journal)
          for (const [mm, xm] of dm.journal.keyByIndex) dm.$items.has(xm) && Um(Hm, mm);
        else if (void 0 !== dm.$items)
          for (const mm of dm.$items.keys()) Um(Hm, mm)
      } else {
        const xm = mm.metadata;
        if (!xm) return;
        const Am = xm[Xm] ?? -1,
          Dm = xm[om],
          Bm = mm.encDescriptor.names;
        for (let mm = 0; mm <= Am; mm++) {
          const xm = Bm[mm];
          if (void 0 === xm) continue;
          if (Dm && Dm.includes(mm)) continue;
          const Am = dm[xm];
          void 0 !== Am && null !== Am && Um(Hm, mm)
        }
      }
    }

    function DU(mm, Hm, Um, dm) {
      ! function(mm, Hm, Um) {
        if (!Hm) return;
        const dm = Hm[Rm],
          xm = !dm._isSchema;
        let Am;
        xm ? (Hm = dm.parent, Um = dm.parentIndex, Am = Hm?.[Rm].metadata) : Am = dm.metadata;
        const Dm = (Am?.[nm]?.includes(Um) ? cU : 0) | (Am?.[zm]?.includes(Um) ? vU : 0),
          Bm = dm.flags & jU | Dm,
          Pm = mm.flags;
        mm.flags = Pm | Bm;
        Bm & ~Pm & vU && (mm.reset(), mm.unreliableRecorder?.reset());
        const Lm = mm.root?.types;
        if (!Lm?.hasFilters) return;
        const Fm = Am?.[jm]?.includes(Um) ?? !1,
          hm = Am?.[Jm]?.includes(Um) ?? !1,
          bm = dm.isFiltered || Fm || hm;
        if (mm.isFiltered = bm, hm && !xm) {
          mm.isStreamCollection = !0;
          const Hm = XH(mm.ref);
          if (void 0 === Hm.priority) {
            const mm = fH.getStreamPriority(Am, Um);
            void 0 !== mm && (Hm.priority = mm)
          }
          mm.root?.registerStream(mm.ref)
        }
        if (bm) {
          const Hm = PU(mm);
          mm.isVisibilitySharedWithParent = dm.isFiltered && Hm && !hm && (!Fm || xm && Am[Um].tag !== ld)
        }
      }(mm, Hm, Um), mm.isFullStateOnly || (mm.has() && mm.root?.enqueueChangeTree(mm), mm.unreliableRecorder?.has() && mm.root?.enqueueUnreliable(mm), mm.has() || mm.unreliableRecorder?.has() || mm.root?.enqueueChangeTree(mm))
    }

    function BU(mm) {
      const Hm = mm.pendingFilterRefresh;
      for (let Um = 0; Um < Hm.length; Um++) {
        const mm = Hm[Um];
        0 !== (mm.flags & tU) && LU(mm)
      }
      Hm.length = 0
    }

    function PU(mm) {
      return mm._isSchema || "string" !== typeof mm.refTarget[lm]
    }

    function LU(mm) {
      mm.flags &= ~tU;
      const Hm = mm.root;
      if (void 0 === Hm || void 0 === mm.parentRef) return;
      const Um = PU(mm);
      let dm = kU(mm, mm.parentRef, mm._parentIndex, Um);
      for (let Am = mm.extraParents; void 0 !== Am && dm !== aU; Am = Am.next) dm |= kU(mm, Am.ref, Am.index, Um);
      if (0 === dm) return;
      mm.isVisibilitySharedWithParent = 0 !== (dm & bU);
      const xm = 0 === (dm & hU);
      xm !== mm.isFiltered && (mm.isFiltered = xm, xm || mm.isFullStateOnly || (mm.forEachLiveWithCtx(mm, dU), mm.has() && Hm.enqueueChangeTree(mm), mm.unreliableRecorder?.has() && Hm.enqueueUnreliable(mm)), mm.forEachChildWithCtx(mm, RU))
    }
    const FU = 1,
      hU = 2,
      bU = 4,
      aU = FU | hU | bU;

    function kU(mm, Hm, Um, dm) {
      const xm = Hm[Rm];
      if (xm.root !== mm.root || ! function(mm, Hm, Um) {
          const dm = Hm.refTarget;
          if (Hm.isArray) {
            const Hm = dm.items,
              xm = Hm[Um];
            if (void 0 !== xm && xm[Rm] === mm) return !0;
            for (let Um = 0, dm = Hm.length; Um < dm; Um++) {
              const dm = Hm[Um];
              if (void 0 !== dm && dm[Rm] === mm) return !0
            }
            return !1
          }
          const xm = Hm.getValue(Um);
          return void 0 !== xm && xm[Rm] === mm
        }(mm, xm, Um)) return 0;
      xm.flags & tU && LU(xm);
      let Am = FU;
      if (xm._isSchema) {
        void 0 !== xm.encDescriptor.tags[Um] || xm.isFieldStream(Um) || (xm.isFiltered ? dm && (Am |= bU) : Am |= hU)
      } else if (xm.isFiltered) {
        if (dm && !xm.isStreamCollection) {
          const mm = xm.parent?.[Rm];
          (mm?._isSchema ? mm.encDescriptor.tags[xm.parentIndex] : void 0) !== ld && (Am |= bU)
        }
      } else Am |= hU;
      return Am
    }
    const RU = (mm, Hm, Um) => {
      LU(Hm)
    };

    function lU(mm, Hm, Um, dm) {
      if (mm.addParent(Hm, dm), !Um) return;
      const xm = Um.add(mm);
      Um !== mm.root && (mm.root = Um, DU(mm, Hm, dm));
      const Am = Hm?.[Rm];
      if (void 0 !== Am && void 0 !== Am.subscribedViews && void 0 !== Hm[lm] && function(mm, Hm, Um, dm) {
          const xm = mm.subscribedViews;
          if (void 0 === xm) return;
          const Am = mm.isStreamCollection,
            Dm = Am ? mm.ref : void 0,
            Bm = Am ? void 0 : Um[Rm];
          for (let Pm = 0, Lm = xm.length; Pm < Lm; Pm++) {
            let mm = xm[Pm];
            for (; 0 !== mm;) {
              const Um = mm & -mm;
              mm ^= Um;
              const Lm = 32 * Pm + (31 - Math.clz32(Um)),
                Fm = dm.activeViews.get(Lm),
                hm = Fm?.deref();
              void 0 !== hm ? Am ? nH(Dm, Lm, Hm) : void 0 !== Bm && hm.markVisible(Bm) : xm[Pm] &= ~Um
            }
          }
        }(Am, dm, mm.ref, Um), xm) {
        let Hm = pU[MU];
        void 0 === Hm && (Hm = {
          parentRef: void 0,
          root: void 0
        }, pU[MU] = Hm), Hm.parentRef = mm.ref, Hm.root = Um, MU++, NU(mm, Hm, KU), MU--
      }
    }

    function IU(mm, Hm, Um) {
      mm(Hm, Um)
    }

    function NU(mm, Hm, Um) {
      const dm = mm.refTarget;
      if (dm[lm]) {
        if ("string" !== typeof dm[lm]) {
          const mm = dm.items;
          if (void 0 !== mm)
            for (let dm = 0, xm = mm.length; dm < xm; dm++) {
              const xm = mm[dm];
              xm && Um(Hm, xm[Rm], dm)
            } else {
              const mm = dm.$items,
                xm = dm._collectionIndexes;
              for (const dm of mm.keys()) {
                const Am = mm.get(dm);
                Am && Um(Hm, Am[Rm], xm?.[dm] ?? dm)
              }
            }
        }
      } else {
        const xm = mm.metadata,
          Am = xm?.[tm];
        if (!Am) return;
        const Dm = mm.encDescriptor.names;
        for (let mm = 0, Bm = Am.length; mm < Bm; mm++) {
          const xm = Am[mm],
            Bm = dm[Dm[xm]];
          Bm && Um(Hm, Bm[Rm], xm)
        }
      }
    }

    function sU(mm, Hm, Um) {
      Hm.root !== mm ? Hm.setRoot(mm) : mm.add(Hm)
    }
    const pU = [];
    let MU = 0;

    function KU(mm, Hm, Um) {
      if (Hm.root === mm.root) return mm.root.add(Hm), void mm.root.moveNextToParent(Hm);
      Hm.setParent(mm.parentRef, mm.root, Um)
    }

    function QU(mm, Hm, Um) {
      const dm = (3 & Um) << 3;
      return Um < 4 ? mm >>> dm & 255 : Hm >>> dm & 255
    }
    const qU = (mm, Hm, Um) => mm(Hm, Um);
    const cU = 16,
      vU = 32,
      XU = 128,
      tU = 256,
      jU = cU | vU;
    class ZU {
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
      set isFiltered(mm) {
        this.flags = mm ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(mm) {
        this.flags = mm ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(mm) {
        this.flags = mm ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(mm) {
        this.flags = mm ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & cU)
      }
      set isPatchOnly(mm) {
        this.flags = mm ? this.flags | cU : this.flags & ~cU
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & vU)
      }
      set isFullStateOnly(mm) {
        this.flags = mm ? this.flags | vU : this.flags & ~vU
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(mm) {
        this.flags = mm ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & XU)
      }
      set needsRestage(mm) {
        this.flags = mm ? this.flags | XU : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new wH(this.metadata?.[Xm] ?? 0) : new YH), this.unreliableRecorder
      }
      isFieldUnreliable(mm) {
        const Hm = this.encDescriptor;
        return !!Hm.hasAnyUnreliable && (mm < 32 ? 0 !== (Hm.unreliableBitmask & 1 << mm) : fH.hasUnreliableAtIndex(this.metadata, mm))
      }
      isFieldFullStateOnly(mm) {
        if (this.isFullStateOnly) return !0;
        const Hm = this.encDescriptor;
        return !!Hm.hasAnyFullStateOnly && (mm < 32 ? 0 !== (Hm.fullStateOnlyBitmask & 1 << mm) : fH.hasFullStateOnlyAtIndex(this.metadata, mm))
      }
      isFieldStream(mm) {
        const Hm = this.encDescriptor;
        return !!Hm.hasAnyStream && (mm < 32 ? 0 !== (Hm.streamBitmask & 1 << mm) : fH.hasStreamAtIndex(this.metadata, mm))
      }
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm;
        this.ref = mm, this.refTarget = Hm;
        const Um = HU(mm);
        this.encDescriptor = Um, this.metadata = Um.metadata;
        const dm = Um.isSchema;
        if (this._isSchema = dm, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, dm) {
          const mm = this.metadata?.[Xm] ?? 0;
          mm > 7 && (this.ops = new Uint8Array(mm + 1))
        } else this.collDirty = new Map
      }
      _opAt(mm) {
        const Hm = this.ops;
        if (void 0 !== Hm) return Hm[mm];
        const Um = (3 & mm) << 3;
        return mm < 4 ? this.opsLow >>> Um & 255 : this.opsHigh >>> Um & 255
      }
      _opPut(mm, Hm) {
        const Um = this.ops;
        if (void 0 !== Um) return void(Um[mm] = Hm);
        const dm = (3 & mm) << 3,
          xm = ~(255 << dm);
        mm < 4 ? this.opsLow = this.opsLow & xm | Hm << dm : this.opsHigh = this.opsHigh & xm | Hm << dm
      }
      _markDirty(mm) {
        mm < 32 ? this.dirtyLow |= 1 << mm : this.dirtyHigh |= 1 << mm - 32
      }
      record(mm, Hm) {
        if (this._isSchema) {
          const Um = this._opAt(mm);
          0 === Um ? this._opPut(mm, Hm) : (Um === xm.DELETE || Um === xm.ADD && Hm === xm.DELETE_AND_ADD) && this._opPut(mm, xm.DELETE_AND_ADD), this._markDirty(mm)
        } else {
          const Um = this.collDirty,
            dm = Um.get(mm);
          let Am;
          Am = void 0 === dm ? Hm : dm === xm.DELETE || dm === xm.ADD && Hm === xm.DELETE_AND_ADD ? xm.DELETE_AND_ADD : dm, Um.set(mm, Am)
        }
      }
      recordDelete(mm, Hm) {
        this._isSchema ? (this._opPut(mm, Hm), this._markDirty(mm)) : this.collDirty.set(mm, Hm)
      }
      recordRaw(mm, Hm) {
        this._isSchema ? (this._opPut(mm, Hm), this._markDirty(mm)) : this.collDirty.set(mm, Hm)
      }
      recordPure(mm) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, mm])
      }
      operationAt(mm) {
        if (this._isSchema) {
          const Hm = this._opAt(mm);
          return 0 === Hm ? void 0 : Hm
        }
        return this.collDirty.get(mm)
      }
      setOperationAt(mm, Hm) {
        if (this._isSchema) this._opPut(mm, Hm);
        else {
          const Um = this.collDirty;
          Um.has(mm) && Um.set(mm, Hm)
        }
      }
      forEach(mm) {
        this.forEachWithCtx(mm, qU)
      }
      forEachWithCtx(mm, Hm) {
        if (this._isSchema) {
          let Um = this.dirtyLow,
            dm = this.dirtyHigh;
          const xm = this.ops;
          if (void 0 !== xm) {
            for (; 0 !== Um;) {
              const dm = Um & -Um,
                Am = 31 - Math.clz32(dm);
              Um ^= dm, Hm(mm, Am, xm[Am])
            }
            for (; 0 !== dm;) {
              const Um = dm & -dm,
                Am = 31 - Math.clz32(Um) + 32;
              dm ^= Um, Hm(mm, Am, xm[Am])
            }
          } else {
            const dm = this.opsLow,
              xm = this.opsHigh;
            for (; 0 !== Um;) {
              const Am = Um & -Um,
                Dm = 31 - Math.clz32(Am);
              Um ^= Am, Hm(mm, Dm, QU(dm, xm, Dm))
            }
          }
          return
        }
        const Um = this.collDirty,
          dm = this.collPureOps;
        if (void 0 !== dm && dm.length > 0) {
          let xm = 0,
            Am = 0;
          for (const [Dm, Bm] of Um) {
            for (; xm < dm.length && dm[xm][0] <= Am;) {
              const Um = dm[xm++][1];
              Hm(mm, -Um, Um)
            }
            Hm(mm, Dm, Bm), Am++
          }
          for (; xm < dm.length;) {
            const Um = dm[xm++][1];
            Hm(mm, -Um, Um)
          }
        } else
          for (const [xm, Am] of Um) Hm(mm, xm, Am)
      }
      size() {
        return this._isSchema ? iH(this.dirtyLow) + iH(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(mm, Hm) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const Um = this.collDirty,
          dm = new Map,
          Am = !this.paused && !this.isFullStateOnly;
        if (mm > 0)
          for (const [xm, Dm] of Um) xm < mm && dm.set(xm, Dm);
        if (Am)
          for (let Dm = 0; Dm < Hm; Dm++) dm.set(mm + Dm, xm.ADD);
        for (const [xm, Dm] of Um) xm >= mm && dm.set(xm + Hm, Dm);
        this.collDirty = dm, Am && this.root?.enqueueChangeTree(this)
      }
      removeAt(mm, Hm) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const Um = this.collDirty,
          dm = mm + Hm;
        let xm = !1;
        for (const Dm of Um.keys())
          if (Dm >= dm) {
            xm = !0;
            break
          } if (!xm) {
          for (let Hm = mm; Hm < dm; Hm++) Um.delete(Hm);
          return
        }
        const Am = new Map;
        for (const [Dm, Bm] of Um) Dm < mm ? Am.set(Dm, Bm) : Dm >= dm && Am.set(Dm - Hm, Bm);
        this.collDirty = Am
      }
      unshift(mm) {
        this.insertAt(0, mm)
      }
      setRoot(mm) {
        ! function(mm, Hm) {
          mm.root = Hm;
          const Um = Hm.add(mm);
          DU(mm, mm.parent, mm.parentIndex), Um && NU(mm, Hm, sU)
        }(this, mm)
      }
      setParent(mm, Hm, Um) {
        lU(this, mm, Hm, Um)
      }
      forEachChild(mm) {
        NU(this, mm, IU)
      }
      forEachChildWithCtx(mm, Hm) {
        NU(this, mm, Hm)
      }
      forEachLive(mm) {
        AU(this, mm, xU)
      }
      forEachLiveWithCtx(mm, Hm) {
        AU(this, mm, Hm)
      }
      operation(mm) {
        this.paused || this.isFullStateOnly || (this.recordPure(mm), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(mm, Hm, Um) {
        if (!this.paused && !this.isFieldFullStateOnly(mm)) {
          if (this.isFieldUnreliable(mm) && !this.isNew) {
            const dm = this.ensureUnreliableRecorder();
            return Um ? dm.recordRaw(mm, Hm) : dm.record(mm, Hm), void this.root?.enqueueUnreliable(this)
          }
          Um ? this.recordRaw(mm, Hm) : this.record(mm, Hm), this.root?.enqueueChangeTree(this)
        }
      }
      change(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xm.ADD;
        this._routeAndRecord(mm, Hm, !1)
      }
      indexedOperation(mm, Hm) {
        this._routeAndRecord(mm, Hm, !0)
      }
      getChange(mm) {
        return this.operationAt(mm)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(mm) {
        const Hm = this.paused;
        this.paused = !0;
        try {
          return mm()
        } finally {
          this.paused = Hm
        }
      }
      markDirty(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xm.ADD;
        const Um = this.paused;
        this.paused = !1;
        try {
          this.change(mm, Hm)
        } finally {
          this.paused = Um
        }
      }
      getValue(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[bm](mm, Hm)
      }
      delete(mm, Hm) {
        if (void 0 === mm) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${mm}'`)
          } catch (Px) {
            console.warn(Px)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(mm)) return this.getValue(mm);
        const Um = this.isFieldUnreliable(mm) && !this.isNew;
        Um ? this.ensureUnreliableRecorder().recordDelete(mm, Hm ?? xm.DELETE) : this.recordDelete(mm, Hm ?? xm.DELETE);
        const dm = this.getValue(mm);
        return dm && dm[Rm] && this.root?.remove(dm[Rm]), Um ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), dm
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[Nm]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[Nm]?.()
      }
      discard() {
        this._isSchema || this.refTarget[Nm]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const mm = mm => {
          if (mm < 0) return;
          const Hm = this.getValue(mm);
          Hm && Hm[Rm] && Hm[Rm].discardAll()
        };
        this.forEach(mm), this.unreliableRecorder?.forEach(mm), this.discard()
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
      addParent(mm, Hm) {
        ! function(mm, Hm, Um) {
          if (mm.parentRef) {
            if (mm.parentRef[Rm] === Hm[Rm]) return void(mm._parentIndex = Um);
            if (UU(mm, ((mm, Um) => mm[Rm] === Hm[Rm]))) return void(mm._parentIndex = Um)
          }
          void 0 === mm.parentRef ? (mm.parentRef = Hm, mm._parentIndex = Um) : (mm.extraParents = {
            ref: mm.parentRef,
            index: mm._parentIndex,
            next: mm.extraParents
          }, mm.parentRef = Hm, mm._parentIndex = Um)
        }(this, mm, Hm)
      }
      setParentIndex(mm, Hm) {
        ! function(mm, Hm, Um) {
          if (void 0 !== mm.extraParents)
            if (mm.parentRef[Rm] !== Hm[Rm]) {
              for (let dm = mm.extraParents; void 0 !== dm; dm = dm.next)
                if (dm.ref[Rm] === Hm[Rm]) return void(dm.index = Um)
            } else mm._parentIndex = Um;
          else mm._parentIndex = Um
        }(this, mm, Hm)
      }
      removeParent() {
        return function(mm, Hm) {
          if (mm.parentRef && mm.parentRef[Rm] === Hm[Rm]) return mm.extraParents ? (mm.parentRef = mm.extraParents.ref, mm._parentIndex = mm.extraParents.index, mm.extraParents = mm.extraParents.next) : (mm.parentRef = void 0, mm._parentIndex = void 0), !0;
          let Um = mm.extraParents,
            dm = null;
          for (; Um;) {
            if (Um.ref[Rm] === Hm[Rm]) return dm ? dm.next = Um.next : mm.extraParents = Um.next, !0;
            dm = Um, Um = Um.next
          }
          return void 0 === mm.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(mm) {
        return function(mm, Hm) {
          if (void 0 !== mm.parentRef && Hm(mm.parentRef, mm._parentIndex)) return {
            ref: mm.parentRef,
            index: mm._parentIndex
          };
          for (let Um = mm.extraParents; void 0 !== Um; Um = Um.next)
            if (Hm(Um.ref, Um.index)) return {
              ref: Um.ref,
              index: Um.index
            }
        }(this, mm)
      }
      hasParent(mm) {
        return UU(this, mm)
      }
      indexInParent(mm) {
        return function(mm, Hm) {
          if (mm.parentRef && mm.parentRef[Rm] === Hm[Rm]) return mm._parentIndex;
          for (let Um = mm.extraParents; void 0 !== Um; Um = Um.next)
            if (Um.ref[Rm] === Hm[Rm]) return Um.index
        }(this, mm)
      }
      getAllParents() {
        return function(mm) {
          const Hm = [];
          mm.parentRef && Hm.push({
            ref: mm.parentRef,
            index: mm._parentIndex
          });
          let Um = mm.extraParents;
          for (; Um;) Hm.push({
            ref: Um.ref,
            index: Um.index
          }), Um = Um.next;
          return Hm
        }(this)
      }
    }
    class CU {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(mm) {
        this.ref = mm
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
      untracked(mm) {
        return mm()
      }
      markDirty() {}
      forEachChild(mm) {
        const Hm = this.ref;
        if (Hm[lm]) {
          if ("string" !== typeof Hm[lm])
            for (const [Um, dm] of Hm.entries()) dm && mm(dm[Rm], Hm._collectionIndexes?.[Um] ?? Um);
          return
        }
        const Um = Hm.constructor,
          dm = Um?.[Symbol.metadata];
        if (!dm) return;
        const xm = dm[tm] ?? [];
        for (let Am = 0; Am < xm.length; Am++) {
          const Um = xm[Am],
            Dm = Hm[dm[Um].name];
          Dm && mm(Dm[Rm], Um)
        }
      }
      forEachChildWithCtx(mm, Hm) {
        this.forEachChild(((Um, dm) => Hm(mm, Um, dm)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function nU(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm;
      var Um;
      Object.defineProperty(mm, Rm, {
        value: (Um = Hm, new CU(Um)),
        enumerable: !1,
        writable: !0
      })
    }

    function oU(mm, Hm, Um, dm, Am, Dm, Pm) {
      void 0 !== Pm ? Pm(Hm, dm, Dm) : "string" === typeof Um ? UH[Um]?.(Hm, dm, Dm) : null != Um[Symbol.metadata] ? (UH.number(Hm, dm[Bm], Dm), (Am & xm.ADD) === xm.ADD && mm.tryEncodeTypeId(Hm, Um, dm.constructor, Dm)) : UH.number(Hm, dm[Bm], Dm)
    }
    const zU = function(mm, Hm, Um, dm, Am, Dm, Bm, Pm) {
        if (Hm[Dm.offset++] = 255 & (dm | Am), Am === xm.DELETE) return;
        const Lm = Um.encDescriptor,
          Fm = Um.ref,
          hm = Fm[Mm][dm] ?? Fm[Lm.names[dm]];
        oU(mm, Hm, Lm.types[dm], hm, Am, Dm, Lm.encoders[dm])
      },
      JU = function(mm, Hm, Um, dm, Am, Dm) {
        if (Hm[Dm.offset++] = 255 & Am, UH.number(Hm, dm, Dm), Am === xm.DELETE) return;
        const Bm = Um.ref;
        if ((Am & xm.ADD) === xm.ADD) {
          const mm = Bm.$indexes.get(dm);
          UH.string(Hm, mm, Dm)
        }
        oU(mm, Hm, Bm[lm], Bm[bm](dm), Am, Dm)
      },
      uU = function(mm, Hm, Um, dm, Am, Dm) {
        if (Hm[Dm.offset++] = 255 & Am, UH.number(Hm, dm, Dm), Am === xm.DELETE) return;
        const Bm = Um.ref;
        oU(mm, Hm, Bm[lm], Bm[bm](dm), Am, Dm)
      },
      TU = function(mm, Hm, Um, dm, Am, Dm) {
        const Bm = Um.ref;
        (Am & xm.ADD) === xm.ADD && "function" === typeof Bm.set ? JU(mm, Hm, Um, dm, Am, Dm) : uU(mm, Hm, Um, dm, Am, Dm)
      },
      eU = function(mm, Hm, Um, dm, Am, Dm, Pm, Lm) {
        const Fm = Um.refTarget,
          hm = Fm[lm],
          am = "string" !== typeof hm;
        let km;
        if (Lm && Um.isFiltered && am) {
          const mm = Fm.tmpItems[dm];
          if (!mm) return;
          if (km = mm[Bm], Am === xm.DELETE) Am = xm.DELETE_BY_REFID;
          else if ((Am & xm.ADD) === xm.ADD) Am = xm.ADD_BY_REFID;
          else if ((Am & xm.MOVE) === xm.MOVE) return
        } else if (Am === xm.DELETE && am) {
          const mm = Fm.tmpItems[dm];
          if (!mm) return;
          km = mm[Bm], Am = xm.DELETE_BY_REFID
        } else km = dm;
        if (Hm[Dm.offset++] = 255 & Am, UH.number(Hm, km, Dm), Am === xm.DELETE || Am === xm.DELETE_BY_REFID) return;
        oU(mm, Hm, hm, Fm[bm](dm, Pm), Am, Dm)
      };

    function SU(mm, Hm, Um, dm, Am, Dm, Pm) {
      const Lm = mm.resyncVisited;
      let Fm = Lm.get(mm.currentRefId);
      if (void 0 === Fm && Lm.set(mm.currentRefId, Fm = new Set), Fm.add(dm), void 0 !== Am && Um === xm.ADD && Am !== Dm) {
        const Um = Am[Bm];
        void 0 !== Um && (mm.root.removeRef(Um), Pm?.push({
          ref: Hm,
          refId: mm.currentRefId,
          op: xm.DELETE,
          dynamicIndex: dm,
          value: void 0,
          previousValue: Am
        }))
      }
    }

    function rU(mm, Hm, Um, dm) {
      const xm = Hm[Bm];
      if (void 0 === xm || Um.has(xm)) return;
      Um.add(xm);
      const Am = Hm.constructor[Symbol.metadata],
        Dm = Am?.[tm];
      if (void 0 === Dm) return;
      const Pm = Am[nm];
      for (let Bm = 0; Bm < Dm.length; Bm++) {
        const xm = Dm[Bm];
        if (void 0 !== Pm && Pm.includes(xm)) continue;
        const Lm = Am[xm],
          Fm = Hm[Lm.name];
        Fm && (Zd.is(Lm.type) ? rU(mm, Fm, Um, dm) : gU(mm, Fm, Um, dm))
      }
    }

    function gU(mm, Hm, Um, dm) {
      const Am = Hm[Im] ?? Hm,
        Dm = Am[Bm];
      if (void 0 === Dm || Um.has(Dm)) return;
      Um.add(Dm);
      const Pm = mm.resyncVisited.get(Dm);
      if (void 0 === Pm) return;
      const Lm = mm.root;
      Am[km](Pm, ((mm, Um) => {
        dm?.push({
          ref: Hm,
          refId: Dm,
          op: xm.DELETE,
          dynamicIndex: Um,
          value: void 0,
          previousValue: mm
        });
        const Am = mm?.[Bm];
        void 0 !== Am && Lm.removeRef(Am)
      }), (Hm => {
        Zd.isSchema(Hm) && rU(mm, Hm, Um, dm)
      }))
    }
    const yU = 1,
      EU = 2,
      VU = 3,
      WU = 4,
      OU = 5;

    function fU(mm, Hm, Um, dm, Am, Dm, Pm, Lm, Fm) {
      const hm = mm.root;
      let bm;
      if ((Hm & xm.DELETE) === xm.DELETE) {
        const mm = Am?.[Bm];
        void 0 !== mm && hm.removeRef(mm), Hm !== xm.DELETE_AND_ADD && Um[am](dm), bm = void 0
      }
      if (Hm === xm.DELETE);
      else if ("string" === typeof Dm) bm = pH[Dm](Pm, Lm);
      else if (uH(Dm)) bm = function(mm, Hm, Um) {
        return eH(mm, (0, pH[mm.wire])(Hm, Um))
      }(Dm.quantized, Pm, Lm);
      else if (Zd.is(Dm)) {
        const Um = pH.number(Pm, Lm);
        if (bm = hm.refs.get(Um), (Hm & xm.ADD) === xm.ADD) {
          const dm = mm.getInstanceType(Pm, Lm, Dm);
          bm || (bm = mm.createInstanceOfType(dm)), hm.addRef(Um, bm, bm !== Am || Hm === xm.DELETE_AND_ADD && bm === Am)
        }
      } else {
        const Um = (km = Object.keys(Dm)[0], MH[km]),
          dm = pH.number(Pm, Lm);
        null !== mm.resyncVisited && function(mm, Hm) {
          const Um = mm.resyncVisited;
          Um.has(Hm) || Um.set(Hm, new Set)
        }(mm, dm);
        const am = hm.refs.has(dm) ? Am || hm.refs.get(dm) : Um.constructor.initializeForDecoder();
        if (bm = am.clone(!0), bm[lm] = Object.values(Dm)[0], Am) {
          let mm = Am[Bm];
          if (void 0 !== mm && dm !== mm) {
            (Hm & xm.DELETE) !== xm.DELETE && hm.removeRef(mm);
            const Um = Am.entries();
            let dm;
            for (;
              (dm = Um.next()) && !dm.done;) {
              const [Hm, Um] = dm.value;
              "object" === typeof Um && (mm = Um[Bm]), Fm?.push({
                ref: Am,
                refId: mm,
                op: xm.DELETE,
                field: Hm,
                value: void 0,
                previousValue: Um
              })
            }
          }
        }
        hm.addRef(dm, bm, am !== Am || Hm === xm.DELETE_AND_ADD && am === Am)
      }
      var km;
      return bm
    }
    const GU = function(mm, Hm, Um, dm, xm) {
        const Am = Hm[Um.offset++],
          Dm = dm.constructor[Symbol.metadata],
          Bm = Am >> 6 << 6,
          Pm = Am % (Bm || 255),
          Lm = Dm[Pm];
        if (void 0 === Lm) return console.warn("@colyseus/schema: field not defined at", {
          index: Pm,
          ref: dm.constructor.name,
          metadata: Dm
        }), -1;
        const Fm = !0 === Lm.deprecated,
          hm = Fm ? void 0 : dm[bm](Pm),
          am = fU(mm, Bm, dm, Pm, hm, Lm.type, Hm, Um, xm);
        Fm || (null !== am && void 0 !== am && (dm[Lm.name] = am), hm !== am && xm?.push({
          ref: dm,
          refId: mm.currentRefId,
          op: Bm,
          field: Lm.name,
          value: am,
          previousValue: hm
        }))
      },
      wU = function(mm, Hm, Um, dm, Am) {
        const Dm = dm[Im] ?? dm,
          Bm = Hm[Um.offset++];
        if (Bm === xm.CLEAR) return mm.removeChildRefs(Dm, Am), void Dm.clear();
        const Pm = pH.number(Hm, Um),
          Lm = Dm[lm],
          Fm = Dm.constructor.COLLECTION_KIND;
        let hm;
        (Bm & xm.ADD) === xm.ADD ? Fm === yU ? (hm = pH.string(Hm, Um), Dm.setIndex(Pm, hm)) : hm = Pm : hm = Dm.getIndex(Pm);
        const am = Dm[bm](Pm),
          km = fU(mm, Bm, dm, Pm, am, Lm, Hm, Um, Am);
        if (null !== mm.resyncVisited && SU(mm, dm, Bm, hm, am, km, Am), null !== km && void 0 !== km) switch (Fm) {
          case yU:
            Dm.$items.set(hm, km);
            break;
          case EU:
            Dm.$setAt(Pm, km, null !== mm.resyncVisited && Bm === xm.ADD ? xm.REPLACE : Bm);
            break;
          case VU:
          case WU:
          case OU:
            Dm.$items.has(Pm) || (Dm.$items.set(Pm, km), "number" === typeof Dm.$refId && Pm >= Dm.$refId && (Dm.$refId = Pm + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${Dm.constructor?.name} \u2014 item at index ${Pm} was not stored.`)
        }
        am !== km && Am?.push({
          ref: dm,
          refId: mm.currentRefId,
          op: Bm,
          dynamicIndex: hm,
          value: km,
          previousValue: am
        })
      },
      YU = function(mm, Hm, Um, dm, Am) {
        const Dm = dm[Im] ?? dm;
        let Bm, Pm = Hm[Um.offset++];
        if (Pm === xm.CLEAR) return mm.removeChildRefs(Dm, Am), void Dm.clear();
        if (Pm === xm.REVERSE) return void Dm.items.reverse();
        if (Pm === xm.DELETE_BY_REFID) {
          const Pm = pH.number(Hm, Um),
            Lm = mm.root.refs.get(Pm);
          if (void 0 === Lm) return;
          if (mm.root.removeRef(Pm), Bm = Dm.findIndex((mm => mm === Lm)), -1 === Bm) return;
          return Dm[am](Bm), void Am?.push({
            ref: dm,
            refId: mm.currentRefId,
            op: xm.DELETE,
            dynamicIndex: Bm,
            value: void 0,
            previousValue: Lm
          })
        }
        if (Pm === xm.ADD_BY_REFID) {
          const dm = pH.number(Hm, Um),
            xm = mm.root.refs.get(dm);
          xm && (Bm = Dm.findIndex((mm => mm === xm))), -1 !== Bm && void 0 !== Bm || (Bm = Dm.length)
        } else Bm = pH.number(Hm, Um);
        const Lm = Dm[lm];
        let Fm = Bm;
        const hm = Dm.items[Bm],
          bm = fU(mm, Pm, dm, Bm, hm, Lm, Hm, Um, Am);
        null !== mm.resyncVisited && SU(mm, dm, Pm, Bm, hm, bm, Am), null !== bm && void 0 !== bm && bm !== hm && Dm.$setAt(Bm, bm, null !== mm.resyncVisited && Pm === xm.ADD ? xm.REPLACE : Pm), hm !== bm && Am?.push({
          ref: dm,
          refId: mm.currentRefId,
          op: Pm,
          dynamicIndex: Fm,
          value: bm,
          previousValue: hm
        })
      };
    class iU extends Error {}

    function md(mm, Hm, Um, dm) {
      if (!(mm instanceof Hm)) throw new iU(`a '${Hm.name}' was expected, but '${mm&&mm.constructor.name}' was provided in ${Um.constructor.name}#${dm}`)
    }
    const Hd = (mm, Hm) => {
        const Um = mm.toString(),
          dm = Hm.toString();
        return Um < dm ? -1 : Um > dm ? 1 : 0
      },
      Ud = {
        get: (mm, Hm) => "symbol" === typeof Hm || isNaN(Hm) ? Reflect.get(mm, Hm) : mm.items[Hm],
        set: (mm, Hm, Um) => {
          if ("symbol" !== typeof Hm && !isNaN(Hm)) {
            if (void 0 === Um || null === Um) mm.$deleteAt(Hm);
            else {
              let dm;
              if (Um[Rm]) {
                md(Um, mm[lm], mm, Hm);
                const Am = mm.items[Hm];
                mm.isMovingItems ? (dm = mm.$wireIndex(Number(Hm)), void 0 !== Am ? Um[Rm].isNew ? mm[Rm].indexedOperation(dm, xm.MOVE_AND_ADD) : (mm[Rm].getChange(dm) & xm.DELETE) === xm.DELETE ? mm[Rm].indexedOperation(dm, xm.DELETE_AND_MOVE) : mm[Rm].indexedOperation(dm, xm.MOVE) : Um[Rm].isNew && mm[Rm].indexedOperation(dm, xm.ADD), Um[Rm].setParent(mm, mm[Rm].root, dm)) : dm = mm.$changeAt(Number(Hm), Um), void 0 !== Am && Am[Rm].root?.remove(Am[Rm])
              } else dm = mm.$changeAt(Number(Hm), Um);
              mm.items[Hm] = Um, void 0 !== dm && (mm.tmpItems[dm] = Um)
            }
            return !0
          }
          return Reflect.set(mm, Hm, Um)
        },
        deleteProperty: (mm, Hm) => ("number" === typeof Hm ? mm.$deleteAt(Hm) : delete mm[Hm], !0),
        has: (mm, Hm) => "symbol" === typeof Hm || isNaN(Number(Hm)) ? Reflect.has(mm, Hm) : Reflect.has(mm.items, Hm)
      };
    class dd {
      [Rm];
      [Bm];
      [Im];
      [lm];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[Lm] = eU;
      static[Fm] = YU;
      static COLLECTION_KIND = EU;
      static[hm](mm, Hm, Um) {
        if (!Um) return !0;
        const dm = mm[Im] ?? mm;
        return "string" === typeof dm[lm] || Um.isChangeTreeVisible(dm.tmpItems[Hm]?.[Rm])
      }
      static is(mm) {
        return Array.isArray(mm) || void 0 !== mm.array
      }
      static from(mm) {
        return new dd(...Array.from(mm))
      }
      constructor() {
        this[lm] = void 0, this[Im] = this;
        const mm = new Proxy(this, Ud);
        return Object.defineProperty(this, Rm, {
          value: new ZU(mm, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), mm
      }
      static initializeForDecoder() {
        const mm = Object.create(dd.prototype);
        mm.items = [], mm.isMovingItems = !1, mm._needsCompaction = !1, mm[lm] = void 0, mm[Im] = mm;
        const Hm = new Proxy(mm, Ud);
        return nU(mm, Hm), Hm
      }
      set length(mm) {
        0 === mm ? this.clear() : mm < this.items.length ? this.splice(mm, this.length - mm) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[Rm].pause()
      }
      resumeTracking() {
        this[Rm].resume()
      }
      untracked(mm) {
        return this[Rm].untracked(mm)
      }
      get isTrackingPaused() {
        return this[Rm].paused
      }
      push() {
        const mm = this[Im],
          Hm = mm.items,
          Um = mm.tmpItems,
          dm = mm[Rm],
          Am = mm[lm];
        let Dm = Um.length;
        for (let Bm = 0, Pm = arguments.length; Bm < Pm; Bm++, Dm++) {
          const Pm = Bm < 0 || arguments.length <= Bm ? void 0 : arguments[Bm];
          if (void 0 === Pm || null === Pm) return;
          "object" === typeof Pm && Am && md(Pm, Am, mm, Bm), dm.indexedOperation(Dm, xm.ADD), Hm.push(Pm), Um.push(Pm), Pm[Rm]?.setParent(this, dm.root, Dm)
        }
        return Dm
      }
      pop() {
        const mm = this[Im],
          Hm = mm.tmpItems,
          Um = mm.deletedIndexes;
        let dm = -1;
        for (let Am = Hm.length - 1; Am >= 0; Am--)
          if (!0 !== Um[Am]) {
            dm = Am;
            break
          } if (dm < 0) return;
        const xm = mm.$isUnsentAdd(dm);
        return mm[Rm].delete(dm), xm ? mm.$cancelAdd(dm) : Um[dm] = !0, mm.items.pop()
      }
      at(mm) {
        return mm < 0 && (mm += this.length), this.items[mm]
      }
      $wireIndex(mm) {
        const Hm = this.deletedIndexes;
        if (0 === Hm.length) return mm;
        const Um = this.tmpItems;
        let dm = 0;
        for (let xm = 0; xm < Um.length; xm++)
          if (!0 !== Hm[xm]) {
            if (dm === mm) return xm;
            dm++
          } return Um.length + (mm - dm)
      }
      $isUnsentAdd(mm) {
        const Hm = this[Rm];
        return 0 === (576 & Hm.flags) && !Hm.paused && "string" !== typeof this[lm] && Hm.operationAt(mm) === xm.ADD
      }
      $cancelAdd(mm) {
        let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Um = this[Rm],
          dm = this.tmpItems[mm];
        this.tmpItems.splice(mm, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(mm, 1), Um.removeAt(mm, 1);
        const xm = dm?.[Rm];
        void 0 !== xm && void 0 === xm.root && xm.removeParent(this), Hm && this.$reindexChildren(mm)
      }
      $reindexChildren(mm, Hm) {
        if (!this[Rm].hasFilteredFields) return;
        if ("string" === typeof this[lm]) return;
        const Um = this.tmpItems,
          dm = Um.length;
        if (void 0 !== Hm)
          for (; mm < dm && Um[mm] === Hm[mm];) mm++;
        for (let xm = mm; xm < dm; xm++) Um[xm]?.[Rm]?.setParentIndex(this, xm)
      }
      $changeAt(mm, Hm) {
        if (void 0 === Hm || null === Hm) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[mm] === Hm) return;
        const Um = void 0 !== this.items[mm] ? "object" === typeof Hm ? xm.DELETE_AND_ADD : xm.REPLACE : xm.ADD,
          dm = this.$wireIndex(mm),
          Am = this[Rm];
        return Am.change(dm, Um), Hm[Rm]?.setParent(this, Am.root, dm), dm
      }
      $deleteAt(mm, Hm) {
        this[Rm].delete(this.$wireIndex(mm), Hm)
      }
      $setAt(mm, Hm, Um) {
        Um === xm.ADD && void 0 !== this.items[mm] ? this.items.splice(mm, 0, Hm) : Um === xm.DELETE_AND_MOVE ? (this.items.splice(mm, 1), this.items[mm] = Hm) : (mm > this.items.length && (this._needsCompaction = !0), this.items[mm] = Hm)
      }
      clear() {
        const mm = this[Im];
        if (0 === mm.items.length) return;
        const Hm = mm[Rm];
        Hm.forEachChild(((mm, Um) => {
          Hm.root?.remove(mm)
        })), Hm.discard(), Hm.operation(xm.CLEAR), mm.items.length = 0, mm.tmpItems.length = 0
      } [sm]() {
        const mm = this[Im] ?? this,
          Hm = mm[Rm];
        if (Hm.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const Um = mm.items;
        for (let dm = 0; dm < Um.length; dm++) Um[dm]?.[sm]?.();
        mm.items.length = 0, mm.tmpItems.length = 0, mm.deletedIndexes.length = 0, Hm.recycle(), mm[Bm] = void 0
      }
      concat() {
        return new dd(...this.items.concat(...arguments))
      }
      join(mm) {
        return this.items.join(mm)
      }
      reverse() {
        const mm = this[Im],
          Hm = mm[Rm];
        if (Hm.has() || mm.deletedIndexes.length > 0) {
          const Hm = mm.items.slice().reverse();
          return this.clear(), this.push(...Hm), this
        }
        return Hm.operation(xm.REVERSE), mm.items.reverse(), mm.tmpItems.reverse(), mm.$reindexChildren(0), this
      }
      shift() {
        const mm = this[Im],
          Hm = mm.items;
        if (0 === Hm.length) return;
        const Um = mm[Rm],
          dm = mm.deletedIndexes;
        let Am = 0;
        for (; !0 === dm[Am];) Am++;
        const Dm = mm.$isUnsentAdd(Am);
        return Um.delete(Am, xm.DELETE), Dm ? mm.$cancelAdd(Am) : dm[Am] = !0, Hm.shift()
      }
      slice(mm, Hm) {
        const Um = new dd;
        return Um.push(...this.items.slice(mm, Hm)), Um
      }
      sort() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hd;
        const Hm = this[Im];
        Hm.isMovingItems = !0;
        const Um = Hm[Rm];
        return Hm.items.sort(mm).forEach(((mm, Hm) => Um.change(Hm, xm.REPLACE))), Hm.tmpItems.sort(mm), Hm.$reindexChildren(0), Hm.isMovingItems = !1, this
      }
      splice(mm, Hm) {
        const Um = this[Im],
          dm = Um[Rm],
          Am = Um.items,
          Dm = Um.tmpItems,
          Bm = Um.deletedIndexes,
          Pm = Am.length,
          Lm = Dm.length;
        for (var Fm = arguments.length, hm = new Array(Fm > 2 ? Fm - 2 : 0), bm = 2; bm < Fm; bm++) hm[bm - 2] = arguments[bm];
        const am = hm.length,
          km = [];
        for (let xm = 0; xm < Lm; xm++) !0 !== Bm[xm] && km.push(xm);
        let lm;
        if (Pm > mm) {
          void 0 === Hm && (Hm = Pm - mm);
          for (let Am = mm; Am < mm + Hm; Am++) {
            const mm = km[Am],
              Hm = Um.$isUnsentAdd(mm);
            dm.delete(mm, xm.DELETE), Hm ? (lm ??= []).push(mm) : Bm[mm] = !0
          }
        } else Hm = 0;
        if (am > 0) {
          const Am = km[mm] ?? Pm,
            Lm = Math.min(am, Hm);
          for (let mm = 0; mm < Lm; mm++) {
            const Hm = Am + mm;
            let Um;
            const Pm = void 0 !== lm ? lm.indexOf(Hm) : -1; - 1 !== Pm ? (lm.splice(Pm, 1), Um = xm.ADD) : Um = Bm[Hm] ? xm.DELETE_AND_ADD : xm.ADD, dm.indexedOperation(Hm, Um), Dm[Hm] = hm[mm], Bm[Hm] = !1, hm[mm][Rm]?.setParent(this, dm.root, Hm)
          }
          const Fm = am - Lm;
          if (Fm > 0) {
            const mm = Am + Lm;
            dm.insertAt(mm, Fm);
            for (let Hm = 0; Hm < Fm; Hm++) hm[Lm + Hm][Rm]?.setParent(this, dm.root, mm + Hm);
            Bm.length > 0 && Bm.splice(mm, 0, ...new Array(Fm).fill(!1)), Dm.splice(mm, 0, ...hm.slice(Lm)), Um.$reindexChildren(mm + Fm)
          }
        }
        if (void 0 !== lm && lm.length > 0) {
          for (let mm = lm.length - 1; mm >= 0; mm--) Um.$cancelAdd(lm[mm], !1);
          Um.$reindexChildren(lm[0])
        }
        return dm.root?.enqueueChangeTree(dm), Am.splice(mm, Hm, ...hm)
      }
      unshift() {
        const mm = this[Im],
          Hm = mm[Rm];
        Hm.unshift(arguments.length);
        for (let dm = 0; dm < arguments.length; dm++)(dm < 0 || arguments.length <= dm ? void 0 : arguments[dm])?.[Rm]?.setParent(this, Hm.root, dm);
        const Um = mm.deletedIndexes;
        return Um.length > 0 && Um.unshift(...new Array(arguments.length).fill(!1)), mm.tmpItems.unshift(...arguments), mm.$reindexChildren(arguments.length), mm.items.unshift(...arguments)
      }
      indexOf(mm, Hm) {
        return this.items.indexOf(mm, Hm)
      }
      lastIndexOf(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(mm, Hm)
      }
      every(mm, Hm) {
        return this.items.every(mm, Hm)
      }
      some(mm, Hm) {
        return this.items.some(mm, Hm)
      }
      forEach(mm, Hm) {
        return this.items.forEach(mm, Hm)
      }
      map(mm, Hm) {
        return this.items.map(mm, Hm)
      }
      filter(mm, Hm) {
        return this.items.filter(mm, Hm)
      }
      reduce(mm, Hm) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(mm, Hm) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(mm, Hm) {
        return this.items.find(mm, Hm)
      }
      findIndex(mm, Hm) {
        return this.items.findIndex(mm, Hm)
      }
      fill(mm, Hm, Um) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(mm, Hm, Um) {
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
        return dd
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
      includes(mm, Hm) {
        return this.items.includes(mm, Hm)
      }
      flatMap(mm, Hm) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(mm) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(mm, Hm) {
        const Um = this.items.slice();
        return mm < 0 && (mm += this.length), Um[mm] = Hm, new dd(...Um)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(mm) {
        return this.items.slice().sort(mm)
      }
      toSpliced(mm, Hm) {
        for (var Um = arguments.length, dm = new Array(Um > 2 ? Um - 2 : 0), xm = 2; xm < Um; xm++) dm[xm - 2] = arguments[xm];
        const Am = this.items.slice();
        return Am.splice.apply(Am, arguments), Am
      }
      shuffle() {
        return this.move((mm => {
          let Hm = this.items.length;
          for (; 0 != Hm;) {
            let mm = Math.floor(Math.random() * Hm);
            Hm--, [this[Hm], this[mm]] = [this[mm], this[Hm]]
          }
        }))
      }
      move(mm) {
        return this.isMovingItems = !0, mm(this), this.isMovingItems = !1, this
      } [bm](mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Um = this[Im] ?? this;
        return Hm || Um.deletedIndexes[mm] ? Um.items[mm] : Um.tmpItems[mm] || Um.items[mm]
      } [am](mm) {
        const Hm = this[Im] ?? this;
        Hm.items[mm] = void 0, Hm._needsCompaction = !0
      } [Nm]() {
        const mm = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, mm), this.deletedIndexes.length = 0)
      } [pm]() {
        const mm = this[Im] ?? this;
        mm._needsCompaction && (mm._needsCompaction = !1, mm.items = mm.items.filter((mm => void 0 !== mm)))
      } [km](mm, Hm, Um) {
        const dm = this[Im] ?? this,
          xm = dm.items;
        let Am = !1;
        for (let Dm = 0; Dm < xm.length; Dm++) {
          const Bm = xm[Dm];
          mm.has(Dm) ? Um(Bm) : (Am = !0, Hm(Bm, Dm), dm[am](Dm))
        }
        Am && dm[pm]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((mm => "function" === typeof mm.toJSON ? mm.toJSON() : mm))
      }
      clone(mm) {
        let Hm;
        return mm ? (Hm = new dd, Hm.push(...this.items)) : Hm = new dd(...this.map((mm => mm[Rm] ? mm.clone() : mm))), Hm
      }
    }
    QH("array", {
      constructor: dd
    });
    class xd {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(mm) {
        const Hm = this.indexByKey[mm];
        return void 0 === Hm ? void 0 : Hm
      }
      assign(mm) {
        const Hm = this.nextIndex++;
        return this.indexByKey[mm] = Hm, this.keyByIndex.set(Hm, mm), Hm
      }
      snapshot(mm, Hm) {
        (this.snapshots ??= new Map).set(mm, Hm)
      }
      forgetSnapshot(mm) {
        this.snapshots?.delete(mm)
      }
      snapshotAt(mm) {
        return this.snapshots?.get(mm)
      }
      setIndex(mm, Hm) {
        this.keyByIndex.set(mm, Hm), this.indexByKey[Hm] = mm
      }
      keyOf(mm) {
        return this.keyByIndex.get(mm)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [mm] of this.snapshots) {
            const Hm = this.keyByIndex.get(mm);
            void 0 !== Hm && (delete this.indexByKey[Hm], this.keyByIndex.delete(mm))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class Ad {
      [Rm];
      [Bm];
      childType;
      [lm];
      $items = new Map;
      journal = new xd;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(mm) {
        (this._stream ??= vH()).maxPerTick = mm
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(mm) {
        (this._stream ??= vH()).priority = mm
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[Lm] = JU;
      static[Fm] = wU;
      static COLLECTION_KIND = yU;
      static[hm](mm, Hm, Um) {
        if (!Um || "string" === typeof mm[lm]) return !0;
        const dm = mm[bm](Hm) ?? mm.journal.snapshotAt(Hm);
        return Um.isChangeTreeVisible(dm[Rm])
      }
      static is(mm) {
        return void 0 !== mm.map
      }
      constructor(mm) {
        if (Object.defineProperty(this, Rm, {
            value: new ZU(this),
            enumerable: !1,
            writable: !0
          }), this[lm] = void 0, mm)
          if (mm instanceof Map || mm instanceof Ad) mm.forEach(((mm, Hm) => this.set(Hm, mm)));
          else
            for (const Hm in mm) this.set(Hm, mm[Hm])
      }
      static initializeForDecoder() {
        const mm = Object.create(Ad.prototype);
        return mm.$items = new Map, mm.journal = new xd, mm[lm] = void 0, nU(mm), mm
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return Ad
      }
      set(mm, Hm) {
        if (void 0 === Hm || null === Hm) throw new Error(`MapSchema#set('${mm}', ${Hm}): trying to set ${Hm} value on '${mm}'.`);
        "object" === typeof Hm && this[lm] && md(Hm, this[lm], this, mm), mm = mm.toString();
        const Um = this[Rm],
          dm = void 0 !== Hm[Rm],
          Am = this.journal;
        let Dm, Bm = Am.indexOf(mm);
        if (void 0 !== Bm) {
          Dm = xm.REPLACE;
          const Um = this.$items.get(mm);
          if (Um === Hm) return;
          dm && (Dm = xm.DELETE_AND_ADD, void 0 !== Um && Um[Rm].root?.remove(Um[Rm])), void 0 !== Am.snapshotAt(Bm) && Am.forgetSnapshot(Bm)
        } else Bm = Am.assign(mm), Dm = xm.ADD;
        return this.$items.set(mm, Hm), Dm === xm.ADD && Um.isStreamCollection ? void 0 !== Um.root && tH(this, Um.root, Bm) : Um.change(Bm, Dm), dm && Hm[Rm].setParent(this, Um.root, Bm), this
      }
      get(mm) {
        return this.$items.get(mm)
      }
      getOrInsert(mm, Hm) {
        return this.$items.has(mm) ? this.$items.get(mm) : (this.set(mm, Hm), Hm)
      }
      getOrInsertComputed(mm, Hm) {
        if (this.$items.has(mm)) return this.$items.get(mm);
        const Um = Hm(mm);
        return this.set(mm, Um), Um
      }
      delete(mm) {
        if (!this.$items.has(mm)) return !1;
        const Hm = this.journal.indexOf(mm),
          Um = this.$items.get(mm),
          dm = this[Rm];
        if (dm.isStreamCollection) {
          const xm = dm.root;
          let Am = !1;
          return void 0 !== xm && (Am = jH(this, xm, this[Bm], Hm)), void 0 !== Um?.[Rm] && xm?.remove(Um[Rm]), this.$items.delete(mm), Am || this.journal.snapshot(Hm, Um), !0
        }
        return this.journal.snapshot(Hm, Um), dm.delete(Hm), this.$items.delete(mm)
      }
      clear() {
        const mm = this[Rm];
        mm.discard(), mm.forEachChild(((Hm, Um) => {
          mm.root?.remove(Hm)
        })), this.journal.reset(), this.$items.clear(), mm.operation(xm.CLEAR)
      } [sm]() {
        const mm = this[Rm];
        if (mm.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((mm => mm?.[sm]?.())), this.$items.clear(), this.journal.reset(), mm.recycle(), this[Bm] = void 0
      }
      has(mm) {
        return this.$items.has(mm)
      }
      forEach(mm) {
        this.$items.forEach(mm)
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
        this[Rm].pause()
      }
      resumeTracking() {
        this[Rm].resume()
      }
      untracked(mm) {
        return this[Rm].untracked(mm)
      }
      get isTrackingPaused() {
        return this[Rm].paused
      }
      setIndex(mm, Hm) {
        this.journal.setIndex(mm, Hm)
      }
      getIndex(mm) {
        return this.journal.keyOf(mm)
      } [bm](mm) {
        const Hm = this.journal.keyOf(mm);
        return void 0 !== Hm ? this.$items.get(Hm) : void 0
      } [am](mm) {
        const Hm = this.journal.keyOf(mm);
        void 0 !== Hm && (this.$items.delete(Hm), this.journal.keyByIndex.delete(mm))
      } [km](mm, Hm, Um) {
        let dm = null;
        if (this.$items.forEach(((xm, Am) => {
            mm.has(Am) ? Um(xm) : ((dm ??= new Set).add(Am), Hm(xm, Am))
          })), null !== dm) {
          dm.forEach((mm => {
            this.$items.delete(mm), delete this.journal.indexByKey[mm]
          }));
          const mm = [];
          this.journal.keyByIndex.forEach(((Hm, Um) => {
            dm.has(Hm) && mm.push(Um)
          }));
          for (let Hm = 0; Hm < mm.length; Hm++) this.journal.keyByIndex.delete(mm[Hm])
        }
      } [Nm]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(mm) {
        oH(this, mm)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (mm => {
          let [Hm, Um] = mm;
          return [Hm, "function" === typeof Um.toJSON ? Um.toJSON() : Um]
        })))
      }
      clone(mm) {
        let Hm;
        return mm ? Hm = Object.assign(new Ad, this) : (Hm = new Ad, this.forEach(((mm, Um) => {
          mm[Rm] ? Hm.set(Um, mm.clone()) : Hm.set(Um, mm)
        }))), Hm
      }
    }
    QH("map", {
      constructor: Ad
    });
    class Dd {
      [Rm];
      [Bm];
      [lm];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(mm) {
        (this._stream ??= vH()).maxPerTick = mm
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(mm) {
        (this._stream ??= vH()).priority = mm
      }
      static[Lm] = uU;
      static[Fm] = wU;
      static COLLECTION_KIND = WU;
      static[hm](mm, Hm, Um) {
        return !Um || "string" === typeof mm[lm] || Um.isChangeTreeVisible((mm[bm](Hm) ?? mm.deletedItems[Hm])[Rm])
      }
      static is(mm) {
        return void 0 !== mm.collection
      }
      constructor(mm) {
        Object.defineProperty(this, Rm, {
          value: new ZU(this),
          enumerable: !1,
          writable: !0
        }), this[lm] = void 0, mm && mm.forEach((mm => this.add(mm)))
      }
      static initializeForDecoder() {
        const mm = Object.create(Dd.prototype);
        return mm.$items = new Map, mm.deletedItems = {}, mm.$refId = 0, mm[lm] = void 0, nU(mm), mm
      }
      add(mm) {
        const Hm = this.$refId++,
          Um = this[Rm];
        return this.$items.set(Hm, mm), Um.isStreamCollection ? void 0 !== Um.root && tH(this, Um.root, Hm) : Um.change(Hm), void 0 !== mm[Rm] && mm[Rm].setParent(this, Um.root, Hm), Hm
      }
      at(mm) {
        const Hm = Array.from(this.$items.keys())[mm];
        return this.$items.get(Hm)
      }
      entries() {
        return this.$items.entries()
      }
      delete(mm) {
        const Hm = this.$items.entries();
        let Um, dm;
        for (;
          (dm = Hm.next()) && !dm.done;)
          if (mm === dm.value[1]) {
            Um = dm.value[0];
            break
          } if (void 0 === Um) return !1;
        const xm = this[Rm];
        if (xm.isStreamCollection) {
          const mm = xm.root,
            Hm = this.$items.get(Um);
          return void 0 !== mm && jH(this, mm, this[Bm], Um), void 0 !== Hm?.[Rm] && mm?.remove(Hm[Rm]), this.deletedItems[Um] = Hm, this.$items.delete(Um)
        }
        return this.deletedItems[Um] = xm.delete(Um), this.$items.delete(Um)
      }
      clear() {
        const mm = this[Rm];
        mm.discard(), mm.forEachChild(((Hm, Um) => {
          mm.root?.remove(Hm)
        })), this.$items.clear(), mm.operation(xm.CLEAR)
      } [sm]() {
        const mm = this[Rm];
        if (mm.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((mm => mm?.[sm]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, mm.recycle(), this[Bm] = void 0
      }
      has(mm) {
        return Array.from(this.$items.values()).some((Hm => Hm === mm))
      }
      forEach(mm) {
        this.$items.forEach(((Hm, Um, dm) => mm(Hm, Um, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Rm].pause()
      }
      resumeTracking() {
        this[Rm].resume()
      }
      untracked(mm) {
        return this[Rm].untracked(mm)
      }
      get isTrackingPaused() {
        return this[Rm].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(mm, Hm) {}
      getIndex(mm) {
        return mm
      } [bm](mm) {
        return this.$items.get(mm)
      } [am](mm) {
        this.$items.delete(mm)
      } [km](mm, Hm, Um) {
        let dm = null;
        if (this.$items.forEach(((xm, Am) => {
            mm.has(Am) ? Um(xm) : ((dm ??= []).push(Am), Hm(xm, Am))
          })), null !== dm)
          for (let xm = 0; xm < dm.length; xm++) this[am](dm[xm])
      } [Nm]() {
        for (const mm in this.deletedItems) delete this.deletedItems[mm]
      }
      _dropView(mm) {
        oH(this, mm)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const mm = [];
        return this.forEach(((Hm, Um) => {
          mm.push("function" === typeof Hm.toJSON ? Hm.toJSON() : Hm)
        })), mm
      }
      clone(mm) {
        let Hm;
        return mm ? Hm = Object.assign(new Dd, this) : (Hm = new Dd, this.forEach((mm => {
          mm[Rm] ? Hm.add(mm.clone()) : Hm.add(mm)
        }))), Hm
      }
    }
    QH("collection", {
      constructor: Dd
    });
    class Bd {
      [Rm];
      [Bm];
      [lm];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(mm) {
        (this._stream ??= vH()).maxPerTick = mm
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(mm) {
        (this._stream ??= vH()).priority = mm
      }
      static[Lm] = uU;
      static[Fm] = wU;
      static COLLECTION_KIND = VU;
      static[hm](mm, Hm, Um) {
        return !Um || "string" === typeof mm[lm] || Um.isVisible((mm[bm](Hm) ?? mm.deletedItems[Hm])[Rm])
      }
      static is(mm) {
        return void 0 !== mm.set
      }
      constructor(mm) {
        Object.defineProperty(this, Rm, {
          value: new ZU(this),
          enumerable: !1,
          writable: !0
        }), this[lm] = void 0, mm && mm.forEach((mm => this.add(mm)))
      }
      static initializeForDecoder() {
        const mm = Object.create(Bd.prototype);
        return mm.$items = new Map, mm.deletedItems = {}, mm.$refId = 0, mm[lm] = void 0, nU(mm), mm
      }
      add(mm) {
        if (this.has(mm)) return !1;
        const Hm = this.$refId++,
          Um = this[Rm];
        return this.$items.set(Hm, mm), Um.isStreamCollection ? void 0 !== Um.root && tH(this, Um.root, Hm) : Um.change(Hm, xm.ADD), void 0 !== mm[Rm] && mm[Rm].setParent(this, Um.root, Hm), Hm
      }
      entries() {
        return this.$items.entries()
      }
      delete(mm) {
        const Hm = this.$items.entries();
        let Um, dm;
        for (;
          (dm = Hm.next()) && !dm.done;)
          if (mm === dm.value[1]) {
            Um = dm.value[0];
            break
          } if (void 0 === Um) return !1;
        const xm = this[Rm];
        if (xm.isStreamCollection) {
          const mm = xm.root,
            Hm = this.$items.get(Um);
          return void 0 !== mm && jH(this, mm, this[Bm], Um), void 0 !== Hm?.[Rm] && mm?.remove(Hm[Rm]), this.deletedItems[Um] = Hm, this.$items.delete(Um)
        }
        return this.deletedItems[Um] = xm.delete(Um), this.$items.delete(Um)
      }
      clear() {
        const mm = this[Rm];
        mm.discard(), this.$items.clear(), mm.operation(xm.CLEAR)
      } [sm]() {
        const mm = this[Rm];
        if (mm.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((mm => mm?.[sm]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, mm.recycle(), this[Bm] = void 0
      }
      has(mm) {
        const Hm = this.$items.values();
        let Um, dm = !1;
        for (;
          (Um = Hm.next()) && !Um.done;)
          if (mm === Um.value) {
            dm = !0;
            break
          } return dm
      }
      forEach(mm) {
        this.$items.forEach(((Hm, Um, dm) => mm(Hm, Um, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Rm].pause()
      }
      resumeTracking() {
        this[Rm].resume()
      }
      untracked(mm) {
        return this[Rm].untracked(mm)
      }
      get isTrackingPaused() {
        return this[Rm].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(mm, Hm) {}
      getIndex(mm) {
        return mm
      } [bm](mm) {
        return this.$items.get(mm)
      } [am](mm) {
        this.$items.delete(mm)
      } [km](mm, Hm, Um) {
        let dm = null;
        if (this.$items.forEach(((xm, Am) => {
            mm.has(Am) ? Um(xm) : ((dm ??= []).push(Am), Hm(xm, Am))
          })), null !== dm)
          for (let xm = 0; xm < dm.length; xm++) this[am](dm[xm])
      } [Nm]() {
        for (const mm in this.deletedItems) delete this.deletedItems[mm]
      }
      _dropView(mm) {
        oH(this, mm)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const mm = [];
        return this.forEach(((Hm, Um) => {
          mm.push("function" === typeof Hm.toJSON ? Hm.toJSON() : Hm)
        })), mm
      }
      clone(mm) {
        let Hm;
        return mm ? Hm = Object.assign(new Bd, this) : (Hm = new Bd, this.forEach((mm => {
          mm[Rm] ? Hm.add(mm.clone()) : Hm.add(mm)
        }))), Hm
      }
    }
    QH("set", {
      constructor: Bd
    });
    class Pd {
      [Rm];
      [Bm];
      [lm];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(mm) {
        (this._stream ??= vH()).maxPerTick = mm
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(mm) {
        (this._stream ??= vH()).priority = mm
      }
      static $isStream = !0;
      static[Lm] = uU;
      static[Fm] = wU;
      static COLLECTION_KIND = OU;
      static[hm](mm, Hm, Um) {
        if (!Um) return !0;
        const dm = mm[bm](Hm);
        return void 0 !== dm && Um.isVisible(dm[Rm])
      }
      static is(mm) {
        return mm && void 0 !== mm.stream
      }
      constructor() {
        Object.defineProperty(this, Rm, {
          value: new ZU(this),
          enumerable: !1,
          writable: !0
        }), this[lm] = void 0
      }
      static initializeForDecoder() {
        const mm = Object.create(Pd.prototype);
        return mm.$items = new Map, mm.$nextPosition = 0, mm._itemIndex = new Map, mm[lm] = void 0, nU(mm), mm
      }
      add(mm) {
        if (this._itemIndex.has(mm)) return -1;
        const Hm = this.$nextPosition++;
        this.$items.set(Hm, mm), this._itemIndex.set(mm, Hm);
        const Um = this[Rm].root;
        return void 0 !== mm[Rm] && mm[Rm].setParent(this, Um, Hm), void 0 !== Um && tH(this, Um, Hm), Hm
      }
      remove(mm) {
        const Hm = this._itemIndex.get(mm);
        if (void 0 === Hm) return !1;
        this._itemIndex.delete(mm), this.$items.delete(Hm);
        const Um = this[Rm].root;
        return void 0 !== Um && (jH(this, Um, this[Bm], Hm), void 0 !== mm[Rm] && Um.remove(mm[Rm])), !0
      }
      has(mm) {
        return this._itemIndex.has(mm)
      }
      clear() {
        const mm = this[Rm].root;
        if (void 0 !== mm) {
          ! function(mm, Hm, Um) {
            const dm = mm._stream;
            if (void 0 !== dm) {
              dm.broadcastPending.clear();
              for (const mm of dm.sentBroadcast) dm.broadcastDeletes.add(mm);
              dm.sentBroadcast.clear(), Hm.forEachActiveView((mm => {
                dm.pendingByView.get(mm.id)?.clear();
                const Hm = dm.sentByView.get(mm.id);
                if (void 0 !== Hm && Hm.size > 0) {
                  let dm = mm.changes.get(Um);
                  void 0 === dm && (dm = new Map, mm.changes.set(Um, dm));
                  for (const mm of Hm) dm.set(mm, xm.DELETE);
                  Hm.clear()
                }
              }))
            }
          }(this, mm, this[Bm]);
          for (const Hm of this.$items.values()) void 0 !== Hm[Rm] && mm.remove(Hm[Rm])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(mm) {
        for (const [Hm, Um] of this.$items) mm(Um, Hm, this)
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
      setIndex(mm, Hm) {}
      getIndex(mm) {
        return mm
      } [bm](mm) {
        return this.$items.get(mm)
      } [am](mm) {
        const Hm = this.$items.get(mm);
        void 0 !== Hm && (this._itemIndex.delete(Hm), this.$items.delete(mm))
      } [km]() {} [Nm]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const mm = [];
        return this.forEach((Hm => {
          mm.push("function" === typeof Hm?.toJSON ? Hm.toJSON() : Hm)
        })), mm
      }
      clone(mm) {
        if (mm) {
          return Object.assign(new Pd, this)
        }
        const Hm = new Pd;
        return Hm.maxPerTick = this.maxPerTick, this.forEach((mm => {
          Hm.add("function" === typeof mm?.clone ? mm.clone() : mm)
        })), Hm
      }
      _dropView(mm) {
        oH(this, mm)
      }
      _unregister() {}
    }
    QH("stream", {
      constructor: Pd
    });
    class Ld {
      [Km] = !0;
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
      constructor(mm) {
        this._type = mm
      }
      default (mm) {
        return this._default = mm, this._hasDefault = !0, this
      }
      view(mm) {
        return this._view = mm ?? -1, this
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
        const mm = this._type;
        if (mm && "object" === typeof mm && void 0 !== mm.array) throw new Error(cH);
        return this._stream = !0, this
      }
      priority(mm) {
        return this._streamPriority = mm, this
      }
      deprecated() {
        let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = mm, this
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

    function Fd(mm) {
      return null != mm && !0 === mm[Km]
    }

    function hd(mm) {
      return () => new Ld(mm)
    }

    function bd(mm) {
      if (Fd(mm)) {
        const Hm = mm._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof Hm?`use the type name instead: t.array("${Hm}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return mm
    }

    function kd(mm) {
      return new Ld({
        quantized: JH(mm)
      })
    }
    const Rd = Object.freeze({
        string: hd("string"),
        number: hd("number"),
        boolean: hd("boolean"),
        int8: hd("int8"),
        uint8: hd("uint8"),
        int16: hd("int16"),
        uint16: hd("uint16"),
        int32: hd("int32"),
        uint32: hd("uint32"),
        int64: hd("int64"),
        uint64: hd("uint64"),
        float32: hd("float32"),
        float64: hd("float64"),
        bigint64: hd("bigint64"),
        biguint64: hd("biguint64"),
        ref: mm => new Ld(mm),
        array: mm => new Ld({
          array: bd(mm)
        }),
        map: mm => new Ld({
          map: bd(mm)
        }),
        set: mm => new Ld({
          set: bd(mm)
        }),
        collection: mm => new Ld({
          collection: bd(mm)
        }),
        stream: mm => {
          const Hm = new Ld({
            stream: bd(mm)
          });
          return Hm._stream = !0, Hm
        },
        quantized: kd,
        angle: mm => kd({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: mm?.bits ?? 16
        })
      }),
      ld = -1;

    function Id(mm) {
      return rH.register(mm), mm
    }

    function Nd() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ld;
      return function(Hm, Um) {
        const dm = fH.initialize(Hm.constructor);
        fH.setTag(dm, Um, mm)
      }
    }

    function sd(mm, Hm) {
      const Um = fH.initialize(mm.constructor);
      fH.setUnreliable(Um, Hm)
    }

    function pd(mm, Hm) {
      const Um = fH.initialize(mm.constructor);
      fH.setPatchOnly(Um, Hm)
    }

    function Md(mm, Hm) {
      const Um = fH.initialize(mm.constructor);
      fH.setFullStateOnly(Um, Hm)
    }

    function Kd(mm, Hm) {
      return function(Um, dm) {
        const xm = Um.constructor;
        if (!mm) throw new Error(`${xm.name}: @type() reference provided for "${dm}" is undefined. Make sure you don't have any circular dependencies.`);
        mm = yH(mm, `${xm.name}.${dm}`), rH.register(xm);
        const Am = Object.getPrototypeOf(xm)[Symbol.metadata],
          Dm = fH.initialize(xm);
        let Bm = Dm[dm];
        if (void 0 !== Dm[Bm]) {
          if (Dm[Bm].deprecated) return;
          if (void 0 !== Dm[Bm].type) {
            const mm = new Error(`@colyseus/schema: Duplicate '${dm}' definition on '${xm.name}'.\nCheck @type() annotation`);
            throw new Error(`${mm.message} ${mm.stack.split("\n")[4].trim()}`)
          }
        } else Bm = Dm[Xm] ?? (Am && Am[Xm]) ?? -1, Bm++;
        if (Hm && Hm.manual) fH.addField(Dm, Bm, dm, mm, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: Hm,
            childType: Um
          } = gH(mm);
          fH.addField(Dm, Bm, dm, mm, qd(dm, Bm, Um, Hm))
        }
        Dm[Qm][dm] && Object.defineProperty(Um, dm, Dm[Qm][dm]), ("string" === typeof mm || uH(mm)) && (Dm[cm] || Object.defineProperty(Dm, cm, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), Dm[cm][Bm] = "string" === typeof mm ? UH[mm] : SH(mm.quantized))
      }
    }
    const Qd = {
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

    function qd(mm, Hm, Um, dm) {
      let Am;
      return Am = dm ? function(mm, Hm, Um, dm) {
        const Am = dm.constructor === dd,
          Dm = dm.constructor === Ad;
        return function(mm) {
          const dm = this[Mm],
            Bm = dm[Hm];
          if (mm !== Bm) {
            if (void 0 !== mm && null !== mm) {
              if (!Am || mm instanceof dd)
                if (!Dm || mm instanceof Ad) mm[lm] = Um;
                else {
                  const Hm = new Ad;
                  if (Hm[lm] = Um, mm instanceof Map) mm.forEach(((mm, Um) => Hm.set(Um, mm)));
                  else
                    for (const Um in mm) Hm.set(Um, mm[Um]);
                  mm = Hm
                }
              else {
                const Hm = new dd;
                Hm[lm] = Um, Hm.push(...mm), mm = Hm
              }
              const dm = this[Rm],
                Lm = this.constructor;
              void 0 !== Bm && null !== Bm && Bm[Rm] ? (dm.root?.remove(Bm[Rm]), Lm[Pm](dm, Hm, xm.DELETE_AND_ADD)) : Lm[Pm](dm, Hm, xm.ADD), mm[Rm]?.setParent(this, dm.root, Hm)
            } else void 0 !== Bm && null !== Bm && this[Rm].delete(Hm);
            dm[Hm] = mm
          }
        }
      }(0, Hm, Um, dm) : "string" === typeof Um ? function(mm, Hm, Um) {
        const dm = Qd[Um],
          Am = "string" === Um,
          Dm = "boolean" === Um;
        return function(Um) {
          const Bm = this[Mm],
            Lm = Bm[Hm];
          if (Um !== Lm) {
            if (void 0 !== Um && null !== Um) {
              if (!Dm && void 0 !== dm && typeof Um !== dm && (!Am || null !== Um)) {
                const Hm = Um && Um.constructor ? ` (${Um.constructor.name})` : "";
                throw new iU(`a '${dm}' was expected, but '${JSON.stringify(Um)}'${Hm} was provided in ${this.constructor.name}#${mm}`)
              }
              this.constructor[Pm](this[Rm], Hm, xm.ADD)
            } else void 0 !== Lm && null !== Lm && this[Rm].delete(Hm);
            Bm[Hm] = Um
          }
        }
      }(mm, Hm, Um) : uH(Um) ? function(mm, Hm, Um) {
        return function(dm) {
          const Am = this[Mm],
            Dm = Am[Hm];
          if (void 0 !== dm && null !== dm) {
            if ("number" !== typeof dm) throw new iU(`a 'number' was expected, but '${JSON.stringify(dm)}' was provided in ${this.constructor.name}#${mm}`);
            if ((dm = eH(Um, TH(Um, dm))) === Dm) return;
            this.constructor[Pm](this[Rm], Hm, xm.ADD)
          } else {
            if (dm === Dm) return;
            void 0 !== Dm && null !== Dm && this[Rm].delete(Hm)
          }
          Am[Hm] = dm
        }
      }(mm, Hm, Um.quantized) : function(mm, Hm, Um) {
        return function(dm) {
          const Am = this[Mm],
            Dm = Am[Hm];
          if (dm !== Dm) {
            if (void 0 !== dm && null !== dm) {
              md(dm, Um, this, mm);
              const Am = this[Rm],
                Bm = this.constructor;
              void 0 !== Dm && null !== Dm && Dm[Rm] ? (Am.root?.remove(Dm[Rm]), Bm[Pm](Am, Hm, xm.DELETE_AND_ADD)) : Bm[Pm](Am, Hm, xm.ADD), dm[Rm]?.setParent(this, Am.root, Hm)
            } else void 0 !== Dm && null !== Dm && this[Rm].delete(Hm);
            Am[Hm] = dm
          }
        }
      }(mm, Hm, Um), {
        get: function() {
          return this[Mm][Hm]
        },
        set: Am,
        enumerable: !0,
        configurable: !0
      }
    }

    function cd() {
      let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(Hm, Um) {
        const dm = fH.initialize(Hm.constructor);
        fH.setDeprecated(dm, Um), mm && (dm[Qm] ??= {}, dm[Qm][Um] = {
          get: function() {
            throw new Error(`${Um} is deprecated.`)
          },
          set: function(mm) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(Hm, Um, dm[Qm][Um]))
      }
    }
    let vd = !1;

    function Xd(mm, Hm, Um) {
      vd || (vd = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let dm in Hm) Kd(Hm[dm], Um)(mm.prototype, dm);
      return mm
    }

    function td(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zd;
      if (null == mm || "object" !== typeof mm) throw new Error(`schema(): first argument must be a fields object (got ${typeof mm}).`);
      const dm = {},
        xm = {},
        Am = {},
        Dm = {},
        Bm = (mm, Hm) => {
          if (Hm.hasDefault)((mm, Hm) => {
            "function" === typeof Hm ? Dm[mm] = Hm : Hm && "function" === typeof Hm.clone ? Dm[mm] = () => Hm.clone() : Am[mm] = Hm
          })(mm, Hm.default);
          else if (!Hm.optional) {
            const Um = function(mm) {
              if (mm && "object" === typeof mm) {
                if (void 0 !== mm.array) return () => new dd;
                if (void 0 !== mm.map) return () => new Ad;
                if (void 0 !== mm.set) return () => new Bd;
                if (void 0 !== mm.collection) return () => new Dd;
                if (void 0 !== mm.stream) return () => new Pd
              } else if ("function" === typeof mm && Zd.is(mm) && (!mm.prototype.initialize || 0 === mm.prototype.initialize.length)) return () => new mm
            }(Hm.type);
            Um && (Dm[mm] = Um)
          }
        },
        Pm = {},
        Lm = [],
        Fm = [],
        hm = {},
        bm = [],
        am = [],
        km = {},
        Rm = [];
      for (const Mm in mm) {
        const Um = mm[Mm],
          Am = `schema(${Hm?`'${Hm}'`:""}): field '${Mm}'`;
        if (Fd(Um)) {
          const mm = Um.toDefinition();
          if (mm.noSync) {
            if (void 0 !== mm.view || mm.unreliable || mm.patchOnly || mm.fullStateOnly || mm.stream) throw new Error(`${Am} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            Bm(Mm, mm);
            continue
          }
          if (mm.patchOnly && mm.fullStateOnly) throw new Error(`${Am} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const Hm = yH(mm.type, Am);
          if ("function" === typeof Hm && !Zd.is(Hm)) throw new Error(`${Am} is a synced ref to non-Schema class '${Hm.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          dm[Mm] = Hm, void 0 !== mm.view && (Pm[Mm] = mm.view), mm.unreliable && Lm.push(Mm), mm.patchOnly && Fm.push(Mm), mm.deprecated && (hm[Mm] = mm.deprecatedThrows), mm.fullStateOnly && bm.push(Mm), mm.stream && am.push(Mm), void 0 !== mm.streamPriority && (km[Mm] = mm.streamPriority), mm.optional && Rm.push(Mm), Bm(Mm, mm)
        } else {
          if ("function" !== typeof Um) throw new Error(`${Am} must be a t.* builder, Schema subclass, or method (got ${typeof Um}).`);
          Zd.is(Um) ? (dm[Mm] = Um, Um.prototype.initialize && 0 !== Um.prototype.initialize.length || (Dm[Mm] = () => new Um)) : xm[Mm] = Um
        }
      }
      const lm = mm => {
          for (const Hm in Am) mm[Hm] = Am[Hm];
          for (const Hm in Dm) mm[Hm] = Dm[Hm]()
        },
        Im = () => {
          const mm = {};
          return lm(mm), mm
        },
        Nm = "function" === typeof xm.initialize,
        sm = xm.initialize ?? Um._initialize,
        pm = class extends Um {
          constructor() {
            for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
            const xm = Hm[0];
            void 0 === xm ? (super(), lm(this)) : super(Object.assign(Im(), Nm ? (mm => {
              const Hm = Object.keys(dm),
                Um = {};
              for (const dm in mm) Hm.includes(dm) || (Um[dm] = mm[dm]);
              return Um
            })(xm) : xm)), sm && new.target === pm && sm.apply(this, Hm)
          }
        };
      Hm && Object.defineProperty(pm, "name", {
        value: Hm
      }), fH.setFields(pm, dm), pm._getDefaultValues = Im, pm._initialize = sm, Object.assign(pm.prototype, xm);
      for (const Mm in Pm) Nd(Pm[Mm])(pm.prototype, Mm);
      for (const Mm of Lm) sd(pm.prototype, Mm);
      for (const Mm of Fm) pd(pm.prototype, Mm);
      for (const Mm in hm) cd(hm[Mm])(pm.prototype, Mm);
      if (bm.length > 0 || am.length > 0) {
        const mm = pm[Symbol.metadata];
        for (const Hm of bm) fH.setFullStateOnly(mm, Hm);
        for (const Hm of am) fH.setStream(mm, Hm);
        for (const Hm in km) fH.setStreamPriority(mm, Hm, km[Hm])
      }
      if (Rm.length > 0) {
        const mm = pm[Symbol.metadata];
        for (const Hm of Rm) mm[mm[Hm]].optional = !0
      }
      return pm.extend = (mm, Hm) => td(mm, Hm, pm), pm
    }

    function jd(mm) {
      const Hm = mm[Rm].root,
        Um = {
          ops: {},
          refs: []
        };
      let dm = Hm.changes.next;
      for (; dm;) {
        const mm = dm.changeTree;
        void 0 !== mm ? (Um.refs.push(`refId#${mm.ref[Bm]}`), mm.forEach(((mm, Hm) => {
          if (mm < 0 || !Hm) return;
          const dm = xm[Hm];
          Um.ops[dm] || (Um.ops[dm] = 0), Um.ops[dm]++
        })), dm = dm.next) : dm = dm.next
      }
      return Um
    }
    class Zd {
      static[Lm] = zU;
      static[Fm] = GU;
      [Bm];
      [Mm];
      static initialize(mm) {
        Object.defineProperty(mm, Rm, {
          value: new ZU(mm),
          enumerable: !1,
          writable: !0
        }), mm[Mm] = []
      }
      static initializeForDecoder() {
        const mm = Object.create(this.prototype);
        return nU(mm), mm[Mm] = [], mm
      }
      static reset(mm) {
        const Hm = mm?.[Rm];
        if (void 0 === Hm || "function" !== typeof Hm.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== Hm.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${mm.constructor.name}) with multiple parents.`);
        mm[sm]()
      } [sm]() {
        const mm = this.constructor[Symbol.metadata],
          Hm = mm?.[tm] ?? [],
          Um = this[Mm];
        for (let dm = 0; dm < Hm.length; dm++) {
          const mm = Um[Hm[dm]];
          mm?.[sm]?.()
        }
        this[Rm].recycle(), this[Bm] = void 0
      }
      static is(mm) {
        const Hm = mm[Symbol.metadata];
        return "object" === typeof Hm && null !== Hm
      }
      static isSchema(mm) {
        return "function" === typeof mm?.assign
      }
      static[Pm](mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xm.ADD;
        mm.change(Hm, Um)
      }
      static[hm](mm, Hm, Um) {
        const dm = mm.constructor[Symbol.metadata],
          xm = dm[Hm]?.tag;
        return void 0 === Um ? void 0 === xm : void 0 === xm || (xm === ld ? Um.isChangeTreeVisible(mm[Rm]) : Um.hasTagOnTree(mm[Rm], xm))
      }
      constructor(mm) {
        Zd.initialize(this), mm && Zd.assignProps(this, mm)
      }
      assign(mm) {
        return Zd.assignProps(this, mm), this
      }
      static assignProps(mm, Hm) {
        const Um = mm.constructor[Symbol.metadata];
        if (Um && void 0 !== Um[Xm])
          for (let xm = 0; xm <= Um[Xm]; xm++) {
            const dm = Um[xm];
            if (!dm) continue;
            const Am = Hm[dm.name];
            void 0 !== Am && (mm[dm.name] = Am)
          }
        const dm = Object.keys(Hm);
        for (let xm = 0; xm < dm.length; xm++) {
          const Am = dm[xm];
          Um && void 0 !== Um[Am] || (mm[Am] = Hm[Am])
        }
      }
      restore(mm) {
        const Hm = this.constructor[Symbol.metadata];
        for (const Um in Hm) {
          const dm = Hm[Um],
            xm = dm.name,
            Am = dm.type,
            Dm = mm[xm];
          if (void 0 !== Dm && null !== Dm)
            if ("string" === typeof Am) this[xm] = Dm;
            else if (Zd.is(Am)) {
            const mm = new Am;
            mm.restore(Dm), this[xm] = mm
          } else if ("object" === typeof Am) {
            const mm = Object.keys(Am)[0],
              Hm = Am[mm];
            if ("map" === mm) {
              const mm = this[xm];
              for (const Um in Dm)
                if (Zd.is(Hm)) {
                  const dm = new Hm;
                  dm.restore(Dm[Um]), mm.set(Um, dm)
                } else mm.set(Um, Dm[Um])
            } else if ("array" === mm) {
              const mm = this[xm];
              for (let Um = 0; Um < Dm.length; Um++)
                if (Zd.is(Hm)) {
                  const dm = new Hm;
                  dm.restore(Dm[Um]), mm.push(dm)
                } else mm.push(Dm[Um])
            }
          }
        }
        return this
      }
      setDirty(mm, Hm) {
        const Um = this.constructor[Symbol.metadata];
        this[Rm].change(Um[Um[mm]].index, Hm)
      }
      pauseTracking() {
        this[Rm].pause()
      }
      resumeTracking() {
        this[Rm].resume()
      }
      untracked(mm) {
        return this[Rm].untracked(mm)
      }
      get isTrackingPaused() {
        return this[Rm].paused
      }
      clone() {
        const mm = Object.create(this.constructor.prototype);
        Zd.initialize(mm);
        const Hm = this.constructor[Symbol.metadata];
        for (const Um in Hm) {
          const dm = Hm[Um].name;
          "object" === typeof this[dm] && "function" === typeof this[dm]?.clone ? mm[dm] = this[dm].clone() : mm[dm] = this[dm]
        }
        return mm
      }
      toJSON() {
        const mm = {},
          Hm = this.constructor[Symbol.metadata];
        for (const Um in Hm) {
          const dm = Hm[Um],
            xm = dm.name;
          dm.deprecated || null === this[xm] || "undefined" === typeof this[xm] || (mm[xm] = "function" === typeof this[xm].toJSON ? this[xm].toJSON() : this[xm])
        }
        return mm
      }
      discardAllChanges() {
        this[Rm].discardAll()
      } [bm](mm) {
        return this[this.constructor[Symbol.metadata][mm].name]
      } [am](mm) {
        this[this.constructor[Symbol.metadata][mm].name] = void 0
      }
      static debugRefIds(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dm = arguments.length > 3 ? arguments[3] : void 0,
          xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const Am = Hm ? ` - ${JSON.stringify(mm.toJSON())}` : "",
          Dm = mm[Rm],
          Pm = mm[Bm],
          Lm = dm ? dm.root.refCount[Pm] : Dm.refCount,
          Fm = Lm > 1 ? ` [\xd7${Lm}]` : "";
        let hm = `${function(mm){return new Array(mm).fill(0).map(((Hm,Um)=>Um===mm-1?"\u2514\u2500 ":"   ")).join("")}(Um)}${xm}${mm.constructor.name} (refId: ${Pm})${Fm}${Am}\n`;
        return Dm.forEachChild(((xm, Am) => {
          let Dm = Am;
          "number" === typeof Am && mm.$indexes && (Dm = mm.$indexes.get(Am) ?? Am);
          const Bm = void 0 !== mm.forEach && void 0 !== Dm ? `["${Dm}"]: ` : "";
          hm += this.debugRefIds(xm.ref, Hm, Um + 1, dm, Bm)
        })), hm
      }
      static debugRefIdEncodingOrder(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const Um = [],
          dm = mm[Rm];
        if ("changes" === Hm) {
          let mm = dm.root.changes?.next;
          for (; mm;) mm.changeTree && Um.push(mm.changeTree.ref[Bm]), mm = mm.next;
          return Um
        }
        const xm = "allFilteredChanges" === Hm,
          Am = new Set,
          Dm = mm => {
            Am.has(mm) || (Am.add(mm), mm.isFiltered === xm && Um.push(mm.ref[Bm]), mm.forEachChild(((mm, Hm) => Dm(mm))))
          };
        return Dm(dm), Um
      }
      static debugRefIdsFromDecoder(mm) {
        return this.debugRefIds(mm.state, !1, 0, mm)
      }
      static debugChanges(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Um = mm[Rm],
          dm = Hm ? "allChanges" : "changes";
        let Am = `${mm.constructor.name} (${mm[Bm]}) -> .${dm}:\n`;
        return Hm ? Um.forEachLive((mm => {
          Am += `- [${mm}]: ADD (${JSON.stringify(Um.getValue(Number(mm),!0))})\n`
        })) : Um.forEach(((mm, Hm) => {
          mm < 0 || !Hm || (Am += `- [${mm}]: ${xm[Hm]} (${JSON.stringify(Um.getValue(Number(mm),!1))})\n`)
        })), Am
      }
    }
    Am(Zd);
    const Cd = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class nd {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const mm = {};
        for (const Hm in this.changeTrees) mm[Hm] = this.changeTrees[Hm].refCount;
        return mm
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
      enqueueFilterRefresh(mm) {
        this.types.hasFilters && (mm.flags & tU || (mm.flags |= tU, this.pendingFilterRefresh.push(mm)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(mm) {
        this._freeViewIds.push(mm)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(mm) {
        this.activeViews.set(mm.id, new WeakRef(mm))
      }
      unregisterView(mm) {
        this.activeViews.delete(mm.id);
        const Hm = mm.id;
        for (const Um of this.streamTrees) Um._dropView(Hm)
      }
      forEachActiveView(mm) {
        for (const [Hm, Um] of this.activeViews) {
          const dm = Um.deref();
          if (void 0 !== dm) mm(dm);
          else {
            this.activeViews.delete(Hm);
            for (const mm of this.streamTrees) mm._dropView(Hm)
          }
        }
      }
      registerStream(mm) {
        this.streamTrees.add(mm)
      }
      unregisterStream(mm) {
        this.streamTrees.delete(mm)
      }
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = mm, this.nextUniqueId = Hm
      }
      add(mm) {
        const Hm = mm.ref;
        void 0 === Hm[Bm] && (Cd.value = this.nextUniqueId++, Object.defineProperty(Hm, Bm, Cd));
        const Um = Hm[Bm],
          dm = void 0 === this.changeTrees[Um];
        dm && (this.changeTrees[Um] = mm), mm.needsRestage && (mm.needsRestage = !1, mm.forEachLiveWithCtx(mm, dU));
        const xm = dm ? 0 : mm.refCount;
        return mm.refCount = xm + 1, xm > 0 && this.enqueueFilterRefresh(mm), dm
      }
      remove(mm) {
        const Hm = mm.refCount - 1;
        if (Hm <= 0) {
          if (mm.root = void 0, delete this.changeTrees[mm.ref[Bm]], mm.isStreamCollection) {
            const Hm = mm.ref;
            Hm._unregister?.(), this.unregisterStream(Hm)
          }
          this.removeFromQueue(mm), this.removeFromUnreliableQueue(mm), mm.refCount = 0, mm.needsRestage = !0, mm.forEachChild(((Hm, Um) => {
            Hm.removeParent(mm.ref) && (void 0 === Hm.parentRef || Hm.refCount > 0 ? this.remove(Hm) : this.moveNextToParent(Hm))
          }))
        } else mm.refCount = Hm, this.enqueueFilterRefresh(mm), this.recursivelyMoveNextToParent(mm);
        return Hm
      }
      recursivelyMoveNextToParent(mm) {
        this.moveNextToParent(mm), mm.forEachChild(((mm, Hm) => this.recursivelyMoveNextToParent(mm)))
      }
      moveNextToParent(mm) {
        mm.changesNode && this._moveNextToParentInList(this.changes, mm, mm.changesNode, "changesNode"), mm.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, mm, mm.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(mm, Hm, Um, dm) {
        const xm = Hm.parent;
        if (!xm || !xm[Rm]) return;
        const Am = xm[Rm][dm];
        Am && Am !== Um && (Um.position > Am.position || (Um.prev ? Um.prev.next = Um.next : mm.next = Um.next, Um.next ? Um.next.prev = Um.prev : mm.tail = Um.prev, Um.prev = mm.tail, Um.next = void 0, mm.tail.next = Um, mm.tail = Um, Um.position = mm.nextPosition++))
      }
      enqueueChangeTree(mm) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm.changesNode) || (mm.changesNode = this._appendToList(this.changes, mm))
      }
      enqueueUnreliable(mm) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm.unreliableChangesNode) || (mm.unreliableChangesNode = this._appendToList(this.unreliableChanges, mm))
      }
      _appendToList(mm, Hm) {
        const Um = this._nodePool;
        let dm;
        return Um.length > 0 ? (dm = Um.pop(), dm.changeTree = Hm, dm.next = void 0, dm.prev = void 0) : dm = {
          changeTree: Hm,
          next: void 0,
          prev: void 0,
          position: 0
        }, mm.next ? (dm.prev = mm.tail, mm.tail.next = dm, mm.tail = dm) : (mm.nextPosition = 0, mm.next = dm, mm.tail = dm), dm.position = mm.nextPosition++, dm
      }
      releaseNode(mm) {
        mm.changeTree = void 0, mm.prev = void 0, mm.next = void 0, this._nodePool.push(mm)
      }
      removeFromQueue(mm) {
        return this._removeNode(this.changes, mm, mm.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(mm) {
        return this._removeNode(this.unreliableChanges, mm, mm.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(mm, Hm, Um, dm) {
        return !(!Um || Um.changeTree !== Hm) && (Um.prev ? Um.prev.next = Um.next : mm.next = Um.next, Um.next ? Um.next.prev = Um.prev : mm.tail = Um.prev, Hm[dm] = void 0, this.releaseNode(Um), !0)
      }
    }

    function od(mm, Hm) {
      if (-1 === Hm || Hm >= mm.length) return !1;
      const Um = mm.length - 1;
      for (let dm = Hm; dm < Um; dm++) mm[dm] = mm[dm + 1];
      return mm.length = Um, !0
    }

    function zd(mm, Hm, Um) {
      const dm = ~Um,
        xm = mm.changeTrees;
      for (const Am in xm) {
        const mm = xm[Am],
          Um = mm.visibleViews;
        void 0 !== Um && Hm < Um.length && (Um[Hm] &= dm);
        const Dm = mm.subscribedViews;
        void 0 !== Dm && Hm < Dm.length && (Dm[Hm] &= dm);
        const Bm = mm.tagViews;
        void 0 !== Bm && Bm.forEach((mm => {
          Hm < mm.length && (mm[Hm] &= dm)
        }))
      }
    }
    const Jd = new FinalizationRegistry((mm => {
      let {
        root: Hm,
        id: Um,
        slot: dm,
        bit: xm
      } = mm;
      zd(Hm, dm, xm), Hm.activeViews.delete(Um);
      for (const Am of Hm.streamTrees) Am._dropView(Um);
      Hm.releaseViewId(Um)
    }));

    function ud(mm) {
      if (void 0 === mm) return "undefined";
      if (null === mm) return "null";
      const Hm = typeof mm;
      return "string" === Hm ? JSON.stringify(mm.length > 30 ? `${mm.slice(0,30)}\u2026` : mm) : "object" !== Hm && "function" !== Hm ? `${Hm} ${String(mm)}` : Array.isArray(mm) ? `Array(${mm.length})` : mm.constructor?.name ?? "Object"
    }
    class Td {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = mm, mm && (this.items = [])
      }
      _bindRoot(mm) {
        void 0 === this._root && (this._root = mm, this.id = mm.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), mm.registerView(this), Jd.register(this, {
          root: mm,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), zd(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), Jd.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(mm) {
        const Hm = mm.visibleViews,
          Um = this._slot;
        return void 0 !== Hm && Um < Hm.length && 0 !== (Hm[Um] & this._bit)
      }
      markVisible(mm) {
        const Hm = this._slot;
        let Um = mm.visibleViews;
        for (void 0 === Um && (Um = mm.visibleViews = []); Um.length <= Hm;) Um.push(0);
        Um[Hm] |= this._bit
      }
      unmarkVisible(mm) {
        const Hm = mm.visibleViews;
        if (void 0 === Hm) return;
        const Um = this._slot;
        Um < Hm.length && (Hm[Um] &= ~this._bit)
      }
      isSubscribed(mm) {
        const Hm = mm.subscribedViews,
          Um = this._slot;
        return void 0 !== Hm && Um < Hm.length && 0 !== (Hm[Um] & this._bit)
      }
      _setSubscribed(mm) {
        const Hm = this._slot;
        let Um = mm.subscribedViews;
        for (void 0 === Um && (Um = mm.subscribedViews = []); Um.length <= Hm;) Um.push(0);
        Um[Hm] |= this._bit
      }
      _clearSubscribed(mm) {
        const Hm = mm.subscribedViews;
        if (void 0 === Hm) return;
        const Um = this._slot;
        Um < Hm.length && (Hm[Um] &= ~this._bit)
      }
      hasTagOnTree(mm, Hm) {
        const Um = mm.tagViews;
        if (void 0 === Um) return !1;
        const dm = this._slot,
          xm = this._bit;
        for (let Am = Hm; 0 !== Am; Am &= Am - 1) {
          const mm = Um.get(Am & -Am);
          if (void 0 !== mm && dm < mm.length && 0 !== (mm[dm] & xm)) return !0
        }
        return !1
      }
      addTag(mm, Hm) {
        if (Hm === ld) return;
        let Um = mm.tagViews;
        void 0 === Um && (Um = mm.tagViews = new Map);
        const dm = this._slot,
          xm = this._bit;
        for (let Am = Hm; Am > 0; Am &= Am - 1) {
          const mm = Am & -Am;
          let Hm = Um.get(mm);
          for (void 0 === Hm && (Hm = [], Um.set(mm, Hm)); Hm.length <= dm;) Hm.push(0);
          Hm[dm] |= xm
        }
      }
      removeTag(mm, Hm) {
        if (Hm === ld) return;
        const Um = mm.tagViews;
        if (void 0 === Um) return;
        const dm = this._slot,
          xm = ~this._bit;
        for (let Am = Hm; Am > 0; Am &= Am - 1) {
          const mm = Um.get(Am & -Am);
          void 0 !== mm && dm < mm.length && (mm[dm] &= xm)
        }
      }
      removeAllTagsOnTree(mm) {
        const Hm = mm.tagViews;
        if (void 0 === Hm) return;
        const Um = this._slot,
          dm = ~this._bit;
        Hm.forEach((mm => {
          Um < mm.length && (mm[Um] &= dm)
        }))
      }
      add(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ld,
          Um = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(mm, Hm, Um, !1)
      }
      _addImmediate(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ld;
        this._add(mm, Hm, !0, !0)
      }
      _add(mm, Hm, Um, dm) {
        const Am = mm?.[Rm];
        if (!Am) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${ud(mm)}`), !1;
        const Dm = Am.parent;
        if (!Dm && 0 !== mm[Bm]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${Am.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== Am.root && this._bindRoot(Am.root);
        const Pm = Dm?.[Rm];
        if (!dm && Pm?.isStreamCollection) return nH(Dm, this.id, Am.parentIndex), !0;
        const Lm = mm.constructor[Symbol.metadata],
          Fm = this.isVisible(Am);
        if (!this.iterable || !Um || Fm && -1 !== this.items.indexOf(mm) || this.items.push(mm), this.markVisible(Am), Um && Dm && this.addParentOf(Am, Hm), !dm && Am.isStreamCollection) return !0;
        if (Hm === ld && Am.isNew) return this._markSubtreeVisible(Am, Hm), !1;
        let hm = this.changes.get(mm[Bm]);
        void 0 === hm && (hm = new Map, this.changes.set(mm[Bm], hm));
        let bm = !1;
        const am = Am.encDescriptor.tags;
        if (Am.forEachChild(((mm, Um) => {
            const dm = am[Um];
            if (void 0 !== dm) {
              if (!(dm === ld || Hm !== ld && 0 !== (dm & Hm))) return
            }
            this.add(mm.ref, Hm, !1) && (bm = !0)
          })), Hm !== ld) {
          this.addTag(Am, Hm);
          const mm = Lm?.[Zm];
          if (void 0 !== mm)
            for (let Um = Hm; Um > 0; Um &= Um - 1) mm[Um & -Um]?.forEach((mm => {
              Am.getChange(mm) !== xm.DELETE && hm.set(mm, xm.ADD)
            }))
        }
        if ((Hm === ld || !Fm) && (!Am.isNew || bm))
          if (Am.isArray && "string" !== typeof Am.refTarget[lm]) Am.refTarget.items.length > 0 && (hm.set(-1, xm.ADD), bm = !0);
          else {
            const mm = Am.encDescriptor.tags;
            Am.forEachLive((Um => {
              const dm = mm[Um];
              (void 0 === dm || dm === ld || Hm !== ld && 0 !== (dm & Hm)) && (hm.set(Um, xm.ADD), bm = !0)
            }))
          } return bm
      }
      _markSubtreeVisible(mm, Hm) {
        const Um = mm.encDescriptor.tags;
        mm.forEachChild(((mm, dm) => {
          const xm = Um[dm];
          if (void 0 !== xm) {
            if (!(xm === ld || Hm !== ld && 0 !== (xm & Hm))) return
          }
          mm.isNew ? (this.markVisible(mm), this._markSubtreeVisible(mm, Hm)) : this._add(mm.ref, Hm, !1, !1)
        }))
      }
      addParentOf(mm, Hm) {
        const Um = mm.parent[Rm],
          dm = mm.parentIndex;
        this.isVisible(Um) || this.markVisible(Um);
        const Am = Um.parent?.[Rm];
        if (Am && this.addParentOf(Um, Hm), Um.hasFilteredFields && Um.getChange(dm) !== xm.DELETE) {
          let Am = this.changes.get(Um.ref[Bm]);
          void 0 === Am && (Am = new Map, this.changes.set(Um.ref[Bm], Am));
          const Dm = Um.encDescriptor.tags[dm];
          void 0 !== Dm && Dm !== ld && 0 !== (Dm & Hm) && this.addTag(Um, Hm), Am.set(Um.isArray ? mm : dm, xm.ADD)
        }
      }
      _touchAncestorsOf(mm) {
        let Hm = mm.parent?.[Rm];
        if (void 0 === Hm) return;
        const Um = [];
        for (; void 0 !== Hm;) {
          if (Hm.hasFilteredFields) {
            const mm = Hm.ref[Bm];
            if (this.changes.has(mm)) break;
            Um.push(Hm)
          }
          Hm = Hm.parent?.[Rm]
        }
        for (let dm = Um.length - 1; dm >= 0; dm--) this.changes.set(Um[dm].ref[Bm], new Map)
      }
      remove(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ld,
          Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dm = mm?.[Rm];
        if (!dm) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${ud(mm)}`), this;
        const Am = dm.parent?.[Rm];
        if (Am?.isStreamCollection) return this.unmarkVisible(dm), this.iterable && !Um && od(this.items, this.items.indexOf(mm)),
          function(mm, Hm, Um, dm, Am) {
            const Dm = mm._stream;
            if (void 0 === Dm) return !1;
            const Bm = Dm.pendingByView.get(Hm);
            if (Bm?.has(dm)) return Bm.delete(dm), !1;
            const Pm = Dm.sentByView.get(Hm);
            if (Pm?.has(dm)) {
              Pm.delete(dm);
              let mm = Am.get(Um);
              return void 0 === mm && (mm = new Map, Am.set(Um, mm)), mm.set(dm, xm.DELETE), !0
            }
          }(dm.parent, this.id, dm.parent[Bm], dm.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(dm), this;
        if (dm.isStreamCollection) {
          this.unmarkVisible(dm), this.iterable && !Um && od(this.items, this.items.indexOf(mm));
          const Hm = dm.ref,
            Am = Hm._stream;
          if (void 0 !== Am) {
            Am.pendingByView.get(this.id)?.clear();
            const mm = Am.sentByView.get(this.id);
            if (void 0 !== mm && mm.size > 0) {
              const Um = Hm[Bm];
              let dm = this.changes.get(Um);
              void 0 === dm && (dm = new Map, this.changes.set(Um, dm));
              for (const Hm of mm) dm.set(Hm, xm.DELETE);
              mm.clear()
            }
          }
          return this
        }
        this.unmarkVisible(dm), this.iterable && !Um && od(this.items, this.items.indexOf(mm));
        const Dm = dm.ref,
          Pm = Dm.constructor[Symbol.metadata],
          Lm = Dm[Bm];
        this._touchAncestorsOf(dm);
        let Fm = this.changes.get(Lm);
        if (void 0 === Fm && (Fm = new Map, this.changes.set(Lm, Fm)), Hm === ld) {
          const mm = dm.parent;
          if (mm && !fH.isValidInstance(mm) && dm.isFiltered) {
            const Hm = Am.isArray ? dm : dm.parentIndex,
              Um = mm[Bm];
            let Dm = this.changes.get(Um);
            void 0 === Dm ? (Dm = new Map, this.changes.set(Um, Dm)) : Dm.get(Hm) === xm.ADD && this._dropPendingEntries(dm), Dm.set(Hm, xm.DELETE), this._recursiveDeleteVisibleChangeTree(dm)
          } else Pm?.[jm]?.forEach((mm => this._removeViewField(dm, Fm, mm)))
        } else {
          const mm = Pm?.[Zm];
          if (void 0 !== mm)
            for (let Um = Hm; Um > 0; Um &= Um - 1) mm[Um & -Um]?.forEach((mm => this._removeViewField(dm, Fm, mm)))
        }
        return void 0 === Hm ? this.removeAllTagsOnTree(dm) : this.removeTag(dm, Hm), this
      }
      has(mm) {
        return this.isVisible(mm[Rm])
      }
      hasTag(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ld;
        return this.hasTagOnTree(mm[Rm], Hm)
      }
      subscribe(mm, Hm) {
        const Um = mm?.[Rm];
        if (!Um) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${ud(mm)}`), this;
        if (void 0 === this._root && void 0 !== Um.root && this._bindRoot(Um.root), void 0 !== Hm)
          if (Um.isStreamCollection) {
            const Um = XH(mm);
            null === Hm ? Um.priorityByView?.delete(this.id) : (Um.priorityByView ??= new Map).set(this.id, Hm)
          } else {
            const Hm = mm?.constructor?.name ?? "collection",
              dm = Um.parent;
            if (void 0 === dm) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${Hm} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const mm = dm?.constructor?.[Symbol.metadata]?.[Um.parentIndex]?.name,
                xm = mm ? `${dm.constructor.name}#${mm}` : Hm;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${xm} is a ${Hm}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(Um)) return this;
        const dm = void 0 !== Um.parent && !this.isVisible(Um);
        if (dm ? (this.addParentOf(Um, ld), this._add(mm, ld, !1, !1)) : this.markVisible(Um), this._setSubscribed(Um), Um.isStreamCollection) {
          const Hm = mm;
          Um.forEachChild(((mm, Um) => {
            nH(Hm, this.id, Um)
          }))
        } else dm || Um.forEachChild((mm => {
          this.markVisible(mm)
        }));
        return this
      }
      unsubscribe(mm) {
        const Hm = mm?.[Rm];
        if (!Hm) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${ud(mm)}`), this;
        if (!this.isSubscribed(Hm)) return this;
        this._clearSubscribed(Hm);
        const Um = Hm.ref[Bm];
        if (Hm.isStreamCollection) {
          const Hm = mm._stream;
          if (void 0 !== Hm) {
            Hm.pendingByView.get(this.id)?.clear();
            const mm = Hm.sentByView.get(this.id);
            if (void 0 !== mm && mm.size > 0) {
              let Hm = this.changes.get(Um);
              void 0 === Hm && (Hm = new Map, this.changes.set(Um, Hm));
              for (const Um of mm) Hm.set(Um, xm.DELETE);
              mm.clear()
            }
          }
        } else {
          const mm = Hm.isArray;
          let dm = this.changes.get(Um);
          Hm.forEachChild(((Hm, Am) => {
            void 0 === dm && (dm = new Map, this.changes.set(Um, dm)), dm.set(mm ? Hm : Am, xm.DELETE), this.unmarkVisible(Hm)
          }))
        }
        return this.unmarkVisible(Hm), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let mm = 0, Hm = this.items.length; mm < Hm; mm++) this.remove(this.items[mm], ld, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(mm) {
        let Hm = this.isVisible(mm);
        if (!Hm && mm.isVisibilitySharedWithParent)
          if (this.isVisible(mm.parent[Rm])) this.markVisible(mm), Hm = !0;
          else
            for (let Um = mm.extraParents; void 0 !== Um; Um = Um.next) {
              const dm = Um.ref[Rm];
              if (dm.isFiltered && this.isVisible(dm)) {
                this.markVisible(mm), Hm = !0;
                break
              }
            }
        return Hm
      }
      _recursiveDeleteVisibleChangeTree(mm) {
        mm.forEachChild((mm => {
          this.unmarkVisible(mm), this._recursiveDeleteVisibleChangeTree(mm)
        }))
      }
      _dropPendingEntries(mm) {
        this.changes.delete(mm.ref[Bm]), mm.forEachChild((mm => this._dropPendingEntries(mm)))
      }
      _removeViewField(mm, Hm, Um) {
        const dm = Hm.get(Um) === xm.ADD;
        Hm.set(Um, xm.DELETE);
        const Am = mm.ref[mm.encDescriptor.names[Um]],
          Dm = Am?.[Rm];
        Dm && (this.unmarkVisible(Dm), this._recursiveDeleteVisibleChangeTree(Dm), dm && this._dropPendingEntries(Dm))
      }
    }

    function ed(mm) {
      mm.structSwitchEmitted || (mm.shouldEmitSwitch && (mm.buffer[mm.it.offset++] = 255, UH.number(mm.buffer, mm.ref[Bm], mm.it)), mm.structSwitchEmitted = !0)
    }

    function Sd(mm, Hm) {
      yd(mm, Hm, xm.ADD)
    }

    function rd(mm, Hm) {
      if (Hm._fullSyncGen === mm.gen) return;
      Hm._fullSyncGen = mm.gen;
      if (!mm.hasView || mm.view.isChangeTreeVisible(Hm)) {
        const Um = Hm.encDescriptor;
        mm.changeTree = Hm, mm.ref = Hm.ref, mm.encoder = Um.encoder, mm.filter = Um.filter, mm.metadata = Um.metadata, mm.treeIsFiltered = Hm.isFiltered, mm.isSchema = Um.isSchema, mm.filterBitmask = Um.filterBitmask, mm.tags = Um.tags, mm.structSwitchEmitted = !1, mm.shouldEmitSwitch = mm.hasView || mm.it.offset > mm.initialOffset || Hm !== mm.rootChangeTree, Hm.isArray && Hm.collDirty.size > 0 && (Hm.flags |= 512), AU(Hm, mm, Sd)
      }
      NU(Hm, mm, gd)
    }

    function gd(mm, Hm, Um) {
      rd(mm, Hm)
    }

    function yd(mm, Hm, Um) {
      if (Hm < 0) {
        if (mm.treeIsFiltered !== mm.emitFiltered) return;
        return ed(mm), void(mm.buffer[mm.it.offset++] = 255 & Math.abs(Hm))
      }
      if ((mm.isSchema ? mm.treeIsFiltered || (Hm < 32 ? 0 !== (mm.filterBitmask & 1 << Hm) : void 0 !== mm.tags[Hm]) : mm.treeIsFiltered) !== mm.emitFiltered) return;
      const dm = mm.isEncodeAll ? xm.ADD : Um;
      void 0 !== dm && (void 0 === mm.filter || mm.filter(mm.ref, Hm, mm.view)) && (ed(mm), mm.encoder(mm.self, mm.buffer, mm.changeTree, Hm, dm, mm.it, mm.isEncodeAll, mm.hasView, mm.metadata))
    }

    function Ed(mm, Hm) {
      const Um = new Uint8Array(mm.length + Hm.length);
      return Um.set(mm, 0), Um.set(Hm, mm.length), Um
    }
    class Vd {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(Vd.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(mm, Hm) {
        this.context = rH.cache(mm.constructor), this.root = Hm ?? new nd(this.context), this.setState(mm)
      }
      setState(mm) {
        this.state = mm, this.state[Rm].setRoot(this.root)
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
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Hm = arguments.length > 1 ? arguments[1] : void 0,
          Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mm.offset;
        return this._encodeChannel(mm, Hm, Um, dm, !1)
      }
      encodeUnreliable() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Hm = arguments.length > 1 ? arguments[1] : void 0,
          Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mm.offset;
        return this._encodeChannel(mm, Hm, Um, dm, !0)
      }
      _encodeChannel(mm, Hm, Um, dm, xm) {
        this.root.pendingFilterRefresh.length > 0 && BU(this.root);
        const Am = void 0 !== Hm,
          Dm = this.state[Rm],
          Bm = this._encodeCtx;
        Bm.self = this, Bm.buffer = Um, Bm.it = mm, Bm.view = Hm, Bm.isEncodeAll = !1, Bm.hasView = Am, Bm.emitFiltered = Am;
        let Pm = xm ? this.root.unreliableChanges : this.root.changes;
        for (; Pm = Pm.next;) {
          const Um = Pm.changeTree;
          if (Am && !Hm.isChangeTreeVisible(Um)) continue;
          const Lm = xm ? Um.unreliableRecorder : Um;
          if (!Lm || !Lm.has()) continue;
          const Fm = Um.encDescriptor;
          Bm.changeTree = Um, Bm.ref = Um.ref, Bm.encoder = Fm.encoder, Bm.filter = Fm.filter, Bm.metadata = Fm.metadata, Bm.treeIsFiltered = Um.isFiltered, Bm.isSchema = Fm.isSchema, Bm.filterBitmask = Fm.filterBitmask, Bm.tags = Fm.tags, Bm.structSwitchEmitted = !1, Bm.isRootTree = Um === Dm, Bm.shouldEmitSwitch = Am || mm.offset > dm || !Bm.isRootTree, Lm.forEachWithCtx(Bm, yd)
        }
        return xm || Am || !this._isStreamBroadcastMode || this._emitStreamBroadcast(Um, mm), mm.offset > Um.byteLength ? (Um = this._resizeBuffer(Um, mm.offset), mm.offset = dm, this._encodeChannel(mm, Hm, Um, dm, xm)) : Um.subarray(0, mm.offset)
      }
      encodeFullSync(mm, Hm, Um, dm) {
        let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : mm.offset;
        this.root.pendingFilterRefresh.length > 0 && BU(this.root);
        const Am = void 0 !== dm,
          Dm = this.state[Rm],
          Bm = this._encodeCtx;
        return Bm.self = this, Bm.buffer = Hm, Bm.it = mm, Bm.view = dm, Bm.isEncodeAll = !0, Bm.hasView = Am, Bm.emitFiltered = Um, Bm.gen = ++this._fullSyncGen, Bm.initialOffset = xm, Bm.rootChangeTree = Dm, rd(Bm, Dm), mm.offset > Hm.byteLength ? (Hm = this._resizeBuffer(Hm, mm.offset), mm.offset = xm, this.encodeFullSync(mm, Hm, Um, dm, xm)) : Hm.subarray(0, mm.offset)
      }
      _resizeBuffer(mm, Hm) {
        const Um = Math.ceil(Hm / Vd.BUFFER_SIZE) * Vd.BUFFER_SIZE,
          dm = new Uint8Array(Um);
        return dm.set(mm), mm === this.sharedBuffer && (this.sharedBuffer = dm), dm
      }
      encodeAll() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(mm, Hm, !1)
      }
      encodeAllView(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const xm = Um.offset;
        return dm = this.encodeFullSync(Um, dm, !0, mm, xm), Ed(dm.subarray(0, Hm), dm.subarray(xm, Um.offset))
      }
      ensureCapacity(mm, Hm) {
        if (Hm + Vd.BUFFER_SIZE <= mm.byteLength) return mm;
        const Um = Math.ceil((Hm + Vd.BUFFER_SIZE) / Vd.BUFFER_SIZE) * Vd.BUFFER_SIZE,
          dm = new Uint8Array(Um);
        return dm.set(mm.subarray(0, Hm)), mm === this.sharedBuffer && (this.sharedBuffer = dm), dm
      }
      encodeView(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          Am = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const Dm = Um.offset;
        this._emitStreamPriority(mm);
        for (const Pm of mm.changes.keys()) {
          const Hm = mm.changes.get(Pm),
            Am = this.root.changeTrees[Pm];
          if (void 0 === Am) {
            mm.changes.delete(Pm);
            continue
          }
          if (0 === Hm.size) continue;
          const Dm = Am.encDescriptor,
            Lm = Dm.encoder,
            Fm = Dm.metadata,
            hm = Am.ref,
            am = Am.refTarget;
          dm = this.ensureCapacity(dm, Um.offset), dm[Um.offset++] = 255, UH.number(dm, hm[Bm], Um);
          for (const [Pm, km] of Hm) {
            let Hm;
            if (-1 === Pm) {
              const mm = am.tmpItems,
                Hm = am.deletedIndexes;
              for (let Dm = 0; Dm < mm.length; Dm++) void 0 !== mm[Dm] && !0 !== Hm[Dm] && Lm(this, dm, Am, Dm, xm.ADD, Um, !1, !0, Fm);
              continue
            }
            if ("number" === typeof Pm) Hm = Pm;
            else {
              const Um = Pm.indexInParent(hm);
              if (void 0 === Um) continue;
              if (Hm = Um, km === xm.ADD && Am.getChange(Hm) === xm.DELETE) {
                mm.changes.delete(Pm.ref[Bm]);
                continue
              }
            }
            Lm(this, dm, Am, Hm, void 0 !== am[bm](Hm) && km || xm.DELETE, Um, !1, !0, Fm)
          }
        }
        return mm.changes.clear(), dm = this.encode(Um, mm, dm), Am ? Ed(dm.subarray(0, Hm), dm.subarray(Dm, Um.offset)) : dm.subarray(Dm, Um.offset)
      }
      encodeUnreliableView(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const xm = Um.offset;
        return dm = this.encodeUnreliable(Um, mm, dm, xm), Ed(dm.subarray(0, Hm), dm.subarray(xm, Um.offset))
      }
      _emitStreamBroadcast(mm, Hm) {
        const Um = this.root.streamTrees;
        for (const dm of Um) {
          const Um = dm,
            Am = Um[Rm],
            Dm = Um[Bm];
          if (void 0 === Dm) continue;
          const Pm = Um._stream,
            Lm = Pm.broadcastDeletes,
            Fm = Pm.broadcastPending,
            hm = Pm.sentBroadcast,
            am = Lm.size > 0,
            km = Fm.size > 0,
            lm = Am.encDescriptor,
            Im = lm.encoder,
            Nm = lm.metadata;
          if (am || km) {
            if (mm[Hm.offset++] = 255, UH.number(mm, Dm, Hm), am) {
              for (const Um of Lm) Im(this, mm, Am, Um, xm.DELETE, Hm, !1, !1, Nm);
              Lm.clear()
            }
            const dm = Pm.maxPerTick,
              km = [];
            let lm = 0;
            const sm = [];
            for (const Dm of Fm) {
              if (lm >= dm) break;
              const Bm = Um[bm](Dm);
              void 0 !== Bm ? (Im(this, mm, Am, Dm, xm.ADD, Hm, !1, !1, Nm), hm.add(Dm), km.push(Bm), sm.push(Dm), lm++) : sm.push(Dm)
            }
            for (const mm of sm) Fm.delete(mm);
            for (const Um of km) {
              const dm = Um[Rm];
              if (void 0 === dm) continue;
              const Am = Um[Bm];
              if (void 0 === Am) continue;
              mm[Hm.offset++] = 255, UH.number(mm, Am, Hm);
              const Dm = dm.encDescriptor,
                Pm = Dm.encoder,
                Lm = Dm.metadata;
              dm.forEachLive((Um => {
                fH.hasUnreliableAtIndex(Lm, Um) || Pm(this, mm, dm, Um, xm.ADD, Hm, !1, !1, Lm)
              }))
            }
          }
          for (const dm of hm) {
            const xm = Um[bm](dm);
            if (void 0 === xm) continue;
            const Am = xm[Rm];
            if (void 0 === Am || !Am.has()) continue;
            const Dm = xm[Bm];
            if (void 0 === Dm) continue;
            mm[Hm.offset++] = 255, UH.number(mm, Dm, Hm);
            const Pm = Am.encDescriptor,
              Lm = Pm.encoder,
              Fm = Pm.metadata;
            Am.forEach(((Um, dm) => {
              Um < 0 || fH.hasUnreliableAtIndex(Fm, Um) || Lm(this, mm, Am, Um, dm, Hm, !1, !1, Fm)
            }))
          }
        }
      }
      _emitStreamPriority(mm) {
        const Hm = this.root.streamTrees;
        if (0 === Hm.size) return;
        const Um = mm.id;
        for (const dm of Hm) {
          const Hm = dm,
            Am = Hm._stream,
            Dm = Am.pendingByView.get(Um);
          if (void 0 === Dm || 0 === Dm.size) continue;
          const Pm = Am.priorityByView?.get(Um),
            Lm = void 0 !== Pm,
            Fm = Am.priority,
            hm = Am.maxPerTick,
            am = [],
            km = [];
          if (Lm || void 0 !== Fm) {
            const Um = [],
              dm = [];
            let xm = 0;
            for (const Am of Dm) {
              const Dm = Hm[bm](Am);
              if (void 0 === Dm) {
                km.push(Am);
                continue
              }
              const Bm = Lm ? Pm(Dm) : Fm(mm, Dm);
              if (xm < hm) {
                let mm = xm++;
                for (; mm > 0 && dm[mm - 1] < Bm;) dm[mm] = dm[mm - 1], Um[mm] = Um[mm - 1], mm--;
                dm[mm] = Bm, Um[mm] = Am
              } else if (Bm > dm[hm - 1]) {
                let mm = hm - 1;
                for (; mm > 0 && dm[mm - 1] < Bm;) dm[mm] = dm[mm - 1], Um[mm] = Um[mm - 1], mm--;
                dm[mm] = Bm, Um[mm] = Am
              }
            }
            for (let mm = 0; mm < xm; mm++) am.push(Um[mm])
          } else
            for (const mm of Dm) {
              if (am.length >= hm) break;
              am.push(mm)
            }
          for (const mm of km) Dm.delete(mm);
          const lm = am.length;
          let Im = Am.sentByView.get(Um);
          void 0 === Im && (Im = new Set, Am.sentByView.set(Um, Im));
          for (let Um = 0; Um < lm; Um++) {
            const dm = am[Um],
              Am = Hm[bm](dm);
            if (void 0 === Am) {
              Dm.delete(dm);
              continue
            }
            mm._addImmediate(Am);
            const Pm = Am[Rm];
            if (void 0 !== Pm) {
              const Hm = Am[Bm];
              let Um = mm.changes.get(Hm);
              void 0 === Um && (Um = new Map, mm.changes.set(Hm, Um));
              const dm = Pm.metadata;
              Pm.forEachLive((mm => {
                fH.hasUnreliableAtIndex(dm, mm) || Um.set(mm, xm.ADD)
              }))
            }
            Dm.delete(dm), Im.add(dm)
          }
        }
      }
      discardChanges() {
        const mm = this.root.changes;
        let Hm = mm.next;
        const Um = this.root;
        for (; Hm;) {
          const mm = Hm.next;
          Hm.changeTree.endEncode(), Um.releaseNode(Hm), Hm = mm
        }
        mm.next = void 0, mm.tail = void 0
      }
      discardUnreliableChanges() {
        const mm = this.root.unreliableChanges;
        let Hm = mm.next;
        const Um = this.root;
        for (; Hm;) {
          const mm = Hm.next;
          Hm.changeTree.endEncodeUnreliable(), Um.releaseNode(Hm), Hm = mm
        }
        mm.next = void 0, mm.tail = void 0
      }
      tryEncodeTypeId(mm, Hm, Um, dm) {
        const xm = this.context.getTypeId(Hm),
          Am = this.context.getTypeId(Um);
        void 0 !== Am ? xm !== Am && (mm[dm.offset++] = 213, UH.number(mm, Am, dm)) : console.warn(`@colyseus/schema WARNING: Class "${Um.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const mm = this.root;
        if (0 === mm.streamTrees.size) return !1;
        const Hm = 0 === mm.activeViews.size;
        for (const Um of mm.streamTrees)
          if (Hm ? CH(Um) : ZH(Um, mm)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class Wd extends Error {
      constructor(mm) {
        super(mm), this.name = "DecodingWarning"
      }
    }
    const Od = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class fd {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(mm, Hm) {
        let Um = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(mm, Hm), void 0 === Hm[Bm] ? (Od.value = mm, Object.defineProperty(Hm, Bm, Od)) : Hm[Bm] !== mm && (Hm[Bm] = mm), Um && (this.refCount[mm] = (this.refCount[mm] || 0) + 1), this.deletedRefs.has(mm) && this.deletedRefs.delete(mm)
      }
      removeRef(mm) {
        const Hm = this.refCount[mm];
        if (void 0 !== Hm)
          if (0 !== Hm)(this.refCount[mm] = Hm - 1) <= 0 && this.deletedRefs.add(mm);
          else try {
            const Hm = this.refs.get(mm);
            throw new Wd(`trying to remove refId '${mm}' with 0 refCount (${Hm.constructor.name}: ${JSON.stringify(Hm)})`)
          } catch (Px) {
            console.warn(Px)
          } else try {
            throw new Wd("trying to remove refId that doesn't exist: " + mm)
          } catch (Px) {
            console.warn(Px)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((mm => {
          if (this.refCount[mm] > 0) return;
          const Hm = this.refs.get(mm),
            Um = Hm.constructor[Symbol.metadata];
          if (null != Um)
            for (const dm in Um) {
              const mm = Hm[Um[dm].name];
              if ("object" === typeof mm && mm) {
                const Hm = mm[Bm];
                void 0 === Hm || this.deletedRefs.has(Hm) || this.removeRef(Hm)
              }
            } else "function" === typeof Hm[lm] && Array.from(Hm.values()).forEach((mm => {
              const Hm = mm[Bm];
              void 0 === Hm || this.deletedRefs.has(Hm) || this.removeRef(Hm)
            }));
          this.refs.delete(mm), delete this.refCount[mm], delete this.callbacks[mm]
        })), this.deletedRefs.clear()
      }
      addCallback(mm, Hm, Um) {
        if (void 0 === mm) {
          const mm = "number" === typeof Hm ? xm[Hm] : Hm;
          throw new Error(`Can't addCallback on '${mm}' (refId is undefined)`)
        }
        return this.callbacks[mm] || (this.callbacks[mm] = {}), this.callbacks[mm][Hm] || (this.callbacks[mm][Hm] = []), this.callbacks[mm][Hm].push(Um), () => this.removeCallback(mm, Hm, Um)
      }
      removeCallback(mm, Hm, Um) {
        const dm = this.callbacks?.[mm]?.[Hm]?.indexOf(Um);
        void 0 !== dm && -1 !== dm && od(this.callbacks[mm][Hm], dm)
      }
    }
    class Gd {
      context;
      state;
      root;
      currentRefId = 0;
      XT;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(mm, Hm) {
        this.setState(mm), this.context = Hm || new rH(mm.constructor)
      }
      setState(mm) {
        this.state = mm, this.root = new fd, this.root.addRef(0, mm)
      }
      decode(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const xm = void 0 !== this.XT ? [] : null,
          Am = this.root,
          Dm = mm.byteLength;
        let Bm = Um.constructor[Fm];
        for (this.currentRefId = 0; Hm.offset < Dm;) {
          if (mm[Hm.offset] == dm) {
            Hm.offset++, Um[pm]?.();
            const dm = pH.number(mm, Hm),
              xm = Am.refs.get(dm);
            xm ? (Um = xm, Bm = Um.constructor[Fm], this.currentRefId = dm) : (console.error(`"refId" not found: ${dm}`, {
              previousRef: Um,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(mm, Hm, Dm));
            continue
          } - 1 !== Bm(this, mm, Hm, Um, xm) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(mm, Hm, Dm))
        }
        return Um[pm]?.(), null !== this.resyncVisited && function(mm, Hm) {
          mm.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : rU(mm, mm.state, new Set, Hm)
        }(this, xm), null !== xm && this.XT?.(xm), Am.garbageCollectDeletedRefs(), xm
      }
      decodeResync(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(mm, Hm)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(mm, Hm, Um) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const xm = {
          offset: Hm.offset
        };
        for (; Hm.offset < Um && (mm[Hm.offset] !== dm || (xm.offset = Hm.offset + 1, !this.root.refs.has(pH.number(mm, xm))));) Hm.offset++
      }
      getInstanceType(mm, Hm, Um) {
        let dm;
        if (213 === mm[Hm.offset]) {
          Hm.offset++;
          const Um = pH.number(mm, Hm);
          dm = this.context.get(Um)
        }
        return dm || Um
      }
      createInstanceOfType(mm) {
        return mm.initializeForDecoder()
      }
      removeChildRefs(mm, Hm) {
        const Um = "string" !== typeof mm[lm],
          dm = mm[Bm];
        mm.forEach(((Am, Dm) => {
          Hm?.push({
            ref: mm,
            refId: dm,
            op: xm.DELETE,
            field: Dm,
            value: void 0,
            previousValue: Am
          }), Um && this.root.removeRef(Am[Bm])
        }))
      }
    }
    const wd = td({
        min: Rd.float64(),
        max: Rd.float64(),
        bits: Rd.uint8(),
        mode: Rd.uint8()
      }, "QuantizedDescriptor"),
      Yd = td({
        name: Rd.string(),
        type: Rd.string(),
        referencedType: Rd.number(),
        childPrimitive: Rd.string(),
        quantized: Rd.ref(wd).optional()
      }, "ReflectionField"),
      mx = td({
        id: Rd.number(),
        extendsId: Rd.number(),
        fields: Rd.array(Yd)
      }, "ReflectionType"),
      Hx = td({
        types: Rd.array(mx),
        rootType: Rd.number()
      }, "Reflection");

    function Ux(mm) {
      const Hm = mm.root,
        Um = Hm.callbacks,
        dm = new WeakMap;
      let Am;

      function Dm(mm, Um) {
        let Lm = Um.instance?.constructor[Symbol.metadata] || mm,
          Fm = Um.instance && "function" === typeof Um.instance.forEach || mm && !Zd.is(mm);
        if (Lm && !Fm) {
          const mm = function(mm, xm, Dm, Pm) {
            return Pm && void 0 !== Um.instance[xm] && !dm.has(Am) && Dm(Um.instance[xm], void 0), Hm.addCallback(mm[Bm], xm, Dm)
          };
          return new Proxy({
            listen: function(Hm, xm) {
              let Dm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (Um.instance) return mm(Um.instance, Hm, xm, Dm);
              {
                let Bm = () => {};
                return Um.onInstanceAvailable(((Um, Pm) => {
                  Bm = mm(Um, Hm, xm, Dm && Pm && !dm.has(Am))
                })), () => Bm()
              }
            },
            onChange: function(mm) {
              return Hm.addCallback(Um.instance[Bm], xm.REPLACE, mm)
            },
            bindTo: function(mm, dm) {
              return dm || (dm = Object.keys(Lm).map((mm => Lm[mm].name))), Hm.addCallback(Um.instance[Bm], xm.REPLACE, (() => {
                dm.forEach((Hm => mm[Hm] = Um.instance[Hm]))
              }))
            }
          }, {
            get(mm, Hm) {
              const dm = Lm[Lm[Hm]];
              if (dm) {
                const mm = Um.instance?.[Hm],
                  xm = dm => {
                    const xm = Pm(Um.instance).listen(Hm, ((mm, Hm) => {
                      dm(mm, !1), xm?.()
                    }), !1);
                    void 0 !== mm?.[Bm] && dm(mm, !0)
                  };
                return Dm(dm.type, {
                  instance: void 0 !== mm?.[Bm] && mm,
                  parentInstance: Um.instance,
                  onInstanceAvailable: xm
                })
              }
              return mm[Hm]
            },
            has: (mm, Hm) => void 0 !== Lm[Hm],
            set(mm, Hm, Um) {
              throw new Error("not allowed")
            },
            deleteProperty(mm, Hm) {
              throw new Error("not allowed")
            }
          })
        } {
          const mm = function(mm, Um, Dm) {
              return Dm && mm.forEach(((mm, Hm) => Um(mm, Hm))), Hm.addCallback(mm[Bm], xm.ADD, ((mm, Hm) => {
                dm.set(Um, !0), Am = Um, Um(mm, Hm), dm.delete(Um), Am = void 0
              }))
            },
            Dm = function(mm, Um) {
              return Hm.addCallback(mm[Bm], xm.DELETE, Um)
            },
            Pm = function(mm, Um) {
              return Hm.addCallback(mm[Bm], xm.REPLACE, Um)
            };
          return new Proxy({
            ZC: function(Hm) {
              let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (Um.instance) return mm(Um.instance, Hm, xm && !dm.has(Am));
              if (Um.onInstanceAvailable) {
                let Dm = () => {};
                return Um.onInstanceAvailable(((Um, Bm) => {
                  Dm = mm(Um, Hm, xm && Bm && !dm.has(Am))
                })), () => Dm()
              }
            },
            xJ: function(mm) {
              if (Um.instance) return Dm(Um.instance, mm);
              if (Um.onInstanceAvailable) {
                let Hm = () => {};
                return Um.onInstanceAvailable((Um => {
                  Hm = Dm(Um, mm)
                })), () => Hm()
              }
            },
            onChange: function(mm) {
              if (Um.instance) return Pm(Um.instance, mm);
              if (Um.onInstanceAvailable) {
                let Hm = () => {};
                return Um.onInstanceAvailable((Um => {
                  Hm = Pm(Um, mm)
                })), () => Hm()
              }
            }
          }, {
            get(mm, Hm) {
              if (!mm[Hm]) throw new Error(`Can't access '${Hm}' through callback proxy. access the instance directly.`);
              return mm[Hm]
            },
            has: (mm, Hm) => void 0 !== mm[Hm],
            set(mm, Hm, Um) {
              throw new Error("not allowed")
            },
            deleteProperty(mm, Hm) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function Pm(mm) {
        return Dm(void 0, {
          instance: mm
        })
      }
      return mm.XT = function(mm) {
        const Hm = new Set;
        for (let dm = 0, Am = mm.length; dm < Am; dm++) {
          const Am = mm[dm],
            Dm = Am.refId,
            Pm = Am.ref,
            Lm = Um[Dm];
          if (Lm) {
            if ((Am.op & xm.DELETE) === xm.DELETE && Zd.isSchema(Am.previousValue)) {
              const mm = Um[Am.previousValue[Bm]]?.[xm.DELETE];
              for (let Hm = mm?.length - 1; Hm >= 0; Hm--) mm[Hm]()
            }
            if (Zd.isSchema(Pm)) {
              if (!Hm.has(Dm)) {
                const mm = Lm?.[xm.REPLACE];
                for (let Hm = mm?.length - 1; Hm >= 0; Hm--) mm[Hm]()
              }
              if (Lm.hasOwnProperty(Am.field)) {
                const mm = Lm[Am.field];
                for (let Hm = mm?.length - 1; Hm >= 0; Hm--) mm[Hm](Am.value, Am.previousValue)
              }
            } else {
              if ((Am.op & xm.DELETE) === xm.DELETE) {
                if (void 0 !== Am.previousValue) {
                  const mm = Lm[xm.DELETE];
                  for (let Hm = mm?.length - 1; Hm >= 0; Hm--) mm[Hm](Am.previousValue, Am.dynamicIndex ?? Am.field)
                }
                if ((Am.op & xm.ADD) === xm.ADD) {
                  const mm = Lm[xm.ADD];
                  for (let Hm = mm?.length - 1; Hm >= 0; Hm--) mm[Hm](Am.value, Am.dynamicIndex ?? Am.field)
                }
              } else if ((Am.op & xm.ADD) === xm.ADD && Am.previousValue !== Am.value) {
                const mm = Lm[xm.ADD];
                for (let Hm = mm?.length - 1; Hm >= 0; Hm--) mm[Hm](Am.value, Am.dynamicIndex ?? Am.field)
              }
              if (Am.value !== Am.previousValue && (void 0 !== Am.value || void 0 !== Am.previousValue)) {
                const mm = Lm[xm.REPLACE];
                for (let Hm = mm?.length - 1; Hm >= 0; Hm--) mm[Hm](Am.value, Am.dynamicIndex ?? Am.field)
              }
            }
            Hm.add(Dm)
          }
        }
      }, Pm
    }

    function dx(mm, Hm) {
      mm.XT = Hm
    }
    Hx.encode = function(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const Um = mm.context,
        dm = new Hx,
        xm = new Vd(dm),
        Am = Um.schemas.get(mm.state.constructor);
      Am > 0 && (dm.rootType = Am);
      const Dm = new Set,
        Bm = {},
        Pm = mm => {
          if (void 0 === mm.extendsId || Dm.has(mm.extendsId)) {
            Dm.add(mm.id), dm.types.push(mm);
            const Hm = Bm[mm.id];
            void 0 !== Hm && (delete Bm[mm.id], Hm.forEach((mm => Pm(mm))))
          } else void 0 === Bm[mm.extendsId] && (Bm[mm.extendsId] = []), Bm[mm.extendsId].push(mm)
        };
      Um.schemas.forEach(((mm, Hm) => {
        const dm = new mx;
        dm.id = Number(mm);
        const xm = Object.getPrototypeOf(Hm);
        xm !== Zd && (dm.extendsId = Um.schemas.get(xm));
        const Am = Hm[Symbol.metadata];
        if (Am !== xm[Symbol.metadata]) {
          const mm = Am[Xm] ?? -1;
          for (let Hm = 0; Hm <= mm; Hm++) {
            const mm = Am[Hm];
            if (void 0 === mm) continue;
            const xm = mm.name;
            if (!Object.prototype.hasOwnProperty.call(Am, xm)) continue;
            const Dm = new Yd;
            let Bm;
            if (Dm.name = xm, "string" === typeof mm.type) Bm = mm.type;
            else if (uH(mm.type)) {
              const Hm = mm.type.quantized;
              Bm = "quantized";
              const Um = new wd;
              Um.min = Hm.min, Um.max = Hm.max, Um.bits = Hm.bits, Um.mode = Hm.wrap ? 1 : 0, Dm.quantized = Um
            } else {
              let Hm;
              Zd.is(mm.type) ? (Bm = "ref", Hm = mm.type) : (Bm = Object.keys(mm.type)[0], "string" === typeof mm.type[Bm] ? Dm.childPrimitive = mm.type[Bm] : Hm = mm.type[Bm]), Dm.referencedType = Hm ? Um.getTypeId(Hm) : -1
            }
            Dm.type = Bm, dm.fields.push(Dm)
          }
        }
        Pm(dm)
      }));
      for (const Lm in Bm) Bm[Lm].forEach((mm => dm.types.push(mm)));
      return xm.encodeAll(Hm).slice(0, Hm.offset)
    }, Hx.decode = function(mm, Hm) {
      const Um = new Hx;
      new Gd(Um).decode(mm, Hm);
      const dm = new rH;
      Um.types.forEach((mm => {
        const Hm = dm.get(mm.extendsId) ?? Zd,
          Um = class extends Hm {};
        rH.register(Um), dm.add(Um, mm.id)
      }), {});
      Um.types.forEach((mm => {
        const Hm = dm.get(mm.id),
          xm = fH.initialize(Hm),
          Am = [];
        let Dm = mm;
        do {
          Am.push(Dm), Dm = Um.types.find((mm => mm.id === Dm.extendsId))
        } while (Dm);
        let Bm = 0;
        Am.reverse().forEach((mm => {
          ((mm, Hm, Um) => {
            Hm.fields.forEach(((Hm, xm) => {
              const Am = Um + xm;
              if (void 0 !== Hm.quantized) {
                const Um = Hm.quantized;
                fH.addField(mm, Am, Hm.name, {
                  quantized: JH({
                    min: Um.min,
                    max: Um.max,
                    bits: Um.bits,
                    mode: 1 === Um.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== Hm.referencedType) {
                const Um = Hm.type,
                  xm = dm.get(Hm.referencedType) ?? Hm.childPrimitive;
                "ref" === Um ? fH.addField(mm, Am, Hm.name, xm) : fH.addField(mm, Am, Hm.name, {
                  [Um]: xm
                })
              } else fH.addField(mm, Am, Hm.name, Hm.type)
            }))
          })(xm, mm, Bm), Bm += mm.fields.length
        }))
      }));
      const xm = new(dm.get(Um.rootType || 0));
      return new Gd(xm, dm)
    }, Hx.makeEncodable = function(mm) {
      const Hm = mm[Symbol.metadata];
      if (!Hm) return mm;
      const Um = Hm[Xm];
      if (void 0 === Um) return mm;
      for (let dm = 0; dm <= Um; dm++) {
        const Um = Hm[dm];
        Um && fH.defineField(mm, Hm, dm, Um.name, Um.type)
      }
      return Object.prototype.hasOwnProperty.call(mm, qm) && delete mm[qm], mm
    };
    class xx {
      mb;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(mm) {
        this.mb = mm, this.mb.XT = this.XT.bind(this)
      }
      get callbacks() {
        return this.mb.root.callbacks
      }
      get state() {
        return this.mb.state
      }
      addCallback(mm, Hm, Um) {
        return this.mb.root.addCallback(mm, Hm, Um)
      }
      addCallbackOrWaitCollectionAvailable(mm, Hm, Um, dm) {
        let Am = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Dm = () => {};
        const Pm = () => Dm(),
          Lm = mm[Hm];
        if (Lm && void 0 !== Lm[Bm]) return Am = Am && !1 === this.isTriggering, Um === xm.ADD && Am && Lm.forEach(((mm, Hm) => {
          dm(mm, Hm)
        })), this.addCallback(Lm[Bm], Um, dm);
        {
          let xm;
          return xm = this.addCallback(mm[Bm], Hm, ((mm, Hm) => {
            null !== mm && void 0 !== mm && (xm(), Dm = this.addCallback(mm[Bm], Um, dm))
          })), Dm = xm, Pm
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(mm, Hm, Um) {
        let dm = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        dm = dm && !1 === this.isTriggering;
        const xm = mm[Hm];
        return dm && null !== xm && void 0 !== xm && Um(xm, void 0), this.addCallback(mm[Bm], Hm, Um)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const mm = arguments.length <= 0 ? void 0 : arguments[0],
            Hm = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(mm[Bm], xm.REPLACE, Hm)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], xm.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], xm.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      ZC() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], xm.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], xm.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      xJ() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], xm.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], xm.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(mm, Hm, Um) {
        let dm = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Am = mm.constructor[Symbol.metadata];
        Um || (Um = Object.keys(Am).filter((mm => !isNaN(Number(mm)))).map((mm => Am[mm].name)));
        const Dm = () => {
          for (const dm of Um) {
            const Um = mm[dm];
            void 0 !== Um && (Hm[dm] = Um)
          }
        };
        return dm && Dm(), this.addCallback(mm[Bm], xm.REPLACE, Dm)
      }
      XT(mm) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let Hm = 0, Um = mm.length; Hm < Um; Hm++) {
          const Um = mm[Hm],
            dm = Um.refId,
            Am = Um.ref,
            Dm = this.callbacks[dm];
          if (Dm) {
            if ((Um.op & xm.DELETE) === xm.DELETE && Zd.isSchema(Um.previousValue)) {
              const mm = Um.previousValue[Bm],
                Hm = this.callbacks[mm]?.[xm.DELETE];
              if (Hm)
                for (let Um = Hm.length - 1; Um >= 0; Um--) try {
                  Hm[Um]()
                } catch (Px) {
                  console.error(Px)
                }
            }
            if (Zd.isSchema(Am)) {
              if (!this.uniqueRefIds.has(dm)) {
                const mm = Dm[xm.REPLACE];
                if (mm)
                  for (let Hm = mm.length - 1; Hm >= 0; Hm--) try {
                    mm[Hm]()
                  } catch (Px) {
                    console.error(Px)
                  }
              }
              const mm = Dm[Um.field];
              if (mm)
                for (let Hm = mm.length - 1; Hm >= 0; Hm--) try {
                  mm[Hm](Um.value, Um.previousValue)
                } catch (Px) {
                  console.error(Px)
                }
            } else {
              const mm = Um.dynamicIndex ?? Um.field;
              if ((Um.op & xm.DELETE) === xm.DELETE) {
                if (void 0 !== Um.previousValue) {
                  const Hm = Dm[xm.DELETE];
                  if (Hm)
                    for (let dm = Hm.length - 1; dm >= 0; dm--) try {
                      Hm[dm](Um.previousValue, mm)
                    } catch (Px) {
                      console.error(Px)
                    }
                }
                if ((Um.op & xm.ADD) === xm.ADD) {
                  const Hm = Dm[xm.ADD];
                  if (Hm)
                    for (let dm = Hm.length - 1; dm >= 0; dm--) try {
                      Hm[dm](Um.value, mm)
                    } catch (Px) {
                      console.error(Px)
                    }
                }
              } else if ((Um.op & xm.ADD) === xm.ADD && Um.previousValue !== Um.value) {
                const Hm = Dm[xm.ADD];
                if (Hm)
                  for (let dm = Hm.length - 1; dm >= 0; dm--) try {
                    Hm[dm](Um.value, mm)
                  } catch (Px) {
                    console.error(Px)
                  }
              }
              if (Um.value !== Um.previousValue) {
                const Hm = Dm[xm.REPLACE];
                if (Hm)
                  for (let dm = Hm.length - 1; dm >= 0; dm--) try {
                    Hm[dm](mm, Um.value)
                  } catch (Px) {
                    console.error(Px)
                  }
              }
            }
            this.uniqueRefIds.add(dm)
          }
        }
        this.isTriggering = !1
      }
    }
    const Ax = {
      get(mm) {
        if (mm instanceof Gd) return new xx(mm);
        if ("mb" in mm.oR) return new xx(mm.oR.mb);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(mm) {
        if (mm instanceof Gd) return Ux(mm);
        if ("mb" in mm.oR) return Ux(mm.oR.mb);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (mm, Hm) => dx(mm, Hm)
    };
    class Dx {
      _free = [];
      _factory;
      _maxSize;
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = mm, this._maxSize = Hm.maxSize ?? 1 / 0;
        const Um = Hm.preallocate ?? 0;
        for (let dm = 0; dm < Um; dm++) this._free.push(mm())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(mm) {
        Zd.reset(mm), this._free.length < this._maxSize && this._free.push(mm)
      }
      get size() {
        return this._free.length
      }
    }

    function Bx(mm) {
      return new Dx((() => new mm), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    QH("map", {
      constructor: Ad
    }), QH("array", {
      constructor: dd
    }), QH("set", {
      constructor: Bd
    }), QH("collection", {
      constructor: Dd
    })
  },
  14070: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      __addDisposableResource: () => um,
      __assign: () => Am,
      __asyncDelegator: () => cm,
      __asyncGenerator: () => qm,
      __asyncValues: () => Xm,
      __await: () => Qm,
      __awaiter: () => km,
      __classPrivateFieldGet: () => om,
      __classPrivateFieldIn: () => Jm,
      __classPrivateFieldSet: () => zm,
      __createBinding: () => lm,
      __decorate: () => Bm,
      __disposeResources: () => em,
      __esDecorate: () => Lm,
      __exportStar: () => Im,
      __extends: () => xm,
      __generator: () => Rm,
      __importDefault: () => nm,
      __importStar: () => Cm,
      __makeTemplateObject: () => tm,
      __metadata: () => am,
      __param: () => Pm,
      __propKey: () => hm,
      __read: () => sm,
      __rest: () => Dm,
      __rewriteRelativeImportExtension: () => Sm,
      __runInitializers: () => Fm,
      __setFunctionName: () => bm,
      __spread: () => pm,
      __spreadArray: () => Km,
      __spreadArrays: () => Mm,
      __values: () => Nm,
      default: () => rm
    });
    var dm = function(mm, Hm) {
      return dm = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(mm, Hm) {
        mm.__proto__ = Hm
      } || function(mm, Hm) {
        for (var Um in Hm) Object.prototype.hasOwnProperty.call(Hm, Um) && (mm[Um] = Hm[Um])
      }, dm(mm, Hm)
    };

    function xm(mm, Hm) {
      if ("function" !== typeof Hm && null !== Hm) throw new TypeError("Class extends value " + String(Hm) + " is not a constructor or null");

      function Um() {
        this.constructor = mm
      }
      dm(mm, Hm), mm.prototype = null === Hm ? Object.create(Hm) : (Um.prototype = Hm.prototype, new Um)
    }
    var Am = function() {
      return Am = Object.assign || function(mm) {
        for (var Hm, Um = 1, dm = arguments.length; Um < dm; Um++)
          for (var xm in Hm = arguments[Um]) Object.prototype.hasOwnProperty.call(Hm, xm) && (mm[xm] = Hm[xm]);
        return mm
      }, Am.apply(this, arguments)
    };

    function Dm(mm, Hm) {
      var Um = {};
      for (var dm in mm) Object.prototype.hasOwnProperty.call(mm, dm) && Hm.indexOf(dm) < 0 && (Um[dm] = mm[dm]);
      if (null != mm && "function" === typeof Object.getOwnPropertySymbols) {
        var xm = 0;
        for (dm = Object.getOwnPropertySymbols(mm); xm < dm.length; xm++) Hm.indexOf(dm[xm]) < 0 && Object.prototype.propertyIsEnumerable.call(mm, dm[xm]) && (Um[dm[xm]] = mm[dm[xm]])
      }
      return Um
    }

    function Bm(mm, Hm, Um, dm) {
      var xm, Am = arguments.length,
        Dm = Am < 3 ? Hm : null === dm ? dm = Object.getOwnPropertyDescriptor(Hm, Um) : dm;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) Dm = Reflect.decorate(mm, Hm, Um, dm);
      else
        for (var Bm = mm.length - 1; Bm >= 0; Bm--)(xm = mm[Bm]) && (Dm = (Am < 3 ? xm(Dm) : Am > 3 ? xm(Hm, Um, Dm) : xm(Hm, Um)) || Dm);
      return Am > 3 && Dm && Object.defineProperty(Hm, Um, Dm), Dm
    }

    function Pm(mm, Hm) {
      return function(Um, dm) {
        Hm(Um, dm, mm)
      }
    }

    function Lm(mm, Hm, Um, dm, xm, Am) {
      function Dm(mm) {
        if (void 0 !== mm && "function" !== typeof mm) throw new TypeError("Function expected");
        return mm
      }
      for (var Bm, Pm = dm.kind, Lm = "getter" === Pm ? "get" : "setter" === Pm ? "set" : "value", Fm = !Hm && mm ? dm.static ? mm : mm.prototype : null, hm = Hm || (Fm ? Object.getOwnPropertyDescriptor(Fm, dm.name) : {}), bm = !1, am = Um.length - 1; am >= 0; am--) {
        var km = {};
        for (var Rm in dm) km[Rm] = "access" === Rm ? {} : dm[Rm];
        for (var Rm in dm.access) km.access[Rm] = dm.access[Rm];
        km.addInitializer = function(mm) {
          if (bm) throw new TypeError("Cannot add initializers after decoration has completed");
          Am.push(Dm(mm || null))
        };
        var lm = (0, Um[am])("accessor" === Pm ? {
          get: hm.get,
          set: hm.set
        } : hm[Lm], km);
        if ("accessor" === Pm) {
          if (void 0 === lm) continue;
          if (null === lm || "object" !== typeof lm) throw new TypeError("Object expected");
          (Bm = Dm(lm.get)) && (hm.get = Bm), (Bm = Dm(lm.set)) && (hm.set = Bm), (Bm = Dm(lm.init)) && xm.unshift(Bm)
        } else(Bm = Dm(lm)) && ("field" === Pm ? xm.unshift(Bm) : hm[Lm] = Bm)
      }
      Fm && Object.defineProperty(Fm, dm.name, hm), bm = !0
    }

    function Fm(mm, Hm, Um) {
      for (var dm = arguments.length > 2, xm = 0; xm < Hm.length; xm++) Um = dm ? Hm[xm].call(mm, Um) : Hm[xm].call(mm);
      return dm ? Um : void 0
    }

    function hm(mm) {
      return "symbol" === typeof mm ? mm : "".concat(mm)
    }

    function bm(mm, Hm, Um) {
      return "symbol" === typeof Hm && (Hm = Hm.description ? "[".concat(Hm.description, "]") : ""), Object.defineProperty(mm, "name", {
        configurable: !0,
        value: Um ? "".concat(Um, " ", Hm) : Hm
      })
    }

    function am(mm, Hm) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(mm, Hm)
    }

    function km(mm, Hm, Um, dm) {
      return new(Um || (Um = Promise))((function(xm, Am) {
        function Dm(mm) {
          try {
            Pm(dm.next(mm))
          } catch (Hm) {
            Am(Hm)
          }
        }

        function Bm(mm) {
          try {
            Pm(dm.throw(mm))
          } catch (Hm) {
            Am(Hm)
          }
        }

        function Pm(mm) {
          var Hm;
          mm.done ? xm(mm.value) : (Hm = mm.value, Hm instanceof Um ? Hm : new Um((function(mm) {
            mm(Hm)
          }))).then(Dm, Bm)
        }
        Pm((dm = dm.apply(mm, Hm || [])).next())
      }))
    }

    function Rm(mm, Hm) {
      var Um, dm, xm, Am = {
          label: 0,
          sent: function() {
            if (1 & xm[0]) throw xm[1];
            return xm[1]
          },
          trys: [],
          ops: []
        },
        Dm = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return Dm.next = Bm(0), Dm.throw = Bm(1), Dm.return = Bm(2), "function" === typeof Symbol && (Dm[Symbol.iterator] = function() {
        return this
      }), Dm;

      function Bm(Bm) {
        return function(Pm) {
          return function(Bm) {
            if (Um) throw new TypeError("Generator is already executing.");
            for (; Dm && (Dm = 0, Bm[0] && (Am = 0)), Am;) try {
              if (Um = 1, dm && (xm = 2 & Bm[0] ? dm.return : Bm[0] ? dm.throw || ((xm = dm.return) && xm.call(dm), 0) : dm.next) && !(xm = xm.call(dm, Bm[1])).done) return xm;
              switch (dm = 0, xm && (Bm = [2 & Bm[0], xm.value]), Bm[0]) {
                case 0:
                case 1:
                  xm = Bm;
                  break;
                case 4:
                  return Am.label++, {
                    value: Bm[1],
                    done: !1
                  };
                case 5:
                  Am.label++, dm = Bm[1], Bm = [0];
                  continue;
                case 7:
                  Bm = Am.ops.pop(), Am.trys.pop();
                  continue;
                default:
                  if (!(xm = (xm = Am.trys).length > 0 && xm[xm.length - 1]) && (6 === Bm[0] || 2 === Bm[0])) {
                    Am = 0;
                    continue
                  }
                  if (3 === Bm[0] && (!xm || Bm[1] > xm[0] && Bm[1] < xm[3])) {
                    Am.label = Bm[1];
                    break
                  }
                  if (6 === Bm[0] && Am.label < xm[1]) {
                    Am.label = xm[1], xm = Bm;
                    break
                  }
                  if (xm && Am.label < xm[2]) {
                    Am.label = xm[2], Am.ops.push(Bm);
                    break
                  }
                  xm[2] && Am.ops.pop(), Am.trys.pop();
                  continue
              }
              Bm = Hm.call(mm, Am)
            } catch (Pm) {
              Bm = [6, Pm], dm = 0
            } finally {
              Um = xm = 0
            }
            if (5 & Bm[0]) throw Bm[1];
            return {
              value: Bm[0] ? Bm[1] : void 0,
              done: !0
            }
          }([Bm, Pm])
        }
      }
    }
    var lm = Object.create ? function(mm, Hm, Um, dm) {
      void 0 === dm && (dm = Um);
      var xm = Object.getOwnPropertyDescriptor(Hm, Um);
      xm && !("get" in xm ? !Hm.__esModule : xm.writable || xm.configurable) || (xm = {
        enumerable: !0,
        get: function() {
          return Hm[Um]
        }
      }), Object.defineProperty(mm, dm, xm)
    } : function(mm, Hm, Um, dm) {
      void 0 === dm && (dm = Um), mm[dm] = Hm[Um]
    };

    function Im(mm, Hm) {
      for (var Um in mm) "default" === Um || Object.prototype.hasOwnProperty.call(Hm, Um) || lm(Hm, mm, Um)
    }

    function Nm(mm) {
      var Hm = "function" === typeof Symbol && Symbol.iterator,
        Um = Hm && mm[Hm],
        dm = 0;
      if (Um) return Um.call(mm);
      if (mm && "number" === typeof mm.length) return {
        next: function() {
          return mm && dm >= mm.length && (mm = void 0), {
            value: mm && mm[dm++],
            done: !mm
          }
        }
      };
      throw new TypeError(Hm ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function sm(mm, Hm) {
      var Um = "function" === typeof Symbol && mm[Symbol.iterator];
      if (!Um) return mm;
      var dm, xm, Am = Um.call(mm),
        Dm = [];
      try {
        for (;
          (void 0 === Hm || Hm-- > 0) && !(dm = Am.next()).done;) Dm.push(dm.value)
      } catch (Bm) {
        xm = {
          error: Bm
        }
      } finally {
        try {
          dm && !dm.done && (Um = Am.return) && Um.call(Am)
        } finally {
          if (xm) throw xm.error
        }
      }
      return Dm
    }

    function pm() {
      for (var mm = [], Hm = 0; Hm < arguments.length; Hm++) mm = mm.concat(sm(arguments[Hm]));
      return mm
    }

    function Mm() {
      for (var mm = 0, Hm = 0, Um = arguments.length; Hm < Um; Hm++) mm += arguments[Hm].length;
      var dm = Array(mm),
        xm = 0;
      for (Hm = 0; Hm < Um; Hm++)
        for (var Am = arguments[Hm], Dm = 0, Bm = Am.length; Dm < Bm; Dm++, xm++) dm[xm] = Am[Dm];
      return dm
    }

    function Km(mm, Hm, Um) {
      if (Um || 2 === arguments.length)
        for (var dm, xm = 0, Am = Hm.length; xm < Am; xm++) !dm && xm in Hm || (dm || (dm = Array.prototype.slice.call(Hm, 0, xm)), dm[xm] = Hm[xm]);
      return mm.concat(dm || Array.prototype.slice.call(Hm))
    }

    function Qm(mm) {
      return this instanceof Qm ? (this.v = mm, this) : new Qm(mm)
    }

    function qm(mm, Hm, Um) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var dm, xm = Um.apply(mm, Hm || []),
        Am = [];
      return dm = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), Dm("next"), Dm("throw"), Dm("return", (function(mm) {
        return function(Hm) {
          return Promise.resolve(Hm).then(mm, Lm)
        }
      })), dm[Symbol.asyncIterator] = function() {
        return this
      }, dm;

      function Dm(mm, Hm) {
        xm[mm] && (dm[mm] = function(Hm) {
          return new Promise((function(Um, dm) {
            Am.push([mm, Hm, Um, dm]) > 1 || Bm(mm, Hm)
          }))
        }, Hm && (dm[mm] = Hm(dm[mm])))
      }

      function Bm(mm, Hm) {
        try {
          (Um = xm[mm](Hm)).value instanceof Qm ? Promise.resolve(Um.value.v).then(Pm, Lm) : Fm(Am[0][2], Um)
        } catch (dm) {
          Fm(Am[0][3], dm)
        }
        var Um
      }

      function Pm(mm) {
        Bm("next", mm)
      }

      function Lm(mm) {
        Bm("throw", mm)
      }

      function Fm(mm, Hm) {
        mm(Hm), Am.shift(), Am.length && Bm(Am[0][0], Am[0][1])
      }
    }

    function cm(mm) {
      var Hm, Um;
      return Hm = {}, dm("next"), dm("throw", (function(mm) {
        throw mm
      })), dm("return"), Hm[Symbol.iterator] = function() {
        return this
      }, Hm;

      function dm(dm, xm) {
        Hm[dm] = mm[dm] ? function(Hm) {
          return (Um = !Um) ? {
            value: Qm(mm[dm](Hm)),
            done: !1
          } : xm ? xm(Hm) : Hm
        } : xm
      }
    }

    function Xm(mm) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var Hm, Um = mm[Symbol.asyncIterator];
      return Um ? Um.call(mm) : (mm = Nm(mm), Hm = {}, dm("next"), dm("throw"), dm("return"), Hm[Symbol.asyncIterator] = function() {
        return this
      }, Hm);

      function dm(Um) {
        Hm[Um] = mm[Um] && function(Hm) {
          return new Promise((function(dm, xm) {
            (function(mm, Hm, Um, dm) {
              Promise.resolve(dm).then((function(Hm) {
                mm({
                  value: Hm,
                  done: Um
                })
              }), Hm)
            })(dm, xm, (Hm = mm[Um](Hm)).done, Hm.value)
          }))
        }
      }
    }

    function tm(mm, Hm) {
      return Object.defineProperty ? Object.defineProperty(mm, "raw", {
        value: Hm
      }) : mm.raw = Hm, mm
    }
    var jm = Object.create ? function(mm, Hm) {
        Object.defineProperty(mm, "default", {
          enumerable: !0,
          value: Hm
        })
      } : function(mm, Hm) {
        mm.default = Hm
      },
      Zm = function(mm) {
        return Zm = Object.getOwnPropertyNames || function(mm) {
          var Hm = [];
          for (var Um in mm) Object.prototype.hasOwnProperty.call(mm, Um) && (Hm[Hm.length] = Um);
          return Hm
        }, Zm(mm)
      };

    function Cm(mm) {
      if (mm && mm.__esModule) return mm;
      var Hm = {};
      if (null != mm)
        for (var Um = Zm(mm), dm = 0; dm < Um.length; dm++) "default" !== Um[dm] && lm(Hm, mm, Um[dm]);
      return jm(Hm, mm), Hm
    }

    function nm(mm) {
      return mm && mm.__esModule ? mm : {
        default: mm
      }
    }

    function om(mm, Hm, Um, dm) {
      if ("a" === Um && !dm) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof Hm ? mm !== Hm || !dm : !Hm.has(mm)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === Um ? dm : "a" === Um ? dm.call(mm) : dm ? dm.value : Hm.get(mm)
    }

    function zm(mm, Hm, Um, dm, xm) {
      if ("m" === dm) throw new TypeError("Private method is not writable");
      if ("a" === dm && !xm) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof Hm ? mm !== Hm || !xm : !Hm.has(mm)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === dm ? xm.call(mm, Um) : xm ? xm.value = Um : Hm.set(mm, Um), Um
    }

    function Jm(mm, Hm) {
      if (null === Hm || "object" !== typeof Hm && "function" !== typeof Hm) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof mm ? Hm === mm : mm.has(Hm)
    }

    function um(mm, Hm, Um) {
      if (null !== Hm && void 0 !== Hm) {
        if ("object" !== typeof Hm && "function" !== typeof Hm) throw new TypeError("Object expected.");
        var dm, xm;
        if (Um) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          dm = Hm[Symbol.asyncDispose]
        }
        if (void 0 === dm) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          dm = Hm[Symbol.dispose], Um && (xm = dm)
        }
        if ("function" !== typeof dm) throw new TypeError("Object not disposable.");
        xm && (dm = function() {
          try {
            xm.call(this)
          } catch (mm) {
            return Promise.reject(mm)
          }
        }), mm.stack.push({
          value: Hm,
          dispose: dm,
          async: Um
        })
      } else Um && mm.stack.push({
        async: !0
      });
      return Hm
    }
    var Tm = "function" === typeof SuppressedError ? SuppressedError : function(mm, Hm, Um) {
      var dm = new Error(Um);
      return dm.name = "SuppressedError", dm.error = mm, dm.suppressed = Hm, dm
    };

    function em(mm) {
      function Hm(Hm) {
        mm.error = mm.hasError ? new Tm(Hm, mm.error, "An error was suppressed during disposal.") : Hm, mm.hasError = !0
      }
      var Um, dm = 0;
      return function xm() {
        for (; Um = mm.stack.pop();) try {
          if (!Um.async && 1 === dm) return dm = 0, mm.stack.push(Um), Promise.resolve().then(xm);
          if (Um.dispose) {
            var Am = Um.dispose.call(Um.value);
            if (Um.async) return dm |= 2, Promise.resolve(Am).then(xm, (function(mm) {
              return Hm(mm), xm()
            }))
          } else dm |= 1
        } catch (Dm) {
          Hm(Dm)
        }
        if (1 === dm) return mm.hasError ? Promise.reject(mm.error) : Promise.resolve();
        if (mm.hasError) throw mm.error
      }()
    }

    function Sm(mm, Hm) {
      return "string" === typeof mm && /^\.\.?\//.test(mm) ? mm.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(mm, Um, dm, xm, Am) {
        return Um ? Hm ? ".jsx" : ".js" : !dm || xm && Am ? dm + xm + "." + Am.toLowerCase() + "js" : mm
      })) : mm
    }
    const rm = {
      __extends: xm,
      __assign: Am,
      __rest: Dm,
      __decorate: Bm,
      __param: Pm,
      __esDecorate: Lm,
      __runInitializers: Fm,
      __propKey: hm,
      __setFunctionName: bm,
      __metadata: am,
      __awaiter: km,
      __generator: Rm,
      __createBinding: lm,
      __exportStar: Im,
      __values: Nm,
      __read: sm,
      __spread: pm,
      __spreadArrays: Mm,
      __spreadArray: Km,
      __await: Qm,
      __asyncGenerator: qm,
      __asyncDelegator: cm,
      __asyncValues: Xm,
      __makeTemplateObject: tm,
      __importStar: Cm,
      __importDefault: nm,
      __classPrivateFieldGet: om,
      __classPrivateFieldSet: zm,
      __classPrivateFieldIn: Jm,
      __addDisposableResource: um,
      __disposeResources: em,
      __rewriteRelativeImportExtension: Sm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);