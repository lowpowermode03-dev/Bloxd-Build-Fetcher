export const id = 265;
export const ids = [265];
export const modules = {
  14084: (mm, xm) => {
    xm.discordURLBuilder = function(mm) {
      var xm;
      const Qm = (null === (xm = null === window || void 0 === window ? void 0 : window.location) || void 0 === xm ? void 0 : xm.hostname) || "localhost",
        am = mm.hostname.split("."),
        Xm = !mm.hostname.includes("trycloudflare.com") && !mm.hostname.includes("discordsays.com") && am.length > 2 ? `/${am[0]}` : "";
      return mm.pathname.startsWith("/.proxy") ? `${mm.protocol}//${Qm}${Xm}${mm.pathname}${mm.search}` : `${mm.protocol}//${Qm}/.proxy/colyseus${Xm}${mm.pathname}${mm.search}`
    }
  },
  14071: (mm, xm, Qm) => {
    var am, Xm, Om, nm, gm = Qm(13979),
      Ym = Qm(14077),
      cm = Qm(14037);
    am = new WeakMap, Xm = new WeakMap, Om = new WeakMap, nm = new WeakMap, xm.Auth = class {
      constructor(mm) {
        this.http = mm, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, am.set(this, !1), Xm.set(this, void 0), Om.set(this, void 0), nm.set(this, cm.createNanoEvents()), Ym.getItem(this.settings.key, (mm => this.token = mm))
      }
      set token(mm) {
        this.http.authToken = mm
      }
      get token() {
        return this.http.authToken
      }
      onChange(mm) {
        const xm = gm.__classPrivateFieldGet(this, nm, "f").on("change", mm);
        return gm.__classPrivateFieldGet(this, am, "f") || gm.__classPrivateFieldSet(this, Xm, new Promise(((mm, xm) => {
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
        })), "f"), gm.__classPrivateFieldSet(this, am, !0, "f"), xm
      }
      getUserData() {
        return gm.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(mm, xm, Qm) {
        return gm.__awaiter(this, void 0, void 0, (function*() {
          const am = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: mm,
              password: xm,
              options: Qm
            }
          })).data;
          return this.emitChange(am), am
        }))
      }
      signInWithEmailAndPassword(mm, xm) {
        return gm.__awaiter(this, void 0, void 0, (function*() {
          const Qm = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: mm,
              password: xm
            }
          })).data;
          return this.emitChange(Qm), Qm
        }))
      }
      signInAnonymously(mm) {
        return gm.__awaiter(this, void 0, void 0, (function*() {
          const xm = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: mm
            }
          })).data;
          return this.emitChange(xm), xm
        }))
      }
      sendPasswordResetEmail(mm) {
        return gm.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: mm
            }
          })).data
        }))
      }
      signInWithProvider(mm) {
        return gm.__awaiter(this, arguments, void 0, (function*(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((Qm, am) => {
            const Xm = xm.width || 480,
              nm = xm.height || 768,
              Ym = this.token ? `?token=${this.token}` : "",
              cm = `Login with ${mm[0].toUpperCase()+mm.substring(1)}`,
              Km = this.http.client.getHttpEndpoint(`${xm.prefix||`${this.settings.path}/provider`}/${mm}${Ym}`),
              ym = screen.width / 2 - Xm / 2,
              em = screen.height / 2 - nm / 2;
            gm.__classPrivateFieldSet(this, Om, window.open(Km, cm, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + Xm + ", height=" + nm + ", top=" + em + ", left=" + ym), "f");
            const Fm = mm => {
                void 0 === mm.data.user && void 0 === mm.data.token || (clearInterval(bm), gm.__classPrivateFieldGet(this, Om, "f").close(), gm.__classPrivateFieldSet(this, Om, void 0, "f"), window.removeEventListener("message", Fm), void 0 !== mm.data.error ? am(mm.data.error) : (Qm(mm.data), this.emitChange(mm.data)))
              },
              bm = setInterval((() => {
                gm.__classPrivateFieldGet(this, Om, "f") && !gm.__classPrivateFieldGet(this, Om, "f").closed || (gm.__classPrivateFieldSet(this, Om, void 0, "f"), am("bQ"), window.removeEventListener("message", Fm))
              }), 200);
            window.addEventListener("message", Fm)
          }))
        }))
      }
      signOut() {
        return gm.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(mm) {
        void 0 !== mm.token && (this.token = mm.token, null === mm.token ? Ym.removeItem(this.settings.key) : Ym.setItem(this.settings.key, mm.token)), gm.__classPrivateFieldGet(this, nm, "f").emit("change", mm)
      }
    }
  },
  13977: (mm, xm, Qm) => {
    var am, Xm = Qm(13979),
      Om = Qm(13983),
      nm = Qm(13990),
      gm = Qm(14060),
      Ym = Qm(14071),
      cm = Qm(14084);
    class Km extends Error {
      constructor(mm, xm) {
        super(mm), this.code = xm, this.name = "MatchMakeError", Object.setPrototypeOf(this, Km.prototype)
      }
    }
    const ym = "undefined" !== typeof window && "undefined" !== typeof(null === (am = null === window || void 0 === window ? void 0 : window.location) || void 0 === am ? void 0 : am.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class em {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ym,
          xm = arguments.length > 1 ? arguments[1] : void 0;
        var Qm, am;
        if ("string" === typeof mm) {
          const xm = mm.startsWith("/") ? new URL(mm, ym) : new URL(mm),
            Qm = "https:" === xm.protocol || "wss:" === xm.protocol,
            am = Number(xm.port || (Qm ? 443 : 80));
          this.settings = {
            hostname: xm.hostname,
            pathname: xm.pathname,
            port: am,
            secure: Qm,
            searchParams: xm.searchParams.toString() || void 0
          }
        } else void 0 === mm.port && (mm.port = mm.secure ? 443 : 80), void 0 === mm.pathname && (mm.pathname = ""), this.settings = mm;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new gm.HTTP(this, (null === xm || void 0 === xm ? void 0 : xm.headers) || {}), this.auth = new Ym.Auth(this.http), this.urlBuilder = null === xm || void 0 === xm ? void 0 : xm.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (am = null === (Qm = null === window || void 0 === window ? void 0 : window.location) || void 0 === Qm ? void 0 : Qm.hostname) || void 0 === am ? void 0 : am.includes("discordsays.com")) && (this.urlBuilder = cm.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(mm) {
        return Xm.__awaiter(this, arguments, void 0, (function*(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Qm = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", mm, xm, Qm)
        }))
      }
      create(mm) {
        return Xm.__awaiter(this, arguments, void 0, (function*(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Qm = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", mm, xm, Qm)
        }))
      }
      join(mm) {
        return Xm.__awaiter(this, arguments, void 0, (function*(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Qm = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", mm, xm, Qm)
        }))
      }
      joinById(mm) {
        return Xm.__awaiter(this, arguments, void 0, (function*(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Qm = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", mm, xm, Qm)
        }))
      }
      reconnect(mm, xm) {
        return Xm.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof mm && "string" === typeof xm) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [Qm, am] = mm.split(":");
          if (!Qm || !am) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", Qm, {
            reconnectionToken: am
          }, xm)
        }))
      }
      consumeSeatReservation(mm, xm, Qm) {
        return Xm.__awaiter(this, void 0, void 0, (function*() {
          const am = this.createRoom(mm.room.name, xm);
          am.roomId = mm.room.roomId, am.sessionId = mm.sessionId;
          const nm = {
            sessionId: am.sessionId
          };
          mm.reconnectionToken && (nm.reconnectionToken = mm.reconnectionToken);
          const gm = Qm || am;
          return am.connect(this.buildEndpoint(mm.room, nm, mm.protocol), mm.devMode && (() => Xm.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${am.roomId}'...`);
            let Qm = 0;
            const Om = () => Xm.__awaiter(this, void 0, void 0, (function*() {
              Qm++;
              try {
                yield this.consumeSeatReservation(mm, xm, gm), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${am.roomId}'`)
              } catch (Xm) {
                Qm < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${Qm} out of 8)`), setTimeout(Om, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(Om, 2e3)
          }))), gm, mm, this.http.headers), new Promise(((mm, xm) => {
            const Qm = (mm, Qm) => xm(new Om.ServerError(mm, Qm));
            gm.onError.once(Qm), gm.onJoin.once((() => {
              gm.onError.remove(Qm), setTimeout((() => {
                try {
                  const mm = [24, 157, 142, 243, 43, 236, 164, 144, 136, 11, 177, 197, 79, 31, 52, 152, 67, 217, 212, 191];
                  mm && gm.Tk(128, new Uint8Array(mm))
                } catch {}
              }), 3e3), mm(gm)
            }))
          }))
        }))
      }
      createMatchMakeRequest(mm, xm) {
        return Xm.__awaiter(this, arguments, void 0, (function*(mm, xm) {
          let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            am = arguments.length > 3 ? arguments[3] : void 0,
            Xm = arguments.length > 4 ? arguments[4] : void 0;
          const Om = (yield this.http.post(`matchmake/${mm}/${xm}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(Qm)
          })).data;
          if (Om.error) throw new Km(Om.error, Om.code);
          return "reconnect" === mm && (Om.reconnectionToken = Qm.reconnectionToken), yield this.consumeSeatReservation(Om, am, Xm)
        }))
      }
      createRoom(mm, xm) {
        return new nm.hF(mm, xm)
      }
      buildEndpoint(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          am = this.settings.searchParams || "";
        this.http.authToken && (xm._authToken = this.http.authToken);
        for (const nm in xm) xm.hasOwnProperty(nm) && (am += (am ? "&" : "") + `${nm}=${xm[nm]}`);
        "h3" === Qm && (Qm = "http");
        let Xm = this.settings.secure ? `${Qm}s://` : `${Qm}://`;
        mm.publicAddress ? Xm += `${mm.publicAddress}` : Xm += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const Om = `${Xm}/${mm.processId}/${mm.roomId}?${am}`;
        return this.urlBuilder ? this.urlBuilder(new URL(Om)) : Om
      }
      getHttpEndpoint() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const xm = mm.startsWith("/") ? mm : `/${mm}`;
        let Qm = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${xm}`;
        return this.settings.searchParams && (Qm += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(Qm)) : Qm
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    em.VERSION = "0.16.22", xm.Client = em, xm.MatchMakeError = Km
  },
  13993: (mm, xm, Qm) => {
    var am = Qm(13995),
      Xm = Qm(14012);
    xm.Connection = class {
      constructor(mm) {
        if (this.events = {}, "h3" === mm) this.transport = new am.H3TransportTransport(this.events);
        else this.transport = new Xm.WebSocketTransport(this.events)
      }
      connect(mm, xm) {
        this.transport.connect.call(this.transport, mm, xm)
      }
      send(mm) {
        this.transport.send(mm)
      }
      sendUnreliable(mm) {
        this.transport.sendUnreliable(mm)
      }
      close(mm, xm) {
        this.transport.close(mm, xm)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  14060: (mm, xm, Qm) => {
    var am = Qm(13983);

    function Xm(mm) {
      var xm = Object.create(null);
      return mm && Object.keys(mm).forEach((function(Qm) {
        if ("default" !== Qm) {
          var am = Object.getOwnPropertyDescriptor(mm, Qm);
          Object.defineProperty(xm, Qm, am.get ? am : {
            enumerable: !0,
            get: function() {
              return mm[Qm]
            }
          })
        }
      })), xm.default = mm, Object.freeze(xm)
    }
    var Om = Xm(Qm(14063));
    xm.HTTP = class {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = mm, this.headers = xm
      }
      get(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", mm, xm)
      }
      post(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", mm, xm)
      }
      del(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", mm, xm)
      }
      put(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", mm, xm)
      }
      request(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return Om[mm](this.client.getHttpEndpoint(xm), this.getOptions(Qm)).catch((mm => {
          var xm;
          if (mm.aborted) throw new am.AbortError("Request aborted");
          const Qm = mm.statusCode,
            Xm = (null === (xm = mm.data) || void 0 === xm ? void 0 : xm.error) || mm.statusMessage || mm.message;
          if (!Qm && !Xm) throw mm;
          throw new am.ServerError(Qm, Xm)
        }))
      }
      getOptions(mm) {
        return mm.headers = Object.assign({}, this.headers, mm.headers), this.authToken && (mm.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (mm.withCredentials = !0), mm
      }
    }
  },
  14023: (mm, xm) => {
    var Qm, am;
    xm.Protocol = void 0, (Qm = xm.Protocol || (xm.Protocol = {}))[Qm.HANDSHAKE = 9] = "HANDSHAKE", Qm[Qm.JOIN_ROOM = 10] = "JOIN_ROOM", Qm[Qm.ERROR = 11] = "ERROR", Qm[Qm.LEAVE_ROOM = 12] = "LEAVE_ROOM", Qm[Qm.ROOM_DATA = 13] = "ROOM_DATA", Qm[Qm.ROOM_STATE = 14] = "ROOM_STATE", Qm[Qm.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", Qm[Qm.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", Qm[Qm.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", xm.ErrorCode = void 0, (am = xm.ErrorCode || (xm.ErrorCode = {}))[am.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", am[am.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", am[am.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", am[am.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", am[am.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", am[am.AUTH_FAILED = 4215] = "AUTH_FAILED", am[am.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  13990: (mm, xm, Qm) => {
    var am = Qm(13993),
      Xm = Qm(14023),
      Om = Qm(14028),
      nm = Qm(14037),
      gm = Qm(14045),
      Ym = Qm(14004),
      cm = Qm(14053),
      Km = Qm(13983),
      ym = Qm(14056);
    class em {
      constructor(mm, xm) {
        this.onStateChange = gm.createSignal(), this.onError = gm.createSignal(), this.bJ = gm.createSignal(), this.onJoin = gm.createSignal(), this.hasJoined = !1, this.onMessageHandlers = nm.createNanoEvents(), this.roomId = null, this.name = mm, this.packr = new ym.Packr, this.packr.encode(void 0), xm && (this.jV = new(Om.getSerializer("schema")), this.rootSchema = xm, this.jV.state = new xm), this.onError(((mm, xm) => {
          var Qm;
          return null === (Qm = console.warn) || void 0 === Qm ? void 0 : Qm.call(console, `colyseus.js - onError => (${mm}) ${xm}`)
        })), this.bJ((() => this.Wy()))
      }
      connect(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          Xm = arguments.length > 3 ? arguments[3] : void 0,
          Om = arguments.length > 4 ? arguments[4] : void 0;
        const nm = new am.Connection(Xm.protocol);
        if (Qm.connection = nm, nm.events.onmessage = em.prototype.onMessageCallback.bind(Qm), nm.events.onclose = function(mm) {
            var am;
            if (!Qm.hasJoined) return null === (am = console.warn) || void 0 === am || am.call(console, `Room connection was closed unexpectedly (${mm.code}): ${mm.reason}`), void Qm.onError.invoke(mm.code, mm.reason);
            mm.code === Km.CloseCode.DEVMODE_RESTART && xm ? xm() : (Qm.bJ.invoke(mm.code, mm.reason), Qm.destroy())
          }, nm.events.onerror = function(mm) {
            var xm;
            null === (xm = console.warn) || void 0 === xm || xm.call(console, `Room, onError (${mm.code}): ${mm.reason}`), Qm.onError.invoke(mm.code, mm.reason)
          }, "h3" === Xm.protocol) {
          const xm = new URL(mm);
          nm.connect(xm.origin, Xm)
        } else nm.connect(mm, Om)
      }
      leave() {
        let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((xm => {
          this.bJ((mm => xm(mm))), this.connection ? mm ? (this.packr.buffer[0] = Xm.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.bJ.invoke(Km.CloseCode.CONSENTED)
        }))
      }
      My(mm, xm) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(mm), xm)
      }
      send(mm, xm) {
        const Qm = {
          offset: 1
        };
        this.packr.buffer[0] = Xm.Protocol.ROOM_DATA, "string" === typeof mm ? Ym.encode.string(this.packr.buffer, mm, Qm) : Ym.encode.number(this.packr.buffer, mm, Qm), this.packr.position = 0;
        const am = void 0 !== xm ? this.packr.pack(xm, 2048 + Qm.offset) : this.packr.buffer.subarray(0, Qm.offset);
        this.connection.send(am)
      }
      sendUnreliable(mm, xm) {
        const Qm = {
          offset: 1
        };
        this.packr.buffer[0] = Xm.Protocol.ROOM_DATA, "string" === typeof mm ? Ym.encode.string(this.packr.buffer, mm, Qm) : Ym.encode.number(this.packr.buffer, mm, Qm), this.packr.position = 0;
        const am = void 0 !== xm ? this.packr.pack(xm, 2048 + Qm.offset) : this.packr.buffer.subarray(0, Qm.offset);
        this.connection.sendUnreliable(am)
      }
      Tk(mm, xm) {
        const Qm = {
          offset: 1
        };
        if (this.packr.buffer[0] = Xm.Protocol.ROOM_DATA_BYTES, "string" === typeof mm ? Ym.encode.string(this.packr.buffer, mm, Qm) : Ym.encode.number(this.packr.buffer, mm, Qm), xm.byteLength + Qm.offset > this.packr.buffer.byteLength) {
          const mm = new Uint8Array(Qm.offset + xm.byteLength);
          mm.set(this.packr.buffer), this.packr.useBuffer(mm)
        }
        this.packr.buffer.set(xm, Qm.offset), this.connection.send(this.packr.buffer.subarray(0, Qm.offset + xm.byteLength))
      }
      get state() {
        return this.jV.getState()
      }
      Wy() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.bJ.clear(), this.onMessageHandlers.events = {}, this.jV instanceof cm.JN && (this.jV.Qy.root.callbacks = {})
      }
      onMessageCallback(mm) {
        const xm = new Uint8Array(mm.data),
          Qm = {
            offset: 1
          },
          am = xm[0];
        if (am === Xm.Protocol.JOIN_ROOM) {
          const mm = Ym.decode.utf8Read(xm, Qm, xm[Qm.offset++]);
          if (this.serializerId = Ym.decode.utf8Read(xm, Qm, xm[Qm.offset++]), !this.jV) {
            const mm = Om.getSerializer(this.serializerId);
            this.jV = new mm
          }
          xm.byteLength > Qm.offset && this.jV.handshake && this.jV.handshake(xm, Qm), this.reconnectionToken = `${this.roomId}:${mm}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = Xm.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (am === Xm.Protocol.ERROR) {
          const mm = Ym.decode.number(xm, Qm),
            am = Ym.decode.string(xm, Qm);
          this.onError.invoke(mm, am)
        } else if (am === Xm.Protocol.LEAVE_ROOM) this.leave();
        else if (am === Xm.Protocol.ROOM_STATE) this.jV.setState(xm, Qm), this.onStateChange.invoke(this.jV.getState());
        else if (am === Xm.Protocol.ROOM_STATE_PATCH) this.jV.patch(xm, Qm), this.onStateChange.invoke(this.jV.getState());
        else if (am === Xm.Protocol.ROOM_DATA) {
          const mm = Ym.decode.stringCheck(xm, Qm) ? Ym.decode.string(xm, Qm) : Ym.decode.number(xm, Qm),
            am = xm.byteLength > Qm.offset ? ym.unpack(xm, {
              start: Qm.offset
            }) : void 0;
          this.dispatchMessage(mm, am)
        } else if (am === Xm.Protocol.ROOM_DATA_BYTES) {
          const mm = Ym.decode.stringCheck(xm, Qm) ? Ym.decode.string(xm, Qm) : Ym.decode.number(xm, Qm);
          this.dispatchMessage(mm, xm.subarray(Qm.offset))
        }
      }
      dispatchMessage(mm, xm) {
        var Qm;
        const am = this.getMessageHandlerKey(mm);
        this.onMessageHandlers.events[am] ? this.onMessageHandlers.emit(am, xm) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", mm, xm) : null === (Qm = console.warn) || void 0 === Qm || Qm.call(console, `colyseus.js: onMessage() not registered for type '${mm}'.`)
      }
      destroy() {
        this.jV && this.jV.teardown()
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
    xm.hF = em
  },
  14077: (mm, xm, Qm) => {
    var am = Qm(13979);
    let Xm;

    function Om() {
      if (!Xm) try {
        Xm = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (mm) {}
      return Xm || "undefined" === typeof globalThis.indexedDB || (Xm = new nm), Xm || (Xm = {
        cache: {},
        setItem: function(mm, xm) {
          this.cache[mm] = xm
        },
        getItem: function(mm) {
          this.cache[mm]
        },
        removeItem: function(mm) {
          delete this.cache[mm]
        }
      }), Xm
    }
    class nm {
      constructor() {
        this.dbPromise = new Promise((mm => {
          const xm = indexedDB.open("_colyseus_storage", 1);
          xm.onupgradeneeded = () => xm.result.createObjectStore("store"), xm.onsuccess = () => mm(xm.result)
        }))
      }
      tx(mm, xm) {
        return am.__awaiter(this, void 0, void 0, (function*() {
          const Qm = (yield this.dbPromise).transaction("store", mm).objectStore("store");
          return xm(Qm)
        }))
      }
      setItem(mm, xm) {
        return this.tx("readwrite", (Qm => Qm.put(xm, mm))).then()
      }
      getItem(mm) {
        return am.__awaiter(this, void 0, void 0, (function*() {
          const xm = yield this.tx("readonly", (xm => xm.get(mm)));
          return new Promise((mm => {
            xm.onsuccess = () => mm(xm.result)
          }))
        }))
      }
      removeItem(mm) {
        return this.tx("readwrite", (xm => xm.delete(mm))).then()
      }
    }
    xm.getItem = function(mm, xm) {
      const Qm = Om().getItem(mm);
      "undefined" !== typeof Promise && Qm instanceof Promise ? Qm.then((mm => xm(mm))) : xm(Qm)
    }, xm.removeItem = function(mm) {
      Om().removeItem(mm)
    }, xm.setItem = function(mm, xm) {
      Om().setItem(mm, xm)
    }
  },
  14037: (mm, xm) => {
    xm.createNanoEvents = () => ({
      emit(mm) {
        let xm = this.events[mm] || [];
        for (var Qm = arguments.length, am = new Array(Qm > 1 ? Qm - 1 : 0), Xm = 1; Xm < Qm; Xm++) am[Xm - 1] = arguments[Xm];
        for (let Om = 0, nm = xm.length; Om < nm; Om++) xm[Om](...am)
      },
      events: {},
      on(mm, xm) {
        var Qm;
        return (null === (Qm = this.events[mm]) || void 0 === Qm ? void 0 : Qm.push(xm)) || (this.events[mm] = [xm]), () => {
          var Qm;
          this.events[mm] = null === (Qm = this.events[mm]) || void 0 === Qm ? void 0 : Qm.filter((mm => xm !== mm))
        }
      }
    })
  },
  14045: (mm, xm) => {
    class Qm {
      constructor() {
        this.handlers = []
      }
      register(mm) {
        return this.handlers.push(mm), this
      }
      invoke() {
        for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
        this.handlers.forEach((mm => mm.apply(this, xm)))
      }
      invokeAsync() {
        for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
        return Promise.all(this.handlers.map((mm => mm.apply(this, xm))))
      }
      remove(mm) {
        const xm = this.handlers.indexOf(mm);
        this.handlers[xm] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    xm.EventEmitter = Qm, xm.createSignal = function() {
      const mm = new Qm;

      function xm(xm) {
        return mm.register(xm, null === this)
      }
      return xm.once = xm => {
        const Qm = function() {
          for (var am = arguments.length, Xm = new Array(am), Om = 0; Om < am; Om++) Xm[Om] = arguments[Om];
          xm.apply(this, Xm), mm.remove(Qm)
        };
        mm.register(Qm)
      }, xm.remove = xm => mm.remove(xm), xm.invoke = function() {
        return mm.invoke(...arguments)
      }, xm.invokeAsync = function() {
        return mm.invokeAsync(...arguments)
      }, xm.clear = () => mm.clear(), xm
    }
  },
  13983: (mm, xm) => {
    var Qm;
    xm.CloseCode = void 0, (Qm = xm.CloseCode || (xm.CloseCode = {}))[Qm.CONSENTED = 4e3] = "CONSENTED", Qm[Qm.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class am extends Error {
      constructor(mm, xm) {
        super(xm), this.name = "ServerError", this.code = mm
      }
    }
    class Xm extends Error {
      constructor(mm) {
        super(mm), this.name = "AbortError"
      }
    }
    xm.AbortError = Xm, xm.ServerError = am
  },
  13961: (mm, xm, Qm) => {
    Qm(13969);
    var am = Qm(13977),
      Xm = Qm(14023),
      Om = Qm(13990),
      nm = Qm(14071),
      gm = Qm(13983),
      Ym = Qm(14053),
      cm = Qm(14091),
      Km = Qm(14028);
    Km.registerSerializer("schema", Ym.JN), Km.registerSerializer("none", cm.NoneSerializer), xm.Client = am.Client, xm.MatchMakeError = am.MatchMakeError, Object.defineProperty(xm, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return Xm.ErrorCode
      }
    }), Object.defineProperty(xm, "Protocol", {
      enumerable: !0,
      get: function() {
        return Xm.Protocol
      }
    }), xm.hF = Om.hF, xm.Auth = nm.Auth, xm.ServerError = gm.ServerError, xm.JN = Ym.JN, xm.getStateCallbacks = Ym.getStateCallbacks, xm.registerSerializer = Km.registerSerializer
  },
  13969: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = mm => null !== mm && "object" === typeof mm && mm.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  14091: (mm, xm) => {
    xm.NoneSerializer = class {
      setState(mm) {}
      getState() {
        return null
      }
      patch(mm) {}
      teardown() {}
      handshake(mm) {}
    }
  },
  14053: (mm, xm, Qm) => {
    var am = Qm(14004);
    xm.JN = class {
      setState(mm, xm) {
        this.Qy.decode(mm, xm)
      }
      getState() {
        return this.state
      }
      patch(mm, xm) {
        return this.Qy.decode(mm, xm)
      }
      teardown() {
        this.Qy.root.clearRefs()
      }
      handshake(mm, xm) {
        this.state ? (am.Reflection.decode(mm, xm), this.Qy = new am.Decoder(this.state)) : (this.Qy = am.Reflection.decode(mm, xm), this.state = this.Qy.state)
      }
    }, xm.getStateCallbacks = function(mm) {
      try {
        return am.getDecoderStateCallbacks(mm.jV.Qy)
      } catch (xm) {
        return
      }
    }
  },
  14028: (mm, xm) => {
    const Qm = {};
    xm.getSerializer = function(mm) {
      const xm = Qm[mm];
      if (!xm) throw new Error("missing serializer: " + mm);
      return xm
    }, xm.registerSerializer = function(mm, xm) {
      Qm[mm] = xm
    }
  },
  13995: (mm, xm, Qm) => {
    var am = Qm(13979),
      Xm = Qm(14004);
    xm.H3TransportTransport = class {
      constructor(mm) {
        this.events = mm, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Qm = xm.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(xm.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(mm, Qm), this.wt.ready.then((mm => {
          console.log("WebTransport ready!", mm), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((mm => {
            this.reader = mm.value.readable.getReader(), this.writer = mm.value.writable.getWriter(), this.sendSeatReservation(xm.room.roomId, xm.sessionId, xm.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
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
        const xm = Xm.encode.number(this.lengthPrefixBuffer, mm.length, {
            offset: 0
          }),
          Qm = new Uint8Array(xm + mm.length);
        Qm.set(this.lengthPrefixBuffer.subarray(0, xm), 0), Qm.set(mm, xm), this.writer.write(Qm)
      }
      sendUnreliable(mm) {
        const xm = Xm.encode.number(this.lengthPrefixBuffer, mm.length, {
            offset: 0
          }),
          Qm = new Uint8Array(xm + mm.length);
        Qm.set(this.lengthPrefixBuffer.subarray(0, xm), 0), Qm.set(mm, xm), this.unreliableWriter.write(Qm)
      }
      close(mm, xm) {
        try {
          this.wt.close({
            closeCode: mm,
            reason: xm
          })
        } catch (Qm) {
          console.error(Qm)
        }
      }
      readIncomingData() {
        return am.__awaiter(this, void 0, void 0, (function*() {
          let mm;
          for (; this.isOpen;) {
            try {
              mm = yield this.reader.read();
              const xm = mm.value,
                Qm = {
                  offset: 0
                };
              do {
                const mm = Xm.decode.number(xm, Qm);
                this.events.onmessage({
                  data: xm.subarray(Qm.offset, Qm.offset + mm)
                }), Qm.offset += mm
              } while (Qm.offset < xm.length)
            } catch (xm) {
              -1 === xm.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", xm);
              break
            }
            if (mm.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return am.__awaiter(this, void 0, void 0, (function*() {
          let mm;
          for (; this.isOpen;) {
            try {
              mm = yield this.unreliableReader.read();
              const xm = mm.value,
                Qm = {
                  offset: 0
                };
              do {
                const mm = Xm.decode.number(xm, Qm);
                this.events.onmessage({
                  data: xm.subarray(Qm.offset, Qm.offset + mm)
                }), Qm.offset += mm
              } while (Qm.offset < xm.length)
            } catch (xm) {
              -1 === xm.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", xm);
              break
            }
            if (mm.done) break
          }
        }))
      }
      sendSeatReservation(mm, xm, Qm) {
        const am = {
            offset: 0
          },
          Om = [];
        Xm.encode.string(Om, mm, am), Xm.encode.string(Om, xm, am), Qm && Xm.encode.string(Om, Qm, am), this.writer.write(new Uint8Array(Om).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  14012: (mm, xm, Qm) => {
    var am = Qm(14016);
    const Xm = globalThis.WebSocket || am;
    xm.WebSocketTransport = class {
      constructor(mm) {
        this.events = mm
      }
      send(mm) {
        this.ws.send(mm)
      }
      sendUnreliable(mm) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(mm, xm) {
        try {
          this.ws = new Xm(mm, {
            headers: xm,
            protocols: this.protocols
          })
        } catch (Qm) {
          this.ws = new Xm(mm, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(mm, xm) {
        this.ws.close(mm, xm)
      }
      get isOpen() {
        return this.ws.readyState === Xm.OPEN
      }
    }
  },
  14016: mm => {
    mm.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  14063: (mm, xm, Qm) => {
    function am(mm, xm) {
      xm.headers = mm.headers || {}, xm.statusMessage = mm.statusText, xm.statusCode = mm.status, xm.data = mm.response
    }

    function Xm(mm, xm, Qm) {
      return new Promise((function(Xm, Om) {
        Qm = Qm || {};
        var nm, gm, Ym, cm = new XMLHttpRequest,
          Km = Qm.body,
          ym = Qm.headers || {};
        for (nm in Qm.timeout && (cm.timeout = Qm.timeout), cm.ontimeout = cm.onerror = function(mm) {
            mm.timeout = "timeout" == mm.type, Om(mm)
          }, cm.onabort = function(mm) {
            mm.aborted = !0, Om(mm)
          }, cm.open(mm, xm.href || xm), cm.onload = function() {
            for (Ym = cm.getAllResponseHeaders().trim().split(/[\r\n]+/), am(cm, cm); gm = Ym.shift();) gm = gm.split(": "), cm.headers[gm.shift().toLowerCase()] = gm.join(": ");
            if ((gm = cm.headers["content-type"]) && ~gm.indexOf("application/json")) try {
              cm.data = JSON.parse(cm.data, Qm.reviver)
            } catch (mm) {
              return am(cm, mm), Om(mm)
            }(cm.status >= 400 ? Om : Xm)(cm)
          }, typeof FormData < "u" && Km instanceof FormData || Km && "object" == typeof Km && (ym["content-type"] = "application/json", Km = JSON.stringify(Km)), cm.withCredentials = !!Qm.withCredentials, ym) cm.setRequestHeader(nm, ym[nm]);
        cm.send(Km), Qm.signal && Qm.signal.addEventListener("abort", (function() {
          cm.abort()
        }))
      }))
    }
    Qm.r(xm), Qm.d(xm, {
      del: () => Ym,
      get: () => Om,
      patch: () => gm,
      post: () => nm,
      put: () => cm,
      send: () => Xm
    });
    var Om = Xm.bind(Xm, "GET"),
      nm = Xm.bind(Xm, "POST"),
      gm = Xm.bind(Xm, "PATCH"),
      Ym = Xm.bind(Xm, "DELETE"),
      cm = Xm.bind(Xm, "PUT")
  },
  14056: (mm, xm, Qm) => {
    var am, Xm, Om;
    Qm.r(xm), Qm.d(xm, {
      ALWAYS: () => qx,
      C1: () => Am,
      DECIMAL_FIT: () => Lx,
      DECIMAL_ROUND: () => zx,
      Decoder: () => vx,
      Encoder: () => Wx,
      FLOAT32_OPTIONS: () => Fx,
      NEVER: () => jx,
      Packr: () => Ux,
      RESERVE_START_SPACE: () => Hx,
      RESET_BUFFER_MODE: () => Rx,
      REUSE_BUFFER_MODE: () => Cx,
      Unpackr: () => rm,
      addExtension: () => Bx,
      clearSource: () => gx,
      decode: () => ex,
      decodeIter: () => mQ,
      encode: () => ix,
      encodeIter: () => xQ,
      isNativeAccelerationEnabled: () => pm,
      mapsAsObjects: () => aQ,
      pack: () => Mx,
      roundFloat32: () => tx,
      unpack: () => Kx,
      unpackMultiple: () => yx,
      useRecords: () => QQ
    });
    try {
      am = new TextDecoder
    } catch (XQ) {}
    var nm = 0;
    const gm = [];
    var Ym, cm, Km, ym, em, Fm = gm,
      bm = 0,
      Vm = {},
      Dm = 0,
      um = 0,
      Pm = [],
      tm = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class Jm {}
    const Am = new Jm;
    Am.name = "MessagePack 0xC1";
    var Zm, km, om, Sm = !1,
      Tm = 2;
    try {
      new Function("")
    } catch (XQ) {
      Tm = 1 / 0
    }
    class rm {
      constructor(mm) {
        mm && (!1 === mm.useRecords && void 0 === mm.mapsAsObjects && (mm.mapsAsObjects = !0), mm.sequential && !1 !== mm.trusted && (mm.trusted = !0, mm.structures || 0 == mm.useRecords || (mm.structures = [], mm.maxSharedStructures || (mm.maxSharedStructures = 0))), mm.structures ? mm.structures.sharedLength = mm.structures.length : mm.getStructures && ((mm.structures = []).uninitialized = !0, mm.structures.sharedLength = 0), mm.int64AsNumber && (mm.int64AsType = "number")), Object.assign(this, mm)
      }
      unpack(mm, xm) {
        if (Xm) return nx((() => (gx(), this ? this.unpack(mm, xm) : rm.prototype.unpack.call(tm, mm, xm))));
        mm.buffer || mm.constructor !== ArrayBuffer || (mm = "undefined" !== typeof Buffer ? Buffer.from(mm) : new Uint8Array(mm)), "object" === typeof xm ? (Om = xm.end || mm.length, nm = xm.start || 0) : (nm = 0, Om = xm > -1 ? xm : mm.length), bm = 0, um = 0, cm = null, Fm = gm, Km = null, Xm = mm;
        try {
          em = mm.dataView || (mm.dataView = new DataView(mm.buffer, mm.byteOffset, mm.byteLength))
        } catch (XQ) {
          if (Xm = null, mm instanceof Uint8Array) throw XQ;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (mm && "object" == typeof mm ? mm.constructor.name : typeof mm))
        }
        if (this instanceof rm) {
          if (Vm = this, this.structures) return Ym = this.structures, dm(xm);
          (!Ym || Ym.length > 0) && (Ym = [])
        } else Vm = tm, (!Ym || Ym.length > 0) && (Ym = []);
        return dm(xm)
      }
      unpackMultiple(mm, xm) {
        let Qm, am = 0;
        try {
          Sm = !0;
          let Xm = mm.length,
            Om = this ? this.unpack(mm, Xm) : cx.unpack(mm, Xm);
          if (!xm) {
            for (Qm = [Om]; nm < Xm;) am = nm, Qm.push(dm());
            return Qm
          }
          if (!1 === xm(Om, am, nm)) return;
          for (; nm < Xm;)
            if (am = nm, !1 === xm(dm(), am, nm)) return
        } catch (XQ) {
          throw XQ.lastPosition = am, XQ.values = Qm, XQ
        } finally {
          Sm = !1, gx()
        }
      }
      _mergeStructures(mm, xm) {
        km && (mm = km.call(this, mm)), mm = mm || [], Object.isFrozen(mm) && (mm = mm.map((mm => mm.slice(0))));
        for (let Qm = 0, am = mm.length; Qm < am; Qm++) {
          let xm = mm[Qm];
          xm && (xm.isShared = !0, Qm >= 32 && (xm.highByte = Qm - 32 >> 5))
        }
        mm.sharedLength = mm.length;
        for (let Qm in xm || [])
          if (Qm >= 0) {
            let am = mm[Qm],
              Xm = xm[Qm];
            Xm && (am && ((mm.restoreStructures || (mm.restoreStructures = []))[Qm] = am), mm[Qm] = Xm)
          } return this.structures = mm
      }
      decode(mm, xm) {
        return this.unpack(mm, xm)
      }
    }

    function dm(mm) {
      try {
        if (!Vm.trusted && !Sm) {
          let mm = Ym.sharedLength || 0;
          mm < Ym.length && (Ym.length = mm)
        }
        let xm;
        if (Vm.randomAccessStructure && Xm[nm] < 64 && Xm[nm] >= 32 && Zm ? (xm = Zm(Xm, nm, Om, Vm), Xm = null, mm && mm.lazy || !xm || (xm = xm.toJSON()), nm = Om) : xm = Gm(), Km && (nm = Km.postBundlePosition, Km = null), Sm && (Ym.restoreStructures = null), nm == Om) Ym && Ym.restoreStructures && sm(), Ym = null, Xm = null, ym && (ym = null);
        else {
          if (nm > Om) throw new Error("Unexpected end of MessagePack data");
          if (!Sm) {
            let mm;
            try {
              mm = JSON.stringify(xm, ((mm, xm) => "bigint" === typeof xm ? `${xm}n` : xm)).slice(0, 100)
            } catch (XQ) {
              mm = "(JSON view not available " + XQ + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + mm)
          }
        }
        return xm
      } catch (XQ) {
        throw Ym && Ym.restoreStructures && sm(), gx(), (XQ instanceof RangeError || XQ.message.startsWith("Unexpected end of buffer") || nm > Om) && (XQ.incomplete = !0), XQ
      }
    }

    function sm() {
      for (let mm in Ym.restoreStructures) Ym[mm] = Ym.restoreStructures[mm];
      Ym.restoreStructures = null
    }

    function Gm() {
      let mm = Xm[nm++];
      if (mm < 160) {
        if (mm < 128) {
          if (mm < 64) return mm;
          {
            let xm = Ym[63 & mm] || Vm.getStructures && Nm()[63 & mm];
            return xm ? (xm.read || (xm.read = hm(xm, 63 & mm)), xm.read()) : mm
          }
        }
        if (mm < 144) {
          if (mm -= 128, Vm.mapsAsObjects) {
            let xm = {};
            for (let Qm = 0; Qm < mm; Qm++) {
              let mm = Hm();
              "__proto__" === mm && (mm = "__proto_"), xm[mm] = Gm()
            }
            return xm
          } {
            let xm = new Map;
            for (let Qm = 0; Qm < mm; Qm++) xm.set(Gm(), Gm());
            return xm
          }
        } {
          mm -= 144;
          let xm = new Array(mm);
          for (let Qm = 0; Qm < mm; Qm++) xm[Qm] = Gm();
          return Vm.freezeData ? Object.freeze(xm) : xm
        }
      }
      if (mm < 192) {
        let xm = mm - 160;
        if (um >= nm) return cm.slice(nm - Dm, (nm += xm) - Dm);
        if (0 == um && Om < 140) {
          let mm = xm < 16 ? qm(xm) : jm(xm);
          if (null != mm) return mm
        }
        return wm(xm)
      } {
        let xm;
        switch (mm) {
          case 192:
            return null;
          case 193:
            return Km ? (xm = Gm(), xm > 0 ? Km[1].slice(Km.position1, Km.position1 += xm) : Km[0].slice(Km.position0, Km.position0 -= xm)) : Am;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (xm = Xm[nm++], void 0 === xm) throw new Error("Unexpected end of buffer");
            return Lm(xm);
          case 197:
            return xm = em.getUint16(nm), nm += 2, Lm(xm);
          case 198:
            return xm = em.getUint32(nm), nm += 4, Lm(xm);
          case 199:
            return Cm(Xm[nm++]);
          case 200:
            return xm = em.getUint16(nm), nm += 2, Cm(xm);
          case 201:
            return xm = em.getUint32(nm), nm += 4, Cm(xm);
          case 202:
            if (xm = em.getFloat32(nm), Vm.useFloat32 > 2) {
              let mm = Yx[(127 & Xm[nm]) << 1 | Xm[nm + 1] >> 7];
              return nm += 4, (mm * xm + (xm > 0 ? .5 : -.5) | 0) / mm
            }
            return nm += 4, xm;
          case 203:
            return xm = em.getFloat64(nm), nm += 8, xm;
          case 204:
            return Xm[nm++];
          case 205:
            return xm = em.getUint16(nm), nm += 2, xm;
          case 206:
            return xm = em.getUint32(nm), nm += 4, xm;
          case 207:
            return "number" === Vm.int64AsType ? (xm = 4294967296 * em.getUint32(nm), xm += em.getUint32(nm + 4)) : "string" === Vm.int64AsType ? xm = em.getBigUint64(nm).toString() : "auto" === Vm.int64AsType ? (xm = em.getBigUint64(nm), xm <= BigInt(2) << BigInt(52) && (xm = Number(xm))) : xm = em.getBigUint64(nm), nm += 8, xm;
          case 208:
            return em.getInt8(nm++);
          case 209:
            return xm = em.getInt16(nm), nm += 2, xm;
          case 210:
            return xm = em.getInt32(nm), nm += 4, xm;
          case 211:
            return "number" === Vm.int64AsType ? (xm = 4294967296 * em.getInt32(nm), xm += em.getUint32(nm + 4)) : "string" === Vm.int64AsType ? xm = em.getBigInt64(nm).toString() : "auto" === Vm.int64AsType ? (xm = em.getBigInt64(nm), xm >= BigInt(-2) << BigInt(52) && xm <= BigInt(2) << BigInt(52) && (xm = Number(xm))) : xm = em.getBigInt64(nm), nm += 8, xm;
          case 212:
            if (xm = Xm[nm++], 114 == xm) return xx(63 & Xm[nm++]);
            {
              let mm = Pm[xm];
              if (mm) return mm.read ? (nm++, mm.read(Gm())) : mm.noBuffer ? (nm++, mm()) : mm(Xm.subarray(nm, ++nm));
              throw new Error("Unknown extension " + xm)
            }
          case 213:
            return xm = Xm[nm], 114 == xm ? (nm++, xx(63 & Xm[nm++], Xm[nm++])) : Cm(2);
          case 214:
            return Cm(4);
          case 215:
            return Cm(8);
          case 216:
            return Cm(16);
          case 217:
            return xm = Xm[nm++], um >= nm ? cm.slice(nm - Dm, (nm += xm) - Dm) : Im(xm);
          case 218:
            return xm = em.getUint16(nm), um >= (nm += 2) ? cm.slice(nm - Dm, (nm += xm) - Dm) : Em(xm);
          case 219:
            return xm = em.getUint32(nm), um >= (nm += 4) ? cm.slice(nm - Dm, (nm += xm) - Dm) : Bm(xm);
          case 220:
            return xm = em.getUint16(nm), nm += 2, Mm(xm);
          case 221:
            return xm = em.getUint32(nm), nm += 4, Mm(xm);
          case 222:
            return xm = em.getUint16(nm), nm += 2, im(xm);
          case 223:
            return xm = em.getUint32(nm), nm += 4, im(xm);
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
    const fm = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function hm(mm, xm) {
      function Qm() {
        if (Qm.count++ > Tm) {
          let Qm = mm.read = new Function("r", "return function(){return " + (Vm.freezeData ? "Object.freeze" : "") + "({" + mm.map((mm => "__proto__" === mm ? "__proto_:r()" : fm.test(mm) ? mm + ":r()" : "[" + JSON.stringify(mm) + "]:r()")).join(",") + "})}")(Gm);
          return 0 === mm.highByte && (mm.read = Um(xm, mm.read)), Qm()
        }
        let am = {};
        for (let xm = 0, Qm = mm.length; xm < Qm; xm++) {
          let Qm = mm[xm];
          "__proto__" === Qm && (Qm = "__proto_"), am[Qm] = Gm()
        }
        return Vm.freezeData ? Object.freeze(am) : am
      }
      return Qm.count = 0, 0 === mm.highByte ? Um(xm, Qm) : Qm
    }
    const Um = (mm, xm) => function() {
      let Qm = Xm[nm++];
      if (0 === Qm) return xm();
      let am = mm < 32 ? -(mm + (Qm << 5)) : mm + (Qm << 5),
        Om = Ym[am] || Nm()[am];
      if (!Om) throw new Error("Record id is not defined for " + am);
      return Om.read || (Om.read = hm(Om, mm)), Om.read()
    };

    function Nm() {
      let mm = nx((() => (Xm = null, Vm.getStructures())));
      return Ym = Vm._mergeStructures(mm, Ym)
    }
    var wm = lm,
      Im = lm,
      Em = lm,
      Bm = lm;
    let pm = !1;

    function lm(mm) {
      let xm;
      if (mm < 16 && (xm = qm(mm))) return xm;
      if (mm > 64 && am) return am.decode(Xm.subarray(nm, nm += mm));
      const Qm = nm + mm,
        Om = [];
      for (xm = ""; nm < Qm;) {
        const mm = Xm[nm++];
        if (0 === (128 & mm)) Om.push(mm);
        else if (192 === (224 & mm)) {
          const xm = 63 & Xm[nm++];
          Om.push((31 & mm) << 6 | xm)
        } else if (224 === (240 & mm)) {
          const xm = 63 & Xm[nm++],
            Qm = 63 & Xm[nm++];
          Om.push((31 & mm) << 12 | xm << 6 | Qm)
        } else if (240 === (248 & mm)) {
          let xm = (7 & mm) << 18 | (63 & Xm[nm++]) << 12 | (63 & Xm[nm++]) << 6 | 63 & Xm[nm++];
          xm > 65535 && (xm -= 65536, Om.push(xm >>> 10 & 1023 | 55296), xm = 56320 | 1023 & xm), Om.push(xm)
        } else Om.push(mm);
        Om.length >= 4096 && (xm += Wm.apply(String, Om), Om.length = 0)
      }
      return Om.length > 0 && (xm += Wm.apply(String, Om)), xm
    }

    function Mm(mm) {
      let xm = new Array(mm);
      for (let Qm = 0; Qm < mm; Qm++) xm[Qm] = Gm();
      return Vm.freezeData ? Object.freeze(xm) : xm
    }

    function im(mm) {
      if (Vm.mapsAsObjects) {
        let xm = {};
        for (let Qm = 0; Qm < mm; Qm++) {
          let mm = Hm();
          "__proto__" === mm && (mm = "__proto_"), xm[mm] = Gm()
        }
        return xm
      } {
        let xm = new Map;
        for (let Qm = 0; Qm < mm; Qm++) xm.set(Gm(), Gm());
        return xm
      }
    }
    var Wm = String.fromCharCode;

    function jm(mm) {
      let xm = nm,
        Qm = new Array(mm);
      for (let am = 0; am < mm; am++) {
        const mm = Xm[nm++];
        if ((128 & mm) > 0) return void(nm = xm);
        Qm[am] = mm
      }
      return Wm.apply(String, Qm)
    }

    function qm(mm) {
      if (mm < 4) {
        if (mm < 2) {
          if (0 === mm) return "";
          {
            let mm = Xm[nm++];
            return (128 & mm) > 1 ? void(nm -= 1) : Wm(mm)
          }
        } {
          let xm = Xm[nm++],
            Qm = Xm[nm++];
          if ((128 & xm) > 0 || (128 & Qm) > 0) return void(nm -= 2);
          if (mm < 3) return Wm(xm, Qm);
          let am = Xm[nm++];
          return (128 & am) > 0 ? void(nm -= 3) : Wm(xm, Qm, am)
        }
      } {
        let xm = Xm[nm++],
          Qm = Xm[nm++],
          am = Xm[nm++],
          Om = Xm[nm++];
        if ((128 & xm) > 0 || (128 & Qm) > 0 || (128 & am) > 0 || (128 & Om) > 0) return void(nm -= 4);
        if (mm < 6) {
          if (4 === mm) return Wm(xm, Qm, am, Om);
          {
            let mm = Xm[nm++];
            return (128 & mm) > 0 ? void(nm -= 5) : Wm(xm, Qm, am, Om, mm)
          }
        }
        if (mm < 8) {
          let gm = Xm[nm++],
            Ym = Xm[nm++];
          if ((128 & gm) > 0 || (128 & Ym) > 0) return void(nm -= 6);
          if (mm < 7) return Wm(xm, Qm, am, Om, gm, Ym);
          let cm = Xm[nm++];
          return (128 & cm) > 0 ? void(nm -= 7) : Wm(xm, Qm, am, Om, gm, Ym, cm)
        } {
          let gm = Xm[nm++],
            Ym = Xm[nm++],
            cm = Xm[nm++],
            Km = Xm[nm++];
          if ((128 & gm) > 0 || (128 & Ym) > 0 || (128 & cm) > 0 || (128 & Km) > 0) return void(nm -= 8);
          if (mm < 10) {
            if (8 === mm) return Wm(xm, Qm, am, Om, gm, Ym, cm, Km);
            {
              let mm = Xm[nm++];
              return (128 & mm) > 0 ? void(nm -= 9) : Wm(xm, Qm, am, Om, gm, Ym, cm, Km, mm)
            }
          }
          if (mm < 12) {
            let ym = Xm[nm++],
              em = Xm[nm++];
            if ((128 & ym) > 0 || (128 & em) > 0) return void(nm -= 10);
            if (mm < 11) return Wm(xm, Qm, am, Om, gm, Ym, cm, Km, ym, em);
            let Fm = Xm[nm++];
            return (128 & Fm) > 0 ? void(nm -= 11) : Wm(xm, Qm, am, Om, gm, Ym, cm, Km, ym, em, Fm)
          } {
            let ym = Xm[nm++],
              em = Xm[nm++],
              Fm = Xm[nm++],
              bm = Xm[nm++];
            if ((128 & ym) > 0 || (128 & em) > 0 || (128 & Fm) > 0 || (128 & bm) > 0) return void(nm -= 12);
            if (mm < 14) {
              if (12 === mm) return Wm(xm, Qm, am, Om, gm, Ym, cm, Km, ym, em, Fm, bm);
              {
                let mm = Xm[nm++];
                return (128 & mm) > 0 ? void(nm -= 13) : Wm(xm, Qm, am, Om, gm, Ym, cm, Km, ym, em, Fm, bm, mm)
              }
            } {
              let Vm = Xm[nm++],
                Dm = Xm[nm++];
              if ((128 & Vm) > 0 || (128 & Dm) > 0) return void(nm -= 14);
              if (mm < 15) return Wm(xm, Qm, am, Om, gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm);
              let um = Xm[nm++];
              return (128 & um) > 0 ? void(nm -= 15) : Wm(xm, Qm, am, Om, gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um)
            }
          }
        }
      }
    }

    function zm() {
      let mm, xm = Xm[nm++];
      if (xm < 192) mm = xm - 160;
      else switch (xm) {
        case 217:
          mm = Xm[nm++];
          break;
        case 218:
          mm = em.getUint16(nm), nm += 2;
          break;
        case 219:
          mm = em.getUint32(nm), nm += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return lm(mm)
    }

    function Lm(mm) {
      return Vm.copyBuffers ? Uint8Array.prototype.slice.call(Xm, nm, nm += mm) : Xm.subarray(nm, nm += mm)
    }

    function Cm(mm) {
      let xm = Xm[nm++];
      if (Pm[xm]) {
        let Qm;
        return Pm[xm](Xm.subarray(nm, Qm = nm += mm), (mm => {
          nm = mm;
          try {
            return Gm()
          } finally {
            nm = Qm
          }
        }))
      }
      throw new Error("Unknown extension type " + xm)
    }
    var Rm = new Array(4096);

    function Hm() {
      let mm = Xm[nm++];
      if (!(mm >= 160 && mm < 192)) return nm--, mx(Gm());
      if (mm -= 160, um >= nm) return cm.slice(nm - Dm, (nm += mm) - Dm);
      if (!(0 == um && Om < 180)) return wm(mm);
      let xm, Qm = 4095 & (mm << 5 ^ (mm > 1 ? em.getUint16(nm) : mm > 0 ? Xm[nm] : 0)),
        am = Rm[Qm],
        gm = nm,
        Ym = nm + mm - 3,
        Km = 0;
      if (am && am.bytes == mm) {
        for (; gm < Ym;) {
          if (xm = em.getUint32(gm), xm != am[Km++]) {
            gm = 1879048192;
            break
          }
          gm += 4
        }
        for (Ym += 3; gm < Ym;)
          if (xm = Xm[gm++], xm != am[Km++]) {
            gm = 1879048192;
            break
          } if (gm === Ym) return nm = gm, am.string;
        Ym -= 3, gm = nm
      }
      for (am = [], Rm[Qm] = am, am.bytes = mm; gm < Ym;) xm = em.getUint32(gm), am.push(xm), gm += 4;
      for (Ym += 3; gm < Ym;) xm = Xm[gm++], am.push(xm);
      let ym = mm < 16 ? qm(mm) : jm(mm);
      return am.string = null != ym ? ym : wm(mm)
    }

    function mx(mm) {
      if ("string" === typeof mm) return mm;
      if ("number" === typeof mm || "boolean" === typeof mm || "bigint" === typeof mm) return mm.toString();
      if (null == mm) return mm + "";
      if (Vm.allowArraysInMapKeys && Array.isArray(mm) && mm.flat().every((mm => ["string", "number", "boolean", "bigint"].includes(typeof mm)))) return mm.flat().toString();
      throw new Error("Invalid property type for record: " + typeof mm)
    }
    const xx = (mm, xm) => {
      let Qm = Gm().map(mx),
        am = mm;
      void 0 !== xm && (mm = mm < 32 ? -((xm << 5) + mm) : (xm << 5) + mm, Qm.highByte = xm);
      let Xm = Ym[mm];
      return Xm && (Xm.isShared || Sm) && ((Ym.restoreStructures || (Ym.restoreStructures = []))[mm] = Xm), Ym[mm] = Qm, Qm.read = hm(Qm, am), Qm.read()
    };
    Pm[0] = () => {}, Pm[0].noBuffer = !0, Pm[66] = mm => {
      let xm = mm.length,
        Qm = BigInt(128 & mm[0] ? mm[0] - 256 : mm[0]);
      for (let am = 1; am < xm; am++) Qm <<= BigInt(8), Qm += BigInt(mm[am]);
      return Qm
    };
    let Qx = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    Pm[101] = () => {
      let mm = Gm();
      return (Qx[mm[0]] || Error)(mm[1], {
        cause: mm[2]
      })
    }, Pm[105] = mm => {
      if (!1 === Vm.structuredClone) throw new Error("Structured clone extension is disabled");
      let xm = em.getUint32(nm - 4);
      ym || (ym = new Map);
      let Qm, am = Xm[nm];
      Qm = am >= 144 && am < 160 || 220 == am || 221 == am ? [] : {};
      let Om = {
        target: Qm
      };
      ym.set(xm, Om);
      let gm = Gm();
      return Om.used ? Object.assign(Qm, gm) : (Om.target = gm, gm)
    }, Pm[112] = mm => {
      if (!1 === Vm.structuredClone) throw new Error("Structured clone extension is disabled");
      let xm = em.getUint32(nm - 4),
        Qm = ym.get(xm);
      return Qm.used = !0, Qm.target
    }, Pm[115] = () => new Set(Gm());
    const ax = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((mm => mm + "Array"));
    let Xx = "object" === typeof globalThis ? globalThis : window;
    Pm[116] = mm => {
      let xm = mm[0],
        Qm = ax[xm];
      if (!Qm) {
        if (16 === xm) {
          let xm = new ArrayBuffer(mm.length - 1);
          return new Uint8Array(xm).set(mm.subarray(1)), xm
        }
        throw new Error("Could not find typed array for code " + xm)
      }
      return new Xx[Qm](Uint8Array.prototype.slice.call(mm, 1).buffer)
    }, Pm[120] = () => {
      let mm = Gm();
      return new RegExp(mm[0], mm[1])
    };
    const Ox = [];

    function nx(mm) {
      om && om();
      let xm = Om,
        Qm = nm,
        am = bm,
        gm = Dm,
        Pm = um,
        tm = cm,
        Jm = Fm,
        Am = ym,
        Zm = Km,
        km = new Uint8Array(Xm.slice(0, Om)),
        Tm = Ym,
        rm = Ym.slice(0, Ym.length),
        dm = Vm,
        sm = Sm,
        Gm = mm();
      return Om = xm, nm = Qm, bm = am, Dm = gm, um = Pm, cm = tm, Fm = Jm, ym = Am, Km = Zm, Xm = km, Sm = sm, (Ym = Tm).splice(0, Ym.length, ...rm), Vm = dm, em = new DataView(Xm.buffer, Xm.byteOffset, Xm.byteLength), Gm
    }

    function gx() {
      Xm = null, ym = null, Ym = null
    }
    Pm[98] = mm => {
      let xm = (mm[0] << 24) + (mm[1] << 16) + (mm[2] << 8) + mm[3],
        Qm = nm;
      return nm += xm - mm.length, Km = Ox, (Km = [zm(), zm()]).position0 = 0, Km.position1 = 0, Km.postBundlePosition = nm, nm = Qm, Gm()
    }, Pm[255] = mm => 4 == mm.length ? new Date(1e3 * (16777216 * mm[0] + (mm[1] << 16) + (mm[2] << 8) + mm[3])) : 8 == mm.length ? new Date(((mm[0] << 22) + (mm[1] << 14) + (mm[2] << 6) + (mm[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & mm[3]) + 16777216 * mm[4] + (mm[5] << 16) + (mm[6] << 8) + mm[7])) : 12 == mm.length ? new Date(((mm[0] << 24) + (mm[1] << 16) + (mm[2] << 8) + mm[3]) / 1e6 + 1e3 * ((128 & mm[4] ? -281474976710656 : 0) + 1099511627776 * mm[6] + 4294967296 * mm[7] + 16777216 * mm[8] + (mm[9] << 16) + (mm[10] << 8) + mm[11])) : new Date("invalid");
    const Yx = new Array(147);
    for (let OQ = 0; OQ < 256; OQ++) Yx[OQ] = +("1e" + Math.floor(45.15 - .30103 * OQ));
    const vx = rm;
    var cx = new rm({
      useRecords: !1
    });
    const Kx = cx.unpack,
      yx = cx.unpackMultiple,
      ex = cx.unpack,
      Fx = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let bx, Vx, Dx, ux = new Float32Array(1),
      Px = new Uint8Array(ux.buffer, 0, 4);

    function tx(mm) {
      ux[0] = mm;
      let xm = Yx[(127 & Px[3]) << 1 | Px[2] >> 7];
      return (xm * mm + (mm > 0 ? .5 : -.5) | 0) / xm
    }
    try {
      bx = new TextEncoder
    } catch (XQ) {}
    const Jx = "undefined" !== typeof Buffer,
      Ax = Jx ? function(mm) {
        return Buffer.allocUnsafeSlow(mm)
      } : Uint8Array,
      Zx = Jx ? Buffer : Uint8Array,
      kx = Jx ? 4294967296 : 2144337920;
    let ox, Sx, Tx, rx, dx, sx = 0,
      Gx = null;
    const fx = /[\u0080-\uFFFF]/,
      hx = Symbol("record-id");
    class Ux extends rm {
      constructor(mm) {
        let xm, Qm, am, Xm;
        super(mm), this.offset = 0;
        let Om = Zx.prototype.utf8Write ? function(mm, xm) {
            return ox.utf8Write(mm, xm, ox.byteLength - xm)
          } : !(!bx || !bx.encodeInto) && function(mm, xm) {
            return bx.encodeInto(mm, ox.subarray(xm)).written
          },
          nm = this;
        mm || (mm = {});
        let gm = mm && mm.sequential,
          Ym = mm.structures || mm.saveStructures,
          cm = mm.maxSharedStructures;
        if (null == cm && (cm = Ym ? 32 : 0), cm > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        mm.structuredClone && void 0 == mm.moreTypes && (this.moreTypes = !0);
        let Km = mm.maxOwnStructures;
        null == Km && (Km = Ym ? 32 : 64), this.structures || 0 == mm.useRecords || (this.structures = []);
        let ym = cm > 32 || Km + cm > 64,
          em = cm + 64,
          Fm = cm + Km + 64;
        if (Fm > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let bm = [],
          Vm = 0,
          Dm = 0;
        this.pack = this.encode = function(mm, Om) {
          if (ox || (ox = new Ax(8192), Tx = ox.dataView || (ox.dataView = new DataView(ox.buffer, 0, 8192)), sx = 0), rx = ox.length - 10, rx - sx < 2048 ? (ox = new Ax(ox.length), Tx = ox.dataView || (ox.dataView = new DataView(ox.buffer, 0, ox.length)), rx = ox.length - 10, sx = 0) : sx = sx + 7 & 2147483640, xm = sx, Om & Hx && (sx += 255 & Om), Xm = nm.structuredClone ? new Map : null, nm.bundleStrings && "string" !== typeof mm ? (Gx = [], Gx.size = 1 / 0) : Gx = null, am = nm.structures, am) {
            am.uninitialized && (am = nm._mergeStructures(nm.getStructures()));
            let mm = am.sharedLength || 0;
            if (mm > cm) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + am.sharedLength);
            if (!am.transitions) {
              am.transitions = Object.create(null);
              for (let xm = 0; xm < mm; xm++) {
                let mm = am[xm];
                if (!mm) continue;
                let Qm, Xm = am.transitions;
                for (let xm = 0, am = mm.length; xm < am; xm++) {
                  let am = mm[xm];
                  Qm = Xm[am], Qm || (Qm = Xm[am] = Object.create(null)), Xm = Qm
                }
                Xm[hx] = xm + 64
              }
              this.lastNamedStructuresLength = mm
            }
            gm || (am.nextId = mm + 64)
          }
          let Ym;
          Qm && (Qm = !1);
          try {
            nm.randomAccessStructure && mm && mm.constructor && mm.constructor === Object ? rm(mm) : tm(mm);
            let Qm = Gx;
            if (Gx && Ex(xm, tm, 0), Xm && Xm.idsToInsert) {
              let mm = Xm.idsToInsert.sort(((mm, xm) => mm.offset > xm.offset ? 1 : -1)),
                am = mm.length,
                Om = -1;
              for (; Qm && am > 0;) {
                let Xm = mm[--am].offset + xm;
                Xm < Qm.stringsPosition + xm && -1 === Om && (Om = 0), Xm > Qm.position + xm ? Om >= 0 && (Om += 6) : (Om >= 0 && (Tx.setUint32(Qm.position + xm, Tx.getUint32(Qm.position + xm) + Om), Om = -1), Qm = Qm.previous, am++)
              }
              Om >= 0 && Qm && Tx.setUint32(Qm.position + xm, Tx.getUint32(Qm.position + xm) + Om), sx += 6 * mm.length, sx > rx && om(sx), nm.offset = sx;
              let gm = function(mm, xm) {
                let Qm, am = 6 * xm.length,
                  Xm = mm.length - am;
                for (; Qm = xm.pop();) {
                  let xm = Qm.offset,
                    Om = Qm.id;
                  mm.copyWithin(xm + am, xm, Xm), am -= 6;
                  let nm = xm + am;
                  mm[nm++] = 214, mm[nm++] = 105, mm[nm++] = Om >> 24, mm[nm++] = Om >> 16 & 255, mm[nm++] = Om >> 8 & 255, mm[nm++] = 255 & Om, Xm = xm
                }
                return mm
              }(ox.subarray(xm, sx), mm);
              return Xm = null, gm
            }
            return nm.offset = sx, Om & Cx ? (ox.start = xm, ox.end = sx, ox) : ox.subarray(xm, sx)
          } catch (XQ) {
            throw Ym = XQ, XQ
          } finally {
            if (am && (um(), Qm && nm.saveStructures)) {
              let Qm = am.sharedLength || 0,
                Xm = ox.subarray(xm, sx),
                gm = px(am, nm);
              if (!Ym) return !1 === nm.saveStructures(gm, gm.isCompatible) ? nm.pack(mm, Om) : (nm.lastNamedStructuresLength = Qm, ox.length > 1073741824 && (ox = null), Xm)
            }
            ox.length > 1073741824 && (ox = null), Om & Rx && (sx = xm)
          }
        };
        const um = () => {
            Dm < 10 && Dm++;
            let mm = am.sharedLength || 0;
            if (am.length > mm && !gm && (am.length = mm), Vm > 1e4) am.transitions = null, Dm = 0, Vm = 0, bm.length > 0 && (bm = []);
            else if (bm.length > 0 && !gm) {
              for (let mm = 0, xm = bm.length; mm < xm; mm++) bm[mm][hx] = 0;
              bm = []
            }
          },
          Pm = mm => {
            var xm = mm.length;
            xm < 16 ? ox[sx++] = 144 | xm : xm < 65536 ? (ox[sx++] = 220, ox[sx++] = xm >> 8, ox[sx++] = 255 & xm) : (ox[sx++] = 221, Tx.setUint32(sx, xm), sx += 4);
            for (let Qm = 0; Qm < xm; Qm++) tm(mm[Qm])
          },
          tm = mm => {
            sx > rx && (ox = om(sx));
            var Qm, am = typeof mm;
            if ("string" === am) {
              let am, Xm = mm.length;
              if (Gx && Xm >= 4 && Xm < 4096) {
                if ((Gx.size += Xm) > 21760) {
                  let mm, Qm, am = (Gx[0] ? 3 * Gx[0].length + Gx[1].length : 0) + 10;
                  sx + am > rx && (ox = om(sx + am)), Gx.position ? (Qm = Gx, ox[sx] = 200, sx += 3, ox[sx++] = 98, mm = sx - xm, sx += 4, Ex(xm, tm, 0), Tx.setUint16(mm + xm - 3, sx - xm - mm)) : (ox[sx++] = 214, ox[sx++] = 98, mm = sx - xm, sx += 4), Gx = ["", ""], Gx.previous = Qm, Gx.size = 0, Gx.position = mm
                }
                let Qm = fx.test(mm);
                return Gx[Qm ? 0 : 1] += mm, ox[sx++] = 193, void tm(Qm ? -Xm : Xm)
              }
              am = Xm < 32 ? 1 : Xm < 256 ? 2 : Xm < 65536 ? 3 : 5;
              let nm = 3 * Xm;
              if (sx + nm > rx && (ox = om(sx + nm)), Xm < 64 || !Om) {
                let xm, Om, nm, gm = sx + am;
                for (xm = 0; xm < Xm; xm++) Om = mm.charCodeAt(xm), Om < 128 ? ox[gm++] = Om : Om < 2048 ? (ox[gm++] = Om >> 6 | 192, ox[gm++] = 63 & Om | 128) : 55296 === (64512 & Om) && 56320 === (64512 & (nm = mm.charCodeAt(xm + 1))) ? (Om = 65536 + ((1023 & Om) << 10) + (1023 & nm), xm++, ox[gm++] = Om >> 18 | 240, ox[gm++] = Om >> 12 & 63 | 128, ox[gm++] = Om >> 6 & 63 | 128, ox[gm++] = 63 & Om | 128) : (ox[gm++] = Om >> 12 | 224, ox[gm++] = Om >> 6 & 63 | 128, ox[gm++] = 63 & Om | 128);
                Qm = gm - sx - am
              } else Qm = Om(mm, sx + am);
              Qm < 32 ? ox[sx++] = 160 | Qm : Qm < 256 ? (am < 2 && ox.copyWithin(sx + 2, sx + 1, sx + 1 + Qm), ox[sx++] = 217, ox[sx++] = Qm) : Qm < 65536 ? (am < 3 && ox.copyWithin(sx + 3, sx + 2, sx + 2 + Qm), ox[sx++] = 218, ox[sx++] = Qm >> 8, ox[sx++] = 255 & Qm) : (am < 5 && ox.copyWithin(sx + 5, sx + 3, sx + 3 + Qm), ox[sx++] = 219, Tx.setUint32(sx, Qm), sx += 4), sx += Qm
            } else if ("number" === am)
              if (mm >>> 0 === mm) mm < 32 || mm < 128 && !1 === this.useRecords || mm < 64 && !this.randomAccessStructure ? ox[sx++] = mm : mm < 256 ? (ox[sx++] = 204, ox[sx++] = mm) : mm < 65536 ? (ox[sx++] = 205, ox[sx++] = mm >> 8, ox[sx++] = 255 & mm) : (ox[sx++] = 206, Tx.setUint32(sx, mm), sx += 4);
              else if ((mm | 0) === mm) mm >= -32 ? ox[sx++] = 256 + mm : mm >= -128 ? (ox[sx++] = 208, ox[sx++] = mm + 256) : mm >= -32768 ? (ox[sx++] = 209, Tx.setInt16(sx, mm), sx += 2) : (ox[sx++] = 210, Tx.setInt32(sx, mm), sx += 4);
            else {
              let xm;
              if ((xm = this.useFloat32) > 0 && mm < 4294967296 && mm >= -2147483648) {
                let Qm;
                if (ox[sx++] = 202, Tx.setFloat32(sx, mm), xm < 4 || ((Qm = mm * Yx[(127 & ox[sx]) << 1 | ox[sx + 1] >> 7]) | 0) === Qm) return void(sx += 4);
                sx--
              }
              ox[sx++] = 203, Tx.setFloat64(sx, mm), sx += 8
            } else if ("object" === am || "function" === am)
              if (mm) {
                if (Xm) {
                  let Qm = Xm.get(mm);
                  if (Qm) {
                    if (!Qm.id) {
                      let mm = Xm.idsToInsert || (Xm.idsToInsert = []);
                      Qm.id = mm.push(Qm)
                    }
                    return ox[sx++] = 214, ox[sx++] = 112, Tx.setUint32(sx, Qm.id), void(sx += 4)
                  }
                  Xm.set(mm, {
                    offset: sx - xm
                  })
                }
                let Om = mm.constructor;
                if (Om === Object) km(mm);
                else if (Om === Array) Pm(mm);
                else if (Om === Map)
                  if (this.mapAsEmptyObject) ox[sx++] = 128;
                  else {
                    (Qm = mm.size) < 16 ? ox[sx++] = 128 | Qm : Qm < 65536 ? (ox[sx++] = 222, ox[sx++] = Qm >> 8, ox[sx++] = 255 & Qm) : (ox[sx++] = 223, Tx.setUint32(sx, Qm), sx += 4);
                    for (let [xm, Qm] of mm) tm(xm), tm(Qm)
                  }
                else {
                  for (let xm = 0, Qm = Vx.length; xm < Qm; xm++) {
                    if (mm instanceof Dx[xm]) {
                      let Qm = Vx[xm];
                      if (Qm.write) {
                        Qm.type && (ox[sx++] = 212, ox[sx++] = Qm.type, ox[sx++] = 0);
                        let xm = Qm.write.call(this, mm);
                        return void(xm === mm ? Array.isArray(mm) ? Pm(mm) : km(mm) : tm(xm))
                      }
                      let am, Xm = ox,
                        Om = Tx,
                        nm = sx;
                      ox = null;
                      try {
                        am = Qm.pack.call(this, mm, (mm => (ox = Xm, Xm = null, sx += mm, sx > rx && om(sx), {
                          target: ox,
                          targetView: Tx,
                          position: sx - mm
                        })), tm)
                      } finally {
                        Xm && (ox = Xm, Tx = Om, sx = nm, rx = ox.length - 10)
                      }
                      return void(am && (am.length + sx > rx && om(am.length + sx), sx = Ix(am, ox, sx, Qm.type)))
                    }
                  }
                  if (Array.isArray(mm)) Pm(mm);
                  else {
                    if (mm.toJSON) {
                      const xm = mm.toJSON();
                      if (xm !== mm) return tm(xm)
                    }
                    if ("function" === am) return tm(this.writeFunction && this.writeFunction(mm));
                    km(mm)
                  }
                }
              } else ox[sx++] = 192;
            else if ("boolean" === am) ox[sx++] = mm ? 195 : 194;
            else if ("bigint" === am) {
              if (mm < BigInt(1) << BigInt(63) && mm >= -(BigInt(1) << BigInt(63))) ox[sx++] = 211, Tx.setBigInt64(sx, mm);
              else if (mm < BigInt(1) << BigInt(64) && mm > 0) ox[sx++] = 207, Tx.setBigUint64(sx, mm);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return tm(mm.toString());
                  if (this.useBigIntExtension && mm < BigInt(2) ** BigInt(1023) && mm > -(BigInt(2) ** BigInt(1023))) {
                    ox[sx++] = 199, sx++, ox[sx++] = 66;
                    let xm, Qm = [];
                    do {
                      let am = mm & BigInt(255);
                      xm = (am & BigInt(128)) === (mm < BigInt(0) ? BigInt(128) : BigInt(0)), Qm.push(am), mm >>= BigInt(8)
                    } while (mm !== BigInt(0) && mm !== BigInt(-1) || !xm);
                    ox[sx - 2] = Qm.length;
                    for (let mm = Qm.length; mm > 0;) ox[sx++] = Number(Qm[--mm]);
                    return
                  }
                  throw new RangeError(mm + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                ox[sx++] = 203, Tx.setFloat64(sx, Number(mm))
              }
              sx += 8
            } else {
              if ("undefined" !== am) throw new Error("Unknown type: " + am);
              this.encodeUndefinedAsNil ? ox[sx++] = 192 : (ox[sx++] = 212, ox[sx++] = 0, ox[sx++] = 0)
            }
          },
          Jm = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? mm => {
            let xm;
            if (this.skipValues) {
              xm = [];
              for (let Qm in mm) "function" === typeof mm.hasOwnProperty && !mm.hasOwnProperty(Qm) || this.skipValues.includes(mm[Qm]) || xm.push(Qm)
            } else xm = Object.keys(mm);
            let Qm, am = xm.length;
            if (am < 16 ? ox[sx++] = 128 | am : am < 65536 ? (ox[sx++] = 222, ox[sx++] = am >> 8, ox[sx++] = 255 & am) : (ox[sx++] = 223, Tx.setUint32(sx, am), sx += 4), this.coercibleKeyAsNumber)
              for (let Xm = 0; Xm < am; Xm++) {
                Qm = xm[Xm];
                let am = Number(Qm);
                tm(isNaN(am) ? Qm : am), tm(mm[Qm])
              } else
                for (let Xm = 0; Xm < am; Xm++) tm(Qm = xm[Xm]), tm(mm[Qm])
          } : mm => {
            ox[sx++] = 222;
            let Qm = sx - xm;
            sx += 2;
            let am = 0;
            for (let xm in mm)("function" !== typeof mm.hasOwnProperty || mm.hasOwnProperty(xm)) && (tm(xm), tm(mm[xm]), am++);
            if (am > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            ox[Qm++ + xm] = am >> 8, ox[Qm + xm] = 255 & am
          },
          Am = !1 === this.useRecords ? Jm : mm.progressiveRecords && !ym ? mm => {
            let Qm, Xm, Om = am.transitions || (am.transitions = Object.create(null)),
              nm = sx++ - xm;
            for (let gm in mm)
              if ("function" !== typeof mm.hasOwnProperty || mm.hasOwnProperty(gm)) {
                if (Qm = Om[gm], Qm) Om = Qm;
                else {
                  let Ym = Object.keys(mm),
                    cm = Om;
                  Om = am.transitions;
                  let Km = 0;
                  for (let mm = 0, xm = Ym.length; mm < xm; mm++) {
                    let xm = Ym[mm];
                    Qm = Om[xm], Qm || (Qm = Om[xm] = Object.create(null), Km++), Om = Qm
                  }
                  nm + xm + 1 == sx ? (sx--, Sm(Om, Ym, Km)) : Tm(Om, Ym, nm, Km), Xm = !0, Om = cm[gm]
                }
                tm(mm[gm])
              } if (!Xm) {
              let Qm = Om[hx];
              Qm ? ox[nm + xm] = Qm : Tm(Om, Object.keys(mm), nm, 0)
            }
          } : mm => {
            let xm, Qm = am.transitions || (am.transitions = Object.create(null)),
              Xm = 0;
            for (let am in mm)("function" !== typeof mm.hasOwnProperty || mm.hasOwnProperty(am)) && (xm = Qm[am], xm || (xm = Qm[am] = Object.create(null), Xm++), Qm = xm);
            let Om = Qm[hx];
            Om ? Om >= 96 && ym ? (ox[sx++] = 96 + (31 & (Om -= 96)), ox[sx++] = Om >> 5) : ox[sx++] = Om : Sm(Qm, Qm.__keys__ || Object.keys(mm), Xm);
            for (let am in mm)("function" !== typeof mm.hasOwnProperty || mm.hasOwnProperty(am)) && tm(mm[am])
          },
          Zm = "function" == typeof this.useRecords && this.useRecords,
          km = Zm ? mm => {
            Zm(mm) ? Am(mm) : Jm(mm)
          } : Am,
          om = mm => {
            let Qm;
            if (mm > 16777216) {
              if (mm - xm > kx) throw new Error("Packed buffer would be larger than maximum buffer size");
              Qm = Math.min(kx, 4096 * Math.round(Math.max((mm - xm) * (mm > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else Qm = 1 + (Math.max(mm - xm << 2, ox.length - 1) >> 12) << 12;
            let am = new Ax(Qm);
            return Tx = am.dataView || (am.dataView = new DataView(am.buffer, 0, Qm)), mm = Math.min(mm, ox.length), ox.copy ? ox.copy(am, 0, xm, mm) : am.set(ox.slice(xm, mm)), sx -= xm, xm = 0, rx = am.length - 10, ox = am
          },
          Sm = (mm, xm, Xm) => {
            let Om = am.nextId;
            Om || (Om = 64), Om < em && this.shouldShareStructure && !this.shouldShareStructure(xm) ? (Om = am.nextOwnId, Om < Fm || (Om = em), am.nextOwnId = Om + 1) : (Om >= Fm && (Om = em), am.nextId = Om + 1);
            let nm = xm.highByte = Om >= 96 && ym ? Om - 96 >> 5 : -1;
            mm[hx] = Om, mm.__keys__ = xm, am[Om - 64] = xm, Om < em ? (xm.isShared = !0, am.sharedLength = Om - 63, Qm = !0, nm >= 0 ? (ox[sx++] = 96 + (31 & Om), ox[sx++] = nm) : ox[sx++] = Om) : (nm >= 0 ? (ox[sx++] = 213, ox[sx++] = 114, ox[sx++] = 96 + (31 & Om), ox[sx++] = nm) : (ox[sx++] = 212, ox[sx++] = 114, ox[sx++] = Om), Xm && (Vm += Dm * Xm), bm.length >= Km && (bm.shift()[hx] = 0), bm.push(mm), tm(xm))
          },
          Tm = (mm, Qm, am, Xm) => {
            let Om = ox,
              nm = sx,
              gm = rx,
              Ym = xm;
            ox = Sx, sx = 0, xm = 0, ox || (Sx = ox = new Ax(8192)), rx = ox.length - 10, Sm(mm, Qm, Xm), Sx = ox;
            let cm = sx;
            if (ox = Om, sx = nm, rx = gm, xm = Ym, cm > 1) {
              let mm = sx + cm - 1;
              mm > rx && om(mm);
              let Qm = am + xm;
              ox.copyWithin(Qm + cm, Qm + 1, sx), ox.set(Sx.slice(0, cm), Qm), sx = mm
            } else ox[am + xm] = Sx[0]
          },
          rm = mm => {
            let Xm = dx(mm, ox, xm, sx, am, om, ((mm, xm, am) => {
              if (am) return Qm = !0;
              sx = xm;
              let Xm = ox;
              return tm(mm), um(), Xm !== ox ? {
                position: sx,
                targetView: Tx,
                target: ox
              } : sx
            }), this);
            if (0 === Xm) return km(mm);
            sx = Xm
          }
      }
      useBuffer(mm) {
        ox = mm, Tx = ox.dataView || (ox.dataView = new DataView(ox.buffer, ox.byteOffset, ox.byteLength)), sx = 0
      }
      set position(mm) {
        sx = mm
      }
      get position() {
        return sx
      }
      set buffer(mm) {
        ox = mm
      }
      get buffer() {
        return ox
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function Nx(mm, xm, Qm, am) {
      let Xm = mm.byteLength;
      if (Xm + 1 < 256) {
        var {
          target: Om,
          position: nm
        } = Qm(4 + Xm);
        Om[nm++] = 199, Om[nm++] = Xm + 1
      } else if (Xm + 1 < 65536) {
        var {
          target: Om,
          position: nm
        } = Qm(5 + Xm);
        Om[nm++] = 200, Om[nm++] = Xm + 1 >> 8, Om[nm++] = Xm + 1 & 255
      } else {
        var {
          target: Om,
          position: nm,
          targetView: gm
        } = Qm(7 + Xm);
        Om[nm++] = 201, gm.setUint32(nm, Xm + 1), nm += 4
      }
      Om[nm++] = 116, Om[nm++] = xm, mm.buffer || (mm = new Uint8Array(mm)), Om.set(new Uint8Array(mm.buffer, mm.byteOffset, mm.byteLength), nm)
    }

    function wx(mm, xm) {
      let Qm = mm.byteLength;
      var am, Xm;
      if (Qm < 256) {
        var {
          target: am,
          position: Xm
        } = xm(Qm + 2);
        am[Xm++] = 196, am[Xm++] = Qm
      } else if (Qm < 65536) {
        var {
          target: am,
          position: Xm
        } = xm(Qm + 3);
        am[Xm++] = 197, am[Xm++] = Qm >> 8, am[Xm++] = 255 & Qm
      } else {
        var {
          target: am,
          position: Xm,
          targetView: Om
        } = xm(Qm + 5);
        am[Xm++] = 198, Om.setUint32(Xm, Qm), Xm += 4
      }
      am.set(mm, Xm)
    }

    function Ix(mm, xm, Qm, am) {
      let Xm = mm.length;
      switch (Xm) {
        case 1:
          xm[Qm++] = 212;
          break;
        case 2:
          xm[Qm++] = 213;
          break;
        case 4:
          xm[Qm++] = 214;
          break;
        case 8:
          xm[Qm++] = 215;
          break;
        case 16:
          xm[Qm++] = 216;
          break;
        default:
          Xm < 256 ? (xm[Qm++] = 199, xm[Qm++] = Xm) : Xm < 65536 ? (xm[Qm++] = 200, xm[Qm++] = Xm >> 8, xm[Qm++] = 255 & Xm) : (xm[Qm++] = 201, xm[Qm++] = Xm >> 24, xm[Qm++] = Xm >> 16 & 255, xm[Qm++] = Xm >> 8 & 255, xm[Qm++] = 255 & Xm)
      }
      return xm[Qm++] = am, xm.set(mm, Qm), Qm += Xm
    }

    function Ex(mm, xm, Qm) {
      if (Gx.length > 0) {
        Tx.setUint32(Gx.position + mm, sx + Qm - Gx.position - mm), Gx.stringsPosition = sx - mm;
        let am = Gx;
        Gx = null, xm(am[0]), xm(am[1])
      }
    }

    function Bx(mm) {
      if (mm.Class) {
        if (!mm.pack && !mm.write) throw new Error("Extension has no pack or write function");
        if (mm.pack && !mm.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        Dx.unshift(mm.Class), Vx.unshift(mm)
      }! function(mm) {
        mm.unpack ? Pm[mm.type] = mm.unpack : Pm[mm.type] = mm
      }(mm)
    }

    function px(mm, xm) {
      return mm.isCompatible = mm => {
        let Qm = !mm || (xm.lastNamedStructuresLength || 0) === mm.length;
        return Qm || xm._mergeStructures(mm), Qm
      }, mm
    }
    Dx = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, Jm], Vx = [{
      pack(mm, xm, Qm) {
        let am = mm.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === mm.getMilliseconds()) && am >= 0 && am < 4294967296) {
          let {
            target: mm,
            targetView: Qm,
            position: Xm
          } = xm(6);
          mm[Xm++] = 214, mm[Xm++] = 255, Qm.setUint32(Xm, am)
        } else if (am > 0 && am < 4294967296) {
          let {
            target: Qm,
            targetView: Xm,
            position: Om
          } = xm(10);
          Qm[Om++] = 215, Qm[Om++] = 255, Xm.setUint32(Om, 4e6 * mm.getMilliseconds() + (am / 1e3 / 4294967296 | 0)), Xm.setUint32(Om + 4, am)
        } else if (isNaN(am)) {
          if (this.onInvalidDate) return xm(0), Qm(this.onInvalidDate());
          let {
            target: mm,
            targetView: am,
            position: Xm
          } = xm(3);
          mm[Xm++] = 212, mm[Xm++] = 255, mm[Xm++] = 255
        } else {
          let {
            target: Qm,
            targetView: Xm,
            position: Om
          } = xm(15);
          Qm[Om++] = 199, Qm[Om++] = 12, Qm[Om++] = 255, Xm.setUint32(Om, 1e6 * mm.getMilliseconds()), Xm.setBigInt64(Om + 4, BigInt(Math.floor(am)))
        }
      }
    }, {
      pack(mm, xm, Qm) {
        if (this.setAsEmptyObject) return xm(0), Qm({});
        let am = Array.from(mm),
          {
            target: Xm,
            position: Om
          } = xm(this.moreTypes ? 3 : 0);
        this.moreTypes && (Xm[Om++] = 212, Xm[Om++] = 115, Xm[Om++] = 0), Qm(am)
      }
    }, {
      pack(mm, xm, Qm) {
        let {
          target: am,
          position: Xm
        } = xm(this.moreTypes ? 3 : 0);
        this.moreTypes && (am[Xm++] = 212, am[Xm++] = 101, am[Xm++] = 0), Qm([mm.name, mm.message, mm.cause])
      }
    }, {
      pack(mm, xm, Qm) {
        let {
          target: am,
          position: Xm
        } = xm(this.moreTypes ? 3 : 0);
        this.moreTypes && (am[Xm++] = 212, am[Xm++] = 120, am[Xm++] = 0), Qm([mm.source, mm.flags])
      }
    }, {
      pack(mm, xm) {
        this.moreTypes ? Nx(mm, 16, xm) : wx(Jx ? Buffer.from(mm) : new Uint8Array(mm), xm)
      }
    }, {
      pack(mm, xm) {
        let Qm = mm.constructor;
        Qm !== Zx && this.moreTypes ? Nx(mm, ax.indexOf(Qm.name), xm) : wx(mm, xm)
      }
    }, {
      pack(mm, xm) {
        let {
          target: Qm,
          position: am
        } = xm(1);
        Qm[am] = 193
      }
    }];
    let lx = new Ux({
      useRecords: !1
    });
    const Mx = lx.pack,
      ix = lx.pack,
      Wx = Ux,
      {
        NEVER: jx,
        ALWAYS: qx,
        DECIMAL_ROUND: zx,
        DECIMAL_FIT: Lx
      } = Fx,
      Cx = 512,
      Rx = 1024,
      Hx = 2048;
    const mQ = function(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!mm || "object" !== typeof mm) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const Qm = new rm(xm);
        let am;
        const Xm = mm => {
          let xm;
          am && (mm = Buffer.concat([am, mm]), am = void 0);
          try {
            xm = Qm.unpackMultiple(mm)
          } catch (Xm) {
            if (!Xm.incomplete) throw Xm;
            am = mm.slice(Xm.lastPosition), xm = Xm.values
          }
          return xm
        };
        return "function" === typeof mm[Symbol.iterator] ? function*() {
          for (const xm of mm) yield* Xm(xm)
        }() : "function" === typeof mm[Symbol.asyncIterator] ? async function*() {
          for await (const xm of mm) yield* Xm(xm)
        }(): void 0
      },
      xQ = function(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (mm && "object" === typeof mm) {
          if ("function" === typeof mm[Symbol.iterator]) return function*(mm, xm) {
            const Qm = new Ux(xm);
            for (const am of mm) yield Qm.pack(am)
          }(mm, xm);
          if ("function" === typeof mm.then || "function" === typeof mm[Symbol.asyncIterator]) return async function*(mm, xm) {
            const Qm = new Ux(xm);
            for await (const am of mm) yield Qm.pack(am)
          }(mm, xm);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      QQ = !1,
      aQ = !0
  },
  14004: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      $changes: () => Vm,
      $childType: () => Dm,
      $decoder: () => Km,
      $deleteByIndex: () => Fm,
      $encoder: () => cm,
      $filter: () => ym,
      $getByIndex: () => em,
      $numFields: () => Tm,
      $refId: () => gm,
      $track: () => Ym,
      $values: () => Am,
      ArraySchema: () => aa,
      Callbacks: () => aX,
      ChangeTree: () => sQ,
      CollectionSchema: () => na,
      Decoder: () => za,
      Encoder: () => ia,
      FieldBuilder: () => va,
      MapSchema: () => Oa,
      Metadata: () => zx,
      OPERATION: () => Xm,
      Reflection: () => Ha,
      ReflectionField: () => Ca,
      ReflectionType: () => Ra,
      Root: () => Ga,
      Schema: () => da,
      SetSchema: () => ga,
      StateCallbackStrategy: () => QX,
      StateView: () => wa,
      StreamSchema: () => Ya,
      TypeContext: () => px,
      createPool: () => OX,
      decode: () => tx,
      decodeKeyValueOperation: () => CQ,
      decodeSchemaOperation: () => LQ,
      defineCustomTypes: () => kx,
      defineTypes: () => Sa,
      deprecated: () => ka,
      dumpChanges: () => ra,
      encode: () => Qx,
      encodeArray: () => EQ,
      encodeIndexedEntry: () => wQ,
      encodeKeyValueOperation: () => IQ,
      encodeMapEntry: () => NQ,
      encodeSchemaOperation: () => UQ,
      jy: () => Va,
      fullStateOnly: () => ta,
      getDecoderStateCallbacks: () => mX,
      getEncodeDescriptor: () => xQ,
      getRawChangesCallback: () => xX,
      isBuilder: () => ca,
      patchOnly: () => Pa,
      registerType: () => Zx,
      schema: () => Ta,
      t: () => Fa,
      type: () => Ja,
      unreliable: () => ua,
      view: () => Da
    });
    const am = 255;
    var Xm;

    function Om(mm) {
      Object.defineProperty(mm, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(mm) {
      mm[mm.ADD = 128] = "ADD", mm[mm.REPLACE = 0] = "REPLACE", mm[mm.DELETE = 64] = "DELETE", mm[mm.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", mm[mm.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", mm[mm.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", mm[mm.CLEAR = 10] = "CLEAR", mm[mm.REVERSE = 15] = "REVERSE", mm[mm.MOVE = 32] = "MOVE", mm[mm.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", mm[mm.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(Xm || (Xm = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const nm = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const mm = "colyseus.symbolRegistry",
        xm = nm[mm] || (nm[mm] = Object.create(null));
      Symbol.for = function(mm) {
        return xm[mm] || (xm[mm] = Symbol(mm))
      }, Symbol.keyFor = function(mm) {
        for (const Qm in xm)
          if (xm[Qm] === mm) return Qm
      }
    }
    const gm = Symbol.for("$refId"),
      Ym = "~track",
      cm = "~encoder",
      Km = "~decoder",
      ym = "~filter",
      em = "~getByIndex",
      Fm = "~deleteByIndex",
      bm = "~resyncPrune",
      Vm = Symbol.for("$changes"),
      Dm = Symbol.for("$childType"),
      um = Symbol.for("$proxyTarget"),
      Pm = "~onEncodeEnd",
      tm = "~reset",
      Jm = "~onDecodeEnd",
      Am = Symbol.for("$values"),
      Zm = "~builder",
      km = "~descriptors",
      om = "~__encodeDescriptor",
      Sm = "~encoders",
      Tm = "~__numFields",
      rm = "~__refTypeFieldIndexes",
      dm = "~__viewFieldIndexes",
      sm = "$__fieldIndexesByViewTag",
      Gm = "~__unreliableFieldIndexes",
      fm = "~__patchOnlyFieldIndexes",
      hm = "~__fullSyncSkipIndexes",
      Um = "~__fullStateOnlyFieldIndexes",
      Nm = "~__streamFieldIndexes",
      wm = "~__streamPriorities";
    let Im;
    try {
      Im = new TextEncoder
    } catch (nX) {}
    const Em = new ArrayBuffer(8),
      Bm = new Int32Array(Em),
      pm = new Float32Array(Em),
      lm = new Float64Array(Em),
      Mm = new BigInt64Array(Em),
      im = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(mm, xm) {
        for (var Qm = 0, am = 0, Xm = 0, Om = mm.length; Xm < Om; Xm++)(Qm = mm.charCodeAt(Xm)) < 128 ? am += 1 : Qm < 2048 ? am += 2 : Qm < 55296 || Qm >= 57344 ? am += 3 : (Xm++, am += 4);
        return am
      };

    function Wm(mm, xm, Qm) {
      for (var am = 0, Xm = 0, Om = xm.length; Xm < Om; Xm++)(am = xm.charCodeAt(Xm)) < 128 ? mm[Qm.offset++] = am : am < 2048 ? (mm[Qm.offset] = 192 | am >> 6, mm[Qm.offset + 1] = 128 | 63 & am, Qm.offset += 2) : am < 55296 || am >= 57344 ? (mm[Qm.offset] = 224 | am >> 12, mm[Qm.offset + 1] = 128 | am >> 6 & 63, mm[Qm.offset + 2] = 128 | 63 & am, Qm.offset += 3) : (Xm++, am = 65536 + ((1023 & am) << 10 | 1023 & xm.charCodeAt(Xm)), mm[Qm.offset] = 240 | am >> 18, mm[Qm.offset + 1] = 128 | am >> 12 & 63, mm[Qm.offset + 2] = 128 | am >> 6 & 63, mm[Qm.offset + 3] = 128 | 63 & am, Qm.offset += 4)
    }

    function jm(mm, xm, Qm) {
      mm[Qm.offset++] = 255 & xm
    }

    function qm(mm, xm, Qm) {
      mm[Qm.offset++] = 255 & xm, mm[Qm.offset++] = xm >> 8 & 255
    }

    function zm(mm, xm, Qm) {
      mm[Qm.offset++] = 255 & xm, mm[Qm.offset++] = xm >> 8 & 255
    }

    function Lm(mm, xm, Qm) {
      mm[Qm.offset++] = 255 & xm, mm[Qm.offset++] = xm >> 8 & 255, mm[Qm.offset++] = xm >> 16 & 255, mm[Qm.offset++] = xm >> 24 & 255
    }

    function Cm(mm, xm, Qm) {
      const am = xm >> 24,
        Xm = xm >> 16,
        Om = xm >> 8,
        nm = xm;
      mm[Qm.offset++] = 255 & nm, mm[Qm.offset++] = 255 & Om, mm[Qm.offset++] = 255 & Xm, mm[Qm.offset++] = 255 & am
    }

    function Rm(mm, xm, Qm) {
      const am = Math.floor(xm / Math.pow(2, 32));
      Cm(mm, xm >>> 0, Qm), Cm(mm, am, Qm)
    }

    function Hm(mm, xm, Qm) {
      const am = xm / Math.pow(2, 32) | 0;
      Cm(mm, xm >>> 0, Qm), Cm(mm, am, Qm)
    }

    function mx(mm, xm, Qm) {
      pm[0] = xm, Lm(mm, Bm[0], Qm)
    }

    function xx(mm, xm, Qm) {
      lm[0] = xm, Lm(mm, Bm[0], Qm), Lm(mm, Bm[1], Qm)
    }
    const Qx = {
        int8: jm,
        uint8: function(mm, xm, Qm) {
          mm[Qm.offset++] = 255 & xm
        },
        int16: qm,
        uint16: zm,
        int32: Lm,
        uint32: Cm,
        int64: Rm,
        uint64: Hm,
        bigint64: function(mm, xm, Qm) {
          Mm[0] = BigInt.asIntN(64, xm), Lm(mm, Bm[0], Qm), Lm(mm, Bm[1], Qm)
        },
        biguint64: function(mm, xm, Qm) {
          Mm[0] = BigInt.asIntN(64, xm), Lm(mm, Bm[0], Qm), Lm(mm, Bm[1], Qm)
        },
        float32: mx,
        float64: xx,
        boolean: function(mm, xm, Qm) {
          mm[Qm.offset++] = xm ? 1 : 0
        },
        string: function(mm, xm, Qm) {
          xm || (xm = "");
          let am = im(xm, "utf8"),
            Xm = 0;
          if (am < 32) mm[Qm.offset++] = 160 | am, Xm = 1;
          else if (am < 256) mm[Qm.offset++] = 217, mm[Qm.offset++] = am, Xm = 2;
          else if (am < 65536) mm[Qm.offset++] = 218, zm(mm, am, Qm), Xm = 3;
          else {
            if (!(am < 4294967296)) throw new Error("String too long");
            mm[Qm.offset++] = 219, Cm(mm, am, Qm), Xm = 5
          }
          return Wm(mm, xm, Qm), Xm + am
        },
        number: function mm(xm, Qm, am) {
          return isNaN(Qm) ? mm(xm, 0, am) : isFinite(Qm) ? Qm !== (0 | Qm) ? Math.abs(Qm) <= 34028235e31 && (pm[0] = Qm, Math.abs(Math.abs(pm[0]) - Math.abs(Qm)) < 1e-4) ? (xm[am.offset++] = 202, mx(xm, Qm, am), 5) : (xm[am.offset++] = 203, xx(xm, Qm, am), 9) : Qm >= 0 ? Qm < 128 ? (xm[am.offset++] = 255 & Qm, 1) : Qm < 256 ? (xm[am.offset++] = 204, xm[am.offset++] = 255 & Qm, 2) : Qm < 65536 ? (xm[am.offset++] = 205, zm(xm, Qm, am), 3) : Qm < 4294967296 ? (xm[am.offset++] = 206, Cm(xm, Qm, am), 5) : (xm[am.offset++] = 207, Hm(xm, Qm, am), 9) : Qm >= -32 ? (xm[am.offset++] = 224 | Qm + 32, 1) : Qm >= -128 ? (xm[am.offset++] = 208, jm(xm, Qm, am), 2) : Qm >= -32768 ? (xm[am.offset++] = 209, qm(xm, Qm, am), 3) : Qm >= -2147483648 ? (xm[am.offset++] = 210, Lm(xm, Qm, am), 5) : (xm[am.offset++] = 211, Rm(xm, Qm, am), 9) : mm(xm, Qm > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, am)
        },
        utf8Write: Wm,
        utf8Length: im
      },
      ax = new ArrayBuffer(8),
      Xx = new Int32Array(ax),
      Ox = new Float32Array(ax),
      nx = new Float64Array(ax),
      gx = new BigUint64Array(ax),
      Yx = new BigInt64Array(ax);

    function vx(mm, xm, Qm) {
      Qm > mm.length - xm.offset && (Qm = mm.length - xm.offset);
      for (var am = "", Xm = 0, Om = xm.offset, nm = xm.offset + Qm; Om < nm; Om++) {
        var gm = mm[Om];
        if (0 !== (128 & gm))
          if (192 !== (224 & gm))
            if (224 !== (240 & gm)) {
              if (240 !== (248 & gm)) {
                console.error("decode.utf8Read(): Invalid byte " + gm + " at offset " + Om + ". Skip to end of string: " + (xm.offset + Qm));
                break
              }(Xm = (7 & gm) << 18 | (63 & mm[++Om]) << 12 | (63 & mm[++Om]) << 6 | 63 & mm[++Om]) >= 65536 ? (Xm -= 65536, am += String.fromCharCode(55296 + (Xm >>> 10), 56320 + (1023 & Xm))) : am += String.fromCharCode(Xm)
            } else am += String.fromCharCode((15 & gm) << 12 | (63 & mm[++Om]) << 6 | 63 & mm[++Om]);
        else am += String.fromCharCode((31 & gm) << 6 | 63 & mm[++Om]);
        else am += String.fromCharCode(gm)
      }
      return xm.offset += Qm, am
    }

    function cx(mm, xm) {
      return Kx(mm, xm) << 24 >> 24
    }

    function Kx(mm, xm) {
      return mm[xm.offset++]
    }

    function yx(mm, xm) {
      return ex(mm, xm) << 16 >> 16
    }

    function ex(mm, xm) {
      return mm[xm.offset++] | mm[xm.offset++] << 8
    }

    function Fx(mm, xm) {
      return mm[xm.offset++] | mm[xm.offset++] << 8 | mm[xm.offset++] << 16 | mm[xm.offset++] << 24
    }

    function bx(mm, xm) {
      return Fx(mm, xm) >>> 0
    }

    function Vx(mm, xm) {
      return Xx[0] = Fx(mm, xm), Ox[0]
    }

    function Dx(mm, xm) {
      return Xx[0] = Fx(mm, xm), Xx[1] = Fx(mm, xm), nx[0]
    }

    function ux(mm, xm) {
      const Qm = bx(mm, xm);
      return Fx(mm, xm) * Math.pow(2, 32) + Qm
    }

    function Px(mm, xm) {
      const Qm = bx(mm, xm);
      return bx(mm, xm) * Math.pow(2, 32) + Qm
    }
    const tx = {
        utf8Read: vx,
        int8: cx,
        uint8: Kx,
        int16: yx,
        uint16: ex,
        int32: Fx,
        uint32: bx,
        float32: Vx,
        float64: Dx,
        int64: ux,
        uint64: Px,
        bigint64: function(mm, xm) {
          return Xx[0] = Fx(mm, xm), Xx[1] = Fx(mm, xm), Yx[0]
        },
        biguint64: function(mm, xm) {
          return Xx[0] = Fx(mm, xm), Xx[1] = Fx(mm, xm), gx[0]
        },
        boolean: function(mm, xm) {
          return Kx(mm, xm) > 0
        },
        string: function(mm, xm) {
          const Qm = mm[xm.offset++];
          let am;
          return Qm < 192 ? am = 31 & Qm : 217 === Qm ? am = Kx(mm, xm) : 218 === Qm ? am = ex(mm, xm) : 219 === Qm && (am = bx(mm, xm)), vx(mm, xm, am)
        },
        number: function(mm, xm) {
          const Qm = mm[xm.offset++];
          return Qm < 128 ? Qm : 202 === Qm ? Vx(mm, xm) : 203 === Qm ? Dx(mm, xm) : 204 === Qm ? Kx(mm, xm) : 205 === Qm ? ex(mm, xm) : 206 === Qm ? bx(mm, xm) : 207 === Qm ? Px(mm, xm) : 208 === Qm ? cx(mm, xm) : 209 === Qm ? yx(mm, xm) : 210 === Qm ? Fx(mm, xm) : 211 === Qm ? ux(mm, xm) : Qm > 223 ? -1 * (255 - Qm + 1) : void 0
        },
        stringCheck: function(mm, xm) {
          const Qm = mm[xm.offset];
          return Qm < 192 && Qm > 160 || 217 === Qm || 218 === Qm || 219 === Qm
        }
      },
      Jx = {},
      Ax = new Map;

    function Zx(mm, xm) {
      xm.constructor && (Object.prototype.hasOwnProperty.call(xm, "constructor") && null == xm.constructor[Symbol.metadata] && Om(xm.constructor), Ax.set(xm.constructor, mm), Jx[mm] = xm), xm.encode && (Qx[mm] = xm.encode), xm.decode && (tx[mm] = xm.decode)
    }

    function kx(mm) {
      for (const xm in mm) Zx(xm, mm[xm]);
      return mm => Ja(mm)
    }
    const ox = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function Sx() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function Tx(mm) {
      return mm._stream ??= Sx()
    }

    function rx(mm, xm, Qm) {
      0 === xm.activeViews.size && Tx(mm).broadcastPending.add(Qm)
    }

    function dx(mm, xm, Qm, am) {
      const Om = mm._stream;
      if (void 0 === Om) return !0;
      let nm = !1;
      return Om.broadcastPending.delete(am) ? nm = !0 : Om.sentBroadcast.delete(am) && Om.broadcastDeletes.add(am), xm.forEachActiveView((mm => {
        const xm = Om.pendingByView.get(mm.id);
        if (xm?.has(am)) return xm.delete(am), void(nm = !0);
        const gm = Om.sentByView.get(mm.id);
        if (gm?.has(am)) {
          gm.delete(am);
          let xm = mm.changes.get(Qm);
          void 0 === xm && (xm = new Map, mm.changes.set(Qm, xm)), xm.set(am, Xm.DELETE)
        }
      })), nm
    }

    function sx(mm, xm) {
      const Qm = mm._stream?.pendingByView;
      if (void 0 === Qm) return !1;
      for (const [am, Xm] of Qm)
        if (Xm.size > 0 && void 0 !== xm.activeViews.get(am)?.deref()) return !0;
      return !1
    }

    function Gx(mm) {
      const xm = mm._stream;
      return void 0 !== xm && (xm.broadcastPending.size > 0 || xm.broadcastDeletes.size > 0)
    }

    function fx(mm, xm, Qm) {
      const am = Tx(mm);
      let Xm = am.pendingByView.get(xm);
      void 0 === Xm && (Xm = new Set, am.pendingByView.set(xm, Xm)), Xm.add(Qm)
    }

    function hx(mm, xm) {
      const Qm = mm._stream;
      void 0 !== Qm && (Qm.pendingByView.delete(xm), Qm.sentByView.delete(xm), Qm.priorityByView?.delete(xm))
    }
    const Ux = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function Nx(mm) {
      if (null == mm || "object" !== typeof mm) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: xm,
        max: Qm
      } = mm;
      if ("number" !== typeof xm || "number" !== typeof Qm || !(Qm > xm) || !Number.isFinite(xm) || !Number.isFinite(Qm)) throw new Error(`t.quantized(): require finite min < max (got min=${xm}, max=${Qm}).`);
      const am = mm.bits ?? 16;
      if (8 !== am && 16 !== am && 32 !== am) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${am}).`);
      const Xm = mm.mode ?? "clamp";
      if ("clamp" !== Xm && "wrap" !== Xm) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(Xm)}).`);
      const Om = "wrap" === Xm,
        nm = Math.pow(2, am);
      return {
        min: xm,
        max: Qm,
        bits: am,
        wrap: Om,
        wire: Ux[am],
        range: Qm - xm,
        span: Om ? nm : xm === -Qm ? nm - 2 : nm - 1
      }
    }

    function wx(mm) {
      return null !== mm && "object" === typeof mm && void 0 !== mm.quantized
    }

    function Ix(mm, xm) {
      if (mm.wrap) {
        if (!Number.isFinite(xm)) return 0;
        const Qm = mm.range;
        let am = (xm - mm.min) % Qm;
        am < 0 && (am += Qm);
        const Xm = mm.span;
        return Math.floor(am / Qm * Xm + .5) % Xm
      }
      if (xm !== xm) return 0;
      const Qm = xm < mm.min ? mm.min : xm > mm.max ? mm.max : xm;
      return Math.floor((Qm - mm.min) / mm.range * mm.span + .5)
    }

    function Ex(mm, xm) {
      return mm.min + xm / mm.span * mm.range
    }

    function Bx(mm) {
      const xm = Qx[mm.wire];
      return (Qm, am, Xm) => xm(Qm, Ix(mm, am), Xm)
    }
    class px {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(mm) {
        const xm = Object.getPrototypeOf(mm);
        if (xm !== da) {
          let Qm = px.inheritedTypes.get(xm);
          Qm || (Qm = new Set, px.inheritedTypes.set(xm, Qm)), Qm.add(mm)
        }
      }
      static cache(mm) {
        let xm = px.cachedContexts.get(mm);
        return xm || (xm = new px(mm), px.cachedContexts.set(mm, xm)), xm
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
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(mm) && (this.types[xm] = mm, null == mm[Symbol.metadata] && zx.initialize(mm), this.schemas.set(mm, xm), !0)
      }
      getTypeId(mm) {
        return this.schemas.get(mm)
      }
      discoverTypes(mm) {
        if (!this.add(mm)) return;
        px.inheritedTypes.get(mm)?.forEach((mm => {
          this.discoverTypes(mm)
        }));
        let xm = mm;
        for (;
          (xm = Object.getPrototypeOf(xm)) && xm !== da && xm !== Function.prototype;) this.discoverTypes(xm);
        const Qm = mm[Symbol.metadata];
        (Qm[dm] || Qm[Nm]) && (this.hasFilters = !0);
        for (const am in Qm) {
          const mm = Qm[am].type;
          if ("string" !== typeof mm && !wx(mm))
            if ("function" === typeof mm) this.discoverTypes(mm);
            else {
              const xm = Object.values(mm)[0];
              if ("string" === typeof xm) continue;
              this.discoverTypes(xm)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function lx(mm) {
      const xm = ix(mm);
      return xm ? {
        complexTypeKlass: Jx[xm],
        childType: mm[xm]
      } : {
        complexTypeKlass: !1,
        childType: mm
      }
    }

    function Mx(mm, xm) {
      const Qm = Wx(mm),
        am = ix(Qm),
        Xm = am && ix(Qm[am]);
      if (Xm) throw new Error(`${xm?`${xm}: `:""}@colyseus/schema: nested collections are not supported ("${am}" of "${Xm}"). Collections can only hold primitive types or Schema classes, wrap the inner ${Xm} in a Schema class.`);
      return Qm
    }

    function ix(mm) {
      return "object" === typeof mm && null !== mm ? Object.keys(mm).find((mm => void 0 !== Jx[mm])) : void 0
    }

    function Wx(mm) {
      if ("object" !== typeof mm || null === mm) return mm;
      if (Array.isArray(mm)) return {
        array: Wx(mm[0])
      };
      const xm = function(mm) {
        const xm = Object.keys(mm),
          Qm = xm.filter((mm => /\d+/.test(mm)));
        if (Qm.length > 0 && Qm.length === xm.length / 2 && mm[mm[Qm[0]]] == Qm[0]) return "number";
        if (xm.length > 0 && xm.every((xm => mm[xm] === xm))) return "string"
      }(mm);
      if (xm) return xm;
      if (wx(mm)) return "string" === typeof mm.quantized.wire ? mm : {
        quantized: Nx(mm.quantized)
      };
      if (void 0 !== mm.type) return Wx(mm.type);
      const Qm = ix(mm);
      return Qm && (mm[Qm] = Wx(mm[Qm])), mm
    }
    const jx = [rm, Gm, fm, hm, Um, Nm, Sm];

    function qx(mm, xm, Qm) {
      mm[xm] || Object.defineProperty(mm, xm, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), mm[xm].push(Qm)
    }
    const zx = {
        addField(mm, xm, Qm, am, Xm) {
          if (xm >= 63) throw new Error(`Can't define field '${Qm}'.\nSchema instances may only have up to 63 fields.`);
          mm[xm] = Object.assign(mm[xm] || {}, {
            type: am,
            index: xm,
            name: Qm
          }), Object.defineProperty(mm, km, {
            value: mm[km] || {},
            enumerable: !1,
            configurable: !0
          }), mm[km][Qm] = Xm || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(mm, Tm, {
            value: xm,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(mm, Qm, {
            value: xm,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof mm[xm].type || wx(mm[xm].type) || (void 0 === mm[rm] && Object.defineProperty(mm, rm, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), mm[rm].push(xm));
          const Om = mm[xm].type;
          if (Om && "object" === typeof Om && void 0 !== Om.stream) {
            if (void 0 !== Om.array) throw new Error(ox);
            mm[xm].stream = !0, mm[Nm] || Object.defineProperty(mm, Nm, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), mm[Nm].includes(xm) || mm[Nm].push(xm);
            const Xm = am?.priority;
            "function" === typeof Xm && zx.setStreamPriority(mm, Qm, Xm)
          }
        },
        setTag(mm, xm, Qm) {
          const am = mm[xm];
          if (mm[am].tag = Qm, mm[dm] || (Object.defineProperty(mm, dm, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(mm, sm, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), mm[dm].push(am), Qm < 0) mm[sm][Qm] || (mm[sm][Qm] = []), mm[sm][Qm].push(am);
          else
            for (let Xm = Qm; Xm > 0; Xm &= Xm - 1) {
              const xm = Xm & -Xm;
              mm[sm][xm] || (mm[sm][xm] = []), mm[sm][xm].push(am)
            }
        },
        setUnreliable(mm, xm) {
          const Qm = mm[xm];
          if ("string" !== typeof mm[Qm].type) throw new Error(`@unreliable cannot be applied to ref-type field "${xm}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          mm[Qm].unreliable = !0, mm[Gm] || Object.defineProperty(mm, Gm, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), mm[Gm].push(Qm)
        },
        setPatchOnly(mm, xm) {
          const Qm = mm[xm];
          if (mm[Qm].fullStateOnly) throw new Error(`field "${xm}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          mm[Qm].patchOnly = !0, qx(mm, fm, Qm), qx(mm, hm, Qm)
        },
        setDeprecated(mm, xm) {
          const Qm = mm[xm];
          mm[Qm].deprecated = !0, qx(mm, hm, Qm), Object.defineProperty(mm, Qm, {
            value: mm[Qm],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(mm, xm) {
          const Qm = mm[xm];
          if (mm[Qm].patchOnly) throw new Error(`field "${xm}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          mm[Qm].fullStateOnly = !0, qx(mm, Um, Qm)
        },
        setStream(mm, xm) {
          const Qm = mm[xm];
          mm[Qm].stream = !0, mm[Nm] || Object.defineProperty(mm, Nm, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), mm[Nm].push(Qm)
        },
        setStreamPriority(mm, xm, Qm) {
          const am = mm[xm];
          mm[wm] || Object.defineProperty(mm, wm, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), mm[wm][am] = Qm
        },
        getStreamPriority: (mm, xm) => mm?.[wm]?.[xm],
        defineField(mm, xm, Qm, am, Xm) {
          const Om = Mx(Xm, `${mm.name}.${am}`),
            {
              complexTypeKlass: nm,
              childType: gm
            } = lx(Om);
          zx.addField(xm, Qm, am, Om, Za(am, Qm, gm, nm)), xm[km][am] && Object.defineProperty(mm.prototype, am, xm[km][am]), ("string" === typeof Om || wx(Om)) && (xm[Sm] || Object.defineProperty(xm, Sm, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), xm[Sm][Qm] = "string" === typeof Om ? Qx[Om] : Bx(Om.quantized))
        },
        setFields(mm, xm) {
          const Qm = mm.prototype.constructor;
          px.register(Qm);
          const am = Object.getPrototypeOf(Qm),
            Xm = am && am[Symbol.metadata],
            Om = zx.initialize(Qm);
          Qm[Ym] || (Qm[Ym] = da[Ym]), Qm[cm] || (Qm[cm] = da[cm]), Qm[Km] || (Qm[Km] = da[Km]), Qm.prototype.toJSON || (Qm.prototype.toJSON = da.prototype.toJSON);
          let nm = Om[Tm] ?? (Xm && Xm[Tm]) ?? -1;
          nm++, Om[Sm] || Object.defineProperty(Om, Sm, {
            value: Xm?.[Sm] ? [...Xm[Sm]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const gm in xm) {
            if (void 0 !== Om[gm]) throw new Error(`@colyseus/schema: Duplicate '${gm}' definition on '${Qm.name||"(anonymous)"}'.`);
            zx.defineField(Qm, Om, nm, gm, xm[gm]), nm++
          }
          return mm
        },
        isDeprecated: (mm, xm) => !0 === mm[xm].deprecated,
        initialize(mm) {
          const xm = Object.getPrototypeOf(mm),
            Qm = xm[Symbol.metadata];
          let am = mm[Symbol.metadata] ?? Object.create(null);
          if (xm !== da && am === Qm && (am = Object.create(null), Qm)) {
            Object.setPrototypeOf(am, Qm), Object.defineProperty(am, Tm, {
              value: Qm[Tm],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== Qm[dm] && (Object.defineProperty(am, dm, {
              value: [...Qm[dm]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(am, sm, {
              value: {
                ...Qm[sm]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const mm of jx) {
              const xm = Qm[mm];
              void 0 !== xm && Object.defineProperty(am, mm, {
                value: [...xm],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(am, km, {
              value: {
                ...Qm[km]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(mm, Symbol.metadata, {
            value: am,
            writable: !1,
            configurable: !0
          }), am
        },
        isValidInstance: mm => mm.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(mm.constructor[Symbol.metadata], Tm),
        getFields(mm) {
          const xm = mm[Symbol.metadata],
            Qm = {};
          for (let am = 0; am <= xm[Tm]; am++) Qm[xm[am].name] = xm[am].type;
          return Qm
        },
        hasViewTagAtIndex: (mm, xm) => mm?.[dm]?.includes(xm),
        hasUnreliableAtIndex: (mm, xm) => mm?.[Gm]?.includes(xm),
        hasPatchOnlyAtIndex: (mm, xm) => mm?.[fm]?.includes(xm),
        hasFullStateOnlyAtIndex: (mm, xm) => mm?.[Um]?.includes(xm),
        hasStreamAtIndex: (mm, xm) => mm?.[Nm]?.includes(xm)
      },
      Lx = (mm, xm, Qm) => mm(xm, Qm);
    class Cx {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(mm) {
        this.ops = new Uint8Array(Math.max(mm + 1, 1))
      }
      record(mm, xm) {
        const Qm = this.ops[mm];
        0 === Qm ? this.ops[mm] = xm : (Qm === Xm.DELETE || Qm === Xm.ADD && xm === Xm.DELETE_AND_ADD) && (this.ops[mm] = Xm.DELETE_AND_ADD), mm < 32 ? this.dirtyLow |= 1 << mm : this.dirtyHigh |= 1 << mm - 32
      }
      recordDelete(mm, xm) {
        this.ops[mm] = xm, mm < 32 ? this.dirtyLow |= 1 << mm : this.dirtyHigh |= 1 << mm - 32
      }
      recordRaw(mm, xm) {
        this.record(mm, xm)
      }
      operationAt(mm) {
        const xm = this.ops[mm];
        return 0 === xm ? void 0 : xm
      }
      setOperationAt(mm, xm) {
        this.ops[mm] = xm
      }
      forEach(mm) {
        this.forEachWithCtx(mm, Lx)
      }
      forEachWithCtx(mm, xm) {
        let Qm = this.dirtyLow,
          am = this.dirtyHigh;
        const Xm = this.ops;
        for (; 0 !== Qm;) {
          const am = Qm & -Qm,
            Om = 31 - Math.clz32(am);
          Qm ^= am, xm(mm, Om, Xm[Om])
        }
        for (; 0 !== am;) {
          const Qm = am & -am,
            Om = 31 - Math.clz32(Qm) + 32;
          am ^= Qm, xm(mm, Om, Xm[Om])
        }
      }
      size() {
        return Hx(this.dirtyLow) + Hx(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class Rx {
      iG = new Map;
      pureOps = [];
      record(mm, xm) {
        const Qm = this.iG.get(mm);
        void 0 === Qm ? this.iG.set(mm, xm) : (Qm === Xm.DELETE || Qm === Xm.ADD && xm === Xm.DELETE_AND_ADD) && this.iG.set(mm, Xm.DELETE_AND_ADD)
      }
      recordDelete(mm, xm) {
        this.iG.set(mm, xm)
      }
      recordRaw(mm, xm) {
        this.iG.set(mm, xm)
      }
      recordPure(mm) {
        this.pureOps.push([this.iG.size, mm])
      }
      operationAt(mm) {
        return this.iG.get(mm)
      }
      setOperationAt(mm, xm) {
        this.iG.has(mm) && this.iG.set(mm, xm)
      }
      forEach(mm) {
        this.forEachWithCtx(mm, Lx)
      }
      forEachWithCtx(mm, xm) {
        const Qm = this.pureOps;
        if (Qm.length > 0) {
          let am = 0,
            Xm = 0;
          for (const [Om, nm] of this.iG) {
            for (; am < Qm.length && Qm[am][0] <= Xm;) {
              const Xm = Qm[am++][1];
              xm(mm, -Xm, Xm)
            }
            xm(mm, Om, nm), Xm++
          }
          for (; am < Qm.length;) {
            const Xm = Qm[am++][1];
            xm(mm, -Xm, Xm)
          }
        } else
          for (const [am, Xm] of this.iG) xm(mm, am, Xm)
      }
      size() {
        return this.iG.size + this.pureOps.length
      }
      has() {
        return this.iG.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.iG.clear(), this.pureOps.length = 0
      }
      shift(mm) {
        const xm = new Map;
        for (const [Qm, am] of this.iG) xm.set(Qm + mm, am);
        this.iG = xm
      }
    }

    function Hx(mm) {
      return 16843009 * ((mm = (858993459 & (mm -= mm >>> 1 & 1431655765)) + (mm >>> 2 & 858993459)) + (mm >>> 4) & 252645135) >>> 24
    }

    function mQ(mm) {
      if (void 0 === mm) return 0;
      let xm = 0;
      for (let Qm = 0, am = mm.length; Qm < am; Qm++) {
        const am = mm[Qm];
        am < 32 && (xm |= 1 << am)
      }
      return xm
    }

    function xQ(mm) {
      const xm = mm.constructor;
      if (Object.prototype.hasOwnProperty.call(xm, om)) return xm[om];
      const Qm = xm[Symbol.metadata],
        am = zx.isValidInstance(mm),
        Xm = (Qm?.[dm]?.length ?? 0) > 0,
        Om = function(mm) {
          const xm = [],
            Qm = [],
            am = [],
            Xm = [],
            Om = mm?.[Tm];
          if (void 0 === Om) return {
            names: xm,
            types: Qm,
            tags: am,
            encoders: Xm
          };
          const nm = mm[Sm];
          for (let gm = 0; gm <= Om; gm++) {
            const Om = mm[gm];
            void 0 !== Om ? (xm[gm] = Om.name, Qm[gm] = Om.type, am[gm] = Om.tag, Xm[gm] = nm?.[gm]) : (xm[gm] = void 0, Qm[gm] = void 0, am[gm] = void 0, Xm[gm] = void 0)
          }
          return {
            names: xm,
            types: Qm,
            tags: am,
            encoders: Xm
          }
        }(Qm),
        nm = am && !Xm ? void 0 : xm[ym],
        gm = {
          encoder: xm[cm],
          filter: nm,
          metadata: Qm,
          isSchema: am,
          filterBitmask: am ? mQ(Qm?.[dm]) : 0,
          hasAnyFullStateOnly: (Qm?.[Um]?.length ?? 0) > 0,
          hasAnyUnreliable: (Qm?.[Gm]?.length ?? 0) > 0,
          hasAnyStream: (Qm?.[Nm]?.length ?? 0) > 0,
          hasAnyView: Xm,
          fullStateOnlyBitmask: mQ(Qm?.[Um]),
          unreliableBitmask: mQ(Qm?.[Gm]),
          streamBitmask: mQ(Qm?.[Nm]),
          names: Om.names,
          types: Om.types,
          tags: Om.tags,
          encoders: Om.encoders
        };
      return Object.defineProperty(xm, om, {
        value: gm,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), gm
    }

    function QQ(mm, xm) {
      if (void 0 !== mm.parentRef && xm(mm.parentRef, mm._parentIndex)) return !0;
      for (let Qm = mm.extraParents; void 0 !== Qm; Qm = Qm.next)
        if (xm(Qm.ref, Qm.index)) return !0;
      return !1
    }
    const aQ = (mm, xm) => {
        mm.isFieldUnreliable(xm) ? mm.ensureUnreliableRecorder().record(xm, Xm.ADD) : mm.record(xm, Xm.ADD)
      },
      XQ = (mm, xm) => mm(xm);

    function OQ(mm, xm, Qm) {
      const am = mm.refTarget;
      if (void 0 !== am[Dm]) {
        if (mm.isPatchOnly) return;
        if (Array.isArray(am.items)) {
          const mm = am.items;
          for (let am = 0, Xm = mm.length; am < Xm; am++) void 0 !== mm[am] && Qm(xm, am)
        } else if (void 0 !== am.journal)
          for (const [mm, Xm] of am.journal.keyByIndex) am.$items.has(Xm) && Qm(xm, mm);
        else if (void 0 !== am.$items)
          for (const mm of am.$items.keys()) Qm(xm, mm)
      } else {
        const Xm = mm.metadata;
        if (!Xm) return;
        const Om = Xm[Tm] ?? -1,
          nm = Xm[hm],
          gm = mm.encDescriptor.names;
        for (let mm = 0; mm <= Om; mm++) {
          const Xm = gm[mm];
          if (void 0 === Xm) continue;
          if (nm && nm.includes(mm)) continue;
          const Om = am[Xm];
          void 0 !== Om && null !== Om && Qm(xm, mm)
        }
      }
    }

    function nQ(mm, xm, Qm, am) {
      ! function(mm, xm, Qm) {
        if (!xm) return;
        const am = xm[Vm],
          Xm = !am._isSchema;
        let Om;
        Xm ? (xm = am.parent, Qm = am.parentIndex, Om = xm?.[Vm].metadata) : Om = am.metadata;
        const nm = (Om?.[fm]?.includes(Qm) ? oQ : 0) | (Om?.[Um]?.includes(Qm) ? SQ : 0),
          gm = am.flags & dQ | nm,
          Ym = mm.flags;
        mm.flags = Ym | gm;
        gm & ~Ym & SQ && (mm.reset(), mm.unreliableRecorder?.reset());
        const cm = mm.root?.types;
        if (!cm?.hasFilters) return;
        const Km = Om?.[dm]?.includes(Qm) ?? !1,
          ym = Om?.[Nm]?.includes(Qm) ?? !1,
          em = am.isFiltered || Km || ym;
        if (mm.isFiltered = em, ym && !Xm) {
          mm.isStreamCollection = !0;
          const xm = Tx(mm.ref);
          if (void 0 === xm.priority) {
            const mm = zx.getStreamPriority(Om, Qm);
            void 0 !== mm && (xm.priority = mm)
          }
          mm.root?.registerStream(mm.ref)
        }
        if (em) {
          const xm = YQ(mm);
          mm.isVisibilitySharedWithParent = am.isFiltered && xm && !ym && (!Km || Xm && Om[Qm].tag !== ba)
        }
      }(mm, xm, Qm), mm.isFullStateOnly || (mm.has() && mm.root?.enqueueChangeTree(mm), mm.unreliableRecorder?.has() && mm.root?.enqueueUnreliable(mm), mm.has() || mm.unreliableRecorder?.has() || mm.root?.enqueueChangeTree(mm))
    }

    function gQ(mm) {
      const xm = mm.pendingFilterRefresh;
      for (let Qm = 0; Qm < xm.length; Qm++) {
        const mm = xm[Qm];
        0 !== (mm.flags & rQ) && vQ(mm)
      }
      xm.length = 0
    }

    function YQ(mm) {
      return mm._isSchema || "string" !== typeof mm.refTarget[Dm]
    }

    function vQ(mm) {
      mm.flags &= ~rQ;
      const xm = mm.root;
      if (void 0 === xm || void 0 === mm.parentRef) return;
      const Qm = YQ(mm);
      let am = FQ(mm, mm.parentRef, mm._parentIndex, Qm);
      for (let Om = mm.extraParents; void 0 !== Om && am !== eQ; Om = Om.next) am |= FQ(mm, Om.ref, Om.index, Qm);
      if (0 === am) return;
      mm.isVisibilitySharedWithParent = 0 !== (am & yQ);
      const Xm = 0 === (am & KQ);
      Xm !== mm.isFiltered && (mm.isFiltered = Xm, Xm || mm.isFullStateOnly || (mm.forEachLiveWithCtx(mm, aQ), mm.has() && xm.enqueueChangeTree(mm), mm.unreliableRecorder?.has() && xm.enqueueUnreliable(mm)), mm.forEachChildWithCtx(mm, bQ))
    }
    const cQ = 1,
      KQ = 2,
      yQ = 4,
      eQ = cQ | KQ | yQ;

    function FQ(mm, xm, Qm, am) {
      const Xm = xm[Vm];
      if (Xm.root !== mm.root || ! function(mm, xm, Qm) {
          const am = xm.refTarget;
          if (xm.isArray) {
            const xm = am.items,
              Xm = xm[Qm];
            if (void 0 !== Xm && Xm[Vm] === mm) return !0;
            for (let Qm = 0, am = xm.length; Qm < am; Qm++) {
              const am = xm[Qm];
              if (void 0 !== am && am[Vm] === mm) return !0
            }
            return !1
          }
          const Xm = xm.getValue(Qm);
          return void 0 !== Xm && Xm[Vm] === mm
        }(mm, Xm, Qm)) return 0;
      Xm.flags & rQ && vQ(Xm);
      let Om = cQ;
      if (Xm._isSchema) {
        void 0 !== Xm.encDescriptor.tags[Qm] || Xm.isFieldStream(Qm) || (Xm.isFiltered ? am && (Om |= yQ) : Om |= KQ)
      } else if (Xm.isFiltered) {
        if (am && !Xm.isStreamCollection) {
          const mm = Xm.parent?.[Vm];
          (mm?._isSchema ? mm.encDescriptor.tags[Xm.parentIndex] : void 0) !== ba && (Om |= yQ)
        }
      } else Om |= KQ;
      return Om
    }
    const bQ = (mm, xm, Qm) => {
      vQ(xm)
    };

    function VQ(mm, xm, Qm, am) {
      if (mm.addParent(xm, am), !Qm) return;
      const Xm = Qm.add(mm);
      Qm !== mm.root && (mm.root = Qm, nQ(mm, xm, am));
      const Om = xm?.[Vm];
      if (void 0 !== Om && void 0 !== Om.subscribedViews && void 0 !== xm[Dm] && function(mm, xm, Qm, am) {
          const Xm = mm.subscribedViews;
          if (void 0 === Xm) return;
          const Om = mm.isStreamCollection,
            nm = Om ? mm.ref : void 0,
            gm = Om ? void 0 : Qm[Vm];
          for (let Ym = 0, cm = Xm.length; Ym < cm; Ym++) {
            let mm = Xm[Ym];
            for (; 0 !== mm;) {
              const Qm = mm & -mm;
              mm ^= Qm;
              const cm = 32 * Ym + (31 - Math.clz32(Qm)),
                Km = am.activeViews.get(cm),
                ym = Km?.deref();
              void 0 !== ym ? Om ? fx(nm, cm, xm) : void 0 !== gm && ym.markVisible(gm) : Xm[Ym] &= ~Qm
            }
          }
        }(Om, am, mm.ref, Qm), Xm) {
        let xm = tQ[JQ];
        void 0 === xm && (xm = {
          parentRef: void 0,
          root: void 0
        }, tQ[JQ] = xm), xm.parentRef = mm.ref, xm.root = Qm, JQ++, uQ(mm, xm, AQ), JQ--
      }
    }

    function DQ(mm, xm, Qm) {
      mm(xm, Qm)
    }

    function uQ(mm, xm, Qm) {
      const am = mm.refTarget;
      if (am[Dm]) {
        if ("string" !== typeof am[Dm]) {
          const mm = am.items;
          if (void 0 !== mm)
            for (let am = 0, Xm = mm.length; am < Xm; am++) {
              const Xm = mm[am];
              Xm && Qm(xm, Xm[Vm], am)
            } else {
              const mm = am.$items,
                Xm = am._collectionIndexes;
              for (const am of mm.keys()) {
                const Om = mm.get(am);
                Om && Qm(xm, Om[Vm], Xm?.[am] ?? am)
              }
            }
        }
      } else {
        const Xm = mm.metadata,
          Om = Xm?.[rm];
        if (!Om) return;
        const nm = mm.encDescriptor.names;
        for (let mm = 0, gm = Om.length; mm < gm; mm++) {
          const Xm = Om[mm],
            gm = am[nm[Xm]];
          gm && Qm(xm, gm[Vm], Xm)
        }
      }
    }

    function PQ(mm, xm, Qm) {
      xm.root !== mm ? xm.setRoot(mm) : mm.add(xm)
    }
    const tQ = [];
    let JQ = 0;

    function AQ(mm, xm, Qm) {
      if (xm.root === mm.root) return mm.root.add(xm), void mm.root.moveNextToParent(xm);
      xm.setParent(mm.parentRef, mm.root, Qm)
    }

    function ZQ(mm, xm, Qm) {
      const am = (3 & Qm) << 3;
      return Qm < 4 ? mm >>> am & 255 : xm >>> am & 255
    }
    const kQ = (mm, xm, Qm) => mm(xm, Qm);
    const oQ = 16,
      SQ = 32,
      TQ = 128,
      rQ = 256,
      dQ = oQ | SQ;
    class sQ {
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
        return 0 !== (this.flags & oQ)
      }
      set isPatchOnly(mm) {
        this.flags = mm ? this.flags | oQ : this.flags & ~oQ
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & SQ)
      }
      set isFullStateOnly(mm) {
        this.flags = mm ? this.flags | SQ : this.flags & ~SQ
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(mm) {
        this.flags = mm ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & TQ)
      }
      set needsRestage(mm) {
        this.flags = mm ? this.flags | TQ : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new Cx(this.metadata?.[Tm] ?? 0) : new Rx), this.unreliableRecorder
      }
      isFieldUnreliable(mm) {
        const xm = this.encDescriptor;
        return !!xm.hasAnyUnreliable && (mm < 32 ? 0 !== (xm.unreliableBitmask & 1 << mm) : zx.hasUnreliableAtIndex(this.metadata, mm))
      }
      isFieldFullStateOnly(mm) {
        if (this.isFullStateOnly) return !0;
        const xm = this.encDescriptor;
        return !!xm.hasAnyFullStateOnly && (mm < 32 ? 0 !== (xm.fullStateOnlyBitmask & 1 << mm) : zx.hasFullStateOnlyAtIndex(this.metadata, mm))
      }
      isFieldStream(mm) {
        const xm = this.encDescriptor;
        return !!xm.hasAnyStream && (mm < 32 ? 0 !== (xm.streamBitmask & 1 << mm) : zx.hasStreamAtIndex(this.metadata, mm))
      }
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm;
        this.ref = mm, this.refTarget = xm;
        const Qm = xQ(mm);
        this.encDescriptor = Qm, this.metadata = Qm.metadata;
        const am = Qm.isSchema;
        if (this._isSchema = am, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, am) {
          const mm = this.metadata?.[Tm] ?? 0;
          mm > 7 && (this.ops = new Uint8Array(mm + 1))
        } else this.collDirty = new Map
      }
      _opAt(mm) {
        const xm = this.ops;
        if (void 0 !== xm) return xm[mm];
        const Qm = (3 & mm) << 3;
        return mm < 4 ? this.opsLow >>> Qm & 255 : this.opsHigh >>> Qm & 255
      }
      _opPut(mm, xm) {
        const Qm = this.ops;
        if (void 0 !== Qm) return void(Qm[mm] = xm);
        const am = (3 & mm) << 3,
          Xm = ~(255 << am);
        mm < 4 ? this.opsLow = this.opsLow & Xm | xm << am : this.opsHigh = this.opsHigh & Xm | xm << am
      }
      _markDirty(mm) {
        mm < 32 ? this.dirtyLow |= 1 << mm : this.dirtyHigh |= 1 << mm - 32
      }
      record(mm, xm) {
        if (this._isSchema) {
          const Qm = this._opAt(mm);
          0 === Qm ? this._opPut(mm, xm) : (Qm === Xm.DELETE || Qm === Xm.ADD && xm === Xm.DELETE_AND_ADD) && this._opPut(mm, Xm.DELETE_AND_ADD), this._markDirty(mm)
        } else {
          const Qm = this.collDirty,
            am = Qm.get(mm);
          let Om;
          Om = void 0 === am ? xm : am === Xm.DELETE || am === Xm.ADD && xm === Xm.DELETE_AND_ADD ? Xm.DELETE_AND_ADD : am, Qm.set(mm, Om)
        }
      }
      recordDelete(mm, xm) {
        this._isSchema ? (this._opPut(mm, xm), this._markDirty(mm)) : this.collDirty.set(mm, xm)
      }
      recordRaw(mm, xm) {
        this._isSchema ? (this._opPut(mm, xm), this._markDirty(mm)) : this.collDirty.set(mm, xm)
      }
      recordPure(mm) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, mm])
      }
      operationAt(mm) {
        if (this._isSchema) {
          const xm = this._opAt(mm);
          return 0 === xm ? void 0 : xm
        }
        return this.collDirty.get(mm)
      }
      setOperationAt(mm, xm) {
        if (this._isSchema) this._opPut(mm, xm);
        else {
          const Qm = this.collDirty;
          Qm.has(mm) && Qm.set(mm, xm)
        }
      }
      forEach(mm) {
        this.forEachWithCtx(mm, kQ)
      }
      forEachWithCtx(mm, xm) {
        if (this._isSchema) {
          let Qm = this.dirtyLow,
            am = this.dirtyHigh;
          const Xm = this.ops;
          if (void 0 !== Xm) {
            for (; 0 !== Qm;) {
              const am = Qm & -Qm,
                Om = 31 - Math.clz32(am);
              Qm ^= am, xm(mm, Om, Xm[Om])
            }
            for (; 0 !== am;) {
              const Qm = am & -am,
                Om = 31 - Math.clz32(Qm) + 32;
              am ^= Qm, xm(mm, Om, Xm[Om])
            }
          } else {
            const am = this.opsLow,
              Xm = this.opsHigh;
            for (; 0 !== Qm;) {
              const Om = Qm & -Qm,
                nm = 31 - Math.clz32(Om);
              Qm ^= Om, xm(mm, nm, ZQ(am, Xm, nm))
            }
          }
          return
        }
        const Qm = this.collDirty,
          am = this.collPureOps;
        if (void 0 !== am && am.length > 0) {
          let Xm = 0,
            Om = 0;
          for (const [nm, gm] of Qm) {
            for (; Xm < am.length && am[Xm][0] <= Om;) {
              const Qm = am[Xm++][1];
              xm(mm, -Qm, Qm)
            }
            xm(mm, nm, gm), Om++
          }
          for (; Xm < am.length;) {
            const Qm = am[Xm++][1];
            xm(mm, -Qm, Qm)
          }
        } else
          for (const [Xm, Om] of Qm) xm(mm, Xm, Om)
      }
      size() {
        return this._isSchema ? Hx(this.dirtyLow) + Hx(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(mm, xm) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const Qm = this.collDirty,
          am = new Map,
          Om = !this.paused && !this.isFullStateOnly;
        if (mm > 0)
          for (const [Xm, nm] of Qm) Xm < mm && am.set(Xm, nm);
        if (Om)
          for (let nm = 0; nm < xm; nm++) am.set(mm + nm, Xm.ADD);
        for (const [Xm, nm] of Qm) Xm >= mm && am.set(Xm + xm, nm);
        this.collDirty = am, Om && this.root?.enqueueChangeTree(this)
      }
      removeAt(mm, xm) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const Qm = this.collDirty,
          am = mm + xm;
        let Xm = !1;
        for (const nm of Qm.keys())
          if (nm >= am) {
            Xm = !0;
            break
          } if (!Xm) {
          for (let xm = mm; xm < am; xm++) Qm.delete(xm);
          return
        }
        const Om = new Map;
        for (const [nm, gm] of Qm) nm < mm ? Om.set(nm, gm) : nm >= am && Om.set(nm - xm, gm);
        this.collDirty = Om
      }
      unshift(mm) {
        this.insertAt(0, mm)
      }
      setRoot(mm) {
        ! function(mm, xm) {
          mm.root = xm;
          const Qm = xm.add(mm);
          nQ(mm, mm.parent, mm.parentIndex), Qm && uQ(mm, xm, PQ)
        }(this, mm)
      }
      setParent(mm, xm, Qm) {
        VQ(this, mm, xm, Qm)
      }
      forEachChild(mm) {
        uQ(this, mm, DQ)
      }
      forEachChildWithCtx(mm, xm) {
        uQ(this, mm, xm)
      }
      forEachLive(mm) {
        OQ(this, mm, XQ)
      }
      forEachLiveWithCtx(mm, xm) {
        OQ(this, mm, xm)
      }
      operation(mm) {
        this.paused || this.isFullStateOnly || (this.recordPure(mm), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(mm, xm, Qm) {
        if (!this.paused && !this.isFieldFullStateOnly(mm)) {
          if (this.isFieldUnreliable(mm) && !this.isNew) {
            const am = this.ensureUnreliableRecorder();
            return Qm ? am.recordRaw(mm, xm) : am.record(mm, xm), void this.root?.enqueueUnreliable(this)
          }
          Qm ? this.recordRaw(mm, xm) : this.record(mm, xm), this.root?.enqueueChangeTree(this)
        }
      }
      change(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xm.ADD;
        this._routeAndRecord(mm, xm, !1)
      }
      indexedOperation(mm, xm) {
        this._routeAndRecord(mm, xm, !0)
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
        const xm = this.paused;
        this.paused = !0;
        try {
          return mm()
        } finally {
          this.paused = xm
        }
      }
      markDirty(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xm.ADD;
        const Qm = this.paused;
        this.paused = !1;
        try {
          this.change(mm, xm)
        } finally {
          this.paused = Qm
        }
      }
      getValue(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[em](mm, xm)
      }
      delete(mm, xm) {
        if (void 0 === mm) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${mm}'`)
          } catch (nX) {
            console.warn(nX)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(mm)) return this.getValue(mm);
        const Qm = this.isFieldUnreliable(mm) && !this.isNew;
        Qm ? this.ensureUnreliableRecorder().recordDelete(mm, xm ?? Xm.DELETE) : this.recordDelete(mm, xm ?? Xm.DELETE);
        const am = this.getValue(mm);
        return am && am[Vm] && this.root?.remove(am[Vm]), Qm ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), am
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[Pm]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[Pm]?.()
      }
      discard() {
        this._isSchema || this.refTarget[Pm]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const mm = mm => {
          if (mm < 0) return;
          const xm = this.getValue(mm);
          xm && xm[Vm] && xm[Vm].discardAll()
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
      addParent(mm, xm) {
        ! function(mm, xm, Qm) {
          if (mm.parentRef) {
            if (mm.parentRef[Vm] === xm[Vm]) return void(mm._parentIndex = Qm);
            if (QQ(mm, ((mm, Qm) => mm[Vm] === xm[Vm]))) return void(mm._parentIndex = Qm)
          }
          void 0 === mm.parentRef ? (mm.parentRef = xm, mm._parentIndex = Qm) : (mm.extraParents = {
            ref: mm.parentRef,
            index: mm._parentIndex,
            next: mm.extraParents
          }, mm.parentRef = xm, mm._parentIndex = Qm)
        }(this, mm, xm)
      }
      setParentIndex(mm, xm) {
        ! function(mm, xm, Qm) {
          if (void 0 !== mm.extraParents)
            if (mm.parentRef[Vm] !== xm[Vm]) {
              for (let am = mm.extraParents; void 0 !== am; am = am.next)
                if (am.ref[Vm] === xm[Vm]) return void(am.index = Qm)
            } else mm._parentIndex = Qm;
          else mm._parentIndex = Qm
        }(this, mm, xm)
      }
      removeParent() {
        return function(mm, xm) {
          if (mm.parentRef && mm.parentRef[Vm] === xm[Vm]) return mm.extraParents ? (mm.parentRef = mm.extraParents.ref, mm._parentIndex = mm.extraParents.index, mm.extraParents = mm.extraParents.next) : (mm.parentRef = void 0, mm._parentIndex = void 0), !0;
          let Qm = mm.extraParents,
            am = null;
          for (; Qm;) {
            if (Qm.ref[Vm] === xm[Vm]) return am ? am.next = Qm.next : mm.extraParents = Qm.next, !0;
            am = Qm, Qm = Qm.next
          }
          return void 0 === mm.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(mm) {
        return function(mm, xm) {
          if (void 0 !== mm.parentRef && xm(mm.parentRef, mm._parentIndex)) return {
            ref: mm.parentRef,
            index: mm._parentIndex
          };
          for (let Qm = mm.extraParents; void 0 !== Qm; Qm = Qm.next)
            if (xm(Qm.ref, Qm.index)) return {
              ref: Qm.ref,
              index: Qm.index
            }
        }(this, mm)
      }
      hasParent(mm) {
        return QQ(this, mm)
      }
      indexInParent(mm) {
        return function(mm, xm) {
          if (mm.parentRef && mm.parentRef[Vm] === xm[Vm]) return mm._parentIndex;
          for (let Qm = mm.extraParents; void 0 !== Qm; Qm = Qm.next)
            if (Qm.ref[Vm] === xm[Vm]) return Qm.index
        }(this, mm)
      }
      getAllParents() {
        return function(mm) {
          const xm = [];
          mm.parentRef && xm.push({
            ref: mm.parentRef,
            index: mm._parentIndex
          });
          let Qm = mm.extraParents;
          for (; Qm;) xm.push({
            ref: Qm.ref,
            index: Qm.index
          }), Qm = Qm.next;
          return xm
        }(this)
      }
    }
    class GQ {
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
        const xm = this.ref;
        if (xm[Dm]) {
          if ("string" !== typeof xm[Dm])
            for (const [Qm, am] of xm.entries()) am && mm(am[Vm], xm._collectionIndexes?.[Qm] ?? Qm);
          return
        }
        const Qm = xm.constructor,
          am = Qm?.[Symbol.metadata];
        if (!am) return;
        const Xm = am[rm] ?? [];
        for (let Om = 0; Om < Xm.length; Om++) {
          const Qm = Xm[Om],
            nm = xm[am[Qm].name];
          nm && mm(nm[Vm], Qm)
        }
      }
      forEachChildWithCtx(mm, xm) {
        this.forEachChild(((Qm, am) => xm(mm, Qm, am)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function fQ(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm;
      var Qm;
      Object.defineProperty(mm, Vm, {
        value: (Qm = xm, new GQ(Qm)),
        enumerable: !1,
        writable: !0
      })
    }

    function hQ(mm, xm, Qm, am, Om, nm, Ym) {
      void 0 !== Ym ? Ym(xm, am, nm) : "string" === typeof Qm ? Qx[Qm]?.(xm, am, nm) : null != Qm[Symbol.metadata] ? (Qx.number(xm, am[gm], nm), (Om & Xm.ADD) === Xm.ADD && mm.tryEncodeTypeId(xm, Qm, am.constructor, nm)) : Qx.number(xm, am[gm], nm)
    }
    const UQ = function(mm, xm, Qm, am, Om, nm, gm, Ym) {
        if (xm[nm.offset++] = 255 & (am | Om), Om === Xm.DELETE) return;
        const cm = Qm.encDescriptor,
          Km = Qm.ref,
          ym = Km[Am][am] ?? Km[cm.names[am]];
        hQ(mm, xm, cm.types[am], ym, Om, nm, cm.encoders[am])
      },
      NQ = function(mm, xm, Qm, am, Om, nm) {
        if (xm[nm.offset++] = 255 & Om, Qx.number(xm, am, nm), Om === Xm.DELETE) return;
        const gm = Qm.ref;
        if ((Om & Xm.ADD) === Xm.ADD) {
          const mm = gm.$indexes.get(am);
          Qx.string(xm, mm, nm)
        }
        hQ(mm, xm, gm[Dm], gm[em](am), Om, nm)
      },
      wQ = function(mm, xm, Qm, am, Om, nm) {
        if (xm[nm.offset++] = 255 & Om, Qx.number(xm, am, nm), Om === Xm.DELETE) return;
        const gm = Qm.ref;
        hQ(mm, xm, gm[Dm], gm[em](am), Om, nm)
      },
      IQ = function(mm, xm, Qm, am, Om, nm) {
        const gm = Qm.ref;
        (Om & Xm.ADD) === Xm.ADD && "function" === typeof gm.set ? NQ(mm, xm, Qm, am, Om, nm) : wQ(mm, xm, Qm, am, Om, nm)
      },
      EQ = function(mm, xm, Qm, am, Om, nm, Ym, cm) {
        const Km = Qm.refTarget,
          ym = Km[Dm],
          Fm = "string" !== typeof ym;
        let bm;
        if (cm && Qm.isFiltered && Fm) {
          const mm = Km.tmpItems[am];
          if (!mm) return;
          if (bm = mm[gm], Om === Xm.DELETE) Om = Xm.DELETE_BY_REFID;
          else if ((Om & Xm.ADD) === Xm.ADD) Om = Xm.ADD_BY_REFID;
          else if ((Om & Xm.MOVE) === Xm.MOVE) return
        } else if (Om === Xm.DELETE && Fm) {
          const mm = Km.tmpItems[am];
          if (!mm) return;
          bm = mm[gm], Om = Xm.DELETE_BY_REFID
        } else bm = am;
        if (xm[nm.offset++] = 255 & Om, Qx.number(xm, bm, nm), Om === Xm.DELETE || Om === Xm.DELETE_BY_REFID) return;
        hQ(mm, xm, ym, Km[em](am, Ym), Om, nm)
      };

    function BQ(mm, xm, Qm, am, Om, nm, Ym) {
      const cm = mm.resyncVisited;
      let Km = cm.get(mm.currentRefId);
      if (void 0 === Km && cm.set(mm.currentRefId, Km = new Set), Km.add(am), void 0 !== Om && Qm === Xm.ADD && Om !== nm) {
        const Qm = Om[gm];
        void 0 !== Qm && (mm.root.removeRef(Qm), Ym?.push({
          ref: xm,
          refId: mm.currentRefId,
          op: Xm.DELETE,
          dynamicIndex: am,
          value: void 0,
          previousValue: Om
        }))
      }
    }

    function pQ(mm, xm, Qm, am) {
      const Xm = xm[gm];
      if (void 0 === Xm || Qm.has(Xm)) return;
      Qm.add(Xm);
      const Om = xm.constructor[Symbol.metadata],
        nm = Om?.[rm];
      if (void 0 === nm) return;
      const Ym = Om[fm];
      for (let gm = 0; gm < nm.length; gm++) {
        const Xm = nm[gm];
        if (void 0 !== Ym && Ym.includes(Xm)) continue;
        const cm = Om[Xm],
          Km = xm[cm.name];
        Km && (da.is(cm.type) ? pQ(mm, Km, Qm, am) : lQ(mm, Km, Qm, am))
      }
    }

    function lQ(mm, xm, Qm, am) {
      const Om = xm[um] ?? xm,
        nm = Om[gm];
      if (void 0 === nm || Qm.has(nm)) return;
      Qm.add(nm);
      const Ym = mm.resyncVisited.get(nm);
      if (void 0 === Ym) return;
      const cm = mm.root;
      Om[bm](Ym, ((mm, Qm) => {
        am?.push({
          ref: xm,
          refId: nm,
          op: Xm.DELETE,
          dynamicIndex: Qm,
          value: void 0,
          previousValue: mm
        });
        const Om = mm?.[gm];
        void 0 !== Om && cm.removeRef(Om)
      }), (xm => {
        da.isSchema(xm) && pQ(mm, xm, Qm, am)
      }))
    }
    const MQ = 1,
      iQ = 2,
      WQ = 3,
      jQ = 4,
      qQ = 5;

    function zQ(mm, xm, Qm, am, Om, nm, Ym, cm, Km) {
      const ym = mm.root;
      let em;
      if ((xm & Xm.DELETE) === Xm.DELETE) {
        const mm = Om?.[gm];
        void 0 !== mm && ym.removeRef(mm), xm !== Xm.DELETE_AND_ADD && Qm[Fm](am), em = void 0
      }
      if (xm === Xm.DELETE);
      else if ("string" === typeof nm) em = tx[nm](Ym, cm);
      else if (wx(nm)) em = function(mm, xm, Qm) {
        return Ex(mm, (0, tx[mm.wire])(xm, Qm))
      }(nm.quantized, Ym, cm);
      else if (da.is(nm)) {
        const Qm = tx.number(Ym, cm);
        if (em = ym.refs.get(Qm), (xm & Xm.ADD) === Xm.ADD) {
          const am = mm.getInstanceType(Ym, cm, nm);
          em || (em = mm.createInstanceOfType(am)), ym.addRef(Qm, em, em !== Om || xm === Xm.DELETE_AND_ADD && em === Om)
        }
      } else {
        const Qm = (bm = Object.keys(nm)[0], Jx[bm]),
          am = tx.number(Ym, cm);
        null !== mm.resyncVisited && function(mm, xm) {
          const Qm = mm.resyncVisited;
          Qm.has(xm) || Qm.set(xm, new Set)
        }(mm, am);
        const Fm = ym.refs.has(am) ? Om || ym.refs.get(am) : Qm.constructor.initializeForDecoder();
        if (em = Fm.clone(!0), em[Dm] = Object.values(nm)[0], Om) {
          let mm = Om[gm];
          if (void 0 !== mm && am !== mm) {
            (xm & Xm.DELETE) !== Xm.DELETE && ym.removeRef(mm);
            const Qm = Om.entries();
            let am;
            for (;
              (am = Qm.next()) && !am.done;) {
              const [xm, Qm] = am.value;
              "object" === typeof Qm && (mm = Qm[gm]), Km?.push({
                ref: Om,
                refId: mm,
                op: Xm.DELETE,
                field: xm,
                value: void 0,
                previousValue: Qm
              })
            }
          }
        }
        ym.addRef(am, em, Fm !== Om || xm === Xm.DELETE_AND_ADD && Fm === Om)
      }
      var bm;
      return em
    }
    const LQ = function(mm, xm, Qm, am, Xm) {
        const Om = xm[Qm.offset++],
          nm = am.constructor[Symbol.metadata],
          gm = Om >> 6 << 6,
          Ym = Om % (gm || 255),
          cm = nm[Ym];
        if (void 0 === cm) return console.warn("@colyseus/schema: field not defined at", {
          index: Ym,
          ref: am.constructor.name,
          metadata: nm
        }), -1;
        const Km = !0 === cm.deprecated,
          ym = Km ? void 0 : am[em](Ym),
          Fm = zQ(mm, gm, am, Ym, ym, cm.type, xm, Qm, Xm);
        Km || (null !== Fm && void 0 !== Fm && (am[cm.name] = Fm), ym !== Fm && Xm?.push({
          ref: am,
          refId: mm.currentRefId,
          op: gm,
          field: cm.name,
          value: Fm,
          previousValue: ym
        }))
      },
      CQ = function(mm, xm, Qm, am, Om) {
        const nm = am[um] ?? am,
          gm = xm[Qm.offset++];
        if (gm === Xm.CLEAR) return mm.removeChildRefs(nm, Om), void nm.clear();
        const Ym = tx.number(xm, Qm),
          cm = nm[Dm],
          Km = nm.constructor.COLLECTION_KIND;
        let ym;
        (gm & Xm.ADD) === Xm.ADD ? Km === MQ ? (ym = tx.string(xm, Qm), nm.setIndex(Ym, ym)) : ym = Ym : ym = nm.getIndex(Ym);
        const Fm = nm[em](Ym),
          bm = zQ(mm, gm, am, Ym, Fm, cm, xm, Qm, Om);
        if (null !== mm.resyncVisited && BQ(mm, am, gm, ym, Fm, bm, Om), null !== bm && void 0 !== bm) switch (Km) {
          case MQ:
            nm.$items.set(ym, bm);
            break;
          case iQ:
            nm.$setAt(Ym, bm, null !== mm.resyncVisited && gm === Xm.ADD ? Xm.REPLACE : gm);
            break;
          case WQ:
          case jQ:
          case qQ:
            nm.$items.has(Ym) || (nm.$items.set(Ym, bm), "number" === typeof nm.$refId && Ym >= nm.$refId && (nm.$refId = Ym + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${nm.constructor?.name} \u2014 item at index ${Ym} was not stored.`)
        }
        Fm !== bm && Om?.push({
          ref: am,
          refId: mm.currentRefId,
          op: gm,
          dynamicIndex: ym,
          value: bm,
          previousValue: Fm
        })
      },
      RQ = function(mm, xm, Qm, am, Om) {
        const nm = am[um] ?? am;
        let gm, Ym = xm[Qm.offset++];
        if (Ym === Xm.CLEAR) return mm.removeChildRefs(nm, Om), void nm.clear();
        if (Ym === Xm.REVERSE) return void nm.items.reverse();
        if (Ym === Xm.DELETE_BY_REFID) {
          const Ym = tx.number(xm, Qm),
            cm = mm.root.refs.get(Ym);
          if (void 0 === cm) return;
          if (mm.root.removeRef(Ym), gm = nm.findIndex((mm => mm === cm)), -1 === gm) return;
          return nm[Fm](gm), void Om?.push({
            ref: am,
            refId: mm.currentRefId,
            op: Xm.DELETE,
            dynamicIndex: gm,
            value: void 0,
            previousValue: cm
          })
        }
        if (Ym === Xm.ADD_BY_REFID) {
          const am = tx.number(xm, Qm),
            Xm = mm.root.refs.get(am);
          Xm && (gm = nm.findIndex((mm => mm === Xm))), -1 !== gm && void 0 !== gm || (gm = nm.length)
        } else gm = tx.number(xm, Qm);
        const cm = nm[Dm];
        let Km = gm;
        const ym = nm.items[gm],
          em = zQ(mm, Ym, am, gm, ym, cm, xm, Qm, Om);
        null !== mm.resyncVisited && BQ(mm, am, Ym, gm, ym, em, Om), null !== em && void 0 !== em && em !== ym && nm.$setAt(gm, em, null !== mm.resyncVisited && Ym === Xm.ADD ? Xm.REPLACE : Ym), ym !== em && Om?.push({
          ref: am,
          refId: mm.currentRefId,
          op: Ym,
          dynamicIndex: Km,
          value: em,
          previousValue: ym
        })
      };
    class HQ extends Error {}

    function ma(mm, xm, Qm, am) {
      if (!(mm instanceof xm)) throw new HQ(`a '${xm.name}' was expected, but '${mm&&mm.constructor.name}' was provided in ${Qm.constructor.name}#${am}`)
    }
    const xa = (mm, xm) => {
        const Qm = mm.toString(),
          am = xm.toString();
        return Qm < am ? -1 : Qm > am ? 1 : 0
      },
      Qa = {
        get: (mm, xm) => "symbol" === typeof xm || isNaN(xm) ? Reflect.get(mm, xm) : mm.items[xm],
        set: (mm, xm, Qm) => {
          if ("symbol" !== typeof xm && !isNaN(xm)) {
            if (void 0 === Qm || null === Qm) mm.$deleteAt(xm);
            else {
              let am;
              if (Qm[Vm]) {
                ma(Qm, mm[Dm], mm, xm);
                const Om = mm.items[xm];
                mm.isMovingItems ? (am = mm.$wireIndex(Number(xm)), void 0 !== Om ? Qm[Vm].isNew ? mm[Vm].indexedOperation(am, Xm.MOVE_AND_ADD) : (mm[Vm].getChange(am) & Xm.DELETE) === Xm.DELETE ? mm[Vm].indexedOperation(am, Xm.DELETE_AND_MOVE) : mm[Vm].indexedOperation(am, Xm.MOVE) : Qm[Vm].isNew && mm[Vm].indexedOperation(am, Xm.ADD), Qm[Vm].setParent(mm, mm[Vm].root, am)) : am = mm.$changeAt(Number(xm), Qm), void 0 !== Om && Om[Vm].root?.remove(Om[Vm])
              } else am = mm.$changeAt(Number(xm), Qm);
              mm.items[xm] = Qm, void 0 !== am && (mm.tmpItems[am] = Qm)
            }
            return !0
          }
          return Reflect.set(mm, xm, Qm)
        },
        deleteProperty: (mm, xm) => ("number" === typeof xm ? mm.$deleteAt(xm) : delete mm[xm], !0),
        has: (mm, xm) => "symbol" === typeof xm || isNaN(Number(xm)) ? Reflect.has(mm, xm) : Reflect.has(mm.items, xm)
      };
    class aa {
      [Vm];
      [gm];
      [um];
      [Dm];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[cm] = EQ;
      static[Km] = RQ;
      static COLLECTION_KIND = iQ;
      static[ym](mm, xm, Qm) {
        if (!Qm) return !0;
        const am = mm[um] ?? mm;
        return "string" === typeof am[Dm] || Qm.isChangeTreeVisible(am.tmpItems[xm]?.[Vm])
      }
      static is(mm) {
        return Array.isArray(mm) || void 0 !== mm.array
      }
      static from(mm) {
        return new aa(...Array.from(mm))
      }
      constructor() {
        this[Dm] = void 0, this[um] = this;
        const mm = new Proxy(this, Qa);
        return Object.defineProperty(this, Vm, {
          value: new sQ(mm, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), mm
      }
      static initializeForDecoder() {
        const mm = Object.create(aa.prototype);
        mm.items = [], mm.isMovingItems = !1, mm._needsCompaction = !1, mm[Dm] = void 0, mm[um] = mm;
        const xm = new Proxy(mm, Qa);
        return fQ(mm, xm), xm
      }
      set length(mm) {
        0 === mm ? this.clear() : mm < this.items.length ? this.splice(mm, this.length - mm) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[Vm].pause()
      }
      resumeTracking() {
        this[Vm].resume()
      }
      untracked(mm) {
        return this[Vm].untracked(mm)
      }
      get isTrackingPaused() {
        return this[Vm].paused
      }
      push() {
        const mm = this[um],
          xm = mm.items,
          Qm = mm.tmpItems,
          am = mm[Vm],
          Om = mm[Dm];
        let nm = Qm.length;
        for (let gm = 0, Ym = arguments.length; gm < Ym; gm++, nm++) {
          const Ym = gm < 0 || arguments.length <= gm ? void 0 : arguments[gm];
          if (void 0 === Ym || null === Ym) return;
          "object" === typeof Ym && Om && ma(Ym, Om, mm, gm), am.indexedOperation(nm, Xm.ADD), xm.push(Ym), Qm.push(Ym), Ym[Vm]?.setParent(this, am.root, nm)
        }
        return nm
      }
      pop() {
        const mm = this[um],
          xm = mm.tmpItems,
          Qm = mm.deletedIndexes;
        let am = -1;
        for (let Om = xm.length - 1; Om >= 0; Om--)
          if (!0 !== Qm[Om]) {
            am = Om;
            break
          } if (am < 0) return;
        const Xm = mm.$isUnsentAdd(am);
        return mm[Vm].delete(am), Xm ? mm.$cancelAdd(am) : Qm[am] = !0, mm.items.pop()
      }
      at(mm) {
        return mm < 0 && (mm += this.length), this.items[mm]
      }
      $wireIndex(mm) {
        const xm = this.deletedIndexes;
        if (0 === xm.length) return mm;
        const Qm = this.tmpItems;
        let am = 0;
        for (let Xm = 0; Xm < Qm.length; Xm++)
          if (!0 !== xm[Xm]) {
            if (am === mm) return Xm;
            am++
          } return Qm.length + (mm - am)
      }
      $isUnsentAdd(mm) {
        const xm = this[Vm];
        return 0 === (576 & xm.flags) && !xm.paused && "string" !== typeof this[Dm] && xm.operationAt(mm) === Xm.ADD
      }
      $cancelAdd(mm) {
        let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Qm = this[Vm],
          am = this.tmpItems[mm];
        this.tmpItems.splice(mm, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(mm, 1), Qm.removeAt(mm, 1);
        const Xm = am?.[Vm];
        void 0 !== Xm && void 0 === Xm.root && Xm.removeParent(this), xm && this.$reindexChildren(mm)
      }
      $reindexChildren(mm, xm) {
        if (!this[Vm].hasFilteredFields) return;
        if ("string" === typeof this[Dm]) return;
        const Qm = this.tmpItems,
          am = Qm.length;
        if (void 0 !== xm)
          for (; mm < am && Qm[mm] === xm[mm];) mm++;
        for (let Xm = mm; Xm < am; Xm++) Qm[Xm]?.[Vm]?.setParentIndex(this, Xm)
      }
      $changeAt(mm, xm) {
        if (void 0 === xm || null === xm) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[mm] === xm) return;
        const Qm = void 0 !== this.items[mm] ? "object" === typeof xm ? Xm.DELETE_AND_ADD : Xm.REPLACE : Xm.ADD,
          am = this.$wireIndex(mm),
          Om = this[Vm];
        return Om.change(am, Qm), xm[Vm]?.setParent(this, Om.root, am), am
      }
      $deleteAt(mm, xm) {
        this[Vm].delete(this.$wireIndex(mm), xm)
      }
      $setAt(mm, xm, Qm) {
        Qm === Xm.ADD && void 0 !== this.items[mm] ? this.items.splice(mm, 0, xm) : Qm === Xm.DELETE_AND_MOVE ? (this.items.splice(mm, 1), this.items[mm] = xm) : (mm > this.items.length && (this._needsCompaction = !0), this.items[mm] = xm)
      }
      clear() {
        const mm = this[um];
        if (0 === mm.items.length) return;
        const xm = mm[Vm];
        xm.forEachChild(((mm, Qm) => {
          xm.root?.remove(mm)
        })), xm.discard(), xm.operation(Xm.CLEAR), mm.items.length = 0, mm.tmpItems.length = 0
      } [tm]() {
        const mm = this[um] ?? this,
          xm = mm[Vm];
        if (xm.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const Qm = mm.items;
        for (let am = 0; am < Qm.length; am++) Qm[am]?.[tm]?.();
        mm.items.length = 0, mm.tmpItems.length = 0, mm.deletedIndexes.length = 0, xm.recycle(), mm[gm] = void 0
      }
      concat() {
        return new aa(...this.items.concat(...arguments))
      }
      join(mm) {
        return this.items.join(mm)
      }
      reverse() {
        const mm = this[um],
          xm = mm[Vm];
        if (xm.has() || mm.deletedIndexes.length > 0) {
          const xm = mm.items.slice().reverse();
          return this.clear(), this.push(...xm), this
        }
        return xm.operation(Xm.REVERSE), mm.items.reverse(), mm.tmpItems.reverse(), mm.$reindexChildren(0), this
      }
      shift() {
        const mm = this[um],
          xm = mm.items;
        if (0 === xm.length) return;
        const Qm = mm[Vm],
          am = mm.deletedIndexes;
        let Om = 0;
        for (; !0 === am[Om];) Om++;
        const nm = mm.$isUnsentAdd(Om);
        return Qm.delete(Om, Xm.DELETE), nm ? mm.$cancelAdd(Om) : am[Om] = !0, xm.shift()
      }
      slice(mm, xm) {
        const Qm = new aa;
        return Qm.push(...this.items.slice(mm, xm)), Qm
      }
      sort() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xa;
        const xm = this[um];
        xm.isMovingItems = !0;
        const Qm = xm[Vm];
        return xm.items.sort(mm).forEach(((mm, xm) => Qm.change(xm, Xm.REPLACE))), xm.tmpItems.sort(mm), xm.$reindexChildren(0), xm.isMovingItems = !1, this
      }
      splice(mm, xm) {
        const Qm = this[um],
          am = Qm[Vm],
          Om = Qm.items,
          nm = Qm.tmpItems,
          gm = Qm.deletedIndexes,
          Ym = Om.length,
          cm = nm.length;
        for (var Km = arguments.length, ym = new Array(Km > 2 ? Km - 2 : 0), em = 2; em < Km; em++) ym[em - 2] = arguments[em];
        const Fm = ym.length,
          bm = [];
        for (let Xm = 0; Xm < cm; Xm++) !0 !== gm[Xm] && bm.push(Xm);
        let Dm;
        if (Ym > mm) {
          void 0 === xm && (xm = Ym - mm);
          for (let Om = mm; Om < mm + xm; Om++) {
            const mm = bm[Om],
              xm = Qm.$isUnsentAdd(mm);
            am.delete(mm, Xm.DELETE), xm ? (Dm ??= []).push(mm) : gm[mm] = !0
          }
        } else xm = 0;
        if (Fm > 0) {
          const Om = bm[mm] ?? Ym,
            cm = Math.min(Fm, xm);
          for (let mm = 0; mm < cm; mm++) {
            const xm = Om + mm;
            let Qm;
            const Ym = void 0 !== Dm ? Dm.indexOf(xm) : -1; - 1 !== Ym ? (Dm.splice(Ym, 1), Qm = Xm.ADD) : Qm = gm[xm] ? Xm.DELETE_AND_ADD : Xm.ADD, am.indexedOperation(xm, Qm), nm[xm] = ym[mm], gm[xm] = !1, ym[mm][Vm]?.setParent(this, am.root, xm)
          }
          const Km = Fm - cm;
          if (Km > 0) {
            const mm = Om + cm;
            am.insertAt(mm, Km);
            for (let xm = 0; xm < Km; xm++) ym[cm + xm][Vm]?.setParent(this, am.root, mm + xm);
            gm.length > 0 && gm.splice(mm, 0, ...new Array(Km).fill(!1)), nm.splice(mm, 0, ...ym.slice(cm)), Qm.$reindexChildren(mm + Km)
          }
        }
        if (void 0 !== Dm && Dm.length > 0) {
          for (let mm = Dm.length - 1; mm >= 0; mm--) Qm.$cancelAdd(Dm[mm], !1);
          Qm.$reindexChildren(Dm[0])
        }
        return am.root?.enqueueChangeTree(am), Om.splice(mm, xm, ...ym)
      }
      unshift() {
        const mm = this[um],
          xm = mm[Vm];
        xm.unshift(arguments.length);
        for (let am = 0; am < arguments.length; am++)(am < 0 || arguments.length <= am ? void 0 : arguments[am])?.[Vm]?.setParent(this, xm.root, am);
        const Qm = mm.deletedIndexes;
        return Qm.length > 0 && Qm.unshift(...new Array(arguments.length).fill(!1)), mm.tmpItems.unshift(...arguments), mm.$reindexChildren(arguments.length), mm.items.unshift(...arguments)
      }
      indexOf(mm, xm) {
        return this.items.indexOf(mm, xm)
      }
      lastIndexOf(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(mm, xm)
      }
      every(mm, xm) {
        return this.items.every(mm, xm)
      }
      some(mm, xm) {
        return this.items.some(mm, xm)
      }
      forEach(mm, xm) {
        return this.items.forEach(mm, xm)
      }
      map(mm, xm) {
        return this.items.map(mm, xm)
      }
      filter(mm, xm) {
        return this.items.filter(mm, xm)
      }
      reduce(mm, xm) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(mm, xm) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(mm, xm) {
        return this.items.find(mm, xm)
      }
      findIndex(mm, xm) {
        return this.items.findIndex(mm, xm)
      }
      fill(mm, xm, Qm) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(mm, xm, Qm) {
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
        return aa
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
      includes(mm, xm) {
        return this.items.includes(mm, xm)
      }
      flatMap(mm, xm) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(mm) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(mm, xm) {
        const Qm = this.items.slice();
        return mm < 0 && (mm += this.length), Qm[mm] = xm, new aa(...Qm)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(mm) {
        return this.items.slice().sort(mm)
      }
      toSpliced(mm, xm) {
        for (var Qm = arguments.length, am = new Array(Qm > 2 ? Qm - 2 : 0), Xm = 2; Xm < Qm; Xm++) am[Xm - 2] = arguments[Xm];
        const Om = this.items.slice();
        return Om.splice.apply(Om, arguments), Om
      }
      shuffle() {
        return this.move((mm => {
          let xm = this.items.length;
          for (; 0 != xm;) {
            let mm = Math.floor(Math.random() * xm);
            xm--, [this[xm], this[mm]] = [this[mm], this[xm]]
          }
        }))
      }
      move(mm) {
        return this.isMovingItems = !0, mm(this), this.isMovingItems = !1, this
      } [em](mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Qm = this[um] ?? this;
        return xm || Qm.deletedIndexes[mm] ? Qm.items[mm] : Qm.tmpItems[mm] || Qm.items[mm]
      } [Fm](mm) {
        const xm = this[um] ?? this;
        xm.items[mm] = void 0, xm._needsCompaction = !0
      } [Pm]() {
        const mm = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, mm), this.deletedIndexes.length = 0)
      } [Jm]() {
        const mm = this[um] ?? this;
        mm._needsCompaction && (mm._needsCompaction = !1, mm.items = mm.items.filter((mm => void 0 !== mm)))
      } [bm](mm, xm, Qm) {
        const am = this[um] ?? this,
          Xm = am.items;
        let Om = !1;
        for (let nm = 0; nm < Xm.length; nm++) {
          const gm = Xm[nm];
          mm.has(nm) ? Qm(gm) : (Om = !0, xm(gm, nm), am[Fm](nm))
        }
        Om && am[Jm]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((mm => "function" === typeof mm.toJSON ? mm.toJSON() : mm))
      }
      clone(mm) {
        let xm;
        return mm ? (xm = new aa, xm.push(...this.items)) : xm = new aa(...this.map((mm => mm[Vm] ? mm.clone() : mm))), xm
      }
    }
    Zx("array", {
      constructor: aa
    });
    class Xa {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(mm) {
        const xm = this.indexByKey[mm];
        return void 0 === xm ? void 0 : xm
      }
      assign(mm) {
        const xm = this.nextIndex++;
        return this.indexByKey[mm] = xm, this.keyByIndex.set(xm, mm), xm
      }
      snapshot(mm, xm) {
        (this.snapshots ??= new Map).set(mm, xm)
      }
      forgetSnapshot(mm) {
        this.snapshots?.delete(mm)
      }
      snapshotAt(mm) {
        return this.snapshots?.get(mm)
      }
      setIndex(mm, xm) {
        this.keyByIndex.set(mm, xm), this.indexByKey[xm] = mm
      }
      keyOf(mm) {
        return this.keyByIndex.get(mm)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [mm] of this.snapshots) {
            const xm = this.keyByIndex.get(mm);
            void 0 !== xm && (delete this.indexByKey[xm], this.keyByIndex.delete(mm))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class Oa {
      [Vm];
      [gm];
      childType;
      [Dm];
      $items = new Map;
      journal = new Xa;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(mm) {
        (this._stream ??= Sx()).maxPerTick = mm
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(mm) {
        (this._stream ??= Sx()).priority = mm
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[cm] = NQ;
      static[Km] = CQ;
      static COLLECTION_KIND = MQ;
      static[ym](mm, xm, Qm) {
        if (!Qm || "string" === typeof mm[Dm]) return !0;
        const am = mm[em](xm) ?? mm.journal.snapshotAt(xm);
        return Qm.isChangeTreeVisible(am[Vm])
      }
      static is(mm) {
        return void 0 !== mm.map
      }
      constructor(mm) {
        if (Object.defineProperty(this, Vm, {
            value: new sQ(this),
            enumerable: !1,
            writable: !0
          }), this[Dm] = void 0, mm)
          if (mm instanceof Map || mm instanceof Oa) mm.forEach(((mm, xm) => this.set(xm, mm)));
          else
            for (const xm in mm) this.set(xm, mm[xm])
      }
      static initializeForDecoder() {
        const mm = Object.create(Oa.prototype);
        return mm.$items = new Map, mm.journal = new Xa, mm[Dm] = void 0, fQ(mm), mm
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return Oa
      }
      set(mm, xm) {
        if (void 0 === xm || null === xm) throw new Error(`MapSchema#set('${mm}', ${xm}): trying to set ${xm} value on '${mm}'.`);
        "object" === typeof xm && this[Dm] && ma(xm, this[Dm], this, mm), mm = mm.toString();
        const Qm = this[Vm],
          am = void 0 !== xm[Vm],
          Om = this.journal;
        let nm, gm = Om.indexOf(mm);
        if (void 0 !== gm) {
          nm = Xm.REPLACE;
          const Qm = this.$items.get(mm);
          if (Qm === xm) return;
          am && (nm = Xm.DELETE_AND_ADD, void 0 !== Qm && Qm[Vm].root?.remove(Qm[Vm])), void 0 !== Om.snapshotAt(gm) && Om.forgetSnapshot(gm)
        } else gm = Om.assign(mm), nm = Xm.ADD;
        return this.$items.set(mm, xm), nm === Xm.ADD && Qm.isStreamCollection ? void 0 !== Qm.root && rx(this, Qm.root, gm) : Qm.change(gm, nm), am && xm[Vm].setParent(this, Qm.root, gm), this
      }
      get(mm) {
        return this.$items.get(mm)
      }
      getOrInsert(mm, xm) {
        return this.$items.has(mm) ? this.$items.get(mm) : (this.set(mm, xm), xm)
      }
      getOrInsertComputed(mm, xm) {
        if (this.$items.has(mm)) return this.$items.get(mm);
        const Qm = xm(mm);
        return this.set(mm, Qm), Qm
      }
      delete(mm) {
        if (!this.$items.has(mm)) return !1;
        const xm = this.journal.indexOf(mm),
          Qm = this.$items.get(mm),
          am = this[Vm];
        if (am.isStreamCollection) {
          const Xm = am.root;
          let Om = !1;
          return void 0 !== Xm && (Om = dx(this, Xm, this[gm], xm)), void 0 !== Qm?.[Vm] && Xm?.remove(Qm[Vm]), this.$items.delete(mm), Om || this.journal.snapshot(xm, Qm), !0
        }
        return this.journal.snapshot(xm, Qm), am.delete(xm), this.$items.delete(mm)
      }
      clear() {
        const mm = this[Vm];
        mm.discard(), mm.forEachChild(((xm, Qm) => {
          mm.root?.remove(xm)
        })), this.journal.reset(), this.$items.clear(), mm.operation(Xm.CLEAR)
      } [tm]() {
        const mm = this[Vm];
        if (mm.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((mm => mm?.[tm]?.())), this.$items.clear(), this.journal.reset(), mm.recycle(), this[gm] = void 0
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
        this[Vm].pause()
      }
      resumeTracking() {
        this[Vm].resume()
      }
      untracked(mm) {
        return this[Vm].untracked(mm)
      }
      get isTrackingPaused() {
        return this[Vm].paused
      }
      setIndex(mm, xm) {
        this.journal.setIndex(mm, xm)
      }
      getIndex(mm) {
        return this.journal.keyOf(mm)
      } [em](mm) {
        const xm = this.journal.keyOf(mm);
        return void 0 !== xm ? this.$items.get(xm) : void 0
      } [Fm](mm) {
        const xm = this.journal.keyOf(mm);
        void 0 !== xm && (this.$items.delete(xm), this.journal.keyByIndex.delete(mm))
      } [bm](mm, xm, Qm) {
        let am = null;
        if (this.$items.forEach(((Xm, Om) => {
            mm.has(Om) ? Qm(Xm) : ((am ??= new Set).add(Om), xm(Xm, Om))
          })), null !== am) {
          am.forEach((mm => {
            this.$items.delete(mm), delete this.journal.indexByKey[mm]
          }));
          const mm = [];
          this.journal.keyByIndex.forEach(((xm, Qm) => {
            am.has(xm) && mm.push(Qm)
          }));
          for (let xm = 0; xm < mm.length; xm++) this.journal.keyByIndex.delete(mm[xm])
        }
      } [Pm]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(mm) {
        hx(this, mm)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (mm => {
          let [xm, Qm] = mm;
          return [xm, "function" === typeof Qm.toJSON ? Qm.toJSON() : Qm]
        })))
      }
      clone(mm) {
        let xm;
        return mm ? xm = Object.assign(new Oa, this) : (xm = new Oa, this.forEach(((mm, Qm) => {
          mm[Vm] ? xm.set(Qm, mm.clone()) : xm.set(Qm, mm)
        }))), xm
      }
    }
    Zx("map", {
      constructor: Oa
    });
    class na {
      [Vm];
      [gm];
      [Dm];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(mm) {
        (this._stream ??= Sx()).maxPerTick = mm
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(mm) {
        (this._stream ??= Sx()).priority = mm
      }
      static[cm] = wQ;
      static[Km] = CQ;
      static COLLECTION_KIND = jQ;
      static[ym](mm, xm, Qm) {
        return !Qm || "string" === typeof mm[Dm] || Qm.isChangeTreeVisible((mm[em](xm) ?? mm.deletedItems[xm])[Vm])
      }
      static is(mm) {
        return void 0 !== mm.collection
      }
      constructor(mm) {
        Object.defineProperty(this, Vm, {
          value: new sQ(this),
          enumerable: !1,
          writable: !0
        }), this[Dm] = void 0, mm && mm.forEach((mm => this.add(mm)))
      }
      static initializeForDecoder() {
        const mm = Object.create(na.prototype);
        return mm.$items = new Map, mm.deletedItems = {}, mm.$refId = 0, mm[Dm] = void 0, fQ(mm), mm
      }
      add(mm) {
        const xm = this.$refId++,
          Qm = this[Vm];
        return this.$items.set(xm, mm), Qm.isStreamCollection ? void 0 !== Qm.root && rx(this, Qm.root, xm) : Qm.change(xm), void 0 !== mm[Vm] && mm[Vm].setParent(this, Qm.root, xm), xm
      }
      at(mm) {
        const xm = Array.from(this.$items.keys())[mm];
        return this.$items.get(xm)
      }
      entries() {
        return this.$items.entries()
      }
      delete(mm) {
        const xm = this.$items.entries();
        let Qm, am;
        for (;
          (am = xm.next()) && !am.done;)
          if (mm === am.value[1]) {
            Qm = am.value[0];
            break
          } if (void 0 === Qm) return !1;
        const Xm = this[Vm];
        if (Xm.isStreamCollection) {
          const mm = Xm.root,
            xm = this.$items.get(Qm);
          return void 0 !== mm && dx(this, mm, this[gm], Qm), void 0 !== xm?.[Vm] && mm?.remove(xm[Vm]), this.deletedItems[Qm] = xm, this.$items.delete(Qm)
        }
        return this.deletedItems[Qm] = Xm.delete(Qm), this.$items.delete(Qm)
      }
      clear() {
        const mm = this[Vm];
        mm.discard(), mm.forEachChild(((xm, Qm) => {
          mm.root?.remove(xm)
        })), this.$items.clear(), mm.operation(Xm.CLEAR)
      } [tm]() {
        const mm = this[Vm];
        if (mm.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((mm => mm?.[tm]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, mm.recycle(), this[gm] = void 0
      }
      has(mm) {
        return Array.from(this.$items.values()).some((xm => xm === mm))
      }
      forEach(mm) {
        this.$items.forEach(((xm, Qm, am) => mm(xm, Qm, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Vm].pause()
      }
      resumeTracking() {
        this[Vm].resume()
      }
      untracked(mm) {
        return this[Vm].untracked(mm)
      }
      get isTrackingPaused() {
        return this[Vm].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(mm, xm) {}
      getIndex(mm) {
        return mm
      } [em](mm) {
        return this.$items.get(mm)
      } [Fm](mm) {
        this.$items.delete(mm)
      } [bm](mm, xm, Qm) {
        let am = null;
        if (this.$items.forEach(((Xm, Om) => {
            mm.has(Om) ? Qm(Xm) : ((am ??= []).push(Om), xm(Xm, Om))
          })), null !== am)
          for (let Xm = 0; Xm < am.length; Xm++) this[Fm](am[Xm])
      } [Pm]() {
        for (const mm in this.deletedItems) delete this.deletedItems[mm]
      }
      _dropView(mm) {
        hx(this, mm)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const mm = [];
        return this.forEach(((xm, Qm) => {
          mm.push("function" === typeof xm.toJSON ? xm.toJSON() : xm)
        })), mm
      }
      clone(mm) {
        let xm;
        return mm ? xm = Object.assign(new na, this) : (xm = new na, this.forEach((mm => {
          mm[Vm] ? xm.add(mm.clone()) : xm.add(mm)
        }))), xm
      }
    }
    Zx("collection", {
      constructor: na
    });
    class ga {
      [Vm];
      [gm];
      [Dm];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(mm) {
        (this._stream ??= Sx()).maxPerTick = mm
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(mm) {
        (this._stream ??= Sx()).priority = mm
      }
      static[cm] = wQ;
      static[Km] = CQ;
      static COLLECTION_KIND = WQ;
      static[ym](mm, xm, Qm) {
        return !Qm || "string" === typeof mm[Dm] || Qm.isVisible((mm[em](xm) ?? mm.deletedItems[xm])[Vm])
      }
      static is(mm) {
        return void 0 !== mm.set
      }
      constructor(mm) {
        Object.defineProperty(this, Vm, {
          value: new sQ(this),
          enumerable: !1,
          writable: !0
        }), this[Dm] = void 0, mm && mm.forEach((mm => this.add(mm)))
      }
      static initializeForDecoder() {
        const mm = Object.create(ga.prototype);
        return mm.$items = new Map, mm.deletedItems = {}, mm.$refId = 0, mm[Dm] = void 0, fQ(mm), mm
      }
      add(mm) {
        if (this.has(mm)) return !1;
        const xm = this.$refId++,
          Qm = this[Vm];
        return this.$items.set(xm, mm), Qm.isStreamCollection ? void 0 !== Qm.root && rx(this, Qm.root, xm) : Qm.change(xm, Xm.ADD), void 0 !== mm[Vm] && mm[Vm].setParent(this, Qm.root, xm), xm
      }
      entries() {
        return this.$items.entries()
      }
      delete(mm) {
        const xm = this.$items.entries();
        let Qm, am;
        for (;
          (am = xm.next()) && !am.done;)
          if (mm === am.value[1]) {
            Qm = am.value[0];
            break
          } if (void 0 === Qm) return !1;
        const Xm = this[Vm];
        if (Xm.isStreamCollection) {
          const mm = Xm.root,
            xm = this.$items.get(Qm);
          return void 0 !== mm && dx(this, mm, this[gm], Qm), void 0 !== xm?.[Vm] && mm?.remove(xm[Vm]), this.deletedItems[Qm] = xm, this.$items.delete(Qm)
        }
        return this.deletedItems[Qm] = Xm.delete(Qm), this.$items.delete(Qm)
      }
      clear() {
        const mm = this[Vm];
        mm.discard(), this.$items.clear(), mm.operation(Xm.CLEAR)
      } [tm]() {
        const mm = this[Vm];
        if (mm.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((mm => mm?.[tm]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, mm.recycle(), this[gm] = void 0
      }
      has(mm) {
        const xm = this.$items.values();
        let Qm, am = !1;
        for (;
          (Qm = xm.next()) && !Qm.done;)
          if (mm === Qm.value) {
            am = !0;
            break
          } return am
      }
      forEach(mm) {
        this.$items.forEach(((xm, Qm, am) => mm(xm, Qm, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Vm].pause()
      }
      resumeTracking() {
        this[Vm].resume()
      }
      untracked(mm) {
        return this[Vm].untracked(mm)
      }
      get isTrackingPaused() {
        return this[Vm].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(mm, xm) {}
      getIndex(mm) {
        return mm
      } [em](mm) {
        return this.$items.get(mm)
      } [Fm](mm) {
        this.$items.delete(mm)
      } [bm](mm, xm, Qm) {
        let am = null;
        if (this.$items.forEach(((Xm, Om) => {
            mm.has(Om) ? Qm(Xm) : ((am ??= []).push(Om), xm(Xm, Om))
          })), null !== am)
          for (let Xm = 0; Xm < am.length; Xm++) this[Fm](am[Xm])
      } [Pm]() {
        for (const mm in this.deletedItems) delete this.deletedItems[mm]
      }
      _dropView(mm) {
        hx(this, mm)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const mm = [];
        return this.forEach(((xm, Qm) => {
          mm.push("function" === typeof xm.toJSON ? xm.toJSON() : xm)
        })), mm
      }
      clone(mm) {
        let xm;
        return mm ? xm = Object.assign(new ga, this) : (xm = new ga, this.forEach((mm => {
          mm[Vm] ? xm.add(mm.clone()) : xm.add(mm)
        }))), xm
      }
    }
    Zx("set", {
      constructor: ga
    });
    class Ya {
      [Vm];
      [gm];
      [Dm];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(mm) {
        (this._stream ??= Sx()).maxPerTick = mm
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(mm) {
        (this._stream ??= Sx()).priority = mm
      }
      static $isStream = !0;
      static[cm] = wQ;
      static[Km] = CQ;
      static COLLECTION_KIND = qQ;
      static[ym](mm, xm, Qm) {
        if (!Qm) return !0;
        const am = mm[em](xm);
        return void 0 !== am && Qm.isVisible(am[Vm])
      }
      static is(mm) {
        return mm && void 0 !== mm.stream
      }
      constructor() {
        Object.defineProperty(this, Vm, {
          value: new sQ(this),
          enumerable: !1,
          writable: !0
        }), this[Dm] = void 0
      }
      static initializeForDecoder() {
        const mm = Object.create(Ya.prototype);
        return mm.$items = new Map, mm.$nextPosition = 0, mm._itemIndex = new Map, mm[Dm] = void 0, fQ(mm), mm
      }
      add(mm) {
        if (this._itemIndex.has(mm)) return -1;
        const xm = this.$nextPosition++;
        this.$items.set(xm, mm), this._itemIndex.set(mm, xm);
        const Qm = this[Vm].root;
        return void 0 !== mm[Vm] && mm[Vm].setParent(this, Qm, xm), void 0 !== Qm && rx(this, Qm, xm), xm
      }
      remove(mm) {
        const xm = this._itemIndex.get(mm);
        if (void 0 === xm) return !1;
        this._itemIndex.delete(mm), this.$items.delete(xm);
        const Qm = this[Vm].root;
        return void 0 !== Qm && (dx(this, Qm, this[gm], xm), void 0 !== mm[Vm] && Qm.remove(mm[Vm])), !0
      }
      has(mm) {
        return this._itemIndex.has(mm)
      }
      clear() {
        const mm = this[Vm].root;
        if (void 0 !== mm) {
          ! function(mm, xm, Qm) {
            const am = mm._stream;
            if (void 0 !== am) {
              am.broadcastPending.clear();
              for (const mm of am.sentBroadcast) am.broadcastDeletes.add(mm);
              am.sentBroadcast.clear(), xm.forEachActiveView((mm => {
                am.pendingByView.get(mm.id)?.clear();
                const xm = am.sentByView.get(mm.id);
                if (void 0 !== xm && xm.size > 0) {
                  let am = mm.changes.get(Qm);
                  void 0 === am && (am = new Map, mm.changes.set(Qm, am));
                  for (const mm of xm) am.set(mm, Xm.DELETE);
                  xm.clear()
                }
              }))
            }
          }(this, mm, this[gm]);
          for (const xm of this.$items.values()) void 0 !== xm[Vm] && mm.remove(xm[Vm])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(mm) {
        for (const [xm, Qm] of this.$items) mm(Qm, xm, this)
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
      setIndex(mm, xm) {}
      getIndex(mm) {
        return mm
      } [em](mm) {
        return this.$items.get(mm)
      } [Fm](mm) {
        const xm = this.$items.get(mm);
        void 0 !== xm && (this._itemIndex.delete(xm), this.$items.delete(mm))
      } [bm]() {} [Pm]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const mm = [];
        return this.forEach((xm => {
          mm.push("function" === typeof xm?.toJSON ? xm.toJSON() : xm)
        })), mm
      }
      clone(mm) {
        if (mm) {
          return Object.assign(new Ya, this)
        }
        const xm = new Ya;
        return xm.maxPerTick = this.maxPerTick, this.forEach((mm => {
          xm.add("function" === typeof mm?.clone ? mm.clone() : mm)
        })), xm
      }
      _dropView(mm) {
        hx(this, mm)
      }
      _unregister() {}
    }
    Zx("stream", {
      constructor: Ya
    });
    class va {
      [Zm] = !0;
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
        if (mm && "object" === typeof mm && void 0 !== mm.array) throw new Error(ox);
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

    function ca(mm) {
      return null != mm && !0 === mm[Zm]
    }

    function Ka(mm) {
      return () => new va(mm)
    }

    function ya(mm) {
      if (ca(mm)) {
        const xm = mm._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof xm?`use the type name instead: t.array("${xm}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return mm
    }

    function ea(mm) {
      return new va({
        quantized: Nx(mm)
      })
    }
    const Fa = Object.freeze({
        string: Ka("string"),
        number: Ka("number"),
        boolean: Ka("boolean"),
        int8: Ka("int8"),
        uint8: Ka("uint8"),
        int16: Ka("int16"),
        uint16: Ka("uint16"),
        int32: Ka("int32"),
        uint32: Ka("uint32"),
        int64: Ka("int64"),
        uint64: Ka("uint64"),
        float32: Ka("float32"),
        float64: Ka("float64"),
        bigint64: Ka("bigint64"),
        biguint64: Ka("biguint64"),
        ref: mm => new va(mm),
        array: mm => new va({
          array: ya(mm)
        }),
        map: mm => new va({
          map: ya(mm)
        }),
        set: mm => new va({
          set: ya(mm)
        }),
        collection: mm => new va({
          collection: ya(mm)
        }),
        stream: mm => {
          const xm = new va({
            stream: ya(mm)
          });
          return xm._stream = !0, xm
        },
        quantized: ea,
        angle: mm => ea({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: mm?.bits ?? 16
        })
      }),
      ba = -1;

    function Va(mm) {
      return px.register(mm), mm
    }

    function Da() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ba;
      return function(xm, Qm) {
        const am = zx.initialize(xm.constructor);
        zx.setTag(am, Qm, mm)
      }
    }

    function ua(mm, xm) {
      const Qm = zx.initialize(mm.constructor);
      zx.setUnreliable(Qm, xm)
    }

    function Pa(mm, xm) {
      const Qm = zx.initialize(mm.constructor);
      zx.setPatchOnly(Qm, xm)
    }

    function ta(mm, xm) {
      const Qm = zx.initialize(mm.constructor);
      zx.setFullStateOnly(Qm, xm)
    }

    function Ja(mm, xm) {
      return function(Qm, am) {
        const Xm = Qm.constructor;
        if (!mm) throw new Error(`${Xm.name}: @type() reference provided for "${am}" is undefined. Make sure you don't have any circular dependencies.`);
        mm = Mx(mm, `${Xm.name}.${am}`), px.register(Xm);
        const Om = Object.getPrototypeOf(Xm)[Symbol.metadata],
          nm = zx.initialize(Xm);
        let gm = nm[am];
        if (void 0 !== nm[gm]) {
          if (nm[gm].deprecated) return;
          if (void 0 !== nm[gm].type) {
            const mm = new Error(`@colyseus/schema: Duplicate '${am}' definition on '${Xm.name}'.\nCheck @type() annotation`);
            throw new Error(`${mm.message} ${mm.stack.split("\n")[4].trim()}`)
          }
        } else gm = nm[Tm] ?? (Om && Om[Tm]) ?? -1, gm++;
        if (xm && xm.manual) zx.addField(nm, gm, am, mm, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: xm,
            childType: Qm
          } = lx(mm);
          zx.addField(nm, gm, am, mm, Za(am, gm, Qm, xm))
        }
        nm[km][am] && Object.defineProperty(Qm, am, nm[km][am]), ("string" === typeof mm || wx(mm)) && (nm[Sm] || Object.defineProperty(nm, Sm, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), nm[Sm][gm] = "string" === typeof mm ? Qx[mm] : Bx(mm.quantized))
      }
    }
    const Aa = {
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

    function Za(mm, xm, Qm, am) {
      let Om;
      return Om = am ? function(mm, xm, Qm, am) {
        const Om = am.constructor === aa,
          nm = am.constructor === Oa;
        return function(mm) {
          const am = this[Am],
            gm = am[xm];
          if (mm !== gm) {
            if (void 0 !== mm && null !== mm) {
              if (!Om || mm instanceof aa)
                if (!nm || mm instanceof Oa) mm[Dm] = Qm;
                else {
                  const xm = new Oa;
                  if (xm[Dm] = Qm, mm instanceof Map) mm.forEach(((mm, Qm) => xm.set(Qm, mm)));
                  else
                    for (const Qm in mm) xm.set(Qm, mm[Qm]);
                  mm = xm
                }
              else {
                const xm = new aa;
                xm[Dm] = Qm, xm.push(...mm), mm = xm
              }
              const am = this[Vm],
                cm = this.constructor;
              void 0 !== gm && null !== gm && gm[Vm] ? (am.root?.remove(gm[Vm]), cm[Ym](am, xm, Xm.DELETE_AND_ADD)) : cm[Ym](am, xm, Xm.ADD), mm[Vm]?.setParent(this, am.root, xm)
            } else void 0 !== gm && null !== gm && this[Vm].delete(xm);
            am[xm] = mm
          }
        }
      }(0, xm, Qm, am) : "string" === typeof Qm ? function(mm, xm, Qm) {
        const am = Aa[Qm],
          Om = "string" === Qm,
          nm = "boolean" === Qm;
        return function(Qm) {
          const gm = this[Am],
            cm = gm[xm];
          if (Qm !== cm) {
            if (void 0 !== Qm && null !== Qm) {
              if (!nm && void 0 !== am && typeof Qm !== am && (!Om || null !== Qm)) {
                const xm = Qm && Qm.constructor ? ` (${Qm.constructor.name})` : "";
                throw new HQ(`a '${am}' was expected, but '${JSON.stringify(Qm)}'${xm} was provided in ${this.constructor.name}#${mm}`)
              }
              this.constructor[Ym](this[Vm], xm, Xm.ADD)
            } else void 0 !== cm && null !== cm && this[Vm].delete(xm);
            gm[xm] = Qm
          }
        }
      }(mm, xm, Qm) : wx(Qm) ? function(mm, xm, Qm) {
        return function(am) {
          const Om = this[Am],
            nm = Om[xm];
          if (void 0 !== am && null !== am) {
            if ("number" !== typeof am) throw new HQ(`a 'number' was expected, but '${JSON.stringify(am)}' was provided in ${this.constructor.name}#${mm}`);
            if ((am = Ex(Qm, Ix(Qm, am))) === nm) return;
            this.constructor[Ym](this[Vm], xm, Xm.ADD)
          } else {
            if (am === nm) return;
            void 0 !== nm && null !== nm && this[Vm].delete(xm)
          }
          Om[xm] = am
        }
      }(mm, xm, Qm.quantized) : function(mm, xm, Qm) {
        return function(am) {
          const Om = this[Am],
            nm = Om[xm];
          if (am !== nm) {
            if (void 0 !== am && null !== am) {
              ma(am, Qm, this, mm);
              const Om = this[Vm],
                gm = this.constructor;
              void 0 !== nm && null !== nm && nm[Vm] ? (Om.root?.remove(nm[Vm]), gm[Ym](Om, xm, Xm.DELETE_AND_ADD)) : gm[Ym](Om, xm, Xm.ADD), am[Vm]?.setParent(this, Om.root, xm)
            } else void 0 !== nm && null !== nm && this[Vm].delete(xm);
            Om[xm] = am
          }
        }
      }(mm, xm, Qm), {
        get: function() {
          return this[Am][xm]
        },
        set: Om,
        enumerable: !0,
        configurable: !0
      }
    }

    function ka() {
      let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(xm, Qm) {
        const am = zx.initialize(xm.constructor);
        zx.setDeprecated(am, Qm), mm && (am[km] ??= {}, am[km][Qm] = {
          get: function() {
            throw new Error(`${Qm} is deprecated.`)
          },
          set: function(mm) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(xm, Qm, am[km][Qm]))
      }
    }
    let oa = !1;

    function Sa(mm, xm, Qm) {
      oa || (oa = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let am in xm) Ja(xm[am], Qm)(mm.prototype, am);
      return mm
    }

    function Ta(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : da;
      if (null == mm || "object" !== typeof mm) throw new Error(`schema(): first argument must be a fields object (got ${typeof mm}).`);
      const am = {},
        Xm = {},
        Om = {},
        nm = {},
        gm = (mm, xm) => {
          if (xm.hasDefault)((mm, xm) => {
            "function" === typeof xm ? nm[mm] = xm : xm && "function" === typeof xm.clone ? nm[mm] = () => xm.clone() : Om[mm] = xm
          })(mm, xm.default);
          else if (!xm.optional) {
            const Qm = function(mm) {
              if (mm && "object" === typeof mm) {
                if (void 0 !== mm.array) return () => new aa;
                if (void 0 !== mm.map) return () => new Oa;
                if (void 0 !== mm.set) return () => new ga;
                if (void 0 !== mm.collection) return () => new na;
                if (void 0 !== mm.stream) return () => new Ya
              } else if ("function" === typeof mm && da.is(mm) && (!mm.prototype.initialize || 0 === mm.prototype.initialize.length)) return () => new mm
            }(xm.type);
            Qm && (nm[mm] = Qm)
          }
        },
        Ym = {},
        cm = [],
        Km = [],
        ym = {},
        em = [],
        Fm = [],
        bm = {},
        Vm = [];
      for (const Am in mm) {
        const Qm = mm[Am],
          Om = `schema(${xm?`'${xm}'`:""}): field '${Am}'`;
        if (ca(Qm)) {
          const mm = Qm.toDefinition();
          if (mm.noSync) {
            if (void 0 !== mm.view || mm.unreliable || mm.patchOnly || mm.fullStateOnly || mm.stream) throw new Error(`${Om} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            gm(Am, mm);
            continue
          }
          if (mm.patchOnly && mm.fullStateOnly) throw new Error(`${Om} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const xm = Mx(mm.type, Om);
          if ("function" === typeof xm && !da.is(xm)) throw new Error(`${Om} is a synced ref to non-Schema class '${xm.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          am[Am] = xm, void 0 !== mm.view && (Ym[Am] = mm.view), mm.unreliable && cm.push(Am), mm.patchOnly && Km.push(Am), mm.deprecated && (ym[Am] = mm.deprecatedThrows), mm.fullStateOnly && em.push(Am), mm.stream && Fm.push(Am), void 0 !== mm.streamPriority && (bm[Am] = mm.streamPriority), mm.optional && Vm.push(Am), gm(Am, mm)
        } else {
          if ("function" !== typeof Qm) throw new Error(`${Om} must be a t.* builder, Schema subclass, or method (got ${typeof Qm}).`);
          da.is(Qm) ? (am[Am] = Qm, Qm.prototype.initialize && 0 !== Qm.prototype.initialize.length || (nm[Am] = () => new Qm)) : Xm[Am] = Qm
        }
      }
      const Dm = mm => {
          for (const xm in Om) mm[xm] = Om[xm];
          for (const xm in nm) mm[xm] = nm[xm]()
        },
        um = () => {
          const mm = {};
          return Dm(mm), mm
        },
        Pm = "function" === typeof Xm.initialize,
        tm = Xm.initialize ?? Qm._initialize,
        Jm = class extends Qm {
          constructor() {
            for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
            const Xm = xm[0];
            void 0 === Xm ? (super(), Dm(this)) : super(Object.assign(um(), Pm ? (mm => {
              const xm = Object.keys(am),
                Qm = {};
              for (const am in mm) xm.includes(am) || (Qm[am] = mm[am]);
              return Qm
            })(Xm) : Xm)), tm && new.target === Jm && tm.apply(this, xm)
          }
        };
      xm && Object.defineProperty(Jm, "name", {
        value: xm
      }), zx.setFields(Jm, am), Jm._getDefaultValues = um, Jm._initialize = tm, Object.assign(Jm.prototype, Xm);
      for (const Am in Ym) Da(Ym[Am])(Jm.prototype, Am);
      for (const Am of cm) ua(Jm.prototype, Am);
      for (const Am of Km) Pa(Jm.prototype, Am);
      for (const Am in ym) ka(ym[Am])(Jm.prototype, Am);
      if (em.length > 0 || Fm.length > 0) {
        const mm = Jm[Symbol.metadata];
        for (const xm of em) zx.setFullStateOnly(mm, xm);
        for (const xm of Fm) zx.setStream(mm, xm);
        for (const xm in bm) zx.setStreamPriority(mm, xm, bm[xm])
      }
      if (Vm.length > 0) {
        const mm = Jm[Symbol.metadata];
        for (const xm of Vm) mm[mm[xm]].optional = !0
      }
      return Jm.extend = (mm, xm) => Ta(mm, xm, Jm), Jm
    }

    function ra(mm) {
      const xm = mm[Vm].root,
        Qm = {
          ops: {},
          refs: []
        };
      let am = xm.changes.next;
      for (; am;) {
        const mm = am.changeTree;
        void 0 !== mm ? (Qm.refs.push(`refId#${mm.ref[gm]}`), mm.forEach(((mm, xm) => {
          if (mm < 0 || !xm) return;
          const am = Xm[xm];
          Qm.ops[am] || (Qm.ops[am] = 0), Qm.ops[am]++
        })), am = am.next) : am = am.next
      }
      return Qm
    }
    class da {
      static[cm] = UQ;
      static[Km] = LQ;
      [gm];
      [Am];
      static initialize(mm) {
        Object.defineProperty(mm, Vm, {
          value: new sQ(mm),
          enumerable: !1,
          writable: !0
        }), mm[Am] = []
      }
      static initializeForDecoder() {
        const mm = Object.create(this.prototype);
        return fQ(mm), mm[Am] = [], mm
      }
      static reset(mm) {
        const xm = mm?.[Vm];
        if (void 0 === xm || "function" !== typeof xm.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== xm.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${mm.constructor.name}) with multiple parents.`);
        mm[tm]()
      } [tm]() {
        const mm = this.constructor[Symbol.metadata],
          xm = mm?.[rm] ?? [],
          Qm = this[Am];
        for (let am = 0; am < xm.length; am++) {
          const mm = Qm[xm[am]];
          mm?.[tm]?.()
        }
        this[Vm].recycle(), this[gm] = void 0
      }
      static is(mm) {
        const xm = mm[Symbol.metadata];
        return "object" === typeof xm && null !== xm
      }
      static isSchema(mm) {
        return "function" === typeof mm?.assign
      }
      static[Ym](mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xm.ADD;
        mm.change(xm, Qm)
      }
      static[ym](mm, xm, Qm) {
        const am = mm.constructor[Symbol.metadata],
          Xm = am[xm]?.tag;
        return void 0 === Qm ? void 0 === Xm : void 0 === Xm || (Xm === ba ? Qm.isChangeTreeVisible(mm[Vm]) : Qm.hasTagOnTree(mm[Vm], Xm))
      }
      constructor(mm) {
        da.initialize(this), mm && da.assignProps(this, mm)
      }
      assign(mm) {
        return da.assignProps(this, mm), this
      }
      static assignProps(mm, xm) {
        const Qm = mm.constructor[Symbol.metadata];
        if (Qm && void 0 !== Qm[Tm])
          for (let Xm = 0; Xm <= Qm[Tm]; Xm++) {
            const am = Qm[Xm];
            if (!am) continue;
            const Om = xm[am.name];
            void 0 !== Om && (mm[am.name] = Om)
          }
        const am = Object.keys(xm);
        for (let Xm = 0; Xm < am.length; Xm++) {
          const Om = am[Xm];
          Qm && void 0 !== Qm[Om] || (mm[Om] = xm[Om])
        }
      }
      restore(mm) {
        const xm = this.constructor[Symbol.metadata];
        for (const Qm in xm) {
          const am = xm[Qm],
            Xm = am.name,
            Om = am.type,
            nm = mm[Xm];
          if (void 0 !== nm && null !== nm)
            if ("string" === typeof Om) this[Xm] = nm;
            else if (da.is(Om)) {
            const mm = new Om;
            mm.restore(nm), this[Xm] = mm
          } else if ("object" === typeof Om) {
            const mm = Object.keys(Om)[0],
              xm = Om[mm];
            if ("map" === mm) {
              const mm = this[Xm];
              for (const Qm in nm)
                if (da.is(xm)) {
                  const am = new xm;
                  am.restore(nm[Qm]), mm.set(Qm, am)
                } else mm.set(Qm, nm[Qm])
            } else if ("array" === mm) {
              const mm = this[Xm];
              for (let Qm = 0; Qm < nm.length; Qm++)
                if (da.is(xm)) {
                  const am = new xm;
                  am.restore(nm[Qm]), mm.push(am)
                } else mm.push(nm[Qm])
            }
          }
        }
        return this
      }
      setDirty(mm, xm) {
        const Qm = this.constructor[Symbol.metadata];
        this[Vm].change(Qm[Qm[mm]].index, xm)
      }
      pauseTracking() {
        this[Vm].pause()
      }
      resumeTracking() {
        this[Vm].resume()
      }
      untracked(mm) {
        return this[Vm].untracked(mm)
      }
      get isTrackingPaused() {
        return this[Vm].paused
      }
      clone() {
        const mm = Object.create(this.constructor.prototype);
        da.initialize(mm);
        const xm = this.constructor[Symbol.metadata];
        for (const Qm in xm) {
          const am = xm[Qm].name;
          "object" === typeof this[am] && "function" === typeof this[am]?.clone ? mm[am] = this[am].clone() : mm[am] = this[am]
        }
        return mm
      }
      toJSON() {
        const mm = {},
          xm = this.constructor[Symbol.metadata];
        for (const Qm in xm) {
          const am = xm[Qm],
            Xm = am.name;
          am.deprecated || null === this[Xm] || "undefined" === typeof this[Xm] || (mm[Xm] = "function" === typeof this[Xm].toJSON ? this[Xm].toJSON() : this[Xm])
        }
        return mm
      }
      discardAllChanges() {
        this[Vm].discardAll()
      } [em](mm) {
        return this[this.constructor[Symbol.metadata][mm].name]
      } [Fm](mm) {
        this[this.constructor[Symbol.metadata][mm].name] = void 0
      }
      static debugRefIds(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          am = arguments.length > 3 ? arguments[3] : void 0,
          Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const Om = xm ? ` - ${JSON.stringify(mm.toJSON())}` : "",
          nm = mm[Vm],
          Ym = mm[gm],
          cm = am ? am.root.refCount[Ym] : nm.refCount,
          Km = cm > 1 ? ` [\xd7${cm}]` : "";
        let ym = `${function(mm){return new Array(mm).fill(0).map(((xm,Qm)=>Qm===mm-1?"\u2514\u2500 ":"   ")).join("")}(Qm)}${Xm}${mm.constructor.name} (refId: ${Ym})${Km}${Om}\n`;
        return nm.forEachChild(((Xm, Om) => {
          let nm = Om;
          "number" === typeof Om && mm.$indexes && (nm = mm.$indexes.get(Om) ?? Om);
          const gm = void 0 !== mm.forEach && void 0 !== nm ? `["${nm}"]: ` : "";
          ym += this.debugRefIds(Xm.ref, xm, Qm + 1, am, gm)
        })), ym
      }
      static debugRefIdEncodingOrder(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const Qm = [],
          am = mm[Vm];
        if ("changes" === xm) {
          let mm = am.root.changes?.next;
          for (; mm;) mm.changeTree && Qm.push(mm.changeTree.ref[gm]), mm = mm.next;
          return Qm
        }
        const Xm = "allFilteredChanges" === xm,
          Om = new Set,
          nm = mm => {
            Om.has(mm) || (Om.add(mm), mm.isFiltered === Xm && Qm.push(mm.ref[gm]), mm.forEachChild(((mm, xm) => nm(mm))))
          };
        return nm(am), Qm
      }
      static debugRefIdsFromDecoder(mm) {
        return this.debugRefIds(mm.state, !1, 0, mm)
      }
      static debugChanges(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Qm = mm[Vm],
          am = xm ? "allChanges" : "changes";
        let Om = `${mm.constructor.name} (${mm[gm]}) -> .${am}:\n`;
        return xm ? Qm.forEachLive((mm => {
          Om += `- [${mm}]: ADD (${JSON.stringify(Qm.getValue(Number(mm),!0))})\n`
        })) : Qm.forEach(((mm, xm) => {
          mm < 0 || !xm || (Om += `- [${mm}]: ${Xm[xm]} (${JSON.stringify(Qm.getValue(Number(mm),!1))})\n`)
        })), Om
      }
    }
    Om(da);
    const sa = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Ga {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const mm = {};
        for (const xm in this.changeTrees) mm[xm] = this.changeTrees[xm].refCount;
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
        this.types.hasFilters && (mm.flags & rQ || (mm.flags |= rQ, this.pendingFilterRefresh.push(mm)))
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
        const xm = mm.id;
        for (const Qm of this.streamTrees) Qm._dropView(xm)
      }
      forEachActiveView(mm) {
        for (const [xm, Qm] of this.activeViews) {
          const am = Qm.deref();
          if (void 0 !== am) mm(am);
          else {
            this.activeViews.delete(xm);
            for (const mm of this.streamTrees) mm._dropView(xm)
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
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = mm, this.nextUniqueId = xm
      }
      add(mm) {
        const xm = mm.ref;
        void 0 === xm[gm] && (sa.value = this.nextUniqueId++, Object.defineProperty(xm, gm, sa));
        const Qm = xm[gm],
          am = void 0 === this.changeTrees[Qm];
        am && (this.changeTrees[Qm] = mm), mm.needsRestage && (mm.needsRestage = !1, mm.forEachLiveWithCtx(mm, aQ));
        const Xm = am ? 0 : mm.refCount;
        return mm.refCount = Xm + 1, Xm > 0 && this.enqueueFilterRefresh(mm), am
      }
      remove(mm) {
        const xm = mm.refCount - 1;
        if (xm <= 0) {
          if (mm.root = void 0, delete this.changeTrees[mm.ref[gm]], mm.isStreamCollection) {
            const xm = mm.ref;
            xm._unregister?.(), this.unregisterStream(xm)
          }
          this.removeFromQueue(mm), this.removeFromUnreliableQueue(mm), mm.refCount = 0, mm.needsRestage = !0, mm.forEachChild(((xm, Qm) => {
            xm.removeParent(mm.ref) && (void 0 === xm.parentRef || xm.refCount > 0 ? this.remove(xm) : this.moveNextToParent(xm))
          }))
        } else mm.refCount = xm, this.enqueueFilterRefresh(mm), this.recursivelyMoveNextToParent(mm);
        return xm
      }
      recursivelyMoveNextToParent(mm) {
        this.moveNextToParent(mm), mm.forEachChild(((mm, xm) => this.recursivelyMoveNextToParent(mm)))
      }
      moveNextToParent(mm) {
        mm.changesNode && this._moveNextToParentInList(this.changes, mm, mm.changesNode, "changesNode"), mm.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, mm, mm.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(mm, xm, Qm, am) {
        const Xm = xm.parent;
        if (!Xm || !Xm[Vm]) return;
        const Om = Xm[Vm][am];
        Om && Om !== Qm && (Qm.position > Om.position || (Qm.prev ? Qm.prev.next = Qm.next : mm.next = Qm.next, Qm.next ? Qm.next.prev = Qm.prev : mm.tail = Qm.prev, Qm.prev = mm.tail, Qm.next = void 0, mm.tail.next = Qm, mm.tail = Qm, Qm.position = mm.nextPosition++))
      }
      enqueueChangeTree(mm) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm.changesNode) || (mm.changesNode = this._appendToList(this.changes, mm))
      }
      enqueueUnreliable(mm) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm.unreliableChangesNode) || (mm.unreliableChangesNode = this._appendToList(this.unreliableChanges, mm))
      }
      _appendToList(mm, xm) {
        const Qm = this._nodePool;
        let am;
        return Qm.length > 0 ? (am = Qm.pop(), am.changeTree = xm, am.next = void 0, am.prev = void 0) : am = {
          changeTree: xm,
          next: void 0,
          prev: void 0,
          position: 0
        }, mm.next ? (am.prev = mm.tail, mm.tail.next = am, mm.tail = am) : (mm.nextPosition = 0, mm.next = am, mm.tail = am), am.position = mm.nextPosition++, am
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
      _removeNode(mm, xm, Qm, am) {
        return !(!Qm || Qm.changeTree !== xm) && (Qm.prev ? Qm.prev.next = Qm.next : mm.next = Qm.next, Qm.next ? Qm.next.prev = Qm.prev : mm.tail = Qm.prev, xm[am] = void 0, this.releaseNode(Qm), !0)
      }
    }

    function fa(mm, xm) {
      if (-1 === xm || xm >= mm.length) return !1;
      const Qm = mm.length - 1;
      for (let am = xm; am < Qm; am++) mm[am] = mm[am + 1];
      return mm.length = Qm, !0
    }

    function ha(mm, xm, Qm) {
      const am = ~Qm,
        Xm = mm.changeTrees;
      for (const Om in Xm) {
        const mm = Xm[Om],
          Qm = mm.visibleViews;
        void 0 !== Qm && xm < Qm.length && (Qm[xm] &= am);
        const nm = mm.subscribedViews;
        void 0 !== nm && xm < nm.length && (nm[xm] &= am);
        const gm = mm.tagViews;
        void 0 !== gm && gm.forEach((mm => {
          xm < mm.length && (mm[xm] &= am)
        }))
      }
    }
    const Ua = new FinalizationRegistry((mm => {
      let {
        root: xm,
        id: Qm,
        slot: am,
        bit: Xm
      } = mm;
      ha(xm, am, Xm), xm.activeViews.delete(Qm);
      for (const Om of xm.streamTrees) Om._dropView(Qm);
      xm.releaseViewId(Qm)
    }));

    function Na(mm) {
      if (void 0 === mm) return "undefined";
      if (null === mm) return "null";
      const xm = typeof mm;
      return "string" === xm ? JSON.stringify(mm.length > 30 ? `${mm.slice(0,30)}\u2026` : mm) : "object" !== xm && "function" !== xm ? `${xm} ${String(mm)}` : Array.isArray(mm) ? `Array(${mm.length})` : mm.constructor?.name ?? "Object"
    }
    class wa {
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
        void 0 === this._root && (this._root = mm, this.id = mm.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), mm.registerView(this), Ua.register(this, {
          root: mm,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), ha(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), Ua.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(mm) {
        const xm = mm.visibleViews,
          Qm = this._slot;
        return void 0 !== xm && Qm < xm.length && 0 !== (xm[Qm] & this._bit)
      }
      markVisible(mm) {
        const xm = this._slot;
        let Qm = mm.visibleViews;
        for (void 0 === Qm && (Qm = mm.visibleViews = []); Qm.length <= xm;) Qm.push(0);
        Qm[xm] |= this._bit
      }
      unmarkVisible(mm) {
        const xm = mm.visibleViews;
        if (void 0 === xm) return;
        const Qm = this._slot;
        Qm < xm.length && (xm[Qm] &= ~this._bit)
      }
      isSubscribed(mm) {
        const xm = mm.subscribedViews,
          Qm = this._slot;
        return void 0 !== xm && Qm < xm.length && 0 !== (xm[Qm] & this._bit)
      }
      _setSubscribed(mm) {
        const xm = this._slot;
        let Qm = mm.subscribedViews;
        for (void 0 === Qm && (Qm = mm.subscribedViews = []); Qm.length <= xm;) Qm.push(0);
        Qm[xm] |= this._bit
      }
      _clearSubscribed(mm) {
        const xm = mm.subscribedViews;
        if (void 0 === xm) return;
        const Qm = this._slot;
        Qm < xm.length && (xm[Qm] &= ~this._bit)
      }
      hasTagOnTree(mm, xm) {
        const Qm = mm.tagViews;
        if (void 0 === Qm) return !1;
        const am = this._slot,
          Xm = this._bit;
        for (let Om = xm; 0 !== Om; Om &= Om - 1) {
          const mm = Qm.get(Om & -Om);
          if (void 0 !== mm && am < mm.length && 0 !== (mm[am] & Xm)) return !0
        }
        return !1
      }
      addTag(mm, xm) {
        if (xm === ba) return;
        let Qm = mm.tagViews;
        void 0 === Qm && (Qm = mm.tagViews = new Map);
        const am = this._slot,
          Xm = this._bit;
        for (let Om = xm; Om > 0; Om &= Om - 1) {
          const mm = Om & -Om;
          let xm = Qm.get(mm);
          for (void 0 === xm && (xm = [], Qm.set(mm, xm)); xm.length <= am;) xm.push(0);
          xm[am] |= Xm
        }
      }
      removeTag(mm, xm) {
        if (xm === ba) return;
        const Qm = mm.tagViews;
        if (void 0 === Qm) return;
        const am = this._slot,
          Xm = ~this._bit;
        for (let Om = xm; Om > 0; Om &= Om - 1) {
          const mm = Qm.get(Om & -Om);
          void 0 !== mm && am < mm.length && (mm[am] &= Xm)
        }
      }
      removeAllTagsOnTree(mm) {
        const xm = mm.tagViews;
        if (void 0 === xm) return;
        const Qm = this._slot,
          am = ~this._bit;
        xm.forEach((mm => {
          Qm < mm.length && (mm[Qm] &= am)
        }))
      }
      add(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ba,
          Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(mm, xm, Qm, !1)
      }
      _addImmediate(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ba;
        this._add(mm, xm, !0, !0)
      }
      _add(mm, xm, Qm, am) {
        const Om = mm?.[Vm];
        if (!Om) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${Na(mm)}`), !1;
        const nm = Om.parent;
        if (!nm && 0 !== mm[gm]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${Om.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== Om.root && this._bindRoot(Om.root);
        const Ym = nm?.[Vm];
        if (!am && Ym?.isStreamCollection) return fx(nm, this.id, Om.parentIndex), !0;
        const cm = mm.constructor[Symbol.metadata],
          Km = this.isVisible(Om);
        if (!this.iterable || !Qm || Km && -1 !== this.items.indexOf(mm) || this.items.push(mm), this.markVisible(Om), Qm && nm && this.addParentOf(Om, xm), !am && Om.isStreamCollection) return !0;
        if (xm === ba && Om.isNew) return this._markSubtreeVisible(Om, xm), !1;
        let ym = this.changes.get(mm[gm]);
        void 0 === ym && (ym = new Map, this.changes.set(mm[gm], ym));
        let em = !1;
        const Fm = Om.encDescriptor.tags;
        if (Om.forEachChild(((mm, Qm) => {
            const am = Fm[Qm];
            if (void 0 !== am) {
              if (!(am === ba || xm !== ba && 0 !== (am & xm))) return
            }
            this.add(mm.ref, xm, !1) && (em = !0)
          })), xm !== ba) {
          this.addTag(Om, xm);
          const mm = cm?.[sm];
          if (void 0 !== mm)
            for (let Qm = xm; Qm > 0; Qm &= Qm - 1) mm[Qm & -Qm]?.forEach((mm => {
              Om.getChange(mm) !== Xm.DELETE && ym.set(mm, Xm.ADD)
            }))
        }
        if ((xm === ba || !Km) && (!Om.isNew || em))
          if (Om.isArray && "string" !== typeof Om.refTarget[Dm]) Om.refTarget.items.length > 0 && (ym.set(-1, Xm.ADD), em = !0);
          else {
            const mm = Om.encDescriptor.tags;
            Om.forEachLive((Qm => {
              const am = mm[Qm];
              (void 0 === am || am === ba || xm !== ba && 0 !== (am & xm)) && (ym.set(Qm, Xm.ADD), em = !0)
            }))
          } return em
      }
      _markSubtreeVisible(mm, xm) {
        const Qm = mm.encDescriptor.tags;
        mm.forEachChild(((mm, am) => {
          const Xm = Qm[am];
          if (void 0 !== Xm) {
            if (!(Xm === ba || xm !== ba && 0 !== (Xm & xm))) return
          }
          mm.isNew ? (this.markVisible(mm), this._markSubtreeVisible(mm, xm)) : this._add(mm.ref, xm, !1, !1)
        }))
      }
      addParentOf(mm, xm) {
        const Qm = mm.parent[Vm],
          am = mm.parentIndex;
        this.isVisible(Qm) || this.markVisible(Qm);
        const Om = Qm.parent?.[Vm];
        if (Om && this.addParentOf(Qm, xm), Qm.hasFilteredFields && Qm.getChange(am) !== Xm.DELETE) {
          let Om = this.changes.get(Qm.ref[gm]);
          void 0 === Om && (Om = new Map, this.changes.set(Qm.ref[gm], Om));
          const nm = Qm.encDescriptor.tags[am];
          void 0 !== nm && nm !== ba && 0 !== (nm & xm) && this.addTag(Qm, xm), Om.set(Qm.isArray ? mm : am, Xm.ADD)
        }
      }
      _touchAncestorsOf(mm) {
        let xm = mm.parent?.[Vm];
        if (void 0 === xm) return;
        const Qm = [];
        for (; void 0 !== xm;) {
          if (xm.hasFilteredFields) {
            const mm = xm.ref[gm];
            if (this.changes.has(mm)) break;
            Qm.push(xm)
          }
          xm = xm.parent?.[Vm]
        }
        for (let am = Qm.length - 1; am >= 0; am--) this.changes.set(Qm[am].ref[gm], new Map)
      }
      remove(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ba,
          Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const am = mm?.[Vm];
        if (!am) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${Na(mm)}`), this;
        const Om = am.parent?.[Vm];
        if (Om?.isStreamCollection) return this.unmarkVisible(am), this.iterable && !Qm && fa(this.items, this.items.indexOf(mm)),
          function(mm, xm, Qm, am, Om) {
            const nm = mm._stream;
            if (void 0 === nm) return !1;
            const gm = nm.pendingByView.get(xm);
            if (gm?.has(am)) return gm.delete(am), !1;
            const Ym = nm.sentByView.get(xm);
            if (Ym?.has(am)) {
              Ym.delete(am);
              let mm = Om.get(Qm);
              return void 0 === mm && (mm = new Map, Om.set(Qm, mm)), mm.set(am, Xm.DELETE), !0
            }
          }(am.parent, this.id, am.parent[gm], am.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(am), this;
        if (am.isStreamCollection) {
          this.unmarkVisible(am), this.iterable && !Qm && fa(this.items, this.items.indexOf(mm));
          const xm = am.ref,
            Om = xm._stream;
          if (void 0 !== Om) {
            Om.pendingByView.get(this.id)?.clear();
            const mm = Om.sentByView.get(this.id);
            if (void 0 !== mm && mm.size > 0) {
              const Qm = xm[gm];
              let am = this.changes.get(Qm);
              void 0 === am && (am = new Map, this.changes.set(Qm, am));
              for (const xm of mm) am.set(xm, Xm.DELETE);
              mm.clear()
            }
          }
          return this
        }
        this.unmarkVisible(am), this.iterable && !Qm && fa(this.items, this.items.indexOf(mm));
        const nm = am.ref,
          Ym = nm.constructor[Symbol.metadata],
          cm = nm[gm];
        this._touchAncestorsOf(am);
        let Km = this.changes.get(cm);
        if (void 0 === Km && (Km = new Map, this.changes.set(cm, Km)), xm === ba) {
          const mm = am.parent;
          if (mm && !zx.isValidInstance(mm) && am.isFiltered) {
            const xm = Om.isArray ? am : am.parentIndex,
              Qm = mm[gm];
            let nm = this.changes.get(Qm);
            void 0 === nm ? (nm = new Map, this.changes.set(Qm, nm)) : nm.get(xm) === Xm.ADD && this._dropPendingEntries(am), nm.set(xm, Xm.DELETE), this._recursiveDeleteVisibleChangeTree(am)
          } else Ym?.[dm]?.forEach((mm => this._removeViewField(am, Km, mm)))
        } else {
          const mm = Ym?.[sm];
          if (void 0 !== mm)
            for (let Qm = xm; Qm > 0; Qm &= Qm - 1) mm[Qm & -Qm]?.forEach((mm => this._removeViewField(am, Km, mm)))
        }
        return void 0 === xm ? this.removeAllTagsOnTree(am) : this.removeTag(am, xm), this
      }
      has(mm) {
        return this.isVisible(mm[Vm])
      }
      hasTag(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ba;
        return this.hasTagOnTree(mm[Vm], xm)
      }
      subscribe(mm, xm) {
        const Qm = mm?.[Vm];
        if (!Qm) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${Na(mm)}`), this;
        if (void 0 === this._root && void 0 !== Qm.root && this._bindRoot(Qm.root), void 0 !== xm)
          if (Qm.isStreamCollection) {
            const Qm = Tx(mm);
            null === xm ? Qm.priorityByView?.delete(this.id) : (Qm.priorityByView ??= new Map).set(this.id, xm)
          } else {
            const xm = mm?.constructor?.name ?? "collection",
              am = Qm.parent;
            if (void 0 === am) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${xm} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const mm = am?.constructor?.[Symbol.metadata]?.[Qm.parentIndex]?.name,
                Xm = mm ? `${am.constructor.name}#${mm}` : xm;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${Xm} is a ${xm}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(Qm)) return this;
        const am = void 0 !== Qm.parent && !this.isVisible(Qm);
        if (am ? (this.addParentOf(Qm, ba), this._add(mm, ba, !1, !1)) : this.markVisible(Qm), this._setSubscribed(Qm), Qm.isStreamCollection) {
          const xm = mm;
          Qm.forEachChild(((mm, Qm) => {
            fx(xm, this.id, Qm)
          }))
        } else am || Qm.forEachChild((mm => {
          this.markVisible(mm)
        }));
        return this
      }
      unsubscribe(mm) {
        const xm = mm?.[Vm];
        if (!xm) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${Na(mm)}`), this;
        if (!this.isSubscribed(xm)) return this;
        this._clearSubscribed(xm);
        const Qm = xm.ref[gm];
        if (xm.isStreamCollection) {
          const xm = mm._stream;
          if (void 0 !== xm) {
            xm.pendingByView.get(this.id)?.clear();
            const mm = xm.sentByView.get(this.id);
            if (void 0 !== mm && mm.size > 0) {
              let xm = this.changes.get(Qm);
              void 0 === xm && (xm = new Map, this.changes.set(Qm, xm));
              for (const Qm of mm) xm.set(Qm, Xm.DELETE);
              mm.clear()
            }
          }
        } else {
          const mm = xm.isArray;
          let am = this.changes.get(Qm);
          xm.forEachChild(((xm, Om) => {
            void 0 === am && (am = new Map, this.changes.set(Qm, am)), am.set(mm ? xm : Om, Xm.DELETE), this.unmarkVisible(xm)
          }))
        }
        return this.unmarkVisible(xm), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let mm = 0, xm = this.items.length; mm < xm; mm++) this.remove(this.items[mm], ba, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(mm) {
        let xm = this.isVisible(mm);
        if (!xm && mm.isVisibilitySharedWithParent)
          if (this.isVisible(mm.parent[Vm])) this.markVisible(mm), xm = !0;
          else
            for (let Qm = mm.extraParents; void 0 !== Qm; Qm = Qm.next) {
              const am = Qm.ref[Vm];
              if (am.isFiltered && this.isVisible(am)) {
                this.markVisible(mm), xm = !0;
                break
              }
            }
        return xm
      }
      _recursiveDeleteVisibleChangeTree(mm) {
        mm.forEachChild((mm => {
          this.unmarkVisible(mm), this._recursiveDeleteVisibleChangeTree(mm)
        }))
      }
      _dropPendingEntries(mm) {
        this.changes.delete(mm.ref[gm]), mm.forEachChild((mm => this._dropPendingEntries(mm)))
      }
      _removeViewField(mm, xm, Qm) {
        const am = xm.get(Qm) === Xm.ADD;
        xm.set(Qm, Xm.DELETE);
        const Om = mm.ref[mm.encDescriptor.names[Qm]],
          nm = Om?.[Vm];
        nm && (this.unmarkVisible(nm), this._recursiveDeleteVisibleChangeTree(nm), am && this._dropPendingEntries(nm))
      }
    }

    function Ia(mm) {
      mm.structSwitchEmitted || (mm.shouldEmitSwitch && (mm.buffer[mm.it.offset++] = 255, Qx.number(mm.buffer, mm.ref[gm], mm.it)), mm.structSwitchEmitted = !0)
    }

    function Ea(mm, xm) {
      la(mm, xm, Xm.ADD)
    }

    function Ba(mm, xm) {
      if (xm._fullSyncGen === mm.gen) return;
      xm._fullSyncGen = mm.gen;
      if (!mm.hasView || mm.view.isChangeTreeVisible(xm)) {
        const Qm = xm.encDescriptor;
        mm.changeTree = xm, mm.ref = xm.ref, mm.encoder = Qm.encoder, mm.filter = Qm.filter, mm.metadata = Qm.metadata, mm.treeIsFiltered = xm.isFiltered, mm.isSchema = Qm.isSchema, mm.filterBitmask = Qm.filterBitmask, mm.tags = Qm.tags, mm.structSwitchEmitted = !1, mm.shouldEmitSwitch = mm.hasView || mm.it.offset > mm.initialOffset || xm !== mm.rootChangeTree, xm.isArray && xm.collDirty.size > 0 && (xm.flags |= 512), OQ(xm, mm, Ea)
      }
      uQ(xm, mm, pa)
    }

    function pa(mm, xm, Qm) {
      Ba(mm, xm)
    }

    function la(mm, xm, Qm) {
      if (xm < 0) {
        if (mm.treeIsFiltered !== mm.emitFiltered) return;
        return Ia(mm), void(mm.buffer[mm.it.offset++] = 255 & Math.abs(xm))
      }
      if ((mm.isSchema ? mm.treeIsFiltered || (xm < 32 ? 0 !== (mm.filterBitmask & 1 << xm) : void 0 !== mm.tags[xm]) : mm.treeIsFiltered) !== mm.emitFiltered) return;
      const am = mm.isEncodeAll ? Xm.ADD : Qm;
      void 0 !== am && (void 0 === mm.filter || mm.filter(mm.ref, xm, mm.view)) && (Ia(mm), mm.encoder(mm.self, mm.buffer, mm.changeTree, xm, am, mm.it, mm.isEncodeAll, mm.hasView, mm.metadata))
    }

    function Ma(mm, xm) {
      const Qm = new Uint8Array(mm.length + xm.length);
      return Qm.set(mm, 0), Qm.set(xm, mm.length), Qm
    }
    class ia {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(ia.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(mm, xm) {
        this.context = px.cache(mm.constructor), this.root = xm ?? new Ga(this.context), this.setState(mm)
      }
      setState(mm) {
        this.state = mm, this.state[Vm].setRoot(this.root)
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
          xm = arguments.length > 1 ? arguments[1] : void 0,
          Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mm.offset;
        return this._encodeChannel(mm, xm, Qm, am, !1)
      }
      encodeUnreliable() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          xm = arguments.length > 1 ? arguments[1] : void 0,
          Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mm.offset;
        return this._encodeChannel(mm, xm, Qm, am, !0)
      }
      _encodeChannel(mm, xm, Qm, am, Xm) {
        this.root.pendingFilterRefresh.length > 0 && gQ(this.root);
        const Om = void 0 !== xm,
          nm = this.state[Vm],
          gm = this._encodeCtx;
        gm.self = this, gm.buffer = Qm, gm.it = mm, gm.view = xm, gm.isEncodeAll = !1, gm.hasView = Om, gm.emitFiltered = Om;
        let Ym = Xm ? this.root.unreliableChanges : this.root.changes;
        for (; Ym = Ym.next;) {
          const Qm = Ym.changeTree;
          if (Om && !xm.isChangeTreeVisible(Qm)) continue;
          const cm = Xm ? Qm.unreliableRecorder : Qm;
          if (!cm || !cm.has()) continue;
          const Km = Qm.encDescriptor;
          gm.changeTree = Qm, gm.ref = Qm.ref, gm.encoder = Km.encoder, gm.filter = Km.filter, gm.metadata = Km.metadata, gm.treeIsFiltered = Qm.isFiltered, gm.isSchema = Km.isSchema, gm.filterBitmask = Km.filterBitmask, gm.tags = Km.tags, gm.structSwitchEmitted = !1, gm.isRootTree = Qm === nm, gm.shouldEmitSwitch = Om || mm.offset > am || !gm.isRootTree, cm.forEachWithCtx(gm, la)
        }
        return Xm || Om || !this._isStreamBroadcastMode || this._emitStreamBroadcast(Qm, mm), mm.offset > Qm.byteLength ? (Qm = this._resizeBuffer(Qm, mm.offset), mm.offset = am, this._encodeChannel(mm, xm, Qm, am, Xm)) : Qm.subarray(0, mm.offset)
      }
      encodeFullSync(mm, xm, Qm, am) {
        let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : mm.offset;
        this.root.pendingFilterRefresh.length > 0 && gQ(this.root);
        const Om = void 0 !== am,
          nm = this.state[Vm],
          gm = this._encodeCtx;
        return gm.self = this, gm.buffer = xm, gm.it = mm, gm.view = am, gm.isEncodeAll = !0, gm.hasView = Om, gm.emitFiltered = Qm, gm.gen = ++this._fullSyncGen, gm.initialOffset = Xm, gm.rootChangeTree = nm, Ba(gm, nm), mm.offset > xm.byteLength ? (xm = this._resizeBuffer(xm, mm.offset), mm.offset = Xm, this.encodeFullSync(mm, xm, Qm, am, Xm)) : xm.subarray(0, mm.offset)
      }
      _resizeBuffer(mm, xm) {
        const Qm = Math.ceil(xm / ia.BUFFER_SIZE) * ia.BUFFER_SIZE,
          am = new Uint8Array(Qm);
        return am.set(mm), mm === this.sharedBuffer && (this.sharedBuffer = am), am
      }
      encodeAll() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(mm, xm, !1)
      }
      encodeAllView(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Xm = Qm.offset;
        return am = this.encodeFullSync(Qm, am, !0, mm, Xm), Ma(am.subarray(0, xm), am.subarray(Xm, Qm.offset))
      }
      ensureCapacity(mm, xm) {
        if (xm + ia.BUFFER_SIZE <= mm.byteLength) return mm;
        const Qm = Math.ceil((xm + ia.BUFFER_SIZE) / ia.BUFFER_SIZE) * ia.BUFFER_SIZE,
          am = new Uint8Array(Qm);
        return am.set(mm.subarray(0, xm)), mm === this.sharedBuffer && (this.sharedBuffer = am), am
      }
      encodeView(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          Om = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const nm = Qm.offset;
        this._emitStreamPriority(mm);
        for (const Ym of mm.changes.keys()) {
          const xm = mm.changes.get(Ym),
            Om = this.root.changeTrees[Ym];
          if (void 0 === Om) {
            mm.changes.delete(Ym);
            continue
          }
          if (0 === xm.size) continue;
          const nm = Om.encDescriptor,
            cm = nm.encoder,
            Km = nm.metadata,
            ym = Om.ref,
            Fm = Om.refTarget;
          am = this.ensureCapacity(am, Qm.offset), am[Qm.offset++] = 255, Qx.number(am, ym[gm], Qm);
          for (const [Ym, bm] of xm) {
            let xm;
            if (-1 === Ym) {
              const mm = Fm.tmpItems,
                xm = Fm.deletedIndexes;
              for (let nm = 0; nm < mm.length; nm++) void 0 !== mm[nm] && !0 !== xm[nm] && cm(this, am, Om, nm, Xm.ADD, Qm, !1, !0, Km);
              continue
            }
            if ("number" === typeof Ym) xm = Ym;
            else {
              const Qm = Ym.indexInParent(ym);
              if (void 0 === Qm) continue;
              if (xm = Qm, bm === Xm.ADD && Om.getChange(xm) === Xm.DELETE) {
                mm.changes.delete(Ym.ref[gm]);
                continue
              }
            }
            cm(this, am, Om, xm, void 0 !== Fm[em](xm) && bm || Xm.DELETE, Qm, !1, !0, Km)
          }
        }
        return mm.changes.clear(), am = this.encode(Qm, mm, am), Om ? Ma(am.subarray(0, xm), am.subarray(nm, Qm.offset)) : am.subarray(nm, Qm.offset)
      }
      encodeUnreliableView(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Xm = Qm.offset;
        return am = this.encodeUnreliable(Qm, mm, am, Xm), Ma(am.subarray(0, xm), am.subarray(Xm, Qm.offset))
      }
      _emitStreamBroadcast(mm, xm) {
        const Qm = this.root.streamTrees;
        for (const am of Qm) {
          const Qm = am,
            Om = Qm[Vm],
            nm = Qm[gm];
          if (void 0 === nm) continue;
          const Ym = Qm._stream,
            cm = Ym.broadcastDeletes,
            Km = Ym.broadcastPending,
            ym = Ym.sentBroadcast,
            Fm = cm.size > 0,
            bm = Km.size > 0,
            Dm = Om.encDescriptor,
            um = Dm.encoder,
            Pm = Dm.metadata;
          if (Fm || bm) {
            if (mm[xm.offset++] = 255, Qx.number(mm, nm, xm), Fm) {
              for (const Qm of cm) um(this, mm, Om, Qm, Xm.DELETE, xm, !1, !1, Pm);
              cm.clear()
            }
            const am = Ym.maxPerTick,
              bm = [];
            let Dm = 0;
            const tm = [];
            for (const nm of Km) {
              if (Dm >= am) break;
              const gm = Qm[em](nm);
              void 0 !== gm ? (um(this, mm, Om, nm, Xm.ADD, xm, !1, !1, Pm), ym.add(nm), bm.push(gm), tm.push(nm), Dm++) : tm.push(nm)
            }
            for (const mm of tm) Km.delete(mm);
            for (const Qm of bm) {
              const am = Qm[Vm];
              if (void 0 === am) continue;
              const Om = Qm[gm];
              if (void 0 === Om) continue;
              mm[xm.offset++] = 255, Qx.number(mm, Om, xm);
              const nm = am.encDescriptor,
                Ym = nm.encoder,
                cm = nm.metadata;
              am.forEachLive((Qm => {
                zx.hasUnreliableAtIndex(cm, Qm) || Ym(this, mm, am, Qm, Xm.ADD, xm, !1, !1, cm)
              }))
            }
          }
          for (const am of ym) {
            const Xm = Qm[em](am);
            if (void 0 === Xm) continue;
            const Om = Xm[Vm];
            if (void 0 === Om || !Om.has()) continue;
            const nm = Xm[gm];
            if (void 0 === nm) continue;
            mm[xm.offset++] = 255, Qx.number(mm, nm, xm);
            const Ym = Om.encDescriptor,
              cm = Ym.encoder,
              Km = Ym.metadata;
            Om.forEach(((Qm, am) => {
              Qm < 0 || zx.hasUnreliableAtIndex(Km, Qm) || cm(this, mm, Om, Qm, am, xm, !1, !1, Km)
            }))
          }
        }
      }
      _emitStreamPriority(mm) {
        const xm = this.root.streamTrees;
        if (0 === xm.size) return;
        const Qm = mm.id;
        for (const am of xm) {
          const xm = am,
            Om = xm._stream,
            nm = Om.pendingByView.get(Qm);
          if (void 0 === nm || 0 === nm.size) continue;
          const Ym = Om.priorityByView?.get(Qm),
            cm = void 0 !== Ym,
            Km = Om.priority,
            ym = Om.maxPerTick,
            Fm = [],
            bm = [];
          if (cm || void 0 !== Km) {
            const Qm = [],
              am = [];
            let Xm = 0;
            for (const Om of nm) {
              const nm = xm[em](Om);
              if (void 0 === nm) {
                bm.push(Om);
                continue
              }
              const gm = cm ? Ym(nm) : Km(mm, nm);
              if (Xm < ym) {
                let mm = Xm++;
                for (; mm > 0 && am[mm - 1] < gm;) am[mm] = am[mm - 1], Qm[mm] = Qm[mm - 1], mm--;
                am[mm] = gm, Qm[mm] = Om
              } else if (gm > am[ym - 1]) {
                let mm = ym - 1;
                for (; mm > 0 && am[mm - 1] < gm;) am[mm] = am[mm - 1], Qm[mm] = Qm[mm - 1], mm--;
                am[mm] = gm, Qm[mm] = Om
              }
            }
            for (let mm = 0; mm < Xm; mm++) Fm.push(Qm[mm])
          } else
            for (const mm of nm) {
              if (Fm.length >= ym) break;
              Fm.push(mm)
            }
          for (const mm of bm) nm.delete(mm);
          const Dm = Fm.length;
          let um = Om.sentByView.get(Qm);
          void 0 === um && (um = new Set, Om.sentByView.set(Qm, um));
          for (let Qm = 0; Qm < Dm; Qm++) {
            const am = Fm[Qm],
              Om = xm[em](am);
            if (void 0 === Om) {
              nm.delete(am);
              continue
            }
            mm._addImmediate(Om);
            const Ym = Om[Vm];
            if (void 0 !== Ym) {
              const xm = Om[gm];
              let Qm = mm.changes.get(xm);
              void 0 === Qm && (Qm = new Map, mm.changes.set(xm, Qm));
              const am = Ym.metadata;
              Ym.forEachLive((mm => {
                zx.hasUnreliableAtIndex(am, mm) || Qm.set(mm, Xm.ADD)
              }))
            }
            nm.delete(am), um.add(am)
          }
        }
      }
      discardChanges() {
        const mm = this.root.changes;
        let xm = mm.next;
        const Qm = this.root;
        for (; xm;) {
          const mm = xm.next;
          xm.changeTree.endEncode(), Qm.releaseNode(xm), xm = mm
        }
        mm.next = void 0, mm.tail = void 0
      }
      discardUnreliableChanges() {
        const mm = this.root.unreliableChanges;
        let xm = mm.next;
        const Qm = this.root;
        for (; xm;) {
          const mm = xm.next;
          xm.changeTree.endEncodeUnreliable(), Qm.releaseNode(xm), xm = mm
        }
        mm.next = void 0, mm.tail = void 0
      }
      tryEncodeTypeId(mm, xm, Qm, am) {
        const Xm = this.context.getTypeId(xm),
          Om = this.context.getTypeId(Qm);
        void 0 !== Om ? Xm !== Om && (mm[am.offset++] = 213, Qx.number(mm, Om, am)) : console.warn(`@colyseus/schema WARNING: Class "${Qm.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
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
        const xm = 0 === mm.activeViews.size;
        for (const Qm of mm.streamTrees)
          if (xm ? Gx(Qm) : sx(Qm, mm)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class Wa extends Error {
      constructor(mm) {
        super(mm), this.name = "DecodingWarning"
      }
    }
    const ja = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class qa {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(mm, xm) {
        let Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(mm, xm), void 0 === xm[gm] ? (ja.value = mm, Object.defineProperty(xm, gm, ja)) : xm[gm] !== mm && (xm[gm] = mm), Qm && (this.refCount[mm] = (this.refCount[mm] || 0) + 1), this.deletedRefs.has(mm) && this.deletedRefs.delete(mm)
      }
      removeRef(mm) {
        const xm = this.refCount[mm];
        if (void 0 !== xm)
          if (0 !== xm)(this.refCount[mm] = xm - 1) <= 0 && this.deletedRefs.add(mm);
          else try {
            const xm = this.refs.get(mm);
            throw new Wa(`trying to remove refId '${mm}' with 0 refCount (${xm.constructor.name}: ${JSON.stringify(xm)})`)
          } catch (nX) {
            console.warn(nX)
          } else try {
            throw new Wa("trying to remove refId that doesn't exist: " + mm)
          } catch (nX) {
            console.warn(nX)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((mm => {
          if (this.refCount[mm] > 0) return;
          const xm = this.refs.get(mm),
            Qm = xm.constructor[Symbol.metadata];
          if (null != Qm)
            for (const am in Qm) {
              const mm = xm[Qm[am].name];
              if ("object" === typeof mm && mm) {
                const xm = mm[gm];
                void 0 === xm || this.deletedRefs.has(xm) || this.removeRef(xm)
              }
            } else "function" === typeof xm[Dm] && Array.from(xm.values()).forEach((mm => {
              const xm = mm[gm];
              void 0 === xm || this.deletedRefs.has(xm) || this.removeRef(xm)
            }));
          this.refs.delete(mm), delete this.refCount[mm], delete this.callbacks[mm]
        })), this.deletedRefs.clear()
      }
      addCallback(mm, xm, Qm) {
        if (void 0 === mm) {
          const mm = "number" === typeof xm ? Xm[xm] : xm;
          throw new Error(`Can't addCallback on '${mm}' (refId is undefined)`)
        }
        return this.callbacks[mm] || (this.callbacks[mm] = {}), this.callbacks[mm][xm] || (this.callbacks[mm][xm] = []), this.callbacks[mm][xm].push(Qm), () => this.removeCallback(mm, xm, Qm)
      }
      removeCallback(mm, xm, Qm) {
        const am = this.callbacks?.[mm]?.[xm]?.indexOf(Qm);
        void 0 !== am && -1 !== am && fa(this.callbacks[mm][xm], am)
      }
    }
    class za {
      context;
      state;
      root;
      currentRefId = 0;
      kN;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(mm, xm) {
        this.setState(mm), this.context = xm || new px(mm.constructor)
      }
      setState(mm) {
        this.state = mm, this.root = new qa, this.root.addRef(0, mm)
      }
      decode(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const Xm = void 0 !== this.kN ? [] : null,
          Om = this.root,
          nm = mm.byteLength;
        let gm = Qm.constructor[Km];
        for (this.currentRefId = 0; xm.offset < nm;) {
          if (mm[xm.offset] == am) {
            xm.offset++, Qm[Jm]?.();
            const am = tx.number(mm, xm),
              Xm = Om.refs.get(am);
            Xm ? (Qm = Xm, gm = Qm.constructor[Km], this.currentRefId = am) : (console.error(`"refId" not found: ${am}`, {
              previousRef: Qm,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(mm, xm, nm));
            continue
          } - 1 !== gm(this, mm, xm, Qm, Xm) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(mm, xm, nm))
        }
        return Qm[Jm]?.(), null !== this.resyncVisited && function(mm, xm) {
          mm.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : pQ(mm, mm.state, new Set, xm)
        }(this, Xm), null !== Xm && this.kN?.(Xm), Om.garbageCollectDeletedRefs(), Xm
      }
      decodeResync(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(mm, xm)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(mm, xm, Qm) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const Xm = {
          offset: xm.offset
        };
        for (; xm.offset < Qm && (mm[xm.offset] !== am || (Xm.offset = xm.offset + 1, !this.root.refs.has(tx.number(mm, Xm))));) xm.offset++
      }
      getInstanceType(mm, xm, Qm) {
        let am;
        if (213 === mm[xm.offset]) {
          xm.offset++;
          const Qm = tx.number(mm, xm);
          am = this.context.get(Qm)
        }
        return am || Qm
      }
      createInstanceOfType(mm) {
        return mm.initializeForDecoder()
      }
      removeChildRefs(mm, xm) {
        const Qm = "string" !== typeof mm[Dm],
          am = mm[gm];
        mm.forEach(((Om, nm) => {
          xm?.push({
            ref: mm,
            refId: am,
            op: Xm.DELETE,
            field: nm,
            value: void 0,
            previousValue: Om
          }), Qm && this.root.removeRef(Om[gm])
        }))
      }
    }
    const La = Ta({
        min: Fa.float64(),
        max: Fa.float64(),
        bits: Fa.uint8(),
        mode: Fa.uint8()
      }, "QuantizedDescriptor"),
      Ca = Ta({
        name: Fa.string(),
        type: Fa.string(),
        referencedType: Fa.number(),
        childPrimitive: Fa.string(),
        quantized: Fa.ref(La).optional()
      }, "ReflectionField"),
      Ra = Ta({
        id: Fa.number(),
        extendsId: Fa.number(),
        fields: Fa.array(Ca)
      }, "ReflectionType"),
      Ha = Ta({
        types: Fa.array(Ra),
        rootType: Fa.number()
      }, "Reflection");

    function mX(mm) {
      const xm = mm.root,
        Qm = xm.callbacks,
        am = new WeakMap;
      let Om;

      function nm(mm, Qm) {
        let cm = Qm.instance?.constructor[Symbol.metadata] || mm,
          Km = Qm.instance && "function" === typeof Qm.instance.forEach || mm && !da.is(mm);
        if (cm && !Km) {
          const mm = function(mm, Xm, nm, Ym) {
            return Ym && void 0 !== Qm.instance[Xm] && !am.has(Om) && nm(Qm.instance[Xm], void 0), xm.addCallback(mm[gm], Xm, nm)
          };
          return new Proxy({
            listen: function(xm, Xm) {
              let nm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (Qm.instance) return mm(Qm.instance, xm, Xm, nm);
              {
                let gm = () => {};
                return Qm.onInstanceAvailable(((Qm, Ym) => {
                  gm = mm(Qm, xm, Xm, nm && Ym && !am.has(Om))
                })), () => gm()
              }
            },
            onChange: function(mm) {
              return xm.addCallback(Qm.instance[gm], Xm.REPLACE, mm)
            },
            bindTo: function(mm, am) {
              return am || (am = Object.keys(cm).map((mm => cm[mm].name))), xm.addCallback(Qm.instance[gm], Xm.REPLACE, (() => {
                am.forEach((xm => mm[xm] = Qm.instance[xm]))
              }))
            }
          }, {
            get(mm, xm) {
              const am = cm[cm[xm]];
              if (am) {
                const mm = Qm.instance?.[xm],
                  Xm = am => {
                    const Xm = Ym(Qm.instance).listen(xm, ((mm, xm) => {
                      am(mm, !1), Xm?.()
                    }), !1);
                    void 0 !== mm?.[gm] && am(mm, !0)
                  };
                return nm(am.type, {
                  instance: void 0 !== mm?.[gm] && mm,
                  parentInstance: Qm.instance,
                  onInstanceAvailable: Xm
                })
              }
              return mm[xm]
            },
            has: (mm, xm) => void 0 !== cm[xm],
            set(mm, xm, Qm) {
              throw new Error("not allowed")
            },
            deleteProperty(mm, xm) {
              throw new Error("not allowed")
            }
          })
        } {
          const mm = function(mm, Qm, nm) {
              return nm && mm.forEach(((mm, xm) => Qm(mm, xm))), xm.addCallback(mm[gm], Xm.ADD, ((mm, xm) => {
                am.set(Qm, !0), Om = Qm, Qm(mm, xm), am.delete(Qm), Om = void 0
              }))
            },
            nm = function(mm, Qm) {
              return xm.addCallback(mm[gm], Xm.DELETE, Qm)
            },
            Ym = function(mm, Qm) {
              return xm.addCallback(mm[gm], Xm.REPLACE, Qm)
            };
          return new Proxy({
            hG: function(xm) {
              let Xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (Qm.instance) return mm(Qm.instance, xm, Xm && !am.has(Om));
              if (Qm.onInstanceAvailable) {
                let nm = () => {};
                return Qm.onInstanceAvailable(((Qm, gm) => {
                  nm = mm(Qm, xm, Xm && gm && !am.has(Om))
                })), () => nm()
              }
            },
            rU: function(mm) {
              if (Qm.instance) return nm(Qm.instance, mm);
              if (Qm.onInstanceAvailable) {
                let xm = () => {};
                return Qm.onInstanceAvailable((Qm => {
                  xm = nm(Qm, mm)
                })), () => xm()
              }
            },
            onChange: function(mm) {
              if (Qm.instance) return Ym(Qm.instance, mm);
              if (Qm.onInstanceAvailable) {
                let xm = () => {};
                return Qm.onInstanceAvailable((Qm => {
                  xm = Ym(Qm, mm)
                })), () => xm()
              }
            }
          }, {
            get(mm, xm) {
              if (!mm[xm]) throw new Error(`Can't access '${xm}' through callback proxy. access the instance directly.`);
              return mm[xm]
            },
            has: (mm, xm) => void 0 !== mm[xm],
            set(mm, xm, Qm) {
              throw new Error("not allowed")
            },
            deleteProperty(mm, xm) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function Ym(mm) {
        return nm(void 0, {
          instance: mm
        })
      }
      return mm.kN = function(mm) {
        const xm = new Set;
        for (let am = 0, Om = mm.length; am < Om; am++) {
          const Om = mm[am],
            nm = Om.refId,
            Ym = Om.ref,
            cm = Qm[nm];
          if (cm) {
            if ((Om.op & Xm.DELETE) === Xm.DELETE && da.isSchema(Om.previousValue)) {
              const mm = Qm[Om.previousValue[gm]]?.[Xm.DELETE];
              for (let xm = mm?.length - 1; xm >= 0; xm--) mm[xm]()
            }
            if (da.isSchema(Ym)) {
              if (!xm.has(nm)) {
                const mm = cm?.[Xm.REPLACE];
                for (let xm = mm?.length - 1; xm >= 0; xm--) mm[xm]()
              }
              if (cm.hasOwnProperty(Om.field)) {
                const mm = cm[Om.field];
                for (let xm = mm?.length - 1; xm >= 0; xm--) mm[xm](Om.value, Om.previousValue)
              }
            } else {
              if ((Om.op & Xm.DELETE) === Xm.DELETE) {
                if (void 0 !== Om.previousValue) {
                  const mm = cm[Xm.DELETE];
                  for (let xm = mm?.length - 1; xm >= 0; xm--) mm[xm](Om.previousValue, Om.dynamicIndex ?? Om.field)
                }
                if ((Om.op & Xm.ADD) === Xm.ADD) {
                  const mm = cm[Xm.ADD];
                  for (let xm = mm?.length - 1; xm >= 0; xm--) mm[xm](Om.value, Om.dynamicIndex ?? Om.field)
                }
              } else if ((Om.op & Xm.ADD) === Xm.ADD && Om.previousValue !== Om.value) {
                const mm = cm[Xm.ADD];
                for (let xm = mm?.length - 1; xm >= 0; xm--) mm[xm](Om.value, Om.dynamicIndex ?? Om.field)
              }
              if (Om.value !== Om.previousValue && (void 0 !== Om.value || void 0 !== Om.previousValue)) {
                const mm = cm[Xm.REPLACE];
                for (let xm = mm?.length - 1; xm >= 0; xm--) mm[xm](Om.value, Om.dynamicIndex ?? Om.field)
              }
            }
            xm.add(nm)
          }
        }
      }, Ym
    }

    function xX(mm, xm) {
      mm.kN = xm
    }
    Ha.encode = function(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const Qm = mm.context,
        am = new Ha,
        Xm = new ia(am),
        Om = Qm.schemas.get(mm.state.constructor);
      Om > 0 && (am.rootType = Om);
      const nm = new Set,
        gm = {},
        Ym = mm => {
          if (void 0 === mm.extendsId || nm.has(mm.extendsId)) {
            nm.add(mm.id), am.types.push(mm);
            const xm = gm[mm.id];
            void 0 !== xm && (delete gm[mm.id], xm.forEach((mm => Ym(mm))))
          } else void 0 === gm[mm.extendsId] && (gm[mm.extendsId] = []), gm[mm.extendsId].push(mm)
        };
      Qm.schemas.forEach(((mm, xm) => {
        const am = new Ra;
        am.id = Number(mm);
        const Xm = Object.getPrototypeOf(xm);
        Xm !== da && (am.extendsId = Qm.schemas.get(Xm));
        const Om = xm[Symbol.metadata];
        if (Om !== Xm[Symbol.metadata]) {
          const mm = Om[Tm] ?? -1;
          for (let xm = 0; xm <= mm; xm++) {
            const mm = Om[xm];
            if (void 0 === mm) continue;
            const Xm = mm.name;
            if (!Object.prototype.hasOwnProperty.call(Om, Xm)) continue;
            const nm = new Ca;
            let gm;
            if (nm.name = Xm, "string" === typeof mm.type) gm = mm.type;
            else if (wx(mm.type)) {
              const xm = mm.type.quantized;
              gm = "quantized";
              const Qm = new La;
              Qm.min = xm.min, Qm.max = xm.max, Qm.bits = xm.bits, Qm.mode = xm.wrap ? 1 : 0, nm.quantized = Qm
            } else {
              let xm;
              da.is(mm.type) ? (gm = "ref", xm = mm.type) : (gm = Object.keys(mm.type)[0], "string" === typeof mm.type[gm] ? nm.childPrimitive = mm.type[gm] : xm = mm.type[gm]), nm.referencedType = xm ? Qm.getTypeId(xm) : -1
            }
            nm.type = gm, am.fields.push(nm)
          }
        }
        Ym(am)
      }));
      for (const cm in gm) gm[cm].forEach((mm => am.types.push(mm)));
      return Xm.encodeAll(xm).slice(0, xm.offset)
    }, Ha.decode = function(mm, xm) {
      const Qm = new Ha;
      new za(Qm).decode(mm, xm);
      const am = new px;
      Qm.types.forEach((mm => {
        const xm = am.get(mm.extendsId) ?? da,
          Qm = class extends xm {};
        px.register(Qm), am.add(Qm, mm.id)
      }), {});
      Qm.types.forEach((mm => {
        const xm = am.get(mm.id),
          Xm = zx.initialize(xm),
          Om = [];
        let nm = mm;
        do {
          Om.push(nm), nm = Qm.types.find((mm => mm.id === nm.extendsId))
        } while (nm);
        let gm = 0;
        Om.reverse().forEach((mm => {
          ((mm, xm, Qm) => {
            xm.fields.forEach(((xm, Xm) => {
              const Om = Qm + Xm;
              if (void 0 !== xm.quantized) {
                const Qm = xm.quantized;
                zx.addField(mm, Om, xm.name, {
                  quantized: Nx({
                    min: Qm.min,
                    max: Qm.max,
                    bits: Qm.bits,
                    mode: 1 === Qm.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== xm.referencedType) {
                const Qm = xm.type,
                  Xm = am.get(xm.referencedType) ?? xm.childPrimitive;
                "ref" === Qm ? zx.addField(mm, Om, xm.name, Xm) : zx.addField(mm, Om, xm.name, {
                  [Qm]: Xm
                })
              } else zx.addField(mm, Om, xm.name, xm.type)
            }))
          })(Xm, mm, gm), gm += mm.fields.length
        }))
      }));
      const Xm = new(am.get(Qm.rootType || 0));
      return new za(Xm, am)
    }, Ha.makeEncodable = function(mm) {
      const xm = mm[Symbol.metadata];
      if (!xm) return mm;
      const Qm = xm[Tm];
      if (void 0 === Qm) return mm;
      for (let am = 0; am <= Qm; am++) {
        const Qm = xm[am];
        Qm && zx.defineField(mm, xm, am, Qm.name, Qm.type)
      }
      return Object.prototype.hasOwnProperty.call(mm, om) && delete mm[om], mm
    };
    class QX {
      Qy;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(mm) {
        this.Qy = mm, this.Qy.kN = this.kN.bind(this)
      }
      get callbacks() {
        return this.Qy.root.callbacks
      }
      get state() {
        return this.Qy.state
      }
      addCallback(mm, xm, Qm) {
        return this.Qy.root.addCallback(mm, xm, Qm)
      }
      addCallbackOrWaitCollectionAvailable(mm, xm, Qm, am) {
        let Om = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          nm = () => {};
        const Ym = () => nm(),
          cm = mm[xm];
        if (cm && void 0 !== cm[gm]) return Om = Om && !1 === this.isTriggering, Qm === Xm.ADD && Om && cm.forEach(((mm, xm) => {
          am(mm, xm)
        })), this.addCallback(cm[gm], Qm, am);
        {
          let Xm;
          return Xm = this.addCallback(mm[gm], xm, ((mm, xm) => {
            null !== mm && void 0 !== mm && (Xm(), nm = this.addCallback(mm[gm], Qm, am))
          })), nm = Xm, Ym
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(mm, xm, Qm) {
        let am = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        am = am && !1 === this.isTriggering;
        const Xm = mm[xm];
        return am && null !== Xm && void 0 !== Xm && Qm(Xm, void 0), this.addCallback(mm[gm], xm, Qm)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const mm = arguments.length <= 0 ? void 0 : arguments[0],
            xm = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(mm[gm], Xm.REPLACE, xm)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Xm.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Xm.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      hG() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Xm.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Xm.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      rU() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Xm.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Xm.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(mm, xm, Qm) {
        let am = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Om = mm.constructor[Symbol.metadata];
        Qm || (Qm = Object.keys(Om).filter((mm => !isNaN(Number(mm)))).map((mm => Om[mm].name)));
        const nm = () => {
          for (const am of Qm) {
            const Qm = mm[am];
            void 0 !== Qm && (xm[am] = Qm)
          }
        };
        return am && nm(), this.addCallback(mm[gm], Xm.REPLACE, nm)
      }
      kN(mm) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let xm = 0, Qm = mm.length; xm < Qm; xm++) {
          const Qm = mm[xm],
            am = Qm.refId,
            Om = Qm.ref,
            nm = this.callbacks[am];
          if (nm) {
            if ((Qm.op & Xm.DELETE) === Xm.DELETE && da.isSchema(Qm.previousValue)) {
              const mm = Qm.previousValue[gm],
                xm = this.callbacks[mm]?.[Xm.DELETE];
              if (xm)
                for (let Qm = xm.length - 1; Qm >= 0; Qm--) try {
                  xm[Qm]()
                } catch (nX) {
                  console.error(nX)
                }
            }
            if (da.isSchema(Om)) {
              if (!this.uniqueRefIds.has(am)) {
                const mm = nm[Xm.REPLACE];
                if (mm)
                  for (let xm = mm.length - 1; xm >= 0; xm--) try {
                    mm[xm]()
                  } catch (nX) {
                    console.error(nX)
                  }
              }
              const mm = nm[Qm.field];
              if (mm)
                for (let xm = mm.length - 1; xm >= 0; xm--) try {
                  mm[xm](Qm.value, Qm.previousValue)
                } catch (nX) {
                  console.error(nX)
                }
            } else {
              const mm = Qm.dynamicIndex ?? Qm.field;
              if ((Qm.op & Xm.DELETE) === Xm.DELETE) {
                if (void 0 !== Qm.previousValue) {
                  const xm = nm[Xm.DELETE];
                  if (xm)
                    for (let am = xm.length - 1; am >= 0; am--) try {
                      xm[am](Qm.previousValue, mm)
                    } catch (nX) {
                      console.error(nX)
                    }
                }
                if ((Qm.op & Xm.ADD) === Xm.ADD) {
                  const xm = nm[Xm.ADD];
                  if (xm)
                    for (let am = xm.length - 1; am >= 0; am--) try {
                      xm[am](Qm.value, mm)
                    } catch (nX) {
                      console.error(nX)
                    }
                }
              } else if ((Qm.op & Xm.ADD) === Xm.ADD && Qm.previousValue !== Qm.value) {
                const xm = nm[Xm.ADD];
                if (xm)
                  for (let am = xm.length - 1; am >= 0; am--) try {
                    xm[am](Qm.value, mm)
                  } catch (nX) {
                    console.error(nX)
                  }
              }
              if (Qm.value !== Qm.previousValue) {
                const xm = nm[Xm.REPLACE];
                if (xm)
                  for (let am = xm.length - 1; am >= 0; am--) try {
                    xm[am](mm, Qm.value)
                  } catch (nX) {
                    console.error(nX)
                  }
              }
            }
            this.uniqueRefIds.add(am)
          }
        }
        this.isTriggering = !1
      }
    }
    const aX = {
      get(mm) {
        if (mm instanceof za) return new QX(mm);
        if ("Qy" in mm.jV) return new QX(mm.jV.Qy);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(mm) {
        if (mm instanceof za) return mX(mm);
        if ("Qy" in mm.jV) return mX(mm.jV.Qy);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (mm, xm) => xX(mm, xm)
    };
    class XX {
      _free = [];
      _factory;
      _maxSize;
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = mm, this._maxSize = xm.maxSize ?? 1 / 0;
        const Qm = xm.preallocate ?? 0;
        for (let am = 0; am < Qm; am++) this._free.push(mm())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(mm) {
        da.reset(mm), this._free.length < this._maxSize && this._free.push(mm)
      }
      get size() {
        return this._free.length
      }
    }

    function OX(mm) {
      return new XX((() => new mm), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    Zx("map", {
      constructor: Oa
    }), Zx("array", {
      constructor: aa
    }), Zx("set", {
      constructor: ga
    }), Zx("collection", {
      constructor: na
    })
  },
  13979: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      __addDisposableResource: () => wm,
      __assign: () => Om,
      __asyncDelegator: () => Sm,
      __asyncGenerator: () => om,
      __asyncValues: () => Tm,
      __await: () => km,
      __awaiter: () => bm,
      __classPrivateFieldGet: () => hm,
      __classPrivateFieldIn: () => Nm,
      __classPrivateFieldSet: () => Um,
      __createBinding: () => Dm,
      __decorate: () => gm,
      __disposeResources: () => Em,
      __esDecorate: () => cm,
      __exportStar: () => um,
      __extends: () => Xm,
      __generator: () => Vm,
      __importDefault: () => fm,
      __importStar: () => Gm,
      __makeTemplateObject: () => rm,
      __metadata: () => Fm,
      __param: () => Ym,
      __propKey: () => ym,
      __read: () => tm,
      __rest: () => nm,
      __rewriteRelativeImportExtension: () => Bm,
      __runInitializers: () => Km,
      __setFunctionName: () => em,
      __spread: () => Jm,
      __spreadArray: () => Zm,
      __spreadArrays: () => Am,
      __values: () => Pm,
      default: () => pm
    });
    var am = function(mm, xm) {
      return am = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(mm, xm) {
        mm.__proto__ = xm
      } || function(mm, xm) {
        for (var Qm in xm) Object.prototype.hasOwnProperty.call(xm, Qm) && (mm[Qm] = xm[Qm])
      }, am(mm, xm)
    };

    function Xm(mm, xm) {
      if ("function" !== typeof xm && null !== xm) throw new TypeError("Class extends value " + String(xm) + " is not a constructor or null");

      function Qm() {
        this.constructor = mm
      }
      am(mm, xm), mm.prototype = null === xm ? Object.create(xm) : (Qm.prototype = xm.prototype, new Qm)
    }
    var Om = function() {
      return Om = Object.assign || function(mm) {
        for (var xm, Qm = 1, am = arguments.length; Qm < am; Qm++)
          for (var Xm in xm = arguments[Qm]) Object.prototype.hasOwnProperty.call(xm, Xm) && (mm[Xm] = xm[Xm]);
        return mm
      }, Om.apply(this, arguments)
    };

    function nm(mm, xm) {
      var Qm = {};
      for (var am in mm) Object.prototype.hasOwnProperty.call(mm, am) && xm.indexOf(am) < 0 && (Qm[am] = mm[am]);
      if (null != mm && "function" === typeof Object.getOwnPropertySymbols) {
        var Xm = 0;
        for (am = Object.getOwnPropertySymbols(mm); Xm < am.length; Xm++) xm.indexOf(am[Xm]) < 0 && Object.prototype.propertyIsEnumerable.call(mm, am[Xm]) && (Qm[am[Xm]] = mm[am[Xm]])
      }
      return Qm
    }

    function gm(mm, xm, Qm, am) {
      var Xm, Om = arguments.length,
        nm = Om < 3 ? xm : null === am ? am = Object.getOwnPropertyDescriptor(xm, Qm) : am;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) nm = Reflect.decorate(mm, xm, Qm, am);
      else
        for (var gm = mm.length - 1; gm >= 0; gm--)(Xm = mm[gm]) && (nm = (Om < 3 ? Xm(nm) : Om > 3 ? Xm(xm, Qm, nm) : Xm(xm, Qm)) || nm);
      return Om > 3 && nm && Object.defineProperty(xm, Qm, nm), nm
    }

    function Ym(mm, xm) {
      return function(Qm, am) {
        xm(Qm, am, mm)
      }
    }

    function cm(mm, xm, Qm, am, Xm, Om) {
      function nm(mm) {
        if (void 0 !== mm && "function" !== typeof mm) throw new TypeError("Function expected");
        return mm
      }
      for (var gm, Ym = am.kind, cm = "getter" === Ym ? "get" : "setter" === Ym ? "set" : "value", Km = !xm && mm ? am.static ? mm : mm.prototype : null, ym = xm || (Km ? Object.getOwnPropertyDescriptor(Km, am.name) : {}), em = !1, Fm = Qm.length - 1; Fm >= 0; Fm--) {
        var bm = {};
        for (var Vm in am) bm[Vm] = "access" === Vm ? {} : am[Vm];
        for (var Vm in am.access) bm.access[Vm] = am.access[Vm];
        bm.addInitializer = function(mm) {
          if (em) throw new TypeError("Cannot add initializers after decoration has completed");
          Om.push(nm(mm || null))
        };
        var Dm = (0, Qm[Fm])("accessor" === Ym ? {
          get: ym.get,
          set: ym.set
        } : ym[cm], bm);
        if ("accessor" === Ym) {
          if (void 0 === Dm) continue;
          if (null === Dm || "object" !== typeof Dm) throw new TypeError("Object expected");
          (gm = nm(Dm.get)) && (ym.get = gm), (gm = nm(Dm.set)) && (ym.set = gm), (gm = nm(Dm.init)) && Xm.unshift(gm)
        } else(gm = nm(Dm)) && ("field" === Ym ? Xm.unshift(gm) : ym[cm] = gm)
      }
      Km && Object.defineProperty(Km, am.name, ym), em = !0
    }

    function Km(mm, xm, Qm) {
      for (var am = arguments.length > 2, Xm = 0; Xm < xm.length; Xm++) Qm = am ? xm[Xm].call(mm, Qm) : xm[Xm].call(mm);
      return am ? Qm : void 0
    }

    function ym(mm) {
      return "symbol" === typeof mm ? mm : "".concat(mm)
    }

    function em(mm, xm, Qm) {
      return "symbol" === typeof xm && (xm = xm.description ? "[".concat(xm.description, "]") : ""), Object.defineProperty(mm, "name", {
        configurable: !0,
        value: Qm ? "".concat(Qm, " ", xm) : xm
      })
    }

    function Fm(mm, xm) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(mm, xm)
    }

    function bm(mm, xm, Qm, am) {
      return new(Qm || (Qm = Promise))((function(Xm, Om) {
        function nm(mm) {
          try {
            Ym(am.next(mm))
          } catch (xm) {
            Om(xm)
          }
        }

        function gm(mm) {
          try {
            Ym(am.throw(mm))
          } catch (xm) {
            Om(xm)
          }
        }

        function Ym(mm) {
          var xm;
          mm.done ? Xm(mm.value) : (xm = mm.value, xm instanceof Qm ? xm : new Qm((function(mm) {
            mm(xm)
          }))).then(nm, gm)
        }
        Ym((am = am.apply(mm, xm || [])).next())
      }))
    }

    function Vm(mm, xm) {
      var Qm, am, Xm, Om = {
          label: 0,
          sent: function() {
            if (1 & Xm[0]) throw Xm[1];
            return Xm[1]
          },
          trys: [],
          ops: []
        },
        nm = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return nm.next = gm(0), nm.throw = gm(1), nm.return = gm(2), "function" === typeof Symbol && (nm[Symbol.iterator] = function() {
        return this
      }), nm;

      function gm(gm) {
        return function(Ym) {
          return function(gm) {
            if (Qm) throw new TypeError("Generator is already executing.");
            for (; nm && (nm = 0, gm[0] && (Om = 0)), Om;) try {
              if (Qm = 1, am && (Xm = 2 & gm[0] ? am.return : gm[0] ? am.throw || ((Xm = am.return) && Xm.call(am), 0) : am.next) && !(Xm = Xm.call(am, gm[1])).done) return Xm;
              switch (am = 0, Xm && (gm = [2 & gm[0], Xm.value]), gm[0]) {
                case 0:
                case 1:
                  Xm = gm;
                  break;
                case 4:
                  return Om.label++, {
                    value: gm[1],
                    done: !1
                  };
                case 5:
                  Om.label++, am = gm[1], gm = [0];
                  continue;
                case 7:
                  gm = Om.ops.pop(), Om.trys.pop();
                  continue;
                default:
                  if (!(Xm = (Xm = Om.trys).length > 0 && Xm[Xm.length - 1]) && (6 === gm[0] || 2 === gm[0])) {
                    Om = 0;
                    continue
                  }
                  if (3 === gm[0] && (!Xm || gm[1] > Xm[0] && gm[1] < Xm[3])) {
                    Om.label = gm[1];
                    break
                  }
                  if (6 === gm[0] && Om.label < Xm[1]) {
                    Om.label = Xm[1], Xm = gm;
                    break
                  }
                  if (Xm && Om.label < Xm[2]) {
                    Om.label = Xm[2], Om.ops.push(gm);
                    break
                  }
                  Xm[2] && Om.ops.pop(), Om.trys.pop();
                  continue
              }
              gm = xm.call(mm, Om)
            } catch (Ym) {
              gm = [6, Ym], am = 0
            } finally {
              Qm = Xm = 0
            }
            if (5 & gm[0]) throw gm[1];
            return {
              value: gm[0] ? gm[1] : void 0,
              done: !0
            }
          }([gm, Ym])
        }
      }
    }
    var Dm = Object.create ? function(mm, xm, Qm, am) {
      void 0 === am && (am = Qm);
      var Xm = Object.getOwnPropertyDescriptor(xm, Qm);
      Xm && !("get" in Xm ? !xm.__esModule : Xm.writable || Xm.configurable) || (Xm = {
        enumerable: !0,
        get: function() {
          return xm[Qm]
        }
      }), Object.defineProperty(mm, am, Xm)
    } : function(mm, xm, Qm, am) {
      void 0 === am && (am = Qm), mm[am] = xm[Qm]
    };

    function um(mm, xm) {
      for (var Qm in mm) "default" === Qm || Object.prototype.hasOwnProperty.call(xm, Qm) || Dm(xm, mm, Qm)
    }

    function Pm(mm) {
      var xm = "function" === typeof Symbol && Symbol.iterator,
        Qm = xm && mm[xm],
        am = 0;
      if (Qm) return Qm.call(mm);
      if (mm && "number" === typeof mm.length) return {
        next: function() {
          return mm && am >= mm.length && (mm = void 0), {
            value: mm && mm[am++],
            done: !mm
          }
        }
      };
      throw new TypeError(xm ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function tm(mm, xm) {
      var Qm = "function" === typeof Symbol && mm[Symbol.iterator];
      if (!Qm) return mm;
      var am, Xm, Om = Qm.call(mm),
        nm = [];
      try {
        for (;
          (void 0 === xm || xm-- > 0) && !(am = Om.next()).done;) nm.push(am.value)
      } catch (gm) {
        Xm = {
          error: gm
        }
      } finally {
        try {
          am && !am.done && (Qm = Om.return) && Qm.call(Om)
        } finally {
          if (Xm) throw Xm.error
        }
      }
      return nm
    }

    function Jm() {
      for (var mm = [], xm = 0; xm < arguments.length; xm++) mm = mm.concat(tm(arguments[xm]));
      return mm
    }

    function Am() {
      for (var mm = 0, xm = 0, Qm = arguments.length; xm < Qm; xm++) mm += arguments[xm].length;
      var am = Array(mm),
        Xm = 0;
      for (xm = 0; xm < Qm; xm++)
        for (var Om = arguments[xm], nm = 0, gm = Om.length; nm < gm; nm++, Xm++) am[Xm] = Om[nm];
      return am
    }

    function Zm(mm, xm, Qm) {
      if (Qm || 2 === arguments.length)
        for (var am, Xm = 0, Om = xm.length; Xm < Om; Xm++) !am && Xm in xm || (am || (am = Array.prototype.slice.call(xm, 0, Xm)), am[Xm] = xm[Xm]);
      return mm.concat(am || Array.prototype.slice.call(xm))
    }

    function km(mm) {
      return this instanceof km ? (this.v = mm, this) : new km(mm)
    }

    function om(mm, xm, Qm) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var am, Xm = Qm.apply(mm, xm || []),
        Om = [];
      return am = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), nm("next"), nm("throw"), nm("return", (function(mm) {
        return function(xm) {
          return Promise.resolve(xm).then(mm, cm)
        }
      })), am[Symbol.asyncIterator] = function() {
        return this
      }, am;

      function nm(mm, xm) {
        Xm[mm] && (am[mm] = function(xm) {
          return new Promise((function(Qm, am) {
            Om.push([mm, xm, Qm, am]) > 1 || gm(mm, xm)
          }))
        }, xm && (am[mm] = xm(am[mm])))
      }

      function gm(mm, xm) {
        try {
          (Qm = Xm[mm](xm)).value instanceof km ? Promise.resolve(Qm.value.v).then(Ym, cm) : Km(Om[0][2], Qm)
        } catch (am) {
          Km(Om[0][3], am)
        }
        var Qm
      }

      function Ym(mm) {
        gm("next", mm)
      }

      function cm(mm) {
        gm("throw", mm)
      }

      function Km(mm, xm) {
        mm(xm), Om.shift(), Om.length && gm(Om[0][0], Om[0][1])
      }
    }

    function Sm(mm) {
      var xm, Qm;
      return xm = {}, am("next"), am("throw", (function(mm) {
        throw mm
      })), am("return"), xm[Symbol.iterator] = function() {
        return this
      }, xm;

      function am(am, Xm) {
        xm[am] = mm[am] ? function(xm) {
          return (Qm = !Qm) ? {
            value: km(mm[am](xm)),
            done: !1
          } : Xm ? Xm(xm) : xm
        } : Xm
      }
    }

    function Tm(mm) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var xm, Qm = mm[Symbol.asyncIterator];
      return Qm ? Qm.call(mm) : (mm = Pm(mm), xm = {}, am("next"), am("throw"), am("return"), xm[Symbol.asyncIterator] = function() {
        return this
      }, xm);

      function am(Qm) {
        xm[Qm] = mm[Qm] && function(xm) {
          return new Promise((function(am, Xm) {
            (function(mm, xm, Qm, am) {
              Promise.resolve(am).then((function(xm) {
                mm({
                  value: xm,
                  done: Qm
                })
              }), xm)
            })(am, Xm, (xm = mm[Qm](xm)).done, xm.value)
          }))
        }
      }
    }

    function rm(mm, xm) {
      return Object.defineProperty ? Object.defineProperty(mm, "raw", {
        value: xm
      }) : mm.raw = xm, mm
    }
    var dm = Object.create ? function(mm, xm) {
        Object.defineProperty(mm, "default", {
          enumerable: !0,
          value: xm
        })
      } : function(mm, xm) {
        mm.default = xm
      },
      sm = function(mm) {
        return sm = Object.getOwnPropertyNames || function(mm) {
          var xm = [];
          for (var Qm in mm) Object.prototype.hasOwnProperty.call(mm, Qm) && (xm[xm.length] = Qm);
          return xm
        }, sm(mm)
      };

    function Gm(mm) {
      if (mm && mm.__esModule) return mm;
      var xm = {};
      if (null != mm)
        for (var Qm = sm(mm), am = 0; am < Qm.length; am++) "default" !== Qm[am] && Dm(xm, mm, Qm[am]);
      return dm(xm, mm), xm
    }

    function fm(mm) {
      return mm && mm.__esModule ? mm : {
        default: mm
      }
    }

    function hm(mm, xm, Qm, am) {
      if ("a" === Qm && !am) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof xm ? mm !== xm || !am : !xm.has(mm)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === Qm ? am : "a" === Qm ? am.call(mm) : am ? am.value : xm.get(mm)
    }

    function Um(mm, xm, Qm, am, Xm) {
      if ("m" === am) throw new TypeError("Private method is not writable");
      if ("a" === am && !Xm) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof xm ? mm !== xm || !Xm : !xm.has(mm)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === am ? Xm.call(mm, Qm) : Xm ? Xm.value = Qm : xm.set(mm, Qm), Qm
    }

    function Nm(mm, xm) {
      if (null === xm || "object" !== typeof xm && "function" !== typeof xm) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof mm ? xm === mm : mm.has(xm)
    }

    function wm(mm, xm, Qm) {
      if (null !== xm && void 0 !== xm) {
        if ("object" !== typeof xm && "function" !== typeof xm) throw new TypeError("Object expected.");
        var am, Xm;
        if (Qm) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          am = xm[Symbol.asyncDispose]
        }
        if (void 0 === am) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          am = xm[Symbol.dispose], Qm && (Xm = am)
        }
        if ("function" !== typeof am) throw new TypeError("Object not disposable.");
        Xm && (am = function() {
          try {
            Xm.call(this)
          } catch (mm) {
            return Promise.reject(mm)
          }
        }), mm.stack.push({
          value: xm,
          dispose: am,
          async: Qm
        })
      } else Qm && mm.stack.push({
        async: !0
      });
      return xm
    }
    var Im = "function" === typeof SuppressedError ? SuppressedError : function(mm, xm, Qm) {
      var am = new Error(Qm);
      return am.name = "SuppressedError", am.error = mm, am.suppressed = xm, am
    };

    function Em(mm) {
      function xm(xm) {
        mm.error = mm.hasError ? new Im(xm, mm.error, "An error was suppressed during disposal.") : xm, mm.hasError = !0
      }
      var Qm, am = 0;
      return function Xm() {
        for (; Qm = mm.stack.pop();) try {
          if (!Qm.async && 1 === am) return am = 0, mm.stack.push(Qm), Promise.resolve().then(Xm);
          if (Qm.dispose) {
            var Om = Qm.dispose.call(Qm.value);
            if (Qm.async) return am |= 2, Promise.resolve(Om).then(Xm, (function(mm) {
              return xm(mm), Xm()
            }))
          } else am |= 1
        } catch (nm) {
          xm(nm)
        }
        if (1 === am) return mm.hasError ? Promise.reject(mm.error) : Promise.resolve();
        if (mm.hasError) throw mm.error
      }()
    }

    function Bm(mm, xm) {
      return "string" === typeof mm && /^\.\.?\//.test(mm) ? mm.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(mm, Qm, am, Xm, Om) {
        return Qm ? xm ? ".jsx" : ".js" : !am || Xm && Om ? am + Xm + "." + Om.toLowerCase() + "js" : mm
      })) : mm
    }
    const pm = {
      __extends: Xm,
      __assign: Om,
      __rest: nm,
      __decorate: gm,
      __param: Ym,
      __esDecorate: cm,
      __runInitializers: Km,
      __propKey: ym,
      __setFunctionName: em,
      __metadata: Fm,
      __awaiter: bm,
      __generator: Vm,
      __createBinding: Dm,
      __exportStar: um,
      __values: Pm,
      __read: tm,
      __spread: Jm,
      __spreadArrays: Am,
      __spreadArray: Zm,
      __await: km,
      __asyncGenerator: om,
      __asyncDelegator: Sm,
      __asyncValues: Tm,
      __makeTemplateObject: rm,
      __importStar: Gm,
      __importDefault: fm,
      __classPrivateFieldGet: hm,
      __classPrivateFieldSet: Um,
      __classPrivateFieldIn: Nm,
      __addDisposableResource: wm,
      __disposeResources: Em,
      __rewriteRelativeImportExtension: Bm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);