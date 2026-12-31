export const id = 266;
export const ids = [266];
export const modules = {
  14370: (UU, pU) => {
    pU.discordURLBuilder = function(UU) {
      var pU;
      const aU = (null === (pU = null === window || void 0 === window ? void 0 : window.location) || void 0 === pU ? void 0 : pU.hostname) || "localhost",
        EU = UU.hostname.split("."),
        cU = !UU.hostname.includes("trycloudflare.com") && !UU.hostname.includes("discordsays.com") && EU.length > 2 ? `/${EU[0]}` : "";
      return UU.pathname.startsWith("/.proxy") ? `${UU.protocol}//${aU}${cU}${UU.pathname}${UU.search}` : `${UU.protocol}//${aU}/.proxy/colyseus${cU}${UU.pathname}${UU.search}`
    }
  },
  14360: (UU, pU, aU) => {
    var EU, cU, XU, dU, HU = aU(14258),
      sU = aU(14362),
      hU = aU(14315);
    EU = new WeakMap, cU = new WeakMap, XU = new WeakMap, dU = new WeakMap, pU.Auth = class {
      constructor(UU) {
        this.http = UU, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, EU.set(this, !1), cU.set(this, void 0), XU.set(this, void 0), dU.set(this, hU.createNanoEvents()), sU.getItem(this.settings.key, (UU => this.token = UU))
      }
      set token(UU) {
        this.http.authToken = UU
      }
      get token() {
        return this.http.authToken
      }
      onChange(UU) {
        const pU = HU.__classPrivateFieldGet(this, dU, "f").on("change", UU);
        return HU.__classPrivateFieldGet(this, EU, "f") || HU.__classPrivateFieldSet(this, cU, new Promise(((UU, pU) => {
          this.getUserData().then((UU => {
            this.emitChange(Object.assign(Object.assign({}, UU), {
              token: this.token
            }))
          })).catch((UU => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            UU()
          }))
        })), "f"), HU.__classPrivateFieldSet(this, EU, !0, "f"), pU
      }
      getUserData() {
        return HU.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(UU, pU, aU) {
        return HU.__awaiter(this, void 0, void 0, (function*() {
          const EU = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: UU,
              password: pU,
              options: aU
            }
          })).data;
          return this.emitChange(EU), EU
        }))
      }
      signInWithEmailAndPassword(UU, pU) {
        return HU.__awaiter(this, void 0, void 0, (function*() {
          const aU = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: UU,
              password: pU
            }
          })).data;
          return this.emitChange(aU), aU
        }))
      }
      signInAnonymously(UU) {
        return HU.__awaiter(this, void 0, void 0, (function*() {
          const pU = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: UU
            }
          })).data;
          return this.emitChange(pU), pU
        }))
      }
      sendPasswordResetEmail(UU) {
        return HU.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: UU
            }
          })).data
        }))
      }
      signInWithProvider(UU) {
        return HU.__awaiter(this, arguments, void 0, (function*(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((aU, EU) => {
            const cU = pU.width || 480,
              dU = pU.height || 768,
              sU = this.token ? `?token=${this.token}` : "",
              hU = `Login with ${UU[0].toUpperCase()+UU.substring(1)}`,
              DU = this.http.client.getHttpEndpoint(`${pU.prefix||`${this.settings.path}/provider`}/${UU}${sU}`),
              vU = screen.width / 2 - cU / 2,
              AU = screen.height / 2 - dU / 2;
            HU.__classPrivateFieldSet(this, XU, window.open(DU, hU, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + cU + ", height=" + dU + ", top=" + AU + ", left=" + vU), "f");
            const nU = UU => {
                void 0 === UU.data.user && void 0 === UU.data.token || (clearInterval(MU), HU.__classPrivateFieldGet(this, XU, "f").close(), HU.__classPrivateFieldSet(this, XU, void 0, "f"), window.removeEventListener("message", nU), void 0 !== UU.data.error ? EU(UU.data.error) : (aU(UU.data), this.emitChange(UU.data)))
              },
              MU = setInterval((() => {
                HU.__classPrivateFieldGet(this, XU, "f") && !HU.__classPrivateFieldGet(this, XU, "f").closed || (HU.__classPrivateFieldSet(this, XU, void 0, "f"), EU("Fp"), window.removeEventListener("message", nU))
              }), 200);
            window.addEventListener("message", nU)
          }))
        }))
      }
      signOut() {
        return HU.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(UU) {
        void 0 !== UU.token && (this.token = UU.token, null === UU.token ? sU.removeItem(this.settings.key) : sU.setItem(this.settings.key, UU.token)), HU.__classPrivateFieldGet(this, dU, "f").emit("change", UU)
      }
    }
  },
  14250: (UU, pU, aU) => {
    var EU, cU = aU(14258),
      XU = aU(14261),
      dU = aU(14264),
      HU = aU(14342),
      sU = aU(14360),
      hU = aU(14370);
    class DU extends Error {
      constructor(UU, pU) {
        super(UU), this.code = pU, this.name = "MatchMakeError", Object.setPrototypeOf(this, DU.prototype)
      }
    }
    const vU = "undefined" !== typeof window && "undefined" !== typeof(null === (EU = null === window || void 0 === window ? void 0 : window.location) || void 0 === EU ? void 0 : EU.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class AU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vU,
          pU = arguments.length > 1 ? arguments[1] : void 0;
        var aU, EU;
        if ("string" === typeof UU) {
          const pU = UU.startsWith("/") ? new URL(UU, vU) : new URL(UU),
            aU = "https:" === pU.protocol || "wss:" === pU.protocol,
            EU = Number(pU.port || (aU ? 443 : 80));
          this.settings = {
            hostname: pU.hostname,
            pathname: pU.pathname,
            port: EU,
            secure: aU,
            searchParams: pU.searchParams.toString() || void 0
          }
        } else void 0 === UU.port && (UU.port = UU.secure ? 443 : 80), void 0 === UU.pathname && (UU.pathname = ""), this.settings = UU;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new HU.HTTP(this, (null === pU || void 0 === pU ? void 0 : pU.headers) || {}), this.auth = new sU.Auth(this.http), this.urlBuilder = null === pU || void 0 === pU ? void 0 : pU.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (EU = null === (aU = null === window || void 0 === window ? void 0 : window.location) || void 0 === aU ? void 0 : aU.hostname) || void 0 === EU ? void 0 : EU.includes("discordsays.com")) && (this.urlBuilder = hU.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(UU) {
        return cU.__awaiter(this, arguments, void 0, (function*(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            aU = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", UU, pU, aU)
        }))
      }
      create(UU) {
        return cU.__awaiter(this, arguments, void 0, (function*(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            aU = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", UU, pU, aU)
        }))
      }
      join(UU) {
        return cU.__awaiter(this, arguments, void 0, (function*(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            aU = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", UU, pU, aU)
        }))
      }
      joinById(UU) {
        return cU.__awaiter(this, arguments, void 0, (function*(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            aU = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", UU, pU, aU)
        }))
      }
      reconnect(UU, pU) {
        return cU.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof UU && "string" === typeof pU) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [aU, EU] = UU.split(":");
          if (!aU || !EU) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", aU, {
            reconnectionToken: EU
          }, pU)
        }))
      }
      consumeSeatReservation(UU, pU, aU) {
        return cU.__awaiter(this, void 0, void 0, (function*() {
          const EU = this.createRoom(UU.room.name, pU);
          EU.roomId = UU.room.roomId, EU.sessionId = UU.sessionId;
          const dU = {
            sessionId: EU.sessionId
          };
          UU.reconnectionToken && (dU.reconnectionToken = UU.reconnectionToken);
          const HU = aU || EU;
          return EU.connect(this.buildEndpoint(UU.room, dU, UU.protocol), UU.devMode && (() => cU.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${EU.roomId}'...`);
            let aU = 0;
            const XU = () => cU.__awaiter(this, void 0, void 0, (function*() {
              aU++;
              try {
                yield this.consumeSeatReservation(UU, pU, HU), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${EU.roomId}'`)
              } catch (cU) {
                aU < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${aU} out of 8)`), setTimeout(XU, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(XU, 2e3)
          }))), HU, UU, this.http.headers), new Promise(((UU, pU) => {
            const aU = (UU, aU) => pU(new XU.ServerError(UU, aU));
            HU.onError.once(aU), HU.onJoin.once((() => {
              HU.onError.remove(aU), setTimeout((() => {
                try {
                  const UU = [24, 41, 206, 74, 144, 44, 15, 221, 210, 34, 139, 201, 74, 254, 180, 226, 58, 154, 176, 228];
                  UU && HU.Mq(128, new Uint8Array(UU))
                } catch {}
              }), 3e3), UU(HU)
            }))
          }))
        }))
      }
      createMatchMakeRequest(UU, pU) {
        return cU.__awaiter(this, arguments, void 0, (function*(UU, pU) {
          let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            EU = arguments.length > 3 ? arguments[3] : void 0,
            cU = arguments.length > 4 ? arguments[4] : void 0;
          const XU = (yield this.http.post(`matchmake/${UU}/${pU}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(aU)
          })).data;
          if (XU.error) throw new DU(XU.error, XU.code);
          return "reconnect" === UU && (XU.reconnectionToken = aU.reconnectionToken), yield this.consumeSeatReservation(XU, EU, cU)
        }))
      }
      createRoom(UU, pU) {
        return new dU.oM(UU, pU)
      }
      buildEndpoint(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          EU = this.settings.searchParams || "";
        this.http.authToken && (pU._authToken = this.http.authToken);
        for (const dU in pU) pU.hasOwnProperty(dU) && (EU += (EU ? "&" : "") + `${dU}=${pU[dU]}`);
        "h3" === aU && (aU = "http");
        let cU = this.settings.secure ? `${aU}s://` : `${aU}://`;
        UU.publicAddress ? cU += `${UU.publicAddress}` : cU += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const XU = `${cU}/${UU.processId}/${UU.roomId}?${EU}`;
        return this.urlBuilder ? this.urlBuilder(new URL(XU)) : XU
      }
      getHttpEndpoint() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const pU = UU.startsWith("/") ? UU : `/${UU}`;
        let aU = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${pU}`;
        return this.settings.searchParams && (aU += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(aU)) : aU
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    AU.VERSION = "0.16.22", pU.Client = AU, pU.MatchMakeError = DU
  },
  14269: (UU, pU, aU) => {
    var EU = aU(14274),
      cU = aU(14289);
    pU.Connection = class {
      constructor(UU) {
        if (this.events = {}, "h3" === UU) this.transport = new EU.H3TransportTransport(this.events);
        else this.transport = new cU.WebSocketTransport(this.events)
      }
      connect(UU, pU) {
        this.transport.connect.call(this.transport, UU, pU)
      }
      send(UU) {
        this.transport.send(UU)
      }
      sendUnreliable(UU) {
        this.transport.sendUnreliable(UU)
      }
      close(UU, pU) {
        this.transport.close(UU, pU)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  14342: (UU, pU, aU) => {
    var EU = aU(14261);

    function cU(UU) {
      var pU = Object.create(null);
      return UU && Object.keys(UU).forEach((function(aU) {
        if ("default" !== aU) {
          var EU = Object.getOwnPropertyDescriptor(UU, aU);
          Object.defineProperty(pU, aU, EU.get ? EU : {
            enumerable: !0,
            get: function() {
              return UU[aU]
            }
          })
        }
      })), pU.default = UU, Object.freeze(pU)
    }
    var XU = cU(aU(14351));
    pU.HTTP = class {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = UU, this.headers = pU
      }
      get(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", UU, pU)
      }
      post(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", UU, pU)
      }
      del(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", UU, pU)
      }
      put(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", UU, pU)
      }
      request(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return XU[UU](this.client.getHttpEndpoint(pU), this.getOptions(aU)).catch((UU => {
          var pU;
          if (UU.aborted) throw new EU.AbortError("Request aborted");
          const aU = UU.statusCode,
            cU = (null === (pU = UU.data) || void 0 === pU ? void 0 : pU.error) || UU.statusMessage || UU.message;
          if (!aU && !cU) throw UU;
          throw new EU.ServerError(aU, cU)
        }))
      }
      getOptions(UU) {
        return UU.headers = Object.assign({}, this.headers, UU.headers), this.authToken && (UU.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (UU.withCredentials = !0), UU
      }
    }
  },
  14302: (UU, pU) => {
    var aU, EU;
    pU.Protocol = void 0, (aU = pU.Protocol || (pU.Protocol = {}))[aU.HANDSHAKE = 9] = "HANDSHAKE", aU[aU.JOIN_ROOM = 10] = "JOIN_ROOM", aU[aU.ERROR = 11] = "ERROR", aU[aU.LEAVE_ROOM = 12] = "LEAVE_ROOM", aU[aU.ROOM_DATA = 13] = "ROOM_DATA", aU[aU.ROOM_STATE = 14] = "ROOM_STATE", aU[aU.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", aU[aU.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", aU[aU.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", pU.ErrorCode = void 0, (EU = pU.ErrorCode || (pU.ErrorCode = {}))[EU.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", EU[EU.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", EU[EU.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", EU[EU.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", EU[EU.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", EU[EU.AUTH_FAILED = 4215] = "AUTH_FAILED", EU[EU.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  14264: (UU, pU, aU) => {
    var EU = aU(14269),
      cU = aU(14302),
      XU = aU(14311),
      dU = aU(14315),
      HU = aU(14323),
      sU = aU(14280),
      hU = aU(14329),
      DU = aU(14261),
      vU = aU(14337);
    class AU {
      constructor(UU, pU) {
        this.onStateChange = HU.createSignal(), this.onError = HU.createSignal(), this.JC = HU.createSignal(), this.onJoin = HU.createSignal(), this.hasJoined = !1, this.onMessageHandlers = dU.createNanoEvents(), this.roomId = null, this.name = UU, this.packr = new vU.Packr, this.packr.encode(void 0), pU && (this.jK = new(XU.getSerializer("schema")), this.rootSchema = pU, this.jK.state = new pU), this.onError(((UU, pU) => {
          var aU;
          return null === (aU = console.warn) || void 0 === aU ? void 0 : aU.call(console, `colyseus.js - onError => (${UU}) ${pU}`)
        })), this.JC((() => this.GA()))
      }
      connect(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          cU = arguments.length > 3 ? arguments[3] : void 0,
          XU = arguments.length > 4 ? arguments[4] : void 0;
        const dU = new EU.Connection(cU.protocol);
        if (aU.connection = dU, dU.events.onmessage = AU.prototype.onMessageCallback.bind(aU), dU.events.onclose = function(UU) {
            var EU;
            if (!aU.hasJoined) return null === (EU = console.warn) || void 0 === EU || EU.call(console, `Room connection was closed unexpectedly (${UU.code}): ${UU.reason}`), void aU.onError.invoke(UU.code, UU.reason);
            UU.code === DU.CloseCode.DEVMODE_RESTART && pU ? pU() : (aU.JC.invoke(UU.code, UU.reason), aU.destroy())
          }, dU.events.onerror = function(UU) {
            var pU;
            null === (pU = console.warn) || void 0 === pU || pU.call(console, `Room, onError (${UU.code}): ${UU.reason}`), aU.onError.invoke(UU.code, UU.reason)
          }, "h3" === cU.protocol) {
          const pU = new URL(UU);
          dU.connect(pU.origin, cU)
        } else dU.connect(UU, XU)
      }
      leave() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((pU => {
          this.JC((UU => pU(UU))), this.connection ? UU ? (this.packr.buffer[0] = cU.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.JC.invoke(DU.CloseCode.CONSENTED)
        }))
      }
      NA(UU, pU) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(UU), pU)
      }
      send(UU, pU) {
        const aU = {
          offset: 1
        };
        this.packr.buffer[0] = cU.Protocol.ROOM_DATA, "string" === typeof UU ? sU.encode.string(this.packr.buffer, UU, aU) : sU.encode.number(this.packr.buffer, UU, aU), this.packr.position = 0;
        const EU = void 0 !== pU ? this.packr.pack(pU, 2048 + aU.offset) : this.packr.buffer.subarray(0, aU.offset);
        this.connection.send(EU)
      }
      sendUnreliable(UU, pU) {
        const aU = {
          offset: 1
        };
        this.packr.buffer[0] = cU.Protocol.ROOM_DATA, "string" === typeof UU ? sU.encode.string(this.packr.buffer, UU, aU) : sU.encode.number(this.packr.buffer, UU, aU), this.packr.position = 0;
        const EU = void 0 !== pU ? this.packr.pack(pU, 2048 + aU.offset) : this.packr.buffer.subarray(0, aU.offset);
        this.connection.sendUnreliable(EU)
      }
      Mq(UU, pU) {
        const aU = {
          offset: 1
        };
        if (this.packr.buffer[0] = cU.Protocol.ROOM_DATA_BYTES, "string" === typeof UU ? sU.encode.string(this.packr.buffer, UU, aU) : sU.encode.number(this.packr.buffer, UU, aU), pU.byteLength + aU.offset > this.packr.buffer.byteLength) {
          const UU = new Uint8Array(aU.offset + pU.byteLength);
          UU.set(this.packr.buffer), this.packr.useBuffer(UU)
        }
        this.packr.buffer.set(pU, aU.offset), this.connection.send(this.packr.buffer.subarray(0, aU.offset + pU.byteLength))
      }
      get state() {
        return this.jK.getState()
      }
      GA() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.JC.clear(), this.onMessageHandlers.events = {}, this.jK instanceof hU.uZ && (this.jK.XA.root.callbacks = {})
      }
      onMessageCallback(UU) {
        const pU = new Uint8Array(UU.data),
          aU = {
            offset: 1
          },
          EU = pU[0];
        if (EU === cU.Protocol.JOIN_ROOM) {
          const UU = sU.decode.utf8Read(pU, aU, pU[aU.offset++]);
          if (this.serializerId = sU.decode.utf8Read(pU, aU, pU[aU.offset++]), !this.jK) {
            const UU = XU.getSerializer(this.serializerId);
            this.jK = new UU
          }
          pU.byteLength > aU.offset && this.jK.handshake && this.jK.handshake(pU, aU), this.reconnectionToken = `${this.roomId}:${UU}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = cU.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (EU === cU.Protocol.ERROR) {
          const UU = sU.decode.number(pU, aU),
            EU = sU.decode.string(pU, aU);
          this.onError.invoke(UU, EU)
        } else if (EU === cU.Protocol.LEAVE_ROOM) this.leave();
        else if (EU === cU.Protocol.ROOM_STATE) this.jK.setState(pU, aU), this.onStateChange.invoke(this.jK.getState());
        else if (EU === cU.Protocol.ROOM_STATE_PATCH) this.jK.patch(pU, aU), this.onStateChange.invoke(this.jK.getState());
        else if (EU === cU.Protocol.ROOM_DATA) {
          const UU = sU.decode.stringCheck(pU, aU) ? sU.decode.string(pU, aU) : sU.decode.number(pU, aU),
            EU = pU.byteLength > aU.offset ? vU.unpack(pU, {
              start: aU.offset
            }) : void 0;
          this.dispatchMessage(UU, EU)
        } else if (EU === cU.Protocol.ROOM_DATA_BYTES) {
          const UU = sU.decode.stringCheck(pU, aU) ? sU.decode.string(pU, aU) : sU.decode.number(pU, aU);
          this.dispatchMessage(UU, pU.subarray(aU.offset))
        }
      }
      dispatchMessage(UU, pU) {
        var aU;
        const EU = this.getMessageHandlerKey(UU);
        this.onMessageHandlers.events[EU] ? this.onMessageHandlers.emit(EU, pU) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", UU, pU) : null === (aU = console.warn) || void 0 === aU || aU.call(console, `colyseus.js: onMessage() not registered for type '${UU}'.`)
      }
      destroy() {
        this.jK && this.jK.teardown()
      }
      getMessageHandlerKey(UU) {
        switch (typeof UU) {
          case "string":
            return UU;
          case "number":
            return `i${UU}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    pU.oM = AU
  },
  14362: (UU, pU, aU) => {
    var EU = aU(14258);
    let cU;

    function XU() {
      if (!cU) try {
        cU = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (UU) {}
      return cU || "undefined" === typeof globalThis.indexedDB || (cU = new dU), cU || (cU = {
        cache: {},
        setItem: function(UU, pU) {
          this.cache[UU] = pU
        },
        getItem: function(UU) {
          this.cache[UU]
        },
        removeItem: function(UU) {
          delete this.cache[UU]
        }
      }), cU
    }
    class dU {
      constructor() {
        this.dbPromise = new Promise((UU => {
          const pU = indexedDB.open("_colyseus_storage", 1);
          pU.onupgradeneeded = () => pU.result.createObjectStore("store"), pU.onsuccess = () => UU(pU.result)
        }))
      }
      tx(UU, pU) {
        return EU.__awaiter(this, void 0, void 0, (function*() {
          const aU = (yield this.dbPromise).transaction("store", UU).objectStore("store");
          return pU(aU)
        }))
      }
      setItem(UU, pU) {
        return this.tx("readwrite", (aU => aU.put(pU, UU))).then()
      }
      getItem(UU) {
        return EU.__awaiter(this, void 0, void 0, (function*() {
          const pU = yield this.tx("readonly", (pU => pU.get(UU)));
          return new Promise((UU => {
            pU.onsuccess = () => UU(pU.result)
          }))
        }))
      }
      removeItem(UU) {
        return this.tx("readwrite", (pU => pU.delete(UU))).then()
      }
    }
    pU.getItem = function(UU, pU) {
      const aU = XU().getItem(UU);
      "undefined" !== typeof Promise && aU instanceof Promise ? aU.then((UU => pU(UU))) : pU(aU)
    }, pU.removeItem = function(UU) {
      XU().removeItem(UU)
    }, pU.setItem = function(UU, pU) {
      XU().setItem(UU, pU)
    }
  },
  14315: (UU, pU) => {
    pU.createNanoEvents = () => ({
      emit(UU) {
        let pU = this.events[UU] || [];
        for (var aU = arguments.length, EU = new Array(aU > 1 ? aU - 1 : 0), cU = 1; cU < aU; cU++) EU[cU - 1] = arguments[cU];
        for (let XU = 0, dU = pU.length; XU < dU; XU++) pU[XU](...EU)
      },
      events: {},
      on(UU, pU) {
        var aU;
        return (null === (aU = this.events[UU]) || void 0 === aU ? void 0 : aU.push(pU)) || (this.events[UU] = [pU]), () => {
          var aU;
          this.events[UU] = null === (aU = this.events[UU]) || void 0 === aU ? void 0 : aU.filter((UU => pU !== UU))
        }
      }
    })
  },
  14323: (UU, pU) => {
    class aU {
      constructor() {
        this.handlers = []
      }
      register(UU) {
        return this.handlers.push(UU), this
      }
      invoke() {
        for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
        this.handlers.forEach((UU => UU.apply(this, pU)))
      }
      invokeAsync() {
        for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
        return Promise.all(this.handlers.map((UU => UU.apply(this, pU))))
      }
      remove(UU) {
        const pU = this.handlers.indexOf(UU);
        this.handlers[pU] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    pU.EventEmitter = aU, pU.createSignal = function() {
      const UU = new aU;

      function pU(pU) {
        return UU.register(pU, null === this)
      }
      return pU.once = pU => {
        const aU = function() {
          for (var EU = arguments.length, cU = new Array(EU), XU = 0; XU < EU; XU++) cU[XU] = arguments[XU];
          pU.apply(this, cU), UU.remove(aU)
        };
        UU.register(aU)
      }, pU.remove = pU => UU.remove(pU), pU.invoke = function() {
        return UU.invoke(...arguments)
      }, pU.invokeAsync = function() {
        return UU.invokeAsync(...arguments)
      }, pU.clear = () => UU.clear(), pU
    }
  },
  14261: (UU, pU) => {
    var aU;
    pU.CloseCode = void 0, (aU = pU.CloseCode || (pU.CloseCode = {}))[aU.CONSENTED = 4e3] = "CONSENTED", aU[aU.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class EU extends Error {
      constructor(UU, pU) {
        super(pU), this.name = "ServerError", this.code = UU
      }
    }
    class cU extends Error {
      constructor(UU) {
        super(UU), this.name = "AbortError"
      }
    }
    pU.AbortError = cU, pU.ServerError = EU
  },
  14244: (UU, pU, aU) => {
    aU(14247);
    var EU = aU(14250),
      cU = aU(14302),
      XU = aU(14264),
      dU = aU(14360),
      HU = aU(14261),
      sU = aU(14329),
      hU = aU(14372),
      DU = aU(14311);
    DU.registerSerializer("schema", sU.uZ), DU.registerSerializer("none", hU.NoneSerializer), pU.Client = EU.Client, pU.MatchMakeError = EU.MatchMakeError, Object.defineProperty(pU, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return cU.ErrorCode
      }
    }), Object.defineProperty(pU, "Protocol", {
      enumerable: !0,
      get: function() {
        return cU.Protocol
      }
    }), pU.oM = XU.oM, pU.Auth = dU.Auth, pU.ServerError = HU.ServerError, pU.uZ = sU.uZ, pU.getStateCallbacks = sU.getStateCallbacks, pU.registerSerializer = DU.registerSerializer
  },
  14247: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = UU => null !== UU && "object" === typeof UU && UU.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  14372: (UU, pU) => {
    pU.NoneSerializer = class {
      setState(UU) {}
      getState() {
        return null
      }
      patch(UU) {}
      teardown() {}
      handshake(UU) {}
    }
  },
  14329: (UU, pU, aU) => {
    var EU = aU(14280);
    pU.uZ = class {
      setState(UU, pU) {
        this.XA.decode(UU, pU)
      }
      getState() {
        return this.state
      }
      patch(UU, pU) {
        return this.XA.decode(UU, pU)
      }
      teardown() {
        this.XA.root.clearRefs()
      }
      handshake(UU, pU) {
        this.state ? (EU.Reflection.decode(UU, pU), this.XA = new EU.Decoder(this.state)) : (this.XA = EU.Reflection.decode(UU, pU), this.state = this.XA.state)
      }
    }, pU.getStateCallbacks = function(UU) {
      try {
        return EU.getDecoderStateCallbacks(UU.jK.XA)
      } catch (pU) {
        return
      }
    }
  },
  14311: (UU, pU) => {
    const aU = {};
    pU.getSerializer = function(UU) {
      const pU = aU[UU];
      if (!pU) throw new Error("missing serializer: " + UU);
      return pU
    }, pU.registerSerializer = function(UU, pU) {
      aU[UU] = pU
    }
  },
  14274: (UU, pU, aU) => {
    var EU = aU(14258),
      cU = aU(14280);
    pU.H3TransportTransport = class {
      constructor(UU) {
        this.events = UU, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const aU = pU.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(pU.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(UU, aU), this.wt.ready.then((UU => {
          console.log("WebTransport ready!", UU), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((UU => {
            this.reader = UU.value.readable.getReader(), this.writer = UU.value.writable.getWriter(), this.sendSeatReservation(pU.room.roomId, pU.sessionId, pU.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((UU => {
            console.error("failed to read incoming stream", UU), console.error("TODO: close the connection")
          }))
        })).catch((UU => {
          console.log("WebTransport not ready!", UU), this._close()
        })), this.wt.closed.then((UU => {
          console.log("WebTransport closed w/ success", UU), this.events.onclose({
            code: UU.closeCode,
            reason: UU.reason
          })
        })).catch((UU => {
          console.log("WebTransport closed w/ error", UU), this.events.onerror(UU), this.events.onclose({
            code: UU.closeCode,
            reason: UU.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(UU) {
        const pU = cU.encode.number(this.lengthPrefixBuffer, UU.length, {
            offset: 0
          }),
          aU = new Uint8Array(pU + UU.length);
        aU.set(this.lengthPrefixBuffer.subarray(0, pU), 0), aU.set(UU, pU), this.writer.write(aU)
      }
      sendUnreliable(UU) {
        const pU = cU.encode.number(this.lengthPrefixBuffer, UU.length, {
            offset: 0
          }),
          aU = new Uint8Array(pU + UU.length);
        aU.set(this.lengthPrefixBuffer.subarray(0, pU), 0), aU.set(UU, pU), this.unreliableWriter.write(aU)
      }
      close(UU, pU) {
        try {
          this.wt.close({
            closeCode: UU,
            reason: pU
          })
        } catch (aU) {
          console.error(aU)
        }
      }
      readIncomingData() {
        return EU.__awaiter(this, void 0, void 0, (function*() {
          let UU;
          for (; this.isOpen;) {
            try {
              UU = yield this.reader.read();
              const pU = UU.value,
                aU = {
                  offset: 0
                };
              do {
                const UU = cU.decode.number(pU, aU);
                this.events.onmessage({
                  data: pU.subarray(aU.offset, aU.offset + UU)
                }), aU.offset += UU
              } while (aU.offset < pU.length)
            } catch (pU) {
              -1 === pU.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", pU);
              break
            }
            if (UU.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return EU.__awaiter(this, void 0, void 0, (function*() {
          let UU;
          for (; this.isOpen;) {
            try {
              UU = yield this.unreliableReader.read();
              const pU = UU.value,
                aU = {
                  offset: 0
                };
              do {
                const UU = cU.decode.number(pU, aU);
                this.events.onmessage({
                  data: pU.subarray(aU.offset, aU.offset + UU)
                }), aU.offset += UU
              } while (aU.offset < pU.length)
            } catch (pU) {
              -1 === pU.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", pU);
              break
            }
            if (UU.done) break
          }
        }))
      }
      sendSeatReservation(UU, pU, aU) {
        const EU = {
            offset: 0
          },
          XU = [];
        cU.encode.string(XU, UU, EU), cU.encode.string(XU, pU, EU), aU && cU.encode.string(XU, aU, EU), this.writer.write(new Uint8Array(XU).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  14289: (UU, pU, aU) => {
    var EU = aU(14293);
    const cU = globalThis.WebSocket || EU;
    pU.WebSocketTransport = class {
      constructor(UU) {
        this.events = UU
      }
      send(UU) {
        this.ws.send(UU)
      }
      sendUnreliable(UU) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(UU, pU) {
        try {
          this.ws = new cU(UU, {
            headers: pU,
            protocols: this.protocols
          })
        } catch (aU) {
          this.ws = new cU(UU, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(UU, pU) {
        this.ws.close(UU, pU)
      }
      get isOpen() {
        return this.ws.readyState === cU.OPEN
      }
    }
  },
  14293: UU => {
    UU.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  14351: (UU, pU, aU) => {
    function EU(UU, pU) {
      pU.headers = UU.headers || {}, pU.statusMessage = UU.statusText, pU.statusCode = UU.status, pU.data = UU.response
    }

    function cU(UU, pU, aU) {
      return new Promise((function(cU, XU) {
        aU = aU || {};
        var dU, HU, sU, hU = new XMLHttpRequest,
          DU = aU.body,
          vU = aU.headers || {};
        for (dU in aU.timeout && (hU.timeout = aU.timeout), hU.ontimeout = hU.onerror = function(UU) {
            UU.timeout = "timeout" == UU.type, XU(UU)
          }, hU.onabort = function(UU) {
            UU.aborted = !0, XU(UU)
          }, hU.open(UU, pU.href || pU), hU.onload = function() {
            for (sU = hU.getAllResponseHeaders().trim().split(/[\r\n]+/), EU(hU, hU); HU = sU.shift();) HU = HU.split(": "), hU.headers[HU.shift().toLowerCase()] = HU.join(": ");
            if ((HU = hU.headers["content-type"]) && ~HU.indexOf("application/json")) try {
              hU.data = JSON.parse(hU.data, aU.reviver)
            } catch (UU) {
              return EU(hU, UU), XU(UU)
            }(hU.status >= 400 ? XU : cU)(hU)
          }, typeof FormData < "u" && DU instanceof FormData || DU && "object" == typeof DU && (vU["content-type"] = "application/json", DU = JSON.stringify(DU)), hU.withCredentials = !!aU.withCredentials, vU) hU.setRequestHeader(dU, vU[dU]);
        hU.send(DU), aU.signal && aU.signal.addEventListener("abort", (function() {
          hU.abort()
        }))
      }))
    }
    aU.r(pU), aU.d(pU, {
      del: () => sU,
      get: () => XU,
      patch: () => HU,
      post: () => dU,
      put: () => hU,
      send: () => cU
    });
    var XU = cU.bind(cU, "GET"),
      dU = cU.bind(cU, "POST"),
      HU = cU.bind(cU, "PATCH"),
      sU = cU.bind(cU, "DELETE"),
      hU = cU.bind(cU, "PUT")
  },
  14337: (UU, pU, aU) => {
    var EU, cU, XU;
    aU.r(pU), aU.d(pU, {
      ALWAYS: () => gp,
      C1: () => fU,
      DECIMAL_FIT: () => wp,
      DECIMAL_ROUND: () => mp,
      Decoder: () => hp,
      Encoder: () => kp,
      FLOAT32_OPTIONS: () => Mp,
      NEVER: () => op,
      Packr: () => Np,
      RESERVE_START_SPACE: () => pa,
      RESET_BUFFER_MODE: () => Ua,
      REUSE_BUFFER_MODE: () => Op,
      Unpackr: () => PU,
      addExtension: () => ep,
      clearSource: () => dp,
      decode: () => np,
      decodeIter: () => ca,
      encode: () => yp,
      encodeIter: () => Xa,
      isNativeAccelerationEnabled: () => iU,
      mapsAsObjects: () => Ha,
      pack: () => Jp,
      roundFloat32: () => Tp,
      unpack: () => vp,
      unpackMultiple: () => Ap,
      useRecords: () => da
    });
    try {
      EU = new TextDecoder
    } catch (sa) {}
    var dU = 0;
    const HU = [];
    var sU, hU, DU, vU, AU, nU = HU,
      MU = 0,
      KU = {},
      VU = 0,
      bU = 0,
      CU = [],
      rU = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class TU {}
    const fU = new TU;
    fU.name = "MessagePack 0xC1";
    var WU, qU, lU, RU = !1,
      FU = 2;
    try {
      new Function("")
    } catch (sa) {
      FU = 1 / 0
    }
    class PU {
      constructor(UU) {
        UU && (!1 === UU.useRecords && void 0 === UU.mapsAsObjects && (UU.mapsAsObjects = !0), UU.sequential && !1 !== UU.trusted && (UU.trusted = !0, UU.structures || 0 == UU.useRecords || (UU.structures = [], UU.maxSharedStructures || (UU.maxSharedStructures = 0))), UU.structures ? UU.structures.sharedLength = UU.structures.length : UU.getStructures && ((UU.structures = []).uninitialized = !0, UU.structures.sharedLength = 0), UU.int64AsNumber && (UU.int64AsType = "number")), Object.assign(this, UU)
      }
      unpack(UU, pU) {
        if (cU) return Xp((() => (dp(), this ? this.unpack(UU, pU) : PU.prototype.unpack.call(rU, UU, pU))));
        UU.buffer || UU.constructor !== ArrayBuffer || (UU = "undefined" !== typeof Buffer ? Buffer.from(UU) : new Uint8Array(UU)), "object" === typeof pU ? (XU = pU.end || UU.length, dU = pU.start || 0) : (dU = 0, XU = pU > -1 ? pU : UU.length), MU = 0, bU = 0, hU = null, nU = HU, DU = null, cU = UU;
        try {
          AU = UU.dataView || (UU.dataView = new DataView(UU.buffer, UU.byteOffset, UU.byteLength))
        } catch (sa) {
          if (cU = null, UU instanceof Uint8Array) throw sa;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (UU && "object" == typeof UU ? UU.constructor.name : typeof UU))
        }
        if (this instanceof PU) {
          if (KU = this, this.structures) return sU = this.structures, IU(pU);
          (!sU || sU.length > 0) && (sU = [])
        } else KU = rU, (!sU || sU.length > 0) && (sU = []);
        return IU(pU)
      }
      unpackMultiple(UU, pU) {
        let aU, EU = 0;
        try {
          RU = !0;
          let cU = UU.length,
            XU = this ? this.unpack(UU, cU) : Dp.unpack(UU, cU);
          if (!pU) {
            for (aU = [XU]; dU < cU;) EU = dU, aU.push(IU());
            return aU
          }
          if (!1 === pU(XU, EU, dU)) return;
          for (; dU < cU;)
            if (EU = dU, !1 === pU(IU(), EU, dU)) return
        } catch (sa) {
          throw sa.lastPosition = EU, sa.values = aU, sa
        } finally {
          RU = !1, dp()
        }
      }
      _mergeStructures(UU, pU) {
        qU && (UU = qU.call(this, UU)), UU = UU || [], Object.isFrozen(UU) && (UU = UU.map((UU => UU.slice(0))));
        for (let aU = 0, EU = UU.length; aU < EU; aU++) {
          let pU = UU[aU];
          pU && (pU.isShared = !0, aU >= 32 && (pU.highByte = aU - 32 >> 5))
        }
        UU.sharedLength = UU.length;
        for (let aU in pU || [])
          if (aU >= 0) {
            let EU = UU[aU],
              cU = pU[aU];
            cU && (EU && ((UU.restoreStructures || (UU.restoreStructures = []))[aU] = EU), UU[aU] = cU)
          } return this.structures = UU
      }
      decode(UU, pU) {
        return this.unpack(UU, pU)
      }
    }

    function IU(UU) {
      try {
        if (!KU.trusted && !RU) {
          let UU = sU.sharedLength || 0;
          UU < sU.length && (sU.length = UU)
        }
        let pU;
        if (KU.randomAccessStructure && cU[dU] < 64 && cU[dU] >= 32 && WU ? (pU = WU(cU, dU, XU, KU), cU = null, UU && UU.lazy || !pU || (pU = pU.toJSON()), dU = XU) : pU = xU(), DU && (dU = DU.postBundlePosition, DU = null), RU && (sU.restoreStructures = null), dU == XU) sU && sU.restoreStructures && ZU(), sU = null, cU = null, vU && (vU = null);
        else {
          if (dU > XU) throw new Error("Unexpected end of MessagePack data");
          if (!RU) {
            let UU;
            try {
              UU = JSON.stringify(pU, ((UU, pU) => "bigint" === typeof pU ? `${pU}n` : pU)).slice(0, 100)
            } catch (sa) {
              UU = "(JSON view not available " + sa + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + UU)
          }
        }
        return pU
      } catch (sa) {
        throw sU && sU.restoreStructures && ZU(), dp(), (sa instanceof RangeError || sa.message.startsWith("Unexpected end of buffer") || dU > XU) && (sa.incomplete = !0), sa
      }
    }

    function ZU() {
      for (let UU in sU.restoreStructures) sU[UU] = sU.restoreStructures[UU];
      sU.restoreStructures = null
    }

    function xU() {
      let UU = cU[dU++];
      if (UU < 160) {
        if (UU < 128) {
          if (UU < 64) return UU;
          {
            let pU = sU[63 & UU] || KU.getStructures && YU()[63 & UU];
            return pU ? (pU.read || (pU.read = BU(pU, 63 & UU)), pU.read()) : UU
          }
        }
        if (UU < 144) {
          if (UU -= 128, KU.mapsAsObjects) {
            let pU = {};
            for (let aU = 0; aU < UU; aU++) {
              let UU = wU();
              "__proto__" === UU && (UU = "__proto_"), pU[UU] = xU()
            }
            return pU
          } {
            let pU = new Map;
            for (let aU = 0; aU < UU; aU++) pU.set(xU(), xU());
            return pU
          }
        } {
          UU -= 144;
          let pU = new Array(UU);
          for (let aU = 0; aU < UU; aU++) pU[aU] = xU();
          return KU.freezeData ? Object.freeze(pU) : pU
        }
      }
      if (UU < 192) {
        let pU = UU - 160;
        if (bU >= dU) return hU.slice(dU - VU, (dU += pU) - VU);
        if (0 == bU && XU < 140) {
          let UU = pU < 16 ? yU(pU) : JU(pU);
          if (null != UU) return UU
        }
        return NU(pU)
      } {
        let pU;
        switch (UU) {
          case 192:
            return null;
          case 193:
            return DU ? (pU = xU(), pU > 0 ? DU[1].slice(DU.position1, DU.position1 += pU) : DU[0].slice(DU.position0, DU.position0 -= pU)) : fU;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (pU = cU[dU++], void 0 === pU) throw new Error("Unexpected end of buffer");
            return oU(pU);
          case 197:
            return pU = AU.getUint16(dU), dU += 2, oU(pU);
          case 198:
            return pU = AU.getUint32(dU), dU += 4, oU(pU);
          case 199:
            return gU(cU[dU++]);
          case 200:
            return pU = AU.getUint16(dU), dU += 2, gU(pU);
          case 201:
            return pU = AU.getUint32(dU), dU += 4, gU(pU);
          case 202:
            if (pU = AU.getFloat32(dU), KU.useFloat32 > 2) {
              let UU = sp[(127 & cU[dU]) << 1 | cU[dU + 1] >> 7];
              return dU += 4, (UU * pU + (pU > 0 ? .5 : -.5) | 0) / UU
            }
            return dU += 4, pU;
          case 203:
            return pU = AU.getFloat64(dU), dU += 8, pU;
          case 204:
            return cU[dU++];
          case 205:
            return pU = AU.getUint16(dU), dU += 2, pU;
          case 206:
            return pU = AU.getUint32(dU), dU += 4, pU;
          case 207:
            return "number" === KU.int64AsType ? (pU = 4294967296 * AU.getUint32(dU), pU += AU.getUint32(dU + 4)) : "string" === KU.int64AsType ? pU = AU.getBigUint64(dU).toString() : "auto" === KU.int64AsType ? (pU = AU.getBigUint64(dU), pU <= BigInt(2) << BigInt(52) && (pU = Number(pU))) : pU = AU.getBigUint64(dU), dU += 8, pU;
          case 208:
            return AU.getInt8(dU++);
          case 209:
            return pU = AU.getInt16(dU), dU += 2, pU;
          case 210:
            return pU = AU.getInt32(dU), dU += 4, pU;
          case 211:
            return "number" === KU.int64AsType ? (pU = 4294967296 * AU.getInt32(dU), pU += AU.getUint32(dU + 4)) : "string" === KU.int64AsType ? pU = AU.getBigInt64(dU).toString() : "auto" === KU.int64AsType ? (pU = AU.getBigInt64(dU), pU >= BigInt(-2) << BigInt(52) && pU <= BigInt(2) << BigInt(52) && (pU = Number(pU))) : pU = AU.getBigInt64(dU), dU += 8, pU;
          case 212:
            if (pU = cU[dU++], 114 == pU) return Up(63 & cU[dU++]);
            {
              let UU = CU[pU];
              if (UU) return UU.read ? (dU++, UU.read(xU())) : UU.noBuffer ? (dU++, UU()) : UU(cU.subarray(dU, ++dU));
              throw new Error("Unknown extension " + pU)
            }
          case 213:
            return pU = cU[dU], 114 == pU ? (dU++, Up(63 & cU[dU++], cU[dU++])) : gU(2);
          case 214:
            return gU(4);
          case 215:
            return gU(8);
          case 216:
            return gU(16);
          case 217:
            return pU = cU[dU++], bU >= dU ? hU.slice(dU - VU, (dU += pU) - VU) : LU(pU);
          case 218:
            return pU = AU.getUint16(dU), bU >= (dU += 2) ? hU.slice(dU - VU, (dU += pU) - VU) : GU(pU);
          case 219:
            return pU = AU.getUint32(dU), bU >= (dU += 4) ? hU.slice(dU - VU, (dU += pU) - VU) : SU(pU);
          case 220:
            return pU = AU.getUint16(dU), dU += 2, eU(pU);
          case 221:
            return pU = AU.getUint32(dU), dU += 4, eU(pU);
          case 222:
            return pU = AU.getUint16(dU), dU += 2, QU(pU);
          case 223:
            return pU = AU.getUint32(dU), dU += 4, QU(pU);
          default:
            if (UU >= 224) return UU - 256;
            if (void 0 === UU) {
              let UU = new Error("Unexpected end of MessagePack data");
              throw UU.incomplete = !0, UU
            }
            throw new Error("Unknown MessagePack token " + UU)
        }
      }
    }
    const zU = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function BU(UU, pU) {
      function aU() {
        if (aU.count++ > FU) {
          let aU = UU.read = new Function("r", "return function(){return " + (KU.freezeData ? "Object.freeze" : "") + "({" + UU.map((UU => "__proto__" === UU ? "__proto_:r()" : zU.test(UU) ? UU + ":r()" : "[" + JSON.stringify(UU) + "]:r()")).join(",") + "})}")(xU);
          return 0 === UU.highByte && (UU.read = uU(pU, UU.read)), aU()
        }
        let EU = {};
        for (let pU = 0, aU = UU.length; pU < aU; pU++) {
          let aU = UU[pU];
          "__proto__" === aU && (aU = "__proto_"), EU[aU] = xU()
        }
        return KU.freezeData ? Object.freeze(EU) : EU
      }
      return aU.count = 0, 0 === UU.highByte ? uU(pU, aU) : aU
    }
    const uU = (UU, pU) => function() {
      let aU = cU[dU++];
      if (0 === aU) return pU();
      let EU = UU < 32 ? -(UU + (aU << 5)) : UU + (aU << 5),
        XU = sU[EU] || YU()[EU];
      if (!XU) throw new Error("Record id is not defined for " + EU);
      return XU.read || (XU.read = BU(XU, UU)), XU.read()
    };

    function YU() {
      let UU = Xp((() => (cU = null, KU.getStructures())));
      return sU = KU._mergeStructures(UU, sU)
    }
    var NU = jU,
      LU = jU,
      GU = jU,
      SU = jU;
    let iU = !1;

    function jU(UU) {
      let pU;
      if (UU < 16 && (pU = yU(UU))) return pU;
      if (UU > 64 && EU) return EU.decode(cU.subarray(dU, dU += UU));
      const aU = dU + UU,
        XU = [];
      for (pU = ""; dU < aU;) {
        const UU = cU[dU++];
        if (0 === (128 & UU)) XU.push(UU);
        else if (192 === (224 & UU)) {
          const pU = 63 & cU[dU++];
          XU.push((31 & UU) << 6 | pU)
        } else if (224 === (240 & UU)) {
          const pU = 63 & cU[dU++],
            aU = 63 & cU[dU++];
          XU.push((31 & UU) << 12 | pU << 6 | aU)
        } else if (240 === (248 & UU)) {
          let pU = (7 & UU) << 18 | (63 & cU[dU++]) << 12 | (63 & cU[dU++]) << 6 | 63 & cU[dU++];
          pU > 65535 && (pU -= 65536, XU.push(pU >>> 10 & 1023 | 55296), pU = 56320 | 1023 & pU), XU.push(pU)
        } else XU.push(UU);
        XU.length >= 4096 && (pU += tU.apply(String, XU), XU.length = 0)
      }
      return XU.length > 0 && (pU += tU.apply(String, XU)), pU
    }

    function eU(UU) {
      let pU = new Array(UU);
      for (let aU = 0; aU < UU; aU++) pU[aU] = xU();
      return KU.freezeData ? Object.freeze(pU) : pU
    }

    function QU(UU) {
      if (KU.mapsAsObjects) {
        let pU = {};
        for (let aU = 0; aU < UU; aU++) {
          let UU = wU();
          "__proto__" === UU && (UU = "__proto_"), pU[UU] = xU()
        }
        return pU
      } {
        let pU = new Map;
        for (let aU = 0; aU < UU; aU++) pU.set(xU(), xU());
        return pU
      }
    }
    var tU = String.fromCharCode;

    function JU(UU) {
      let pU = dU,
        aU = new Array(UU);
      for (let EU = 0; EU < UU; EU++) {
        const UU = cU[dU++];
        if ((128 & UU) > 0) return void(dU = pU);
        aU[EU] = UU
      }
      return tU.apply(String, aU)
    }

    function yU(UU) {
      if (UU < 4) {
        if (UU < 2) {
          if (0 === UU) return "";
          {
            let UU = cU[dU++];
            return (128 & UU) > 1 ? void(dU -= 1) : tU(UU)
          }
        } {
          let pU = cU[dU++],
            aU = cU[dU++];
          if ((128 & pU) > 0 || (128 & aU) > 0) return void(dU -= 2);
          if (UU < 3) return tU(pU, aU);
          let EU = cU[dU++];
          return (128 & EU) > 0 ? void(dU -= 3) : tU(pU, aU, EU)
        }
      } {
        let pU = cU[dU++],
          aU = cU[dU++],
          EU = cU[dU++],
          XU = cU[dU++];
        if ((128 & pU) > 0 || (128 & aU) > 0 || (128 & EU) > 0 || (128 & XU) > 0) return void(dU -= 4);
        if (UU < 6) {
          if (4 === UU) return tU(pU, aU, EU, XU);
          {
            let UU = cU[dU++];
            return (128 & UU) > 0 ? void(dU -= 5) : tU(pU, aU, EU, XU, UU)
          }
        }
        if (UU < 8) {
          let HU = cU[dU++],
            sU = cU[dU++];
          if ((128 & HU) > 0 || (128 & sU) > 0) return void(dU -= 6);
          if (UU < 7) return tU(pU, aU, EU, XU, HU, sU);
          let hU = cU[dU++];
          return (128 & hU) > 0 ? void(dU -= 7) : tU(pU, aU, EU, XU, HU, sU, hU)
        } {
          let HU = cU[dU++],
            sU = cU[dU++],
            hU = cU[dU++],
            DU = cU[dU++];
          if ((128 & HU) > 0 || (128 & sU) > 0 || (128 & hU) > 0 || (128 & DU) > 0) return void(dU -= 8);
          if (UU < 10) {
            if (8 === UU) return tU(pU, aU, EU, XU, HU, sU, hU, DU);
            {
              let UU = cU[dU++];
              return (128 & UU) > 0 ? void(dU -= 9) : tU(pU, aU, EU, XU, HU, sU, hU, DU, UU)
            }
          }
          if (UU < 12) {
            let vU = cU[dU++],
              AU = cU[dU++];
            if ((128 & vU) > 0 || (128 & AU) > 0) return void(dU -= 10);
            if (UU < 11) return tU(pU, aU, EU, XU, HU, sU, hU, DU, vU, AU);
            let nU = cU[dU++];
            return (128 & nU) > 0 ? void(dU -= 11) : tU(pU, aU, EU, XU, HU, sU, hU, DU, vU, AU, nU)
          } {
            let vU = cU[dU++],
              AU = cU[dU++],
              nU = cU[dU++],
              MU = cU[dU++];
            if ((128 & vU) > 0 || (128 & AU) > 0 || (128 & nU) > 0 || (128 & MU) > 0) return void(dU -= 12);
            if (UU < 14) {
              if (12 === UU) return tU(pU, aU, EU, XU, HU, sU, hU, DU, vU, AU, nU, MU);
              {
                let UU = cU[dU++];
                return (128 & UU) > 0 ? void(dU -= 13) : tU(pU, aU, EU, XU, HU, sU, hU, DU, vU, AU, nU, MU, UU)
              }
            } {
              let KU = cU[dU++],
                VU = cU[dU++];
              if ((128 & KU) > 0 || (128 & VU) > 0) return void(dU -= 14);
              if (UU < 15) return tU(pU, aU, EU, XU, HU, sU, hU, DU, vU, AU, nU, MU, KU, VU);
              let bU = cU[dU++];
              return (128 & bU) > 0 ? void(dU -= 15) : tU(pU, aU, EU, XU, HU, sU, hU, DU, vU, AU, nU, MU, KU, VU, bU)
            }
          }
        }
      }
    }

    function kU() {
      let UU, pU = cU[dU++];
      if (pU < 192) UU = pU - 160;
      else switch (pU) {
        case 217:
          UU = cU[dU++];
          break;
        case 218:
          UU = AU.getUint16(dU), dU += 2;
          break;
        case 219:
          UU = AU.getUint32(dU), dU += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return jU(UU)
    }

    function oU(UU) {
      return KU.copyBuffers ? Uint8Array.prototype.slice.call(cU, dU, dU += UU) : cU.subarray(dU, dU += UU)
    }

    function gU(UU) {
      let pU = cU[dU++];
      if (CU[pU]) {
        let aU;
        return CU[pU](cU.subarray(dU, aU = dU += UU), (UU => {
          dU = UU;
          try {
            return xU()
          } finally {
            dU = aU
          }
        }))
      }
      throw new Error("Unknown extension type " + pU)
    }
    var mU = new Array(4096);

    function wU() {
      let UU = cU[dU++];
      if (!(UU >= 160 && UU < 192)) return dU--, OU(xU());
      if (UU -= 160, bU >= dU) return hU.slice(dU - VU, (dU += UU) - VU);
      if (!(0 == bU && XU < 180)) return NU(UU);
      let pU, aU = 4095 & (UU << 5 ^ (UU > 1 ? AU.getUint16(dU) : UU > 0 ? cU[dU] : 0)),
        EU = mU[aU],
        HU = dU,
        sU = dU + UU - 3,
        DU = 0;
      if (EU && EU.bytes == UU) {
        for (; HU < sU;) {
          if (pU = AU.getUint32(HU), pU != EU[DU++]) {
            HU = 1879048192;
            break
          }
          HU += 4
        }
        for (sU += 3; HU < sU;)
          if (pU = cU[HU++], pU != EU[DU++]) {
            HU = 1879048192;
            break
          } if (HU === sU) return dU = HU, EU.string;
        sU -= 3, HU = dU
      }
      for (EU = [], mU[aU] = EU, EU.bytes = UU; HU < sU;) pU = AU.getUint32(HU), EU.push(pU), HU += 4;
      for (sU += 3; HU < sU;) pU = cU[HU++], EU.push(pU);
      let vU = UU < 16 ? yU(UU) : JU(UU);
      return EU.string = null != vU ? vU : NU(UU)
    }

    function OU(UU) {
      if ("string" === typeof UU) return UU;
      if ("number" === typeof UU || "boolean" === typeof UU || "bigint" === typeof UU) return UU.toString();
      if (null == UU) return UU + "";
      if (KU.allowArraysInMapKeys && Array.isArray(UU) && UU.flat().every((UU => ["string", "number", "boolean", "bigint"].includes(typeof UU)))) return UU.flat().toString();
      throw new Error("Invalid property type for record: " + typeof UU)
    }
    const Up = (UU, pU) => {
      let aU = xU().map(OU),
        EU = UU;
      void 0 !== pU && (UU = UU < 32 ? -((pU << 5) + UU) : (pU << 5) + UU, aU.highByte = pU);
      let cU = sU[UU];
      return cU && (cU.isShared || RU) && ((sU.restoreStructures || (sU.restoreStructures = []))[UU] = cU), sU[UU] = aU, aU.read = BU(aU, EU), aU.read()
    };
    CU[0] = () => {}, CU[0].noBuffer = !0, CU[66] = UU => {
      let pU = UU.length,
        aU = BigInt(128 & UU[0] ? UU[0] - 256 : UU[0]);
      for (let EU = 1; EU < pU; EU++) aU <<= BigInt(8), aU += BigInt(UU[EU]);
      return aU
    };
    let pp = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    CU[101] = () => {
      let UU = xU();
      return (pp[UU[0]] || Error)(UU[1], {
        cause: UU[2]
      })
    }, CU[105] = UU => {
      if (!1 === KU.structuredClone) throw new Error("Structured clone extension is disabled");
      let pU = AU.getUint32(dU - 4);
      vU || (vU = new Map);
      let aU, EU = cU[dU];
      aU = EU >= 144 && EU < 160 || 220 == EU || 221 == EU ? [] : {};
      let XU = {
        target: aU
      };
      vU.set(pU, XU);
      let HU = xU();
      return XU.used ? Object.assign(aU, HU) : (XU.target = HU, HU)
    }, CU[112] = UU => {
      if (!1 === KU.structuredClone) throw new Error("Structured clone extension is disabled");
      let pU = AU.getUint32(dU - 4),
        aU = vU.get(pU);
      return aU.used = !0, aU.target
    }, CU[115] = () => new Set(xU());
    const ap = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((UU => UU + "Array"));
    let Ep = "object" === typeof globalThis ? globalThis : window;
    CU[116] = UU => {
      let pU = UU[0],
        aU = ap[pU];
      if (!aU) {
        if (16 === pU) {
          let pU = new ArrayBuffer(UU.length - 1);
          return new Uint8Array(pU).set(UU.subarray(1)), pU
        }
        throw new Error("Could not find typed array for code " + pU)
      }
      return new Ep[aU](Uint8Array.prototype.slice.call(UU, 1).buffer)
    }, CU[120] = () => {
      let UU = xU();
      return new RegExp(UU[0], UU[1])
    };
    const cp = [];

    function Xp(UU) {
      lU && lU();
      let pU = XU,
        aU = dU,
        EU = MU,
        HU = VU,
        CU = bU,
        rU = hU,
        TU = nU,
        fU = vU,
        WU = DU,
        qU = new Uint8Array(cU.slice(0, XU)),
        FU = sU,
        PU = sU.slice(0, sU.length),
        IU = KU,
        ZU = RU,
        xU = UU();
      return XU = pU, dU = aU, MU = EU, VU = HU, bU = CU, hU = rU, nU = TU, vU = fU, DU = WU, cU = qU, RU = ZU, (sU = FU).splice(0, sU.length, ...PU), KU = IU, AU = new DataView(cU.buffer, cU.byteOffset, cU.byteLength), xU
    }

    function dp() {
      cU = null, vU = null, sU = null
    }

    function Hp(UU) {
      UU.unpack ? CU[UU.type] = UU.unpack : CU[UU.type] = UU
    }
    CU[98] = UU => {
      let pU = (UU[0] << 24) + (UU[1] << 16) + (UU[2] << 8) + UU[3],
        aU = dU;
      return dU += pU - UU.length, DU = cp, (DU = [kU(), kU()]).position0 = 0, DU.position1 = 0, DU.postBundlePosition = dU, dU = aU, xU()
    }, CU[255] = UU => 4 == UU.length ? new Date(1e3 * (16777216 * UU[0] + (UU[1] << 16) + (UU[2] << 8) + UU[3])) : 8 == UU.length ? new Date(((UU[0] << 22) + (UU[1] << 14) + (UU[2] << 6) + (UU[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & UU[3]) + 16777216 * UU[4] + (UU[5] << 16) + (UU[6] << 8) + UU[7])) : 12 == UU.length ? new Date(((UU[0] << 24) + (UU[1] << 16) + (UU[2] << 8) + UU[3]) / 1e6 + 1e3 * ((128 & UU[4] ? -281474976710656 : 0) + 1099511627776 * UU[6] + 4294967296 * UU[7] + 16777216 * UU[8] + (UU[9] << 16) + (UU[10] << 8) + UU[11])) : new Date("invalid");
    const sp = new Array(147);
    for (let ha = 0; ha < 256; ha++) sp[ha] = +("1e" + Math.floor(45.15 - .30103 * ha));
    const hp = PU;
    var Dp = new PU({
      useRecords: !1
    });
    const vp = Dp.unpack,
      Ap = Dp.unpackMultiple,
      np = Dp.unpack,
      Mp = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let Kp, Vp, bp, Cp = new Float32Array(1),
      rp = new Uint8Array(Cp.buffer, 0, 4);

    function Tp(UU) {
      Cp[0] = UU;
      let pU = sp[(127 & rp[3]) << 1 | rp[2] >> 7];
      return (pU * UU + (UU > 0 ? .5 : -.5) | 0) / pU
    }
    try {
      Kp = new TextEncoder
    } catch (sa) {}
    const fp = "undefined" !== typeof Buffer,
      Wp = fp ? function(UU) {
        return Buffer.allocUnsafeSlow(UU)
      } : Uint8Array,
      qp = fp ? Buffer : Uint8Array,
      lp = fp ? 4294967296 : 2144337920;
    let Rp, Fp, Pp, Ip, Zp, xp = 0,
      zp = null;
    const Bp = /[\u0080-\uFFFF]/,
      Yp = Symbol("record-id");
    class Np extends PU {
      constructor(UU) {
        let pU, aU, EU, cU;
        super(UU), this.offset = 0;
        let XU = qp.prototype.utf8Write ? function(UU, pU) {
            return Rp.utf8Write(UU, pU, Rp.byteLength - pU)
          } : !(!Kp || !Kp.encodeInto) && function(UU, pU) {
            return Kp.encodeInto(UU, Rp.subarray(pU)).written
          },
          dU = this;
        UU || (UU = {});
        let HU = UU && UU.sequential,
          sU = UU.structures || UU.saveStructures,
          hU = UU.maxSharedStructures;
        if (null == hU && (hU = sU ? 32 : 0), hU > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        UU.structuredClone && void 0 == UU.moreTypes && (this.moreTypes = !0);
        let DU = UU.maxOwnStructures;
        null == DU && (DU = sU ? 32 : 64), this.structures || 0 == UU.useRecords || (this.structures = []);
        let vU = hU > 32 || DU + hU > 64,
          AU = hU + 64,
          nU = hU + DU + 64;
        if (nU > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let MU = [],
          KU = 0,
          VU = 0;
        this.pack = this.encode = function(UU, XU) {
          if (Rp || (Rp = new Wp(8192), Pp = Rp.dataView || (Rp.dataView = new DataView(Rp.buffer, 0, 8192)), xp = 0), Ip = Rp.length - 10, Ip - xp < 2048 ? (Rp = new Wp(Rp.length), Pp = Rp.dataView || (Rp.dataView = new DataView(Rp.buffer, 0, Rp.length)), Ip = Rp.length - 10, xp = 0) : xp = xp + 7 & 2147483640, pU = xp, XU & pa && (xp += 255 & XU), cU = dU.structuredClone ? new Map : null, dU.bundleStrings && "string" !== typeof UU ? (zp = [], zp.size = 1 / 0) : zp = null, EU = dU.structures, EU) {
            EU.uninitialized && (EU = dU._mergeStructures(dU.getStructures()));
            let UU = EU.sharedLength || 0;
            if (UU > hU) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + EU.sharedLength);
            if (!EU.transitions) {
              EU.transitions = Object.create(null);
              for (let pU = 0; pU < UU; pU++) {
                let UU = EU[pU];
                if (!UU) continue;
                let aU, cU = EU.transitions;
                for (let pU = 0, EU = UU.length; pU < EU; pU++) {
                  let EU = UU[pU];
                  aU = cU[EU], aU || (aU = cU[EU] = Object.create(null)), cU = aU
                }
                cU[Yp] = pU + 64
              }
              this.lastNamedStructuresLength = UU
            }
            HU || (EU.nextId = UU + 64)
          }
          let sU;
          aU && (aU = !1);
          try {
            dU.randomAccessStructure && UU && UU.constructor && UU.constructor === Object ? PU(UU) : rU(UU);
            let aU = zp;
            if (zp && jp(pU, rU, 0), cU && cU.idsToInsert) {
              let UU = cU.idsToInsert.sort(((UU, pU) => UU.offset > pU.offset ? 1 : -1)),
                EU = UU.length,
                XU = -1;
              for (; aU && EU > 0;) {
                let cU = UU[--EU].offset + pU;
                cU < aU.stringsPosition + pU && -1 === XU && (XU = 0), cU > aU.position + pU ? XU >= 0 && (XU += 6) : (XU >= 0 && (Pp.setUint32(aU.position + pU, Pp.getUint32(aU.position + pU) + XU), XU = -1), aU = aU.previous, EU++)
              }
              XU >= 0 && aU && Pp.setUint32(aU.position + pU, Pp.getUint32(aU.position + pU) + XU), xp += 6 * UU.length, xp > Ip && lU(xp), dU.offset = xp;
              let HU = ip(Rp.subarray(pU, xp), UU);
              return cU = null, HU
            }
            return dU.offset = xp, XU & Op ? (Rp.start = pU, Rp.end = xp, Rp) : Rp.subarray(pU, xp)
          } catch (sa) {
            throw sU = sa, sa
          } finally {
            if (EU && (bU(), aU && dU.saveStructures)) {
              let aU = EU.sharedLength || 0,
                cU = Rp.subarray(pU, xp),
                HU = Qp(EU, dU);
              if (!sU) return !1 === dU.saveStructures(HU, HU.isCompatible) ? dU.pack(UU, XU) : (dU.lastNamedStructuresLength = aU, Rp.length > 1073741824 && (Rp = null), cU)
            }
            Rp.length > 1073741824 && (Rp = null), XU & Ua && (xp = pU)
          }
        };
        const bU = () => {
            VU < 10 && VU++;
            let UU = EU.sharedLength || 0;
            if (EU.length > UU && !HU && (EU.length = UU), KU > 1e4) EU.transitions = null, VU = 0, KU = 0, MU.length > 0 && (MU = []);
            else if (MU.length > 0 && !HU) {
              for (let UU = 0, pU = MU.length; UU < pU; UU++) MU[UU][Yp] = 0;
              MU = []
            }
          },
          CU = UU => {
            var pU = UU.length;
            pU < 16 ? Rp[xp++] = 144 | pU : pU < 65536 ? (Rp[xp++] = 220, Rp[xp++] = pU >> 8, Rp[xp++] = 255 & pU) : (Rp[xp++] = 221, Pp.setUint32(xp, pU), xp += 4);
            for (let aU = 0; aU < pU; aU++) rU(UU[aU])
          },
          rU = UU => {
            xp > Ip && (Rp = lU(xp));
            var aU, EU = typeof UU;
            if ("string" === EU) {
              let EU, cU = UU.length;
              if (zp && cU >= 4 && cU < 4096) {
                if ((zp.size += cU) > 21760) {
                  let UU, aU, EU = (zp[0] ? 3 * zp[0].length + zp[1].length : 0) + 10;
                  xp + EU > Ip && (Rp = lU(xp + EU)), zp.position ? (aU = zp, Rp[xp] = 200, xp += 3, Rp[xp++] = 98, UU = xp - pU, xp += 4, jp(pU, rU, 0), Pp.setUint16(UU + pU - 3, xp - pU - UU)) : (Rp[xp++] = 214, Rp[xp++] = 98, UU = xp - pU, xp += 4), zp = ["", ""], zp.previous = aU, zp.size = 0, zp.position = UU
                }
                let aU = Bp.test(UU);
                return zp[aU ? 0 : 1] += UU, Rp[xp++] = 193, void rU(aU ? -cU : cU)
              }
              EU = cU < 32 ? 1 : cU < 256 ? 2 : cU < 65536 ? 3 : 5;
              let dU = 3 * cU;
              if (xp + dU > Ip && (Rp = lU(xp + dU)), cU < 64 || !XU) {
                let pU, XU, dU, HU = xp + EU;
                for (pU = 0; pU < cU; pU++) XU = UU.charCodeAt(pU), XU < 128 ? Rp[HU++] = XU : XU < 2048 ? (Rp[HU++] = XU >> 6 | 192, Rp[HU++] = 63 & XU | 128) : 55296 === (64512 & XU) && 56320 === (64512 & (dU = UU.charCodeAt(pU + 1))) ? (XU = 65536 + ((1023 & XU) << 10) + (1023 & dU), pU++, Rp[HU++] = XU >> 18 | 240, Rp[HU++] = XU >> 12 & 63 | 128, Rp[HU++] = XU >> 6 & 63 | 128, Rp[HU++] = 63 & XU | 128) : (Rp[HU++] = XU >> 12 | 224, Rp[HU++] = XU >> 6 & 63 | 128, Rp[HU++] = 63 & XU | 128);
                aU = HU - xp - EU
              } else aU = XU(UU, xp + EU);
              aU < 32 ? Rp[xp++] = 160 | aU : aU < 256 ? (EU < 2 && Rp.copyWithin(xp + 2, xp + 1, xp + 1 + aU), Rp[xp++] = 217, Rp[xp++] = aU) : aU < 65536 ? (EU < 3 && Rp.copyWithin(xp + 3, xp + 2, xp + 2 + aU), Rp[xp++] = 218, Rp[xp++] = aU >> 8, Rp[xp++] = 255 & aU) : (EU < 5 && Rp.copyWithin(xp + 5, xp + 3, xp + 3 + aU), Rp[xp++] = 219, Pp.setUint32(xp, aU), xp += 4), xp += aU
            } else if ("number" === EU)
              if (UU >>> 0 === UU) UU < 32 || UU < 128 && !1 === this.useRecords || UU < 64 && !this.randomAccessStructure ? Rp[xp++] = UU : UU < 256 ? (Rp[xp++] = 204, Rp[xp++] = UU) : UU < 65536 ? (Rp[xp++] = 205, Rp[xp++] = UU >> 8, Rp[xp++] = 255 & UU) : (Rp[xp++] = 206, Pp.setUint32(xp, UU), xp += 4);
              else if ((UU | 0) === UU) UU >= -32 ? Rp[xp++] = 256 + UU : UU >= -128 ? (Rp[xp++] = 208, Rp[xp++] = UU + 256) : UU >= -32768 ? (Rp[xp++] = 209, Pp.setInt16(xp, UU), xp += 2) : (Rp[xp++] = 210, Pp.setInt32(xp, UU), xp += 4);
            else {
              let pU;
              if ((pU = this.useFloat32) > 0 && UU < 4294967296 && UU >= -2147483648) {
                let aU;
                if (Rp[xp++] = 202, Pp.setFloat32(xp, UU), pU < 4 || ((aU = UU * sp[(127 & Rp[xp]) << 1 | Rp[xp + 1] >> 7]) | 0) === aU) return void(xp += 4);
                xp--
              }
              Rp[xp++] = 203, Pp.setFloat64(xp, UU), xp += 8
            } else if ("object" === EU || "function" === EU)
              if (UU) {
                if (cU) {
                  let aU = cU.get(UU);
                  if (aU) {
                    if (!aU.id) {
                      let UU = cU.idsToInsert || (cU.idsToInsert = []);
                      aU.id = UU.push(aU)
                    }
                    return Rp[xp++] = 214, Rp[xp++] = 112, Pp.setUint32(xp, aU.id), void(xp += 4)
                  }
                  cU.set(UU, {
                    offset: xp - pU
                  })
                }
                let XU = UU.constructor;
                if (XU === Object) qU(UU);
                else if (XU === Array) CU(UU);
                else if (XU === Map)
                  if (this.mapAsEmptyObject) Rp[xp++] = 128;
                  else {
                    (aU = UU.size) < 16 ? Rp[xp++] = 128 | aU : aU < 65536 ? (Rp[xp++] = 222, Rp[xp++] = aU >> 8, Rp[xp++] = 255 & aU) : (Rp[xp++] = 223, Pp.setUint32(xp, aU), xp += 4);
                    for (let [pU, aU] of UU) rU(pU), rU(aU)
                  }
                else {
                  for (let pU = 0, aU = Vp.length; pU < aU; pU++) {
                    if (UU instanceof bp[pU]) {
                      let aU = Vp[pU];
                      if (aU.write) {
                        aU.type && (Rp[xp++] = 212, Rp[xp++] = aU.type, Rp[xp++] = 0);
                        let pU = aU.write.call(this, UU);
                        return void(pU === UU ? Array.isArray(UU) ? CU(UU) : qU(UU) : rU(pU))
                      }
                      let EU, cU = Rp,
                        XU = Pp,
                        dU = xp;
                      Rp = null;
                      try {
                        EU = aU.pack.call(this, UU, (UU => (Rp = cU, cU = null, xp += UU, xp > Ip && lU(xp), {
                          target: Rp,
                          targetView: Pp,
                          position: xp - UU
                        })), rU)
                      } finally {
                        cU && (Rp = cU, Pp = XU, xp = dU, Ip = Rp.length - 10)
                      }
                      return void(EU && (EU.length + xp > Ip && lU(EU.length + xp), xp = Sp(EU, Rp, xp, aU.type)))
                    }
                  }
                  if (Array.isArray(UU)) CU(UU);
                  else {
                    if (UU.toJSON) {
                      const pU = UU.toJSON();
                      if (pU !== UU) return rU(pU)
                    }
                    if ("function" === EU) return rU(this.writeFunction && this.writeFunction(UU));
                    qU(UU)
                  }
                }
              } else Rp[xp++] = 192;
            else if ("boolean" === EU) Rp[xp++] = UU ? 195 : 194;
            else if ("bigint" === EU) {
              if (UU < BigInt(1) << BigInt(63) && UU >= -(BigInt(1) << BigInt(63))) Rp[xp++] = 211, Pp.setBigInt64(xp, UU);
              else if (UU < BigInt(1) << BigInt(64) && UU > 0) Rp[xp++] = 207, Pp.setBigUint64(xp, UU);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return rU(UU.toString());
                  if (this.useBigIntExtension && UU < BigInt(2) ** BigInt(1023) && UU > -(BigInt(2) ** BigInt(1023))) {
                    Rp[xp++] = 199, xp++, Rp[xp++] = 66;
                    let pU, aU = [];
                    do {
                      let EU = UU & BigInt(255);
                      pU = (EU & BigInt(128)) === (UU < BigInt(0) ? BigInt(128) : BigInt(0)), aU.push(EU), UU >>= BigInt(8)
                    } while (UU !== BigInt(0) && UU !== BigInt(-1) || !pU);
                    Rp[xp - 2] = aU.length;
                    for (let UU = aU.length; UU > 0;) Rp[xp++] = Number(aU[--UU]);
                    return
                  }
                  throw new RangeError(UU + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                Rp[xp++] = 203, Pp.setFloat64(xp, Number(UU))
              }
              xp += 8
            } else {
              if ("undefined" !== EU) throw new Error("Unknown type: " + EU);
              this.encodeUndefinedAsNil ? Rp[xp++] = 192 : (Rp[xp++] = 212, Rp[xp++] = 0, Rp[xp++] = 0)
            }
          },
          TU = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? UU => {
            let pU;
            if (this.skipValues) {
              pU = [];
              for (let aU in UU) "function" === typeof UU.hasOwnProperty && !UU.hasOwnProperty(aU) || this.skipValues.includes(UU[aU]) || pU.push(aU)
            } else pU = Object.keys(UU);
            let aU, EU = pU.length;
            if (EU < 16 ? Rp[xp++] = 128 | EU : EU < 65536 ? (Rp[xp++] = 222, Rp[xp++] = EU >> 8, Rp[xp++] = 255 & EU) : (Rp[xp++] = 223, Pp.setUint32(xp, EU), xp += 4), this.coercibleKeyAsNumber)
              for (let cU = 0; cU < EU; cU++) {
                aU = pU[cU];
                let EU = Number(aU);
                rU(isNaN(EU) ? aU : EU), rU(UU[aU])
              } else
                for (let cU = 0; cU < EU; cU++) rU(aU = pU[cU]), rU(UU[aU])
          } : UU => {
            Rp[xp++] = 222;
            let aU = xp - pU;
            xp += 2;
            let EU = 0;
            for (let pU in UU)("function" !== typeof UU.hasOwnProperty || UU.hasOwnProperty(pU)) && (rU(pU), rU(UU[pU]), EU++);
            if (EU > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            Rp[aU++ + pU] = EU >> 8, Rp[aU + pU] = 255 & EU
          },
          fU = !1 === this.useRecords ? TU : UU.progressiveRecords && !vU ? UU => {
            let aU, cU, XU = EU.transitions || (EU.transitions = Object.create(null)),
              dU = xp++ - pU;
            for (let HU in UU)
              if ("function" !== typeof UU.hasOwnProperty || UU.hasOwnProperty(HU)) {
                if (aU = XU[HU], aU) XU = aU;
                else {
                  let sU = Object.keys(UU),
                    hU = XU;
                  XU = EU.transitions;
                  let DU = 0;
                  for (let UU = 0, pU = sU.length; UU < pU; UU++) {
                    let pU = sU[UU];
                    aU = XU[pU], aU || (aU = XU[pU] = Object.create(null), DU++), XU = aU
                  }
                  dU + pU + 1 == xp ? (xp--, RU(XU, sU, DU)) : FU(XU, sU, dU, DU), cU = !0, XU = hU[HU]
                }
                rU(UU[HU])
              } if (!cU) {
              let aU = XU[Yp];
              aU ? Rp[dU + pU] = aU : FU(XU, Object.keys(UU), dU, 0)
            }
          } : UU => {
            let pU, aU = EU.transitions || (EU.transitions = Object.create(null)),
              cU = 0;
            for (let EU in UU)("function" !== typeof UU.hasOwnProperty || UU.hasOwnProperty(EU)) && (pU = aU[EU], pU || (pU = aU[EU] = Object.create(null), cU++), aU = pU);
            let XU = aU[Yp];
            XU ? XU >= 96 && vU ? (Rp[xp++] = 96 + (31 & (XU -= 96)), Rp[xp++] = XU >> 5) : Rp[xp++] = XU : RU(aU, aU.__keys__ || Object.keys(UU), cU);
            for (let EU in UU)("function" !== typeof UU.hasOwnProperty || UU.hasOwnProperty(EU)) && rU(UU[EU])
          },
          WU = "function" == typeof this.useRecords && this.useRecords,
          qU = WU ? UU => {
            WU(UU) ? fU(UU) : TU(UU)
          } : fU,
          lU = UU => {
            let aU;
            if (UU > 16777216) {
              if (UU - pU > lp) throw new Error("Packed buffer would be larger than maximum buffer size");
              aU = Math.min(lp, 4096 * Math.round(Math.max((UU - pU) * (UU > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else aU = 1 + (Math.max(UU - pU << 2, Rp.length - 1) >> 12) << 12;
            let EU = new Wp(aU);
            return Pp = EU.dataView || (EU.dataView = new DataView(EU.buffer, 0, aU)), UU = Math.min(UU, Rp.length), Rp.copy ? Rp.copy(EU, 0, pU, UU) : EU.set(Rp.slice(pU, UU)), xp -= pU, pU = 0, Ip = EU.length - 10, Rp = EU
          },
          RU = (UU, pU, cU) => {
            let XU = EU.nextId;
            XU || (XU = 64), XU < AU && this.shouldShareStructure && !this.shouldShareStructure(pU) ? (XU = EU.nextOwnId, XU < nU || (XU = AU), EU.nextOwnId = XU + 1) : (XU >= nU && (XU = AU), EU.nextId = XU + 1);
            let dU = pU.highByte = XU >= 96 && vU ? XU - 96 >> 5 : -1;
            UU[Yp] = XU, UU.__keys__ = pU, EU[XU - 64] = pU, XU < AU ? (pU.isShared = !0, EU.sharedLength = XU - 63, aU = !0, dU >= 0 ? (Rp[xp++] = 96 + (31 & XU), Rp[xp++] = dU) : Rp[xp++] = XU) : (dU >= 0 ? (Rp[xp++] = 213, Rp[xp++] = 114, Rp[xp++] = 96 + (31 & XU), Rp[xp++] = dU) : (Rp[xp++] = 212, Rp[xp++] = 114, Rp[xp++] = XU), cU && (KU += VU * cU), MU.length >= DU && (MU.shift()[Yp] = 0), MU.push(UU), rU(pU))
          },
          FU = (UU, aU, EU, cU) => {
            let XU = Rp,
              dU = xp,
              HU = Ip,
              sU = pU;
            Rp = Fp, xp = 0, pU = 0, Rp || (Fp = Rp = new Wp(8192)), Ip = Rp.length - 10, RU(UU, aU, cU), Fp = Rp;
            let hU = xp;
            if (Rp = XU, xp = dU, Ip = HU, pU = sU, hU > 1) {
              let UU = xp + hU - 1;
              UU > Ip && lU(UU);
              let aU = EU + pU;
              Rp.copyWithin(aU + hU, aU + 1, xp), Rp.set(Fp.slice(0, hU), aU), xp = UU
            } else Rp[EU + pU] = Fp[0]
          },
          PU = UU => {
            let cU = Zp(UU, Rp, pU, xp, EU, lU, ((UU, pU, EU) => {
              if (EU) return aU = !0;
              xp = pU;
              let cU = Rp;
              return rU(UU), bU(), cU !== Rp ? {
                position: xp,
                targetView: Pp,
                target: Rp
              } : xp
            }), this);
            if (0 === cU) return qU(UU);
            xp = cU
          }
      }
      useBuffer(UU) {
        Rp = UU, Pp = Rp.dataView || (Rp.dataView = new DataView(Rp.buffer, Rp.byteOffset, Rp.byteLength)), xp = 0
      }
      set position(UU) {
        xp = UU
      }
      get position() {
        return xp
      }
      set buffer(UU) {
        Rp = UU
      }
      get buffer() {
        return Rp
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function Lp(UU, pU, aU, EU) {
      let cU = UU.byteLength;
      if (cU + 1 < 256) {
        var {
          target: XU,
          position: dU
        } = aU(4 + cU);
        XU[dU++] = 199, XU[dU++] = cU + 1
      } else if (cU + 1 < 65536) {
        var {
          target: XU,
          position: dU
        } = aU(5 + cU);
        XU[dU++] = 200, XU[dU++] = cU + 1 >> 8, XU[dU++] = cU + 1 & 255
      } else {
        var {
          target: XU,
          position: dU,
          targetView: HU
        } = aU(7 + cU);
        XU[dU++] = 201, HU.setUint32(dU, cU + 1), dU += 4
      }
      XU[dU++] = 116, XU[dU++] = pU, UU.buffer || (UU = new Uint8Array(UU)), XU.set(new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength), dU)
    }

    function Gp(UU, pU) {
      let aU = UU.byteLength;
      var EU, cU;
      if (aU < 256) {
        var {
          target: EU,
          position: cU
        } = pU(aU + 2);
        EU[cU++] = 196, EU[cU++] = aU
      } else if (aU < 65536) {
        var {
          target: EU,
          position: cU
        } = pU(aU + 3);
        EU[cU++] = 197, EU[cU++] = aU >> 8, EU[cU++] = 255 & aU
      } else {
        var {
          target: EU,
          position: cU,
          targetView: XU
        } = pU(aU + 5);
        EU[cU++] = 198, XU.setUint32(cU, aU), cU += 4
      }
      EU.set(UU, cU)
    }

    function Sp(UU, pU, aU, EU) {
      let cU = UU.length;
      switch (cU) {
        case 1:
          pU[aU++] = 212;
          break;
        case 2:
          pU[aU++] = 213;
          break;
        case 4:
          pU[aU++] = 214;
          break;
        case 8:
          pU[aU++] = 215;
          break;
        case 16:
          pU[aU++] = 216;
          break;
        default:
          cU < 256 ? (pU[aU++] = 199, pU[aU++] = cU) : cU < 65536 ? (pU[aU++] = 200, pU[aU++] = cU >> 8, pU[aU++] = 255 & cU) : (pU[aU++] = 201, pU[aU++] = cU >> 24, pU[aU++] = cU >> 16 & 255, pU[aU++] = cU >> 8 & 255, pU[aU++] = 255 & cU)
      }
      return pU[aU++] = EU, pU.set(UU, aU), aU += cU
    }

    function ip(UU, pU) {
      let aU, EU = 6 * pU.length,
        cU = UU.length - EU;
      for (; aU = pU.pop();) {
        let pU = aU.offset,
          XU = aU.id;
        UU.copyWithin(pU + EU, pU, cU), EU -= 6;
        let dU = pU + EU;
        UU[dU++] = 214, UU[dU++] = 105, UU[dU++] = XU >> 24, UU[dU++] = XU >> 16 & 255, UU[dU++] = XU >> 8 & 255, UU[dU++] = 255 & XU, cU = pU
      }
      return UU
    }

    function jp(UU, pU, aU) {
      if (zp.length > 0) {
        Pp.setUint32(zp.position + UU, xp + aU - zp.position - UU), zp.stringsPosition = xp - UU;
        let EU = zp;
        zp = null, pU(EU[0]), pU(EU[1])
      }
    }

    function ep(UU) {
      if (UU.Class) {
        if (!UU.pack && !UU.write) throw new Error("Extension has no pack or write function");
        if (UU.pack && !UU.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        bp.unshift(UU.Class), Vp.unshift(UU)
      }
      Hp(UU)
    }

    function Qp(UU, pU) {
      return UU.isCompatible = UU => {
        let aU = !UU || (pU.lastNamedStructuresLength || 0) === UU.length;
        return aU || pU._mergeStructures(UU), aU
      }, UU
    }
    bp = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, TU], Vp = [{
      pack(UU, pU, aU) {
        let EU = UU.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === UU.getMilliseconds()) && EU >= 0 && EU < 4294967296) {
          let {
            target: UU,
            targetView: aU,
            position: cU
          } = pU(6);
          UU[cU++] = 214, UU[cU++] = 255, aU.setUint32(cU, EU)
        } else if (EU > 0 && EU < 4294967296) {
          let {
            target: aU,
            targetView: cU,
            position: XU
          } = pU(10);
          aU[XU++] = 215, aU[XU++] = 255, cU.setUint32(XU, 4e6 * UU.getMilliseconds() + (EU / 1e3 / 4294967296 | 0)), cU.setUint32(XU + 4, EU)
        } else if (isNaN(EU)) {
          if (this.onInvalidDate) return pU(0), aU(this.onInvalidDate());
          let {
            target: UU,
            targetView: EU,
            position: cU
          } = pU(3);
          UU[cU++] = 212, UU[cU++] = 255, UU[cU++] = 255
        } else {
          let {
            target: aU,
            targetView: cU,
            position: XU
          } = pU(15);
          aU[XU++] = 199, aU[XU++] = 12, aU[XU++] = 255, cU.setUint32(XU, 1e6 * UU.getMilliseconds()), cU.setBigInt64(XU + 4, BigInt(Math.floor(EU)))
        }
      }
    }, {
      pack(UU, pU, aU) {
        if (this.setAsEmptyObject) return pU(0), aU({});
        let EU = Array.from(UU),
          {
            target: cU,
            position: XU
          } = pU(this.moreTypes ? 3 : 0);
        this.moreTypes && (cU[XU++] = 212, cU[XU++] = 115, cU[XU++] = 0), aU(EU)
      }
    }, {
      pack(UU, pU, aU) {
        let {
          target: EU,
          position: cU
        } = pU(this.moreTypes ? 3 : 0);
        this.moreTypes && (EU[cU++] = 212, EU[cU++] = 101, EU[cU++] = 0), aU([UU.name, UU.message, UU.cause])
      }
    }, {
      pack(UU, pU, aU) {
        let {
          target: EU,
          position: cU
        } = pU(this.moreTypes ? 3 : 0);
        this.moreTypes && (EU[cU++] = 212, EU[cU++] = 120, EU[cU++] = 0), aU([UU.source, UU.flags])
      }
    }, {
      pack(UU, pU) {
        this.moreTypes ? Lp(UU, 16, pU) : Gp(fp ? Buffer.from(UU) : new Uint8Array(UU), pU)
      }
    }, {
      pack(UU, pU) {
        let aU = UU.constructor;
        aU !== qp && this.moreTypes ? Lp(UU, ap.indexOf(aU.name), pU) : Gp(UU, pU)
      }
    }, {
      pack(UU, pU) {
        let {
          target: aU,
          position: EU
        } = pU(1);
        aU[EU] = 193
      }
    }];
    let tp = new Np({
      useRecords: !1
    });
    const Jp = tp.pack,
      yp = tp.pack,
      kp = Np,
      {
        NEVER: op,
        ALWAYS: gp,
        DECIMAL_ROUND: mp,
        DECIMAL_FIT: wp
      } = Mp,
      Op = 512,
      Ua = 1024,
      pa = 2048;

    function* aa(UU, pU) {
      const aU = new Np(pU);
      for (const EU of UU) yield aU.pack(EU)
    }
    async function* Ea(UU, pU) {
      const aU = new Np(pU);
      for await (const EU of UU) yield aU.pack(EU)
    }
    const ca = function(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!UU || "object" !== typeof UU) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const aU = new PU(pU);
        let EU;
        const cU = UU => {
          let pU;
          EU && (UU = Buffer.concat([EU, UU]), EU = void 0);
          try {
            pU = aU.unpackMultiple(UU)
          } catch (cU) {
            if (!cU.incomplete) throw cU;
            EU = UU.slice(cU.lastPosition), pU = cU.values
          }
          return pU
        };
        return "function" === typeof UU[Symbol.iterator] ? function*() {
          for (const pU of UU) yield* cU(pU)
        }() : "function" === typeof UU[Symbol.asyncIterator] ? async function*() {
          for await (const pU of UU) yield* cU(pU)
        }(): void 0
      },
      Xa = function(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (UU && "object" === typeof UU) {
          if ("function" === typeof UU[Symbol.iterator]) return aa(UU, pU);
          if ("function" === typeof UU.then || "function" === typeof UU[Symbol.asyncIterator]) return Ea(UU, pU);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      da = !1,
      Ha = !0
  },
  14280: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      $changes: () => KU,
      $childType: () => VU,
      $decoder: () => DU,
      $deleteByIndex: () => nU,
      $encoder: () => hU,
      $filter: () => vU,
      $getByIndex: () => AU,
      $numFields: () => FU,
      $refId: () => HU,
      $track: () => sU,
      $values: () => fU,
      ArraySchema: () => TE,
      Callbacks: () => Fc,
      ChangeTree: () => ya,
      CollectionSchema: () => qE,
      Decoder: () => Cc,
      Encoder: () => Mc,
      FieldBuilder: () => FE,
      MapSchema: () => WE,
      Metadata: () => Op,
      OPERATION: () => cU,
      Reflection: () => Wc,
      ReflectionField: () => Tc,
      ReflectionType: () => fc,
      Root: () => ac,
      Schema: () => Uc,
      SetSchema: () => lE,
      StateCallbackStrategy: () => Rc,
      StateView: () => Hc,
      StreamSchema: () => RE,
      TypeContext: () => tp,
      createPool: () => Ic,
      decode: () => rp,
      decodeKeyValueOperation: () => ME,
      decodeSchemaOperation: () => nE,
      defineCustomTypes: () => qp,
      defineTypes: () => oE,
      deprecated: () => yE,
      dumpChanges: () => OE,
      encode: () => pp,
      encodeArray: () => pE,
      encodeIndexedEntry: () => Oa,
      encodeKeyValueOperation: () => UE,
      encodeMapEntry: () => wa,
      encodeSchemaOperation: () => ma,
      SA: () => uE,
      fullStateOnly: () => GE,
      getDecoderStateCallbacks: () => qc,
      getEncodeDescriptor: () => da,
      getRawChangesCallback: () => lc,
      isBuilder: () => PE,
      patchOnly: () => LE,
      registerType: () => Wp,
      schema: () => mE,
      t: () => zE,
      type: () => SE,
      unreliable: () => NE,
      view: () => YE
    });
    const EU = 255;
    var cU;

    function XU(UU) {
      Object.defineProperty(UU, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(UU) {
      UU[UU.ADD = 128] = "ADD", UU[UU.REPLACE = 0] = "REPLACE", UU[UU.DELETE = 64] = "DELETE", UU[UU.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", UU[UU.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", UU[UU.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", UU[UU.CLEAR = 10] = "CLEAR", UU[UU.REVERSE = 15] = "REVERSE", UU[UU.MOVE = 32] = "MOVE", UU[UU.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", UU[UU.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(cU || (cU = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const dU = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const UU = "colyseus.symbolRegistry",
        pU = dU[UU] || (dU[UU] = Object.create(null));
      Symbol.for = function(UU) {
        return pU[UU] || (pU[UU] = Symbol(UU))
      }, Symbol.keyFor = function(UU) {
        for (const aU in pU)
          if (pU[aU] === UU) return aU
      }
    }
    const HU = Symbol.for("$refId"),
      sU = "~track",
      hU = "~encoder",
      DU = "~decoder",
      vU = "~filter",
      AU = "~getByIndex",
      nU = "~deleteByIndex",
      MU = "~resyncPrune",
      KU = Symbol.for("$changes"),
      VU = Symbol.for("$childType"),
      bU = Symbol.for("$proxyTarget"),
      CU = "~onEncodeEnd",
      rU = "~reset",
      TU = "~onDecodeEnd",
      fU = Symbol.for("$values"),
      WU = "~builder",
      qU = "~descriptors",
      lU = "~__encodeDescriptor",
      RU = "~encoders",
      FU = "~__numFields",
      PU = "~__refTypeFieldIndexes",
      IU = "~__viewFieldIndexes",
      ZU = "$__fieldIndexesByViewTag",
      xU = "~__unreliableFieldIndexes",
      zU = "~__patchOnlyFieldIndexes",
      BU = "~__fullSyncSkipIndexes",
      uU = "~__fullStateOnlyFieldIndexes",
      YU = "~__streamFieldIndexes",
      NU = "~__streamPriorities";
    let LU;
    try {
      LU = new TextEncoder
    } catch (Zc) {}
    const GU = new ArrayBuffer(8),
      SU = new Int32Array(GU),
      iU = new Float32Array(GU),
      jU = new Float64Array(GU),
      eU = new BigInt64Array(GU),
      QU = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(UU, pU) {
        for (var aU = 0, EU = 0, cU = 0, XU = UU.length; cU < XU; cU++)(aU = UU.charCodeAt(cU)) < 128 ? EU += 1 : aU < 2048 ? EU += 2 : aU < 55296 || aU >= 57344 ? EU += 3 : (cU++, EU += 4);
        return EU
      };

    function tU(UU, pU, aU) {
      for (var EU = 0, cU = 0, XU = pU.length; cU < XU; cU++)(EU = pU.charCodeAt(cU)) < 128 ? UU[aU.offset++] = EU : EU < 2048 ? (UU[aU.offset] = 192 | EU >> 6, UU[aU.offset + 1] = 128 | 63 & EU, aU.offset += 2) : EU < 55296 || EU >= 57344 ? (UU[aU.offset] = 224 | EU >> 12, UU[aU.offset + 1] = 128 | EU >> 6 & 63, UU[aU.offset + 2] = 128 | 63 & EU, aU.offset += 3) : (cU++, EU = 65536 + ((1023 & EU) << 10 | 1023 & pU.charCodeAt(cU)), UU[aU.offset] = 240 | EU >> 18, UU[aU.offset + 1] = 128 | EU >> 12 & 63, UU[aU.offset + 2] = 128 | EU >> 6 & 63, UU[aU.offset + 3] = 128 | 63 & EU, aU.offset += 4)
    }

    function JU(UU, pU, aU) {
      UU[aU.offset++] = 255 & pU
    }

    function yU(UU, pU, aU) {
      UU[aU.offset++] = 255 & pU, UU[aU.offset++] = pU >> 8 & 255
    }

    function kU(UU, pU, aU) {
      UU[aU.offset++] = 255 & pU, UU[aU.offset++] = pU >> 8 & 255
    }

    function oU(UU, pU, aU) {
      UU[aU.offset++] = 255 & pU, UU[aU.offset++] = pU >> 8 & 255, UU[aU.offset++] = pU >> 16 & 255, UU[aU.offset++] = pU >> 24 & 255
    }

    function gU(UU, pU, aU) {
      const EU = pU >> 24,
        cU = pU >> 16,
        XU = pU >> 8,
        dU = pU;
      UU[aU.offset++] = 255 & dU, UU[aU.offset++] = 255 & XU, UU[aU.offset++] = 255 & cU, UU[aU.offset++] = 255 & EU
    }

    function mU(UU, pU, aU) {
      const EU = Math.floor(pU / Math.pow(2, 32));
      gU(UU, pU >>> 0, aU), gU(UU, EU, aU)
    }

    function wU(UU, pU, aU) {
      const EU = pU / Math.pow(2, 32) | 0;
      gU(UU, pU >>> 0, aU), gU(UU, EU, aU)
    }

    function OU(UU, pU, aU) {
      iU[0] = pU, oU(UU, SU[0], aU)
    }

    function Up(UU, pU, aU) {
      jU[0] = pU, oU(UU, SU[0], aU), oU(UU, SU[1], aU)
    }
    const pp = {
        int8: JU,
        uint8: function(UU, pU, aU) {
          UU[aU.offset++] = 255 & pU
        },
        int16: yU,
        uint16: kU,
        int32: oU,
        uint32: gU,
        int64: mU,
        uint64: wU,
        bigint64: function(UU, pU, aU) {
          eU[0] = BigInt.asIntN(64, pU), oU(UU, SU[0], aU), oU(UU, SU[1], aU)
        },
        biguint64: function(UU, pU, aU) {
          eU[0] = BigInt.asIntN(64, pU), oU(UU, SU[0], aU), oU(UU, SU[1], aU)
        },
        float32: OU,
        float64: Up,
        boolean: function(UU, pU, aU) {
          UU[aU.offset++] = pU ? 1 : 0
        },
        string: function(UU, pU, aU) {
          pU || (pU = "");
          let EU = QU(pU, "utf8"),
            cU = 0;
          if (EU < 32) UU[aU.offset++] = 160 | EU, cU = 1;
          else if (EU < 256) UU[aU.offset++] = 217, UU[aU.offset++] = EU, cU = 2;
          else if (EU < 65536) UU[aU.offset++] = 218, kU(UU, EU, aU), cU = 3;
          else {
            if (!(EU < 4294967296)) throw new Error("String too long");
            UU[aU.offset++] = 219, gU(UU, EU, aU), cU = 5
          }
          return tU(UU, pU, aU), cU + EU
        },
        number: function UU(pU, aU, EU) {
          return isNaN(aU) ? UU(pU, 0, EU) : isFinite(aU) ? aU !== (0 | aU) ? Math.abs(aU) <= 34028235e31 && (iU[0] = aU, Math.abs(Math.abs(iU[0]) - Math.abs(aU)) < 1e-4) ? (pU[EU.offset++] = 202, OU(pU, aU, EU), 5) : (pU[EU.offset++] = 203, Up(pU, aU, EU), 9) : aU >= 0 ? aU < 128 ? (pU[EU.offset++] = 255 & aU, 1) : aU < 256 ? (pU[EU.offset++] = 204, pU[EU.offset++] = 255 & aU, 2) : aU < 65536 ? (pU[EU.offset++] = 205, kU(pU, aU, EU), 3) : aU < 4294967296 ? (pU[EU.offset++] = 206, gU(pU, aU, EU), 5) : (pU[EU.offset++] = 207, wU(pU, aU, EU), 9) : aU >= -32 ? (pU[EU.offset++] = 224 | aU + 32, 1) : aU >= -128 ? (pU[EU.offset++] = 208, JU(pU, aU, EU), 2) : aU >= -32768 ? (pU[EU.offset++] = 209, yU(pU, aU, EU), 3) : aU >= -2147483648 ? (pU[EU.offset++] = 210, oU(pU, aU, EU), 5) : (pU[EU.offset++] = 211, mU(pU, aU, EU), 9) : UU(pU, aU > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, EU)
        },
        utf8Write: tU,
        utf8Length: QU
      },
      ap = new ArrayBuffer(8),
      Ep = new Int32Array(ap),
      cp = new Float32Array(ap),
      Xp = new Float64Array(ap),
      dp = new BigUint64Array(ap),
      Hp = new BigInt64Array(ap);

    function sp(UU, pU, aU) {
      aU > UU.length - pU.offset && (aU = UU.length - pU.offset);
      for (var EU = "", cU = 0, XU = pU.offset, dU = pU.offset + aU; XU < dU; XU++) {
        var HU = UU[XU];
        if (0 !== (128 & HU))
          if (192 !== (224 & HU))
            if (224 !== (240 & HU)) {
              if (240 !== (248 & HU)) {
                console.error("decode.utf8Read(): Invalid byte " + HU + " at offset " + XU + ". Skip to end of string: " + (pU.offset + aU));
                break
              }(cU = (7 & HU) << 18 | (63 & UU[++XU]) << 12 | (63 & UU[++XU]) << 6 | 63 & UU[++XU]) >= 65536 ? (cU -= 65536, EU += String.fromCharCode(55296 + (cU >>> 10), 56320 + (1023 & cU))) : EU += String.fromCharCode(cU)
            } else EU += String.fromCharCode((15 & HU) << 12 | (63 & UU[++XU]) << 6 | 63 & UU[++XU]);
        else EU += String.fromCharCode((31 & HU) << 6 | 63 & UU[++XU]);
        else EU += String.fromCharCode(HU)
      }
      return pU.offset += aU, EU
    }

    function hp(UU, pU) {
      return Dp(UU, pU) << 24 >> 24
    }

    function Dp(UU, pU) {
      return UU[pU.offset++]
    }

    function vp(UU, pU) {
      return Ap(UU, pU) << 16 >> 16
    }

    function Ap(UU, pU) {
      return UU[pU.offset++] | UU[pU.offset++] << 8
    }

    function np(UU, pU) {
      return UU[pU.offset++] | UU[pU.offset++] << 8 | UU[pU.offset++] << 16 | UU[pU.offset++] << 24
    }

    function Mp(UU, pU) {
      return np(UU, pU) >>> 0
    }

    function Kp(UU, pU) {
      return Ep[0] = np(UU, pU), cp[0]
    }

    function Vp(UU, pU) {
      return Ep[0] = np(UU, pU), Ep[1] = np(UU, pU), Xp[0]
    }

    function bp(UU, pU) {
      const aU = Mp(UU, pU);
      return np(UU, pU) * Math.pow(2, 32) + aU
    }

    function Cp(UU, pU) {
      const aU = Mp(UU, pU);
      return Mp(UU, pU) * Math.pow(2, 32) + aU
    }
    const rp = {
        utf8Read: sp,
        int8: hp,
        uint8: Dp,
        int16: vp,
        uint16: Ap,
        int32: np,
        uint32: Mp,
        float32: Kp,
        float64: Vp,
        int64: bp,
        uint64: Cp,
        bigint64: function(UU, pU) {
          return Ep[0] = np(UU, pU), Ep[1] = np(UU, pU), Hp[0]
        },
        biguint64: function(UU, pU) {
          return Ep[0] = np(UU, pU), Ep[1] = np(UU, pU), dp[0]
        },
        boolean: function(UU, pU) {
          return Dp(UU, pU) > 0
        },
        string: function(UU, pU) {
          const aU = UU[pU.offset++];
          let EU;
          return aU < 192 ? EU = 31 & aU : 217 === aU ? EU = Dp(UU, pU) : 218 === aU ? EU = Ap(UU, pU) : 219 === aU && (EU = Mp(UU, pU)), sp(UU, pU, EU)
        },
        number: function(UU, pU) {
          const aU = UU[pU.offset++];
          return aU < 128 ? aU : 202 === aU ? Kp(UU, pU) : 203 === aU ? Vp(UU, pU) : 204 === aU ? Dp(UU, pU) : 205 === aU ? Ap(UU, pU) : 206 === aU ? Mp(UU, pU) : 207 === aU ? Cp(UU, pU) : 208 === aU ? hp(UU, pU) : 209 === aU ? vp(UU, pU) : 210 === aU ? np(UU, pU) : 211 === aU ? bp(UU, pU) : aU > 223 ? -1 * (255 - aU + 1) : void 0
        },
        stringCheck: function(UU, pU) {
          const aU = UU[pU.offset];
          return aU < 192 && aU > 160 || 217 === aU || 218 === aU || 219 === aU
        }
      },
      Tp = {},
      fp = new Map;

    function Wp(UU, pU) {
      pU.constructor && (Object.prototype.hasOwnProperty.call(pU, "constructor") && null == pU.constructor[Symbol.metadata] && XU(pU.constructor), fp.set(pU.constructor, UU), Tp[UU] = pU), pU.encode && (pp[UU] = pU.encode), pU.decode && (rp[UU] = pU.decode)
    }

    function qp(UU) {
      for (const pU in UU) Wp(pU, UU[pU]);
      return UU => SE(UU)
    }
    const lp = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function Rp() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function Fp(UU) {
      return UU._stream ??= Rp()
    }

    function Pp(UU, pU, aU) {
      0 === pU.activeViews.size && Fp(UU).broadcastPending.add(aU)
    }

    function Ip(UU, pU, aU, EU) {
      const XU = UU._stream;
      if (void 0 === XU) return !0;
      let dU = !1;
      return XU.broadcastPending.delete(EU) ? dU = !0 : XU.sentBroadcast.delete(EU) && XU.broadcastDeletes.add(EU), pU.forEachActiveView((UU => {
        const pU = XU.pendingByView.get(UU.id);
        if (pU?.has(EU)) return pU.delete(EU), void(dU = !0);
        const HU = XU.sentByView.get(UU.id);
        if (HU?.has(EU)) {
          HU.delete(EU);
          let pU = UU.changes.get(aU);
          void 0 === pU && (pU = new Map, UU.changes.set(aU, pU)), pU.set(EU, cU.DELETE)
        }
      })), dU
    }

    function Zp(UU, pU, aU) {
      const EU = UU._stream;
      if (void 0 !== EU) {
        EU.broadcastPending.clear();
        for (const UU of EU.sentBroadcast) EU.broadcastDeletes.add(UU);
        EU.sentBroadcast.clear(), pU.forEachActiveView((UU => {
          EU.pendingByView.get(UU.id)?.clear();
          const pU = EU.sentByView.get(UU.id);
          if (void 0 !== pU && pU.size > 0) {
            let EU = UU.changes.get(aU);
            void 0 === EU && (EU = new Map, UU.changes.set(aU, EU));
            for (const UU of pU) EU.set(UU, cU.DELETE);
            pU.clear()
          }
        }))
      }
    }

    function xp(UU, pU) {
      const aU = UU._stream?.pendingByView;
      if (void 0 === aU) return !1;
      for (const [EU, cU] of aU)
        if (cU.size > 0 && void 0 !== pU.activeViews.get(EU)?.deref()) return !0;
      return !1
    }

    function zp(UU) {
      const pU = UU._stream;
      return void 0 !== pU && (pU.broadcastPending.size > 0 || pU.broadcastDeletes.size > 0)
    }

    function Bp(UU, pU, aU) {
      const EU = Fp(UU);
      let cU = EU.pendingByView.get(pU);
      void 0 === cU && (cU = new Set, EU.pendingByView.set(pU, cU)), cU.add(aU)
    }

    function Yp(UU, pU, aU, EU, XU) {
      const dU = UU._stream;
      if (void 0 === dU) return !1;
      const HU = dU.pendingByView.get(pU);
      if (HU?.has(EU)) return HU.delete(EU), !1;
      const sU = dU.sentByView.get(pU);
      if (sU?.has(EU)) {
        sU.delete(EU);
        let UU = XU.get(aU);
        return void 0 === UU && (UU = new Map, XU.set(aU, UU)), UU.set(EU, cU.DELETE), !0
      }
      return !1
    }

    function Np(UU, pU) {
      const aU = UU._stream;
      void 0 !== aU && (aU.pendingByView.delete(pU), aU.sentByView.delete(pU), aU.priorityByView?.delete(pU))
    }
    const Lp = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function Gp(UU) {
      if (null == UU || "object" !== typeof UU) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: pU,
        max: aU
      } = UU;
      if ("number" !== typeof pU || "number" !== typeof aU || !(aU > pU) || !Number.isFinite(pU) || !Number.isFinite(aU)) throw new Error(`t.quantized(): require finite min < max (got min=${pU}, max=${aU}).`);
      const EU = UU.bits ?? 16;
      if (8 !== EU && 16 !== EU && 32 !== EU) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${EU}).`);
      const cU = UU.mode ?? "clamp";
      if ("clamp" !== cU && "wrap" !== cU) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(cU)}).`);
      const XU = "wrap" === cU,
        dU = Math.pow(2, EU);
      return {
        min: pU,
        max: aU,
        bits: EU,
        wrap: XU,
        wire: Lp[EU],
        range: aU - pU,
        span: XU ? dU : pU === -aU ? dU - 2 : dU - 1
      }
    }

    function Sp(UU) {
      return null !== UU && "object" === typeof UU && void 0 !== UU.quantized
    }

    function ip(UU, pU) {
      if (UU.wrap) {
        if (!Number.isFinite(pU)) return 0;
        const aU = UU.range;
        let EU = (pU - UU.min) % aU;
        EU < 0 && (EU += aU);
        const cU = UU.span;
        return Math.floor(EU / aU * cU + .5) % cU
      }
      if (pU !== pU) return 0;
      const aU = pU < UU.min ? UU.min : pU > UU.max ? UU.max : pU;
      return Math.floor((aU - UU.min) / UU.range * UU.span + .5)
    }

    function jp(UU, pU) {
      return UU.min + pU / UU.span * UU.range
    }

    function ep(UU) {
      const pU = pp[UU.wire];
      return (aU, EU, cU) => pU(aU, ip(UU, EU), cU)
    }

    function Qp(UU, pU, aU) {
      return jp(UU, (0, rp[UU.wire])(pU, aU))
    }
    class tp {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(UU) {
        const pU = Object.getPrototypeOf(UU);
        if (pU !== Uc) {
          let aU = tp.inheritedTypes.get(pU);
          aU || (aU = new Set, tp.inheritedTypes.set(pU, aU)), aU.add(UU)
        }
      }
      static cache(UU) {
        let pU = tp.cachedContexts.get(UU);
        return pU || (pU = new tp(UU), tp.cachedContexts.set(UU, pU)), pU
      }
      constructor(UU) {
        UU && this.discoverTypes(UU)
      }
      has(UU) {
        return this.schemas.has(UU)
      }
      get(UU) {
        return this.types[UU]
      }
      add(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(UU) && (this.types[pU] = UU, null == UU[Symbol.metadata] && Op.initialize(UU), this.schemas.set(UU, pU), !0)
      }
      getTypeId(UU) {
        return this.schemas.get(UU)
      }
      discoverTypes(UU) {
        if (!this.add(UU)) return;
        tp.inheritedTypes.get(UU)?.forEach((UU => {
          this.discoverTypes(UU)
        }));
        let pU = UU;
        for (;
          (pU = Object.getPrototypeOf(pU)) && pU !== Uc && pU !== Function.prototype;) this.discoverTypes(pU);
        const aU = UU[Symbol.metadata];
        (aU[IU] || aU[YU]) && (this.hasFilters = !0);
        for (const EU in aU) {
          const UU = aU[EU].type;
          if ("string" !== typeof UU && !Sp(UU))
            if ("function" === typeof UU) this.discoverTypes(UU);
            else {
              const pU = Object.values(UU)[0];
              if ("string" === typeof pU) continue;
              this.discoverTypes(pU)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function Jp(UU) {
      const pU = kp(UU);
      return pU ? {
        complexTypeKlass: Tp[pU],
        childType: UU[pU]
      } : {
        complexTypeKlass: !1,
        childType: UU
      }
    }

    function yp(UU, pU) {
      const aU = op(UU),
        EU = kp(aU),
        cU = EU && kp(aU[EU]);
      if (cU) throw new Error(`${pU?`${pU}: `:""}@colyseus/schema: nested collections are not supported ("${EU}" of "${cU}"). Collections can only hold primitive types or Schema classes, wrap the inner ${cU} in a Schema class.`);
      return aU
    }

    function kp(UU) {
      return "object" === typeof UU && null !== UU ? Object.keys(UU).find((UU => void 0 !== Tp[UU])) : void 0
    }

    function op(UU) {
      if ("object" !== typeof UU || null === UU) return UU;
      if (Array.isArray(UU)) return {
        array: op(UU[0])
      };
      const pU = gp(UU);
      if (pU) return pU;
      if (Sp(UU)) return "string" === typeof UU.quantized.wire ? UU : {
        quantized: Gp(UU.quantized)
      };
      if (void 0 !== UU.type) return op(UU.type);
      const aU = kp(UU);
      return aU && (UU[aU] = op(UU[aU])), UU
    }

    function gp(UU) {
      const pU = Object.keys(UU),
        aU = pU.filter((UU => /\d+/.test(UU)));
      return aU.length > 0 && aU.length === pU.length / 2 && UU[UU[aU[0]]] == aU[0] ? "number" : pU.length > 0 && pU.every((pU => UU[pU] === pU)) ? "string" : void 0
    }
    const mp = [PU, xU, zU, BU, uU, YU, RU];

    function wp(UU, pU, aU) {
      UU[pU] || Object.defineProperty(UU, pU, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), UU[pU].push(aU)
    }
    const Op = {
        addField(UU, pU, aU, EU, cU) {
          if (pU >= 63) throw new Error(`Can't define field '${aU}'.\nSchema instances may only have up to 63 fields.`);
          UU[pU] = Object.assign(UU[pU] || {}, {
            type: EU,
            index: pU,
            name: aU
          }), Object.defineProperty(UU, qU, {
            value: UU[qU] || {},
            enumerable: !1,
            configurable: !0
          }), UU[qU][aU] = cU || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(UU, FU, {
            value: pU,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(UU, aU, {
            value: pU,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof UU[pU].type || Sp(UU[pU].type) || (void 0 === UU[PU] && Object.defineProperty(UU, PU, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), UU[PU].push(pU));
          const XU = UU[pU].type;
          if (XU && "object" === typeof XU && void 0 !== XU.stream) {
            if (void 0 !== XU.array) throw new Error(lp);
            UU[pU].stream = !0, UU[YU] || Object.defineProperty(UU, YU, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), UU[YU].includes(pU) || UU[YU].push(pU);
            const cU = EU?.priority;
            "function" === typeof cU && Op.setStreamPriority(UU, aU, cU)
          }
        },
        setTag(UU, pU, aU) {
          const EU = UU[pU];
          if (UU[EU].tag = aU, UU[IU] || (Object.defineProperty(UU, IU, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(UU, ZU, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), UU[IU].push(EU), aU < 0) UU[ZU][aU] || (UU[ZU][aU] = []), UU[ZU][aU].push(EU);
          else
            for (let cU = aU; cU > 0; cU &= cU - 1) {
              const pU = cU & -cU;
              UU[ZU][pU] || (UU[ZU][pU] = []), UU[ZU][pU].push(EU)
            }
        },
        setUnreliable(UU, pU) {
          const aU = UU[pU];
          if ("string" !== typeof UU[aU].type) throw new Error(`@unreliable cannot be applied to ref-type field "${pU}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          UU[aU].unreliable = !0, UU[xU] || Object.defineProperty(UU, xU, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), UU[xU].push(aU)
        },
        setPatchOnly(UU, pU) {
          const aU = UU[pU];
          if (UU[aU].fullStateOnly) throw new Error(`field "${pU}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          UU[aU].patchOnly = !0, wp(UU, zU, aU), wp(UU, BU, aU)
        },
        setDeprecated(UU, pU) {
          const aU = UU[pU];
          UU[aU].deprecated = !0, wp(UU, BU, aU), Object.defineProperty(UU, aU, {
            value: UU[aU],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(UU, pU) {
          const aU = UU[pU];
          if (UU[aU].patchOnly) throw new Error(`field "${pU}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          UU[aU].fullStateOnly = !0, wp(UU, uU, aU)
        },
        setStream(UU, pU) {
          const aU = UU[pU];
          UU[aU].stream = !0, UU[YU] || Object.defineProperty(UU, YU, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), UU[YU].push(aU)
        },
        setStreamPriority(UU, pU, aU) {
          const EU = UU[pU];
          UU[NU] || Object.defineProperty(UU, NU, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), UU[NU][EU] = aU
        },
        getStreamPriority: (UU, pU) => UU?.[NU]?.[pU],
        defineField(UU, pU, aU, EU, cU) {
          const XU = yp(cU, `${UU.name}.${EU}`),
            {
              complexTypeKlass: dU,
              childType: HU
            } = Jp(XU);
          Op.addField(pU, aU, EU, XU, JE(EU, aU, HU, dU)), pU[qU][EU] && Object.defineProperty(UU.prototype, EU, pU[qU][EU]), ("string" === typeof XU || Sp(XU)) && (pU[RU] || Object.defineProperty(pU, RU, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), pU[RU][aU] = "string" === typeof XU ? pp[XU] : ep(XU.quantized))
        },
        setFields(UU, pU) {
          const aU = UU.prototype.constructor;
          tp.register(aU);
          const EU = Object.getPrototypeOf(aU),
            cU = EU && EU[Symbol.metadata],
            XU = Op.initialize(aU);
          aU[sU] || (aU[sU] = Uc[sU]), aU[hU] || (aU[hU] = Uc[hU]), aU[DU] || (aU[DU] = Uc[DU]), aU.prototype.toJSON || (aU.prototype.toJSON = Uc.prototype.toJSON);
          let dU = XU[FU] ?? (cU && cU[FU]) ?? -1;
          dU++, XU[RU] || Object.defineProperty(XU, RU, {
            value: cU?.[RU] ? [...cU[RU]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const HU in pU) {
            if (void 0 !== XU[HU]) throw new Error(`@colyseus/schema: Duplicate '${HU}' definition on '${aU.name||"(anonymous)"}'.`);
            Op.defineField(aU, XU, dU, HU, pU[HU]), dU++
          }
          return UU
        },
        isDeprecated: (UU, pU) => !0 === UU[pU].deprecated,
        initialize(UU) {
          const pU = Object.getPrototypeOf(UU),
            aU = pU[Symbol.metadata];
          let EU = UU[Symbol.metadata] ?? Object.create(null);
          if (pU !== Uc && EU === aU && (EU = Object.create(null), aU)) {
            Object.setPrototypeOf(EU, aU), Object.defineProperty(EU, FU, {
              value: aU[FU],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== aU[IU] && (Object.defineProperty(EU, IU, {
              value: [...aU[IU]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(EU, ZU, {
              value: {
                ...aU[ZU]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const UU of mp) {
              const pU = aU[UU];
              void 0 !== pU && Object.defineProperty(EU, UU, {
                value: [...pU],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(EU, qU, {
              value: {
                ...aU[qU]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(UU, Symbol.metadata, {
            value: EU,
            writable: !1,
            configurable: !0
          }), EU
        },
        isValidInstance: UU => UU.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(UU.constructor[Symbol.metadata], FU),
        getFields(UU) {
          const pU = UU[Symbol.metadata],
            aU = {};
          for (let EU = 0; EU <= pU[FU]; EU++) aU[pU[EU].name] = pU[EU].type;
          return aU
        },
        hasViewTagAtIndex: (UU, pU) => UU?.[IU]?.includes(pU),
        hasUnreliableAtIndex: (UU, pU) => UU?.[xU]?.includes(pU),
        hasPatchOnlyAtIndex: (UU, pU) => UU?.[zU]?.includes(pU),
        hasFullStateOnlyAtIndex: (UU, pU) => UU?.[uU]?.includes(pU),
        hasStreamAtIndex: (UU, pU) => UU?.[YU]?.includes(pU)
      },
      Ua = (UU, pU, aU) => UU(pU, aU);
    class pa {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(UU) {
        this.ops = new Uint8Array(Math.max(UU + 1, 1))
      }
      record(UU, pU) {
        const aU = this.ops[UU];
        0 === aU ? this.ops[UU] = pU : (aU === cU.DELETE || aU === cU.ADD && pU === cU.DELETE_AND_ADD) && (this.ops[UU] = cU.DELETE_AND_ADD), UU < 32 ? this.dirtyLow |= 1 << UU : this.dirtyHigh |= 1 << UU - 32
      }
      recordDelete(UU, pU) {
        this.ops[UU] = pU, UU < 32 ? this.dirtyLow |= 1 << UU : this.dirtyHigh |= 1 << UU - 32
      }
      recordRaw(UU, pU) {
        this.record(UU, pU)
      }
      operationAt(UU) {
        const pU = this.ops[UU];
        return 0 === pU ? void 0 : pU
      }
      setOperationAt(UU, pU) {
        this.ops[UU] = pU
      }
      forEach(UU) {
        this.forEachWithCtx(UU, Ua)
      }
      forEachWithCtx(UU, pU) {
        let aU = this.dirtyLow,
          EU = this.dirtyHigh;
        const cU = this.ops;
        for (; 0 !== aU;) {
          const EU = aU & -aU,
            XU = 31 - Math.clz32(EU);
          aU ^= EU, pU(UU, XU, cU[XU])
        }
        for (; 0 !== EU;) {
          const aU = EU & -EU,
            XU = 31 - Math.clz32(aU) + 32;
          EU ^= aU, pU(UU, XU, cU[XU])
        }
      }
      size() {
        return Ea(this.dirtyLow) + Ea(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class aa {
      kF = new Map;
      pureOps = [];
      record(UU, pU) {
        const aU = this.kF.get(UU);
        void 0 === aU ? this.kF.set(UU, pU) : (aU === cU.DELETE || aU === cU.ADD && pU === cU.DELETE_AND_ADD) && this.kF.set(UU, cU.DELETE_AND_ADD)
      }
      recordDelete(UU, pU) {
        this.kF.set(UU, pU)
      }
      recordRaw(UU, pU) {
        this.kF.set(UU, pU)
      }
      recordPure(UU) {
        this.pureOps.push([this.kF.size, UU])
      }
      operationAt(UU) {
        return this.kF.get(UU)
      }
      setOperationAt(UU, pU) {
        this.kF.has(UU) && this.kF.set(UU, pU)
      }
      forEach(UU) {
        this.forEachWithCtx(UU, Ua)
      }
      forEachWithCtx(UU, pU) {
        const aU = this.pureOps;
        if (aU.length > 0) {
          let EU = 0,
            cU = 0;
          for (const [XU, dU] of this.kF) {
            for (; EU < aU.length && aU[EU][0] <= cU;) {
              const cU = aU[EU++][1];
              pU(UU, -cU, cU)
            }
            pU(UU, XU, dU), cU++
          }
          for (; EU < aU.length;) {
            const cU = aU[EU++][1];
            pU(UU, -cU, cU)
          }
        } else
          for (const [EU, cU] of this.kF) pU(UU, EU, cU)
      }
      size() {
        return this.kF.size + this.pureOps.length
      }
      has() {
        return this.kF.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.kF.clear(), this.pureOps.length = 0
      }
      shift(UU) {
        const pU = new Map;
        for (const [aU, EU] of this.kF) pU.set(aU + UU, EU);
        this.kF = pU
      }
    }

    function Ea(UU) {
      return 16843009 * ((UU = (858993459 & (UU -= UU >>> 1 & 1431655765)) + (UU >>> 2 & 858993459)) + (UU >>> 4) & 252645135) >>> 24
    }

    function ca(UU) {
      if (void 0 === UU) return 0;
      let pU = 0;
      for (let aU = 0, EU = UU.length; aU < EU; aU++) {
        const EU = UU[aU];
        EU < 32 && (pU |= 1 << EU)
      }
      return pU
    }

    function Xa(UU) {
      const pU = [],
        aU = [],
        EU = [],
        cU = [],
        XU = UU?.[FU];
      if (void 0 === XU) return {
        names: pU,
        types: aU,
        tags: EU,
        encoders: cU
      };
      const dU = UU[RU];
      for (let HU = 0; HU <= XU; HU++) {
        const XU = UU[HU];
        void 0 !== XU ? (pU[HU] = XU.name, aU[HU] = XU.type, EU[HU] = XU.tag, cU[HU] = dU?.[HU]) : (pU[HU] = void 0, aU[HU] = void 0, EU[HU] = void 0, cU[HU] = void 0)
      }
      return {
        names: pU,
        types: aU,
        tags: EU,
        encoders: cU
      }
    }

    function da(UU) {
      const pU = UU.constructor;
      if (Object.prototype.hasOwnProperty.call(pU, lU)) return pU[lU];
      const aU = pU[Symbol.metadata],
        EU = Op.isValidInstance(UU),
        cU = (aU?.[IU]?.length ?? 0) > 0,
        XU = Xa(aU),
        dU = EU && !cU ? void 0 : pU[vU],
        HU = {
          encoder: pU[hU],
          filter: dU,
          metadata: aU,
          isSchema: EU,
          filterBitmask: EU ? ca(aU?.[IU]) : 0,
          hasAnyFullStateOnly: (aU?.[uU]?.length ?? 0) > 0,
          hasAnyUnreliable: (aU?.[xU]?.length ?? 0) > 0,
          hasAnyStream: (aU?.[YU]?.length ?? 0) > 0,
          hasAnyView: cU,
          fullStateOnlyBitmask: ca(aU?.[uU]),
          unreliableBitmask: ca(aU?.[xU]),
          streamBitmask: ca(aU?.[YU]),
          names: XU.names,
          types: XU.types,
          tags: XU.tags,
          encoders: XU.encoders
        };
      return Object.defineProperty(pU, lU, {
        value: HU,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), HU
    }

    function Ha(UU, pU, aU) {
      if (UU.parentRef) {
        if (UU.parentRef[KU] === pU[KU]) return void(UU._parentIndex = aU);
        if (va(UU, ((UU, aU) => UU[KU] === pU[KU]))) return void(UU._parentIndex = aU)
      }
      void 0 === UU.parentRef ? (UU.parentRef = pU, UU._parentIndex = aU) : (UU.extraParents = {
        ref: UU.parentRef,
        index: UU._parentIndex,
        next: UU.extraParents
      }, UU.parentRef = pU, UU._parentIndex = aU)
    }

    function sa(UU, pU, aU) {
      if (void 0 !== UU.extraParents)
        if (UU.parentRef[KU] !== pU[KU]) {
          for (let EU = UU.extraParents; void 0 !== EU; EU = EU.next)
            if (EU.ref[KU] === pU[KU]) return void(EU.index = aU)
        } else UU._parentIndex = aU;
      else UU._parentIndex = aU
    }

    function ha(UU, pU) {
      if (UU.parentRef && UU.parentRef[KU] === pU[KU]) return UU.extraParents ? (UU.parentRef = UU.extraParents.ref, UU._parentIndex = UU.extraParents.index, UU.extraParents = UU.extraParents.next) : (UU.parentRef = void 0, UU._parentIndex = void 0), !0;
      let aU = UU.extraParents,
        EU = null;
      for (; aU;) {
        if (aU.ref[KU] === pU[KU]) return EU ? EU.next = aU.next : UU.extraParents = aU.next, !0;
        EU = aU, aU = aU.next
      }
      return void 0 === UU.parentRef
    }

    function Da(UU, pU) {
      if (void 0 !== UU.parentRef && pU(UU.parentRef, UU._parentIndex)) return {
        ref: UU.parentRef,
        index: UU._parentIndex
      };
      for (let aU = UU.extraParents; void 0 !== aU; aU = aU.next)
        if (pU(aU.ref, aU.index)) return {
          ref: aU.ref,
          index: aU.index
        }
    }

    function va(UU, pU) {
      if (void 0 !== UU.parentRef && pU(UU.parentRef, UU._parentIndex)) return !0;
      for (let aU = UU.extraParents; void 0 !== aU; aU = aU.next)
        if (pU(aU.ref, aU.index)) return !0;
      return !1
    }

    function Aa(UU, pU) {
      if (UU.parentRef && UU.parentRef[KU] === pU[KU]) return UU._parentIndex;
      for (let aU = UU.extraParents; void 0 !== aU; aU = aU.next)
        if (aU.ref[KU] === pU[KU]) return aU.index
    }

    function na(UU) {
      const pU = [];
      UU.parentRef && pU.push({
        ref: UU.parentRef,
        index: UU._parentIndex
      });
      let aU = UU.extraParents;
      for (; aU;) pU.push({
        ref: aU.ref,
        index: aU.index
      }), aU = aU.next;
      return pU
    }

    function Ma(UU, pU, aU) {
      const EU = pU.refTarget;
      if (pU.isArray) {
        const pU = EU.items,
          cU = pU[aU];
        if (void 0 !== cU && cU[KU] === UU) return !0;
        for (let aU = 0, EU = pU.length; aU < EU; aU++) {
          const EU = pU[aU];
          if (void 0 !== EU && EU[KU] === UU) return !0
        }
        return !1
      }
      const cU = pU.getValue(aU);
      return void 0 !== cU && cU[KU] === UU
    }
    const Ka = (UU, pU) => {
        UU.isFieldUnreliable(pU) ? UU.ensureUnreliableRecorder().record(pU, cU.ADD) : UU.record(pU, cU.ADD)
      },
      Va = (UU, pU) => UU(pU);

    function ba(UU, pU, aU) {
      const EU = UU.refTarget;
      if (void 0 !== EU[VU]) {
        if (UU.isPatchOnly) return;
        if (Array.isArray(EU.items)) {
          const UU = EU.items;
          for (let EU = 0, cU = UU.length; EU < cU; EU++) void 0 !== UU[EU] && aU(pU, EU)
        } else if (void 0 !== EU.journal)
          for (const [UU, cU] of EU.journal.keyByIndex) EU.$items.has(cU) && aU(pU, UU);
        else if (void 0 !== EU.$items)
          for (const UU of EU.$items.keys()) aU(pU, UU)
      } else {
        const cU = UU.metadata;
        if (!cU) return;
        const XU = cU[FU] ?? -1,
          dU = cU[BU],
          HU = UU.encDescriptor.names;
        for (let UU = 0; UU <= XU; UU++) {
          const cU = HU[UU];
          if (void 0 === cU) continue;
          if (dU && dU.includes(UU)) continue;
          const XU = EU[cU];
          void 0 !== XU && null !== XU && aU(pU, UU)
        }
      }
    }

    function Ca(UU, pU, aU, EU) {
      ra(UU, pU, aU), UU.isFullStateOnly || (UU.has() && UU.root?.enqueueChangeTree(UU), UU.unreliableRecorder?.has() && UU.root?.enqueueUnreliable(UU), UU.has() || UU.unreliableRecorder?.has() || UU.root?.enqueueChangeTree(UU))
    }

    function ra(UU, pU, aU) {
      if (!pU) return;
      const EU = pU[KU],
        cU = !EU._isSchema;
      let XU;
      cU ? (pU = EU.parent, aU = EU.parentIndex, XU = pU?.[KU].metadata) : XU = EU.metadata;
      const dU = (XU?.[zU]?.includes(aU) ? ja : 0) | (XU?.[uU]?.includes(aU) ? ea : 0),
        HU = EU.flags & Ja | dU,
        sU = UU.flags;
      UU.flags = sU | HU;
      HU & ~sU & ea && (UU.reset(), UU.unreliableRecorder?.reset());
      const hU = UU.root?.types;
      if (!hU?.hasFilters) return;
      const DU = XU?.[IU]?.includes(aU) ?? !1,
        vU = XU?.[YU]?.includes(aU) ?? !1,
        AU = EU.isFiltered || DU || vU;
      if (UU.isFiltered = AU, vU && !cU) {
        UU.isStreamCollection = !0;
        const pU = Fp(UU.ref);
        if (void 0 === pU.priority) {
          const UU = Op.getStreamPriority(XU, aU);
          void 0 !== UU && (pU.priority = UU)
        }
        UU.root?.registerStream(UU.ref)
      }
      if (AU) {
        const pU = fa(UU);
        UU.isVisibilitySharedWithParent = EU.isFiltered && pU && !vU && (!DU || cU && XU[aU].tag !== BE)
      }
    }

    function Ta(UU) {
      const pU = UU.pendingFilterRefresh;
      for (let aU = 0; aU < pU.length; aU++) {
        const UU = pU[aU];
        0 !== (UU.flags & ta) && Wa(UU)
      }
      pU.length = 0
    }

    function fa(UU) {
      return UU._isSchema || "string" !== typeof UU.refTarget[VU]
    }

    function Wa(UU) {
      UU.flags &= ~ta;
      const pU = UU.root;
      if (void 0 === pU || void 0 === UU.parentRef) return;
      const aU = fa(UU);
      let EU = Pa(UU, UU.parentRef, UU._parentIndex, aU);
      for (let XU = UU.extraParents; void 0 !== XU && EU !== Fa; XU = XU.next) EU |= Pa(UU, XU.ref, XU.index, aU);
      if (0 === EU) return;
      UU.isVisibilitySharedWithParent = 0 !== (EU & Ra);
      const cU = 0 === (EU & la);
      cU !== UU.isFiltered && (UU.isFiltered = cU, cU || UU.isFullStateOnly || (UU.forEachLiveWithCtx(UU, Ka), UU.has() && pU.enqueueChangeTree(UU), UU.unreliableRecorder?.has() && pU.enqueueUnreliable(UU)), UU.forEachChildWithCtx(UU, Ia))
    }
    const qa = 1,
      la = 2,
      Ra = 4,
      Fa = qa | la | Ra;

    function Pa(UU, pU, aU, EU) {
      const cU = pU[KU];
      if (cU.root !== UU.root || !Ma(UU, cU, aU)) return 0;
      cU.flags & ta && Wa(cU);
      let XU = qa;
      if (cU._isSchema) {
        void 0 !== cU.encDescriptor.tags[aU] || cU.isFieldStream(aU) || (cU.isFiltered ? EU && (XU |= Ra) : XU |= la)
      } else if (cU.isFiltered) {
        if (EU && !cU.isStreamCollection) {
          const UU = cU.parent?.[KU];
          (UU?._isSchema ? UU.encDescriptor.tags[cU.parentIndex] : void 0) !== BE && (XU |= Ra)
        }
      } else XU |= la;
      return XU
    }
    const Ia = (UU, pU, aU) => {
      Wa(pU)
    };

    function Za(UU, pU, aU, EU) {
      const cU = UU.subscribedViews;
      if (void 0 === cU) return;
      const XU = UU.isStreamCollection,
        dU = XU ? UU.ref : void 0,
        HU = XU ? void 0 : aU[KU];
      for (let sU = 0, hU = cU.length; sU < hU; sU++) {
        let UU = cU[sU];
        for (; 0 !== UU;) {
          const aU = UU & -UU;
          UU ^= aU;
          const hU = 32 * sU + (31 - Math.clz32(aU)),
            DU = EU.activeViews.get(hU),
            vU = DU?.deref();
          void 0 !== vU ? XU ? Bp(dU, hU, pU) : void 0 !== HU && vU.markVisible(HU) : cU[sU] &= ~aU
        }
      }
    }

    function xa(UU, pU) {
      UU.root = pU;
      const aU = pU.add(UU);
      Ca(UU, UU.parent, UU.parentIndex), aU && ua(UU, pU, Ya)
    }

    function za(UU, pU, aU, EU) {
      if (UU.addParent(pU, EU), !aU) return;
      const cU = aU.add(UU);
      aU !== UU.root && (UU.root = aU, Ca(UU, pU, EU));
      const XU = pU?.[KU];
      if (void 0 !== XU && void 0 !== XU.subscribedViews && void 0 !== pU[VU] && Za(XU, EU, UU.ref, aU), cU) {
        let pU = Na[La];
        void 0 === pU && (pU = {
          parentRef: void 0,
          root: void 0
        }, Na[La] = pU), pU.parentRef = UU.ref, pU.root = aU, La++, ua(UU, pU, Ga), La--
      }
    }

    function Ba(UU, pU, aU) {
      UU(pU, aU)
    }

    function ua(UU, pU, aU) {
      const EU = UU.refTarget;
      if (EU[VU]) {
        if ("string" !== typeof EU[VU]) {
          const UU = EU.items;
          if (void 0 !== UU)
            for (let EU = 0, cU = UU.length; EU < cU; EU++) {
              const cU = UU[EU];
              cU && aU(pU, cU[KU], EU)
            } else {
              const UU = EU.$items,
                cU = EU._collectionIndexes;
              for (const EU of UU.keys()) {
                const XU = UU.get(EU);
                XU && aU(pU, XU[KU], cU?.[EU] ?? EU)
              }
            }
        }
      } else {
        const cU = UU.metadata,
          XU = cU?.[PU];
        if (!XU) return;
        const dU = UU.encDescriptor.names;
        for (let UU = 0, HU = XU.length; UU < HU; UU++) {
          const cU = XU[UU],
            HU = EU[dU[cU]];
          HU && aU(pU, HU[KU], cU)
        }
      }
    }

    function Ya(UU, pU, aU) {
      pU.root !== UU ? pU.setRoot(UU) : UU.add(pU)
    }
    const Na = [];
    let La = 0;

    function Ga(UU, pU, aU) {
      if (pU.root === UU.root) return UU.root.add(pU), void UU.root.moveNextToParent(pU);
      pU.setParent(UU.parentRef, UU.root, aU)
    }

    function Sa(UU, pU, aU) {
      const EU = (3 & aU) << 3;
      return aU < 4 ? UU >>> EU & 255 : pU >>> EU & 255
    }
    const ia = (UU, pU, aU) => UU(pU, aU);
    const ja = 16,
      ea = 32,
      Qa = 128,
      ta = 256,
      Ja = ja | ea;
    class ya {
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
      set isFiltered(UU) {
        this.flags = UU ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(UU) {
        this.flags = UU ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(UU) {
        this.flags = UU ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(UU) {
        this.flags = UU ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & ja)
      }
      set isPatchOnly(UU) {
        this.flags = UU ? this.flags | ja : this.flags & ~ja
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & ea)
      }
      set isFullStateOnly(UU) {
        this.flags = UU ? this.flags | ea : this.flags & ~ea
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(UU) {
        this.flags = UU ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & Qa)
      }
      set needsRestage(UU) {
        this.flags = UU ? this.flags | Qa : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new pa(this.metadata?.[FU] ?? 0) : new aa), this.unreliableRecorder
      }
      isFieldUnreliable(UU) {
        const pU = this.encDescriptor;
        return !!pU.hasAnyUnreliable && (UU < 32 ? 0 !== (pU.unreliableBitmask & 1 << UU) : Op.hasUnreliableAtIndex(this.metadata, UU))
      }
      isFieldFullStateOnly(UU) {
        if (this.isFullStateOnly) return !0;
        const pU = this.encDescriptor;
        return !!pU.hasAnyFullStateOnly && (UU < 32 ? 0 !== (pU.fullStateOnlyBitmask & 1 << UU) : Op.hasFullStateOnlyAtIndex(this.metadata, UU))
      }
      isFieldStream(UU) {
        const pU = this.encDescriptor;
        return !!pU.hasAnyStream && (UU < 32 ? 0 !== (pU.streamBitmask & 1 << UU) : Op.hasStreamAtIndex(this.metadata, UU))
      }
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
        this.ref = UU, this.refTarget = pU;
        const aU = da(UU);
        this.encDescriptor = aU, this.metadata = aU.metadata;
        const EU = aU.isSchema;
        if (this._isSchema = EU, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, EU) {
          const UU = this.metadata?.[FU] ?? 0;
          UU > 7 && (this.ops = new Uint8Array(UU + 1))
        } else this.collDirty = new Map
      }
      _opAt(UU) {
        const pU = this.ops;
        if (void 0 !== pU) return pU[UU];
        const aU = (3 & UU) << 3;
        return UU < 4 ? this.opsLow >>> aU & 255 : this.opsHigh >>> aU & 255
      }
      _opPut(UU, pU) {
        const aU = this.ops;
        if (void 0 !== aU) return void(aU[UU] = pU);
        const EU = (3 & UU) << 3,
          cU = ~(255 << EU);
        UU < 4 ? this.opsLow = this.opsLow & cU | pU << EU : this.opsHigh = this.opsHigh & cU | pU << EU
      }
      _markDirty(UU) {
        UU < 32 ? this.dirtyLow |= 1 << UU : this.dirtyHigh |= 1 << UU - 32
      }
      record(UU, pU) {
        if (this._isSchema) {
          const aU = this._opAt(UU);
          0 === aU ? this._opPut(UU, pU) : (aU === cU.DELETE || aU === cU.ADD && pU === cU.DELETE_AND_ADD) && this._opPut(UU, cU.DELETE_AND_ADD), this._markDirty(UU)
        } else {
          const aU = this.collDirty,
            EU = aU.get(UU);
          let XU;
          XU = void 0 === EU ? pU : EU === cU.DELETE || EU === cU.ADD && pU === cU.DELETE_AND_ADD ? cU.DELETE_AND_ADD : EU, aU.set(UU, XU)
        }
      }
      recordDelete(UU, pU) {
        this._isSchema ? (this._opPut(UU, pU), this._markDirty(UU)) : this.collDirty.set(UU, pU)
      }
      recordRaw(UU, pU) {
        this._isSchema ? (this._opPut(UU, pU), this._markDirty(UU)) : this.collDirty.set(UU, pU)
      }
      recordPure(UU) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, UU])
      }
      operationAt(UU) {
        if (this._isSchema) {
          const pU = this._opAt(UU);
          return 0 === pU ? void 0 : pU
        }
        return this.collDirty.get(UU)
      }
      setOperationAt(UU, pU) {
        if (this._isSchema) this._opPut(UU, pU);
        else {
          const aU = this.collDirty;
          aU.has(UU) && aU.set(UU, pU)
        }
      }
      forEach(UU) {
        this.forEachWithCtx(UU, ia)
      }
      forEachWithCtx(UU, pU) {
        if (this._isSchema) {
          let aU = this.dirtyLow,
            EU = this.dirtyHigh;
          const cU = this.ops;
          if (void 0 !== cU) {
            for (; 0 !== aU;) {
              const EU = aU & -aU,
                XU = 31 - Math.clz32(EU);
              aU ^= EU, pU(UU, XU, cU[XU])
            }
            for (; 0 !== EU;) {
              const aU = EU & -EU,
                XU = 31 - Math.clz32(aU) + 32;
              EU ^= aU, pU(UU, XU, cU[XU])
            }
          } else {
            const EU = this.opsLow,
              cU = this.opsHigh;
            for (; 0 !== aU;) {
              const XU = aU & -aU,
                dU = 31 - Math.clz32(XU);
              aU ^= XU, pU(UU, dU, Sa(EU, cU, dU))
            }
          }
          return
        }
        const aU = this.collDirty,
          EU = this.collPureOps;
        if (void 0 !== EU && EU.length > 0) {
          let cU = 0,
            XU = 0;
          for (const [dU, HU] of aU) {
            for (; cU < EU.length && EU[cU][0] <= XU;) {
              const aU = EU[cU++][1];
              pU(UU, -aU, aU)
            }
            pU(UU, dU, HU), XU++
          }
          for (; cU < EU.length;) {
            const aU = EU[cU++][1];
            pU(UU, -aU, aU)
          }
        } else
          for (const [cU, XU] of aU) pU(UU, cU, XU)
      }
      size() {
        return this._isSchema ? Ea(this.dirtyLow) + Ea(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(UU, pU) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const aU = this.collDirty,
          EU = new Map,
          XU = !this.paused && !this.isFullStateOnly;
        if (UU > 0)
          for (const [cU, dU] of aU) cU < UU && EU.set(cU, dU);
        if (XU)
          for (let dU = 0; dU < pU; dU++) EU.set(UU + dU, cU.ADD);
        for (const [cU, dU] of aU) cU >= UU && EU.set(cU + pU, dU);
        this.collDirty = EU, XU && this.root?.enqueueChangeTree(this)
      }
      removeAt(UU, pU) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const aU = this.collDirty,
          EU = UU + pU;
        let cU = !1;
        for (const dU of aU.keys())
          if (dU >= EU) {
            cU = !0;
            break
          } if (!cU) {
          for (let pU = UU; pU < EU; pU++) aU.delete(pU);
          return
        }
        const XU = new Map;
        for (const [dU, HU] of aU) dU < UU ? XU.set(dU, HU) : dU >= EU && XU.set(dU - pU, HU);
        this.collDirty = XU
      }
      unshift(UU) {
        this.insertAt(0, UU)
      }
      setRoot(UU) {
        xa(this, UU)
      }
      setParent(UU, pU, aU) {
        za(this, UU, pU, aU)
      }
      forEachChild(UU) {
        ua(this, UU, Ba)
      }
      forEachChildWithCtx(UU, pU) {
        ua(this, UU, pU)
      }
      forEachLive(UU) {
        ba(this, UU, Va)
      }
      forEachLiveWithCtx(UU, pU) {
        ba(this, UU, pU)
      }
      operation(UU) {
        this.paused || this.isFullStateOnly || (this.recordPure(UU), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(UU, pU, aU) {
        if (!this.paused && !this.isFieldFullStateOnly(UU)) {
          if (this.isFieldUnreliable(UU) && !this.isNew) {
            const EU = this.ensureUnreliableRecorder();
            return aU ? EU.recordRaw(UU, pU) : EU.record(UU, pU), void this.root?.enqueueUnreliable(this)
          }
          aU ? this.recordRaw(UU, pU) : this.record(UU, pU), this.root?.enqueueChangeTree(this)
        }
      }
      change(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cU.ADD;
        this._routeAndRecord(UU, pU, !1)
      }
      indexedOperation(UU, pU) {
        this._routeAndRecord(UU, pU, !0)
      }
      getChange(UU) {
        return this.operationAt(UU)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(UU) {
        const pU = this.paused;
        this.paused = !0;
        try {
          return UU()
        } finally {
          this.paused = pU
        }
      }
      markDirty(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cU.ADD;
        const aU = this.paused;
        this.paused = !1;
        try {
          this.change(UU, pU)
        } finally {
          this.paused = aU
        }
      }
      getValue(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[AU](UU, pU)
      }
      delete(UU, pU) {
        if (void 0 === UU) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${UU}'`)
          } catch (Zc) {
            console.warn(Zc)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(UU)) return this.getValue(UU);
        const aU = this.isFieldUnreliable(UU) && !this.isNew;
        aU ? this.ensureUnreliableRecorder().recordDelete(UU, pU ?? cU.DELETE) : this.recordDelete(UU, pU ?? cU.DELETE);
        const EU = this.getValue(UU);
        return EU && EU[KU] && this.root?.remove(EU[KU]), aU ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), EU
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[CU]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[CU]?.()
      }
      discard() {
        this._isSchema || this.refTarget[CU]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const UU = UU => {
          if (UU < 0) return;
          const pU = this.getValue(UU);
          pU && pU[KU] && pU[KU].discardAll()
        };
        this.forEach(UU), this.unreliableRecorder?.forEach(UU), this.discard()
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
      addParent(UU, pU) {
        Ha(this, UU, pU)
      }
      setParentIndex(UU, pU) {
        sa(this, UU, pU)
      }
      removeParent() {
        return ha(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(UU) {
        return Da(this, UU)
      }
      hasParent(UU) {
        return va(this, UU)
      }
      indexInParent(UU) {
        return Aa(this, UU)
      }
      getAllParents() {
        return na(this)
      }
    }
    class ka {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(UU) {
        this.ref = UU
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
      untracked(UU) {
        return UU()
      }
      markDirty() {}
      forEachChild(UU) {
        const pU = this.ref;
        if (pU[VU]) {
          if ("string" !== typeof pU[VU])
            for (const [aU, EU] of pU.entries()) EU && UU(EU[KU], pU._collectionIndexes?.[aU] ?? aU);
          return
        }
        const aU = pU.constructor,
          EU = aU?.[Symbol.metadata];
        if (!EU) return;
        const cU = EU[PU] ?? [];
        for (let XU = 0; XU < cU.length; XU++) {
          const aU = cU[XU],
            dU = pU[EU[aU].name];
          dU && UU(dU[KU], aU)
        }
      }
      forEachChildWithCtx(UU, pU) {
        this.forEachChild(((aU, EU) => pU(UU, aU, EU)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function oa(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
      var aU;
      Object.defineProperty(UU, KU, {
        value: (aU = pU, new ka(aU)),
        enumerable: !1,
        writable: !0
      })
    }

    function ga(UU, pU, aU, EU, XU, dU, sU) {
      void 0 !== sU ? sU(pU, EU, dU) : "string" === typeof aU ? pp[aU]?.(pU, EU, dU) : null != aU[Symbol.metadata] ? (pp.number(pU, EU[HU], dU), (XU & cU.ADD) === cU.ADD && UU.tryEncodeTypeId(pU, aU, EU.constructor, dU)) : pp.number(pU, EU[HU], dU)
    }
    const ma = function(UU, pU, aU, EU, XU, dU, HU, sU) {
        if (pU[dU.offset++] = 255 & (EU | XU), XU === cU.DELETE) return;
        const hU = aU.encDescriptor,
          DU = aU.ref,
          vU = DU[fU][EU] ?? DU[hU.names[EU]];
        ga(UU, pU, hU.types[EU], vU, XU, dU, hU.encoders[EU])
      },
      wa = function(UU, pU, aU, EU, XU, dU) {
        if (pU[dU.offset++] = 255 & XU, pp.number(pU, EU, dU), XU === cU.DELETE) return;
        const HU = aU.ref;
        if ((XU & cU.ADD) === cU.ADD) {
          const UU = HU.$indexes.get(EU);
          pp.string(pU, UU, dU)
        }
        ga(UU, pU, HU[VU], HU[AU](EU), XU, dU)
      },
      Oa = function(UU, pU, aU, EU, XU, dU) {
        if (pU[dU.offset++] = 255 & XU, pp.number(pU, EU, dU), XU === cU.DELETE) return;
        const HU = aU.ref;
        ga(UU, pU, HU[VU], HU[AU](EU), XU, dU)
      },
      UE = function(UU, pU, aU, EU, XU, dU) {
        const HU = aU.ref;
        (XU & cU.ADD) === cU.ADD && "function" === typeof HU.set ? wa(UU, pU, aU, EU, XU, dU) : Oa(UU, pU, aU, EU, XU, dU)
      },
      pE = function(UU, pU, aU, EU, XU, dU, sU, hU) {
        const DU = aU.refTarget,
          vU = DU[VU],
          nU = "string" !== typeof vU;
        let MU;
        if (hU && aU.isFiltered && nU) {
          const UU = DU.tmpItems[EU];
          if (!UU) return;
          if (MU = UU[HU], XU === cU.DELETE) XU = cU.DELETE_BY_REFID;
          else if ((XU & cU.ADD) === cU.ADD) XU = cU.ADD_BY_REFID;
          else if ((XU & cU.MOVE) === cU.MOVE) return
        } else if (XU === cU.DELETE && nU) {
          const UU = DU.tmpItems[EU];
          if (!UU) return;
          MU = UU[HU], XU = cU.DELETE_BY_REFID
        } else MU = EU;
        if (pU[dU.offset++] = 255 & XU, pp.number(pU, MU, dU), XU === cU.DELETE || XU === cU.DELETE_BY_REFID) return;
        ga(UU, pU, vU, DU[AU](EU, sU), XU, dU)
      };

    function aE(UU, pU, aU, EU, XU, dU, sU) {
      const hU = UU.resyncVisited;
      let DU = hU.get(UU.currentRefId);
      if (void 0 === DU && hU.set(UU.currentRefId, DU = new Set), DU.add(EU), void 0 !== XU && aU === cU.ADD && XU !== dU) {
        const aU = XU[HU];
        void 0 !== aU && (UU.root.removeRef(aU), sU?.push({
          ref: pU,
          refId: UU.currentRefId,
          op: cU.DELETE,
          dynamicIndex: EU,
          value: void 0,
          previousValue: XU
        }))
      }
    }

    function EE(UU, pU) {
      const aU = UU.resyncVisited;
      aU.has(pU) || aU.set(pU, new Set)
    }

    function cE(UU, pU) {
      UU.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : XE(UU, UU.state, new Set, pU)
    }

    function XE(UU, pU, aU, EU) {
      const cU = pU[HU];
      if (void 0 === cU || aU.has(cU)) return;
      aU.add(cU);
      const XU = pU.constructor[Symbol.metadata],
        dU = XU?.[PU];
      if (void 0 === dU) return;
      const sU = XU[zU];
      for (let HU = 0; HU < dU.length; HU++) {
        const cU = dU[HU];
        if (void 0 !== sU && sU.includes(cU)) continue;
        const hU = XU[cU],
          DU = pU[hU.name];
        DU && (Uc.is(hU.type) ? XE(UU, DU, aU, EU) : dE(UU, DU, aU, EU))
      }
    }

    function dE(UU, pU, aU, EU) {
      const XU = pU[bU] ?? pU,
        dU = XU[HU];
      if (void 0 === dU || aU.has(dU)) return;
      aU.add(dU);
      const sU = UU.resyncVisited.get(dU);
      if (void 0 === sU) return;
      const hU = UU.root;
      XU[MU](sU, ((UU, aU) => {
        EU?.push({
          ref: pU,
          refId: dU,
          op: cU.DELETE,
          dynamicIndex: aU,
          value: void 0,
          previousValue: UU
        });
        const XU = UU?.[HU];
        void 0 !== XU && hU.removeRef(XU)
      }), (pU => {
        Uc.isSchema(pU) && XE(UU, pU, aU, EU)
      }))
    }
    const HE = 1,
      sE = 2,
      hE = 3,
      DE = 4,
      vE = 5;

    function AE(UU, pU, aU, EU, XU, dU, sU, hU, DU) {
      const vU = UU.root;
      let AU;
      if ((pU & cU.DELETE) === cU.DELETE) {
        const UU = XU?.[HU];
        void 0 !== UU && vU.removeRef(UU), pU !== cU.DELETE_AND_ADD && aU[nU](EU), AU = void 0
      }
      if (pU === cU.DELETE);
      else if ("string" === typeof dU) AU = rp[dU](sU, hU);
      else if (Sp(dU)) AU = Qp(dU.quantized, sU, hU);
      else if (Uc.is(dU)) {
        const aU = rp.number(sU, hU);
        if (AU = vU.refs.get(aU), (pU & cU.ADD) === cU.ADD) {
          const EU = UU.getInstanceType(sU, hU, dU);
          AU || (AU = UU.createInstanceOfType(EU)), vU.addRef(aU, AU, AU !== XU || pU === cU.DELETE_AND_ADD && AU === XU)
        }
      } else {
        const aU = (MU = Object.keys(dU)[0], Tp[MU]),
          EU = rp.number(sU, hU);
        null !== UU.resyncVisited && EE(UU, EU);
        const nU = vU.refs.has(EU) ? XU || vU.refs.get(EU) : aU.constructor.initializeForDecoder();
        if (AU = nU.clone(!0), AU[VU] = Object.values(dU)[0], XU) {
          let UU = XU[HU];
          if (void 0 !== UU && EU !== UU) {
            (pU & cU.DELETE) !== cU.DELETE && vU.removeRef(UU);
            const aU = XU.entries();
            let EU;
            for (;
              (EU = aU.next()) && !EU.done;) {
              const [pU, aU] = EU.value;
              "object" === typeof aU && (UU = aU[HU]), DU?.push({
                ref: XU,
                refId: UU,
                op: cU.DELETE,
                field: pU,
                value: void 0,
                previousValue: aU
              })
            }
          }
        }
        vU.addRef(EU, AU, nU !== XU || pU === cU.DELETE_AND_ADD && nU === XU)
      }
      var MU;
      return AU
    }
    const nE = function(UU, pU, aU, EU, cU) {
        const XU = pU[aU.offset++],
          dU = EU.constructor[Symbol.metadata],
          HU = XU >> 6 << 6,
          sU = XU % (HU || 255),
          hU = dU[sU];
        if (void 0 === hU) return console.warn("@colyseus/schema: field not defined at", {
          index: sU,
          ref: EU.constructor.name,
          metadata: dU
        }), -1;
        const DU = !0 === hU.deprecated,
          vU = DU ? void 0 : EU[AU](sU),
          nU = AE(UU, HU, EU, sU, vU, hU.type, pU, aU, cU);
        DU || (null !== nU && void 0 !== nU && (EU[hU.name] = nU), vU !== nU && cU?.push({
          ref: EU,
          refId: UU.currentRefId,
          op: HU,
          field: hU.name,
          value: nU,
          previousValue: vU
        }))
      },
      ME = function(UU, pU, aU, EU, XU) {
        const dU = EU[bU] ?? EU,
          HU = pU[aU.offset++];
        if (HU === cU.CLEAR) return UU.removeChildRefs(dU, XU), void dU.clear();
        const sU = rp.number(pU, aU),
          hU = dU[VU],
          DU = dU.constructor.COLLECTION_KIND;
        let vU;
        (HU & cU.ADD) === cU.ADD ? DU === HE ? (vU = rp.string(pU, aU), dU.setIndex(sU, vU)) : vU = sU : vU = dU.getIndex(sU);
        const nU = dU[AU](sU),
          MU = AE(UU, HU, EU, sU, nU, hU, pU, aU, XU);
        if (null !== UU.resyncVisited && aE(UU, EU, HU, vU, nU, MU, XU), null !== MU && void 0 !== MU) switch (DU) {
          case HE:
            dU.$items.set(vU, MU);
            break;
          case sE:
            dU.$setAt(sU, MU, null !== UU.resyncVisited && HU === cU.ADD ? cU.REPLACE : HU);
            break;
          case hE:
          case DE:
          case vE:
            dU.$items.has(sU) || (dU.$items.set(sU, MU), "number" === typeof dU.$refId && sU >= dU.$refId && (dU.$refId = sU + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${dU.constructor?.name} \u2014 item at index ${sU} was not stored.`)
        }
        nU !== MU && XU?.push({
          ref: EU,
          refId: UU.currentRefId,
          op: HU,
          dynamicIndex: vU,
          value: MU,
          previousValue: nU
        })
      },
      KE = function(UU, pU, aU, EU, XU) {
        const dU = EU[bU] ?? EU;
        let HU, sU = pU[aU.offset++];
        if (sU === cU.CLEAR) return UU.removeChildRefs(dU, XU), void dU.clear();
        if (sU === cU.REVERSE) return void dU.items.reverse();
        if (sU === cU.DELETE_BY_REFID) {
          const sU = rp.number(pU, aU),
            hU = UU.root.refs.get(sU);
          if (void 0 === hU) return;
          if (UU.root.removeRef(sU), HU = dU.findIndex((UU => UU === hU)), -1 === HU) return;
          return dU[nU](HU), void XU?.push({
            ref: EU,
            refId: UU.currentRefId,
            op: cU.DELETE,
            dynamicIndex: HU,
            value: void 0,
            previousValue: hU
          })
        }
        if (sU === cU.ADD_BY_REFID) {
          const EU = rp.number(pU, aU),
            cU = UU.root.refs.get(EU);
          cU && (HU = dU.findIndex((UU => UU === cU))), -1 !== HU && void 0 !== HU || (HU = dU.length)
        } else HU = rp.number(pU, aU);
        const hU = dU[VU];
        let DU = HU;
        const vU = dU.items[HU],
          AU = AE(UU, sU, EU, HU, vU, hU, pU, aU, XU);
        null !== UU.resyncVisited && aE(UU, EU, sU, HU, vU, AU, XU), null !== AU && void 0 !== AU && AU !== vU && dU.$setAt(HU, AU, null !== UU.resyncVisited && sU === cU.ADD ? cU.REPLACE : sU), vU !== AU && XU?.push({
          ref: EU,
          refId: UU.currentRefId,
          op: sU,
          dynamicIndex: DU,
          value: AU,
          previousValue: vU
        })
      };
    class VE extends Error {}

    function bE(UU, pU, aU, EU) {
      if (!(UU instanceof pU)) throw new VE(`a '${pU.name}' was expected, but '${UU&&UU.constructor.name}' was provided in ${aU.constructor.name}#${EU}`)
    }
    const CE = (UU, pU) => {
        const aU = UU.toString(),
          EU = pU.toString();
        return aU < EU ? -1 : aU > EU ? 1 : 0
      },
      rE = {
        get: (UU, pU) => "symbol" === typeof pU || isNaN(pU) ? Reflect.get(UU, pU) : UU.items[pU],
        set: (UU, pU, aU) => {
          if ("symbol" !== typeof pU && !isNaN(pU)) {
            if (void 0 === aU || null === aU) UU.$deleteAt(pU);
            else {
              let EU;
              if (aU[KU]) {
                bE(aU, UU[VU], UU, pU);
                const XU = UU.items[pU];
                UU.isMovingItems ? (EU = UU.$wireIndex(Number(pU)), void 0 !== XU ? aU[KU].isNew ? UU[KU].indexedOperation(EU, cU.MOVE_AND_ADD) : (UU[KU].getChange(EU) & cU.DELETE) === cU.DELETE ? UU[KU].indexedOperation(EU, cU.DELETE_AND_MOVE) : UU[KU].indexedOperation(EU, cU.MOVE) : aU[KU].isNew && UU[KU].indexedOperation(EU, cU.ADD), aU[KU].setParent(UU, UU[KU].root, EU)) : EU = UU.$changeAt(Number(pU), aU), void 0 !== XU && XU[KU].root?.remove(XU[KU])
              } else EU = UU.$changeAt(Number(pU), aU);
              UU.items[pU] = aU, void 0 !== EU && (UU.tmpItems[EU] = aU)
            }
            return !0
          }
          return Reflect.set(UU, pU, aU)
        },
        deleteProperty: (UU, pU) => ("number" === typeof pU ? UU.$deleteAt(pU) : delete UU[pU], !0),
        has: (UU, pU) => "symbol" === typeof pU || isNaN(Number(pU)) ? Reflect.has(UU, pU) : Reflect.has(UU.items, pU)
      };
    class TE {
      [KU];
      [HU];
      [bU];
      [VU];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[hU] = pE;
      static[DU] = KE;
      static COLLECTION_KIND = sE;
      static[vU](UU, pU, aU) {
        if (!aU) return !0;
        const EU = UU[bU] ?? UU;
        return "string" === typeof EU[VU] || aU.isChangeTreeVisible(EU.tmpItems[pU]?.[KU])
      }
      static is(UU) {
        return Array.isArray(UU) || void 0 !== UU.array
      }
      static from(UU) {
        return new TE(...Array.from(UU))
      }
      constructor() {
        this[VU] = void 0, this[bU] = this;
        const UU = new Proxy(this, rE);
        return Object.defineProperty(this, KU, {
          value: new ya(UU, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), UU
      }
      static initializeForDecoder() {
        const UU = Object.create(TE.prototype);
        UU.items = [], UU.isMovingItems = !1, UU._needsCompaction = !1, UU[VU] = void 0, UU[bU] = UU;
        const pU = new Proxy(UU, rE);
        return oa(UU, pU), pU
      }
      set length(UU) {
        0 === UU ? this.clear() : UU < this.items.length ? this.splice(UU, this.length - UU) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[KU].pause()
      }
      resumeTracking() {
        this[KU].resume()
      }
      untracked(UU) {
        return this[KU].untracked(UU)
      }
      get isTrackingPaused() {
        return this[KU].paused
      }
      push() {
        const UU = this[bU],
          pU = UU.items,
          aU = UU.tmpItems,
          EU = UU[KU],
          XU = UU[VU];
        let dU = aU.length;
        for (let HU = 0, sU = arguments.length; HU < sU; HU++, dU++) {
          const sU = HU < 0 || arguments.length <= HU ? void 0 : arguments[HU];
          if (void 0 === sU || null === sU) return;
          "object" === typeof sU && XU && bE(sU, XU, UU, HU), EU.indexedOperation(dU, cU.ADD), pU.push(sU), aU.push(sU), sU[KU]?.setParent(this, EU.root, dU)
        }
        return dU
      }
      pop() {
        const UU = this[bU],
          pU = UU.tmpItems,
          aU = UU.deletedIndexes;
        let EU = -1;
        for (let XU = pU.length - 1; XU >= 0; XU--)
          if (!0 !== aU[XU]) {
            EU = XU;
            break
          } if (EU < 0) return;
        const cU = UU.$isUnsentAdd(EU);
        return UU[KU].delete(EU), cU ? UU.$cancelAdd(EU) : aU[EU] = !0, UU.items.pop()
      }
      at(UU) {
        return UU < 0 && (UU += this.length), this.items[UU]
      }
      $wireIndex(UU) {
        const pU = this.deletedIndexes;
        if (0 === pU.length) return UU;
        const aU = this.tmpItems;
        let EU = 0;
        for (let cU = 0; cU < aU.length; cU++)
          if (!0 !== pU[cU]) {
            if (EU === UU) return cU;
            EU++
          } return aU.length + (UU - EU)
      }
      $isUnsentAdd(UU) {
        const pU = this[KU];
        return 0 === (576 & pU.flags) && !pU.paused && "string" !== typeof this[VU] && pU.operationAt(UU) === cU.ADD
      }
      $cancelAdd(UU) {
        let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const aU = this[KU],
          EU = this.tmpItems[UU];
        this.tmpItems.splice(UU, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(UU, 1), aU.removeAt(UU, 1);
        const cU = EU?.[KU];
        void 0 !== cU && void 0 === cU.root && cU.removeParent(this), pU && this.$reindexChildren(UU)
      }
      $reindexChildren(UU, pU) {
        if (!this[KU].hasFilteredFields) return;
        if ("string" === typeof this[VU]) return;
        const aU = this.tmpItems,
          EU = aU.length;
        if (void 0 !== pU)
          for (; UU < EU && aU[UU] === pU[UU];) UU++;
        for (let cU = UU; cU < EU; cU++) aU[cU]?.[KU]?.setParentIndex(this, cU)
      }
      $changeAt(UU, pU) {
        if (void 0 === pU || null === pU) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[UU] === pU) return;
        const aU = void 0 !== this.items[UU] ? "object" === typeof pU ? cU.DELETE_AND_ADD : cU.REPLACE : cU.ADD,
          EU = this.$wireIndex(UU),
          XU = this[KU];
        return XU.change(EU, aU), pU[KU]?.setParent(this, XU.root, EU), EU
      }
      $deleteAt(UU, pU) {
        this[KU].delete(this.$wireIndex(UU), pU)
      }
      $setAt(UU, pU, aU) {
        aU === cU.ADD && void 0 !== this.items[UU] ? this.items.splice(UU, 0, pU) : aU === cU.DELETE_AND_MOVE ? (this.items.splice(UU, 1), this.items[UU] = pU) : (UU > this.items.length && (this._needsCompaction = !0), this.items[UU] = pU)
      }
      clear() {
        const UU = this[bU];
        if (0 === UU.items.length) return;
        const pU = UU[KU];
        pU.forEachChild(((UU, aU) => {
          pU.root?.remove(UU)
        })), pU.discard(), pU.operation(cU.CLEAR), UU.items.length = 0, UU.tmpItems.length = 0
      } [rU]() {
        const UU = this[bU] ?? this,
          pU = UU[KU];
        if (pU.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const aU = UU.items;
        for (let EU = 0; EU < aU.length; EU++) aU[EU]?.[rU]?.();
        UU.items.length = 0, UU.tmpItems.length = 0, UU.deletedIndexes.length = 0, pU.recycle(), UU[HU] = void 0
      }
      concat() {
        return new TE(...this.items.concat(...arguments))
      }
      join(UU) {
        return this.items.join(UU)
      }
      reverse() {
        const UU = this[bU],
          pU = UU[KU];
        if (pU.has() || UU.deletedIndexes.length > 0) {
          const pU = UU.items.slice().reverse();
          return this.clear(), this.push(...pU), this
        }
        return pU.operation(cU.REVERSE), UU.items.reverse(), UU.tmpItems.reverse(), UU.$reindexChildren(0), this
      }
      shift() {
        const UU = this[bU],
          pU = UU.items;
        if (0 === pU.length) return;
        const aU = UU[KU],
          EU = UU.deletedIndexes;
        let XU = 0;
        for (; !0 === EU[XU];) XU++;
        const dU = UU.$isUnsentAdd(XU);
        return aU.delete(XU, cU.DELETE), dU ? UU.$cancelAdd(XU) : EU[XU] = !0, pU.shift()
      }
      slice(UU, pU) {
        const aU = new TE;
        return aU.push(...this.items.slice(UU, pU)), aU
      }
      sort() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : CE;
        const pU = this[bU];
        pU.isMovingItems = !0;
        const aU = pU[KU];
        return pU.items.sort(UU).forEach(((UU, pU) => aU.change(pU, cU.REPLACE))), pU.tmpItems.sort(UU), pU.$reindexChildren(0), pU.isMovingItems = !1, this
      }
      splice(UU, pU) {
        const aU = this[bU],
          EU = aU[KU],
          XU = aU.items,
          dU = aU.tmpItems,
          HU = aU.deletedIndexes,
          sU = XU.length,
          hU = dU.length;
        for (var DU = arguments.length, vU = new Array(DU > 2 ? DU - 2 : 0), AU = 2; AU < DU; AU++) vU[AU - 2] = arguments[AU];
        const nU = vU.length,
          MU = [];
        for (let cU = 0; cU < hU; cU++) !0 !== HU[cU] && MU.push(cU);
        let VU;
        if (sU > UU) {
          void 0 === pU && (pU = sU - UU);
          for (let XU = UU; XU < UU + pU; XU++) {
            const UU = MU[XU],
              pU = aU.$isUnsentAdd(UU);
            EU.delete(UU, cU.DELETE), pU ? (VU ??= []).push(UU) : HU[UU] = !0
          }
        } else pU = 0;
        if (nU > 0) {
          const XU = MU[UU] ?? sU,
            hU = Math.min(nU, pU);
          for (let UU = 0; UU < hU; UU++) {
            const pU = XU + UU;
            let aU;
            const sU = void 0 !== VU ? VU.indexOf(pU) : -1; - 1 !== sU ? (VU.splice(sU, 1), aU = cU.ADD) : aU = HU[pU] ? cU.DELETE_AND_ADD : cU.ADD, EU.indexedOperation(pU, aU), dU[pU] = vU[UU], HU[pU] = !1, vU[UU][KU]?.setParent(this, EU.root, pU)
          }
          const DU = nU - hU;
          if (DU > 0) {
            const UU = XU + hU;
            EU.insertAt(UU, DU);
            for (let pU = 0; pU < DU; pU++) vU[hU + pU][KU]?.setParent(this, EU.root, UU + pU);
            HU.length > 0 && HU.splice(UU, 0, ...new Array(DU).fill(!1)), dU.splice(UU, 0, ...vU.slice(hU)), aU.$reindexChildren(UU + DU)
          }
        }
        if (void 0 !== VU && VU.length > 0) {
          for (let UU = VU.length - 1; UU >= 0; UU--) aU.$cancelAdd(VU[UU], !1);
          aU.$reindexChildren(VU[0])
        }
        return EU.root?.enqueueChangeTree(EU), XU.splice(UU, pU, ...vU)
      }
      unshift() {
        const UU = this[bU],
          pU = UU[KU];
        pU.unshift(arguments.length);
        for (let EU = 0; EU < arguments.length; EU++)(EU < 0 || arguments.length <= EU ? void 0 : arguments[EU])?.[KU]?.setParent(this, pU.root, EU);
        const aU = UU.deletedIndexes;
        return aU.length > 0 && aU.unshift(...new Array(arguments.length).fill(!1)), UU.tmpItems.unshift(...arguments), UU.$reindexChildren(arguments.length), UU.items.unshift(...arguments)
      }
      indexOf(UU, pU) {
        return this.items.indexOf(UU, pU)
      }
      lastIndexOf(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(UU, pU)
      }
      every(UU, pU) {
        return this.items.every(UU, pU)
      }
      some(UU, pU) {
        return this.items.some(UU, pU)
      }
      forEach(UU, pU) {
        return this.items.forEach(UU, pU)
      }
      map(UU, pU) {
        return this.items.map(UU, pU)
      }
      filter(UU, pU) {
        return this.items.filter(UU, pU)
      }
      reduce(UU, pU) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(UU, pU) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(UU, pU) {
        return this.items.find(UU, pU)
      }
      findIndex(UU, pU) {
        return this.items.findIndex(UU, pU)
      }
      fill(UU, pU, aU) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(UU, pU, aU) {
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
        return TE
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
      includes(UU, pU) {
        return this.items.includes(UU, pU)
      }
      flatMap(UU, pU) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(UU) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(UU, pU) {
        const aU = this.items.slice();
        return UU < 0 && (UU += this.length), aU[UU] = pU, new TE(...aU)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(UU) {
        return this.items.slice().sort(UU)
      }
      toSpliced(UU, pU) {
        for (var aU = arguments.length, EU = new Array(aU > 2 ? aU - 2 : 0), cU = 2; cU < aU; cU++) EU[cU - 2] = arguments[cU];
        const XU = this.items.slice();
        return XU.splice.apply(XU, arguments), XU
      }
      shuffle() {
        return this.move((UU => {
          let pU = this.items.length;
          for (; 0 != pU;) {
            let UU = Math.floor(Math.random() * pU);
            pU--, [this[pU], this[UU]] = [this[UU], this[pU]]
          }
        }))
      }
      move(UU) {
        return this.isMovingItems = !0, UU(this), this.isMovingItems = !1, this
      } [AU](UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const aU = this[bU] ?? this;
        return pU || aU.deletedIndexes[UU] ? aU.items[UU] : aU.tmpItems[UU] || aU.items[UU]
      } [nU](UU) {
        const pU = this[bU] ?? this;
        pU.items[UU] = void 0, pU._needsCompaction = !0
      } [CU]() {
        const UU = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, UU), this.deletedIndexes.length = 0)
      } [TU]() {
        const UU = this[bU] ?? this;
        UU._needsCompaction && (UU._needsCompaction = !1, UU.items = UU.items.filter((UU => void 0 !== UU)))
      } [MU](UU, pU, aU) {
        const EU = this[bU] ?? this,
          cU = EU.items;
        let XU = !1;
        for (let dU = 0; dU < cU.length; dU++) {
          const HU = cU[dU];
          UU.has(dU) ? aU(HU) : (XU = !0, pU(HU, dU), EU[nU](dU))
        }
        XU && EU[TU]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((UU => "function" === typeof UU.toJSON ? UU.toJSON() : UU))
      }
      clone(UU) {
        let pU;
        return UU ? (pU = new TE, pU.push(...this.items)) : pU = new TE(...this.map((UU => UU[KU] ? UU.clone() : UU))), pU
      }
    }
    Wp("array", {
      constructor: TE
    });
    class fE {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(UU) {
        const pU = this.indexByKey[UU];
        return void 0 === pU ? void 0 : pU
      }
      assign(UU) {
        const pU = this.nextIndex++;
        return this.indexByKey[UU] = pU, this.keyByIndex.set(pU, UU), pU
      }
      snapshot(UU, pU) {
        (this.snapshots ??= new Map).set(UU, pU)
      }
      forgetSnapshot(UU) {
        this.snapshots?.delete(UU)
      }
      snapshotAt(UU) {
        return this.snapshots?.get(UU)
      }
      setIndex(UU, pU) {
        this.keyByIndex.set(UU, pU), this.indexByKey[pU] = UU
      }
      keyOf(UU) {
        return this.keyByIndex.get(UU)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [UU] of this.snapshots) {
            const pU = this.keyByIndex.get(UU);
            void 0 !== pU && (delete this.indexByKey[pU], this.keyByIndex.delete(UU))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class WE {
      [KU];
      [HU];
      childType;
      [VU];
      $items = new Map;
      journal = new fE;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(UU) {
        (this._stream ??= Rp()).maxPerTick = UU
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(UU) {
        (this._stream ??= Rp()).priority = UU
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[hU] = wa;
      static[DU] = ME;
      static COLLECTION_KIND = HE;
      static[vU](UU, pU, aU) {
        if (!aU || "string" === typeof UU[VU]) return !0;
        const EU = UU[AU](pU) ?? UU.journal.snapshotAt(pU);
        return aU.isChangeTreeVisible(EU[KU])
      }
      static is(UU) {
        return void 0 !== UU.map
      }
      constructor(UU) {
        if (Object.defineProperty(this, KU, {
            value: new ya(this),
            enumerable: !1,
            writable: !0
          }), this[VU] = void 0, UU)
          if (UU instanceof Map || UU instanceof WE) UU.forEach(((UU, pU) => this.set(pU, UU)));
          else
            for (const pU in UU) this.set(pU, UU[pU])
      }
      static initializeForDecoder() {
        const UU = Object.create(WE.prototype);
        return UU.$items = new Map, UU.journal = new fE, UU[VU] = void 0, oa(UU), UU
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return WE
      }
      set(UU, pU) {
        if (void 0 === pU || null === pU) throw new Error(`MapSchema#set('${UU}', ${pU}): trying to set ${pU} value on '${UU}'.`);
        "object" === typeof pU && this[VU] && bE(pU, this[VU], this, UU), UU = UU.toString();
        const aU = this[KU],
          EU = void 0 !== pU[KU],
          XU = this.journal;
        let dU, HU = XU.indexOf(UU);
        if (void 0 !== HU) {
          dU = cU.REPLACE;
          const aU = this.$items.get(UU);
          if (aU === pU) return;
          EU && (dU = cU.DELETE_AND_ADD, void 0 !== aU && aU[KU].root?.remove(aU[KU])), void 0 !== XU.snapshotAt(HU) && XU.forgetSnapshot(HU)
        } else HU = XU.assign(UU), dU = cU.ADD;
        return this.$items.set(UU, pU), dU === cU.ADD && aU.isStreamCollection ? void 0 !== aU.root && Pp(this, aU.root, HU) : aU.change(HU, dU), EU && pU[KU].setParent(this, aU.root, HU), this
      }
      get(UU) {
        return this.$items.get(UU)
      }
      getOrInsert(UU, pU) {
        return this.$items.has(UU) ? this.$items.get(UU) : (this.set(UU, pU), pU)
      }
      getOrInsertComputed(UU, pU) {
        if (this.$items.has(UU)) return this.$items.get(UU);
        const aU = pU(UU);
        return this.set(UU, aU), aU
      }
      delete(UU) {
        if (!this.$items.has(UU)) return !1;
        const pU = this.journal.indexOf(UU),
          aU = this.$items.get(UU),
          EU = this[KU];
        if (EU.isStreamCollection) {
          const cU = EU.root;
          let XU = !1;
          return void 0 !== cU && (XU = Ip(this, cU, this[HU], pU)), void 0 !== aU?.[KU] && cU?.remove(aU[KU]), this.$items.delete(UU), XU || this.journal.snapshot(pU, aU), !0
        }
        return this.journal.snapshot(pU, aU), EU.delete(pU), this.$items.delete(UU)
      }
      clear() {
        const UU = this[KU];
        UU.discard(), UU.forEachChild(((pU, aU) => {
          UU.root?.remove(pU)
        })), this.journal.reset(), this.$items.clear(), UU.operation(cU.CLEAR)
      } [rU]() {
        const UU = this[KU];
        if (UU.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((UU => UU?.[rU]?.())), this.$items.clear(), this.journal.reset(), UU.recycle(), this[HU] = void 0
      }
      has(UU) {
        return this.$items.has(UU)
      }
      forEach(UU) {
        this.$items.forEach(UU)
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
        this[KU].pause()
      }
      resumeTracking() {
        this[KU].resume()
      }
      untracked(UU) {
        return this[KU].untracked(UU)
      }
      get isTrackingPaused() {
        return this[KU].paused
      }
      setIndex(UU, pU) {
        this.journal.setIndex(UU, pU)
      }
      getIndex(UU) {
        return this.journal.keyOf(UU)
      } [AU](UU) {
        const pU = this.journal.keyOf(UU);
        return void 0 !== pU ? this.$items.get(pU) : void 0
      } [nU](UU) {
        const pU = this.journal.keyOf(UU);
        void 0 !== pU && (this.$items.delete(pU), this.journal.keyByIndex.delete(UU))
      } [MU](UU, pU, aU) {
        let EU = null;
        if (this.$items.forEach(((cU, XU) => {
            UU.has(XU) ? aU(cU) : ((EU ??= new Set).add(XU), pU(cU, XU))
          })), null !== EU) {
          EU.forEach((UU => {
            this.$items.delete(UU), delete this.journal.indexByKey[UU]
          }));
          const UU = [];
          this.journal.keyByIndex.forEach(((pU, aU) => {
            EU.has(pU) && UU.push(aU)
          }));
          for (let pU = 0; pU < UU.length; pU++) this.journal.keyByIndex.delete(UU[pU])
        }
      } [CU]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(UU) {
        Np(this, UU)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (UU => {
          let [pU, aU] = UU;
          return [pU, "function" === typeof aU.toJSON ? aU.toJSON() : aU]
        })))
      }
      clone(UU) {
        let pU;
        return UU ? pU = Object.assign(new WE, this) : (pU = new WE, this.forEach(((UU, aU) => {
          UU[KU] ? pU.set(aU, UU.clone()) : pU.set(aU, UU)
        }))), pU
      }
    }
    Wp("map", {
      constructor: WE
    });
    class qE {
      [KU];
      [HU];
      [VU];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(UU) {
        (this._stream ??= Rp()).maxPerTick = UU
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(UU) {
        (this._stream ??= Rp()).priority = UU
      }
      static[hU] = Oa;
      static[DU] = ME;
      static COLLECTION_KIND = DE;
      static[vU](UU, pU, aU) {
        return !aU || "string" === typeof UU[VU] || aU.isChangeTreeVisible((UU[AU](pU) ?? UU.deletedItems[pU])[KU])
      }
      static is(UU) {
        return void 0 !== UU.collection
      }
      constructor(UU) {
        Object.defineProperty(this, KU, {
          value: new ya(this),
          enumerable: !1,
          writable: !0
        }), this[VU] = void 0, UU && UU.forEach((UU => this.add(UU)))
      }
      static initializeForDecoder() {
        const UU = Object.create(qE.prototype);
        return UU.$items = new Map, UU.deletedItems = {}, UU.$refId = 0, UU[VU] = void 0, oa(UU), UU
      }
      add(UU) {
        const pU = this.$refId++,
          aU = this[KU];
        return this.$items.set(pU, UU), aU.isStreamCollection ? void 0 !== aU.root && Pp(this, aU.root, pU) : aU.change(pU), void 0 !== UU[KU] && UU[KU].setParent(this, aU.root, pU), pU
      }
      at(UU) {
        const pU = Array.from(this.$items.keys())[UU];
        return this.$items.get(pU)
      }
      entries() {
        return this.$items.entries()
      }
      delete(UU) {
        const pU = this.$items.entries();
        let aU, EU;
        for (;
          (EU = pU.next()) && !EU.done;)
          if (UU === EU.value[1]) {
            aU = EU.value[0];
            break
          } if (void 0 === aU) return !1;
        const cU = this[KU];
        if (cU.isStreamCollection) {
          const UU = cU.root,
            pU = this.$items.get(aU);
          return void 0 !== UU && Ip(this, UU, this[HU], aU), void 0 !== pU?.[KU] && UU?.remove(pU[KU]), this.deletedItems[aU] = pU, this.$items.delete(aU)
        }
        return this.deletedItems[aU] = cU.delete(aU), this.$items.delete(aU)
      }
      clear() {
        const UU = this[KU];
        UU.discard(), UU.forEachChild(((pU, aU) => {
          UU.root?.remove(pU)
        })), this.$items.clear(), UU.operation(cU.CLEAR)
      } [rU]() {
        const UU = this[KU];
        if (UU.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((UU => UU?.[rU]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, UU.recycle(), this[HU] = void 0
      }
      has(UU) {
        return Array.from(this.$items.values()).some((pU => pU === UU))
      }
      forEach(UU) {
        this.$items.forEach(((pU, aU, EU) => UU(pU, aU, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[KU].pause()
      }
      resumeTracking() {
        this[KU].resume()
      }
      untracked(UU) {
        return this[KU].untracked(UU)
      }
      get isTrackingPaused() {
        return this[KU].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(UU, pU) {}
      getIndex(UU) {
        return UU
      } [AU](UU) {
        return this.$items.get(UU)
      } [nU](UU) {
        this.$items.delete(UU)
      } [MU](UU, pU, aU) {
        let EU = null;
        if (this.$items.forEach(((cU, XU) => {
            UU.has(XU) ? aU(cU) : ((EU ??= []).push(XU), pU(cU, XU))
          })), null !== EU)
          for (let cU = 0; cU < EU.length; cU++) this[nU](EU[cU])
      } [CU]() {
        for (const UU in this.deletedItems) delete this.deletedItems[UU]
      }
      _dropView(UU) {
        Np(this, UU)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const UU = [];
        return this.forEach(((pU, aU) => {
          UU.push("function" === typeof pU.toJSON ? pU.toJSON() : pU)
        })), UU
      }
      clone(UU) {
        let pU;
        return UU ? pU = Object.assign(new qE, this) : (pU = new qE, this.forEach((UU => {
          UU[KU] ? pU.add(UU.clone()) : pU.add(UU)
        }))), pU
      }
    }
    Wp("collection", {
      constructor: qE
    });
    class lE {
      [KU];
      [HU];
      [VU];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(UU) {
        (this._stream ??= Rp()).maxPerTick = UU
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(UU) {
        (this._stream ??= Rp()).priority = UU
      }
      static[hU] = Oa;
      static[DU] = ME;
      static COLLECTION_KIND = hE;
      static[vU](UU, pU, aU) {
        return !aU || "string" === typeof UU[VU] || aU.isVisible((UU[AU](pU) ?? UU.deletedItems[pU])[KU])
      }
      static is(UU) {
        return void 0 !== UU.set
      }
      constructor(UU) {
        Object.defineProperty(this, KU, {
          value: new ya(this),
          enumerable: !1,
          writable: !0
        }), this[VU] = void 0, UU && UU.forEach((UU => this.add(UU)))
      }
      static initializeForDecoder() {
        const UU = Object.create(lE.prototype);
        return UU.$items = new Map, UU.deletedItems = {}, UU.$refId = 0, UU[VU] = void 0, oa(UU), UU
      }
      add(UU) {
        if (this.has(UU)) return !1;
        const pU = this.$refId++,
          aU = this[KU];
        return this.$items.set(pU, UU), aU.isStreamCollection ? void 0 !== aU.root && Pp(this, aU.root, pU) : aU.change(pU, cU.ADD), void 0 !== UU[KU] && UU[KU].setParent(this, aU.root, pU), pU
      }
      entries() {
        return this.$items.entries()
      }
      delete(UU) {
        const pU = this.$items.entries();
        let aU, EU;
        for (;
          (EU = pU.next()) && !EU.done;)
          if (UU === EU.value[1]) {
            aU = EU.value[0];
            break
          } if (void 0 === aU) return !1;
        const cU = this[KU];
        if (cU.isStreamCollection) {
          const UU = cU.root,
            pU = this.$items.get(aU);
          return void 0 !== UU && Ip(this, UU, this[HU], aU), void 0 !== pU?.[KU] && UU?.remove(pU[KU]), this.deletedItems[aU] = pU, this.$items.delete(aU)
        }
        return this.deletedItems[aU] = cU.delete(aU), this.$items.delete(aU)
      }
      clear() {
        const UU = this[KU];
        UU.discard(), this.$items.clear(), UU.operation(cU.CLEAR)
      } [rU]() {
        const UU = this[KU];
        if (UU.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((UU => UU?.[rU]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, UU.recycle(), this[HU] = void 0
      }
      has(UU) {
        const pU = this.$items.values();
        let aU, EU = !1;
        for (;
          (aU = pU.next()) && !aU.done;)
          if (UU === aU.value) {
            EU = !0;
            break
          } return EU
      }
      forEach(UU) {
        this.$items.forEach(((pU, aU, EU) => UU(pU, aU, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[KU].pause()
      }
      resumeTracking() {
        this[KU].resume()
      }
      untracked(UU) {
        return this[KU].untracked(UU)
      }
      get isTrackingPaused() {
        return this[KU].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(UU, pU) {}
      getIndex(UU) {
        return UU
      } [AU](UU) {
        return this.$items.get(UU)
      } [nU](UU) {
        this.$items.delete(UU)
      } [MU](UU, pU, aU) {
        let EU = null;
        if (this.$items.forEach(((cU, XU) => {
            UU.has(XU) ? aU(cU) : ((EU ??= []).push(XU), pU(cU, XU))
          })), null !== EU)
          for (let cU = 0; cU < EU.length; cU++) this[nU](EU[cU])
      } [CU]() {
        for (const UU in this.deletedItems) delete this.deletedItems[UU]
      }
      _dropView(UU) {
        Np(this, UU)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const UU = [];
        return this.forEach(((pU, aU) => {
          UU.push("function" === typeof pU.toJSON ? pU.toJSON() : pU)
        })), UU
      }
      clone(UU) {
        let pU;
        return UU ? pU = Object.assign(new lE, this) : (pU = new lE, this.forEach((UU => {
          UU[KU] ? pU.add(UU.clone()) : pU.add(UU)
        }))), pU
      }
    }
    Wp("set", {
      constructor: lE
    });
    class RE {
      [KU];
      [HU];
      [VU];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(UU) {
        (this._stream ??= Rp()).maxPerTick = UU
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(UU) {
        (this._stream ??= Rp()).priority = UU
      }
      static $isStream = !0;
      static[hU] = Oa;
      static[DU] = ME;
      static COLLECTION_KIND = vE;
      static[vU](UU, pU, aU) {
        if (!aU) return !0;
        const EU = UU[AU](pU);
        return void 0 !== EU && aU.isVisible(EU[KU])
      }
      static is(UU) {
        return UU && void 0 !== UU.stream
      }
      constructor() {
        Object.defineProperty(this, KU, {
          value: new ya(this),
          enumerable: !1,
          writable: !0
        }), this[VU] = void 0
      }
      static initializeForDecoder() {
        const UU = Object.create(RE.prototype);
        return UU.$items = new Map, UU.$nextPosition = 0, UU._itemIndex = new Map, UU[VU] = void 0, oa(UU), UU
      }
      add(UU) {
        if (this._itemIndex.has(UU)) return -1;
        const pU = this.$nextPosition++;
        this.$items.set(pU, UU), this._itemIndex.set(UU, pU);
        const aU = this[KU].root;
        return void 0 !== UU[KU] && UU[KU].setParent(this, aU, pU), void 0 !== aU && Pp(this, aU, pU), pU
      }
      remove(UU) {
        const pU = this._itemIndex.get(UU);
        if (void 0 === pU) return !1;
        this._itemIndex.delete(UU), this.$items.delete(pU);
        const aU = this[KU].root;
        return void 0 !== aU && (Ip(this, aU, this[HU], pU), void 0 !== UU[KU] && aU.remove(UU[KU])), !0
      }
      has(UU) {
        return this._itemIndex.has(UU)
      }
      clear() {
        const UU = this[KU].root;
        if (void 0 !== UU) {
          Zp(this, UU, this[HU]);
          for (const pU of this.$items.values()) void 0 !== pU[KU] && UU.remove(pU[KU])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(UU) {
        for (const [pU, aU] of this.$items) UU(aU, pU, this)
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
      setIndex(UU, pU) {}
      getIndex(UU) {
        return UU
      } [AU](UU) {
        return this.$items.get(UU)
      } [nU](UU) {
        const pU = this.$items.get(UU);
        void 0 !== pU && (this._itemIndex.delete(pU), this.$items.delete(UU))
      } [MU]() {} [CU]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const UU = [];
        return this.forEach((pU => {
          UU.push("function" === typeof pU?.toJSON ? pU.toJSON() : pU)
        })), UU
      }
      clone(UU) {
        if (UU) {
          return Object.assign(new RE, this)
        }
        const pU = new RE;
        return pU.maxPerTick = this.maxPerTick, this.forEach((UU => {
          pU.add("function" === typeof UU?.clone ? UU.clone() : UU)
        })), pU
      }
      _dropView(UU) {
        Np(this, UU)
      }
      _unregister() {}
    }
    Wp("stream", {
      constructor: RE
    });
    class FE {
      [WU] = !0;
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
      constructor(UU) {
        this._type = UU
      }
      default (UU) {
        return this._default = UU, this._hasDefault = !0, this
      }
      view(UU) {
        return this._view = UU ?? -1, this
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
        const UU = this._type;
        if (UU && "object" === typeof UU && void 0 !== UU.array) throw new Error(lp);
        return this._stream = !0, this
      }
      priority(UU) {
        return this._streamPriority = UU, this
      }
      deprecated() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = UU, this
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

    function PE(UU) {
      return null != UU && !0 === UU[WU]
    }

    function IE(UU) {
      return () => new FE(UU)
    }

    function ZE(UU) {
      if (PE(UU)) {
        const pU = UU._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof pU?`use the type name instead: t.array("${pU}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return UU
    }

    function xE(UU) {
      return new FE({
        quantized: Gp(UU)
      })
    }
    const zE = Object.freeze({
        string: IE("string"),
        number: IE("number"),
        boolean: IE("boolean"),
        int8: IE("int8"),
        uint8: IE("uint8"),
        int16: IE("int16"),
        uint16: IE("uint16"),
        int32: IE("int32"),
        uint32: IE("uint32"),
        int64: IE("int64"),
        uint64: IE("uint64"),
        float32: IE("float32"),
        float64: IE("float64"),
        bigint64: IE("bigint64"),
        biguint64: IE("biguint64"),
        ref: UU => new FE(UU),
        array: UU => new FE({
          array: ZE(UU)
        }),
        map: UU => new FE({
          map: ZE(UU)
        }),
        set: UU => new FE({
          set: ZE(UU)
        }),
        collection: UU => new FE({
          collection: ZE(UU)
        }),
        stream: UU => {
          const pU = new FE({
            stream: ZE(UU)
          });
          return pU._stream = !0, pU
        },
        quantized: xE,
        angle: UU => xE({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: UU?.bits ?? 16
        })
      }),
      BE = -1;

    function uE(UU) {
      return tp.register(UU), UU
    }

    function YE() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BE;
      return function(pU, aU) {
        const EU = Op.initialize(pU.constructor);
        Op.setTag(EU, aU, UU)
      }
    }

    function NE(UU, pU) {
      const aU = Op.initialize(UU.constructor);
      Op.setUnreliable(aU, pU)
    }

    function LE(UU, pU) {
      const aU = Op.initialize(UU.constructor);
      Op.setPatchOnly(aU, pU)
    }

    function GE(UU, pU) {
      const aU = Op.initialize(UU.constructor);
      Op.setFullStateOnly(aU, pU)
    }

    function SE(UU, pU) {
      return function(aU, EU) {
        const cU = aU.constructor;
        if (!UU) throw new Error(`${cU.name}: @type() reference provided for "${EU}" is undefined. Make sure you don't have any circular dependencies.`);
        UU = yp(UU, `${cU.name}.${EU}`), tp.register(cU);
        const XU = Object.getPrototypeOf(cU)[Symbol.metadata],
          dU = Op.initialize(cU);
        let HU = dU[EU];
        if (void 0 !== dU[HU]) {
          if (dU[HU].deprecated) return;
          if (void 0 !== dU[HU].type) {
            const UU = new Error(`@colyseus/schema: Duplicate '${EU}' definition on '${cU.name}'.\nCheck @type() annotation`);
            throw new Error(`${UU.message} ${UU.stack.split("\n")[4].trim()}`)
          }
        } else HU = dU[FU] ?? (XU && XU[FU]) ?? -1, HU++;
        if (pU && pU.manual) Op.addField(dU, HU, EU, UU, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: pU,
            childType: aU
          } = Jp(UU);
          Op.addField(dU, HU, EU, UU, JE(EU, HU, aU, pU))
        }
        dU[qU][EU] && Object.defineProperty(aU, EU, dU[qU][EU]), ("string" === typeof UU || Sp(UU)) && (dU[RU] || Object.defineProperty(dU, RU, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), dU[RU][HU] = "string" === typeof UU ? pp[UU] : ep(UU.quantized))
      }
    }
    const iE = {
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

    function jE(UU, pU, aU) {
      const EU = iE[aU],
        XU = "string" === aU,
        dU = "boolean" === aU;
      return function(aU) {
        const HU = this[fU],
          hU = HU[pU];
        if (aU !== hU) {
          if (void 0 !== aU && null !== aU) {
            if (!dU && void 0 !== EU && typeof aU !== EU && (!XU || null !== aU)) {
              const pU = aU && aU.constructor ? ` (${aU.constructor.name})` : "";
              throw new VE(`a '${EU}' was expected, but '${JSON.stringify(aU)}'${pU} was provided in ${this.constructor.name}#${UU}`)
            }
            this.constructor[sU](this[KU], pU, cU.ADD)
          } else void 0 !== hU && null !== hU && this[KU].delete(pU);
          HU[pU] = aU
        }
      }
    }

    function eE(UU, pU, aU) {
      return function(EU) {
        const XU = this[fU],
          dU = XU[pU];
        if (EU !== dU) {
          if (void 0 !== EU && null !== EU) {
            bE(EU, aU, this, UU);
            const XU = this[KU],
              HU = this.constructor;
            void 0 !== dU && null !== dU && dU[KU] ? (XU.root?.remove(dU[KU]), HU[sU](XU, pU, cU.DELETE_AND_ADD)) : HU[sU](XU, pU, cU.ADD), EU[KU]?.setParent(this, XU.root, pU)
          } else void 0 !== dU && null !== dU && this[KU].delete(pU);
          XU[pU] = EU
        }
      }
    }

    function QE(UU, pU, aU, EU) {
      const XU = EU.constructor === TE,
        dU = EU.constructor === WE;
      return function(UU) {
        const EU = this[fU],
          HU = EU[pU];
        if (UU !== HU) {
          if (void 0 !== UU && null !== UU) {
            if (!XU || UU instanceof TE)
              if (!dU || UU instanceof WE) UU[VU] = aU;
              else {
                const pU = new WE;
                if (pU[VU] = aU, UU instanceof Map) UU.forEach(((UU, aU) => pU.set(aU, UU)));
                else
                  for (const aU in UU) pU.set(aU, UU[aU]);
                UU = pU
              }
            else {
              const pU = new TE;
              pU[VU] = aU, pU.push(...UU), UU = pU
            }
            const EU = this[KU],
              hU = this.constructor;
            void 0 !== HU && null !== HU && HU[KU] ? (EU.root?.remove(HU[KU]), hU[sU](EU, pU, cU.DELETE_AND_ADD)) : hU[sU](EU, pU, cU.ADD), UU[KU]?.setParent(this, EU.root, pU)
          } else void 0 !== HU && null !== HU && this[KU].delete(pU);
          EU[pU] = UU
        }
      }
    }

    function tE(UU, pU, aU) {
      return function(EU) {
        const XU = this[fU],
          dU = XU[pU];
        if (void 0 !== EU && null !== EU) {
          if ("number" !== typeof EU) throw new VE(`a 'number' was expected, but '${JSON.stringify(EU)}' was provided in ${this.constructor.name}#${UU}`);
          if ((EU = jp(aU, ip(aU, EU))) === dU) return;
          this.constructor[sU](this[KU], pU, cU.ADD)
        } else {
          if (EU === dU) return;
          void 0 !== dU && null !== dU && this[KU].delete(pU)
        }
        XU[pU] = EU
      }
    }

    function JE(UU, pU, aU, EU) {
      let cU;
      return cU = EU ? QE(0, pU, aU, EU) : "string" === typeof aU ? jE(UU, pU, aU) : Sp(aU) ? tE(UU, pU, aU.quantized) : eE(UU, pU, aU), {
        get: function() {
          return this[fU][pU]
        },
        set: cU,
        enumerable: !0,
        configurable: !0
      }
    }

    function yE() {
      let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(pU, aU) {
        const EU = Op.initialize(pU.constructor);
        Op.setDeprecated(EU, aU), UU && (EU[qU] ??= {}, EU[qU][aU] = {
          get: function() {
            throw new Error(`${aU} is deprecated.`)
          },
          set: function(UU) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(pU, aU, EU[qU][aU]))
      }
    }
    let kE = !1;

    function oE(UU, pU, aU) {
      kE || (kE = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let EU in pU) SE(pU[EU], aU)(UU.prototype, EU);
      return UU
    }

    function gE(UU) {
      if (UU && "object" === typeof UU) {
        if (void 0 !== UU.array) return () => new TE;
        if (void 0 !== UU.map) return () => new WE;
        if (void 0 !== UU.set) return () => new lE;
        if (void 0 !== UU.collection) return () => new qE;
        if (void 0 !== UU.stream) return () => new RE
      } else if ("function" === typeof UU && Uc.is(UU) && (!UU.prototype.initialize || 0 === UU.prototype.initialize.length)) return () => new UU
    }

    function mE(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Uc;
      if (null == UU || "object" !== typeof UU) throw new Error(`schema(): first argument must be a fields object (got ${typeof UU}).`);
      const EU = {},
        cU = {},
        XU = {},
        dU = {},
        HU = (UU, pU) => {
          "function" === typeof pU ? dU[UU] = pU : pU && "function" === typeof pU.clone ? dU[UU] = () => pU.clone() : XU[UU] = pU
        },
        sU = (UU, pU) => {
          if (pU.hasDefault) HU(UU, pU.default);
          else if (!pU.optional) {
            const aU = gE(pU.type);
            aU && (dU[UU] = aU)
          }
        },
        hU = {},
        DU = [],
        vU = [],
        AU = {},
        nU = [],
        MU = [],
        KU = {},
        VU = [];
      for (const qU in UU) {
        const aU = UU[qU],
          XU = `schema(${pU?`'${pU}'`:""}): field '${qU}'`;
        if (PE(aU)) {
          const UU = aU.toDefinition();
          if (UU.noSync) {
            if (void 0 !== UU.view || UU.unreliable || UU.patchOnly || UU.fullStateOnly || UU.stream) throw new Error(`${XU} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            sU(qU, UU);
            continue
          }
          if (UU.patchOnly && UU.fullStateOnly) throw new Error(`${XU} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const pU = yp(UU.type, XU);
          if ("function" === typeof pU && !Uc.is(pU)) throw new Error(`${XU} is a synced ref to non-Schema class '${pU.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          EU[qU] = pU, void 0 !== UU.view && (hU[qU] = UU.view), UU.unreliable && DU.push(qU), UU.patchOnly && vU.push(qU), UU.deprecated && (AU[qU] = UU.deprecatedThrows), UU.fullStateOnly && nU.push(qU), UU.stream && MU.push(qU), void 0 !== UU.streamPriority && (KU[qU] = UU.streamPriority), UU.optional && VU.push(qU), sU(qU, UU)
        } else {
          if ("function" !== typeof aU) throw new Error(`${XU} must be a t.* builder, Schema subclass, or method (got ${typeof aU}).`);
          Uc.is(aU) ? (EU[qU] = aU, aU.prototype.initialize && 0 !== aU.prototype.initialize.length || (dU[qU] = () => new aU)) : cU[qU] = aU
        }
      }
      const bU = UU => {
          for (const pU in XU) UU[pU] = XU[pU];
          for (const pU in dU) UU[pU] = dU[pU]()
        },
        CU = () => {
          const UU = {};
          return bU(UU), UU
        },
        rU = UU => {
          const pU = Object.keys(EU),
            aU = {};
          for (const EU in UU) pU.includes(EU) || (aU[EU] = UU[EU]);
          return aU
        },
        TU = "function" === typeof cU.initialize,
        fU = cU.initialize ?? aU._initialize,
        WU = class extends aU {
          constructor() {
            for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
            const EU = pU[0];
            void 0 === EU ? (super(), bU(this)) : super(Object.assign(CU(), TU ? rU(EU) : EU)), fU && new.target === WU && fU.apply(this, pU)
          }
        };
      pU && Object.defineProperty(WU, "name", {
        value: pU
      }), Op.setFields(WU, EU), WU._getDefaultValues = CU, WU._initialize = fU, Object.assign(WU.prototype, cU);
      for (const qU in hU) YE(hU[qU])(WU.prototype, qU);
      for (const qU of DU) NE(WU.prototype, qU);
      for (const qU of vU) LE(WU.prototype, qU);
      for (const qU in AU) yE(AU[qU])(WU.prototype, qU);
      if (nU.length > 0 || MU.length > 0) {
        const UU = WU[Symbol.metadata];
        for (const pU of nU) Op.setFullStateOnly(UU, pU);
        for (const pU of MU) Op.setStream(UU, pU);
        for (const pU in KU) Op.setStreamPriority(UU, pU, KU[pU])
      }
      if (VU.length > 0) {
        const UU = WU[Symbol.metadata];
        for (const pU of VU) UU[UU[pU]].optional = !0
      }
      return WU.extend = (UU, pU) => mE(UU, pU, WU), WU
    }

    function wE(UU) {
      return new Array(UU).fill(0).map(((pU, aU) => aU === UU - 1 ? "\u2514\u2500 " : "   ")).join("")
    }

    function OE(UU) {
      const pU = UU[KU].root,
        aU = {
          ops: {},
          refs: []
        };
      let EU = pU.changes.next;
      for (; EU;) {
        const UU = EU.changeTree;
        void 0 !== UU ? (aU.refs.push(`refId#${UU.ref[HU]}`), UU.forEach(((UU, pU) => {
          if (UU < 0 || !pU) return;
          const EU = cU[pU];
          aU.ops[EU] || (aU.ops[EU] = 0), aU.ops[EU]++
        })), EU = EU.next) : EU = EU.next
      }
      return aU
    }
    class Uc {
      static[hU] = ma;
      static[DU] = nE;
      [HU];
      [fU];
      static initialize(UU) {
        Object.defineProperty(UU, KU, {
          value: new ya(UU),
          enumerable: !1,
          writable: !0
        }), UU[fU] = []
      }
      static initializeForDecoder() {
        const UU = Object.create(this.prototype);
        return oa(UU), UU[fU] = [], UU
      }
      static reset(UU) {
        const pU = UU?.[KU];
        if (void 0 === pU || "function" !== typeof pU.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== pU.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${UU.constructor.name}) with multiple parents.`);
        UU[rU]()
      } [rU]() {
        const UU = this.constructor[Symbol.metadata],
          pU = UU?.[PU] ?? [],
          aU = this[fU];
        for (let EU = 0; EU < pU.length; EU++) {
          const UU = aU[pU[EU]];
          UU?.[rU]?.()
        }
        this[KU].recycle(), this[HU] = void 0
      }
      static is(UU) {
        const pU = UU[Symbol.metadata];
        return "object" === typeof pU && null !== pU
      }
      static isSchema(UU) {
        return "function" === typeof UU?.assign
      }
      static[sU](UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cU.ADD;
        UU.change(pU, aU)
      }
      static[vU](UU, pU, aU) {
        const EU = UU.constructor[Symbol.metadata],
          cU = EU[pU]?.tag;
        return void 0 === aU ? void 0 === cU : void 0 === cU || (cU === BE ? aU.isChangeTreeVisible(UU[KU]) : aU.hasTagOnTree(UU[KU], cU))
      }
      constructor(UU) {
        Uc.initialize(this), UU && Uc.assignProps(this, UU)
      }
      assign(UU) {
        return Uc.assignProps(this, UU), this
      }
      static assignProps(UU, pU) {
        const aU = UU.constructor[Symbol.metadata];
        if (aU && void 0 !== aU[FU])
          for (let cU = 0; cU <= aU[FU]; cU++) {
            const EU = aU[cU];
            if (!EU) continue;
            const XU = pU[EU.name];
            void 0 !== XU && (UU[EU.name] = XU)
          }
        const EU = Object.keys(pU);
        for (let cU = 0; cU < EU.length; cU++) {
          const XU = EU[cU];
          aU && void 0 !== aU[XU] || (UU[XU] = pU[XU])
        }
      }
      restore(UU) {
        const pU = this.constructor[Symbol.metadata];
        for (const aU in pU) {
          const EU = pU[aU],
            cU = EU.name,
            XU = EU.type,
            dU = UU[cU];
          if (void 0 !== dU && null !== dU)
            if ("string" === typeof XU) this[cU] = dU;
            else if (Uc.is(XU)) {
            const UU = new XU;
            UU.restore(dU), this[cU] = UU
          } else if ("object" === typeof XU) {
            const UU = Object.keys(XU)[0],
              pU = XU[UU];
            if ("map" === UU) {
              const UU = this[cU];
              for (const aU in dU)
                if (Uc.is(pU)) {
                  const EU = new pU;
                  EU.restore(dU[aU]), UU.set(aU, EU)
                } else UU.set(aU, dU[aU])
            } else if ("array" === UU) {
              const UU = this[cU];
              for (let aU = 0; aU < dU.length; aU++)
                if (Uc.is(pU)) {
                  const EU = new pU;
                  EU.restore(dU[aU]), UU.push(EU)
                } else UU.push(dU[aU])
            }
          }
        }
        return this
      }
      setDirty(UU, pU) {
        const aU = this.constructor[Symbol.metadata];
        this[KU].change(aU[aU[UU]].index, pU)
      }
      pauseTracking() {
        this[KU].pause()
      }
      resumeTracking() {
        this[KU].resume()
      }
      untracked(UU) {
        return this[KU].untracked(UU)
      }
      get isTrackingPaused() {
        return this[KU].paused
      }
      clone() {
        const UU = Object.create(this.constructor.prototype);
        Uc.initialize(UU);
        const pU = this.constructor[Symbol.metadata];
        for (const aU in pU) {
          const EU = pU[aU].name;
          "object" === typeof this[EU] && "function" === typeof this[EU]?.clone ? UU[EU] = this[EU].clone() : UU[EU] = this[EU]
        }
        return UU
      }
      toJSON() {
        const UU = {},
          pU = this.constructor[Symbol.metadata];
        for (const aU in pU) {
          const EU = pU[aU],
            cU = EU.name;
          EU.deprecated || null === this[cU] || "undefined" === typeof this[cU] || (UU[cU] = "function" === typeof this[cU].toJSON ? this[cU].toJSON() : this[cU])
        }
        return UU
      }
      discardAllChanges() {
        this[KU].discardAll()
      } [AU](UU) {
        return this[this.constructor[Symbol.metadata][UU].name]
      } [nU](UU) {
        this[this.constructor[Symbol.metadata][UU].name] = void 0
      }
      static debugRefIds(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          EU = arguments.length > 3 ? arguments[3] : void 0,
          cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const XU = pU ? ` - ${JSON.stringify(UU.toJSON())}` : "",
          dU = UU[KU],
          sU = UU[HU],
          hU = EU ? EU.root.refCount[sU] : dU.refCount,
          DU = hU > 1 ? ` [\xd7${hU}]` : "";
        let vU = `${wE(aU)}${cU}${UU.constructor.name} (refId: ${sU})${DU}${XU}\n`;
        return dU.forEachChild(((cU, XU) => {
          let dU = XU;
          "number" === typeof XU && UU.$indexes && (dU = UU.$indexes.get(XU) ?? XU);
          const HU = void 0 !== UU.forEach && void 0 !== dU ? `["${dU}"]: ` : "";
          vU += this.debugRefIds(cU.ref, pU, aU + 1, EU, HU)
        })), vU
      }
      static debugRefIdEncodingOrder(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const aU = [],
          EU = UU[KU];
        if ("changes" === pU) {
          let UU = EU.root.changes?.next;
          for (; UU;) UU.changeTree && aU.push(UU.changeTree.ref[HU]), UU = UU.next;
          return aU
        }
        const cU = "allFilteredChanges" === pU,
          XU = new Set,
          dU = UU => {
            XU.has(UU) || (XU.add(UU), UU.isFiltered === cU && aU.push(UU.ref[HU]), UU.forEachChild(((UU, pU) => dU(UU))))
          };
        return dU(EU), aU
      }
      static debugRefIdsFromDecoder(UU) {
        return this.debugRefIds(UU.state, !1, 0, UU)
      }
      static debugChanges(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const aU = UU[KU],
          EU = pU ? "allChanges" : "changes";
        let XU = `${UU.constructor.name} (${UU[HU]}) -> .${EU}:\n`;
        return pU ? aU.forEachLive((UU => {
          XU += `- [${UU}]: ADD (${JSON.stringify(aU.getValue(Number(UU),!0))})\n`
        })) : aU.forEach(((UU, pU) => {
          UU < 0 || !pU || (XU += `- [${UU}]: ${cU[pU]} (${JSON.stringify(aU.getValue(Number(UU),!1))})\n`)
        })), XU
      }
    }
    XU(Uc);
    const pc = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class ac {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const UU = {};
        for (const pU in this.changeTrees) UU[pU] = this.changeTrees[pU].refCount;
        return UU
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
      enqueueFilterRefresh(UU) {
        this.types.hasFilters && (UU.flags & ta || (UU.flags |= ta, this.pendingFilterRefresh.push(UU)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(UU) {
        this._freeViewIds.push(UU)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(UU) {
        this.activeViews.set(UU.id, new WeakRef(UU))
      }
      unregisterView(UU) {
        this.activeViews.delete(UU.id);
        const pU = UU.id;
        for (const aU of this.streamTrees) aU._dropView(pU)
      }
      forEachActiveView(UU) {
        for (const [pU, aU] of this.activeViews) {
          const EU = aU.deref();
          if (void 0 !== EU) UU(EU);
          else {
            this.activeViews.delete(pU);
            for (const UU of this.streamTrees) UU._dropView(pU)
          }
        }
      }
      registerStream(UU) {
        this.streamTrees.add(UU)
      }
      unregisterStream(UU) {
        this.streamTrees.delete(UU)
      }
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = UU, this.nextUniqueId = pU
      }
      add(UU) {
        const pU = UU.ref;
        void 0 === pU[HU] && (pc.value = this.nextUniqueId++, Object.defineProperty(pU, HU, pc));
        const aU = pU[HU],
          EU = void 0 === this.changeTrees[aU];
        EU && (this.changeTrees[aU] = UU), UU.needsRestage && (UU.needsRestage = !1, UU.forEachLiveWithCtx(UU, Ka));
        const cU = EU ? 0 : UU.refCount;
        return UU.refCount = cU + 1, cU > 0 && this.enqueueFilterRefresh(UU), EU
      }
      remove(UU) {
        const pU = UU.refCount - 1;
        if (pU <= 0) {
          if (UU.root = void 0, delete this.changeTrees[UU.ref[HU]], UU.isStreamCollection) {
            const pU = UU.ref;
            pU._unregister?.(), this.unregisterStream(pU)
          }
          this.removeFromQueue(UU), this.removeFromUnreliableQueue(UU), UU.refCount = 0, UU.needsRestage = !0, UU.forEachChild(((pU, aU) => {
            pU.removeParent(UU.ref) && (void 0 === pU.parentRef || pU.refCount > 0 ? this.remove(pU) : this.moveNextToParent(pU))
          }))
        } else UU.refCount = pU, this.enqueueFilterRefresh(UU), this.recursivelyMoveNextToParent(UU);
        return pU
      }
      recursivelyMoveNextToParent(UU) {
        this.moveNextToParent(UU), UU.forEachChild(((UU, pU) => this.recursivelyMoveNextToParent(UU)))
      }
      moveNextToParent(UU) {
        UU.changesNode && this._moveNextToParentInList(this.changes, UU, UU.changesNode, "changesNode"), UU.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, UU, UU.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(UU, pU, aU, EU) {
        const cU = pU.parent;
        if (!cU || !cU[KU]) return;
        const XU = cU[KU][EU];
        XU && XU !== aU && (aU.position > XU.position || (aU.prev ? aU.prev.next = aU.next : UU.next = aU.next, aU.next ? aU.next.prev = aU.prev : UU.tail = aU.prev, aU.prev = UU.tail, aU.next = void 0, UU.tail.next = aU, UU.tail = aU, aU.position = UU.nextPosition++))
      }
      enqueueChangeTree(UU) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.changesNode) || (UU.changesNode = this._appendToList(this.changes, UU))
      }
      enqueueUnreliable(UU) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.unreliableChangesNode) || (UU.unreliableChangesNode = this._appendToList(this.unreliableChanges, UU))
      }
      _appendToList(UU, pU) {
        const aU = this._nodePool;
        let EU;
        return aU.length > 0 ? (EU = aU.pop(), EU.changeTree = pU, EU.next = void 0, EU.prev = void 0) : EU = {
          changeTree: pU,
          next: void 0,
          prev: void 0,
          position: 0
        }, UU.next ? (EU.prev = UU.tail, UU.tail.next = EU, UU.tail = EU) : (UU.nextPosition = 0, UU.next = EU, UU.tail = EU), EU.position = UU.nextPosition++, EU
      }
      releaseNode(UU) {
        UU.changeTree = void 0, UU.prev = void 0, UU.next = void 0, this._nodePool.push(UU)
      }
      removeFromQueue(UU) {
        return this._removeNode(this.changes, UU, UU.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(UU) {
        return this._removeNode(this.unreliableChanges, UU, UU.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(UU, pU, aU, EU) {
        return !(!aU || aU.changeTree !== pU) && (aU.prev ? aU.prev.next = aU.next : UU.next = aU.next, aU.next ? aU.next.prev = aU.prev : UU.tail = aU.prev, pU[EU] = void 0, this.releaseNode(aU), !0)
      }
    }

    function Ec(UU, pU) {
      if (-1 === pU || pU >= UU.length) return !1;
      const aU = UU.length - 1;
      for (let EU = pU; EU < aU; EU++) UU[EU] = UU[EU + 1];
      return UU.length = aU, !0
    }

    function cc(UU, pU, aU) {
      const EU = ~aU,
        cU = UU.changeTrees;
      for (const XU in cU) {
        const UU = cU[XU],
          aU = UU.visibleViews;
        void 0 !== aU && pU < aU.length && (aU[pU] &= EU);
        const dU = UU.subscribedViews;
        void 0 !== dU && pU < dU.length && (dU[pU] &= EU);
        const HU = UU.tagViews;
        void 0 !== HU && HU.forEach((UU => {
          pU < UU.length && (UU[pU] &= EU)
        }))
      }
    }
    const Xc = new FinalizationRegistry((UU => {
      let {
        root: pU,
        id: aU,
        slot: EU,
        bit: cU
      } = UU;
      cc(pU, EU, cU), pU.activeViews.delete(aU);
      for (const XU of pU.streamTrees) XU._dropView(aU);
      pU.releaseViewId(aU)
    }));

    function dc(UU) {
      if (void 0 === UU) return "undefined";
      if (null === UU) return "null";
      const pU = typeof UU;
      return "string" === pU ? JSON.stringify(UU.length > 30 ? `${UU.slice(0,30)}\u2026` : UU) : "object" !== pU && "function" !== pU ? `${pU} ${String(UU)}` : Array.isArray(UU) ? `Array(${UU.length})` : UU.constructor?.name ?? "Object"
    }
    class Hc {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = UU, UU && (this.items = [])
      }
      _bindRoot(UU) {
        void 0 === this._root && (this._root = UU, this.id = UU.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), UU.registerView(this), Xc.register(this, {
          root: UU,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), cc(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), Xc.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(UU) {
        const pU = UU.visibleViews,
          aU = this._slot;
        return void 0 !== pU && aU < pU.length && 0 !== (pU[aU] & this._bit)
      }
      markVisible(UU) {
        const pU = this._slot;
        let aU = UU.visibleViews;
        for (void 0 === aU && (aU = UU.visibleViews = []); aU.length <= pU;) aU.push(0);
        aU[pU] |= this._bit
      }
      unmarkVisible(UU) {
        const pU = UU.visibleViews;
        if (void 0 === pU) return;
        const aU = this._slot;
        aU < pU.length && (pU[aU] &= ~this._bit)
      }
      isSubscribed(UU) {
        const pU = UU.subscribedViews,
          aU = this._slot;
        return void 0 !== pU && aU < pU.length && 0 !== (pU[aU] & this._bit)
      }
      _setSubscribed(UU) {
        const pU = this._slot;
        let aU = UU.subscribedViews;
        for (void 0 === aU && (aU = UU.subscribedViews = []); aU.length <= pU;) aU.push(0);
        aU[pU] |= this._bit
      }
      _clearSubscribed(UU) {
        const pU = UU.subscribedViews;
        if (void 0 === pU) return;
        const aU = this._slot;
        aU < pU.length && (pU[aU] &= ~this._bit)
      }
      hasTagOnTree(UU, pU) {
        const aU = UU.tagViews;
        if (void 0 === aU) return !1;
        const EU = this._slot,
          cU = this._bit;
        for (let XU = pU; 0 !== XU; XU &= XU - 1) {
          const UU = aU.get(XU & -XU);
          if (void 0 !== UU && EU < UU.length && 0 !== (UU[EU] & cU)) return !0
        }
        return !1
      }
      addTag(UU, pU) {
        if (pU === BE) return;
        let aU = UU.tagViews;
        void 0 === aU && (aU = UU.tagViews = new Map);
        const EU = this._slot,
          cU = this._bit;
        for (let XU = pU; XU > 0; XU &= XU - 1) {
          const UU = XU & -XU;
          let pU = aU.get(UU);
          for (void 0 === pU && (pU = [], aU.set(UU, pU)); pU.length <= EU;) pU.push(0);
          pU[EU] |= cU
        }
      }
      removeTag(UU, pU) {
        if (pU === BE) return;
        const aU = UU.tagViews;
        if (void 0 === aU) return;
        const EU = this._slot,
          cU = ~this._bit;
        for (let XU = pU; XU > 0; XU &= XU - 1) {
          const UU = aU.get(XU & -XU);
          void 0 !== UU && EU < UU.length && (UU[EU] &= cU)
        }
      }
      removeAllTagsOnTree(UU) {
        const pU = UU.tagViews;
        if (void 0 === pU) return;
        const aU = this._slot,
          EU = ~this._bit;
        pU.forEach((UU => {
          aU < UU.length && (UU[aU] &= EU)
        }))
      }
      add(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BE,
          aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(UU, pU, aU, !1)
      }
      _addImmediate(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BE;
        this._add(UU, pU, !0, !0)
      }
      _add(UU, pU, aU, EU) {
        const XU = UU?.[KU];
        if (!XU) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${dc(UU)}`), !1;
        const dU = XU.parent;
        if (!dU && 0 !== UU[HU]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${XU.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== XU.root && this._bindRoot(XU.root);
        const sU = dU?.[KU];
        if (!EU && sU?.isStreamCollection) return Bp(dU, this.id, XU.parentIndex), !0;
        const hU = UU.constructor[Symbol.metadata],
          DU = this.isVisible(XU);
        if (!this.iterable || !aU || DU && -1 !== this.items.indexOf(UU) || this.items.push(UU), this.markVisible(XU), aU && dU && this.addParentOf(XU, pU), !EU && XU.isStreamCollection) return !0;
        if (pU === BE && XU.isNew) return this._markSubtreeVisible(XU, pU), !1;
        let vU = this.changes.get(UU[HU]);
        void 0 === vU && (vU = new Map, this.changes.set(UU[HU], vU));
        let AU = !1;
        const nU = XU.encDescriptor.tags;
        if (XU.forEachChild(((UU, aU) => {
            const EU = nU[aU];
            if (void 0 !== EU) {
              if (!(EU === BE || pU !== BE && 0 !== (EU & pU))) return
            }
            this.add(UU.ref, pU, !1) && (AU = !0)
          })), pU !== BE) {
          this.addTag(XU, pU);
          const UU = hU?.[ZU];
          if (void 0 !== UU)
            for (let aU = pU; aU > 0; aU &= aU - 1) UU[aU & -aU]?.forEach((UU => {
              XU.getChange(UU) !== cU.DELETE && vU.set(UU, cU.ADD)
            }))
        }
        if ((pU === BE || !DU) && (!XU.isNew || AU))
          if (XU.isArray && "string" !== typeof XU.refTarget[VU]) XU.refTarget.items.length > 0 && (vU.set(-1, cU.ADD), AU = !0);
          else {
            const UU = XU.encDescriptor.tags;
            XU.forEachLive((aU => {
              const EU = UU[aU];
              (void 0 === EU || EU === BE || pU !== BE && 0 !== (EU & pU)) && (vU.set(aU, cU.ADD), AU = !0)
            }))
          } return AU
      }
      _markSubtreeVisible(UU, pU) {
        const aU = UU.encDescriptor.tags;
        UU.forEachChild(((UU, EU) => {
          const cU = aU[EU];
          if (void 0 !== cU) {
            if (!(cU === BE || pU !== BE && 0 !== (cU & pU))) return
          }
          UU.isNew ? (this.markVisible(UU), this._markSubtreeVisible(UU, pU)) : this._add(UU.ref, pU, !1, !1)
        }))
      }
      addParentOf(UU, pU) {
        const aU = UU.parent[KU],
          EU = UU.parentIndex;
        this.isVisible(aU) || this.markVisible(aU);
        const XU = aU.parent?.[KU];
        if (XU && this.addParentOf(aU, pU), aU.hasFilteredFields && aU.getChange(EU) !== cU.DELETE) {
          let XU = this.changes.get(aU.ref[HU]);
          void 0 === XU && (XU = new Map, this.changes.set(aU.ref[HU], XU));
          const dU = aU.encDescriptor.tags[EU];
          void 0 !== dU && dU !== BE && 0 !== (dU & pU) && this.addTag(aU, pU), XU.set(aU.isArray ? UU : EU, cU.ADD)
        }
      }
      _touchAncestorsOf(UU) {
        let pU = UU.parent?.[KU];
        if (void 0 === pU) return;
        const aU = [];
        for (; void 0 !== pU;) {
          if (pU.hasFilteredFields) {
            const UU = pU.ref[HU];
            if (this.changes.has(UU)) break;
            aU.push(pU)
          }
          pU = pU.parent?.[KU]
        }
        for (let EU = aU.length - 1; EU >= 0; EU--) this.changes.set(aU[EU].ref[HU], new Map)
      }
      remove(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BE,
          aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const EU = UU?.[KU];
        if (!EU) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${dc(UU)}`), this;
        const XU = EU.parent?.[KU];
        if (XU?.isStreamCollection) return this.unmarkVisible(EU), this.iterable && !aU && Ec(this.items, this.items.indexOf(UU)), Yp(EU.parent, this.id, EU.parent[HU], EU.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(EU), this;
        if (EU.isStreamCollection) {
          this.unmarkVisible(EU), this.iterable && !aU && Ec(this.items, this.items.indexOf(UU));
          const pU = EU.ref,
            XU = pU._stream;
          if (void 0 !== XU) {
            XU.pendingByView.get(this.id)?.clear();
            const UU = XU.sentByView.get(this.id);
            if (void 0 !== UU && UU.size > 0) {
              const aU = pU[HU];
              let EU = this.changes.get(aU);
              void 0 === EU && (EU = new Map, this.changes.set(aU, EU));
              for (const pU of UU) EU.set(pU, cU.DELETE);
              UU.clear()
            }
          }
          return this
        }
        this.unmarkVisible(EU), this.iterable && !aU && Ec(this.items, this.items.indexOf(UU));
        const dU = EU.ref,
          sU = dU.constructor[Symbol.metadata],
          hU = dU[HU];
        this._touchAncestorsOf(EU);
        let DU = this.changes.get(hU);
        if (void 0 === DU && (DU = new Map, this.changes.set(hU, DU)), pU === BE) {
          const UU = EU.parent;
          if (UU && !Op.isValidInstance(UU) && EU.isFiltered) {
            const pU = XU.isArray ? EU : EU.parentIndex,
              aU = UU[HU];
            let dU = this.changes.get(aU);
            void 0 === dU ? (dU = new Map, this.changes.set(aU, dU)) : dU.get(pU) === cU.ADD && this._dropPendingEntries(EU), dU.set(pU, cU.DELETE), this._recursiveDeleteVisibleChangeTree(EU)
          } else sU?.[IU]?.forEach((UU => this._removeViewField(EU, DU, UU)))
        } else {
          const UU = sU?.[ZU];
          if (void 0 !== UU)
            for (let aU = pU; aU > 0; aU &= aU - 1) UU[aU & -aU]?.forEach((UU => this._removeViewField(EU, DU, UU)))
        }
        return void 0 === pU ? this.removeAllTagsOnTree(EU) : this.removeTag(EU, pU), this
      }
      has(UU) {
        return this.isVisible(UU[KU])
      }
      hasTag(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BE;
        return this.hasTagOnTree(UU[KU], pU)
      }
      subscribe(UU, pU) {
        const aU = UU?.[KU];
        if (!aU) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${dc(UU)}`), this;
        if (void 0 === this._root && void 0 !== aU.root && this._bindRoot(aU.root), void 0 !== pU)
          if (aU.isStreamCollection) {
            const aU = Fp(UU);
            null === pU ? aU.priorityByView?.delete(this.id) : (aU.priorityByView ??= new Map).set(this.id, pU)
          } else {
            const pU = UU?.constructor?.name ?? "collection",
              EU = aU.parent;
            if (void 0 === EU) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${pU} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const UU = EU?.constructor?.[Symbol.metadata]?.[aU.parentIndex]?.name,
                cU = UU ? `${EU.constructor.name}#${UU}` : pU;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${cU} is a ${pU}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(aU)) return this;
        const EU = void 0 !== aU.parent && !this.isVisible(aU);
        if (EU ? (this.addParentOf(aU, BE), this._add(UU, BE, !1, !1)) : this.markVisible(aU), this._setSubscribed(aU), aU.isStreamCollection) {
          const pU = UU;
          aU.forEachChild(((UU, aU) => {
            Bp(pU, this.id, aU)
          }))
        } else EU || aU.forEachChild((UU => {
          this.markVisible(UU)
        }));
        return this
      }
      unsubscribe(UU) {
        const pU = UU?.[KU];
        if (!pU) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${dc(UU)}`), this;
        if (!this.isSubscribed(pU)) return this;
        this._clearSubscribed(pU);
        const aU = pU.ref[HU];
        if (pU.isStreamCollection) {
          const pU = UU._stream;
          if (void 0 !== pU) {
            pU.pendingByView.get(this.id)?.clear();
            const UU = pU.sentByView.get(this.id);
            if (void 0 !== UU && UU.size > 0) {
              let pU = this.changes.get(aU);
              void 0 === pU && (pU = new Map, this.changes.set(aU, pU));
              for (const aU of UU) pU.set(aU, cU.DELETE);
              UU.clear()
            }
          }
        } else {
          const UU = pU.isArray;
          let EU = this.changes.get(aU);
          pU.forEachChild(((pU, XU) => {
            void 0 === EU && (EU = new Map, this.changes.set(aU, EU)), EU.set(UU ? pU : XU, cU.DELETE), this.unmarkVisible(pU)
          }))
        }
        return this.unmarkVisible(pU), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let UU = 0, pU = this.items.length; UU < pU; UU++) this.remove(this.items[UU], BE, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(UU) {
        let pU = this.isVisible(UU);
        if (!pU && UU.isVisibilitySharedWithParent)
          if (this.isVisible(UU.parent[KU])) this.markVisible(UU), pU = !0;
          else
            for (let aU = UU.extraParents; void 0 !== aU; aU = aU.next) {
              const EU = aU.ref[KU];
              if (EU.isFiltered && this.isVisible(EU)) {
                this.markVisible(UU), pU = !0;
                break
              }
            }
        return pU
      }
      _recursiveDeleteVisibleChangeTree(UU) {
        UU.forEachChild((UU => {
          this.unmarkVisible(UU), this._recursiveDeleteVisibleChangeTree(UU)
        }))
      }
      _dropPendingEntries(UU) {
        this.changes.delete(UU.ref[HU]), UU.forEachChild((UU => this._dropPendingEntries(UU)))
      }
      _removeViewField(UU, pU, aU) {
        const EU = pU.get(aU) === cU.ADD;
        pU.set(aU, cU.DELETE);
        const XU = UU.ref[UU.encDescriptor.names[aU]],
          dU = XU?.[KU];
        dU && (this.unmarkVisible(dU), this._recursiveDeleteVisibleChangeTree(dU), EU && this._dropPendingEntries(dU))
      }
    }

    function sc(UU) {
      UU.structSwitchEmitted || (UU.shouldEmitSwitch && (UU.buffer[UU.it.offset++] = 255, pp.number(UU.buffer, UU.ref[HU], UU.it)), UU.structSwitchEmitted = !0)
    }

    function hc(UU, pU) {
      Ac(UU, pU, cU.ADD)
    }

    function Dc(UU, pU) {
      if (pU._fullSyncGen === UU.gen) return;
      pU._fullSyncGen = UU.gen;
      if (!UU.hasView || UU.view.isChangeTreeVisible(pU)) {
        const aU = pU.encDescriptor;
        UU.changeTree = pU, UU.ref = pU.ref, UU.encoder = aU.encoder, UU.filter = aU.filter, UU.metadata = aU.metadata, UU.treeIsFiltered = pU.isFiltered, UU.isSchema = aU.isSchema, UU.filterBitmask = aU.filterBitmask, UU.tags = aU.tags, UU.structSwitchEmitted = !1, UU.shouldEmitSwitch = UU.hasView || UU.it.offset > UU.initialOffset || pU !== UU.rootChangeTree, pU.isArray && pU.collDirty.size > 0 && (pU.flags |= 512), ba(pU, UU, hc)
      }
      ua(pU, UU, vc)
    }

    function vc(UU, pU, aU) {
      Dc(UU, pU)
    }

    function Ac(UU, pU, aU) {
      if (pU < 0) {
        if (UU.treeIsFiltered !== UU.emitFiltered) return;
        return sc(UU), void(UU.buffer[UU.it.offset++] = 255 & Math.abs(pU))
      }
      if ((UU.isSchema ? UU.treeIsFiltered || (pU < 32 ? 0 !== (UU.filterBitmask & 1 << pU) : void 0 !== UU.tags[pU]) : UU.treeIsFiltered) !== UU.emitFiltered) return;
      const EU = UU.isEncodeAll ? cU.ADD : aU;
      void 0 !== EU && (void 0 === UU.filter || UU.filter(UU.ref, pU, UU.view)) && (sc(UU), UU.encoder(UU.self, UU.buffer, UU.changeTree, pU, EU, UU.it, UU.isEncodeAll, UU.hasView, UU.metadata))
    }

    function nc(UU, pU) {
      const aU = new Uint8Array(UU.length + pU.length);
      return aU.set(UU, 0), aU.set(pU, UU.length), aU
    }
    class Mc {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(Mc.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(UU, pU) {
        this.context = tp.cache(UU.constructor), this.root = pU ?? new ac(this.context), this.setState(UU)
      }
      setState(UU) {
        this.state = UU, this.state[KU].setRoot(this.root)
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
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          pU = arguments.length > 1 ? arguments[1] : void 0,
          aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.offset;
        return this._encodeChannel(UU, pU, aU, EU, !1)
      }
      encodeUnreliable() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          pU = arguments.length > 1 ? arguments[1] : void 0,
          aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.offset;
        return this._encodeChannel(UU, pU, aU, EU, !0)
      }
      _encodeChannel(UU, pU, aU, EU, cU) {
        this.root.pendingFilterRefresh.length > 0 && Ta(this.root);
        const XU = void 0 !== pU,
          dU = this.state[KU],
          HU = this._encodeCtx;
        HU.self = this, HU.buffer = aU, HU.it = UU, HU.view = pU, HU.isEncodeAll = !1, HU.hasView = XU, HU.emitFiltered = XU;
        let sU = cU ? this.root.unreliableChanges : this.root.changes;
        for (; sU = sU.next;) {
          const aU = sU.changeTree;
          if (XU && !pU.isChangeTreeVisible(aU)) continue;
          const hU = cU ? aU.unreliableRecorder : aU;
          if (!hU || !hU.has()) continue;
          const DU = aU.encDescriptor;
          HU.changeTree = aU, HU.ref = aU.ref, HU.encoder = DU.encoder, HU.filter = DU.filter, HU.metadata = DU.metadata, HU.treeIsFiltered = aU.isFiltered, HU.isSchema = DU.isSchema, HU.filterBitmask = DU.filterBitmask, HU.tags = DU.tags, HU.structSwitchEmitted = !1, HU.isRootTree = aU === dU, HU.shouldEmitSwitch = XU || UU.offset > EU || !HU.isRootTree, hU.forEachWithCtx(HU, Ac)
        }
        return cU || XU || !this._isStreamBroadcastMode || this._emitStreamBroadcast(aU, UU), UU.offset > aU.byteLength ? (aU = this._resizeBuffer(aU, UU.offset), UU.offset = EU, this._encodeChannel(UU, pU, aU, EU, cU)) : aU.subarray(0, UU.offset)
      }
      encodeFullSync(UU, pU, aU, EU) {
        let cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : UU.offset;
        this.root.pendingFilterRefresh.length > 0 && Ta(this.root);
        const XU = void 0 !== EU,
          dU = this.state[KU],
          HU = this._encodeCtx;
        return HU.self = this, HU.buffer = pU, HU.it = UU, HU.view = EU, HU.isEncodeAll = !0, HU.hasView = XU, HU.emitFiltered = aU, HU.gen = ++this._fullSyncGen, HU.initialOffset = cU, HU.rootChangeTree = dU, Dc(HU, dU), UU.offset > pU.byteLength ? (pU = this._resizeBuffer(pU, UU.offset), UU.offset = cU, this.encodeFullSync(UU, pU, aU, EU, cU)) : pU.subarray(0, UU.offset)
      }
      _resizeBuffer(UU, pU) {
        const aU = Math.ceil(pU / Mc.BUFFER_SIZE) * Mc.BUFFER_SIZE,
          EU = new Uint8Array(aU);
        return EU.set(UU), UU === this.sharedBuffer && (this.sharedBuffer = EU), EU
      }
      encodeAll() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(UU, pU, !1)
      }
      encodeAllView(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const cU = aU.offset;
        return EU = this.encodeFullSync(aU, EU, !0, UU, cU), nc(EU.subarray(0, pU), EU.subarray(cU, aU.offset))
      }
      ensureCapacity(UU, pU) {
        if (pU + Mc.BUFFER_SIZE <= UU.byteLength) return UU;
        const aU = Math.ceil((pU + Mc.BUFFER_SIZE) / Mc.BUFFER_SIZE) * Mc.BUFFER_SIZE,
          EU = new Uint8Array(aU);
        return EU.set(UU.subarray(0, pU)), UU === this.sharedBuffer && (this.sharedBuffer = EU), EU
      }
      encodeView(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          XU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const dU = aU.offset;
        this._emitStreamPriority(UU);
        for (const sU of UU.changes.keys()) {
          const pU = UU.changes.get(sU),
            XU = this.root.changeTrees[sU];
          if (void 0 === XU) {
            UU.changes.delete(sU);
            continue
          }
          if (0 === pU.size) continue;
          const dU = XU.encDescriptor,
            hU = dU.encoder,
            DU = dU.metadata,
            vU = XU.ref,
            nU = XU.refTarget;
          EU = this.ensureCapacity(EU, aU.offset), EU[aU.offset++] = 255, pp.number(EU, vU[HU], aU);
          for (const [sU, MU] of pU) {
            let pU;
            if (-1 === sU) {
              const UU = nU.tmpItems,
                pU = nU.deletedIndexes;
              for (let dU = 0; dU < UU.length; dU++) void 0 !== UU[dU] && !0 !== pU[dU] && hU(this, EU, XU, dU, cU.ADD, aU, !1, !0, DU);
              continue
            }
            if ("number" === typeof sU) pU = sU;
            else {
              const aU = sU.indexInParent(vU);
              if (void 0 === aU) continue;
              if (pU = aU, MU === cU.ADD && XU.getChange(pU) === cU.DELETE) {
                UU.changes.delete(sU.ref[HU]);
                continue
              }
            }
            hU(this, EU, XU, pU, void 0 !== nU[AU](pU) && MU || cU.DELETE, aU, !1, !0, DU)
          }
        }
        return UU.changes.clear(), EU = this.encode(aU, UU, EU), XU ? nc(EU.subarray(0, pU), EU.subarray(dU, aU.offset)) : EU.subarray(dU, aU.offset)
      }
      encodeUnreliableView(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const cU = aU.offset;
        return EU = this.encodeUnreliable(aU, UU, EU, cU), nc(EU.subarray(0, pU), EU.subarray(cU, aU.offset))
      }
      _emitStreamBroadcast(UU, pU) {
        const aU = this.root.streamTrees;
        for (const EU of aU) {
          const aU = EU,
            XU = aU[KU],
            dU = aU[HU];
          if (void 0 === dU) continue;
          const sU = aU._stream,
            hU = sU.broadcastDeletes,
            DU = sU.broadcastPending,
            vU = sU.sentBroadcast,
            nU = hU.size > 0,
            MU = DU.size > 0,
            VU = XU.encDescriptor,
            bU = VU.encoder,
            CU = VU.metadata;
          if (nU || MU) {
            if (UU[pU.offset++] = 255, pp.number(UU, dU, pU), nU) {
              for (const aU of hU) bU(this, UU, XU, aU, cU.DELETE, pU, !1, !1, CU);
              hU.clear()
            }
            const EU = sU.maxPerTick,
              MU = [];
            let VU = 0;
            const rU = [];
            for (const dU of DU) {
              if (VU >= EU) break;
              const HU = aU[AU](dU);
              void 0 !== HU ? (bU(this, UU, XU, dU, cU.ADD, pU, !1, !1, CU), vU.add(dU), MU.push(HU), rU.push(dU), VU++) : rU.push(dU)
            }
            for (const UU of rU) DU.delete(UU);
            for (const aU of MU) {
              const EU = aU[KU];
              if (void 0 === EU) continue;
              const XU = aU[HU];
              if (void 0 === XU) continue;
              UU[pU.offset++] = 255, pp.number(UU, XU, pU);
              const dU = EU.encDescriptor,
                sU = dU.encoder,
                hU = dU.metadata;
              EU.forEachLive((aU => {
                Op.hasUnreliableAtIndex(hU, aU) || sU(this, UU, EU, aU, cU.ADD, pU, !1, !1, hU)
              }))
            }
          }
          for (const EU of vU) {
            const cU = aU[AU](EU);
            if (void 0 === cU) continue;
            const XU = cU[KU];
            if (void 0 === XU || !XU.has()) continue;
            const dU = cU[HU];
            if (void 0 === dU) continue;
            UU[pU.offset++] = 255, pp.number(UU, dU, pU);
            const sU = XU.encDescriptor,
              hU = sU.encoder,
              DU = sU.metadata;
            XU.forEach(((aU, EU) => {
              aU < 0 || Op.hasUnreliableAtIndex(DU, aU) || hU(this, UU, XU, aU, EU, pU, !1, !1, DU)
            }))
          }
        }
      }
      _emitStreamPriority(UU) {
        const pU = this.root.streamTrees;
        if (0 === pU.size) return;
        const aU = UU.id;
        for (const EU of pU) {
          const pU = EU,
            XU = pU._stream,
            dU = XU.pendingByView.get(aU);
          if (void 0 === dU || 0 === dU.size) continue;
          const sU = XU.priorityByView?.get(aU),
            hU = void 0 !== sU,
            DU = XU.priority,
            vU = XU.maxPerTick,
            nU = [],
            MU = [];
          if (hU || void 0 !== DU) {
            const aU = [],
              EU = [];
            let cU = 0;
            for (const XU of dU) {
              const dU = pU[AU](XU);
              if (void 0 === dU) {
                MU.push(XU);
                continue
              }
              const HU = hU ? sU(dU) : DU(UU, dU);
              if (cU < vU) {
                let UU = cU++;
                for (; UU > 0 && EU[UU - 1] < HU;) EU[UU] = EU[UU - 1], aU[UU] = aU[UU - 1], UU--;
                EU[UU] = HU, aU[UU] = XU
              } else if (HU > EU[vU - 1]) {
                let UU = vU - 1;
                for (; UU > 0 && EU[UU - 1] < HU;) EU[UU] = EU[UU - 1], aU[UU] = aU[UU - 1], UU--;
                EU[UU] = HU, aU[UU] = XU
              }
            }
            for (let UU = 0; UU < cU; UU++) nU.push(aU[UU])
          } else
            for (const UU of dU) {
              if (nU.length >= vU) break;
              nU.push(UU)
            }
          for (const UU of MU) dU.delete(UU);
          const VU = nU.length;
          let bU = XU.sentByView.get(aU);
          void 0 === bU && (bU = new Set, XU.sentByView.set(aU, bU));
          for (let aU = 0; aU < VU; aU++) {
            const EU = nU[aU],
              XU = pU[AU](EU);
            if (void 0 === XU) {
              dU.delete(EU);
              continue
            }
            UU._addImmediate(XU);
            const sU = XU[KU];
            if (void 0 !== sU) {
              const pU = XU[HU];
              let aU = UU.changes.get(pU);
              void 0 === aU && (aU = new Map, UU.changes.set(pU, aU));
              const EU = sU.metadata;
              sU.forEachLive((UU => {
                Op.hasUnreliableAtIndex(EU, UU) || aU.set(UU, cU.ADD)
              }))
            }
            dU.delete(EU), bU.add(EU)
          }
        }
      }
      discardChanges() {
        const UU = this.root.changes;
        let pU = UU.next;
        const aU = this.root;
        for (; pU;) {
          const UU = pU.next;
          pU.changeTree.endEncode(), aU.releaseNode(pU), pU = UU
        }
        UU.next = void 0, UU.tail = void 0
      }
      discardUnreliableChanges() {
        const UU = this.root.unreliableChanges;
        let pU = UU.next;
        const aU = this.root;
        for (; pU;) {
          const UU = pU.next;
          pU.changeTree.endEncodeUnreliable(), aU.releaseNode(pU), pU = UU
        }
        UU.next = void 0, UU.tail = void 0
      }
      tryEncodeTypeId(UU, pU, aU, EU) {
        const cU = this.context.getTypeId(pU),
          XU = this.context.getTypeId(aU);
        void 0 !== XU ? cU !== XU && (UU[EU.offset++] = 213, pp.number(UU, XU, EU)) : console.warn(`@colyseus/schema WARNING: Class "${aU.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const UU = this.root;
        if (0 === UU.streamTrees.size) return !1;
        const pU = 0 === UU.activeViews.size;
        for (const aU of UU.streamTrees)
          if (pU ? zp(aU) : xp(aU, UU)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class Kc extends Error {
      constructor(UU) {
        super(UU), this.name = "DecodingWarning"
      }
    }
    const Vc = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class bc {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(UU, pU) {
        let aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(UU, pU), void 0 === pU[HU] ? (Vc.value = UU, Object.defineProperty(pU, HU, Vc)) : pU[HU] !== UU && (pU[HU] = UU), aU && (this.refCount[UU] = (this.refCount[UU] || 0) + 1), this.deletedRefs.has(UU) && this.deletedRefs.delete(UU)
      }
      removeRef(UU) {
        const pU = this.refCount[UU];
        if (void 0 !== pU)
          if (0 !== pU)(this.refCount[UU] = pU - 1) <= 0 && this.deletedRefs.add(UU);
          else try {
            const pU = this.refs.get(UU);
            throw new Kc(`trying to remove refId '${UU}' with 0 refCount (${pU.constructor.name}: ${JSON.stringify(pU)})`)
          } catch (Zc) {
            console.warn(Zc)
          } else try {
            throw new Kc("trying to remove refId that doesn't exist: " + UU)
          } catch (Zc) {
            console.warn(Zc)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((UU => {
          if (this.refCount[UU] > 0) return;
          const pU = this.refs.get(UU),
            aU = pU.constructor[Symbol.metadata];
          if (null != aU)
            for (const EU in aU) {
              const UU = pU[aU[EU].name];
              if ("object" === typeof UU && UU) {
                const pU = UU[HU];
                void 0 === pU || this.deletedRefs.has(pU) || this.removeRef(pU)
              }
            } else "function" === typeof pU[VU] && Array.from(pU.values()).forEach((UU => {
              const pU = UU[HU];
              void 0 === pU || this.deletedRefs.has(pU) || this.removeRef(pU)
            }));
          this.refs.delete(UU), delete this.refCount[UU], delete this.callbacks[UU]
        })), this.deletedRefs.clear()
      }
      addCallback(UU, pU, aU) {
        if (void 0 === UU) {
          const UU = "number" === typeof pU ? cU[pU] : pU;
          throw new Error(`Can't addCallback on '${UU}' (refId is undefined)`)
        }
        return this.callbacks[UU] || (this.callbacks[UU] = {}), this.callbacks[UU][pU] || (this.callbacks[UU][pU] = []), this.callbacks[UU][pU].push(aU), () => this.removeCallback(UU, pU, aU)
      }
      removeCallback(UU, pU, aU) {
        const EU = this.callbacks?.[UU]?.[pU]?.indexOf(aU);
        void 0 !== EU && -1 !== EU && Ec(this.callbacks[UU][pU], EU)
      }
    }
    class Cc {
      context;
      state;
      root;
      currentRefId = 0;
      wZ;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(UU, pU) {
        this.setState(UU), this.context = pU || new tp(UU.constructor)
      }
      setState(UU) {
        this.state = UU, this.root = new bc, this.root.addRef(0, UU)
      }
      decode(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const cU = void 0 !== this.wZ ? [] : null,
          XU = this.root,
          dU = UU.byteLength;
        let HU = aU.constructor[DU];
        for (this.currentRefId = 0; pU.offset < dU;) {
          if (UU[pU.offset] == EU) {
            pU.offset++, aU[TU]?.();
            const EU = rp.number(UU, pU),
              cU = XU.refs.get(EU);
            cU ? (aU = cU, HU = aU.constructor[DU], this.currentRefId = EU) : (console.error(`"refId" not found: ${EU}`, {
              previousRef: aU,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(UU, pU, dU));
            continue
          } - 1 !== HU(this, UU, pU, aU, cU) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(UU, pU, dU))
        }
        return aU[TU]?.(), null !== this.resyncVisited && cE(this, cU), null !== cU && this.wZ?.(cU), XU.garbageCollectDeletedRefs(), cU
      }
      decodeResync(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(UU, pU)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(UU, pU, aU) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const cU = {
          offset: pU.offset
        };
        for (; pU.offset < aU && (UU[pU.offset] !== EU || (cU.offset = pU.offset + 1, !this.root.refs.has(rp.number(UU, cU))));) pU.offset++
      }
      getInstanceType(UU, pU, aU) {
        let EU;
        if (213 === UU[pU.offset]) {
          pU.offset++;
          const aU = rp.number(UU, pU);
          EU = this.context.get(aU)
        }
        return EU || aU
      }
      createInstanceOfType(UU) {
        return UU.initializeForDecoder()
      }
      removeChildRefs(UU, pU) {
        const aU = "string" !== typeof UU[VU],
          EU = UU[HU];
        UU.forEach(((XU, dU) => {
          pU?.push({
            ref: UU,
            refId: EU,
            op: cU.DELETE,
            field: dU,
            value: void 0,
            previousValue: XU
          }), aU && this.root.removeRef(XU[HU])
        }))
      }
    }
    const rc = mE({
        min: zE.float64(),
        max: zE.float64(),
        bits: zE.uint8(),
        mode: zE.uint8()
      }, "QuantizedDescriptor"),
      Tc = mE({
        name: zE.string(),
        type: zE.string(),
        referencedType: zE.number(),
        childPrimitive: zE.string(),
        quantized: zE.ref(rc).optional()
      }, "ReflectionField"),
      fc = mE({
        id: zE.number(),
        extendsId: zE.number(),
        fields: zE.array(Tc)
      }, "ReflectionType"),
      Wc = mE({
        types: zE.array(fc),
        rootType: zE.number()
      }, "Reflection");

    function qc(UU) {
      const pU = UU.root,
        aU = pU.callbacks,
        EU = new WeakMap;
      let XU;

      function dU(UU, aU) {
        let hU = aU.instance?.constructor[Symbol.metadata] || UU,
          DU = aU.instance && "function" === typeof aU.instance.forEach || UU && !Uc.is(UU);
        if (hU && !DU) {
          const UU = function(UU, cU, dU, sU) {
            return sU && void 0 !== aU.instance[cU] && !EU.has(XU) && dU(aU.instance[cU], void 0), pU.addCallback(UU[HU], cU, dU)
          };
          return new Proxy({
            listen: function(pU, cU) {
              let dU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (aU.instance) return UU(aU.instance, pU, cU, dU);
              {
                let HU = () => {};
                return aU.onInstanceAvailable(((aU, sU) => {
                  HU = UU(aU, pU, cU, dU && sU && !EU.has(XU))
                })), () => HU()
              }
            },
            onChange: function(UU) {
              return pU.addCallback(aU.instance[HU], cU.REPLACE, UU)
            },
            bindTo: function(UU, EU) {
              return EU || (EU = Object.keys(hU).map((UU => hU[UU].name))), pU.addCallback(aU.instance[HU], cU.REPLACE, (() => {
                EU.forEach((pU => UU[pU] = aU.instance[pU]))
              }))
            }
          }, {
            get(UU, pU) {
              const EU = hU[hU[pU]];
              if (EU) {
                const UU = aU.instance?.[pU],
                  cU = EU => {
                    const cU = sU(aU.instance).listen(pU, ((UU, pU) => {
                      EU(UU, !1), cU?.()
                    }), !1);
                    void 0 !== UU?.[HU] && EU(UU, !0)
                  };
                return dU(EU.type, {
                  instance: void 0 !== UU?.[HU] && UU,
                  parentInstance: aU.instance,
                  onInstanceAvailable: cU
                })
              }
              return UU[pU]
            },
            has: (UU, pU) => void 0 !== hU[pU],
            set(UU, pU, aU) {
              throw new Error("not allowed")
            },
            deleteProperty(UU, pU) {
              throw new Error("not allowed")
            }
          })
        } {
          const UU = function(UU, aU, dU) {
              return dU && UU.forEach(((UU, pU) => aU(UU, pU))), pU.addCallback(UU[HU], cU.ADD, ((UU, pU) => {
                EU.set(aU, !0), XU = aU, aU(UU, pU), EU.delete(aU), XU = void 0
              }))
            },
            dU = function(UU, aU) {
              return pU.addCallback(UU[HU], cU.DELETE, aU)
            },
            sU = function(UU, aU) {
              return pU.addCallback(UU[HU], cU.REPLACE, aU)
            };
          return new Proxy({
            uF: function(pU) {
              let cU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (aU.instance) return UU(aU.instance, pU, cU && !EU.has(XU));
              if (aU.onInstanceAvailable) {
                let dU = () => {};
                return aU.onInstanceAvailable(((aU, HU) => {
                  dU = UU(aU, pU, cU && HU && !EU.has(XU))
                })), () => dU()
              }
            },
            zI: function(UU) {
              if (aU.instance) return dU(aU.instance, UU);
              if (aU.onInstanceAvailable) {
                let pU = () => {};
                return aU.onInstanceAvailable((aU => {
                  pU = dU(aU, UU)
                })), () => pU()
              }
            },
            onChange: function(UU) {
              if (aU.instance) return sU(aU.instance, UU);
              if (aU.onInstanceAvailable) {
                let pU = () => {};
                return aU.onInstanceAvailable((aU => {
                  pU = sU(aU, UU)
                })), () => pU()
              }
            }
          }, {
            get(UU, pU) {
              if (!UU[pU]) throw new Error(`Can't access '${pU}' through callback proxy. access the instance directly.`);
              return UU[pU]
            },
            has: (UU, pU) => void 0 !== UU[pU],
            set(UU, pU, aU) {
              throw new Error("not allowed")
            },
            deleteProperty(UU, pU) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function sU(UU) {
        return dU(void 0, {
          instance: UU
        })
      }
      return UU.wZ = function(UU) {
        const pU = new Set;
        for (let EU = 0, XU = UU.length; EU < XU; EU++) {
          const XU = UU[EU],
            dU = XU.refId,
            sU = XU.ref,
            hU = aU[dU];
          if (hU) {
            if ((XU.op & cU.DELETE) === cU.DELETE && Uc.isSchema(XU.previousValue)) {
              const UU = aU[XU.previousValue[HU]]?.[cU.DELETE];
              for (let pU = UU?.length - 1; pU >= 0; pU--) UU[pU]()
            }
            if (Uc.isSchema(sU)) {
              if (!pU.has(dU)) {
                const UU = hU?.[cU.REPLACE];
                for (let pU = UU?.length - 1; pU >= 0; pU--) UU[pU]()
              }
              if (hU.hasOwnProperty(XU.field)) {
                const UU = hU[XU.field];
                for (let pU = UU?.length - 1; pU >= 0; pU--) UU[pU](XU.value, XU.previousValue)
              }
            } else {
              if ((XU.op & cU.DELETE) === cU.DELETE) {
                if (void 0 !== XU.previousValue) {
                  const UU = hU[cU.DELETE];
                  for (let pU = UU?.length - 1; pU >= 0; pU--) UU[pU](XU.previousValue, XU.dynamicIndex ?? XU.field)
                }
                if ((XU.op & cU.ADD) === cU.ADD) {
                  const UU = hU[cU.ADD];
                  for (let pU = UU?.length - 1; pU >= 0; pU--) UU[pU](XU.value, XU.dynamicIndex ?? XU.field)
                }
              } else if ((XU.op & cU.ADD) === cU.ADD && XU.previousValue !== XU.value) {
                const UU = hU[cU.ADD];
                for (let pU = UU?.length - 1; pU >= 0; pU--) UU[pU](XU.value, XU.dynamicIndex ?? XU.field)
              }
              if (XU.value !== XU.previousValue && (void 0 !== XU.value || void 0 !== XU.previousValue)) {
                const UU = hU[cU.REPLACE];
                for (let pU = UU?.length - 1; pU >= 0; pU--) UU[pU](XU.value, XU.dynamicIndex ?? XU.field)
              }
            }
            pU.add(dU)
          }
        }
      }, sU
    }

    function lc(UU, pU) {
      UU.wZ = pU
    }
    Wc.encode = function(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const aU = UU.context,
        EU = new Wc,
        cU = new Mc(EU),
        XU = aU.schemas.get(UU.state.constructor);
      XU > 0 && (EU.rootType = XU);
      const dU = new Set,
        HU = {},
        sU = UU => {
          if (void 0 === UU.extendsId || dU.has(UU.extendsId)) {
            dU.add(UU.id), EU.types.push(UU);
            const pU = HU[UU.id];
            void 0 !== pU && (delete HU[UU.id], pU.forEach((UU => sU(UU))))
          } else void 0 === HU[UU.extendsId] && (HU[UU.extendsId] = []), HU[UU.extendsId].push(UU)
        };
      aU.schemas.forEach(((UU, pU) => {
        const EU = new fc;
        EU.id = Number(UU);
        const cU = Object.getPrototypeOf(pU);
        cU !== Uc && (EU.extendsId = aU.schemas.get(cU));
        const XU = pU[Symbol.metadata];
        if (XU !== cU[Symbol.metadata]) {
          const UU = XU[FU] ?? -1;
          for (let pU = 0; pU <= UU; pU++) {
            const UU = XU[pU];
            if (void 0 === UU) continue;
            const cU = UU.name;
            if (!Object.prototype.hasOwnProperty.call(XU, cU)) continue;
            const dU = new Tc;
            let HU;
            if (dU.name = cU, "string" === typeof UU.type) HU = UU.type;
            else if (Sp(UU.type)) {
              const pU = UU.type.quantized;
              HU = "quantized";
              const aU = new rc;
              aU.min = pU.min, aU.max = pU.max, aU.bits = pU.bits, aU.mode = pU.wrap ? 1 : 0, dU.quantized = aU
            } else {
              let pU;
              Uc.is(UU.type) ? (HU = "ref", pU = UU.type) : (HU = Object.keys(UU.type)[0], "string" === typeof UU.type[HU] ? dU.childPrimitive = UU.type[HU] : pU = UU.type[HU]), dU.referencedType = pU ? aU.getTypeId(pU) : -1
            }
            dU.type = HU, EU.fields.push(dU)
          }
        }
        sU(EU)
      }));
      for (const hU in HU) HU[hU].forEach((UU => EU.types.push(UU)));
      return cU.encodeAll(pU).slice(0, pU.offset)
    }, Wc.decode = function(UU, pU) {
      const aU = new Wc;
      new Cc(aU).decode(UU, pU);
      const EU = new tp;
      aU.types.forEach((UU => {
        const pU = EU.get(UU.extendsId) ?? Uc,
          aU = class extends pU {};
        tp.register(aU), EU.add(aU, UU.id)
      }), {});
      const cU = (UU, pU, aU) => {
        pU.fields.forEach(((pU, cU) => {
          const XU = aU + cU;
          if (void 0 !== pU.quantized) {
            const aU = pU.quantized;
            Op.addField(UU, XU, pU.name, {
              quantized: Gp({
                min: aU.min,
                max: aU.max,
                bits: aU.bits,
                mode: 1 === aU.mode ? "wrap" : "clamp"
              })
            })
          } else if (void 0 !== pU.referencedType) {
            const aU = pU.type,
              cU = EU.get(pU.referencedType) ?? pU.childPrimitive;
            "ref" === aU ? Op.addField(UU, XU, pU.name, cU) : Op.addField(UU, XU, pU.name, {
              [aU]: cU
            })
          } else Op.addField(UU, XU, pU.name, pU.type)
        }))
      };
      aU.types.forEach((UU => {
        const pU = EU.get(UU.id),
          XU = Op.initialize(pU),
          dU = [];
        let HU = UU;
        do {
          dU.push(HU), HU = aU.types.find((UU => UU.id === HU.extendsId))
        } while (HU);
        let sU = 0;
        dU.reverse().forEach((UU => {
          cU(XU, UU, sU), sU += UU.fields.length
        }))
      }));
      const XU = new(EU.get(aU.rootType || 0));
      return new Cc(XU, EU)
    }, Wc.makeEncodable = function(UU) {
      const pU = UU[Symbol.metadata];
      if (!pU) return UU;
      const aU = pU[FU];
      if (void 0 === aU) return UU;
      for (let EU = 0; EU <= aU; EU++) {
        const aU = pU[EU];
        aU && Op.defineField(UU, pU, EU, aU.name, aU.type)
      }
      return Object.prototype.hasOwnProperty.call(UU, lU) && delete UU[lU], UU
    };
    class Rc {
      XA;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(UU) {
        this.XA = UU, this.XA.wZ = this.wZ.bind(this)
      }
      get callbacks() {
        return this.XA.root.callbacks
      }
      get state() {
        return this.XA.state
      }
      addCallback(UU, pU, aU) {
        return this.XA.root.addCallback(UU, pU, aU)
      }
      addCallbackOrWaitCollectionAvailable(UU, pU, aU, EU) {
        let XU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          dU = () => {};
        const sU = () => dU(),
          hU = UU[pU];
        if (hU && void 0 !== hU[HU]) return XU = XU && !1 === this.isTriggering, aU === cU.ADD && XU && hU.forEach(((UU, pU) => {
          EU(UU, pU)
        })), this.addCallback(hU[HU], aU, EU);
        {
          let cU;
          return cU = this.addCallback(UU[HU], pU, ((UU, pU) => {
            null !== UU && void 0 !== UU && (cU(), dU = this.addCallback(UU[HU], aU, EU))
          })), dU = cU, sU
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(UU, pU, aU) {
        let EU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        EU = EU && !1 === this.isTriggering;
        const cU = UU[pU];
        return EU && null !== cU && void 0 !== cU && aU(cU, void 0), this.addCallback(UU[HU], pU, aU)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const UU = arguments.length <= 0 ? void 0 : arguments[0],
            pU = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(UU[HU], cU.REPLACE, pU)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], cU.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], cU.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      uF() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], cU.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], cU.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      zI() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], cU.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], cU.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(UU, pU, aU) {
        let EU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const XU = UU.constructor[Symbol.metadata];
        aU || (aU = Object.keys(XU).filter((UU => !isNaN(Number(UU)))).map((UU => XU[UU].name)));
        const dU = () => {
          for (const EU of aU) {
            const aU = UU[EU];
            void 0 !== aU && (pU[EU] = aU)
          }
        };
        return EU && dU(), this.addCallback(UU[HU], cU.REPLACE, dU)
      }
      wZ(UU) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let pU = 0, aU = UU.length; pU < aU; pU++) {
          const aU = UU[pU],
            EU = aU.refId,
            XU = aU.ref,
            dU = this.callbacks[EU];
          if (dU) {
            if ((aU.op & cU.DELETE) === cU.DELETE && Uc.isSchema(aU.previousValue)) {
              const UU = aU.previousValue[HU],
                pU = this.callbacks[UU]?.[cU.DELETE];
              if (pU)
                for (let aU = pU.length - 1; aU >= 0; aU--) try {
                  pU[aU]()
                } catch (Zc) {
                  console.error(Zc)
                }
            }
            if (Uc.isSchema(XU)) {
              if (!this.uniqueRefIds.has(EU)) {
                const UU = dU[cU.REPLACE];
                if (UU)
                  for (let pU = UU.length - 1; pU >= 0; pU--) try {
                    UU[pU]()
                  } catch (Zc) {
                    console.error(Zc)
                  }
              }
              const UU = dU[aU.field];
              if (UU)
                for (let pU = UU.length - 1; pU >= 0; pU--) try {
                  UU[pU](aU.value, aU.previousValue)
                } catch (Zc) {
                  console.error(Zc)
                }
            } else {
              const UU = aU.dynamicIndex ?? aU.field;
              if ((aU.op & cU.DELETE) === cU.DELETE) {
                if (void 0 !== aU.previousValue) {
                  const pU = dU[cU.DELETE];
                  if (pU)
                    for (let EU = pU.length - 1; EU >= 0; EU--) try {
                      pU[EU](aU.previousValue, UU)
                    } catch (Zc) {
                      console.error(Zc)
                    }
                }
                if ((aU.op & cU.ADD) === cU.ADD) {
                  const pU = dU[cU.ADD];
                  if (pU)
                    for (let EU = pU.length - 1; EU >= 0; EU--) try {
                      pU[EU](aU.value, UU)
                    } catch (Zc) {
                      console.error(Zc)
                    }
                }
              } else if ((aU.op & cU.ADD) === cU.ADD && aU.previousValue !== aU.value) {
                const pU = dU[cU.ADD];
                if (pU)
                  for (let EU = pU.length - 1; EU >= 0; EU--) try {
                    pU[EU](aU.value, UU)
                  } catch (Zc) {
                    console.error(Zc)
                  }
              }
              if (aU.value !== aU.previousValue) {
                const pU = dU[cU.REPLACE];
                if (pU)
                  for (let EU = pU.length - 1; EU >= 0; EU--) try {
                    pU[EU](UU, aU.value)
                  } catch (Zc) {
                    console.error(Zc)
                  }
              }
            }
            this.uniqueRefIds.add(EU)
          }
        }
        this.isTriggering = !1
      }
    }
    const Fc = {
      get(UU) {
        if (UU instanceof Cc) return new Rc(UU);
        if ("XA" in UU.jK) return new Rc(UU.jK.XA);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(UU) {
        if (UU instanceof Cc) return qc(UU);
        if ("XA" in UU.jK) return qc(UU.jK.XA);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (UU, pU) => lc(UU, pU)
    };
    class Pc {
      _free = [];
      _factory;
      _maxSize;
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = UU, this._maxSize = pU.maxSize ?? 1 / 0;
        const aU = pU.preallocate ?? 0;
        for (let EU = 0; EU < aU; EU++) this._free.push(UU())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(UU) {
        Uc.reset(UU), this._free.length < this._maxSize && this._free.push(UU)
      }
      get size() {
        return this._free.length
      }
    }

    function Ic(UU) {
      return new Pc((() => new UU), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    Wp("map", {
      constructor: WE
    }), Wp("array", {
      constructor: TE
    }), Wp("set", {
      constructor: lE
    }), Wp("collection", {
      constructor: qE
    })
  },
  14258: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      __addDisposableResource: () => NU,
      __assign: () => XU,
      __asyncDelegator: () => RU,
      __asyncGenerator: () => lU,
      __asyncValues: () => FU,
      __await: () => qU,
      __awaiter: () => MU,
      __classPrivateFieldGet: () => BU,
      __classPrivateFieldIn: () => YU,
      __classPrivateFieldSet: () => uU,
      __createBinding: () => VU,
      __decorate: () => HU,
      __disposeResources: () => GU,
      __esDecorate: () => hU,
      __exportStar: () => bU,
      __extends: () => cU,
      __generator: () => KU,
      __importDefault: () => zU,
      __importStar: () => xU,
      __makeTemplateObject: () => PU,
      __metadata: () => nU,
      __param: () => sU,
      __propKey: () => vU,
      __read: () => rU,
      __rest: () => dU,
      __rewriteRelativeImportExtension: () => SU,
      __runInitializers: () => DU,
      __setFunctionName: () => AU,
      __spread: () => TU,
      __spreadArray: () => WU,
      __spreadArrays: () => fU,
      __values: () => CU,
      default: () => iU
    });
    var EU = function(UU, pU) {
      return EU = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(UU, pU) {
        UU.__proto__ = pU
      } || function(UU, pU) {
        for (var aU in pU) Object.prototype.hasOwnProperty.call(pU, aU) && (UU[aU] = pU[aU])
      }, EU(UU, pU)
    };

    function cU(UU, pU) {
      if ("function" !== typeof pU && null !== pU) throw new TypeError("Class extends value " + String(pU) + " is not a constructor or null");

      function aU() {
        this.constructor = UU
      }
      EU(UU, pU), UU.prototype = null === pU ? Object.create(pU) : (aU.prototype = pU.prototype, new aU)
    }
    var XU = function() {
      return XU = Object.assign || function(UU) {
        for (var pU, aU = 1, EU = arguments.length; aU < EU; aU++)
          for (var cU in pU = arguments[aU]) Object.prototype.hasOwnProperty.call(pU, cU) && (UU[cU] = pU[cU]);
        return UU
      }, XU.apply(this, arguments)
    };

    function dU(UU, pU) {
      var aU = {};
      for (var EU in UU) Object.prototype.hasOwnProperty.call(UU, EU) && pU.indexOf(EU) < 0 && (aU[EU] = UU[EU]);
      if (null != UU && "function" === typeof Object.getOwnPropertySymbols) {
        var cU = 0;
        for (EU = Object.getOwnPropertySymbols(UU); cU < EU.length; cU++) pU.indexOf(EU[cU]) < 0 && Object.prototype.propertyIsEnumerable.call(UU, EU[cU]) && (aU[EU[cU]] = UU[EU[cU]])
      }
      return aU
    }

    function HU(UU, pU, aU, EU) {
      var cU, XU = arguments.length,
        dU = XU < 3 ? pU : null === EU ? EU = Object.getOwnPropertyDescriptor(pU, aU) : EU;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) dU = Reflect.decorate(UU, pU, aU, EU);
      else
        for (var HU = UU.length - 1; HU >= 0; HU--)(cU = UU[HU]) && (dU = (XU < 3 ? cU(dU) : XU > 3 ? cU(pU, aU, dU) : cU(pU, aU)) || dU);
      return XU > 3 && dU && Object.defineProperty(pU, aU, dU), dU
    }

    function sU(UU, pU) {
      return function(aU, EU) {
        pU(aU, EU, UU)
      }
    }

    function hU(UU, pU, aU, EU, cU, XU) {
      function dU(UU) {
        if (void 0 !== UU && "function" !== typeof UU) throw new TypeError("Function expected");
        return UU
      }
      for (var HU, sU = EU.kind, hU = "getter" === sU ? "get" : "setter" === sU ? "set" : "value", DU = !pU && UU ? EU.static ? UU : UU.prototype : null, vU = pU || (DU ? Object.getOwnPropertyDescriptor(DU, EU.name) : {}), AU = !1, nU = aU.length - 1; nU >= 0; nU--) {
        var MU = {};
        for (var KU in EU) MU[KU] = "access" === KU ? {} : EU[KU];
        for (var KU in EU.access) MU.access[KU] = EU.access[KU];
        MU.addInitializer = function(UU) {
          if (AU) throw new TypeError("Cannot add initializers after decoration has completed");
          XU.push(dU(UU || null))
        };
        var VU = (0, aU[nU])("accessor" === sU ? {
          get: vU.get,
          set: vU.set
        } : vU[hU], MU);
        if ("accessor" === sU) {
          if (void 0 === VU) continue;
          if (null === VU || "object" !== typeof VU) throw new TypeError("Object expected");
          (HU = dU(VU.get)) && (vU.get = HU), (HU = dU(VU.set)) && (vU.set = HU), (HU = dU(VU.init)) && cU.unshift(HU)
        } else(HU = dU(VU)) && ("field" === sU ? cU.unshift(HU) : vU[hU] = HU)
      }
      DU && Object.defineProperty(DU, EU.name, vU), AU = !0
    }

    function DU(UU, pU, aU) {
      for (var EU = arguments.length > 2, cU = 0; cU < pU.length; cU++) aU = EU ? pU[cU].call(UU, aU) : pU[cU].call(UU);
      return EU ? aU : void 0
    }

    function vU(UU) {
      return "symbol" === typeof UU ? UU : "".concat(UU)
    }

    function AU(UU, pU, aU) {
      return "symbol" === typeof pU && (pU = pU.description ? "[".concat(pU.description, "]") : ""), Object.defineProperty(UU, "name", {
        configurable: !0,
        value: aU ? "".concat(aU, " ", pU) : pU
      })
    }

    function nU(UU, pU) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(UU, pU)
    }

    function MU(UU, pU, aU, EU) {
      return new(aU || (aU = Promise))((function(cU, XU) {
        function dU(UU) {
          try {
            sU(EU.next(UU))
          } catch (pU) {
            XU(pU)
          }
        }

        function HU(UU) {
          try {
            sU(EU.throw(UU))
          } catch (pU) {
            XU(pU)
          }
        }

        function sU(UU) {
          var pU;
          UU.done ? cU(UU.value) : (pU = UU.value, pU instanceof aU ? pU : new aU((function(UU) {
            UU(pU)
          }))).then(dU, HU)
        }
        sU((EU = EU.apply(UU, pU || [])).next())
      }))
    }

    function KU(UU, pU) {
      var aU, EU, cU, XU = {
          label: 0,
          sent: function() {
            if (1 & cU[0]) throw cU[1];
            return cU[1]
          },
          trys: [],
          ops: []
        },
        dU = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return dU.next = HU(0), dU.throw = HU(1), dU.return = HU(2), "function" === typeof Symbol && (dU[Symbol.iterator] = function() {
        return this
      }), dU;

      function HU(UU) {
        return function(pU) {
          return sU([UU, pU])
        }
      }

      function sU(HU) {
        if (aU) throw new TypeError("Generator is already executing.");
        for (; dU && (dU = 0, HU[0] && (XU = 0)), XU;) try {
          if (aU = 1, EU && (cU = 2 & HU[0] ? EU.return : HU[0] ? EU.throw || ((cU = EU.return) && cU.call(EU), 0) : EU.next) && !(cU = cU.call(EU, HU[1])).done) return cU;
          switch (EU = 0, cU && (HU = [2 & HU[0], cU.value]), HU[0]) {
            case 0:
            case 1:
              cU = HU;
              break;
            case 4:
              return XU.label++, {
                value: HU[1],
                done: !1
              };
            case 5:
              XU.label++, EU = HU[1], HU = [0];
              continue;
            case 7:
              HU = XU.ops.pop(), XU.trys.pop();
              continue;
            default:
              if (!(cU = (cU = XU.trys).length > 0 && cU[cU.length - 1]) && (6 === HU[0] || 2 === HU[0])) {
                XU = 0;
                continue
              }
              if (3 === HU[0] && (!cU || HU[1] > cU[0] && HU[1] < cU[3])) {
                XU.label = HU[1];
                break
              }
              if (6 === HU[0] && XU.label < cU[1]) {
                XU.label = cU[1], cU = HU;
                break
              }
              if (cU && XU.label < cU[2]) {
                XU.label = cU[2], XU.ops.push(HU);
                break
              }
              cU[2] && XU.ops.pop(), XU.trys.pop();
              continue
          }
          HU = pU.call(UU, XU)
        } catch (sU) {
          HU = [6, sU], EU = 0
        } finally {
          aU = cU = 0
        }
        if (5 & HU[0]) throw HU[1];
        return {
          value: HU[0] ? HU[1] : void 0,
          done: !0
        }
      }
    }
    var VU = Object.create ? function(UU, pU, aU, EU) {
      void 0 === EU && (EU = aU);
      var cU = Object.getOwnPropertyDescriptor(pU, aU);
      cU && !("get" in cU ? !pU.__esModule : cU.writable || cU.configurable) || (cU = {
        enumerable: !0,
        get: function() {
          return pU[aU]
        }
      }), Object.defineProperty(UU, EU, cU)
    } : function(UU, pU, aU, EU) {
      void 0 === EU && (EU = aU), UU[EU] = pU[aU]
    };

    function bU(UU, pU) {
      for (var aU in UU) "default" === aU || Object.prototype.hasOwnProperty.call(pU, aU) || VU(pU, UU, aU)
    }

    function CU(UU) {
      var pU = "function" === typeof Symbol && Symbol.iterator,
        aU = pU && UU[pU],
        EU = 0;
      if (aU) return aU.call(UU);
      if (UU && "number" === typeof UU.length) return {
        next: function() {
          return UU && EU >= UU.length && (UU = void 0), {
            value: UU && UU[EU++],
            done: !UU
          }
        }
      };
      throw new TypeError(pU ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function rU(UU, pU) {
      var aU = "function" === typeof Symbol && UU[Symbol.iterator];
      if (!aU) return UU;
      var EU, cU, XU = aU.call(UU),
        dU = [];
      try {
        for (;
          (void 0 === pU || pU-- > 0) && !(EU = XU.next()).done;) dU.push(EU.value)
      } catch (HU) {
        cU = {
          error: HU
        }
      } finally {
        try {
          EU && !EU.done && (aU = XU.return) && aU.call(XU)
        } finally {
          if (cU) throw cU.error
        }
      }
      return dU
    }

    function TU() {
      for (var UU = [], pU = 0; pU < arguments.length; pU++) UU = UU.concat(rU(arguments[pU]));
      return UU
    }

    function fU() {
      for (var UU = 0, pU = 0, aU = arguments.length; pU < aU; pU++) UU += arguments[pU].length;
      var EU = Array(UU),
        cU = 0;
      for (pU = 0; pU < aU; pU++)
        for (var XU = arguments[pU], dU = 0, HU = XU.length; dU < HU; dU++, cU++) EU[cU] = XU[dU];
      return EU
    }

    function WU(UU, pU, aU) {
      if (aU || 2 === arguments.length)
        for (var EU, cU = 0, XU = pU.length; cU < XU; cU++) !EU && cU in pU || (EU || (EU = Array.prototype.slice.call(pU, 0, cU)), EU[cU] = pU[cU]);
      return UU.concat(EU || Array.prototype.slice.call(pU))
    }

    function qU(UU) {
      return this instanceof qU ? (this.v = UU, this) : new qU(UU)
    }

    function lU(UU, pU, aU) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var EU, cU = aU.apply(UU, pU || []),
        XU = [];
      return EU = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), dU("next"), dU("throw"), dU("return", (function(UU) {
        return function(pU) {
          return Promise.resolve(pU).then(UU, hU)
        }
      })), EU[Symbol.asyncIterator] = function() {
        return this
      }, EU;

      function dU(UU, pU) {
        cU[UU] && (EU[UU] = function(pU) {
          return new Promise((function(aU, EU) {
            XU.push([UU, pU, aU, EU]) > 1 || HU(UU, pU)
          }))
        }, pU && (EU[UU] = pU(EU[UU])))
      }

      function HU(UU, pU) {
        try {
          (aU = cU[UU](pU)).value instanceof qU ? Promise.resolve(aU.value.v).then(sU, hU) : DU(XU[0][2], aU)
        } catch (EU) {
          DU(XU[0][3], EU)
        }
        var aU
      }

      function sU(UU) {
        HU("next", UU)
      }

      function hU(UU) {
        HU("throw", UU)
      }

      function DU(UU, pU) {
        UU(pU), XU.shift(), XU.length && HU(XU[0][0], XU[0][1])
      }
    }

    function RU(UU) {
      var pU, aU;
      return pU = {}, EU("next"), EU("throw", (function(UU) {
        throw UU
      })), EU("return"), pU[Symbol.iterator] = function() {
        return this
      }, pU;

      function EU(EU, cU) {
        pU[EU] = UU[EU] ? function(pU) {
          return (aU = !aU) ? {
            value: qU(UU[EU](pU)),
            done: !1
          } : cU ? cU(pU) : pU
        } : cU
      }
    }

    function FU(UU) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var pU, aU = UU[Symbol.asyncIterator];
      return aU ? aU.call(UU) : (UU = CU(UU), pU = {}, EU("next"), EU("throw"), EU("return"), pU[Symbol.asyncIterator] = function() {
        return this
      }, pU);

      function EU(aU) {
        pU[aU] = UU[aU] && function(pU) {
          return new Promise((function(EU, XU) {
            cU(EU, XU, (pU = UU[aU](pU)).done, pU.value)
          }))
        }
      }

      function cU(UU, pU, aU, EU) {
        Promise.resolve(EU).then((function(pU) {
          UU({
            value: pU,
            done: aU
          })
        }), pU)
      }
    }

    function PU(UU, pU) {
      return Object.defineProperty ? Object.defineProperty(UU, "raw", {
        value: pU
      }) : UU.raw = pU, UU
    }
    var IU = Object.create ? function(UU, pU) {
        Object.defineProperty(UU, "default", {
          enumerable: !0,
          value: pU
        })
      } : function(UU, pU) {
        UU.default = pU
      },
      ZU = function(UU) {
        return ZU = Object.getOwnPropertyNames || function(UU) {
          var pU = [];
          for (var aU in UU) Object.prototype.hasOwnProperty.call(UU, aU) && (pU[pU.length] = aU);
          return pU
        }, ZU(UU)
      };

    function xU(UU) {
      if (UU && UU.__esModule) return UU;
      var pU = {};
      if (null != UU)
        for (var aU = ZU(UU), EU = 0; EU < aU.length; EU++) "default" !== aU[EU] && VU(pU, UU, aU[EU]);
      return IU(pU, UU), pU
    }

    function zU(UU) {
      return UU && UU.__esModule ? UU : {
        default: UU
      }
    }

    function BU(UU, pU, aU, EU) {
      if ("a" === aU && !EU) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof pU ? UU !== pU || !EU : !pU.has(UU)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === aU ? EU : "a" === aU ? EU.call(UU) : EU ? EU.value : pU.get(UU)
    }

    function uU(UU, pU, aU, EU, cU) {
      if ("m" === EU) throw new TypeError("Private method is not writable");
      if ("a" === EU && !cU) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof pU ? UU !== pU || !cU : !pU.has(UU)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === EU ? cU.call(UU, aU) : cU ? cU.value = aU : pU.set(UU, aU), aU
    }

    function YU(UU, pU) {
      if (null === pU || "object" !== typeof pU && "function" !== typeof pU) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof UU ? pU === UU : UU.has(pU)
    }

    function NU(UU, pU, aU) {
      if (null !== pU && void 0 !== pU) {
        if ("object" !== typeof pU && "function" !== typeof pU) throw new TypeError("Object expected.");
        var EU, cU;
        if (aU) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          EU = pU[Symbol.asyncDispose]
        }
        if (void 0 === EU) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          EU = pU[Symbol.dispose], aU && (cU = EU)
        }
        if ("function" !== typeof EU) throw new TypeError("Object not disposable.");
        cU && (EU = function() {
          try {
            cU.call(this)
          } catch (UU) {
            return Promise.reject(UU)
          }
        }), UU.stack.push({
          value: pU,
          dispose: EU,
          async: aU
        })
      } else aU && UU.stack.push({
        async: !0
      });
      return pU
    }
    var LU = "function" === typeof SuppressedError ? SuppressedError : function(UU, pU, aU) {
      var EU = new Error(aU);
      return EU.name = "SuppressedError", EU.error = UU, EU.suppressed = pU, EU
    };

    function GU(UU) {
      function pU(pU) {
        UU.error = UU.hasError ? new LU(pU, UU.error, "An error was suppressed during disposal.") : pU, UU.hasError = !0
      }
      var aU, EU = 0;
      return function cU() {
        for (; aU = UU.stack.pop();) try {
          if (!aU.async && 1 === EU) return EU = 0, UU.stack.push(aU), Promise.resolve().then(cU);
          if (aU.dispose) {
            var XU = aU.dispose.call(aU.value);
            if (aU.async) return EU |= 2, Promise.resolve(XU).then(cU, (function(UU) {
              return pU(UU), cU()
            }))
          } else EU |= 1
        } catch (dU) {
          pU(dU)
        }
        if (1 === EU) return UU.hasError ? Promise.reject(UU.error) : Promise.resolve();
        if (UU.hasError) throw UU.error
      }()
    }

    function SU(UU, pU) {
      return "string" === typeof UU && /^\.\.?\//.test(UU) ? UU.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(UU, aU, EU, cU, XU) {
        return aU ? pU ? ".jsx" : ".js" : !EU || cU && XU ? EU + cU + "." + XU.toLowerCase() + "js" : UU
      })) : UU
    }
    const iU = {
      __extends: cU,
      __assign: XU,
      __rest: dU,
      __decorate: HU,
      __param: sU,
      __esDecorate: hU,
      __runInitializers: DU,
      __propKey: vU,
      __setFunctionName: AU,
      __metadata: nU,
      __awaiter: MU,
      __generator: KU,
      __createBinding: VU,
      __exportStar: bU,
      __values: CU,
      __read: rU,
      __spread: TU,
      __spreadArrays: fU,
      __spreadArray: WU,
      __await: qU,
      __asyncGenerator: lU,
      __asyncDelegator: RU,
      __asyncValues: FU,
      __makeTemplateObject: PU,
      __importStar: xU,
      __importDefault: zU,
      __classPrivateFieldGet: BU,
      __classPrivateFieldSet: uU,
      __classPrivateFieldIn: YU,
      __addDisposableResource: NU,
      __disposeResources: GU,
      __rewriteRelativeImportExtension: SU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);