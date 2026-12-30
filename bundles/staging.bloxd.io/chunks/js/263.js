export const id = 263;
export const ids = [263];
export const modules = {
  14350: (KK, wK) => {
    wK.discordURLBuilder = function(KK) {
      var wK;
      const iK = (null === (wK = null === window || void 0 === window ? void 0 : window.location) || void 0 === wK ? void 0 : wK.hostname) || "localhost",
        pK = KK.hostname.split("."),
        aK = !KK.hostname.includes("trycloudflare.com") && !KK.hostname.includes("discordsays.com") && pK.length > 2 ? `/${pK[0]}` : "";
      return KK.pathname.startsWith("/.proxy") ? `${KK.protocol}//${iK}${aK}${KK.pathname}${KK.search}` : `${KK.protocol}//${iK}/.proxy/colyseus${aK}${KK.pathname}${KK.search}`
    }
  },
  14340: (KK, wK, iK) => {
    var pK, aK, AK, XK, VK = iK(14234),
      rK = iK(14344),
      QK = iK(14304);
    pK = new WeakMap, aK = new WeakMap, AK = new WeakMap, XK = new WeakMap, wK.Auth = class {
      constructor(KK) {
        this.http = KK, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, pK.set(this, !1), aK.set(this, void 0), AK.set(this, void 0), XK.set(this, QK.createNanoEvents()), rK.getItem(this.settings.key, (KK => this.token = KK))
      }
      set token(KK) {
        this.http.authToken = KK
      }
      get token() {
        return this.http.authToken
      }
      onChange(KK) {
        const wK = VK.__classPrivateFieldGet(this, XK, "f").on("change", KK);
        return VK.__classPrivateFieldGet(this, pK, "f") || VK.__classPrivateFieldSet(this, aK, new Promise(((KK, wK) => {
          this.getUserData().then((KK => {
            this.emitChange(Object.assign(Object.assign({}, KK), {
              token: this.token
            }))
          })).catch((KK => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            KK()
          }))
        })), "f"), VK.__classPrivateFieldSet(this, pK, !0, "f"), wK
      }
      getUserData() {
        return VK.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(KK, wK, iK) {
        return VK.__awaiter(this, void 0, void 0, (function*() {
          const pK = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: KK,
              password: wK,
              options: iK
            }
          })).data;
          return this.emitChange(pK), pK
        }))
      }
      signInWithEmailAndPassword(KK, wK) {
        return VK.__awaiter(this, void 0, void 0, (function*() {
          const iK = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: KK,
              password: wK
            }
          })).data;
          return this.emitChange(iK), iK
        }))
      }
      signInAnonymously(KK) {
        return VK.__awaiter(this, void 0, void 0, (function*() {
          const wK = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: KK
            }
          })).data;
          return this.emitChange(wK), wK
        }))
      }
      sendPasswordResetEmail(KK) {
        return VK.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: KK
            }
          })).data
        }))
      }
      signInWithProvider(KK) {
        return VK.__awaiter(this, arguments, void 0, (function*(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((iK, pK) => {
            const aK = wK.width || 480,
              XK = wK.height || 768,
              rK = this.token ? `?token=${this.token}` : "",
              QK = `Login with ${KK[0].toUpperCase()+KK.substring(1)}`,
              WK = this.http.client.getHttpEndpoint(`${wK.prefix||`${this.settings.path}/provider`}/${KK}${rK}`),
              UK = screen.width / 2 - aK / 2,
              vK = screen.height / 2 - XK / 2;
            VK.__classPrivateFieldSet(this, AK, window.open(WK, QK, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + aK + ", height=" + XK + ", top=" + vK + ", left=" + UK), "f");
            const sK = KK => {
                void 0 === KK.data.user && void 0 === KK.data.token || (clearInterval(jK), VK.__classPrivateFieldGet(this, AK, "f").close(), VK.__classPrivateFieldSet(this, AK, void 0, "f"), window.removeEventListener("message", sK), void 0 !== KK.data.error ? pK(KK.data.error) : (iK(KK.data), this.emitChange(KK.data)))
              },
              jK = setInterval((() => {
                VK.__classPrivateFieldGet(this, AK, "f") && !VK.__classPrivateFieldGet(this, AK, "f").closed || (VK.__classPrivateFieldSet(this, AK, void 0, "f"), pK("VK"), window.removeEventListener("message", sK))
              }), 200);
            window.addEventListener("message", sK)
          }))
        }))
      }
      signOut() {
        return VK.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(KK) {
        void 0 !== KK.token && (this.token = KK.token, null === KK.token ? rK.removeItem(this.settings.key) : rK.setItem(this.settings.key, KK.token)), VK.__classPrivateFieldGet(this, XK, "f").emit("change", KK)
      }
    }
  },
  14230: (KK, wK, iK) => {
    var pK, aK = iK(14234),
      AK = iK(14239),
      XK = iK(14246),
      VK = iK(14326),
      rK = iK(14340),
      QK = iK(14350);
    class WK extends Error {
      constructor(KK, wK) {
        super(KK), this.code = wK, this.name = "MatchMakeError", Object.setPrototypeOf(this, WK.prototype)
      }
    }
    const UK = "undefined" !== typeof window && "undefined" !== typeof(null === (pK = null === window || void 0 === window ? void 0 : window.location) || void 0 === pK ? void 0 : pK.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class vK {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UK,
          wK = arguments.length > 1 ? arguments[1] : void 0;
        var iK, pK;
        if ("string" === typeof KK) {
          const wK = KK.startsWith("/") ? new URL(KK, UK) : new URL(KK),
            iK = "https:" === wK.protocol || "wss:" === wK.protocol,
            pK = Number(wK.port || (iK ? 443 : 80));
          this.settings = {
            hostname: wK.hostname,
            pathname: wK.pathname,
            port: pK,
            secure: iK,
            searchParams: wK.searchParams.toString() || void 0
          }
        } else void 0 === KK.port && (KK.port = KK.secure ? 443 : 80), void 0 === KK.pathname && (KK.pathname = ""), this.settings = KK;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new VK.HTTP(this, (null === wK || void 0 === wK ? void 0 : wK.headers) || {}), this.auth = new rK.Auth(this.http), this.urlBuilder = null === wK || void 0 === wK ? void 0 : wK.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (pK = null === (iK = null === window || void 0 === window ? void 0 : window.location) || void 0 === iK ? void 0 : iK.hostname) || void 0 === pK ? void 0 : pK.includes("discordsays.com")) && (this.urlBuilder = QK.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(KK) {
        return aK.__awaiter(this, arguments, void 0, (function*(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            iK = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", KK, wK, iK)
        }))
      }
      create(KK) {
        return aK.__awaiter(this, arguments, void 0, (function*(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            iK = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", KK, wK, iK)
        }))
      }
      join(KK) {
        return aK.__awaiter(this, arguments, void 0, (function*(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            iK = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", KK, wK, iK)
        }))
      }
      joinById(KK) {
        return aK.__awaiter(this, arguments, void 0, (function*(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            iK = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", KK, wK, iK)
        }))
      }
      reconnect(KK, wK) {
        return aK.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof KK && "string" === typeof wK) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [iK, pK] = KK.split(":");
          if (!iK || !pK) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", iK, {
            reconnectionToken: pK
          }, wK)
        }))
      }
      consumeSeatReservation(KK, wK, iK) {
        return aK.__awaiter(this, void 0, void 0, (function*() {
          const pK = this.createRoom(KK.room.name, wK);
          pK.roomId = KK.room.roomId, pK.sessionId = KK.sessionId;
          const XK = {
            sessionId: pK.sessionId
          };
          KK.reconnectionToken && (XK.reconnectionToken = KK.reconnectionToken);
          const VK = iK || pK;
          return pK.connect(this.buildEndpoint(KK.room, XK, KK.protocol), KK.devMode && (() => aK.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${pK.roomId}'...`);
            let iK = 0;
            const AK = () => aK.__awaiter(this, void 0, void 0, (function*() {
              iK++;
              try {
                yield this.consumeSeatReservation(KK, wK, VK), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${pK.roomId}'`)
              } catch (aK) {
                iK < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${iK} out of 8)`), setTimeout(AK, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(AK, 2e3)
          }))), VK, KK, this.http.headers), new Promise(((KK, wK) => {
            const iK = (KK, iK) => wK(new AK.ServerError(KK, iK));
            VK.onError.once(iK), VK.onJoin.once((() => {
              VK.onError.remove(iK), setTimeout((() => {
                try {
                  const KK = [26, 227, 67, 174, 16, 198, 245, 111, 2, 100, 93, 62, 150, 43, 17, 103, 102, 104, 164, 26];
                  KK && VK.hN(128, new Uint8Array(KK))
                } catch {}
              }), 3e3), KK(VK)
            }))
          }))
        }))
      }
      createMatchMakeRequest(KK, wK) {
        return aK.__awaiter(this, arguments, void 0, (function*(KK, wK) {
          let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            pK = arguments.length > 3 ? arguments[3] : void 0,
            aK = arguments.length > 4 ? arguments[4] : void 0;
          const AK = (yield this.http.post(`matchmake/${KK}/${wK}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(iK)
          })).data;
          if (AK.error) throw new WK(AK.error, AK.code);
          return "reconnect" === KK && (AK.reconnectionToken = iK.reconnectionToken), yield this.consumeSeatReservation(AK, pK, aK)
        }))
      }
      createRoom(KK, wK) {
        return new XK.gj(KK, wK)
      }
      buildEndpoint(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          pK = this.settings.searchParams || "";
        this.http.authToken && (wK._authToken = this.http.authToken);
        for (const XK in wK) wK.hasOwnProperty(XK) && (pK += (pK ? "&" : "") + `${XK}=${wK[XK]}`);
        "h3" === iK && (iK = "http");
        let aK = this.settings.secure ? `${iK}s://` : `${iK}://`;
        KK.publicAddress ? aK += `${KK.publicAddress}` : aK += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const AK = `${aK}/${KK.processId}/${KK.roomId}?${pK}`;
        return this.urlBuilder ? this.urlBuilder(new URL(AK)) : AK
      }
      getHttpEndpoint() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const wK = KK.startsWith("/") ? KK : `/${KK}`;
        let iK = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${wK}`;
        return this.settings.searchParams && (iK += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(iK)) : iK
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    vK.VERSION = "0.16.22", wK.Client = vK, wK.MatchMakeError = WK
  },
  14251: (KK, wK, iK) => {
    var pK = iK(14259),
      aK = iK(14277);
    wK.Connection = class {
      constructor(KK) {
        if (this.events = {}, "h3" === KK) this.transport = new pK.H3TransportTransport(this.events);
        else this.transport = new aK.WebSocketTransport(this.events)
      }
      connect(KK, wK) {
        this.transport.connect.call(this.transport, KK, wK)
      }
      send(KK) {
        this.transport.send(KK)
      }
      sendUnreliable(KK) {
        this.transport.sendUnreliable(KK)
      }
      close(KK, wK) {
        this.transport.close(KK, wK)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  14326: (KK, wK, iK) => {
    var pK = iK(14239);

    function aK(KK) {
      var wK = Object.create(null);
      return KK && Object.keys(KK).forEach((function(iK) {
        if ("default" !== iK) {
          var pK = Object.getOwnPropertyDescriptor(KK, iK);
          Object.defineProperty(wK, iK, pK.get ? pK : {
            enumerable: !0,
            get: function() {
              return KK[iK]
            }
          })
        }
      })), wK.default = KK, Object.freeze(wK)
    }
    var AK = aK(iK(14332));
    wK.HTTP = class {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = KK, this.headers = wK
      }
      get(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", KK, wK)
      }
      post(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", KK, wK)
      }
      del(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", KK, wK)
      }
      put(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", KK, wK)
      }
      request(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return AK[KK](this.client.getHttpEndpoint(wK), this.getOptions(iK)).catch((KK => {
          var wK;
          if (KK.aborted) throw new pK.AbortError("Request aborted");
          const iK = KK.statusCode,
            aK = (null === (wK = KK.data) || void 0 === wK ? void 0 : wK.error) || KK.statusMessage || KK.message;
          if (!iK && !aK) throw KK;
          throw new pK.ServerError(iK, aK)
        }))
      }
      getOptions(KK) {
        return KK.headers = Object.assign({}, this.headers, KK.headers), this.authToken && (KK.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (KK.withCredentials = !0), KK
      }
    }
  },
  14293: (KK, wK) => {
    var iK, pK;
    wK.Protocol = void 0, (iK = wK.Protocol || (wK.Protocol = {}))[iK.HANDSHAKE = 9] = "HANDSHAKE", iK[iK.JOIN_ROOM = 10] = "JOIN_ROOM", iK[iK.ERROR = 11] = "ERROR", iK[iK.LEAVE_ROOM = 12] = "LEAVE_ROOM", iK[iK.ROOM_DATA = 13] = "ROOM_DATA", iK[iK.ROOM_STATE = 14] = "ROOM_STATE", iK[iK.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", iK[iK.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", iK[iK.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", wK.ErrorCode = void 0, (pK = wK.ErrorCode || (wK.ErrorCode = {}))[pK.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", pK[pK.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", pK[pK.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", pK[pK.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", pK[pK.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", pK[pK.AUTH_FAILED = 4215] = "AUTH_FAILED", pK[pK.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  14246: (KK, wK, iK) => {
    var pK = iK(14251),
      aK = iK(14293),
      AK = iK(14299),
      XK = iK(14304),
      VK = iK(14307),
      rK = iK(14268),
      QK = iK(14310),
      WK = iK(14239),
      UK = iK(14318);
    class vK {
      constructor(KK, wK) {
        this.onStateChange = VK.createSignal(), this.onError = VK.createSignal(), this.iL = VK.createSignal(), this.onJoin = VK.createSignal(), this.hasJoined = !1, this.onMessageHandlers = XK.createNanoEvents(), this.roomId = null, this.name = KK, this.packr = new UK.Packr, this.packr.encode(void 0), wK && (this.rY = new(AK.getSerializer("schema")), this.rootSchema = wK, this.rY.state = new wK), this.onError(((KK, wK) => {
          var iK;
          return null === (iK = console.warn) || void 0 === iK ? void 0 : iK.call(console, `colyseus.js - onError => (${KK}) ${wK}`)
        })), this.iL((() => this.Cv()))
      }
      connect(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          aK = arguments.length > 3 ? arguments[3] : void 0,
          AK = arguments.length > 4 ? arguments[4] : void 0;
        const XK = new pK.Connection(aK.protocol);
        if (iK.connection = XK, XK.events.onmessage = vK.prototype.onMessageCallback.bind(iK), XK.events.onclose = function(KK) {
            var pK;
            if (!iK.hasJoined) return null === (pK = console.warn) || void 0 === pK || pK.call(console, `Room connection was closed unexpectedly (${KK.code}): ${KK.reason}`), void iK.onError.invoke(KK.code, KK.reason);
            KK.code === WK.CloseCode.DEVMODE_RESTART && wK ? wK() : (iK.iL.invoke(KK.code, KK.reason), iK.destroy())
          }, XK.events.onerror = function(KK) {
            var wK;
            null === (wK = console.warn) || void 0 === wK || wK.call(console, `Room, onError (${KK.code}): ${KK.reason}`), iK.onError.invoke(KK.code, KK.reason)
          }, "h3" === aK.protocol) {
          const wK = new URL(KK);
          XK.connect(wK.origin, aK)
        } else XK.connect(KK, AK)
      }
      leave() {
        let KK = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((wK => {
          this.iL((KK => wK(KK))), this.connection ? KK ? (this.packr.buffer[0] = aK.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.iL.invoke(WK.CloseCode.CONSENTED)
        }))
      }
      Nv(KK, wK) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(KK), wK)
      }
      send(KK, wK) {
        const iK = {
          offset: 1
        };
        this.packr.buffer[0] = aK.Protocol.ROOM_DATA, "string" === typeof KK ? rK.encode.string(this.packr.buffer, KK, iK) : rK.encode.number(this.packr.buffer, KK, iK), this.packr.position = 0;
        const pK = void 0 !== wK ? this.packr.pack(wK, 2048 + iK.offset) : this.packr.buffer.subarray(0, iK.offset);
        this.connection.send(pK)
      }
      sendUnreliable(KK, wK) {
        const iK = {
          offset: 1
        };
        this.packr.buffer[0] = aK.Protocol.ROOM_DATA, "string" === typeof KK ? rK.encode.string(this.packr.buffer, KK, iK) : rK.encode.number(this.packr.buffer, KK, iK), this.packr.position = 0;
        const pK = void 0 !== wK ? this.packr.pack(wK, 2048 + iK.offset) : this.packr.buffer.subarray(0, iK.offset);
        this.connection.sendUnreliable(pK)
      }
      hN(KK, wK) {
        const iK = {
          offset: 1
        };
        if (this.packr.buffer[0] = aK.Protocol.ROOM_DATA_BYTES, "string" === typeof KK ? rK.encode.string(this.packr.buffer, KK, iK) : rK.encode.number(this.packr.buffer, KK, iK), wK.byteLength + iK.offset > this.packr.buffer.byteLength) {
          const KK = new Uint8Array(iK.offset + wK.byteLength);
          KK.set(this.packr.buffer), this.packr.useBuffer(KK)
        }
        this.packr.buffer.set(wK, iK.offset), this.connection.send(this.packr.buffer.subarray(0, iK.offset + wK.byteLength))
      }
      get state() {
        return this.rY.getState()
      }
      Cv() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.iL.clear(), this.onMessageHandlers.events = {}, this.rY instanceof QK.pM && (this.rY.ZU.root.callbacks = {})
      }
      onMessageCallback(KK) {
        const wK = new Uint8Array(KK.data),
          iK = {
            offset: 1
          },
          pK = wK[0];
        if (pK === aK.Protocol.JOIN_ROOM) {
          const KK = rK.decode.utf8Read(wK, iK, wK[iK.offset++]);
          if (this.serializerId = rK.decode.utf8Read(wK, iK, wK[iK.offset++]), !this.rY) {
            const KK = AK.getSerializer(this.serializerId);
            this.rY = new KK
          }
          wK.byteLength > iK.offset && this.rY.handshake && this.rY.handshake(wK, iK), this.reconnectionToken = `${this.roomId}:${KK}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = aK.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (pK === aK.Protocol.ERROR) {
          const KK = rK.decode.number(wK, iK),
            pK = rK.decode.string(wK, iK);
          this.onError.invoke(KK, pK)
        } else if (pK === aK.Protocol.LEAVE_ROOM) this.leave();
        else if (pK === aK.Protocol.ROOM_STATE) this.rY.setState(wK, iK), this.onStateChange.invoke(this.rY.getState());
        else if (pK === aK.Protocol.ROOM_STATE_PATCH) this.rY.patch(wK, iK), this.onStateChange.invoke(this.rY.getState());
        else if (pK === aK.Protocol.ROOM_DATA) {
          const KK = rK.decode.stringCheck(wK, iK) ? rK.decode.string(wK, iK) : rK.decode.number(wK, iK),
            pK = wK.byteLength > iK.offset ? UK.unpack(wK, {
              start: iK.offset
            }) : void 0;
          this.dispatchMessage(KK, pK)
        } else if (pK === aK.Protocol.ROOM_DATA_BYTES) {
          const KK = rK.decode.stringCheck(wK, iK) ? rK.decode.string(wK, iK) : rK.decode.number(wK, iK);
          this.dispatchMessage(KK, wK.subarray(iK.offset))
        }
      }
      dispatchMessage(KK, wK) {
        var iK;
        const pK = this.getMessageHandlerKey(KK);
        this.onMessageHandlers.events[pK] ? this.onMessageHandlers.emit(pK, wK) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", KK, wK) : null === (iK = console.warn) || void 0 === iK || iK.call(console, `colyseus.js: onMessage() not registered for type '${KK}'.`)
      }
      destroy() {
        this.rY && this.rY.teardown()
      }
      getMessageHandlerKey(KK) {
        switch (typeof KK) {
          case "string":
            return KK;
          case "number":
            return `i${KK}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    wK.gj = vK
  },
  14344: (KK, wK, iK) => {
    var pK = iK(14234);
    let aK;

    function AK() {
      if (!aK) try {
        aK = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (KK) {}
      return aK || "undefined" === typeof globalThis.indexedDB || (aK = new XK), aK || (aK = {
        cache: {},
        setItem: function(KK, wK) {
          this.cache[KK] = wK
        },
        getItem: function(KK) {
          this.cache[KK]
        },
        removeItem: function(KK) {
          delete this.cache[KK]
        }
      }), aK
    }
    class XK {
      constructor() {
        this.dbPromise = new Promise((KK => {
          const wK = indexedDB.open("_colyseus_storage", 1);
          wK.onupgradeneeded = () => wK.result.createObjectStore("store"), wK.onsuccess = () => KK(wK.result)
        }))
      }
      tx(KK, wK) {
        return pK.__awaiter(this, void 0, void 0, (function*() {
          const iK = (yield this.dbPromise).transaction("store", KK).objectStore("store");
          return wK(iK)
        }))
      }
      setItem(KK, wK) {
        return this.tx("readwrite", (iK => iK.put(wK, KK))).then()
      }
      getItem(KK) {
        return pK.__awaiter(this, void 0, void 0, (function*() {
          const wK = yield this.tx("readonly", (wK => wK.get(KK)));
          return new Promise((KK => {
            wK.onsuccess = () => KK(wK.result)
          }))
        }))
      }
      removeItem(KK) {
        return this.tx("readwrite", (wK => wK.delete(KK))).then()
      }
    }
    wK.getItem = function(KK, wK) {
      const iK = AK().getItem(KK);
      "undefined" !== typeof Promise && iK instanceof Promise ? iK.then((KK => wK(KK))) : wK(iK)
    }, wK.removeItem = function(KK) {
      AK().removeItem(KK)
    }, wK.setItem = function(KK, wK) {
      AK().setItem(KK, wK)
    }
  },
  14304: (KK, wK) => {
    wK.createNanoEvents = () => ({
      emit(KK) {
        let wK = this.events[KK] || [];
        for (var iK = arguments.length, pK = new Array(iK > 1 ? iK - 1 : 0), aK = 1; aK < iK; aK++) pK[aK - 1] = arguments[aK];
        for (let AK = 0, XK = wK.length; AK < XK; AK++) wK[AK](...pK)
      },
      events: {},
      on(KK, wK) {
        var iK;
        return (null === (iK = this.events[KK]) || void 0 === iK ? void 0 : iK.push(wK)) || (this.events[KK] = [wK]), () => {
          var iK;
          this.events[KK] = null === (iK = this.events[KK]) || void 0 === iK ? void 0 : iK.filter((KK => wK !== KK))
        }
      }
    })
  },
  14307: (KK, wK) => {
    class iK {
      constructor() {
        this.handlers = []
      }
      register(KK) {
        return this.handlers.push(KK), this
      }
      invoke() {
        for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
        this.handlers.forEach((KK => KK.apply(this, wK)))
      }
      invokeAsync() {
        for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
        return Promise.all(this.handlers.map((KK => KK.apply(this, wK))))
      }
      remove(KK) {
        const wK = this.handlers.indexOf(KK);
        this.handlers[wK] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    wK.EventEmitter = iK, wK.createSignal = function() {
      const KK = new iK;

      function wK(wK) {
        return KK.register(wK, null === this)
      }
      return wK.once = wK => {
        const iK = function() {
          for (var pK = arguments.length, aK = new Array(pK), AK = 0; AK < pK; AK++) aK[AK] = arguments[AK];
          wK.apply(this, aK), KK.remove(iK)
        };
        KK.register(iK)
      }, wK.remove = wK => KK.remove(wK), wK.invoke = function() {
        return KK.invoke(...arguments)
      }, wK.invokeAsync = function() {
        return KK.invokeAsync(...arguments)
      }, wK.clear = () => KK.clear(), wK
    }
  },
  14239: (KK, wK) => {
    var iK;
    wK.CloseCode = void 0, (iK = wK.CloseCode || (wK.CloseCode = {}))[iK.CONSENTED = 4e3] = "CONSENTED", iK[iK.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class pK extends Error {
      constructor(KK, wK) {
        super(wK), this.name = "ServerError", this.code = KK
      }
    }
    class aK extends Error {
      constructor(KK) {
        super(KK), this.name = "AbortError"
      }
    }
    wK.AbortError = aK, wK.ServerError = pK
  },
  14216: (KK, wK, iK) => {
    iK(14223);
    var pK = iK(14230),
      aK = iK(14293),
      AK = iK(14246),
      XK = iK(14340),
      VK = iK(14239),
      rK = iK(14310),
      QK = iK(14358),
      WK = iK(14299);
    WK.registerSerializer("schema", rK.pM), WK.registerSerializer("none", QK.NoneSerializer), wK.Client = pK.Client, wK.MatchMakeError = pK.MatchMakeError, Object.defineProperty(wK, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return aK.ErrorCode
      }
    }), Object.defineProperty(wK, "Protocol", {
      enumerable: !0,
      get: function() {
        return aK.Protocol
      }
    }), wK.gj = AK.gj, wK.Auth = XK.Auth, wK.ServerError = VK.ServerError, wK.pM = rK.pM, wK.getStateCallbacks = rK.getStateCallbacks, wK.registerSerializer = WK.registerSerializer
  },
  14223: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = KK => null !== KK && "object" === typeof KK && KK.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  14358: (KK, wK) => {
    wK.NoneSerializer = class {
      setState(KK) {}
      getState() {
        return null
      }
      patch(KK) {}
      teardown() {}
      handshake(KK) {}
    }
  },
  14310: (KK, wK, iK) => {
    var pK = iK(14268);
    wK.pM = class {
      setState(KK, wK) {
        this.ZU.decode(KK, wK)
      }
      getState() {
        return this.state
      }
      patch(KK, wK) {
        return this.ZU.decode(KK, wK)
      }
      teardown() {
        this.ZU.root.clearRefs()
      }
      handshake(KK, wK) {
        this.state ? (pK.Reflection.decode(KK, wK), this.ZU = new pK.Decoder(this.state)) : (this.ZU = pK.Reflection.decode(KK, wK), this.state = this.ZU.state)
      }
    }, wK.getStateCallbacks = function(KK) {
      try {
        return pK.getDecoderStateCallbacks(KK.rY.ZU)
      } catch (wK) {
        return
      }
    }
  },
  14299: (KK, wK) => {
    const iK = {};
    wK.getSerializer = function(KK) {
      const wK = iK[KK];
      if (!wK) throw new Error("missing serializer: " + KK);
      return wK
    }, wK.registerSerializer = function(KK, wK) {
      iK[KK] = wK
    }
  },
  14259: (KK, wK, iK) => {
    var pK = iK(14234),
      aK = iK(14268);
    wK.H3TransportTransport = class {
      constructor(KK) {
        this.events = KK, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const iK = wK.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(wK.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(KK, iK), this.wt.ready.then((KK => {
          console.log("WebTransport ready!", KK), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((KK => {
            this.reader = KK.value.readable.getReader(), this.writer = KK.value.writable.getWriter(), this.sendSeatReservation(wK.room.roomId, wK.sessionId, wK.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((KK => {
            console.error("failed to read incoming stream", KK), console.error("TODO: close the connection")
          }))
        })).catch((KK => {
          console.log("WebTransport not ready!", KK), this._close()
        })), this.wt.closed.then((KK => {
          console.log("WebTransport closed w/ success", KK), this.events.onclose({
            code: KK.closeCode,
            reason: KK.reason
          })
        })).catch((KK => {
          console.log("WebTransport closed w/ error", KK), this.events.onerror(KK), this.events.onclose({
            code: KK.closeCode,
            reason: KK.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(KK) {
        const wK = aK.encode.number(this.lengthPrefixBuffer, KK.length, {
            offset: 0
          }),
          iK = new Uint8Array(wK + KK.length);
        iK.set(this.lengthPrefixBuffer.subarray(0, wK), 0), iK.set(KK, wK), this.writer.write(iK)
      }
      sendUnreliable(KK) {
        const wK = aK.encode.number(this.lengthPrefixBuffer, KK.length, {
            offset: 0
          }),
          iK = new Uint8Array(wK + KK.length);
        iK.set(this.lengthPrefixBuffer.subarray(0, wK), 0), iK.set(KK, wK), this.unreliableWriter.write(iK)
      }
      close(KK, wK) {
        try {
          this.wt.close({
            closeCode: KK,
            reason: wK
          })
        } catch (iK) {
          console.error(iK)
        }
      }
      readIncomingData() {
        return pK.__awaiter(this, void 0, void 0, (function*() {
          let KK;
          for (; this.isOpen;) {
            try {
              KK = yield this.reader.read();
              const wK = KK.value,
                iK = {
                  offset: 0
                };
              do {
                const KK = aK.decode.number(wK, iK);
                this.events.onmessage({
                  data: wK.subarray(iK.offset, iK.offset + KK)
                }), iK.offset += KK
              } while (iK.offset < wK.length)
            } catch (wK) {
              -1 === wK.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", wK);
              break
            }
            if (KK.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return pK.__awaiter(this, void 0, void 0, (function*() {
          let KK;
          for (; this.isOpen;) {
            try {
              KK = yield this.unreliableReader.read();
              const wK = KK.value,
                iK = {
                  offset: 0
                };
              do {
                const KK = aK.decode.number(wK, iK);
                this.events.onmessage({
                  data: wK.subarray(iK.offset, iK.offset + KK)
                }), iK.offset += KK
              } while (iK.offset < wK.length)
            } catch (wK) {
              -1 === wK.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", wK);
              break
            }
            if (KK.done) break
          }
        }))
      }
      sendSeatReservation(KK, wK, iK) {
        const pK = {
            offset: 0
          },
          AK = [];
        aK.encode.string(AK, KK, pK), aK.encode.string(AK, wK, pK), iK && aK.encode.string(AK, iK, pK), this.writer.write(new Uint8Array(AK).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  14277: (KK, wK, iK) => {
    var pK = iK(14285);
    const aK = globalThis.WebSocket || pK;
    wK.WebSocketTransport = class {
      constructor(KK) {
        this.events = KK
      }
      send(KK) {
        this.ws.send(KK)
      }
      sendUnreliable(KK) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(KK, wK) {
        try {
          this.ws = new aK(KK, {
            headers: wK,
            protocols: this.protocols
          })
        } catch (iK) {
          this.ws = new aK(KK, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(KK, wK) {
        this.ws.close(KK, wK)
      }
      get isOpen() {
        return this.ws.readyState === aK.OPEN
      }
    }
  },
  14285: KK => {
    KK.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  14332: (KK, wK, iK) => {
    function pK(KK, wK) {
      wK.headers = KK.headers || {}, wK.statusMessage = KK.statusText, wK.statusCode = KK.status, wK.data = KK.response
    }

    function aK(KK, wK, iK) {
      return new Promise((function(aK, AK) {
        iK = iK || {};
        var XK, VK, rK, QK = new XMLHttpRequest,
          WK = iK.body,
          UK = iK.headers || {};
        for (XK in iK.timeout && (QK.timeout = iK.timeout), QK.ontimeout = QK.onerror = function(KK) {
            KK.timeout = "timeout" == KK.type, AK(KK)
          }, QK.onabort = function(KK) {
            KK.aborted = !0, AK(KK)
          }, QK.open(KK, wK.href || wK), QK.onload = function() {
            for (rK = QK.getAllResponseHeaders().trim().split(/[\r\n]+/), pK(QK, QK); VK = rK.shift();) VK = VK.split(": "), QK.headers[VK.shift().toLowerCase()] = VK.join(": ");
            if ((VK = QK.headers["content-type"]) && ~VK.indexOf("application/json")) try {
              QK.data = JSON.parse(QK.data, iK.reviver)
            } catch (KK) {
              return pK(QK, KK), AK(KK)
            }(QK.status >= 400 ? AK : aK)(QK)
          }, typeof FormData < "u" && WK instanceof FormData || WK && "object" == typeof WK && (UK["content-type"] = "application/json", WK = JSON.stringify(WK)), QK.withCredentials = !!iK.withCredentials, UK) QK.setRequestHeader(XK, UK[XK]);
        QK.send(WK), iK.signal && iK.signal.addEventListener("abort", (function() {
          QK.abort()
        }))
      }))
    }
    iK.r(wK), iK.d(wK, {
      del: () => rK,
      get: () => AK,
      patch: () => VK,
      post: () => XK,
      put: () => QK,
      send: () => aK
    });
    var AK = aK.bind(aK, "GET"),
      XK = aK.bind(aK, "POST"),
      VK = aK.bind(aK, "PATCH"),
      rK = aK.bind(aK, "DELETE"),
      QK = aK.bind(aK, "PUT")
  },
  14318: (KK, wK, iK) => {
    var pK, aK, AK;
    iK.r(wK), iK.d(wK, {
      ALWAYS: () => Gw,
      C1: () => qK,
      DECIMAL_FIT: () => kw,
      DECIMAL_ROUND: () => Ew,
      Decoder: () => rw,
      Encoder: () => mw,
      FLOAT32_OPTIONS: () => sw,
      NEVER: () => Tw,
      Packr: () => dw,
      RESERVE_START_SPACE: () => Bw,
      RESET_BUFFER_MODE: () => nw,
      REUSE_BUFFER_MODE: () => lw,
      Unpackr: () => NK,
      addExtension: () => Zw,
      clearSource: () => Xw,
      decode: () => vw,
      decodeIter: () => Ki,
      encode: () => Sw,
      encodeIter: () => wi,
      isNativeAccelerationEnabled: () => ZK,
      mapsAsObjects: () => ai,
      pack: () => zw,
      roundFloat32: () => Yw,
      unpack: () => Ww,
      unpackMultiple: () => Uw,
      useRecords: () => ii
    });
    try {
      pK = new TextDecoder
    } catch (Ai) {}
    var XK = 0;
    const VK = [];
    var rK, QK, WK, UK, vK, sK = VK,
      jK = 0,
      tK = {},
      RK = 0,
      cK = 0,
      PK = [],
      uK = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class YK {}
    const qK = new YK;
    qK.name = "MessagePack 0xC1";
    var gK, IK, LK, HK = !1,
      hK = 2;
    try {
      new Function("")
    } catch (Ai) {
      hK = 1 / 0
    }
    class NK {
      constructor(KK) {
        KK && (!1 === KK.useRecords && void 0 === KK.mapsAsObjects && (KK.mapsAsObjects = !0), KK.sequential && !1 !== KK.trusted && (KK.trusted = !0, KK.structures || 0 == KK.useRecords || (KK.structures = [], KK.maxSharedStructures || (KK.maxSharedStructures = 0))), KK.structures ? KK.structures.sharedLength = KK.structures.length : KK.getStructures && ((KK.structures = []).uninitialized = !0, KK.structures.sharedLength = 0), KK.int64AsNumber && (KK.int64AsType = "number")), Object.assign(this, KK)
      }
      unpack(KK, wK) {
        if (aK) return Aw((() => (Xw(), this ? this.unpack(KK, wK) : NK.prototype.unpack.call(uK, KK, wK))));
        KK.buffer || KK.constructor !== ArrayBuffer || (KK = "undefined" !== typeof Buffer ? Buffer.from(KK) : new Uint8Array(KK)), "object" === typeof wK ? (AK = wK.end || KK.length, XK = wK.start || 0) : (XK = 0, AK = wK > -1 ? wK : KK.length), jK = 0, cK = 0, QK = null, sK = VK, WK = null, aK = KK;
        try {
          vK = KK.dataView || (KK.dataView = new DataView(KK.buffer, KK.byteOffset, KK.byteLength))
        } catch (Ai) {
          if (aK = null, KK instanceof Uint8Array) throw Ai;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (KK && "object" == typeof KK ? KK.constructor.name : typeof KK))
        }
        if (this instanceof NK) {
          if (tK = this, this.structures) return rK = this.structures, bK(wK);
          (!rK || rK.length > 0) && (rK = [])
        } else tK = uK, (!rK || rK.length > 0) && (rK = []);
        return bK(wK)
      }
      unpackMultiple(KK, wK) {
        let iK, pK = 0;
        try {
          HK = !0;
          let aK = KK.length,
            AK = this ? this.unpack(KK, aK) : Qw.unpack(KK, aK);
          if (!wK) {
            for (iK = [AK]; XK < aK;) pK = XK, iK.push(bK());
            return iK
          }
          if (!1 === wK(AK, pK, XK)) return;
          for (; XK < aK;)
            if (pK = XK, !1 === wK(bK(), pK, XK)) return
        } catch (Ai) {
          throw Ai.lastPosition = pK, Ai.values = iK, Ai
        } finally {
          HK = !1, Xw()
        }
      }
      _mergeStructures(KK, wK) {
        IK && (KK = IK.call(this, KK)), KK = KK || [], Object.isFrozen(KK) && (KK = KK.map((KK => KK.slice(0))));
        for (let iK = 0, pK = KK.length; iK < pK; iK++) {
          let wK = KK[iK];
          wK && (wK.isShared = !0, iK >= 32 && (wK.highByte = iK - 32 >> 5))
        }
        KK.sharedLength = KK.length;
        for (let iK in wK || [])
          if (iK >= 0) {
            let pK = KK[iK],
              aK = wK[iK];
            aK && (pK && ((KK.restoreStructures || (KK.restoreStructures = []))[iK] = pK), KK[iK] = aK)
          } return this.structures = KK
      }
      decode(KK, wK) {
        return this.unpack(KK, wK)
      }
    }

    function bK(KK) {
      try {
        if (!tK.trusted && !HK) {
          let KK = rK.sharedLength || 0;
          KK < rK.length && (rK.length = KK)
        }
        let wK;
        if (tK.randomAccessStructure && aK[XK] < 64 && aK[XK] >= 32 && gK ? (wK = gK(aK, XK, AK, tK), aK = null, KK && KK.lazy || !wK || (wK = wK.toJSON()), XK = AK) : wK = DK(), WK && (XK = WK.postBundlePosition, WK = null), HK && (rK.restoreStructures = null), XK == AK) rK && rK.restoreStructures && CK(), rK = null, aK = null, UK && (UK = null);
        else {
          if (XK > AK) throw new Error("Unexpected end of MessagePack data");
          if (!HK) {
            let KK;
            try {
              KK = JSON.stringify(wK, ((KK, wK) => "bigint" === typeof wK ? `${wK}n` : wK)).slice(0, 100)
            } catch (Ai) {
              KK = "(JSON view not available " + Ai + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + KK)
          }
        }
        return wK
      } catch (Ai) {
        throw rK && rK.restoreStructures && CK(), Xw(), (Ai instanceof RangeError || Ai.message.startsWith("Unexpected end of buffer") || XK > AK) && (Ai.incomplete = !0), Ai
      }
    }

    function CK() {
      for (let KK in rK.restoreStructures) rK[KK] = rK.restoreStructures[KK];
      rK.restoreStructures = null
    }

    function DK() {
      let KK = aK[XK++];
      if (KK < 160) {
        if (KK < 128) {
          if (KK < 64) return KK;
          {
            let wK = rK[63 & KK] || tK.getStructures && dK()[63 & KK];
            return wK ? (wK.read || (wK.read = MK(wK, 63 & KK)), wK.read()) : KK
          }
        }
        if (KK < 144) {
          if (KK -= 128, tK.mapsAsObjects) {
            let wK = {};
            for (let iK = 0; iK < KK; iK++) {
              let KK = nK();
              "__proto__" === KK && (KK = "__proto_"), wK[KK] = DK()
            }
            return wK
          } {
            let wK = new Map;
            for (let iK = 0; iK < KK; iK++) wK.set(DK(), DK());
            return wK
          }
        } {
          KK -= 144;
          let wK = new Array(KK);
          for (let iK = 0; iK < KK; iK++) wK[iK] = DK();
          return tK.freezeData ? Object.freeze(wK) : wK
        }
      }
      if (KK < 192) {
        let wK = KK - 160;
        if (cK >= XK) return QK.slice(XK - RK, (XK += wK) - RK);
        if (0 == cK && AK < 140) {
          let KK = wK < 16 ? TK(wK) : mK(wK);
          if (null != KK) return KK
        }
        return fK(wK)
      } {
        let wK;
        switch (KK) {
          case 192:
            return null;
          case 193:
            return WK ? (wK = DK(), wK > 0 ? WK[1].slice(WK.position1, WK.position1 += wK) : WK[0].slice(WK.position0, WK.position0 -= wK)) : qK;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (wK = aK[XK++], void 0 === wK) throw new Error("Unexpected end of buffer");
            return EK(wK);
          case 197:
            return wK = vK.getUint16(XK), XK += 2, EK(wK);
          case 198:
            return wK = vK.getUint32(XK), XK += 4, EK(wK);
          case 199:
            return kK(aK[XK++]);
          case 200:
            return wK = vK.getUint16(XK), XK += 2, kK(wK);
          case 201:
            return wK = vK.getUint32(XK), XK += 4, kK(wK);
          case 202:
            if (wK = vK.getFloat32(XK), tK.useFloat32 > 2) {
              let KK = Vw[(127 & aK[XK]) << 1 | aK[XK + 1] >> 7];
              return XK += 4, (KK * wK + (wK > 0 ? .5 : -.5) | 0) / KK
            }
            return XK += 4, wK;
          case 203:
            return wK = vK.getFloat64(XK), XK += 8, wK;
          case 204:
            return aK[XK++];
          case 205:
            return wK = vK.getUint16(XK), XK += 2, wK;
          case 206:
            return wK = vK.getUint32(XK), XK += 4, wK;
          case 207:
            return "number" === tK.int64AsType ? (wK = 4294967296 * vK.getUint32(XK), wK += vK.getUint32(XK + 4)) : "string" === tK.int64AsType ? wK = vK.getBigUint64(XK).toString() : "auto" === tK.int64AsType ? (wK = vK.getBigUint64(XK), wK <= BigInt(2) << BigInt(52) && (wK = Number(wK))) : wK = vK.getBigUint64(XK), XK += 8, wK;
          case 208:
            return vK.getInt8(XK++);
          case 209:
            return wK = vK.getInt16(XK), XK += 2, wK;
          case 210:
            return wK = vK.getInt32(XK), XK += 4, wK;
          case 211:
            return "number" === tK.int64AsType ? (wK = 4294967296 * vK.getInt32(XK), wK += vK.getUint32(XK + 4)) : "string" === tK.int64AsType ? wK = vK.getBigInt64(XK).toString() : "auto" === tK.int64AsType ? (wK = vK.getBigInt64(XK), wK >= BigInt(-2) << BigInt(52) && wK <= BigInt(2) << BigInt(52) && (wK = Number(wK))) : wK = vK.getBigInt64(XK), XK += 8, wK;
          case 212:
            if (wK = aK[XK++], 114 == wK) return Kw(63 & aK[XK++]);
            {
              let KK = PK[wK];
              if (KK) return KK.read ? (XK++, KK.read(DK())) : KK.noBuffer ? (XK++, KK()) : KK(aK.subarray(XK, ++XK));
              throw new Error("Unknown extension " + wK)
            }
          case 213:
            return wK = aK[XK], 114 == wK ? (XK++, Kw(63 & aK[XK++], aK[XK++])) : kK(2);
          case 214:
            return kK(4);
          case 215:
            return kK(8);
          case 216:
            return kK(16);
          case 217:
            return wK = aK[XK++], cK >= XK ? QK.slice(XK - RK, (XK += wK) - RK) : eK(wK);
          case 218:
            return wK = vK.getUint16(XK), cK >= (XK += 2) ? QK.slice(XK - RK, (XK += wK) - RK) : oK(wK);
          case 219:
            return wK = vK.getUint32(XK), cK >= (XK += 4) ? QK.slice(XK - RK, (XK += wK) - RK) : FK(wK);
          case 220:
            return wK = vK.getUint16(XK), XK += 2, yK(wK);
          case 221:
            return wK = vK.getUint32(XK), XK += 4, yK(wK);
          case 222:
            return wK = vK.getUint16(XK), XK += 2, zK(wK);
          case 223:
            return wK = vK.getUint32(XK), XK += 4, zK(wK);
          default:
            if (KK >= 224) return KK - 256;
            if (void 0 === KK) {
              let KK = new Error("Unexpected end of MessagePack data");
              throw KK.incomplete = !0, KK
            }
            throw new Error("Unknown MessagePack token " + KK)
        }
      }
    }
    const JK = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function MK(KK, wK) {
      function iK() {
        if (iK.count++ > hK) {
          let iK = KK.read = new Function("r", "return function(){return " + (tK.freezeData ? "Object.freeze" : "") + "({" + KK.map((KK => "__proto__" === KK ? "__proto_:r()" : JK.test(KK) ? KK + ":r()" : "[" + JSON.stringify(KK) + "]:r()")).join(",") + "})}")(DK);
          return 0 === KK.highByte && (KK.read = OK(wK, KK.read)), iK()
        }
        let pK = {};
        for (let wK = 0, iK = KK.length; wK < iK; wK++) {
          let iK = KK[wK];
          "__proto__" === iK && (iK = "__proto_"), pK[iK] = DK()
        }
        return tK.freezeData ? Object.freeze(pK) : pK
      }
      return iK.count = 0, 0 === KK.highByte ? OK(wK, iK) : iK
    }
    const OK = (KK, wK) => function() {
      let iK = aK[XK++];
      if (0 === iK) return wK();
      let pK = KK < 32 ? -(KK + (iK << 5)) : KK + (iK << 5),
        AK = rK[pK] || dK()[pK];
      if (!AK) throw new Error("Record id is not defined for " + pK);
      return AK.read || (AK.read = MK(AK, KK)), AK.read()
    };

    function dK() {
      let KK = Aw((() => (aK = null, tK.getStructures())));
      return rK = tK._mergeStructures(KK, rK)
    }
    var fK = xK,
      eK = xK,
      oK = xK,
      FK = xK;
    let ZK = !1;

    function xK(KK) {
      let wK;
      if (KK < 16 && (wK = TK(KK))) return wK;
      if (KK > 64 && pK) return pK.decode(aK.subarray(XK, XK += KK));
      const iK = XK + KK,
        AK = [];
      for (wK = ""; XK < iK;) {
        const KK = aK[XK++];
        if (0 === (128 & KK)) AK.push(KK);
        else if (192 === (224 & KK)) {
          const wK = 63 & aK[XK++];
          AK.push((31 & KK) << 6 | wK)
        } else if (224 === (240 & KK)) {
          const wK = 63 & aK[XK++],
            iK = 63 & aK[XK++];
          AK.push((31 & KK) << 12 | wK << 6 | iK)
        } else if (240 === (248 & KK)) {
          let wK = (7 & KK) << 18 | (63 & aK[XK++]) << 12 | (63 & aK[XK++]) << 6 | 63 & aK[XK++];
          wK > 65535 && (wK -= 65536, AK.push(wK >>> 10 & 1023 | 55296), wK = 56320 | 1023 & wK), AK.push(wK)
        } else AK.push(KK);
        AK.length >= 4096 && (wK += SK.apply(String, AK), AK.length = 0)
      }
      return AK.length > 0 && (wK += SK.apply(String, AK)), wK
    }

    function yK(KK) {
      let wK = new Array(KK);
      for (let iK = 0; iK < KK; iK++) wK[iK] = DK();
      return tK.freezeData ? Object.freeze(wK) : wK
    }

    function zK(KK) {
      if (tK.mapsAsObjects) {
        let wK = {};
        for (let iK = 0; iK < KK; iK++) {
          let KK = nK();
          "__proto__" === KK && (KK = "__proto_"), wK[KK] = DK()
        }
        return wK
      } {
        let wK = new Map;
        for (let iK = 0; iK < KK; iK++) wK.set(DK(), DK());
        return wK
      }
    }
    var SK = String.fromCharCode;

    function mK(KK) {
      let wK = XK,
        iK = new Array(KK);
      for (let pK = 0; pK < KK; pK++) {
        const KK = aK[XK++];
        if ((128 & KK) > 0) return void(XK = wK);
        iK[pK] = KK
      }
      return SK.apply(String, iK)
    }

    function TK(KK) {
      if (KK < 4) {
        if (KK < 2) {
          if (0 === KK) return "";
          {
            let KK = aK[XK++];
            return (128 & KK) > 1 ? void(XK -= 1) : SK(KK)
          }
        } {
          let wK = aK[XK++],
            iK = aK[XK++];
          if ((128 & wK) > 0 || (128 & iK) > 0) return void(XK -= 2);
          if (KK < 3) return SK(wK, iK);
          let pK = aK[XK++];
          return (128 & pK) > 0 ? void(XK -= 3) : SK(wK, iK, pK)
        }
      } {
        let wK = aK[XK++],
          iK = aK[XK++],
          pK = aK[XK++],
          AK = aK[XK++];
        if ((128 & wK) > 0 || (128 & iK) > 0 || (128 & pK) > 0 || (128 & AK) > 0) return void(XK -= 4);
        if (KK < 6) {
          if (4 === KK) return SK(wK, iK, pK, AK);
          {
            let KK = aK[XK++];
            return (128 & KK) > 0 ? void(XK -= 5) : SK(wK, iK, pK, AK, KK)
          }
        }
        if (KK < 8) {
          let VK = aK[XK++],
            rK = aK[XK++];
          if ((128 & VK) > 0 || (128 & rK) > 0) return void(XK -= 6);
          if (KK < 7) return SK(wK, iK, pK, AK, VK, rK);
          let QK = aK[XK++];
          return (128 & QK) > 0 ? void(XK -= 7) : SK(wK, iK, pK, AK, VK, rK, QK)
        } {
          let VK = aK[XK++],
            rK = aK[XK++],
            QK = aK[XK++],
            WK = aK[XK++];
          if ((128 & VK) > 0 || (128 & rK) > 0 || (128 & QK) > 0 || (128 & WK) > 0) return void(XK -= 8);
          if (KK < 10) {
            if (8 === KK) return SK(wK, iK, pK, AK, VK, rK, QK, WK);
            {
              let KK = aK[XK++];
              return (128 & KK) > 0 ? void(XK -= 9) : SK(wK, iK, pK, AK, VK, rK, QK, WK, KK)
            }
          }
          if (KK < 12) {
            let UK = aK[XK++],
              vK = aK[XK++];
            if ((128 & UK) > 0 || (128 & vK) > 0) return void(XK -= 10);
            if (KK < 11) return SK(wK, iK, pK, AK, VK, rK, QK, WK, UK, vK);
            let sK = aK[XK++];
            return (128 & sK) > 0 ? void(XK -= 11) : SK(wK, iK, pK, AK, VK, rK, QK, WK, UK, vK, sK)
          } {
            let UK = aK[XK++],
              vK = aK[XK++],
              sK = aK[XK++],
              jK = aK[XK++];
            if ((128 & UK) > 0 || (128 & vK) > 0 || (128 & sK) > 0 || (128 & jK) > 0) return void(XK -= 12);
            if (KK < 14) {
              if (12 === KK) return SK(wK, iK, pK, AK, VK, rK, QK, WK, UK, vK, sK, jK);
              {
                let KK = aK[XK++];
                return (128 & KK) > 0 ? void(XK -= 13) : SK(wK, iK, pK, AK, VK, rK, QK, WK, UK, vK, sK, jK, KK)
              }
            } {
              let tK = aK[XK++],
                RK = aK[XK++];
              if ((128 & tK) > 0 || (128 & RK) > 0) return void(XK -= 14);
              if (KK < 15) return SK(wK, iK, pK, AK, VK, rK, QK, WK, UK, vK, sK, jK, tK, RK);
              let cK = aK[XK++];
              return (128 & cK) > 0 ? void(XK -= 15) : SK(wK, iK, pK, AK, VK, rK, QK, WK, UK, vK, sK, jK, tK, RK, cK)
            }
          }
        }
      }
    }

    function GK() {
      let KK, wK = aK[XK++];
      if (wK < 192) KK = wK - 160;
      else switch (wK) {
        case 217:
          KK = aK[XK++];
          break;
        case 218:
          KK = vK.getUint16(XK), XK += 2;
          break;
        case 219:
          KK = vK.getUint32(XK), XK += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return xK(KK)
    }

    function EK(KK) {
      return tK.copyBuffers ? Uint8Array.prototype.slice.call(aK, XK, XK += KK) : aK.subarray(XK, XK += KK)
    }

    function kK(KK) {
      let wK = aK[XK++];
      if (PK[wK]) {
        let iK;
        return PK[wK](aK.subarray(XK, iK = XK += KK), (KK => {
          XK = KK;
          try {
            return DK()
          } finally {
            XK = iK
          }
        }))
      }
      throw new Error("Unknown extension type " + wK)
    }
    var lK = new Array(4096);

    function nK() {
      let KK = aK[XK++];
      if (!(KK >= 160 && KK < 192)) return XK--, BK(DK());
      if (KK -= 160, cK >= XK) return QK.slice(XK - RK, (XK += KK) - RK);
      if (!(0 == cK && AK < 180)) return fK(KK);
      let wK, iK = 4095 & (KK << 5 ^ (KK > 1 ? vK.getUint16(XK) : KK > 0 ? aK[XK] : 0)),
        pK = lK[iK],
        VK = XK,
        rK = XK + KK - 3,
        WK = 0;
      if (pK && pK.bytes == KK) {
        for (; VK < rK;) {
          if (wK = vK.getUint32(VK), wK != pK[WK++]) {
            VK = 1879048192;
            break
          }
          VK += 4
        }
        for (rK += 3; VK < rK;)
          if (wK = aK[VK++], wK != pK[WK++]) {
            VK = 1879048192;
            break
          } if (VK === rK) return XK = VK, pK.string;
        rK -= 3, VK = XK
      }
      for (pK = [], lK[iK] = pK, pK.bytes = KK; VK < rK;) wK = vK.getUint32(VK), pK.push(wK), VK += 4;
      for (rK += 3; VK < rK;) wK = aK[VK++], pK.push(wK);
      let UK = KK < 16 ? TK(KK) : mK(KK);
      return pK.string = null != UK ? UK : fK(KK)
    }

    function BK(KK) {
      if ("string" === typeof KK) return KK;
      if ("number" === typeof KK || "boolean" === typeof KK || "bigint" === typeof KK) return KK.toString();
      if (null == KK) return KK + "";
      if (tK.allowArraysInMapKeys && Array.isArray(KK) && KK.flat().every((KK => ["string", "number", "boolean", "bigint"].includes(typeof KK)))) return KK.flat().toString();
      throw new Error("Invalid property type for record: " + typeof KK)
    }
    const Kw = (KK, wK) => {
      let iK = DK().map(BK),
        pK = KK;
      void 0 !== wK && (KK = KK < 32 ? -((wK << 5) + KK) : (wK << 5) + KK, iK.highByte = wK);
      let aK = rK[KK];
      return aK && (aK.isShared || HK) && ((rK.restoreStructures || (rK.restoreStructures = []))[KK] = aK), rK[KK] = iK, iK.read = MK(iK, pK), iK.read()
    };
    PK[0] = () => {}, PK[0].noBuffer = !0, PK[66] = KK => {
      let wK = KK.length,
        iK = BigInt(128 & KK[0] ? KK[0] - 256 : KK[0]);
      for (let pK = 1; pK < wK; pK++) iK <<= BigInt(8), iK += BigInt(KK[pK]);
      return iK
    };
    let ww = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    PK[101] = () => {
      let KK = DK();
      return (ww[KK[0]] || Error)(KK[1], {
        cause: KK[2]
      })
    }, PK[105] = KK => {
      if (!1 === tK.structuredClone) throw new Error("Structured clone extension is disabled");
      let wK = vK.getUint32(XK - 4);
      UK || (UK = new Map);
      let iK, pK = aK[XK];
      iK = pK >= 144 && pK < 160 || 220 == pK || 221 == pK ? [] : {};
      let AK = {
        target: iK
      };
      UK.set(wK, AK);
      let VK = DK();
      return AK.used ? Object.assign(iK, VK) : (AK.target = VK, VK)
    }, PK[112] = KK => {
      if (!1 === tK.structuredClone) throw new Error("Structured clone extension is disabled");
      let wK = vK.getUint32(XK - 4),
        iK = UK.get(wK);
      return iK.used = !0, iK.target
    }, PK[115] = () => new Set(DK());
    const iw = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((KK => KK + "Array"));
    let pw = "object" === typeof globalThis ? globalThis : window;
    PK[116] = KK => {
      let wK = KK[0],
        iK = iw[wK];
      if (!iK) {
        if (16 === wK) {
          let wK = new ArrayBuffer(KK.length - 1);
          return new Uint8Array(wK).set(KK.subarray(1)), wK
        }
        throw new Error("Could not find typed array for code " + wK)
      }
      return new pw[iK](Uint8Array.prototype.slice.call(KK, 1).buffer)
    }, PK[120] = () => {
      let KK = DK();
      return new RegExp(KK[0], KK[1])
    };
    const aw = [];

    function Aw(KK) {
      LK && LK();
      let wK = AK,
        iK = XK,
        pK = jK,
        VK = RK,
        PK = cK,
        uK = QK,
        YK = sK,
        qK = UK,
        gK = WK,
        IK = new Uint8Array(aK.slice(0, AK)),
        hK = rK,
        NK = rK.slice(0, rK.length),
        bK = tK,
        CK = HK,
        DK = KK();
      return AK = wK, XK = iK, jK = pK, RK = VK, cK = PK, QK = uK, sK = YK, UK = qK, WK = gK, aK = IK, HK = CK, (rK = hK).splice(0, rK.length, ...NK), tK = bK, vK = new DataView(aK.buffer, aK.byteOffset, aK.byteLength), DK
    }

    function Xw() {
      aK = null, UK = null, rK = null
    }
    PK[98] = KK => {
      let wK = (KK[0] << 24) + (KK[1] << 16) + (KK[2] << 8) + KK[3],
        iK = XK;
      return XK += wK - KK.length, WK = aw, (WK = [GK(), GK()]).position0 = 0, WK.position1 = 0, WK.postBundlePosition = XK, XK = iK, DK()
    }, PK[255] = KK => 4 == KK.length ? new Date(1e3 * (16777216 * KK[0] + (KK[1] << 16) + (KK[2] << 8) + KK[3])) : 8 == KK.length ? new Date(((KK[0] << 22) + (KK[1] << 14) + (KK[2] << 6) + (KK[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & KK[3]) + 16777216 * KK[4] + (KK[5] << 16) + (KK[6] << 8) + KK[7])) : 12 == KK.length ? new Date(((KK[0] << 24) + (KK[1] << 16) + (KK[2] << 8) + KK[3]) / 1e6 + 1e3 * ((128 & KK[4] ? -281474976710656 : 0) + 1099511627776 * KK[6] + 4294967296 * KK[7] + 16777216 * KK[8] + (KK[9] << 16) + (KK[10] << 8) + KK[11])) : new Date("invalid");
    const Vw = new Array(147);
    for (let Xi = 0; Xi < 256; Xi++) Vw[Xi] = +("1e" + Math.floor(45.15 - .30103 * Xi));
    const rw = NK;
    var Qw = new NK({
      useRecords: !1
    });
    const Ww = Qw.unpack,
      Uw = Qw.unpackMultiple,
      vw = Qw.unpack,
      sw = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let jw, tw, Rw, Pw = new Float32Array(1),
      uw = new Uint8Array(Pw.buffer, 0, 4);

    function Yw(KK) {
      Pw[0] = KK;
      let wK = Vw[(127 & uw[3]) << 1 | uw[2] >> 7];
      return (wK * KK + (KK > 0 ? .5 : -.5) | 0) / wK
    }
    try {
      jw = new TextEncoder
    } catch (Ai) {}
    const qw = "undefined" !== typeof Buffer,
      gw = qw ? function(KK) {
        return Buffer.allocUnsafeSlow(KK)
      } : Uint8Array,
      Iw = qw ? Buffer : Uint8Array,
      Lw = qw ? 4294967296 : 2144337920;
    let Hw, hw, Nw, bw, Cw, Dw = 0,
      Jw = null;
    const Mw = /[\u0080-\uFFFF]/,
      Ow = Symbol("record-id");
    class dw extends NK {
      constructor(KK) {
        let wK, iK, pK, aK;
        super(KK), this.offset = 0;
        let AK = Iw.prototype.utf8Write ? function(KK, wK) {
            return Hw.utf8Write(KK, wK, Hw.byteLength - wK)
          } : !(!jw || !jw.encodeInto) && function(KK, wK) {
            return jw.encodeInto(KK, Hw.subarray(wK)).written
          },
          XK = this;
        KK || (KK = {});
        let VK = KK && KK.sequential,
          rK = KK.structures || KK.saveStructures,
          QK = KK.maxSharedStructures;
        if (null == QK && (QK = rK ? 32 : 0), QK > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        KK.structuredClone && void 0 == KK.moreTypes && (this.moreTypes = !0);
        let WK = KK.maxOwnStructures;
        null == WK && (WK = rK ? 32 : 64), this.structures || 0 == KK.useRecords || (this.structures = []);
        let UK = QK > 32 || WK + QK > 64,
          vK = QK + 64,
          sK = QK + WK + 64;
        if (sK > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let jK = [],
          tK = 0,
          RK = 0;
        this.pack = this.encode = function(KK, AK) {
          if (Hw || (Hw = new gw(8192), Nw = Hw.dataView || (Hw.dataView = new DataView(Hw.buffer, 0, 8192)), Dw = 0), bw = Hw.length - 10, bw - Dw < 2048 ? (Hw = new gw(Hw.length), Nw = Hw.dataView || (Hw.dataView = new DataView(Hw.buffer, 0, Hw.length)), bw = Hw.length - 10, Dw = 0) : Dw = Dw + 7 & 2147483640, wK = Dw, AK & Bw && (Dw += 255 & AK), aK = XK.structuredClone ? new Map : null, XK.bundleStrings && "string" !== typeof KK ? (Jw = [], Jw.size = 1 / 0) : Jw = null, pK = XK.structures, pK) {
            pK.uninitialized && (pK = XK._mergeStructures(XK.getStructures()));
            let KK = pK.sharedLength || 0;
            if (KK > QK) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + pK.sharedLength);
            if (!pK.transitions) {
              pK.transitions = Object.create(null);
              for (let wK = 0; wK < KK; wK++) {
                let KK = pK[wK];
                if (!KK) continue;
                let iK, aK = pK.transitions;
                for (let wK = 0, pK = KK.length; wK < pK; wK++) {
                  let pK = KK[wK];
                  iK = aK[pK], iK || (iK = aK[pK] = Object.create(null)), aK = iK
                }
                aK[Ow] = wK + 64
              }
              this.lastNamedStructuresLength = KK
            }
            VK || (pK.nextId = KK + 64)
          }
          let rK;
          iK && (iK = !1);
          try {
            XK.randomAccessStructure && KK && KK.constructor && KK.constructor === Object ? NK(KK) : uK(KK);
            let iK = Jw;
            if (Jw && Fw(wK, uK, 0), aK && aK.idsToInsert) {
              let KK = aK.idsToInsert.sort(((KK, wK) => KK.offset > wK.offset ? 1 : -1)),
                pK = KK.length,
                AK = -1;
              for (; iK && pK > 0;) {
                let aK = KK[--pK].offset + wK;
                aK < iK.stringsPosition + wK && -1 === AK && (AK = 0), aK > iK.position + wK ? AK >= 0 && (AK += 6) : (AK >= 0 && (Nw.setUint32(iK.position + wK, Nw.getUint32(iK.position + wK) + AK), AK = -1), iK = iK.previous, pK++)
              }
              AK >= 0 && iK && Nw.setUint32(iK.position + wK, Nw.getUint32(iK.position + wK) + AK), Dw += 6 * KK.length, Dw > bw && LK(Dw), XK.offset = Dw;
              let VK = function(KK, wK) {
                let iK, pK = 6 * wK.length,
                  aK = KK.length - pK;
                for (; iK = wK.pop();) {
                  let wK = iK.offset,
                    AK = iK.id;
                  KK.copyWithin(wK + pK, wK, aK), pK -= 6;
                  let XK = wK + pK;
                  KK[XK++] = 214, KK[XK++] = 105, KK[XK++] = AK >> 24, KK[XK++] = AK >> 16 & 255, KK[XK++] = AK >> 8 & 255, KK[XK++] = 255 & AK, aK = wK
                }
                return KK
              }(Hw.subarray(wK, Dw), KK);
              return aK = null, VK
            }
            return XK.offset = Dw, AK & lw ? (Hw.start = wK, Hw.end = Dw, Hw) : Hw.subarray(wK, Dw)
          } catch (Ai) {
            throw rK = Ai, Ai
          } finally {
            if (pK && (cK(), iK && XK.saveStructures)) {
              let iK = pK.sharedLength || 0,
                aK = Hw.subarray(wK, Dw),
                VK = xw(pK, XK);
              if (!rK) return !1 === XK.saveStructures(VK, VK.isCompatible) ? XK.pack(KK, AK) : (XK.lastNamedStructuresLength = iK, Hw.length > 1073741824 && (Hw = null), aK)
            }
            Hw.length > 1073741824 && (Hw = null), AK & nw && (Dw = wK)
          }
        };
        const cK = () => {
            RK < 10 && RK++;
            let KK = pK.sharedLength || 0;
            if (pK.length > KK && !VK && (pK.length = KK), tK > 1e4) pK.transitions = null, RK = 0, tK = 0, jK.length > 0 && (jK = []);
            else if (jK.length > 0 && !VK) {
              for (let KK = 0, wK = jK.length; KK < wK; KK++) jK[KK][Ow] = 0;
              jK = []
            }
          },
          PK = KK => {
            var wK = KK.length;
            wK < 16 ? Hw[Dw++] = 144 | wK : wK < 65536 ? (Hw[Dw++] = 220, Hw[Dw++] = wK >> 8, Hw[Dw++] = 255 & wK) : (Hw[Dw++] = 221, Nw.setUint32(Dw, wK), Dw += 4);
            for (let iK = 0; iK < wK; iK++) uK(KK[iK])
          },
          uK = KK => {
            Dw > bw && (Hw = LK(Dw));
            var iK, pK = typeof KK;
            if ("string" === pK) {
              let pK, aK = KK.length;
              if (Jw && aK >= 4 && aK < 4096) {
                if ((Jw.size += aK) > 21760) {
                  let KK, iK, pK = (Jw[0] ? 3 * Jw[0].length + Jw[1].length : 0) + 10;
                  Dw + pK > bw && (Hw = LK(Dw + pK)), Jw.position ? (iK = Jw, Hw[Dw] = 200, Dw += 3, Hw[Dw++] = 98, KK = Dw - wK, Dw += 4, Fw(wK, uK, 0), Nw.setUint16(KK + wK - 3, Dw - wK - KK)) : (Hw[Dw++] = 214, Hw[Dw++] = 98, KK = Dw - wK, Dw += 4), Jw = ["", ""], Jw.previous = iK, Jw.size = 0, Jw.position = KK
                }
                let iK = Mw.test(KK);
                return Jw[iK ? 0 : 1] += KK, Hw[Dw++] = 193, void uK(iK ? -aK : aK)
              }
              pK = aK < 32 ? 1 : aK < 256 ? 2 : aK < 65536 ? 3 : 5;
              let XK = 3 * aK;
              if (Dw + XK > bw && (Hw = LK(Dw + XK)), aK < 64 || !AK) {
                let wK, AK, XK, VK = Dw + pK;
                for (wK = 0; wK < aK; wK++) AK = KK.charCodeAt(wK), AK < 128 ? Hw[VK++] = AK : AK < 2048 ? (Hw[VK++] = AK >> 6 | 192, Hw[VK++] = 63 & AK | 128) : 55296 === (64512 & AK) && 56320 === (64512 & (XK = KK.charCodeAt(wK + 1))) ? (AK = 65536 + ((1023 & AK) << 10) + (1023 & XK), wK++, Hw[VK++] = AK >> 18 | 240, Hw[VK++] = AK >> 12 & 63 | 128, Hw[VK++] = AK >> 6 & 63 | 128, Hw[VK++] = 63 & AK | 128) : (Hw[VK++] = AK >> 12 | 224, Hw[VK++] = AK >> 6 & 63 | 128, Hw[VK++] = 63 & AK | 128);
                iK = VK - Dw - pK
              } else iK = AK(KK, Dw + pK);
              iK < 32 ? Hw[Dw++] = 160 | iK : iK < 256 ? (pK < 2 && Hw.copyWithin(Dw + 2, Dw + 1, Dw + 1 + iK), Hw[Dw++] = 217, Hw[Dw++] = iK) : iK < 65536 ? (pK < 3 && Hw.copyWithin(Dw + 3, Dw + 2, Dw + 2 + iK), Hw[Dw++] = 218, Hw[Dw++] = iK >> 8, Hw[Dw++] = 255 & iK) : (pK < 5 && Hw.copyWithin(Dw + 5, Dw + 3, Dw + 3 + iK), Hw[Dw++] = 219, Nw.setUint32(Dw, iK), Dw += 4), Dw += iK
            } else if ("number" === pK)
              if (KK >>> 0 === KK) KK < 32 || KK < 128 && !1 === this.useRecords || KK < 64 && !this.randomAccessStructure ? Hw[Dw++] = KK : KK < 256 ? (Hw[Dw++] = 204, Hw[Dw++] = KK) : KK < 65536 ? (Hw[Dw++] = 205, Hw[Dw++] = KK >> 8, Hw[Dw++] = 255 & KK) : (Hw[Dw++] = 206, Nw.setUint32(Dw, KK), Dw += 4);
              else if ((KK | 0) === KK) KK >= -32 ? Hw[Dw++] = 256 + KK : KK >= -128 ? (Hw[Dw++] = 208, Hw[Dw++] = KK + 256) : KK >= -32768 ? (Hw[Dw++] = 209, Nw.setInt16(Dw, KK), Dw += 2) : (Hw[Dw++] = 210, Nw.setInt32(Dw, KK), Dw += 4);
            else {
              let wK;
              if ((wK = this.useFloat32) > 0 && KK < 4294967296 && KK >= -2147483648) {
                let iK;
                if (Hw[Dw++] = 202, Nw.setFloat32(Dw, KK), wK < 4 || ((iK = KK * Vw[(127 & Hw[Dw]) << 1 | Hw[Dw + 1] >> 7]) | 0) === iK) return void(Dw += 4);
                Dw--
              }
              Hw[Dw++] = 203, Nw.setFloat64(Dw, KK), Dw += 8
            } else if ("object" === pK || "function" === pK)
              if (KK) {
                if (aK) {
                  let iK = aK.get(KK);
                  if (iK) {
                    if (!iK.id) {
                      let KK = aK.idsToInsert || (aK.idsToInsert = []);
                      iK.id = KK.push(iK)
                    }
                    return Hw[Dw++] = 214, Hw[Dw++] = 112, Nw.setUint32(Dw, iK.id), void(Dw += 4)
                  }
                  aK.set(KK, {
                    offset: Dw - wK
                  })
                }
                let AK = KK.constructor;
                if (AK === Object) IK(KK);
                else if (AK === Array) PK(KK);
                else if (AK === Map)
                  if (this.mapAsEmptyObject) Hw[Dw++] = 128;
                  else {
                    (iK = KK.size) < 16 ? Hw[Dw++] = 128 | iK : iK < 65536 ? (Hw[Dw++] = 222, Hw[Dw++] = iK >> 8, Hw[Dw++] = 255 & iK) : (Hw[Dw++] = 223, Nw.setUint32(Dw, iK), Dw += 4);
                    for (let [wK, iK] of KK) uK(wK), uK(iK)
                  }
                else {
                  for (let wK = 0, iK = tw.length; wK < iK; wK++) {
                    if (KK instanceof Rw[wK]) {
                      let iK = tw[wK];
                      if (iK.write) {
                        iK.type && (Hw[Dw++] = 212, Hw[Dw++] = iK.type, Hw[Dw++] = 0);
                        let wK = iK.write.call(this, KK);
                        return void(wK === KK ? Array.isArray(KK) ? PK(KK) : IK(KK) : uK(wK))
                      }
                      let pK, aK = Hw,
                        AK = Nw,
                        XK = Dw;
                      Hw = null;
                      try {
                        pK = iK.pack.call(this, KK, (KK => (Hw = aK, aK = null, Dw += KK, Dw > bw && LK(Dw), {
                          target: Hw,
                          targetView: Nw,
                          position: Dw - KK
                        })), uK)
                      } finally {
                        aK && (Hw = aK, Nw = AK, Dw = XK, bw = Hw.length - 10)
                      }
                      return void(pK && (pK.length + Dw > bw && LK(pK.length + Dw), Dw = ow(pK, Hw, Dw, iK.type)))
                    }
                  }
                  if (Array.isArray(KK)) PK(KK);
                  else {
                    if (KK.toJSON) {
                      const wK = KK.toJSON();
                      if (wK !== KK) return uK(wK)
                    }
                    if ("function" === pK) return uK(this.writeFunction && this.writeFunction(KK));
                    IK(KK)
                  }
                }
              } else Hw[Dw++] = 192;
            else if ("boolean" === pK) Hw[Dw++] = KK ? 195 : 194;
            else if ("bigint" === pK) {
              if (KK < BigInt(1) << BigInt(63) && KK >= -(BigInt(1) << BigInt(63))) Hw[Dw++] = 211, Nw.setBigInt64(Dw, KK);
              else if (KK < BigInt(1) << BigInt(64) && KK > 0) Hw[Dw++] = 207, Nw.setBigUint64(Dw, KK);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return uK(KK.toString());
                  if (this.useBigIntExtension && KK < BigInt(2) ** BigInt(1023) && KK > -(BigInt(2) ** BigInt(1023))) {
                    Hw[Dw++] = 199, Dw++, Hw[Dw++] = 66;
                    let wK, iK = [];
                    do {
                      let pK = KK & BigInt(255);
                      wK = (pK & BigInt(128)) === (KK < BigInt(0) ? BigInt(128) : BigInt(0)), iK.push(pK), KK >>= BigInt(8)
                    } while (KK !== BigInt(0) && KK !== BigInt(-1) || !wK);
                    Hw[Dw - 2] = iK.length;
                    for (let KK = iK.length; KK > 0;) Hw[Dw++] = Number(iK[--KK]);
                    return
                  }
                  throw new RangeError(KK + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                Hw[Dw++] = 203, Nw.setFloat64(Dw, Number(KK))
              }
              Dw += 8
            } else {
              if ("undefined" !== pK) throw new Error("Unknown type: " + pK);
              this.encodeUndefinedAsNil ? Hw[Dw++] = 192 : (Hw[Dw++] = 212, Hw[Dw++] = 0, Hw[Dw++] = 0)
            }
          },
          YK = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? KK => {
            let wK;
            if (this.skipValues) {
              wK = [];
              for (let iK in KK) "function" === typeof KK.hasOwnProperty && !KK.hasOwnProperty(iK) || this.skipValues.includes(KK[iK]) || wK.push(iK)
            } else wK = Object.keys(KK);
            let iK, pK = wK.length;
            if (pK < 16 ? Hw[Dw++] = 128 | pK : pK < 65536 ? (Hw[Dw++] = 222, Hw[Dw++] = pK >> 8, Hw[Dw++] = 255 & pK) : (Hw[Dw++] = 223, Nw.setUint32(Dw, pK), Dw += 4), this.coercibleKeyAsNumber)
              for (let aK = 0; aK < pK; aK++) {
                iK = wK[aK];
                let pK = Number(iK);
                uK(isNaN(pK) ? iK : pK), uK(KK[iK])
              } else
                for (let aK = 0; aK < pK; aK++) uK(iK = wK[aK]), uK(KK[iK])
          } : KK => {
            Hw[Dw++] = 222;
            let iK = Dw - wK;
            Dw += 2;
            let pK = 0;
            for (let wK in KK)("function" !== typeof KK.hasOwnProperty || KK.hasOwnProperty(wK)) && (uK(wK), uK(KK[wK]), pK++);
            if (pK > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            Hw[iK++ + wK] = pK >> 8, Hw[iK + wK] = 255 & pK
          },
          qK = !1 === this.useRecords ? YK : KK.progressiveRecords && !UK ? KK => {
            let iK, aK, AK = pK.transitions || (pK.transitions = Object.create(null)),
              XK = Dw++ - wK;
            for (let VK in KK)
              if ("function" !== typeof KK.hasOwnProperty || KK.hasOwnProperty(VK)) {
                if (iK = AK[VK], iK) AK = iK;
                else {
                  let rK = Object.keys(KK),
                    QK = AK;
                  AK = pK.transitions;
                  let WK = 0;
                  for (let KK = 0, wK = rK.length; KK < wK; KK++) {
                    let wK = rK[KK];
                    iK = AK[wK], iK || (iK = AK[wK] = Object.create(null), WK++), AK = iK
                  }
                  XK + wK + 1 == Dw ? (Dw--, HK(AK, rK, WK)) : hK(AK, rK, XK, WK), aK = !0, AK = QK[VK]
                }
                uK(KK[VK])
              } if (!aK) {
              let iK = AK[Ow];
              iK ? Hw[XK + wK] = iK : hK(AK, Object.keys(KK), XK, 0)
            }
          } : KK => {
            let wK, iK = pK.transitions || (pK.transitions = Object.create(null)),
              aK = 0;
            for (let pK in KK)("function" !== typeof KK.hasOwnProperty || KK.hasOwnProperty(pK)) && (wK = iK[pK], wK || (wK = iK[pK] = Object.create(null), aK++), iK = wK);
            let AK = iK[Ow];
            AK ? AK >= 96 && UK ? (Hw[Dw++] = 96 + (31 & (AK -= 96)), Hw[Dw++] = AK >> 5) : Hw[Dw++] = AK : HK(iK, iK.__keys__ || Object.keys(KK), aK);
            for (let pK in KK)("function" !== typeof KK.hasOwnProperty || KK.hasOwnProperty(pK)) && uK(KK[pK])
          },
          gK = "function" == typeof this.useRecords && this.useRecords,
          IK = gK ? KK => {
            gK(KK) ? qK(KK) : YK(KK)
          } : qK,
          LK = KK => {
            let iK;
            if (KK > 16777216) {
              if (KK - wK > Lw) throw new Error("Packed buffer would be larger than maximum buffer size");
              iK = Math.min(Lw, 4096 * Math.round(Math.max((KK - wK) * (KK > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else iK = 1 + (Math.max(KK - wK << 2, Hw.length - 1) >> 12) << 12;
            let pK = new gw(iK);
            return Nw = pK.dataView || (pK.dataView = new DataView(pK.buffer, 0, iK)), KK = Math.min(KK, Hw.length), Hw.copy ? Hw.copy(pK, 0, wK, KK) : pK.set(Hw.slice(wK, KK)), Dw -= wK, wK = 0, bw = pK.length - 10, Hw = pK
          },
          HK = (KK, wK, aK) => {
            let AK = pK.nextId;
            AK || (AK = 64), AK < vK && this.shouldShareStructure && !this.shouldShareStructure(wK) ? (AK = pK.nextOwnId, AK < sK || (AK = vK), pK.nextOwnId = AK + 1) : (AK >= sK && (AK = vK), pK.nextId = AK + 1);
            let XK = wK.highByte = AK >= 96 && UK ? AK - 96 >> 5 : -1;
            KK[Ow] = AK, KK.__keys__ = wK, pK[AK - 64] = wK, AK < vK ? (wK.isShared = !0, pK.sharedLength = AK - 63, iK = !0, XK >= 0 ? (Hw[Dw++] = 96 + (31 & AK), Hw[Dw++] = XK) : Hw[Dw++] = AK) : (XK >= 0 ? (Hw[Dw++] = 213, Hw[Dw++] = 114, Hw[Dw++] = 96 + (31 & AK), Hw[Dw++] = XK) : (Hw[Dw++] = 212, Hw[Dw++] = 114, Hw[Dw++] = AK), aK && (tK += RK * aK), jK.length >= WK && (jK.shift()[Ow] = 0), jK.push(KK), uK(wK))
          },
          hK = (KK, iK, pK, aK) => {
            let AK = Hw,
              XK = Dw,
              VK = bw,
              rK = wK;
            Hw = hw, Dw = 0, wK = 0, Hw || (hw = Hw = new gw(8192)), bw = Hw.length - 10, HK(KK, iK, aK), hw = Hw;
            let QK = Dw;
            if (Hw = AK, Dw = XK, bw = VK, wK = rK, QK > 1) {
              let KK = Dw + QK - 1;
              KK > bw && LK(KK);
              let iK = pK + wK;
              Hw.copyWithin(iK + QK, iK + 1, Dw), Hw.set(hw.slice(0, QK), iK), Dw = KK
            } else Hw[pK + wK] = hw[0]
          },
          NK = KK => {
            let aK = Cw(KK, Hw, wK, Dw, pK, LK, ((KK, wK, pK) => {
              if (pK) return iK = !0;
              Dw = wK;
              let aK = Hw;
              return uK(KK), cK(), aK !== Hw ? {
                position: Dw,
                targetView: Nw,
                target: Hw
              } : Dw
            }), this);
            if (0 === aK) return IK(KK);
            Dw = aK
          }
      }
      useBuffer(KK) {
        Hw = KK, Nw = Hw.dataView || (Hw.dataView = new DataView(Hw.buffer, Hw.byteOffset, Hw.byteLength)), Dw = 0
      }
      set position(KK) {
        Dw = KK
      }
      get position() {
        return Dw
      }
      set buffer(KK) {
        Hw = KK
      }
      get buffer() {
        return Hw
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function fw(KK, wK, iK, pK) {
      let aK = KK.byteLength;
      if (aK + 1 < 256) {
        var {
          target: AK,
          position: XK
        } = iK(4 + aK);
        AK[XK++] = 199, AK[XK++] = aK + 1
      } else if (aK + 1 < 65536) {
        var {
          target: AK,
          position: XK
        } = iK(5 + aK);
        AK[XK++] = 200, AK[XK++] = aK + 1 >> 8, AK[XK++] = aK + 1 & 255
      } else {
        var {
          target: AK,
          position: XK,
          targetView: VK
        } = iK(7 + aK);
        AK[XK++] = 201, VK.setUint32(XK, aK + 1), XK += 4
      }
      AK[XK++] = 116, AK[XK++] = wK, KK.buffer || (KK = new Uint8Array(KK)), AK.set(new Uint8Array(KK.buffer, KK.byteOffset, KK.byteLength), XK)
    }

    function ew(KK, wK) {
      let iK = KK.byteLength;
      var pK, aK;
      if (iK < 256) {
        var {
          target: pK,
          position: aK
        } = wK(iK + 2);
        pK[aK++] = 196, pK[aK++] = iK
      } else if (iK < 65536) {
        var {
          target: pK,
          position: aK
        } = wK(iK + 3);
        pK[aK++] = 197, pK[aK++] = iK >> 8, pK[aK++] = 255 & iK
      } else {
        var {
          target: pK,
          position: aK,
          targetView: AK
        } = wK(iK + 5);
        pK[aK++] = 198, AK.setUint32(aK, iK), aK += 4
      }
      pK.set(KK, aK)
    }

    function ow(KK, wK, iK, pK) {
      let aK = KK.length;
      switch (aK) {
        case 1:
          wK[iK++] = 212;
          break;
        case 2:
          wK[iK++] = 213;
          break;
        case 4:
          wK[iK++] = 214;
          break;
        case 8:
          wK[iK++] = 215;
          break;
        case 16:
          wK[iK++] = 216;
          break;
        default:
          aK < 256 ? (wK[iK++] = 199, wK[iK++] = aK) : aK < 65536 ? (wK[iK++] = 200, wK[iK++] = aK >> 8, wK[iK++] = 255 & aK) : (wK[iK++] = 201, wK[iK++] = aK >> 24, wK[iK++] = aK >> 16 & 255, wK[iK++] = aK >> 8 & 255, wK[iK++] = 255 & aK)
      }
      return wK[iK++] = pK, wK.set(KK, iK), iK += aK
    }

    function Fw(KK, wK, iK) {
      if (Jw.length > 0) {
        Nw.setUint32(Jw.position + KK, Dw + iK - Jw.position - KK), Jw.stringsPosition = Dw - KK;
        let pK = Jw;
        Jw = null, wK(pK[0]), wK(pK[1])
      }
    }

    function Zw(KK) {
      if (KK.Class) {
        if (!KK.pack && !KK.write) throw new Error("Extension has no pack or write function");
        if (KK.pack && !KK.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        Rw.unshift(KK.Class), tw.unshift(KK)
      }! function(KK) {
        KK.unpack ? PK[KK.type] = KK.unpack : PK[KK.type] = KK
      }(KK)
    }

    function xw(KK, wK) {
      return KK.isCompatible = KK => {
        let iK = !KK || (wK.lastNamedStructuresLength || 0) === KK.length;
        return iK || wK._mergeStructures(KK), iK
      }, KK
    }
    Rw = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, YK], tw = [{
      pack(KK, wK, iK) {
        let pK = KK.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === KK.getMilliseconds()) && pK >= 0 && pK < 4294967296) {
          let {
            target: KK,
            targetView: iK,
            position: aK
          } = wK(6);
          KK[aK++] = 214, KK[aK++] = 255, iK.setUint32(aK, pK)
        } else if (pK > 0 && pK < 4294967296) {
          let {
            target: iK,
            targetView: aK,
            position: AK
          } = wK(10);
          iK[AK++] = 215, iK[AK++] = 255, aK.setUint32(AK, 4e6 * KK.getMilliseconds() + (pK / 1e3 / 4294967296 | 0)), aK.setUint32(AK + 4, pK)
        } else if (isNaN(pK)) {
          if (this.onInvalidDate) return wK(0), iK(this.onInvalidDate());
          let {
            target: KK,
            targetView: pK,
            position: aK
          } = wK(3);
          KK[aK++] = 212, KK[aK++] = 255, KK[aK++] = 255
        } else {
          let {
            target: iK,
            targetView: aK,
            position: AK
          } = wK(15);
          iK[AK++] = 199, iK[AK++] = 12, iK[AK++] = 255, aK.setUint32(AK, 1e6 * KK.getMilliseconds()), aK.setBigInt64(AK + 4, BigInt(Math.floor(pK)))
        }
      }
    }, {
      pack(KK, wK, iK) {
        if (this.setAsEmptyObject) return wK(0), iK({});
        let pK = Array.from(KK),
          {
            target: aK,
            position: AK
          } = wK(this.moreTypes ? 3 : 0);
        this.moreTypes && (aK[AK++] = 212, aK[AK++] = 115, aK[AK++] = 0), iK(pK)
      }
    }, {
      pack(KK, wK, iK) {
        let {
          target: pK,
          position: aK
        } = wK(this.moreTypes ? 3 : 0);
        this.moreTypes && (pK[aK++] = 212, pK[aK++] = 101, pK[aK++] = 0), iK([KK.name, KK.message, KK.cause])
      }
    }, {
      pack(KK, wK, iK) {
        let {
          target: pK,
          position: aK
        } = wK(this.moreTypes ? 3 : 0);
        this.moreTypes && (pK[aK++] = 212, pK[aK++] = 120, pK[aK++] = 0), iK([KK.source, KK.flags])
      }
    }, {
      pack(KK, wK) {
        this.moreTypes ? fw(KK, 16, wK) : ew(qw ? Buffer.from(KK) : new Uint8Array(KK), wK)
      }
    }, {
      pack(KK, wK) {
        let iK = KK.constructor;
        iK !== Iw && this.moreTypes ? fw(KK, iw.indexOf(iK.name), wK) : ew(KK, wK)
      }
    }, {
      pack(KK, wK) {
        let {
          target: iK,
          position: pK
        } = wK(1);
        iK[pK] = 193
      }
    }];
    let yw = new dw({
      useRecords: !1
    });
    const zw = yw.pack,
      Sw = yw.pack,
      mw = dw,
      {
        NEVER: Tw,
        ALWAYS: Gw,
        DECIMAL_ROUND: Ew,
        DECIMAL_FIT: kw
      } = sw,
      lw = 512,
      nw = 1024,
      Bw = 2048;
    const Ki = function(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!KK || "object" !== typeof KK) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const iK = new NK(wK);
        let pK;
        const aK = KK => {
          let wK;
          pK && (KK = Buffer.concat([pK, KK]), pK = void 0);
          try {
            wK = iK.unpackMultiple(KK)
          } catch (aK) {
            if (!aK.incomplete) throw aK;
            pK = KK.slice(aK.lastPosition), wK = aK.values
          }
          return wK
        };
        return "function" === typeof KK[Symbol.iterator] ? function*() {
          for (const wK of KK) yield* aK(wK)
        }() : "function" === typeof KK[Symbol.asyncIterator] ? async function*() {
          for await (const wK of KK) yield* aK(wK)
        }(): void 0
      },
      wi = function(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (KK && "object" === typeof KK) {
          if ("function" === typeof KK[Symbol.iterator]) return function*(KK, wK) {
            const iK = new dw(wK);
            for (const pK of KK) yield iK.pack(pK)
          }(KK, wK);
          if ("function" === typeof KK.then || "function" === typeof KK[Symbol.asyncIterator]) return async function*(KK, wK) {
            const iK = new dw(wK);
            for await (const pK of KK) yield iK.pack(pK)
          }(KK, wK);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      ii = !1,
      ai = !0
  },
  14268: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      $changes: () => tK,
      $childType: () => RK,
      $decoder: () => WK,
      $deleteByIndex: () => sK,
      $encoder: () => QK,
      $filter: () => UK,
      $getByIndex: () => vK,
      $numFields: () => hK,
      $refId: () => VK,
      $track: () => rK,
      $values: () => qK,
      ArraySchema: () => Ap,
      Callbacks: () => Xa,
      ChangeTree: () => Mi,
      CollectionSchema: () => rp,
      Decoder: () => np,
      Encoder: () => Gp,
      FieldBuilder: () => Up,
      MapSchema: () => Vp,
      Metadata: () => Ew,
      OPERATION: () => aK,
      Reflection: () => ia,
      ReflectionField: () => Ka,
      ReflectionType: () => wa,
      Root: () => dp,
      Schema: () => Mp,
      SetSchema: () => Qp,
      StateCallbackStrategy: () => Aa,
      StateView: () => Zp,
      StreamSchema: () => Wp,
      TypeContext: () => xw,
      createPool: () => ra,
      decode: () => Yw,
      decodeKeyValueOperation: () => Bi,
      decodeSchemaOperation: () => ni,
      defineCustomTypes: () => Lw,
      defineTypes: () => Cp,
      deprecated: () => Np,
      dumpChanges: () => Jp,
      encode: () => ww,
      encodeArray: () => xi,
      encodeIndexedEntry: () => Fi,
      encodeKeyValueOperation: () => Zi,
      encodeMapEntry: () => oi,
      encodeSchemaOperation: () => ei,
      Dv: () => Pp,
      fullStateOnly: () => Ip,
      getDecoderStateCallbacks: () => pa,
      getEncodeDescriptor: () => wi,
      getRawChangesCallback: () => aa,
      isBuilder: () => vp,
      patchOnly: () => gp,
      registerType: () => Iw,
      schema: () => Dp,
      t: () => Rp,
      type: () => Lp,
      unreliable: () => qp,
      view: () => Yp
    });
    const pK = 255;
    var aK;

    function AK(KK) {
      Object.defineProperty(KK, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(KK) {
      KK[KK.ADD = 128] = "ADD", KK[KK.REPLACE = 0] = "REPLACE", KK[KK.DELETE = 64] = "DELETE", KK[KK.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", KK[KK.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", KK[KK.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", KK[KK.CLEAR = 10] = "CLEAR", KK[KK.REVERSE = 15] = "REVERSE", KK[KK.MOVE = 32] = "MOVE", KK[KK.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", KK[KK.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(aK || (aK = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const XK = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const KK = "colyseus.symbolRegistry",
        wK = XK[KK] || (XK[KK] = Object.create(null));
      Symbol.for = function(KK) {
        return wK[KK] || (wK[KK] = Symbol(KK))
      }, Symbol.keyFor = function(KK) {
        for (const iK in wK)
          if (wK[iK] === KK) return iK
      }
    }
    const VK = Symbol.for("$refId"),
      rK = "~track",
      QK = "~encoder",
      WK = "~decoder",
      UK = "~filter",
      vK = "~getByIndex",
      sK = "~deleteByIndex",
      jK = "~resyncPrune",
      tK = Symbol.for("$changes"),
      RK = Symbol.for("$childType"),
      cK = Symbol.for("$proxyTarget"),
      PK = "~onEncodeEnd",
      uK = "~reset",
      YK = "~onDecodeEnd",
      qK = Symbol.for("$values"),
      gK = "~builder",
      IK = "~descriptors",
      LK = "~__encodeDescriptor",
      HK = "~encoders",
      hK = "~__numFields",
      NK = "~__refTypeFieldIndexes",
      bK = "~__viewFieldIndexes",
      CK = "$__fieldIndexesByViewTag",
      DK = "~__unreliableFieldIndexes",
      JK = "~__patchOnlyFieldIndexes",
      MK = "~__fullSyncSkipIndexes",
      OK = "~__fullStateOnlyFieldIndexes",
      dK = "~__streamFieldIndexes",
      fK = "~__streamPriorities";
    let eK;
    try {
      eK = new TextEncoder
    } catch (Qa) {}
    const oK = new ArrayBuffer(8),
      FK = new Int32Array(oK),
      ZK = new Float32Array(oK),
      xK = new Float64Array(oK),
      yK = new BigInt64Array(oK),
      zK = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(KK, wK) {
        for (var iK = 0, pK = 0, aK = 0, AK = KK.length; aK < AK; aK++)(iK = KK.charCodeAt(aK)) < 128 ? pK += 1 : iK < 2048 ? pK += 2 : iK < 55296 || iK >= 57344 ? pK += 3 : (aK++, pK += 4);
        return pK
      };

    function SK(KK, wK, iK) {
      for (var pK = 0, aK = 0, AK = wK.length; aK < AK; aK++)(pK = wK.charCodeAt(aK)) < 128 ? KK[iK.offset++] = pK : pK < 2048 ? (KK[iK.offset] = 192 | pK >> 6, KK[iK.offset + 1] = 128 | 63 & pK, iK.offset += 2) : pK < 55296 || pK >= 57344 ? (KK[iK.offset] = 224 | pK >> 12, KK[iK.offset + 1] = 128 | pK >> 6 & 63, KK[iK.offset + 2] = 128 | 63 & pK, iK.offset += 3) : (aK++, pK = 65536 + ((1023 & pK) << 10 | 1023 & wK.charCodeAt(aK)), KK[iK.offset] = 240 | pK >> 18, KK[iK.offset + 1] = 128 | pK >> 12 & 63, KK[iK.offset + 2] = 128 | pK >> 6 & 63, KK[iK.offset + 3] = 128 | 63 & pK, iK.offset += 4)
    }

    function mK(KK, wK, iK) {
      KK[iK.offset++] = 255 & wK
    }

    function TK(KK, wK, iK) {
      KK[iK.offset++] = 255 & wK, KK[iK.offset++] = wK >> 8 & 255
    }

    function GK(KK, wK, iK) {
      KK[iK.offset++] = 255 & wK, KK[iK.offset++] = wK >> 8 & 255
    }

    function EK(KK, wK, iK) {
      KK[iK.offset++] = 255 & wK, KK[iK.offset++] = wK >> 8 & 255, KK[iK.offset++] = wK >> 16 & 255, KK[iK.offset++] = wK >> 24 & 255
    }

    function kK(KK, wK, iK) {
      const pK = wK >> 24,
        aK = wK >> 16,
        AK = wK >> 8,
        XK = wK;
      KK[iK.offset++] = 255 & XK, KK[iK.offset++] = 255 & AK, KK[iK.offset++] = 255 & aK, KK[iK.offset++] = 255 & pK
    }

    function lK(KK, wK, iK) {
      const pK = Math.floor(wK / Math.pow(2, 32));
      kK(KK, wK >>> 0, iK), kK(KK, pK, iK)
    }

    function nK(KK, wK, iK) {
      const pK = wK / Math.pow(2, 32) | 0;
      kK(KK, wK >>> 0, iK), kK(KK, pK, iK)
    }

    function BK(KK, wK, iK) {
      ZK[0] = wK, EK(KK, FK[0], iK)
    }

    function Kw(KK, wK, iK) {
      xK[0] = wK, EK(KK, FK[0], iK), EK(KK, FK[1], iK)
    }
    const ww = {
        int8: mK,
        uint8: function(KK, wK, iK) {
          KK[iK.offset++] = 255 & wK
        },
        int16: TK,
        uint16: GK,
        int32: EK,
        uint32: kK,
        int64: lK,
        uint64: nK,
        bigint64: function(KK, wK, iK) {
          yK[0] = BigInt.asIntN(64, wK), EK(KK, FK[0], iK), EK(KK, FK[1], iK)
        },
        biguint64: function(KK, wK, iK) {
          yK[0] = BigInt.asIntN(64, wK), EK(KK, FK[0], iK), EK(KK, FK[1], iK)
        },
        float32: BK,
        float64: Kw,
        boolean: function(KK, wK, iK) {
          KK[iK.offset++] = wK ? 1 : 0
        },
        string: function(KK, wK, iK) {
          wK || (wK = "");
          let pK = zK(wK, "utf8"),
            aK = 0;
          if (pK < 32) KK[iK.offset++] = 160 | pK, aK = 1;
          else if (pK < 256) KK[iK.offset++] = 217, KK[iK.offset++] = pK, aK = 2;
          else if (pK < 65536) KK[iK.offset++] = 218, GK(KK, pK, iK), aK = 3;
          else {
            if (!(pK < 4294967296)) throw new Error("String too long");
            KK[iK.offset++] = 219, kK(KK, pK, iK), aK = 5
          }
          return SK(KK, wK, iK), aK + pK
        },
        number: function KK(wK, iK, pK) {
          return isNaN(iK) ? KK(wK, 0, pK) : isFinite(iK) ? iK !== (0 | iK) ? Math.abs(iK) <= 34028235e31 && (ZK[0] = iK, Math.abs(Math.abs(ZK[0]) - Math.abs(iK)) < 1e-4) ? (wK[pK.offset++] = 202, BK(wK, iK, pK), 5) : (wK[pK.offset++] = 203, Kw(wK, iK, pK), 9) : iK >= 0 ? iK < 128 ? (wK[pK.offset++] = 255 & iK, 1) : iK < 256 ? (wK[pK.offset++] = 204, wK[pK.offset++] = 255 & iK, 2) : iK < 65536 ? (wK[pK.offset++] = 205, GK(wK, iK, pK), 3) : iK < 4294967296 ? (wK[pK.offset++] = 206, kK(wK, iK, pK), 5) : (wK[pK.offset++] = 207, nK(wK, iK, pK), 9) : iK >= -32 ? (wK[pK.offset++] = 224 | iK + 32, 1) : iK >= -128 ? (wK[pK.offset++] = 208, mK(wK, iK, pK), 2) : iK >= -32768 ? (wK[pK.offset++] = 209, TK(wK, iK, pK), 3) : iK >= -2147483648 ? (wK[pK.offset++] = 210, EK(wK, iK, pK), 5) : (wK[pK.offset++] = 211, lK(wK, iK, pK), 9) : KK(wK, iK > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, pK)
        },
        utf8Write: SK,
        utf8Length: zK
      },
      iw = new ArrayBuffer(8),
      pw = new Int32Array(iw),
      aw = new Float32Array(iw),
      Aw = new Float64Array(iw),
      Xw = new BigUint64Array(iw),
      Vw = new BigInt64Array(iw);

    function rw(KK, wK, iK) {
      iK > KK.length - wK.offset && (iK = KK.length - wK.offset);
      for (var pK = "", aK = 0, AK = wK.offset, XK = wK.offset + iK; AK < XK; AK++) {
        var VK = KK[AK];
        if (0 !== (128 & VK))
          if (192 !== (224 & VK))
            if (224 !== (240 & VK)) {
              if (240 !== (248 & VK)) {
                console.error("decode.utf8Read(): Invalid byte " + VK + " at offset " + AK + ". Skip to end of string: " + (wK.offset + iK));
                break
              }(aK = (7 & VK) << 18 | (63 & KK[++AK]) << 12 | (63 & KK[++AK]) << 6 | 63 & KK[++AK]) >= 65536 ? (aK -= 65536, pK += String.fromCharCode(55296 + (aK >>> 10), 56320 + (1023 & aK))) : pK += String.fromCharCode(aK)
            } else pK += String.fromCharCode((15 & VK) << 12 | (63 & KK[++AK]) << 6 | 63 & KK[++AK]);
        else pK += String.fromCharCode((31 & VK) << 6 | 63 & KK[++AK]);
        else pK += String.fromCharCode(VK)
      }
      return wK.offset += iK, pK
    }

    function Qw(KK, wK) {
      return Ww(KK, wK) << 24 >> 24
    }

    function Ww(KK, wK) {
      return KK[wK.offset++]
    }

    function Uw(KK, wK) {
      return vw(KK, wK) << 16 >> 16
    }

    function vw(KK, wK) {
      return KK[wK.offset++] | KK[wK.offset++] << 8
    }

    function sw(KK, wK) {
      return KK[wK.offset++] | KK[wK.offset++] << 8 | KK[wK.offset++] << 16 | KK[wK.offset++] << 24
    }

    function jw(KK, wK) {
      return sw(KK, wK) >>> 0
    }

    function tw(KK, wK) {
      return pw[0] = sw(KK, wK), aw[0]
    }

    function Rw(KK, wK) {
      return pw[0] = sw(KK, wK), pw[1] = sw(KK, wK), Aw[0]
    }

    function Pw(KK, wK) {
      const iK = jw(KK, wK);
      return sw(KK, wK) * Math.pow(2, 32) + iK
    }

    function uw(KK, wK) {
      const iK = jw(KK, wK);
      return jw(KK, wK) * Math.pow(2, 32) + iK
    }
    const Yw = {
        utf8Read: rw,
        int8: Qw,
        uint8: Ww,
        int16: Uw,
        uint16: vw,
        int32: sw,
        uint32: jw,
        float32: tw,
        float64: Rw,
        int64: Pw,
        uint64: uw,
        bigint64: function(KK, wK) {
          return pw[0] = sw(KK, wK), pw[1] = sw(KK, wK), Vw[0]
        },
        biguint64: function(KK, wK) {
          return pw[0] = sw(KK, wK), pw[1] = sw(KK, wK), Xw[0]
        },
        boolean: function(KK, wK) {
          return Ww(KK, wK) > 0
        },
        string: function(KK, wK) {
          const iK = KK[wK.offset++];
          let pK;
          return iK < 192 ? pK = 31 & iK : 217 === iK ? pK = Ww(KK, wK) : 218 === iK ? pK = vw(KK, wK) : 219 === iK && (pK = jw(KK, wK)), rw(KK, wK, pK)
        },
        number: function(KK, wK) {
          const iK = KK[wK.offset++];
          return iK < 128 ? iK : 202 === iK ? tw(KK, wK) : 203 === iK ? Rw(KK, wK) : 204 === iK ? Ww(KK, wK) : 205 === iK ? vw(KK, wK) : 206 === iK ? jw(KK, wK) : 207 === iK ? uw(KK, wK) : 208 === iK ? Qw(KK, wK) : 209 === iK ? Uw(KK, wK) : 210 === iK ? sw(KK, wK) : 211 === iK ? Pw(KK, wK) : iK > 223 ? -1 * (255 - iK + 1) : void 0
        },
        stringCheck: function(KK, wK) {
          const iK = KK[wK.offset];
          return iK < 192 && iK > 160 || 217 === iK || 218 === iK || 219 === iK
        }
      },
      qw = {},
      gw = new Map;

    function Iw(KK, wK) {
      wK.constructor && (Object.prototype.hasOwnProperty.call(wK, "constructor") && null == wK.constructor[Symbol.metadata] && AK(wK.constructor), gw.set(wK.constructor, KK), qw[KK] = wK), wK.encode && (ww[KK] = wK.encode), wK.decode && (Yw[KK] = wK.decode)
    }

    function Lw(KK) {
      for (const wK in KK) Iw(wK, KK[wK]);
      return KK => Lp(KK)
    }
    const Hw = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function hw() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function Nw(KK) {
      return KK._stream ??= hw()
    }

    function bw(KK, wK, iK) {
      0 === wK.activeViews.size && Nw(KK).broadcastPending.add(iK)
    }

    function Cw(KK, wK, iK, pK) {
      const AK = KK._stream;
      if (void 0 === AK) return !0;
      let XK = !1;
      return AK.broadcastPending.delete(pK) ? XK = !0 : AK.sentBroadcast.delete(pK) && AK.broadcastDeletes.add(pK), wK.forEachActiveView((KK => {
        const wK = AK.pendingByView.get(KK.id);
        if (wK?.has(pK)) return wK.delete(pK), void(XK = !0);
        const VK = AK.sentByView.get(KK.id);
        if (VK?.has(pK)) {
          VK.delete(pK);
          let wK = KK.changes.get(iK);
          void 0 === wK && (wK = new Map, KK.changes.set(iK, wK)), wK.set(pK, aK.DELETE)
        }
      })), XK
    }

    function Dw(KK, wK) {
      const iK = KK._stream?.pendingByView;
      if (void 0 === iK) return !1;
      for (const [pK, aK] of iK)
        if (aK.size > 0 && void 0 !== wK.activeViews.get(pK)?.deref()) return !0;
      return !1
    }

    function Jw(KK) {
      const wK = KK._stream;
      return void 0 !== wK && (wK.broadcastPending.size > 0 || wK.broadcastDeletes.size > 0)
    }

    function Mw(KK, wK, iK) {
      const pK = Nw(KK);
      let aK = pK.pendingByView.get(wK);
      void 0 === aK && (aK = new Set, pK.pendingByView.set(wK, aK)), aK.add(iK)
    }

    function Ow(KK, wK) {
      const iK = KK._stream;
      void 0 !== iK && (iK.pendingByView.delete(wK), iK.sentByView.delete(wK), iK.priorityByView?.delete(wK))
    }
    const dw = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function fw(KK) {
      if (null == KK || "object" !== typeof KK) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: wK,
        max: iK
      } = KK;
      if ("number" !== typeof wK || "number" !== typeof iK || !(iK > wK) || !Number.isFinite(wK) || !Number.isFinite(iK)) throw new Error(`t.quantized(): require finite min < max (got min=${wK}, max=${iK}).`);
      const pK = KK.bits ?? 16;
      if (8 !== pK && 16 !== pK && 32 !== pK) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${pK}).`);
      const aK = KK.mode ?? "clamp";
      if ("clamp" !== aK && "wrap" !== aK) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(aK)}).`);
      const AK = "wrap" === aK,
        XK = Math.pow(2, pK);
      return {
        min: wK,
        max: iK,
        bits: pK,
        wrap: AK,
        wire: dw[pK],
        range: iK - wK,
        span: AK ? XK : wK === -iK ? XK - 2 : XK - 1
      }
    }

    function ew(KK) {
      return null !== KK && "object" === typeof KK && void 0 !== KK.quantized
    }

    function ow(KK, wK) {
      if (KK.wrap) {
        if (!Number.isFinite(wK)) return 0;
        const iK = KK.range;
        let pK = (wK - KK.min) % iK;
        pK < 0 && (pK += iK);
        const aK = KK.span;
        return Math.floor(pK / iK * aK + .5) % aK
      }
      if (wK !== wK) return 0;
      const iK = wK < KK.min ? KK.min : wK > KK.max ? KK.max : wK;
      return Math.floor((iK - KK.min) / KK.range * KK.span + .5)
    }

    function Fw(KK, wK) {
      return KK.min + wK / KK.span * KK.range
    }

    function Zw(KK) {
      const wK = ww[KK.wire];
      return (iK, pK, aK) => wK(iK, ow(KK, pK), aK)
    }
    class xw {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(KK) {
        const wK = Object.getPrototypeOf(KK);
        if (wK !== Mp) {
          let iK = xw.inheritedTypes.get(wK);
          iK || (iK = new Set, xw.inheritedTypes.set(wK, iK)), iK.add(KK)
        }
      }
      static cache(KK) {
        let wK = xw.cachedContexts.get(KK);
        return wK || (wK = new xw(KK), xw.cachedContexts.set(KK, wK)), wK
      }
      constructor(KK) {
        KK && this.discoverTypes(KK)
      }
      has(KK) {
        return this.schemas.has(KK)
      }
      get(KK) {
        return this.types[KK]
      }
      add(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(KK) && (this.types[wK] = KK, null == KK[Symbol.metadata] && Ew.initialize(KK), this.schemas.set(KK, wK), !0)
      }
      getTypeId(KK) {
        return this.schemas.get(KK)
      }
      discoverTypes(KK) {
        if (!this.add(KK)) return;
        xw.inheritedTypes.get(KK)?.forEach((KK => {
          this.discoverTypes(KK)
        }));
        let wK = KK;
        for (;
          (wK = Object.getPrototypeOf(wK)) && wK !== Mp && wK !== Function.prototype;) this.discoverTypes(wK);
        const iK = KK[Symbol.metadata];
        (iK[bK] || iK[dK]) && (this.hasFilters = !0);
        for (const pK in iK) {
          const KK = iK[pK].type;
          if ("string" !== typeof KK && !ew(KK))
            if ("function" === typeof KK) this.discoverTypes(KK);
            else {
              const wK = Object.values(KK)[0];
              if ("string" === typeof wK) continue;
              this.discoverTypes(wK)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function yw(KK) {
      const wK = Sw(KK);
      return wK ? {
        complexTypeKlass: qw[wK],
        childType: KK[wK]
      } : {
        complexTypeKlass: !1,
        childType: KK
      }
    }

    function zw(KK, wK) {
      const iK = mw(KK),
        pK = Sw(iK),
        aK = pK && Sw(iK[pK]);
      if (aK) throw new Error(`${wK?`${wK}: `:""}@colyseus/schema: nested collections are not supported ("${pK}" of "${aK}"). Collections can only hold primitive types or Schema classes, wrap the inner ${aK} in a Schema class.`);
      return iK
    }

    function Sw(KK) {
      return "object" === typeof KK && null !== KK ? Object.keys(KK).find((KK => void 0 !== qw[KK])) : void 0
    }

    function mw(KK) {
      if ("object" !== typeof KK || null === KK) return KK;
      if (Array.isArray(KK)) return {
        array: mw(KK[0])
      };
      const wK = function(KK) {
        const wK = Object.keys(KK),
          iK = wK.filter((KK => /\d+/.test(KK)));
        if (iK.length > 0 && iK.length === wK.length / 2 && KK[KK[iK[0]]] == iK[0]) return "number";
        if (wK.length > 0 && wK.every((wK => KK[wK] === wK))) return "string"
      }(KK);
      if (wK) return wK;
      if (ew(KK)) return "string" === typeof KK.quantized.wire ? KK : {
        quantized: fw(KK.quantized)
      };
      if (void 0 !== KK.type) return mw(KK.type);
      const iK = Sw(KK);
      return iK && (KK[iK] = mw(KK[iK])), KK
    }
    const Tw = [NK, DK, JK, MK, OK, dK, HK];

    function Gw(KK, wK, iK) {
      KK[wK] || Object.defineProperty(KK, wK, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), KK[wK].push(iK)
    }
    const Ew = {
        addField(KK, wK, iK, pK, aK) {
          if (wK >= 63) throw new Error(`Can't define field '${iK}'.\nSchema instances may only have up to 63 fields.`);
          KK[wK] = Object.assign(KK[wK] || {}, {
            type: pK,
            index: wK,
            name: iK
          }), Object.defineProperty(KK, IK, {
            value: KK[IK] || {},
            enumerable: !1,
            configurable: !0
          }), KK[IK][iK] = aK || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(KK, hK, {
            value: wK,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(KK, iK, {
            value: wK,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof KK[wK].type || ew(KK[wK].type) || (void 0 === KK[NK] && Object.defineProperty(KK, NK, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), KK[NK].push(wK));
          const AK = KK[wK].type;
          if (AK && "object" === typeof AK && void 0 !== AK.stream) {
            if (void 0 !== AK.array) throw new Error(Hw);
            KK[wK].stream = !0, KK[dK] || Object.defineProperty(KK, dK, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), KK[dK].includes(wK) || KK[dK].push(wK);
            const aK = pK?.priority;
            "function" === typeof aK && Ew.setStreamPriority(KK, iK, aK)
          }
        },
        setTag(KK, wK, iK) {
          const pK = KK[wK];
          if (KK[pK].tag = iK, KK[bK] || (Object.defineProperty(KK, bK, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(KK, CK, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), KK[bK].push(pK), iK < 0) KK[CK][iK] || (KK[CK][iK] = []), KK[CK][iK].push(pK);
          else
            for (let aK = iK; aK > 0; aK &= aK - 1) {
              const wK = aK & -aK;
              KK[CK][wK] || (KK[CK][wK] = []), KK[CK][wK].push(pK)
            }
        },
        setUnreliable(KK, wK) {
          const iK = KK[wK];
          if ("string" !== typeof KK[iK].type) throw new Error(`@unreliable cannot be applied to ref-type field "${wK}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          KK[iK].unreliable = !0, KK[DK] || Object.defineProperty(KK, DK, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), KK[DK].push(iK)
        },
        setPatchOnly(KK, wK) {
          const iK = KK[wK];
          if (KK[iK].fullStateOnly) throw new Error(`field "${wK}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          KK[iK].patchOnly = !0, Gw(KK, JK, iK), Gw(KK, MK, iK)
        },
        setDeprecated(KK, wK) {
          const iK = KK[wK];
          KK[iK].deprecated = !0, Gw(KK, MK, iK), Object.defineProperty(KK, iK, {
            value: KK[iK],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(KK, wK) {
          const iK = KK[wK];
          if (KK[iK].patchOnly) throw new Error(`field "${wK}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          KK[iK].fullStateOnly = !0, Gw(KK, OK, iK)
        },
        setStream(KK, wK) {
          const iK = KK[wK];
          KK[iK].stream = !0, KK[dK] || Object.defineProperty(KK, dK, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), KK[dK].push(iK)
        },
        setStreamPriority(KK, wK, iK) {
          const pK = KK[wK];
          KK[fK] || Object.defineProperty(KK, fK, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), KK[fK][pK] = iK
        },
        getStreamPriority: (KK, wK) => KK?.[fK]?.[wK],
        defineField(KK, wK, iK, pK, aK) {
          const AK = zw(aK, `${KK.name}.${pK}`),
            {
              complexTypeKlass: XK,
              childType: VK
            } = yw(AK);
          Ew.addField(wK, iK, pK, AK, hp(pK, iK, VK, XK)), wK[IK][pK] && Object.defineProperty(KK.prototype, pK, wK[IK][pK]), ("string" === typeof AK || ew(AK)) && (wK[HK] || Object.defineProperty(wK, HK, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), wK[HK][iK] = "string" === typeof AK ? ww[AK] : Zw(AK.quantized))
        },
        setFields(KK, wK) {
          const iK = KK.prototype.constructor;
          xw.register(iK);
          const pK = Object.getPrototypeOf(iK),
            aK = pK && pK[Symbol.metadata],
            AK = Ew.initialize(iK);
          iK[rK] || (iK[rK] = Mp[rK]), iK[QK] || (iK[QK] = Mp[QK]), iK[WK] || (iK[WK] = Mp[WK]), iK.prototype.toJSON || (iK.prototype.toJSON = Mp.prototype.toJSON);
          let XK = AK[hK] ?? (aK && aK[hK]) ?? -1;
          XK++, AK[HK] || Object.defineProperty(AK, HK, {
            value: aK?.[HK] ? [...aK[HK]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const VK in wK) {
            if (void 0 !== AK[VK]) throw new Error(`@colyseus/schema: Duplicate '${VK}' definition on '${iK.name||"(anonymous)"}'.`);
            Ew.defineField(iK, AK, XK, VK, wK[VK]), XK++
          }
          return KK
        },
        isDeprecated: (KK, wK) => !0 === KK[wK].deprecated,
        initialize(KK) {
          const wK = Object.getPrototypeOf(KK),
            iK = wK[Symbol.metadata];
          let pK = KK[Symbol.metadata] ?? Object.create(null);
          if (wK !== Mp && pK === iK && (pK = Object.create(null), iK)) {
            Object.setPrototypeOf(pK, iK), Object.defineProperty(pK, hK, {
              value: iK[hK],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== iK[bK] && (Object.defineProperty(pK, bK, {
              value: [...iK[bK]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(pK, CK, {
              value: {
                ...iK[CK]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const KK of Tw) {
              const wK = iK[KK];
              void 0 !== wK && Object.defineProperty(pK, KK, {
                value: [...wK],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(pK, IK, {
              value: {
                ...iK[IK]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(KK, Symbol.metadata, {
            value: pK,
            writable: !1,
            configurable: !0
          }), pK
        },
        isValidInstance: KK => KK.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(KK.constructor[Symbol.metadata], hK),
        getFields(KK) {
          const wK = KK[Symbol.metadata],
            iK = {};
          for (let pK = 0; pK <= wK[hK]; pK++) iK[wK[pK].name] = wK[pK].type;
          return iK
        },
        hasViewTagAtIndex: (KK, wK) => KK?.[bK]?.includes(wK),
        hasUnreliableAtIndex: (KK, wK) => KK?.[DK]?.includes(wK),
        hasPatchOnlyAtIndex: (KK, wK) => KK?.[JK]?.includes(wK),
        hasFullStateOnlyAtIndex: (KK, wK) => KK?.[OK]?.includes(wK),
        hasStreamAtIndex: (KK, wK) => KK?.[dK]?.includes(wK)
      },
      kw = (KK, wK, iK) => KK(wK, iK);
    class lw {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(KK) {
        this.ops = new Uint8Array(Math.max(KK + 1, 1))
      }
      record(KK, wK) {
        const iK = this.ops[KK];
        0 === iK ? this.ops[KK] = wK : (iK === aK.DELETE || iK === aK.ADD && wK === aK.DELETE_AND_ADD) && (this.ops[KK] = aK.DELETE_AND_ADD), KK < 32 ? this.dirtyLow |= 1 << KK : this.dirtyHigh |= 1 << KK - 32
      }
      recordDelete(KK, wK) {
        this.ops[KK] = wK, KK < 32 ? this.dirtyLow |= 1 << KK : this.dirtyHigh |= 1 << KK - 32
      }
      recordRaw(KK, wK) {
        this.record(KK, wK)
      }
      operationAt(KK) {
        const wK = this.ops[KK];
        return 0 === wK ? void 0 : wK
      }
      setOperationAt(KK, wK) {
        this.ops[KK] = wK
      }
      forEach(KK) {
        this.forEachWithCtx(KK, kw)
      }
      forEachWithCtx(KK, wK) {
        let iK = this.dirtyLow,
          pK = this.dirtyHigh;
        const aK = this.ops;
        for (; 0 !== iK;) {
          const pK = iK & -iK,
            AK = 31 - Math.clz32(pK);
          iK ^= pK, wK(KK, AK, aK[AK])
        }
        for (; 0 !== pK;) {
          const iK = pK & -pK,
            AK = 31 - Math.clz32(iK) + 32;
          pK ^= iK, wK(KK, AK, aK[AK])
        }
      }
      size() {
        return Bw(this.dirtyLow) + Bw(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class nw {
      mD = new Map;
      pureOps = [];
      record(KK, wK) {
        const iK = this.mD.get(KK);
        void 0 === iK ? this.mD.set(KK, wK) : (iK === aK.DELETE || iK === aK.ADD && wK === aK.DELETE_AND_ADD) && this.mD.set(KK, aK.DELETE_AND_ADD)
      }
      recordDelete(KK, wK) {
        this.mD.set(KK, wK)
      }
      recordRaw(KK, wK) {
        this.mD.set(KK, wK)
      }
      recordPure(KK) {
        this.pureOps.push([this.mD.size, KK])
      }
      operationAt(KK) {
        return this.mD.get(KK)
      }
      setOperationAt(KK, wK) {
        this.mD.has(KK) && this.mD.set(KK, wK)
      }
      forEach(KK) {
        this.forEachWithCtx(KK, kw)
      }
      forEachWithCtx(KK, wK) {
        const iK = this.pureOps;
        if (iK.length > 0) {
          let pK = 0,
            aK = 0;
          for (const [AK, XK] of this.mD) {
            for (; pK < iK.length && iK[pK][0] <= aK;) {
              const aK = iK[pK++][1];
              wK(KK, -aK, aK)
            }
            wK(KK, AK, XK), aK++
          }
          for (; pK < iK.length;) {
            const aK = iK[pK++][1];
            wK(KK, -aK, aK)
          }
        } else
          for (const [pK, aK] of this.mD) wK(KK, pK, aK)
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
      shift(KK) {
        const wK = new Map;
        for (const [iK, pK] of this.mD) wK.set(iK + KK, pK);
        this.mD = wK
      }
    }

    function Bw(KK) {
      return 16843009 * ((KK = (858993459 & (KK -= KK >>> 1 & 1431655765)) + (KK >>> 2 & 858993459)) + (KK >>> 4) & 252645135) >>> 24
    }

    function Ki(KK) {
      if (void 0 === KK) return 0;
      let wK = 0;
      for (let iK = 0, pK = KK.length; iK < pK; iK++) {
        const pK = KK[iK];
        pK < 32 && (wK |= 1 << pK)
      }
      return wK
    }

    function wi(KK) {
      const wK = KK.constructor;
      if (Object.prototype.hasOwnProperty.call(wK, LK)) return wK[LK];
      const iK = wK[Symbol.metadata],
        pK = Ew.isValidInstance(KK),
        aK = (iK?.[bK]?.length ?? 0) > 0,
        AK = function(KK) {
          const wK = [],
            iK = [],
            pK = [],
            aK = [],
            AK = KK?.[hK];
          if (void 0 === AK) return {
            names: wK,
            types: iK,
            tags: pK,
            encoders: aK
          };
          const XK = KK[HK];
          for (let VK = 0; VK <= AK; VK++) {
            const AK = KK[VK];
            void 0 !== AK ? (wK[VK] = AK.name, iK[VK] = AK.type, pK[VK] = AK.tag, aK[VK] = XK?.[VK]) : (wK[VK] = void 0, iK[VK] = void 0, pK[VK] = void 0, aK[VK] = void 0)
          }
          return {
            names: wK,
            types: iK,
            tags: pK,
            encoders: aK
          }
        }(iK),
        XK = pK && !aK ? void 0 : wK[UK],
        VK = {
          encoder: wK[QK],
          filter: XK,
          metadata: iK,
          isSchema: pK,
          filterBitmask: pK ? Ki(iK?.[bK]) : 0,
          hasAnyFullStateOnly: (iK?.[OK]?.length ?? 0) > 0,
          hasAnyUnreliable: (iK?.[DK]?.length ?? 0) > 0,
          hasAnyStream: (iK?.[dK]?.length ?? 0) > 0,
          hasAnyView: aK,
          fullStateOnlyBitmask: Ki(iK?.[OK]),
          unreliableBitmask: Ki(iK?.[DK]),
          streamBitmask: Ki(iK?.[dK]),
          names: AK.names,
          types: AK.types,
          tags: AK.tags,
          encoders: AK.encoders
        };
      return Object.defineProperty(wK, LK, {
        value: VK,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), VK
    }

    function ii(KK, wK) {
      if (void 0 !== KK.parentRef && wK(KK.parentRef, KK._parentIndex)) return !0;
      for (let iK = KK.extraParents; void 0 !== iK; iK = iK.next)
        if (wK(iK.ref, iK.index)) return !0;
      return !1
    }
    const ai = (KK, wK) => {
        KK.isFieldUnreliable(wK) ? KK.ensureUnreliableRecorder().record(wK, aK.ADD) : KK.record(wK, aK.ADD)
      },
      Ai = (KK, wK) => KK(wK);

    function Xi(KK, wK, iK) {
      const pK = KK.refTarget;
      if (void 0 !== pK[RK]) {
        if (KK.isPatchOnly) return;
        if (Array.isArray(pK.items)) {
          const KK = pK.items;
          for (let pK = 0, aK = KK.length; pK < aK; pK++) void 0 !== KK[pK] && iK(wK, pK)
        } else if (void 0 !== pK.journal)
          for (const [KK, aK] of pK.journal.keyByIndex) pK.$items.has(aK) && iK(wK, KK);
        else if (void 0 !== pK.$items)
          for (const KK of pK.$items.keys()) iK(wK, KK)
      } else {
        const aK = KK.metadata;
        if (!aK) return;
        const AK = aK[hK] ?? -1,
          XK = aK[MK],
          VK = KK.encDescriptor.names;
        for (let KK = 0; KK <= AK; KK++) {
          const aK = VK[KK];
          if (void 0 === aK) continue;
          if (XK && XK.includes(KK)) continue;
          const AK = pK[aK];
          void 0 !== AK && null !== AK && iK(wK, KK)
        }
      }
    }

    function Vi(KK, wK, iK, pK) {
      ! function(KK, wK, iK) {
        if (!wK) return;
        const pK = wK[tK],
          aK = !pK._isSchema;
        let AK;
        aK ? (wK = pK.parent, iK = pK.parentIndex, AK = wK?.[tK].metadata) : AK = pK.metadata;
        const XK = (AK?.[JK]?.includes(iK) ? Ni : 0) | (AK?.[OK]?.includes(iK) ? bi : 0),
          VK = pK.flags & Ji | XK,
          rK = KK.flags;
        KK.flags = rK | VK;
        VK & ~rK & bi && (KK.reset(), KK.unreliableRecorder?.reset());
        const QK = KK.root?.types;
        if (!QK?.hasFilters) return;
        const WK = AK?.[bK]?.includes(iK) ?? !1,
          UK = AK?.[dK]?.includes(iK) ?? !1,
          vK = pK.isFiltered || WK || UK;
        if (KK.isFiltered = vK, UK && !aK) {
          KK.isStreamCollection = !0;
          const wK = Nw(KK.ref);
          if (void 0 === wK.priority) {
            const KK = Ew.getStreamPriority(AK, iK);
            void 0 !== KK && (wK.priority = KK)
          }
          KK.root?.registerStream(KK.ref)
        }
        if (vK) {
          const wK = Qi(KK);
          KK.isVisibilitySharedWithParent = pK.isFiltered && wK && !UK && (!WK || aK && AK[iK].tag !== cp)
        }
      }(KK, wK, iK), KK.isFullStateOnly || (KK.has() && KK.root?.enqueueChangeTree(KK), KK.unreliableRecorder?.has() && KK.root?.enqueueUnreliable(KK), KK.has() || KK.unreliableRecorder?.has() || KK.root?.enqueueChangeTree(KK))
    }

    function ri(KK) {
      const wK = KK.pendingFilterRefresh;
      for (let iK = 0; iK < wK.length; iK++) {
        const KK = wK[iK];
        0 !== (KK.flags & Di) && Wi(KK)
      }
      wK.length = 0
    }

    function Qi(KK) {
      return KK._isSchema || "string" !== typeof KK.refTarget[RK]
    }

    function Wi(KK) {
      KK.flags &= ~Di;
      const wK = KK.root;
      if (void 0 === wK || void 0 === KK.parentRef) return;
      const iK = Qi(KK);
      let pK = ti(KK, KK.parentRef, KK._parentIndex, iK);
      for (let AK = KK.extraParents; void 0 !== AK && pK !== ji; AK = AK.next) pK |= ti(KK, AK.ref, AK.index, iK);
      if (0 === pK) return;
      KK.isVisibilitySharedWithParent = 0 !== (pK & si);
      const aK = 0 === (pK & vi);
      aK !== KK.isFiltered && (KK.isFiltered = aK, aK || KK.isFullStateOnly || (KK.forEachLiveWithCtx(KK, ai), KK.has() && wK.enqueueChangeTree(KK), KK.unreliableRecorder?.has() && wK.enqueueUnreliable(KK)), KK.forEachChildWithCtx(KK, Ri))
    }
    const Ui = 1,
      vi = 2,
      si = 4,
      ji = Ui | vi | si;

    function ti(KK, wK, iK, pK) {
      const aK = wK[tK];
      if (aK.root !== KK.root || ! function(KK, wK, iK) {
          const pK = wK.refTarget;
          if (wK.isArray) {
            const wK = pK.items,
              aK = wK[iK];
            if (void 0 !== aK && aK[tK] === KK) return !0;
            for (let iK = 0, pK = wK.length; iK < pK; iK++) {
              const pK = wK[iK];
              if (void 0 !== pK && pK[tK] === KK) return !0
            }
            return !1
          }
          const aK = wK.getValue(iK);
          return void 0 !== aK && aK[tK] === KK
        }(KK, aK, iK)) return 0;
      aK.flags & Di && Wi(aK);
      let AK = Ui;
      if (aK._isSchema) {
        void 0 !== aK.encDescriptor.tags[iK] || aK.isFieldStream(iK) || (aK.isFiltered ? pK && (AK |= si) : AK |= vi)
      } else if (aK.isFiltered) {
        if (pK && !aK.isStreamCollection) {
          const KK = aK.parent?.[tK];
          (KK?._isSchema ? KK.encDescriptor.tags[aK.parentIndex] : void 0) !== cp && (AK |= si)
        }
      } else AK |= vi;
      return AK
    }
    const Ri = (KK, wK, iK) => {
      Wi(wK)
    };

    function ci(KK, wK, iK, pK) {
      if (KK.addParent(wK, pK), !iK) return;
      const aK = iK.add(KK);
      iK !== KK.root && (KK.root = iK, Vi(KK, wK, pK));
      const AK = wK?.[tK];
      if (void 0 !== AK && void 0 !== AK.subscribedViews && void 0 !== wK[RK] && function(KK, wK, iK, pK) {
          const aK = KK.subscribedViews;
          if (void 0 === aK) return;
          const AK = KK.isStreamCollection,
            XK = AK ? KK.ref : void 0,
            VK = AK ? void 0 : iK[tK];
          for (let rK = 0, QK = aK.length; rK < QK; rK++) {
            let KK = aK[rK];
            for (; 0 !== KK;) {
              const iK = KK & -KK;
              KK ^= iK;
              const QK = 32 * rK + (31 - Math.clz32(iK)),
                WK = pK.activeViews.get(QK),
                UK = WK?.deref();
              void 0 !== UK ? AK ? Mw(XK, QK, wK) : void 0 !== VK && UK.markVisible(VK) : aK[rK] &= ~iK
            }
          }
        }(AK, pK, KK.ref, iK), aK) {
        let wK = qi[gi];
        void 0 === wK && (wK = {
          parentRef: void 0,
          root: void 0
        }, qi[gi] = wK), wK.parentRef = KK.ref, wK.root = iK, gi++, ui(KK, wK, Ii), gi--
      }
    }

    function Pi(KK, wK, iK) {
      KK(wK, iK)
    }

    function ui(KK, wK, iK) {
      const pK = KK.refTarget;
      if (pK[RK]) {
        if ("string" !== typeof pK[RK]) {
          const KK = pK.items;
          if (void 0 !== KK)
            for (let pK = 0, aK = KK.length; pK < aK; pK++) {
              const aK = KK[pK];
              aK && iK(wK, aK[tK], pK)
            } else {
              const KK = pK.$items,
                aK = pK._collectionIndexes;
              for (const pK of KK.keys()) {
                const AK = KK.get(pK);
                AK && iK(wK, AK[tK], aK?.[pK] ?? pK)
              }
            }
        }
      } else {
        const aK = KK.metadata,
          AK = aK?.[NK];
        if (!AK) return;
        const XK = KK.encDescriptor.names;
        for (let KK = 0, VK = AK.length; KK < VK; KK++) {
          const aK = AK[KK],
            VK = pK[XK[aK]];
          VK && iK(wK, VK[tK], aK)
        }
      }
    }

    function Yi(KK, wK, iK) {
      wK.root !== KK ? wK.setRoot(KK) : KK.add(wK)
    }
    const qi = [];
    let gi = 0;

    function Ii(KK, wK, iK) {
      if (wK.root === KK.root) return KK.root.add(wK), void KK.root.moveNextToParent(wK);
      wK.setParent(KK.parentRef, KK.root, iK)
    }

    function Li(KK, wK, iK) {
      const pK = (3 & iK) << 3;
      return iK < 4 ? KK >>> pK & 255 : wK >>> pK & 255
    }
    const Hi = (KK, wK, iK) => KK(wK, iK);
    const Ni = 16,
      bi = 32,
      Ci = 128,
      Di = 256,
      Ji = Ni | bi;
    class Mi {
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
      set isFiltered(KK) {
        this.flags = KK ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(KK) {
        this.flags = KK ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(KK) {
        this.flags = KK ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(KK) {
        this.flags = KK ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & Ni)
      }
      set isPatchOnly(KK) {
        this.flags = KK ? this.flags | Ni : this.flags & ~Ni
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & bi)
      }
      set isFullStateOnly(KK) {
        this.flags = KK ? this.flags | bi : this.flags & ~bi
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(KK) {
        this.flags = KK ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & Ci)
      }
      set needsRestage(KK) {
        this.flags = KK ? this.flags | Ci : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new lw(this.metadata?.[hK] ?? 0) : new nw), this.unreliableRecorder
      }
      isFieldUnreliable(KK) {
        const wK = this.encDescriptor;
        return !!wK.hasAnyUnreliable && (KK < 32 ? 0 !== (wK.unreliableBitmask & 1 << KK) : Ew.hasUnreliableAtIndex(this.metadata, KK))
      }
      isFieldFullStateOnly(KK) {
        if (this.isFullStateOnly) return !0;
        const wK = this.encDescriptor;
        return !!wK.hasAnyFullStateOnly && (KK < 32 ? 0 !== (wK.fullStateOnlyBitmask & 1 << KK) : Ew.hasFullStateOnlyAtIndex(this.metadata, KK))
      }
      isFieldStream(KK) {
        const wK = this.encDescriptor;
        return !!wK.hasAnyStream && (KK < 32 ? 0 !== (wK.streamBitmask & 1 << KK) : Ew.hasStreamAtIndex(this.metadata, KK))
      }
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KK;
        this.ref = KK, this.refTarget = wK;
        const iK = wi(KK);
        this.encDescriptor = iK, this.metadata = iK.metadata;
        const pK = iK.isSchema;
        if (this._isSchema = pK, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, pK) {
          const KK = this.metadata?.[hK] ?? 0;
          KK > 7 && (this.ops = new Uint8Array(KK + 1))
        } else this.collDirty = new Map
      }
      _opAt(KK) {
        const wK = this.ops;
        if (void 0 !== wK) return wK[KK];
        const iK = (3 & KK) << 3;
        return KK < 4 ? this.opsLow >>> iK & 255 : this.opsHigh >>> iK & 255
      }
      _opPut(KK, wK) {
        const iK = this.ops;
        if (void 0 !== iK) return void(iK[KK] = wK);
        const pK = (3 & KK) << 3,
          aK = ~(255 << pK);
        KK < 4 ? this.opsLow = this.opsLow & aK | wK << pK : this.opsHigh = this.opsHigh & aK | wK << pK
      }
      _markDirty(KK) {
        KK < 32 ? this.dirtyLow |= 1 << KK : this.dirtyHigh |= 1 << KK - 32
      }
      record(KK, wK) {
        if (this._isSchema) {
          const iK = this._opAt(KK);
          0 === iK ? this._opPut(KK, wK) : (iK === aK.DELETE || iK === aK.ADD && wK === aK.DELETE_AND_ADD) && this._opPut(KK, aK.DELETE_AND_ADD), this._markDirty(KK)
        } else {
          const iK = this.collDirty,
            pK = iK.get(KK);
          let AK;
          AK = void 0 === pK ? wK : pK === aK.DELETE || pK === aK.ADD && wK === aK.DELETE_AND_ADD ? aK.DELETE_AND_ADD : pK, iK.set(KK, AK)
        }
      }
      recordDelete(KK, wK) {
        this._isSchema ? (this._opPut(KK, wK), this._markDirty(KK)) : this.collDirty.set(KK, wK)
      }
      recordRaw(KK, wK) {
        this._isSchema ? (this._opPut(KK, wK), this._markDirty(KK)) : this.collDirty.set(KK, wK)
      }
      recordPure(KK) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, KK])
      }
      operationAt(KK) {
        if (this._isSchema) {
          const wK = this._opAt(KK);
          return 0 === wK ? void 0 : wK
        }
        return this.collDirty.get(KK)
      }
      setOperationAt(KK, wK) {
        if (this._isSchema) this._opPut(KK, wK);
        else {
          const iK = this.collDirty;
          iK.has(KK) && iK.set(KK, wK)
        }
      }
      forEach(KK) {
        this.forEachWithCtx(KK, Hi)
      }
      forEachWithCtx(KK, wK) {
        if (this._isSchema) {
          let iK = this.dirtyLow,
            pK = this.dirtyHigh;
          const aK = this.ops;
          if (void 0 !== aK) {
            for (; 0 !== iK;) {
              const pK = iK & -iK,
                AK = 31 - Math.clz32(pK);
              iK ^= pK, wK(KK, AK, aK[AK])
            }
            for (; 0 !== pK;) {
              const iK = pK & -pK,
                AK = 31 - Math.clz32(iK) + 32;
              pK ^= iK, wK(KK, AK, aK[AK])
            }
          } else {
            const pK = this.opsLow,
              aK = this.opsHigh;
            for (; 0 !== iK;) {
              const AK = iK & -iK,
                XK = 31 - Math.clz32(AK);
              iK ^= AK, wK(KK, XK, Li(pK, aK, XK))
            }
          }
          return
        }
        const iK = this.collDirty,
          pK = this.collPureOps;
        if (void 0 !== pK && pK.length > 0) {
          let aK = 0,
            AK = 0;
          for (const [XK, VK] of iK) {
            for (; aK < pK.length && pK[aK][0] <= AK;) {
              const iK = pK[aK++][1];
              wK(KK, -iK, iK)
            }
            wK(KK, XK, VK), AK++
          }
          for (; aK < pK.length;) {
            const iK = pK[aK++][1];
            wK(KK, -iK, iK)
          }
        } else
          for (const [aK, AK] of iK) wK(KK, aK, AK)
      }
      size() {
        return this._isSchema ? Bw(this.dirtyLow) + Bw(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(KK, wK) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const iK = this.collDirty,
          pK = new Map,
          AK = !this.paused && !this.isFullStateOnly;
        if (KK > 0)
          for (const [aK, XK] of iK) aK < KK && pK.set(aK, XK);
        if (AK)
          for (let XK = 0; XK < wK; XK++) pK.set(KK + XK, aK.ADD);
        for (const [aK, XK] of iK) aK >= KK && pK.set(aK + wK, XK);
        this.collDirty = pK, AK && this.root?.enqueueChangeTree(this)
      }
      removeAt(KK, wK) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const iK = this.collDirty,
          pK = KK + wK;
        let aK = !1;
        for (const XK of iK.keys())
          if (XK >= pK) {
            aK = !0;
            break
          } if (!aK) {
          for (let wK = KK; wK < pK; wK++) iK.delete(wK);
          return
        }
        const AK = new Map;
        for (const [XK, VK] of iK) XK < KK ? AK.set(XK, VK) : XK >= pK && AK.set(XK - wK, VK);
        this.collDirty = AK
      }
      unshift(KK) {
        this.insertAt(0, KK)
      }
      setRoot(KK) {
        ! function(KK, wK) {
          KK.root = wK;
          const iK = wK.add(KK);
          Vi(KK, KK.parent, KK.parentIndex), iK && ui(KK, wK, Yi)
        }(this, KK)
      }
      setParent(KK, wK, iK) {
        ci(this, KK, wK, iK)
      }
      forEachChild(KK) {
        ui(this, KK, Pi)
      }
      forEachChildWithCtx(KK, wK) {
        ui(this, KK, wK)
      }
      forEachLive(KK) {
        Xi(this, KK, Ai)
      }
      forEachLiveWithCtx(KK, wK) {
        Xi(this, KK, wK)
      }
      operation(KK) {
        this.paused || this.isFullStateOnly || (this.recordPure(KK), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(KK, wK, iK) {
        if (!this.paused && !this.isFieldFullStateOnly(KK)) {
          if (this.isFieldUnreliable(KK) && !this.isNew) {
            const pK = this.ensureUnreliableRecorder();
            return iK ? pK.recordRaw(KK, wK) : pK.record(KK, wK), void this.root?.enqueueUnreliable(this)
          }
          iK ? this.recordRaw(KK, wK) : this.record(KK, wK), this.root?.enqueueChangeTree(this)
        }
      }
      change(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aK.ADD;
        this._routeAndRecord(KK, wK, !1)
      }
      indexedOperation(KK, wK) {
        this._routeAndRecord(KK, wK, !0)
      }
      getChange(KK) {
        return this.operationAt(KK)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(KK) {
        const wK = this.paused;
        this.paused = !0;
        try {
          return KK()
        } finally {
          this.paused = wK
        }
      }
      markDirty(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aK.ADD;
        const iK = this.paused;
        this.paused = !1;
        try {
          this.change(KK, wK)
        } finally {
          this.paused = iK
        }
      }
      getValue(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[vK](KK, wK)
      }
      delete(KK, wK) {
        if (void 0 === KK) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${KK}'`)
          } catch (Qa) {
            console.warn(Qa)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(KK)) return this.getValue(KK);
        const iK = this.isFieldUnreliable(KK) && !this.isNew;
        iK ? this.ensureUnreliableRecorder().recordDelete(KK, wK ?? aK.DELETE) : this.recordDelete(KK, wK ?? aK.DELETE);
        const pK = this.getValue(KK);
        return pK && pK[tK] && this.root?.remove(pK[tK]), iK ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), pK
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[PK]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[PK]?.()
      }
      discard() {
        this._isSchema || this.refTarget[PK]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const KK = KK => {
          if (KK < 0) return;
          const wK = this.getValue(KK);
          wK && wK[tK] && wK[tK].discardAll()
        };
        this.forEach(KK), this.unreliableRecorder?.forEach(KK), this.discard()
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
      addParent(KK, wK) {
        ! function(KK, wK, iK) {
          if (KK.parentRef) {
            if (KK.parentRef[tK] === wK[tK]) return void(KK._parentIndex = iK);
            if (ii(KK, ((KK, iK) => KK[tK] === wK[tK]))) return void(KK._parentIndex = iK)
          }
          void 0 === KK.parentRef ? (KK.parentRef = wK, KK._parentIndex = iK) : (KK.extraParents = {
            ref: KK.parentRef,
            index: KK._parentIndex,
            next: KK.extraParents
          }, KK.parentRef = wK, KK._parentIndex = iK)
        }(this, KK, wK)
      }
      setParentIndex(KK, wK) {
        ! function(KK, wK, iK) {
          if (void 0 !== KK.extraParents)
            if (KK.parentRef[tK] !== wK[tK]) {
              for (let pK = KK.extraParents; void 0 !== pK; pK = pK.next)
                if (pK.ref[tK] === wK[tK]) return void(pK.index = iK)
            } else KK._parentIndex = iK;
          else KK._parentIndex = iK
        }(this, KK, wK)
      }
      removeParent() {
        return function(KK, wK) {
          if (KK.parentRef && KK.parentRef[tK] === wK[tK]) return KK.extraParents ? (KK.parentRef = KK.extraParents.ref, KK._parentIndex = KK.extraParents.index, KK.extraParents = KK.extraParents.next) : (KK.parentRef = void 0, KK._parentIndex = void 0), !0;
          let iK = KK.extraParents,
            pK = null;
          for (; iK;) {
            if (iK.ref[tK] === wK[tK]) return pK ? pK.next = iK.next : KK.extraParents = iK.next, !0;
            pK = iK, iK = iK.next
          }
          return void 0 === KK.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(KK) {
        return function(KK, wK) {
          if (void 0 !== KK.parentRef && wK(KK.parentRef, KK._parentIndex)) return {
            ref: KK.parentRef,
            index: KK._parentIndex
          };
          for (let iK = KK.extraParents; void 0 !== iK; iK = iK.next)
            if (wK(iK.ref, iK.index)) return {
              ref: iK.ref,
              index: iK.index
            }
        }(this, KK)
      }
      hasParent(KK) {
        return ii(this, KK)
      }
      indexInParent(KK) {
        return function(KK, wK) {
          if (KK.parentRef && KK.parentRef[tK] === wK[tK]) return KK._parentIndex;
          for (let iK = KK.extraParents; void 0 !== iK; iK = iK.next)
            if (iK.ref[tK] === wK[tK]) return iK.index
        }(this, KK)
      }
      getAllParents() {
        return function(KK) {
          const wK = [];
          KK.parentRef && wK.push({
            ref: KK.parentRef,
            index: KK._parentIndex
          });
          let iK = KK.extraParents;
          for (; iK;) wK.push({
            ref: iK.ref,
            index: iK.index
          }), iK = iK.next;
          return wK
        }(this)
      }
    }
    class Oi {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(KK) {
        this.ref = KK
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
      untracked(KK) {
        return KK()
      }
      markDirty() {}
      forEachChild(KK) {
        const wK = this.ref;
        if (wK[RK]) {
          if ("string" !== typeof wK[RK])
            for (const [iK, pK] of wK.entries()) pK && KK(pK[tK], wK._collectionIndexes?.[iK] ?? iK);
          return
        }
        const iK = wK.constructor,
          pK = iK?.[Symbol.metadata];
        if (!pK) return;
        const aK = pK[NK] ?? [];
        for (let AK = 0; AK < aK.length; AK++) {
          const iK = aK[AK],
            XK = wK[pK[iK].name];
          XK && KK(XK[tK], iK)
        }
      }
      forEachChildWithCtx(KK, wK) {
        this.forEachChild(((iK, pK) => wK(KK, iK, pK)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function di(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KK;
      var iK;
      Object.defineProperty(KK, tK, {
        value: (iK = wK, new Oi(iK)),
        enumerable: !1,
        writable: !0
      })
    }

    function fi(KK, wK, iK, pK, AK, XK, rK) {
      void 0 !== rK ? rK(wK, pK, XK) : "string" === typeof iK ? ww[iK]?.(wK, pK, XK) : null != iK[Symbol.metadata] ? (ww.number(wK, pK[VK], XK), (AK & aK.ADD) === aK.ADD && KK.tryEncodeTypeId(wK, iK, pK.constructor, XK)) : ww.number(wK, pK[VK], XK)
    }
    const ei = function(KK, wK, iK, pK, AK, XK, VK, rK) {
        if (wK[XK.offset++] = 255 & (pK | AK), AK === aK.DELETE) return;
        const QK = iK.encDescriptor,
          WK = iK.ref,
          UK = WK[qK][pK] ?? WK[QK.names[pK]];
        fi(KK, wK, QK.types[pK], UK, AK, XK, QK.encoders[pK])
      },
      oi = function(KK, wK, iK, pK, AK, XK) {
        if (wK[XK.offset++] = 255 & AK, ww.number(wK, pK, XK), AK === aK.DELETE) return;
        const VK = iK.ref;
        if ((AK & aK.ADD) === aK.ADD) {
          const KK = VK.$indexes.get(pK);
          ww.string(wK, KK, XK)
        }
        fi(KK, wK, VK[RK], VK[vK](pK), AK, XK)
      },
      Fi = function(KK, wK, iK, pK, AK, XK) {
        if (wK[XK.offset++] = 255 & AK, ww.number(wK, pK, XK), AK === aK.DELETE) return;
        const VK = iK.ref;
        fi(KK, wK, VK[RK], VK[vK](pK), AK, XK)
      },
      Zi = function(KK, wK, iK, pK, AK, XK) {
        const VK = iK.ref;
        (AK & aK.ADD) === aK.ADD && "function" === typeof VK.set ? oi(KK, wK, iK, pK, AK, XK) : Fi(KK, wK, iK, pK, AK, XK)
      },
      xi = function(KK, wK, iK, pK, AK, XK, rK, QK) {
        const WK = iK.refTarget,
          UK = WK[RK],
          sK = "string" !== typeof UK;
        let jK;
        if (QK && iK.isFiltered && sK) {
          const KK = WK.tmpItems[pK];
          if (!KK) return;
          if (jK = KK[VK], AK === aK.DELETE) AK = aK.DELETE_BY_REFID;
          else if ((AK & aK.ADD) === aK.ADD) AK = aK.ADD_BY_REFID;
          else if ((AK & aK.MOVE) === aK.MOVE) return
        } else if (AK === aK.DELETE && sK) {
          const KK = WK.tmpItems[pK];
          if (!KK) return;
          jK = KK[VK], AK = aK.DELETE_BY_REFID
        } else jK = pK;
        if (wK[XK.offset++] = 255 & AK, ww.number(wK, jK, XK), AK === aK.DELETE || AK === aK.DELETE_BY_REFID) return;
        fi(KK, wK, UK, WK[vK](pK, rK), AK, XK)
      };

    function yi(KK, wK, iK, pK, AK, XK, rK) {
      const QK = KK.resyncVisited;
      let WK = QK.get(KK.currentRefId);
      if (void 0 === WK && QK.set(KK.currentRefId, WK = new Set), WK.add(pK), void 0 !== AK && iK === aK.ADD && AK !== XK) {
        const iK = AK[VK];
        void 0 !== iK && (KK.root.removeRef(iK), rK?.push({
          ref: wK,
          refId: KK.currentRefId,
          op: aK.DELETE,
          dynamicIndex: pK,
          value: void 0,
          previousValue: AK
        }))
      }
    }

    function zi(KK, wK, iK, pK) {
      const aK = wK[VK];
      if (void 0 === aK || iK.has(aK)) return;
      iK.add(aK);
      const AK = wK.constructor[Symbol.metadata],
        XK = AK?.[NK];
      if (void 0 === XK) return;
      const rK = AK[JK];
      for (let VK = 0; VK < XK.length; VK++) {
        const aK = XK[VK];
        if (void 0 !== rK && rK.includes(aK)) continue;
        const QK = AK[aK],
          WK = wK[QK.name];
        WK && (Mp.is(QK.type) ? zi(KK, WK, iK, pK) : Si(KK, WK, iK, pK))
      }
    }

    function Si(KK, wK, iK, pK) {
      const AK = wK[cK] ?? wK,
        XK = AK[VK];
      if (void 0 === XK || iK.has(XK)) return;
      iK.add(XK);
      const rK = KK.resyncVisited.get(XK);
      if (void 0 === rK) return;
      const QK = KK.root;
      AK[jK](rK, ((KK, iK) => {
        pK?.push({
          ref: wK,
          refId: XK,
          op: aK.DELETE,
          dynamicIndex: iK,
          value: void 0,
          previousValue: KK
        });
        const AK = KK?.[VK];
        void 0 !== AK && QK.removeRef(AK)
      }), (wK => {
        Mp.isSchema(wK) && zi(KK, wK, iK, pK)
      }))
    }
    const mi = 1,
      Ti = 2,
      Gi = 3,
      Ei = 4,
      ki = 5;

    function li(KK, wK, iK, pK, AK, XK, rK, QK, WK) {
      const UK = KK.root;
      let vK;
      if ((wK & aK.DELETE) === aK.DELETE) {
        const KK = AK?.[VK];
        void 0 !== KK && UK.removeRef(KK), wK !== aK.DELETE_AND_ADD && iK[sK](pK), vK = void 0
      }
      if (wK === aK.DELETE);
      else if ("string" === typeof XK) vK = Yw[XK](rK, QK);
      else if (ew(XK)) vK = function(KK, wK, iK) {
        return Fw(KK, (0, Yw[KK.wire])(wK, iK))
      }(XK.quantized, rK, QK);
      else if (Mp.is(XK)) {
        const iK = Yw.number(rK, QK);
        if (vK = UK.refs.get(iK), (wK & aK.ADD) === aK.ADD) {
          const pK = KK.getInstanceType(rK, QK, XK);
          vK || (vK = KK.createInstanceOfType(pK)), UK.addRef(iK, vK, vK !== AK || wK === aK.DELETE_AND_ADD && vK === AK)
        }
      } else {
        const iK = (jK = Object.keys(XK)[0], qw[jK]),
          pK = Yw.number(rK, QK);
        null !== KK.resyncVisited && function(KK, wK) {
          const iK = KK.resyncVisited;
          iK.has(wK) || iK.set(wK, new Set)
        }(KK, pK);
        const sK = UK.refs.has(pK) ? AK || UK.refs.get(pK) : iK.constructor.initializeForDecoder();
        if (vK = sK.clone(!0), vK[RK] = Object.values(XK)[0], AK) {
          let KK = AK[VK];
          if (void 0 !== KK && pK !== KK) {
            (wK & aK.DELETE) !== aK.DELETE && UK.removeRef(KK);
            const iK = AK.entries();
            let pK;
            for (;
              (pK = iK.next()) && !pK.done;) {
              const [wK, iK] = pK.value;
              "object" === typeof iK && (KK = iK[VK]), WK?.push({
                ref: AK,
                refId: KK,
                op: aK.DELETE,
                field: wK,
                value: void 0,
                previousValue: iK
              })
            }
          }
        }
        UK.addRef(pK, vK, sK !== AK || wK === aK.DELETE_AND_ADD && sK === AK)
      }
      var jK;
      return vK
    }
    const ni = function(KK, wK, iK, pK, aK) {
        const AK = wK[iK.offset++],
          XK = pK.constructor[Symbol.metadata],
          VK = AK >> 6 << 6,
          rK = AK % (VK || 255),
          QK = XK[rK];
        if (void 0 === QK) return console.warn("@colyseus/schema: field not defined at", {
          index: rK,
          ref: pK.constructor.name,
          metadata: XK
        }), -1;
        const WK = !0 === QK.deprecated,
          UK = WK ? void 0 : pK[vK](rK),
          sK = li(KK, VK, pK, rK, UK, QK.type, wK, iK, aK);
        WK || (null !== sK && void 0 !== sK && (pK[QK.name] = sK), UK !== sK && aK?.push({
          ref: pK,
          refId: KK.currentRefId,
          op: VK,
          field: QK.name,
          value: sK,
          previousValue: UK
        }))
      },
      Bi = function(KK, wK, iK, pK, AK) {
        const XK = pK[cK] ?? pK,
          VK = wK[iK.offset++];
        if (VK === aK.CLEAR) return KK.removeChildRefs(XK, AK), void XK.clear();
        const rK = Yw.number(wK, iK),
          QK = XK[RK],
          WK = XK.constructor.COLLECTION_KIND;
        let UK;
        (VK & aK.ADD) === aK.ADD ? WK === mi ? (UK = Yw.string(wK, iK), XK.setIndex(rK, UK)) : UK = rK : UK = XK.getIndex(rK);
        const sK = XK[vK](rK),
          jK = li(KK, VK, pK, rK, sK, QK, wK, iK, AK);
        if (null !== KK.resyncVisited && yi(KK, pK, VK, UK, sK, jK, AK), null !== jK && void 0 !== jK) switch (WK) {
          case mi:
            XK.$items.set(UK, jK);
            break;
          case Ti:
            XK.$setAt(rK, jK, null !== KK.resyncVisited && VK === aK.ADD ? aK.REPLACE : VK);
            break;
          case Gi:
          case Ei:
          case ki:
            XK.$items.has(rK) || (XK.$items.set(rK, jK), "number" === typeof XK.$refId && rK >= XK.$refId && (XK.$refId = rK + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${XK.constructor?.name} \u2014 item at index ${rK} was not stored.`)
        }
        sK !== jK && AK?.push({
          ref: pK,
          refId: KK.currentRefId,
          op: VK,
          dynamicIndex: UK,
          value: jK,
          previousValue: sK
        })
      },
      Kp = function(KK, wK, iK, pK, AK) {
        const XK = pK[cK] ?? pK;
        let VK, rK = wK[iK.offset++];
        if (rK === aK.CLEAR) return KK.removeChildRefs(XK, AK), void XK.clear();
        if (rK === aK.REVERSE) return void XK.items.reverse();
        if (rK === aK.DELETE_BY_REFID) {
          const rK = Yw.number(wK, iK),
            QK = KK.root.refs.get(rK);
          if (void 0 === QK) return;
          if (KK.root.removeRef(rK), VK = XK.findIndex((KK => KK === QK)), -1 === VK) return;
          return XK[sK](VK), void AK?.push({
            ref: pK,
            refId: KK.currentRefId,
            op: aK.DELETE,
            dynamicIndex: VK,
            value: void 0,
            previousValue: QK
          })
        }
        if (rK === aK.ADD_BY_REFID) {
          const pK = Yw.number(wK, iK),
            aK = KK.root.refs.get(pK);
          aK && (VK = XK.findIndex((KK => KK === aK))), -1 !== VK && void 0 !== VK || (VK = XK.length)
        } else VK = Yw.number(wK, iK);
        const QK = XK[RK];
        let WK = VK;
        const UK = XK.items[VK],
          vK = li(KK, rK, pK, VK, UK, QK, wK, iK, AK);
        null !== KK.resyncVisited && yi(KK, pK, rK, VK, UK, vK, AK), null !== vK && void 0 !== vK && vK !== UK && XK.$setAt(VK, vK, null !== KK.resyncVisited && rK === aK.ADD ? aK.REPLACE : rK), UK !== vK && AK?.push({
          ref: pK,
          refId: KK.currentRefId,
          op: rK,
          dynamicIndex: WK,
          value: vK,
          previousValue: UK
        })
      };
    class wp extends Error {}

    function ip(KK, wK, iK, pK) {
      if (!(KK instanceof wK)) throw new wp(`a '${wK.name}' was expected, but '${KK&&KK.constructor.name}' was provided in ${iK.constructor.name}#${pK}`)
    }
    const pp = (KK, wK) => {
        const iK = KK.toString(),
          pK = wK.toString();
        return iK < pK ? -1 : iK > pK ? 1 : 0
      },
      ap = {
        get: (KK, wK) => "symbol" === typeof wK || isNaN(wK) ? Reflect.get(KK, wK) : KK.items[wK],
        set: (KK, wK, iK) => {
          if ("symbol" !== typeof wK && !isNaN(wK)) {
            if (void 0 === iK || null === iK) KK.$deleteAt(wK);
            else {
              let pK;
              if (iK[tK]) {
                ip(iK, KK[RK], KK, wK);
                const AK = KK.items[wK];
                KK.isMovingItems ? (pK = KK.$wireIndex(Number(wK)), void 0 !== AK ? iK[tK].isNew ? KK[tK].indexedOperation(pK, aK.MOVE_AND_ADD) : (KK[tK].getChange(pK) & aK.DELETE) === aK.DELETE ? KK[tK].indexedOperation(pK, aK.DELETE_AND_MOVE) : KK[tK].indexedOperation(pK, aK.MOVE) : iK[tK].isNew && KK[tK].indexedOperation(pK, aK.ADD), iK[tK].setParent(KK, KK[tK].root, pK)) : pK = KK.$changeAt(Number(wK), iK), void 0 !== AK && AK[tK].root?.remove(AK[tK])
              } else pK = KK.$changeAt(Number(wK), iK);
              KK.items[wK] = iK, void 0 !== pK && (KK.tmpItems[pK] = iK)
            }
            return !0
          }
          return Reflect.set(KK, wK, iK)
        },
        deleteProperty: (KK, wK) => ("number" === typeof wK ? KK.$deleteAt(wK) : delete KK[wK], !0),
        has: (KK, wK) => "symbol" === typeof wK || isNaN(Number(wK)) ? Reflect.has(KK, wK) : Reflect.has(KK.items, wK)
      };
    class Ap {
      [tK];
      [VK];
      [cK];
      [RK];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[QK] = xi;
      static[WK] = Kp;
      static COLLECTION_KIND = Ti;
      static[UK](KK, wK, iK) {
        if (!iK) return !0;
        const pK = KK[cK] ?? KK;
        return "string" === typeof pK[RK] || iK.isChangeTreeVisible(pK.tmpItems[wK]?.[tK])
      }
      static is(KK) {
        return Array.isArray(KK) || void 0 !== KK.array
      }
      static from(KK) {
        return new Ap(...Array.from(KK))
      }
      constructor() {
        this[RK] = void 0, this[cK] = this;
        const KK = new Proxy(this, ap);
        return Object.defineProperty(this, tK, {
          value: new Mi(KK, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), KK
      }
      static initializeForDecoder() {
        const KK = Object.create(Ap.prototype);
        KK.items = [], KK.isMovingItems = !1, KK._needsCompaction = !1, KK[RK] = void 0, KK[cK] = KK;
        const wK = new Proxy(KK, ap);
        return di(KK, wK), wK
      }
      set length(KK) {
        0 === KK ? this.clear() : KK < this.items.length ? this.splice(KK, this.length - KK) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[tK].pause()
      }
      resumeTracking() {
        this[tK].resume()
      }
      untracked(KK) {
        return this[tK].untracked(KK)
      }
      get isTrackingPaused() {
        return this[tK].paused
      }
      push() {
        const KK = this[cK],
          wK = KK.items,
          iK = KK.tmpItems,
          pK = KK[tK],
          AK = KK[RK];
        let XK = iK.length;
        for (let VK = 0, rK = arguments.length; VK < rK; VK++, XK++) {
          const rK = VK < 0 || arguments.length <= VK ? void 0 : arguments[VK];
          if (void 0 === rK || null === rK) return;
          "object" === typeof rK && AK && ip(rK, AK, KK, VK), pK.indexedOperation(XK, aK.ADD), wK.push(rK), iK.push(rK), rK[tK]?.setParent(this, pK.root, XK)
        }
        return XK
      }
      pop() {
        const KK = this[cK],
          wK = KK.tmpItems,
          iK = KK.deletedIndexes;
        let pK = -1;
        for (let AK = wK.length - 1; AK >= 0; AK--)
          if (!0 !== iK[AK]) {
            pK = AK;
            break
          } if (pK < 0) return;
        const aK = KK.$isUnsentAdd(pK);
        return KK[tK].delete(pK), aK ? KK.$cancelAdd(pK) : iK[pK] = !0, KK.items.pop()
      }
      at(KK) {
        return KK < 0 && (KK += this.length), this.items[KK]
      }
      $wireIndex(KK) {
        const wK = this.deletedIndexes;
        if (0 === wK.length) return KK;
        const iK = this.tmpItems;
        let pK = 0;
        for (let aK = 0; aK < iK.length; aK++)
          if (!0 !== wK[aK]) {
            if (pK === KK) return aK;
            pK++
          } return iK.length + (KK - pK)
      }
      $isUnsentAdd(KK) {
        const wK = this[tK];
        return 0 === (576 & wK.flags) && !wK.paused && "string" !== typeof this[RK] && wK.operationAt(KK) === aK.ADD
      }
      $cancelAdd(KK) {
        let wK = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const iK = this[tK],
          pK = this.tmpItems[KK];
        this.tmpItems.splice(KK, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(KK, 1), iK.removeAt(KK, 1);
        const aK = pK?.[tK];
        void 0 !== aK && void 0 === aK.root && aK.removeParent(this), wK && this.$reindexChildren(KK)
      }
      $reindexChildren(KK, wK) {
        if (!this[tK].hasFilteredFields) return;
        if ("string" === typeof this[RK]) return;
        const iK = this.tmpItems,
          pK = iK.length;
        if (void 0 !== wK)
          for (; KK < pK && iK[KK] === wK[KK];) KK++;
        for (let aK = KK; aK < pK; aK++) iK[aK]?.[tK]?.setParentIndex(this, aK)
      }
      $changeAt(KK, wK) {
        if (void 0 === wK || null === wK) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[KK] === wK) return;
        const iK = void 0 !== this.items[KK] ? "object" === typeof wK ? aK.DELETE_AND_ADD : aK.REPLACE : aK.ADD,
          pK = this.$wireIndex(KK),
          AK = this[tK];
        return AK.change(pK, iK), wK[tK]?.setParent(this, AK.root, pK), pK
      }
      $deleteAt(KK, wK) {
        this[tK].delete(this.$wireIndex(KK), wK)
      }
      $setAt(KK, wK, iK) {
        iK === aK.ADD && void 0 !== this.items[KK] ? this.items.splice(KK, 0, wK) : iK === aK.DELETE_AND_MOVE ? (this.items.splice(KK, 1), this.items[KK] = wK) : (KK > this.items.length && (this._needsCompaction = !0), this.items[KK] = wK)
      }
      clear() {
        const KK = this[cK];
        if (0 === KK.items.length) return;
        const wK = KK[tK];
        wK.forEachChild(((KK, iK) => {
          wK.root?.remove(KK)
        })), wK.discard(), wK.operation(aK.CLEAR), KK.items.length = 0, KK.tmpItems.length = 0
      } [uK]() {
        const KK = this[cK] ?? this,
          wK = KK[tK];
        if (wK.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const iK = KK.items;
        for (let pK = 0; pK < iK.length; pK++) iK[pK]?.[uK]?.();
        KK.items.length = 0, KK.tmpItems.length = 0, KK.deletedIndexes.length = 0, wK.recycle(), KK[VK] = void 0
      }
      concat() {
        return new Ap(...this.items.concat(...arguments))
      }
      join(KK) {
        return this.items.join(KK)
      }
      reverse() {
        const KK = this[cK],
          wK = KK[tK];
        if (wK.has() || KK.deletedIndexes.length > 0) {
          const wK = KK.items.slice().reverse();
          return this.clear(), this.push(...wK), this
        }
        return wK.operation(aK.REVERSE), KK.items.reverse(), KK.tmpItems.reverse(), KK.$reindexChildren(0), this
      }
      shift() {
        const KK = this[cK],
          wK = KK.items;
        if (0 === wK.length) return;
        const iK = KK[tK],
          pK = KK.deletedIndexes;
        let AK = 0;
        for (; !0 === pK[AK];) AK++;
        const XK = KK.$isUnsentAdd(AK);
        return iK.delete(AK, aK.DELETE), XK ? KK.$cancelAdd(AK) : pK[AK] = !0, wK.shift()
      }
      slice(KK, wK) {
        const iK = new Ap;
        return iK.push(...this.items.slice(KK, wK)), iK
      }
      sort() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pp;
        const wK = this[cK];
        wK.isMovingItems = !0;
        const iK = wK[tK];
        return wK.items.sort(KK).forEach(((KK, wK) => iK.change(wK, aK.REPLACE))), wK.tmpItems.sort(KK), wK.$reindexChildren(0), wK.isMovingItems = !1, this
      }
      splice(KK, wK) {
        const iK = this[cK],
          pK = iK[tK],
          AK = iK.items,
          XK = iK.tmpItems,
          VK = iK.deletedIndexes,
          rK = AK.length,
          QK = XK.length;
        for (var WK = arguments.length, UK = new Array(WK > 2 ? WK - 2 : 0), vK = 2; vK < WK; vK++) UK[vK - 2] = arguments[vK];
        const sK = UK.length,
          jK = [];
        for (let aK = 0; aK < QK; aK++) !0 !== VK[aK] && jK.push(aK);
        let RK;
        if (rK > KK) {
          void 0 === wK && (wK = rK - KK);
          for (let AK = KK; AK < KK + wK; AK++) {
            const KK = jK[AK],
              wK = iK.$isUnsentAdd(KK);
            pK.delete(KK, aK.DELETE), wK ? (RK ??= []).push(KK) : VK[KK] = !0
          }
        } else wK = 0;
        if (sK > 0) {
          const AK = jK[KK] ?? rK,
            QK = Math.min(sK, wK);
          for (let KK = 0; KK < QK; KK++) {
            const wK = AK + KK;
            let iK;
            const rK = void 0 !== RK ? RK.indexOf(wK) : -1; - 1 !== rK ? (RK.splice(rK, 1), iK = aK.ADD) : iK = VK[wK] ? aK.DELETE_AND_ADD : aK.ADD, pK.indexedOperation(wK, iK), XK[wK] = UK[KK], VK[wK] = !1, UK[KK][tK]?.setParent(this, pK.root, wK)
          }
          const WK = sK - QK;
          if (WK > 0) {
            const KK = AK + QK;
            pK.insertAt(KK, WK);
            for (let wK = 0; wK < WK; wK++) UK[QK + wK][tK]?.setParent(this, pK.root, KK + wK);
            VK.length > 0 && VK.splice(KK, 0, ...new Array(WK).fill(!1)), XK.splice(KK, 0, ...UK.slice(QK)), iK.$reindexChildren(KK + WK)
          }
        }
        if (void 0 !== RK && RK.length > 0) {
          for (let KK = RK.length - 1; KK >= 0; KK--) iK.$cancelAdd(RK[KK], !1);
          iK.$reindexChildren(RK[0])
        }
        return pK.root?.enqueueChangeTree(pK), AK.splice(KK, wK, ...UK)
      }
      unshift() {
        const KK = this[cK],
          wK = KK[tK];
        wK.unshift(arguments.length);
        for (let pK = 0; pK < arguments.length; pK++)(pK < 0 || arguments.length <= pK ? void 0 : arguments[pK])?.[tK]?.setParent(this, wK.root, pK);
        const iK = KK.deletedIndexes;
        return iK.length > 0 && iK.unshift(...new Array(arguments.length).fill(!1)), KK.tmpItems.unshift(...arguments), KK.$reindexChildren(arguments.length), KK.items.unshift(...arguments)
      }
      indexOf(KK, wK) {
        return this.items.indexOf(KK, wK)
      }
      lastIndexOf(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(KK, wK)
      }
      every(KK, wK) {
        return this.items.every(KK, wK)
      }
      some(KK, wK) {
        return this.items.some(KK, wK)
      }
      forEach(KK, wK) {
        return this.items.forEach(KK, wK)
      }
      map(KK, wK) {
        return this.items.map(KK, wK)
      }
      filter(KK, wK) {
        return this.items.filter(KK, wK)
      }
      reduce(KK, wK) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(KK, wK) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(KK, wK) {
        return this.items.find(KK, wK)
      }
      findIndex(KK, wK) {
        return this.items.findIndex(KK, wK)
      }
      fill(KK, wK, iK) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(KK, wK, iK) {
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
        return Ap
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
      includes(KK, wK) {
        return this.items.includes(KK, wK)
      }
      flatMap(KK, wK) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(KK) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(KK, wK) {
        const iK = this.items.slice();
        return KK < 0 && (KK += this.length), iK[KK] = wK, new Ap(...iK)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(KK) {
        return this.items.slice().sort(KK)
      }
      toSpliced(KK, wK) {
        for (var iK = arguments.length, pK = new Array(iK > 2 ? iK - 2 : 0), aK = 2; aK < iK; aK++) pK[aK - 2] = arguments[aK];
        const AK = this.items.slice();
        return AK.splice.apply(AK, arguments), AK
      }
      shuffle() {
        return this.move((KK => {
          let wK = this.items.length;
          for (; 0 != wK;) {
            let KK = Math.floor(Math.random() * wK);
            wK--, [this[wK], this[KK]] = [this[KK], this[wK]]
          }
        }))
      }
      move(KK) {
        return this.isMovingItems = !0, KK(this), this.isMovingItems = !1, this
      } [vK](KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const iK = this[cK] ?? this;
        return wK || iK.deletedIndexes[KK] ? iK.items[KK] : iK.tmpItems[KK] || iK.items[KK]
      } [sK](KK) {
        const wK = this[cK] ?? this;
        wK.items[KK] = void 0, wK._needsCompaction = !0
      } [PK]() {
        const KK = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, KK), this.deletedIndexes.length = 0)
      } [YK]() {
        const KK = this[cK] ?? this;
        KK._needsCompaction && (KK._needsCompaction = !1, KK.items = KK.items.filter((KK => void 0 !== KK)))
      } [jK](KK, wK, iK) {
        const pK = this[cK] ?? this,
          aK = pK.items;
        let AK = !1;
        for (let XK = 0; XK < aK.length; XK++) {
          const VK = aK[XK];
          KK.has(XK) ? iK(VK) : (AK = !0, wK(VK, XK), pK[sK](XK))
        }
        AK && pK[YK]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((KK => "function" === typeof KK.toJSON ? KK.toJSON() : KK))
      }
      clone(KK) {
        let wK;
        return KK ? (wK = new Ap, wK.push(...this.items)) : wK = new Ap(...this.map((KK => KK[tK] ? KK.clone() : KK))), wK
      }
    }
    Iw("array", {
      constructor: Ap
    });
    class Xp {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(KK) {
        const wK = this.indexByKey[KK];
        return void 0 === wK ? void 0 : wK
      }
      assign(KK) {
        const wK = this.nextIndex++;
        return this.indexByKey[KK] = wK, this.keyByIndex.set(wK, KK), wK
      }
      snapshot(KK, wK) {
        (this.snapshots ??= new Map).set(KK, wK)
      }
      forgetSnapshot(KK) {
        this.snapshots?.delete(KK)
      }
      snapshotAt(KK) {
        return this.snapshots?.get(KK)
      }
      setIndex(KK, wK) {
        this.keyByIndex.set(KK, wK), this.indexByKey[wK] = KK
      }
      keyOf(KK) {
        return this.keyByIndex.get(KK)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [KK] of this.snapshots) {
            const wK = this.keyByIndex.get(KK);
            void 0 !== wK && (delete this.indexByKey[wK], this.keyByIndex.delete(KK))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class Vp {
      [tK];
      [VK];
      childType;
      [RK];
      $items = new Map;
      journal = new Xp;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(KK) {
        (this._stream ??= hw()).maxPerTick = KK
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(KK) {
        (this._stream ??= hw()).priority = KK
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[QK] = oi;
      static[WK] = Bi;
      static COLLECTION_KIND = mi;
      static[UK](KK, wK, iK) {
        if (!iK || "string" === typeof KK[RK]) return !0;
        const pK = KK[vK](wK) ?? KK.journal.snapshotAt(wK);
        return iK.isChangeTreeVisible(pK[tK])
      }
      static is(KK) {
        return void 0 !== KK.map
      }
      constructor(KK) {
        if (Object.defineProperty(this, tK, {
            value: new Mi(this),
            enumerable: !1,
            writable: !0
          }), this[RK] = void 0, KK)
          if (KK instanceof Map || KK instanceof Vp) KK.forEach(((KK, wK) => this.set(wK, KK)));
          else
            for (const wK in KK) this.set(wK, KK[wK])
      }
      static initializeForDecoder() {
        const KK = Object.create(Vp.prototype);
        return KK.$items = new Map, KK.journal = new Xp, KK[RK] = void 0, di(KK), KK
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return Vp
      }
      set(KK, wK) {
        if (void 0 === wK || null === wK) throw new Error(`MapSchema#set('${KK}', ${wK}): trying to set ${wK} value on '${KK}'.`);
        "object" === typeof wK && this[RK] && ip(wK, this[RK], this, KK), KK = KK.toString();
        const iK = this[tK],
          pK = void 0 !== wK[tK],
          AK = this.journal;
        let XK, VK = AK.indexOf(KK);
        if (void 0 !== VK) {
          XK = aK.REPLACE;
          const iK = this.$items.get(KK);
          if (iK === wK) return;
          pK && (XK = aK.DELETE_AND_ADD, void 0 !== iK && iK[tK].root?.remove(iK[tK])), void 0 !== AK.snapshotAt(VK) && AK.forgetSnapshot(VK)
        } else VK = AK.assign(KK), XK = aK.ADD;
        return this.$items.set(KK, wK), XK === aK.ADD && iK.isStreamCollection ? void 0 !== iK.root && bw(this, iK.root, VK) : iK.change(VK, XK), pK && wK[tK].setParent(this, iK.root, VK), this
      }
      get(KK) {
        return this.$items.get(KK)
      }
      getOrInsert(KK, wK) {
        return this.$items.has(KK) ? this.$items.get(KK) : (this.set(KK, wK), wK)
      }
      getOrInsertComputed(KK, wK) {
        if (this.$items.has(KK)) return this.$items.get(KK);
        const iK = wK(KK);
        return this.set(KK, iK), iK
      }
      delete(KK) {
        if (!this.$items.has(KK)) return !1;
        const wK = this.journal.indexOf(KK),
          iK = this.$items.get(KK),
          pK = this[tK];
        if (pK.isStreamCollection) {
          const aK = pK.root;
          let AK = !1;
          return void 0 !== aK && (AK = Cw(this, aK, this[VK], wK)), void 0 !== iK?.[tK] && aK?.remove(iK[tK]), this.$items.delete(KK), AK || this.journal.snapshot(wK, iK), !0
        }
        return this.journal.snapshot(wK, iK), pK.delete(wK), this.$items.delete(KK)
      }
      clear() {
        const KK = this[tK];
        KK.discard(), KK.forEachChild(((wK, iK) => {
          KK.root?.remove(wK)
        })), this.journal.reset(), this.$items.clear(), KK.operation(aK.CLEAR)
      } [uK]() {
        const KK = this[tK];
        if (KK.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((KK => KK?.[uK]?.())), this.$items.clear(), this.journal.reset(), KK.recycle(), this[VK] = void 0
      }
      has(KK) {
        return this.$items.has(KK)
      }
      forEach(KK) {
        this.$items.forEach(KK)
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
        this[tK].pause()
      }
      resumeTracking() {
        this[tK].resume()
      }
      untracked(KK) {
        return this[tK].untracked(KK)
      }
      get isTrackingPaused() {
        return this[tK].paused
      }
      setIndex(KK, wK) {
        this.journal.setIndex(KK, wK)
      }
      getIndex(KK) {
        return this.journal.keyOf(KK)
      } [vK](KK) {
        const wK = this.journal.keyOf(KK);
        return void 0 !== wK ? this.$items.get(wK) : void 0
      } [sK](KK) {
        const wK = this.journal.keyOf(KK);
        void 0 !== wK && (this.$items.delete(wK), this.journal.keyByIndex.delete(KK))
      } [jK](KK, wK, iK) {
        let pK = null;
        if (this.$items.forEach(((aK, AK) => {
            KK.has(AK) ? iK(aK) : ((pK ??= new Set).add(AK), wK(aK, AK))
          })), null !== pK) {
          pK.forEach((KK => {
            this.$items.delete(KK), delete this.journal.indexByKey[KK]
          }));
          const KK = [];
          this.journal.keyByIndex.forEach(((wK, iK) => {
            pK.has(wK) && KK.push(iK)
          }));
          for (let wK = 0; wK < KK.length; wK++) this.journal.keyByIndex.delete(KK[wK])
        }
      } [PK]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(KK) {
        Ow(this, KK)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (KK => {
          let [wK, iK] = KK;
          return [wK, "function" === typeof iK.toJSON ? iK.toJSON() : iK]
        })))
      }
      clone(KK) {
        let wK;
        return KK ? wK = Object.assign(new Vp, this) : (wK = new Vp, this.forEach(((KK, iK) => {
          KK[tK] ? wK.set(iK, KK.clone()) : wK.set(iK, KK)
        }))), wK
      }
    }
    Iw("map", {
      constructor: Vp
    });
    class rp {
      [tK];
      [VK];
      [RK];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(KK) {
        (this._stream ??= hw()).maxPerTick = KK
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(KK) {
        (this._stream ??= hw()).priority = KK
      }
      static[QK] = Fi;
      static[WK] = Bi;
      static COLLECTION_KIND = Ei;
      static[UK](KK, wK, iK) {
        return !iK || "string" === typeof KK[RK] || iK.isChangeTreeVisible((KK[vK](wK) ?? KK.deletedItems[wK])[tK])
      }
      static is(KK) {
        return void 0 !== KK.collection
      }
      constructor(KK) {
        Object.defineProperty(this, tK, {
          value: new Mi(this),
          enumerable: !1,
          writable: !0
        }), this[RK] = void 0, KK && KK.forEach((KK => this.add(KK)))
      }
      static initializeForDecoder() {
        const KK = Object.create(rp.prototype);
        return KK.$items = new Map, KK.deletedItems = {}, KK.$refId = 0, KK[RK] = void 0, di(KK), KK
      }
      add(KK) {
        const wK = this.$refId++,
          iK = this[tK];
        return this.$items.set(wK, KK), iK.isStreamCollection ? void 0 !== iK.root && bw(this, iK.root, wK) : iK.change(wK), void 0 !== KK[tK] && KK[tK].setParent(this, iK.root, wK), wK
      }
      at(KK) {
        const wK = Array.from(this.$items.keys())[KK];
        return this.$items.get(wK)
      }
      entries() {
        return this.$items.entries()
      }
      delete(KK) {
        const wK = this.$items.entries();
        let iK, pK;
        for (;
          (pK = wK.next()) && !pK.done;)
          if (KK === pK.value[1]) {
            iK = pK.value[0];
            break
          } if (void 0 === iK) return !1;
        const aK = this[tK];
        if (aK.isStreamCollection) {
          const KK = aK.root,
            wK = this.$items.get(iK);
          return void 0 !== KK && Cw(this, KK, this[VK], iK), void 0 !== wK?.[tK] && KK?.remove(wK[tK]), this.deletedItems[iK] = wK, this.$items.delete(iK)
        }
        return this.deletedItems[iK] = aK.delete(iK), this.$items.delete(iK)
      }
      clear() {
        const KK = this[tK];
        KK.discard(), KK.forEachChild(((wK, iK) => {
          KK.root?.remove(wK)
        })), this.$items.clear(), KK.operation(aK.CLEAR)
      } [uK]() {
        const KK = this[tK];
        if (KK.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((KK => KK?.[uK]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, KK.recycle(), this[VK] = void 0
      }
      has(KK) {
        return Array.from(this.$items.values()).some((wK => wK === KK))
      }
      forEach(KK) {
        this.$items.forEach(((wK, iK, pK) => KK(wK, iK, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[tK].pause()
      }
      resumeTracking() {
        this[tK].resume()
      }
      untracked(KK) {
        return this[tK].untracked(KK)
      }
      get isTrackingPaused() {
        return this[tK].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(KK, wK) {}
      getIndex(KK) {
        return KK
      } [vK](KK) {
        return this.$items.get(KK)
      } [sK](KK) {
        this.$items.delete(KK)
      } [jK](KK, wK, iK) {
        let pK = null;
        if (this.$items.forEach(((aK, AK) => {
            KK.has(AK) ? iK(aK) : ((pK ??= []).push(AK), wK(aK, AK))
          })), null !== pK)
          for (let aK = 0; aK < pK.length; aK++) this[sK](pK[aK])
      } [PK]() {
        for (const KK in this.deletedItems) delete this.deletedItems[KK]
      }
      _dropView(KK) {
        Ow(this, KK)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const KK = [];
        return this.forEach(((wK, iK) => {
          KK.push("function" === typeof wK.toJSON ? wK.toJSON() : wK)
        })), KK
      }
      clone(KK) {
        let wK;
        return KK ? wK = Object.assign(new rp, this) : (wK = new rp, this.forEach((KK => {
          KK[tK] ? wK.add(KK.clone()) : wK.add(KK)
        }))), wK
      }
    }
    Iw("collection", {
      constructor: rp
    });
    class Qp {
      [tK];
      [VK];
      [RK];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(KK) {
        (this._stream ??= hw()).maxPerTick = KK
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(KK) {
        (this._stream ??= hw()).priority = KK
      }
      static[QK] = Fi;
      static[WK] = Bi;
      static COLLECTION_KIND = Gi;
      static[UK](KK, wK, iK) {
        return !iK || "string" === typeof KK[RK] || iK.isVisible((KK[vK](wK) ?? KK.deletedItems[wK])[tK])
      }
      static is(KK) {
        return void 0 !== KK.set
      }
      constructor(KK) {
        Object.defineProperty(this, tK, {
          value: new Mi(this),
          enumerable: !1,
          writable: !0
        }), this[RK] = void 0, KK && KK.forEach((KK => this.add(KK)))
      }
      static initializeForDecoder() {
        const KK = Object.create(Qp.prototype);
        return KK.$items = new Map, KK.deletedItems = {}, KK.$refId = 0, KK[RK] = void 0, di(KK), KK
      }
      add(KK) {
        if (this.has(KK)) return !1;
        const wK = this.$refId++,
          iK = this[tK];
        return this.$items.set(wK, KK), iK.isStreamCollection ? void 0 !== iK.root && bw(this, iK.root, wK) : iK.change(wK, aK.ADD), void 0 !== KK[tK] && KK[tK].setParent(this, iK.root, wK), wK
      }
      entries() {
        return this.$items.entries()
      }
      delete(KK) {
        const wK = this.$items.entries();
        let iK, pK;
        for (;
          (pK = wK.next()) && !pK.done;)
          if (KK === pK.value[1]) {
            iK = pK.value[0];
            break
          } if (void 0 === iK) return !1;
        const aK = this[tK];
        if (aK.isStreamCollection) {
          const KK = aK.root,
            wK = this.$items.get(iK);
          return void 0 !== KK && Cw(this, KK, this[VK], iK), void 0 !== wK?.[tK] && KK?.remove(wK[tK]), this.deletedItems[iK] = wK, this.$items.delete(iK)
        }
        return this.deletedItems[iK] = aK.delete(iK), this.$items.delete(iK)
      }
      clear() {
        const KK = this[tK];
        KK.discard(), this.$items.clear(), KK.operation(aK.CLEAR)
      } [uK]() {
        const KK = this[tK];
        if (KK.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((KK => KK?.[uK]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, KK.recycle(), this[VK] = void 0
      }
      has(KK) {
        const wK = this.$items.values();
        let iK, pK = !1;
        for (;
          (iK = wK.next()) && !iK.done;)
          if (KK === iK.value) {
            pK = !0;
            break
          } return pK
      }
      forEach(KK) {
        this.$items.forEach(((wK, iK, pK) => KK(wK, iK, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[tK].pause()
      }
      resumeTracking() {
        this[tK].resume()
      }
      untracked(KK) {
        return this[tK].untracked(KK)
      }
      get isTrackingPaused() {
        return this[tK].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(KK, wK) {}
      getIndex(KK) {
        return KK
      } [vK](KK) {
        return this.$items.get(KK)
      } [sK](KK) {
        this.$items.delete(KK)
      } [jK](KK, wK, iK) {
        let pK = null;
        if (this.$items.forEach(((aK, AK) => {
            KK.has(AK) ? iK(aK) : ((pK ??= []).push(AK), wK(aK, AK))
          })), null !== pK)
          for (let aK = 0; aK < pK.length; aK++) this[sK](pK[aK])
      } [PK]() {
        for (const KK in this.deletedItems) delete this.deletedItems[KK]
      }
      _dropView(KK) {
        Ow(this, KK)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const KK = [];
        return this.forEach(((wK, iK) => {
          KK.push("function" === typeof wK.toJSON ? wK.toJSON() : wK)
        })), KK
      }
      clone(KK) {
        let wK;
        return KK ? wK = Object.assign(new Qp, this) : (wK = new Qp, this.forEach((KK => {
          KK[tK] ? wK.add(KK.clone()) : wK.add(KK)
        }))), wK
      }
    }
    Iw("set", {
      constructor: Qp
    });
    class Wp {
      [tK];
      [VK];
      [RK];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(KK) {
        (this._stream ??= hw()).maxPerTick = KK
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(KK) {
        (this._stream ??= hw()).priority = KK
      }
      static $isStream = !0;
      static[QK] = Fi;
      static[WK] = Bi;
      static COLLECTION_KIND = ki;
      static[UK](KK, wK, iK) {
        if (!iK) return !0;
        const pK = KK[vK](wK);
        return void 0 !== pK && iK.isVisible(pK[tK])
      }
      static is(KK) {
        return KK && void 0 !== KK.stream
      }
      constructor() {
        Object.defineProperty(this, tK, {
          value: new Mi(this),
          enumerable: !1,
          writable: !0
        }), this[RK] = void 0
      }
      static initializeForDecoder() {
        const KK = Object.create(Wp.prototype);
        return KK.$items = new Map, KK.$nextPosition = 0, KK._itemIndex = new Map, KK[RK] = void 0, di(KK), KK
      }
      add(KK) {
        if (this._itemIndex.has(KK)) return -1;
        const wK = this.$nextPosition++;
        this.$items.set(wK, KK), this._itemIndex.set(KK, wK);
        const iK = this[tK].root;
        return void 0 !== KK[tK] && KK[tK].setParent(this, iK, wK), void 0 !== iK && bw(this, iK, wK), wK
      }
      remove(KK) {
        const wK = this._itemIndex.get(KK);
        if (void 0 === wK) return !1;
        this._itemIndex.delete(KK), this.$items.delete(wK);
        const iK = this[tK].root;
        return void 0 !== iK && (Cw(this, iK, this[VK], wK), void 0 !== KK[tK] && iK.remove(KK[tK])), !0
      }
      has(KK) {
        return this._itemIndex.has(KK)
      }
      clear() {
        const KK = this[tK].root;
        if (void 0 !== KK) {
          ! function(KK, wK, iK) {
            const pK = KK._stream;
            if (void 0 !== pK) {
              pK.broadcastPending.clear();
              for (const KK of pK.sentBroadcast) pK.broadcastDeletes.add(KK);
              pK.sentBroadcast.clear(), wK.forEachActiveView((KK => {
                pK.pendingByView.get(KK.id)?.clear();
                const wK = pK.sentByView.get(KK.id);
                if (void 0 !== wK && wK.size > 0) {
                  let pK = KK.changes.get(iK);
                  void 0 === pK && (pK = new Map, KK.changes.set(iK, pK));
                  for (const KK of wK) pK.set(KK, aK.DELETE);
                  wK.clear()
                }
              }))
            }
          }(this, KK, this[VK]);
          for (const wK of this.$items.values()) void 0 !== wK[tK] && KK.remove(wK[tK])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(KK) {
        for (const [wK, iK] of this.$items) KK(iK, wK, this)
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
      setIndex(KK, wK) {}
      getIndex(KK) {
        return KK
      } [vK](KK) {
        return this.$items.get(KK)
      } [sK](KK) {
        const wK = this.$items.get(KK);
        void 0 !== wK && (this._itemIndex.delete(wK), this.$items.delete(KK))
      } [jK]() {} [PK]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const KK = [];
        return this.forEach((wK => {
          KK.push("function" === typeof wK?.toJSON ? wK.toJSON() : wK)
        })), KK
      }
      clone(KK) {
        if (KK) {
          return Object.assign(new Wp, this)
        }
        const wK = new Wp;
        return wK.maxPerTick = this.maxPerTick, this.forEach((KK => {
          wK.add("function" === typeof KK?.clone ? KK.clone() : KK)
        })), wK
      }
      _dropView(KK) {
        Ow(this, KK)
      }
      _unregister() {}
    }
    Iw("stream", {
      constructor: Wp
    });
    class Up {
      [gK] = !0;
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
      constructor(KK) {
        this._type = KK
      }
      default (KK) {
        return this._default = KK, this._hasDefault = !0, this
      }
      view(KK) {
        return this._view = KK ?? -1, this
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
        const KK = this._type;
        if (KK && "object" === typeof KK && void 0 !== KK.array) throw new Error(Hw);
        return this._stream = !0, this
      }
      priority(KK) {
        return this._streamPriority = KK, this
      }
      deprecated() {
        let KK = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = KK, this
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

    function vp(KK) {
      return null != KK && !0 === KK[gK]
    }

    function sp(KK) {
      return () => new Up(KK)
    }

    function jp(KK) {
      if (vp(KK)) {
        const wK = KK._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof wK?`use the type name instead: t.array("${wK}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return KK
    }

    function tp(KK) {
      return new Up({
        quantized: fw(KK)
      })
    }
    const Rp = Object.freeze({
        string: sp("string"),
        number: sp("number"),
        boolean: sp("boolean"),
        int8: sp("int8"),
        uint8: sp("uint8"),
        int16: sp("int16"),
        uint16: sp("uint16"),
        int32: sp("int32"),
        uint32: sp("uint32"),
        int64: sp("int64"),
        uint64: sp("uint64"),
        float32: sp("float32"),
        float64: sp("float64"),
        bigint64: sp("bigint64"),
        biguint64: sp("biguint64"),
        ref: KK => new Up(KK),
        array: KK => new Up({
          array: jp(KK)
        }),
        map: KK => new Up({
          map: jp(KK)
        }),
        set: KK => new Up({
          set: jp(KK)
        }),
        collection: KK => new Up({
          collection: jp(KK)
        }),
        stream: KK => {
          const wK = new Up({
            stream: jp(KK)
          });
          return wK._stream = !0, wK
        },
        quantized: tp,
        angle: KK => tp({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: KK?.bits ?? 16
        })
      }),
      cp = -1;

    function Pp(KK) {
      return xw.register(KK), KK
    }

    function Yp() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cp;
      return function(wK, iK) {
        const pK = Ew.initialize(wK.constructor);
        Ew.setTag(pK, iK, KK)
      }
    }

    function qp(KK, wK) {
      const iK = Ew.initialize(KK.constructor);
      Ew.setUnreliable(iK, wK)
    }

    function gp(KK, wK) {
      const iK = Ew.initialize(KK.constructor);
      Ew.setPatchOnly(iK, wK)
    }

    function Ip(KK, wK) {
      const iK = Ew.initialize(KK.constructor);
      Ew.setFullStateOnly(iK, wK)
    }

    function Lp(KK, wK) {
      return function(iK, pK) {
        const aK = iK.constructor;
        if (!KK) throw new Error(`${aK.name}: @type() reference provided for "${pK}" is undefined. Make sure you don't have any circular dependencies.`);
        KK = zw(KK, `${aK.name}.${pK}`), xw.register(aK);
        const AK = Object.getPrototypeOf(aK)[Symbol.metadata],
          XK = Ew.initialize(aK);
        let VK = XK[pK];
        if (void 0 !== XK[VK]) {
          if (XK[VK].deprecated) return;
          if (void 0 !== XK[VK].type) {
            const KK = new Error(`@colyseus/schema: Duplicate '${pK}' definition on '${aK.name}'.\nCheck @type() annotation`);
            throw new Error(`${KK.message} ${KK.stack.split("\n")[4].trim()}`)
          }
        } else VK = XK[hK] ?? (AK && AK[hK]) ?? -1, VK++;
        if (wK && wK.manual) Ew.addField(XK, VK, pK, KK, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: wK,
            childType: iK
          } = yw(KK);
          Ew.addField(XK, VK, pK, KK, hp(pK, VK, iK, wK))
        }
        XK[IK][pK] && Object.defineProperty(iK, pK, XK[IK][pK]), ("string" === typeof KK || ew(KK)) && (XK[HK] || Object.defineProperty(XK, HK, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), XK[HK][VK] = "string" === typeof KK ? ww[KK] : Zw(KK.quantized))
      }
    }
    const Hp = {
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

    function hp(KK, wK, iK, pK) {
      let AK;
      return AK = pK ? function(KK, wK, iK, pK) {
        const AK = pK.constructor === Ap,
          XK = pK.constructor === Vp;
        return function(KK) {
          const pK = this[qK],
            VK = pK[wK];
          if (KK !== VK) {
            if (void 0 !== KK && null !== KK) {
              if (!AK || KK instanceof Ap)
                if (!XK || KK instanceof Vp) KK[RK] = iK;
                else {
                  const wK = new Vp;
                  if (wK[RK] = iK, KK instanceof Map) KK.forEach(((KK, iK) => wK.set(iK, KK)));
                  else
                    for (const iK in KK) wK.set(iK, KK[iK]);
                  KK = wK
                }
              else {
                const wK = new Ap;
                wK[RK] = iK, wK.push(...KK), KK = wK
              }
              const pK = this[tK],
                QK = this.constructor;
              void 0 !== VK && null !== VK && VK[tK] ? (pK.root?.remove(VK[tK]), QK[rK](pK, wK, aK.DELETE_AND_ADD)) : QK[rK](pK, wK, aK.ADD), KK[tK]?.setParent(this, pK.root, wK)
            } else void 0 !== VK && null !== VK && this[tK].delete(wK);
            pK[wK] = KK
          }
        }
      }(0, wK, iK, pK) : "string" === typeof iK ? function(KK, wK, iK) {
        const pK = Hp[iK],
          AK = "string" === iK,
          XK = "boolean" === iK;
        return function(iK) {
          const VK = this[qK],
            QK = VK[wK];
          if (iK !== QK) {
            if (void 0 !== iK && null !== iK) {
              if (!XK && void 0 !== pK && typeof iK !== pK && (!AK || null !== iK)) {
                const wK = iK && iK.constructor ? ` (${iK.constructor.name})` : "";
                throw new wp(`a '${pK}' was expected, but '${JSON.stringify(iK)}'${wK} was provided in ${this.constructor.name}#${KK}`)
              }
              this.constructor[rK](this[tK], wK, aK.ADD)
            } else void 0 !== QK && null !== QK && this[tK].delete(wK);
            VK[wK] = iK
          }
        }
      }(KK, wK, iK) : ew(iK) ? function(KK, wK, iK) {
        return function(pK) {
          const AK = this[qK],
            XK = AK[wK];
          if (void 0 !== pK && null !== pK) {
            if ("number" !== typeof pK) throw new wp(`a 'number' was expected, but '${JSON.stringify(pK)}' was provided in ${this.constructor.name}#${KK}`);
            if ((pK = Fw(iK, ow(iK, pK))) === XK) return;
            this.constructor[rK](this[tK], wK, aK.ADD)
          } else {
            if (pK === XK) return;
            void 0 !== XK && null !== XK && this[tK].delete(wK)
          }
          AK[wK] = pK
        }
      }(KK, wK, iK.quantized) : function(KK, wK, iK) {
        return function(pK) {
          const AK = this[qK],
            XK = AK[wK];
          if (pK !== XK) {
            if (void 0 !== pK && null !== pK) {
              ip(pK, iK, this, KK);
              const AK = this[tK],
                VK = this.constructor;
              void 0 !== XK && null !== XK && XK[tK] ? (AK.root?.remove(XK[tK]), VK[rK](AK, wK, aK.DELETE_AND_ADD)) : VK[rK](AK, wK, aK.ADD), pK[tK]?.setParent(this, AK.root, wK)
            } else void 0 !== XK && null !== XK && this[tK].delete(wK);
            AK[wK] = pK
          }
        }
      }(KK, wK, iK), {
        get: function() {
          return this[qK][wK]
        },
        set: AK,
        enumerable: !0,
        configurable: !0
      }
    }

    function Np() {
      let KK = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(wK, iK) {
        const pK = Ew.initialize(wK.constructor);
        Ew.setDeprecated(pK, iK), KK && (pK[IK] ??= {}, pK[IK][iK] = {
          get: function() {
            throw new Error(`${iK} is deprecated.`)
          },
          set: function(KK) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(wK, iK, pK[IK][iK]))
      }
    }
    let bp = !1;

    function Cp(KK, wK, iK) {
      bp || (bp = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let pK in wK) Lp(wK[pK], iK)(KK.prototype, pK);
      return KK
    }

    function Dp(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Mp;
      if (null == KK || "object" !== typeof KK) throw new Error(`schema(): first argument must be a fields object (got ${typeof KK}).`);
      const pK = {},
        aK = {},
        AK = {},
        XK = {},
        VK = (KK, wK) => {
          if (wK.hasDefault)((KK, wK) => {
            "function" === typeof wK ? XK[KK] = wK : wK && "function" === typeof wK.clone ? XK[KK] = () => wK.clone() : AK[KK] = wK
          })(KK, wK.default);
          else if (!wK.optional) {
            const iK = function(KK) {
              if (KK && "object" === typeof KK) {
                if (void 0 !== KK.array) return () => new Ap;
                if (void 0 !== KK.map) return () => new Vp;
                if (void 0 !== KK.set) return () => new Qp;
                if (void 0 !== KK.collection) return () => new rp;
                if (void 0 !== KK.stream) return () => new Wp
              } else if ("function" === typeof KK && Mp.is(KK) && (!KK.prototype.initialize || 0 === KK.prototype.initialize.length)) return () => new KK
            }(wK.type);
            iK && (XK[KK] = iK)
          }
        },
        rK = {},
        QK = [],
        WK = [],
        UK = {},
        vK = [],
        sK = [],
        jK = {},
        tK = [];
      for (const qK in KK) {
        const iK = KK[qK],
          AK = `schema(${wK?`'${wK}'`:""}): field '${qK}'`;
        if (vp(iK)) {
          const KK = iK.toDefinition();
          if (KK.noSync) {
            if (void 0 !== KK.view || KK.unreliable || KK.patchOnly || KK.fullStateOnly || KK.stream) throw new Error(`${AK} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            VK(qK, KK);
            continue
          }
          if (KK.patchOnly && KK.fullStateOnly) throw new Error(`${AK} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const wK = zw(KK.type, AK);
          if ("function" === typeof wK && !Mp.is(wK)) throw new Error(`${AK} is a synced ref to non-Schema class '${wK.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          pK[qK] = wK, void 0 !== KK.view && (rK[qK] = KK.view), KK.unreliable && QK.push(qK), KK.patchOnly && WK.push(qK), KK.deprecated && (UK[qK] = KK.deprecatedThrows), KK.fullStateOnly && vK.push(qK), KK.stream && sK.push(qK), void 0 !== KK.streamPriority && (jK[qK] = KK.streamPriority), KK.optional && tK.push(qK), VK(qK, KK)
        } else {
          if ("function" !== typeof iK) throw new Error(`${AK} must be a t.* builder, Schema subclass, or method (got ${typeof iK}).`);
          Mp.is(iK) ? (pK[qK] = iK, iK.prototype.initialize && 0 !== iK.prototype.initialize.length || (XK[qK] = () => new iK)) : aK[qK] = iK
        }
      }
      const RK = KK => {
          for (const wK in AK) KK[wK] = AK[wK];
          for (const wK in XK) KK[wK] = XK[wK]()
        },
        cK = () => {
          const KK = {};
          return RK(KK), KK
        },
        PK = "function" === typeof aK.initialize,
        uK = aK.initialize ?? iK._initialize,
        YK = class extends iK {
          constructor() {
            for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
            const aK = wK[0];
            void 0 === aK ? (super(), RK(this)) : super(Object.assign(cK(), PK ? (KK => {
              const wK = Object.keys(pK),
                iK = {};
              for (const pK in KK) wK.includes(pK) || (iK[pK] = KK[pK]);
              return iK
            })(aK) : aK)), uK && new.target === YK && uK.apply(this, wK)
          }
        };
      wK && Object.defineProperty(YK, "name", {
        value: wK
      }), Ew.setFields(YK, pK), YK._getDefaultValues = cK, YK._initialize = uK, Object.assign(YK.prototype, aK);
      for (const qK in rK) Yp(rK[qK])(YK.prototype, qK);
      for (const qK of QK) qp(YK.prototype, qK);
      for (const qK of WK) gp(YK.prototype, qK);
      for (const qK in UK) Np(UK[qK])(YK.prototype, qK);
      if (vK.length > 0 || sK.length > 0) {
        const KK = YK[Symbol.metadata];
        for (const wK of vK) Ew.setFullStateOnly(KK, wK);
        for (const wK of sK) Ew.setStream(KK, wK);
        for (const wK in jK) Ew.setStreamPriority(KK, wK, jK[wK])
      }
      if (tK.length > 0) {
        const KK = YK[Symbol.metadata];
        for (const wK of tK) KK[KK[wK]].optional = !0
      }
      return YK.extend = (KK, wK) => Dp(KK, wK, YK), YK
    }

    function Jp(KK) {
      const wK = KK[tK].root,
        iK = {
          ops: {},
          refs: []
        };
      let pK = wK.changes.next;
      for (; pK;) {
        const KK = pK.changeTree;
        void 0 !== KK ? (iK.refs.push(`refId#${KK.ref[VK]}`), KK.forEach(((KK, wK) => {
          if (KK < 0 || !wK) return;
          const pK = aK[wK];
          iK.ops[pK] || (iK.ops[pK] = 0), iK.ops[pK]++
        })), pK = pK.next) : pK = pK.next
      }
      return iK
    }
    class Mp {
      static[QK] = ei;
      static[WK] = ni;
      [VK];
      [qK];
      static initialize(KK) {
        Object.defineProperty(KK, tK, {
          value: new Mi(KK),
          enumerable: !1,
          writable: !0
        }), KK[qK] = []
      }
      static initializeForDecoder() {
        const KK = Object.create(this.prototype);
        return di(KK), KK[qK] = [], KK
      }
      static reset(KK) {
        const wK = KK?.[tK];
        if (void 0 === wK || "function" !== typeof wK.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== wK.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${KK.constructor.name}) with multiple parents.`);
        KK[uK]()
      } [uK]() {
        const KK = this.constructor[Symbol.metadata],
          wK = KK?.[NK] ?? [],
          iK = this[qK];
        for (let pK = 0; pK < wK.length; pK++) {
          const KK = iK[wK[pK]];
          KK?.[uK]?.()
        }
        this[tK].recycle(), this[VK] = void 0
      }
      static is(KK) {
        const wK = KK[Symbol.metadata];
        return "object" === typeof wK && null !== wK
      }
      static isSchema(KK) {
        return "function" === typeof KK?.assign
      }
      static[rK](KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aK.ADD;
        KK.change(wK, iK)
      }
      static[UK](KK, wK, iK) {
        const pK = KK.constructor[Symbol.metadata],
          aK = pK[wK]?.tag;
        return void 0 === iK ? void 0 === aK : void 0 === aK || (aK === cp ? iK.isChangeTreeVisible(KK[tK]) : iK.hasTagOnTree(KK[tK], aK))
      }
      constructor(KK) {
        Mp.initialize(this), KK && Mp.assignProps(this, KK)
      }
      assign(KK) {
        return Mp.assignProps(this, KK), this
      }
      static assignProps(KK, wK) {
        const iK = KK.constructor[Symbol.metadata];
        if (iK && void 0 !== iK[hK])
          for (let aK = 0; aK <= iK[hK]; aK++) {
            const pK = iK[aK];
            if (!pK) continue;
            const AK = wK[pK.name];
            void 0 !== AK && (KK[pK.name] = AK)
          }
        const pK = Object.keys(wK);
        for (let aK = 0; aK < pK.length; aK++) {
          const AK = pK[aK];
          iK && void 0 !== iK[AK] || (KK[AK] = wK[AK])
        }
      }
      restore(KK) {
        const wK = this.constructor[Symbol.metadata];
        for (const iK in wK) {
          const pK = wK[iK],
            aK = pK.name,
            AK = pK.type,
            XK = KK[aK];
          if (void 0 !== XK && null !== XK)
            if ("string" === typeof AK) this[aK] = XK;
            else if (Mp.is(AK)) {
            const KK = new AK;
            KK.restore(XK), this[aK] = KK
          } else if ("object" === typeof AK) {
            const KK = Object.keys(AK)[0],
              wK = AK[KK];
            if ("map" === KK) {
              const KK = this[aK];
              for (const iK in XK)
                if (Mp.is(wK)) {
                  const pK = new wK;
                  pK.restore(XK[iK]), KK.set(iK, pK)
                } else KK.set(iK, XK[iK])
            } else if ("array" === KK) {
              const KK = this[aK];
              for (let iK = 0; iK < XK.length; iK++)
                if (Mp.is(wK)) {
                  const pK = new wK;
                  pK.restore(XK[iK]), KK.push(pK)
                } else KK.push(XK[iK])
            }
          }
        }
        return this
      }
      setDirty(KK, wK) {
        const iK = this.constructor[Symbol.metadata];
        this[tK].change(iK[iK[KK]].index, wK)
      }
      pauseTracking() {
        this[tK].pause()
      }
      resumeTracking() {
        this[tK].resume()
      }
      untracked(KK) {
        return this[tK].untracked(KK)
      }
      get isTrackingPaused() {
        return this[tK].paused
      }
      clone() {
        const KK = Object.create(this.constructor.prototype);
        Mp.initialize(KK);
        const wK = this.constructor[Symbol.metadata];
        for (const iK in wK) {
          const pK = wK[iK].name;
          "object" === typeof this[pK] && "function" === typeof this[pK]?.clone ? KK[pK] = this[pK].clone() : KK[pK] = this[pK]
        }
        return KK
      }
      toJSON() {
        const KK = {},
          wK = this.constructor[Symbol.metadata];
        for (const iK in wK) {
          const pK = wK[iK],
            aK = pK.name;
          pK.deprecated || null === this[aK] || "undefined" === typeof this[aK] || (KK[aK] = "function" === typeof this[aK].toJSON ? this[aK].toJSON() : this[aK])
        }
        return KK
      }
      discardAllChanges() {
        this[tK].discardAll()
      } [vK](KK) {
        return this[this.constructor[Symbol.metadata][KK].name]
      } [sK](KK) {
        this[this.constructor[Symbol.metadata][KK].name] = void 0
      }
      static debugRefIds(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pK = arguments.length > 3 ? arguments[3] : void 0,
          aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const AK = wK ? ` - ${JSON.stringify(KK.toJSON())}` : "",
          XK = KK[tK],
          rK = KK[VK],
          QK = pK ? pK.root.refCount[rK] : XK.refCount,
          WK = QK > 1 ? ` [\xd7${QK}]` : "";
        let UK = `${function(KK){return new Array(KK).fill(0).map(((wK,iK)=>iK===KK-1?"\u2514\u2500 ":"   ")).join("")}(iK)}${aK}${KK.constructor.name} (refId: ${rK})${WK}${AK}\n`;
        return XK.forEachChild(((aK, AK) => {
          let XK = AK;
          "number" === typeof AK && KK.$indexes && (XK = KK.$indexes.get(AK) ?? AK);
          const VK = void 0 !== KK.forEach && void 0 !== XK ? `["${XK}"]: ` : "";
          UK += this.debugRefIds(aK.ref, wK, iK + 1, pK, VK)
        })), UK
      }
      static debugRefIdEncodingOrder(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const iK = [],
          pK = KK[tK];
        if ("changes" === wK) {
          let KK = pK.root.changes?.next;
          for (; KK;) KK.changeTree && iK.push(KK.changeTree.ref[VK]), KK = KK.next;
          return iK
        }
        const aK = "allFilteredChanges" === wK,
          AK = new Set,
          XK = KK => {
            AK.has(KK) || (AK.add(KK), KK.isFiltered === aK && iK.push(KK.ref[VK]), KK.forEachChild(((KK, wK) => XK(KK))))
          };
        return XK(pK), iK
      }
      static debugRefIdsFromDecoder(KK) {
        return this.debugRefIds(KK.state, !1, 0, KK)
      }
      static debugChanges(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const iK = KK[tK],
          pK = wK ? "allChanges" : "changes";
        let AK = `${KK.constructor.name} (${KK[VK]}) -> .${pK}:\n`;
        return wK ? iK.forEachLive((KK => {
          AK += `- [${KK}]: ADD (${JSON.stringify(iK.getValue(Number(KK),!0))})\n`
        })) : iK.forEach(((KK, wK) => {
          KK < 0 || !wK || (AK += `- [${KK}]: ${aK[wK]} (${JSON.stringify(iK.getValue(Number(KK),!1))})\n`)
        })), AK
      }
    }
    AK(Mp);
    const Op = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class dp {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const KK = {};
        for (const wK in this.changeTrees) KK[wK] = this.changeTrees[wK].refCount;
        return KK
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
      enqueueFilterRefresh(KK) {
        this.types.hasFilters && (KK.flags & Di || (KK.flags |= Di, this.pendingFilterRefresh.push(KK)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(KK) {
        this._freeViewIds.push(KK)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(KK) {
        this.activeViews.set(KK.id, new WeakRef(KK))
      }
      unregisterView(KK) {
        this.activeViews.delete(KK.id);
        const wK = KK.id;
        for (const iK of this.streamTrees) iK._dropView(wK)
      }
      forEachActiveView(KK) {
        for (const [wK, iK] of this.activeViews) {
          const pK = iK.deref();
          if (void 0 !== pK) KK(pK);
          else {
            this.activeViews.delete(wK);
            for (const KK of this.streamTrees) KK._dropView(wK)
          }
        }
      }
      registerStream(KK) {
        this.streamTrees.add(KK)
      }
      unregisterStream(KK) {
        this.streamTrees.delete(KK)
      }
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = KK, this.nextUniqueId = wK
      }
      add(KK) {
        const wK = KK.ref;
        void 0 === wK[VK] && (Op.value = this.nextUniqueId++, Object.defineProperty(wK, VK, Op));
        const iK = wK[VK],
          pK = void 0 === this.changeTrees[iK];
        pK && (this.changeTrees[iK] = KK), KK.needsRestage && (KK.needsRestage = !1, KK.forEachLiveWithCtx(KK, ai));
        const aK = pK ? 0 : KK.refCount;
        return KK.refCount = aK + 1, aK > 0 && this.enqueueFilterRefresh(KK), pK
      }
      remove(KK) {
        const wK = KK.refCount - 1;
        if (wK <= 0) {
          if (KK.root = void 0, delete this.changeTrees[KK.ref[VK]], KK.isStreamCollection) {
            const wK = KK.ref;
            wK._unregister?.(), this.unregisterStream(wK)
          }
          this.removeFromQueue(KK), this.removeFromUnreliableQueue(KK), KK.refCount = 0, KK.needsRestage = !0, KK.forEachChild(((wK, iK) => {
            wK.removeParent(KK.ref) && (void 0 === wK.parentRef || wK.refCount > 0 ? this.remove(wK) : this.moveNextToParent(wK))
          }))
        } else KK.refCount = wK, this.enqueueFilterRefresh(KK), this.recursivelyMoveNextToParent(KK);
        return wK
      }
      recursivelyMoveNextToParent(KK) {
        this.moveNextToParent(KK), KK.forEachChild(((KK, wK) => this.recursivelyMoveNextToParent(KK)))
      }
      moveNextToParent(KK) {
        KK.changesNode && this._moveNextToParentInList(this.changes, KK, KK.changesNode, "changesNode"), KK.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, KK, KK.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(KK, wK, iK, pK) {
        const aK = wK.parent;
        if (!aK || !aK[tK]) return;
        const AK = aK[tK][pK];
        AK && AK !== iK && (iK.position > AK.position || (iK.prev ? iK.prev.next = iK.next : KK.next = iK.next, iK.next ? iK.next.prev = iK.prev : KK.tail = iK.prev, iK.prev = KK.tail, iK.next = void 0, KK.tail.next = iK, KK.tail = iK, iK.position = KK.nextPosition++))
      }
      enqueueChangeTree(KK) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KK.changesNode) || (KK.changesNode = this._appendToList(this.changes, KK))
      }
      enqueueUnreliable(KK) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KK.unreliableChangesNode) || (KK.unreliableChangesNode = this._appendToList(this.unreliableChanges, KK))
      }
      _appendToList(KK, wK) {
        const iK = this._nodePool;
        let pK;
        return iK.length > 0 ? (pK = iK.pop(), pK.changeTree = wK, pK.next = void 0, pK.prev = void 0) : pK = {
          changeTree: wK,
          next: void 0,
          prev: void 0,
          position: 0
        }, KK.next ? (pK.prev = KK.tail, KK.tail.next = pK, KK.tail = pK) : (KK.nextPosition = 0, KK.next = pK, KK.tail = pK), pK.position = KK.nextPosition++, pK
      }
      releaseNode(KK) {
        KK.changeTree = void 0, KK.prev = void 0, KK.next = void 0, this._nodePool.push(KK)
      }
      removeFromQueue(KK) {
        return this._removeNode(this.changes, KK, KK.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(KK) {
        return this._removeNode(this.unreliableChanges, KK, KK.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(KK, wK, iK, pK) {
        return !(!iK || iK.changeTree !== wK) && (iK.prev ? iK.prev.next = iK.next : KK.next = iK.next, iK.next ? iK.next.prev = iK.prev : KK.tail = iK.prev, wK[pK] = void 0, this.releaseNode(iK), !0)
      }
    }

    function fp(KK, wK) {
      if (-1 === wK || wK >= KK.length) return !1;
      const iK = KK.length - 1;
      for (let pK = wK; pK < iK; pK++) KK[pK] = KK[pK + 1];
      return KK.length = iK, !0
    }

    function ep(KK, wK, iK) {
      const pK = ~iK,
        aK = KK.changeTrees;
      for (const AK in aK) {
        const KK = aK[AK],
          iK = KK.visibleViews;
        void 0 !== iK && wK < iK.length && (iK[wK] &= pK);
        const XK = KK.subscribedViews;
        void 0 !== XK && wK < XK.length && (XK[wK] &= pK);
        const VK = KK.tagViews;
        void 0 !== VK && VK.forEach((KK => {
          wK < KK.length && (KK[wK] &= pK)
        }))
      }
    }
    const op = new FinalizationRegistry((KK => {
      let {
        root: wK,
        id: iK,
        slot: pK,
        bit: aK
      } = KK;
      ep(wK, pK, aK), wK.activeViews.delete(iK);
      for (const AK of wK.streamTrees) AK._dropView(iK);
      wK.releaseViewId(iK)
    }));

    function Fp(KK) {
      if (void 0 === KK) return "undefined";
      if (null === KK) return "null";
      const wK = typeof KK;
      return "string" === wK ? JSON.stringify(KK.length > 30 ? `${KK.slice(0,30)}\u2026` : KK) : "object" !== wK && "function" !== wK ? `${wK} ${String(KK)}` : Array.isArray(KK) ? `Array(${KK.length})` : KK.constructor?.name ?? "Object"
    }
    class Zp {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = KK, KK && (this.items = [])
      }
      _bindRoot(KK) {
        void 0 === this._root && (this._root = KK, this.id = KK.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), KK.registerView(this), op.register(this, {
          root: KK,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), ep(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), op.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(KK) {
        const wK = KK.visibleViews,
          iK = this._slot;
        return void 0 !== wK && iK < wK.length && 0 !== (wK[iK] & this._bit)
      }
      markVisible(KK) {
        const wK = this._slot;
        let iK = KK.visibleViews;
        for (void 0 === iK && (iK = KK.visibleViews = []); iK.length <= wK;) iK.push(0);
        iK[wK] |= this._bit
      }
      unmarkVisible(KK) {
        const wK = KK.visibleViews;
        if (void 0 === wK) return;
        const iK = this._slot;
        iK < wK.length && (wK[iK] &= ~this._bit)
      }
      isSubscribed(KK) {
        const wK = KK.subscribedViews,
          iK = this._slot;
        return void 0 !== wK && iK < wK.length && 0 !== (wK[iK] & this._bit)
      }
      _setSubscribed(KK) {
        const wK = this._slot;
        let iK = KK.subscribedViews;
        for (void 0 === iK && (iK = KK.subscribedViews = []); iK.length <= wK;) iK.push(0);
        iK[wK] |= this._bit
      }
      _clearSubscribed(KK) {
        const wK = KK.subscribedViews;
        if (void 0 === wK) return;
        const iK = this._slot;
        iK < wK.length && (wK[iK] &= ~this._bit)
      }
      hasTagOnTree(KK, wK) {
        const iK = KK.tagViews;
        if (void 0 === iK) return !1;
        const pK = this._slot,
          aK = this._bit;
        for (let AK = wK; 0 !== AK; AK &= AK - 1) {
          const KK = iK.get(AK & -AK);
          if (void 0 !== KK && pK < KK.length && 0 !== (KK[pK] & aK)) return !0
        }
        return !1
      }
      addTag(KK, wK) {
        if (wK === cp) return;
        let iK = KK.tagViews;
        void 0 === iK && (iK = KK.tagViews = new Map);
        const pK = this._slot,
          aK = this._bit;
        for (let AK = wK; AK > 0; AK &= AK - 1) {
          const KK = AK & -AK;
          let wK = iK.get(KK);
          for (void 0 === wK && (wK = [], iK.set(KK, wK)); wK.length <= pK;) wK.push(0);
          wK[pK] |= aK
        }
      }
      removeTag(KK, wK) {
        if (wK === cp) return;
        const iK = KK.tagViews;
        if (void 0 === iK) return;
        const pK = this._slot,
          aK = ~this._bit;
        for (let AK = wK; AK > 0; AK &= AK - 1) {
          const KK = iK.get(AK & -AK);
          void 0 !== KK && pK < KK.length && (KK[pK] &= aK)
        }
      }
      removeAllTagsOnTree(KK) {
        const wK = KK.tagViews;
        if (void 0 === wK) return;
        const iK = this._slot,
          pK = ~this._bit;
        wK.forEach((KK => {
          iK < KK.length && (KK[iK] &= pK)
        }))
      }
      add(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cp,
          iK = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(KK, wK, iK, !1)
      }
      _addImmediate(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cp;
        this._add(KK, wK, !0, !0)
      }
      _add(KK, wK, iK, pK) {
        const AK = KK?.[tK];
        if (!AK) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${Fp(KK)}`), !1;
        const XK = AK.parent;
        if (!XK && 0 !== KK[VK]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${AK.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== AK.root && this._bindRoot(AK.root);
        const rK = XK?.[tK];
        if (!pK && rK?.isStreamCollection) return Mw(XK, this.id, AK.parentIndex), !0;
        const QK = KK.constructor[Symbol.metadata],
          WK = this.isVisible(AK);
        if (!this.iterable || !iK || WK && -1 !== this.items.indexOf(KK) || this.items.push(KK), this.markVisible(AK), iK && XK && this.addParentOf(AK, wK), !pK && AK.isStreamCollection) return !0;
        if (wK === cp && AK.isNew) return this._markSubtreeVisible(AK, wK), !1;
        let UK = this.changes.get(KK[VK]);
        void 0 === UK && (UK = new Map, this.changes.set(KK[VK], UK));
        let vK = !1;
        const sK = AK.encDescriptor.tags;
        if (AK.forEachChild(((KK, iK) => {
            const pK = sK[iK];
            if (void 0 !== pK) {
              if (!(pK === cp || wK !== cp && 0 !== (pK & wK))) return
            }
            this.add(KK.ref, wK, !1) && (vK = !0)
          })), wK !== cp) {
          this.addTag(AK, wK);
          const KK = QK?.[CK];
          if (void 0 !== KK)
            for (let iK = wK; iK > 0; iK &= iK - 1) KK[iK & -iK]?.forEach((KK => {
              AK.getChange(KK) !== aK.DELETE && UK.set(KK, aK.ADD)
            }))
        }
        if ((wK === cp || !WK) && (!AK.isNew || vK))
          if (AK.isArray && "string" !== typeof AK.refTarget[RK]) AK.refTarget.items.length > 0 && (UK.set(-1, aK.ADD), vK = !0);
          else {
            const KK = AK.encDescriptor.tags;
            AK.forEachLive((iK => {
              const pK = KK[iK];
              (void 0 === pK || pK === cp || wK !== cp && 0 !== (pK & wK)) && (UK.set(iK, aK.ADD), vK = !0)
            }))
          } return vK
      }
      _markSubtreeVisible(KK, wK) {
        const iK = KK.encDescriptor.tags;
        KK.forEachChild(((KK, pK) => {
          const aK = iK[pK];
          if (void 0 !== aK) {
            if (!(aK === cp || wK !== cp && 0 !== (aK & wK))) return
          }
          KK.isNew ? (this.markVisible(KK), this._markSubtreeVisible(KK, wK)) : this._add(KK.ref, wK, !1, !1)
        }))
      }
      addParentOf(KK, wK) {
        const iK = KK.parent[tK],
          pK = KK.parentIndex;
        this.isVisible(iK) || this.markVisible(iK);
        const AK = iK.parent?.[tK];
        if (AK && this.addParentOf(iK, wK), iK.hasFilteredFields && iK.getChange(pK) !== aK.DELETE) {
          let AK = this.changes.get(iK.ref[VK]);
          void 0 === AK && (AK = new Map, this.changes.set(iK.ref[VK], AK));
          const XK = iK.encDescriptor.tags[pK];
          void 0 !== XK && XK !== cp && 0 !== (XK & wK) && this.addTag(iK, wK), AK.set(iK.isArray ? KK : pK, aK.ADD)
        }
      }
      _touchAncestorsOf(KK) {
        let wK = KK.parent?.[tK];
        if (void 0 === wK) return;
        const iK = [];
        for (; void 0 !== wK;) {
          if (wK.hasFilteredFields) {
            const KK = wK.ref[VK];
            if (this.changes.has(KK)) break;
            iK.push(wK)
          }
          wK = wK.parent?.[tK]
        }
        for (let pK = iK.length - 1; pK >= 0; pK--) this.changes.set(iK[pK].ref[VK], new Map)
      }
      remove(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cp,
          iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pK = KK?.[tK];
        if (!pK) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${Fp(KK)}`), this;
        const AK = pK.parent?.[tK];
        if (AK?.isStreamCollection) return this.unmarkVisible(pK), this.iterable && !iK && fp(this.items, this.items.indexOf(KK)),
          function(KK, wK, iK, pK, AK) {
            const XK = KK._stream;
            if (void 0 === XK) return !1;
            const VK = XK.pendingByView.get(wK);
            if (VK?.has(pK)) return VK.delete(pK), !1;
            const rK = XK.sentByView.get(wK);
            if (rK?.has(pK)) {
              rK.delete(pK);
              let KK = AK.get(iK);
              return void 0 === KK && (KK = new Map, AK.set(iK, KK)), KK.set(pK, aK.DELETE), !0
            }
          }(pK.parent, this.id, pK.parent[VK], pK.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(pK), this;
        if (pK.isStreamCollection) {
          this.unmarkVisible(pK), this.iterable && !iK && fp(this.items, this.items.indexOf(KK));
          const wK = pK.ref,
            AK = wK._stream;
          if (void 0 !== AK) {
            AK.pendingByView.get(this.id)?.clear();
            const KK = AK.sentByView.get(this.id);
            if (void 0 !== KK && KK.size > 0) {
              const iK = wK[VK];
              let pK = this.changes.get(iK);
              void 0 === pK && (pK = new Map, this.changes.set(iK, pK));
              for (const wK of KK) pK.set(wK, aK.DELETE);
              KK.clear()
            }
          }
          return this
        }
        this.unmarkVisible(pK), this.iterable && !iK && fp(this.items, this.items.indexOf(KK));
        const XK = pK.ref,
          rK = XK.constructor[Symbol.metadata],
          QK = XK[VK];
        this._touchAncestorsOf(pK);
        let WK = this.changes.get(QK);
        if (void 0 === WK && (WK = new Map, this.changes.set(QK, WK)), wK === cp) {
          const KK = pK.parent;
          if (KK && !Ew.isValidInstance(KK) && pK.isFiltered) {
            const wK = AK.isArray ? pK : pK.parentIndex,
              iK = KK[VK];
            let XK = this.changes.get(iK);
            void 0 === XK ? (XK = new Map, this.changes.set(iK, XK)) : XK.get(wK) === aK.ADD && this._dropPendingEntries(pK), XK.set(wK, aK.DELETE), this._recursiveDeleteVisibleChangeTree(pK)
          } else rK?.[bK]?.forEach((KK => this._removeViewField(pK, WK, KK)))
        } else {
          const KK = rK?.[CK];
          if (void 0 !== KK)
            for (let iK = wK; iK > 0; iK &= iK - 1) KK[iK & -iK]?.forEach((KK => this._removeViewField(pK, WK, KK)))
        }
        return void 0 === wK ? this.removeAllTagsOnTree(pK) : this.removeTag(pK, wK), this
      }
      has(KK) {
        return this.isVisible(KK[tK])
      }
      hasTag(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cp;
        return this.hasTagOnTree(KK[tK], wK)
      }
      subscribe(KK, wK) {
        const iK = KK?.[tK];
        if (!iK) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${Fp(KK)}`), this;
        if (void 0 === this._root && void 0 !== iK.root && this._bindRoot(iK.root), void 0 !== wK)
          if (iK.isStreamCollection) {
            const iK = Nw(KK);
            null === wK ? iK.priorityByView?.delete(this.id) : (iK.priorityByView ??= new Map).set(this.id, wK)
          } else {
            const wK = KK?.constructor?.name ?? "collection",
              pK = iK.parent;
            if (void 0 === pK) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${wK} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const KK = pK?.constructor?.[Symbol.metadata]?.[iK.parentIndex]?.name,
                aK = KK ? `${pK.constructor.name}#${KK}` : wK;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${aK} is a ${wK}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(iK)) return this;
        const pK = void 0 !== iK.parent && !this.isVisible(iK);
        if (pK ? (this.addParentOf(iK, cp), this._add(KK, cp, !1, !1)) : this.markVisible(iK), this._setSubscribed(iK), iK.isStreamCollection) {
          const wK = KK;
          iK.forEachChild(((KK, iK) => {
            Mw(wK, this.id, iK)
          }))
        } else pK || iK.forEachChild((KK => {
          this.markVisible(KK)
        }));
        return this
      }
      unsubscribe(KK) {
        const wK = KK?.[tK];
        if (!wK) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${Fp(KK)}`), this;
        if (!this.isSubscribed(wK)) return this;
        this._clearSubscribed(wK);
        const iK = wK.ref[VK];
        if (wK.isStreamCollection) {
          const wK = KK._stream;
          if (void 0 !== wK) {
            wK.pendingByView.get(this.id)?.clear();
            const KK = wK.sentByView.get(this.id);
            if (void 0 !== KK && KK.size > 0) {
              let wK = this.changes.get(iK);
              void 0 === wK && (wK = new Map, this.changes.set(iK, wK));
              for (const iK of KK) wK.set(iK, aK.DELETE);
              KK.clear()
            }
          }
        } else {
          const KK = wK.isArray;
          let pK = this.changes.get(iK);
          wK.forEachChild(((wK, AK) => {
            void 0 === pK && (pK = new Map, this.changes.set(iK, pK)), pK.set(KK ? wK : AK, aK.DELETE), this.unmarkVisible(wK)
          }))
        }
        return this.unmarkVisible(wK), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let KK = 0, wK = this.items.length; KK < wK; KK++) this.remove(this.items[KK], cp, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(KK) {
        let wK = this.isVisible(KK);
        if (!wK && KK.isVisibilitySharedWithParent)
          if (this.isVisible(KK.parent[tK])) this.markVisible(KK), wK = !0;
          else
            for (let iK = KK.extraParents; void 0 !== iK; iK = iK.next) {
              const pK = iK.ref[tK];
              if (pK.isFiltered && this.isVisible(pK)) {
                this.markVisible(KK), wK = !0;
                break
              }
            }
        return wK
      }
      _recursiveDeleteVisibleChangeTree(KK) {
        KK.forEachChild((KK => {
          this.unmarkVisible(KK), this._recursiveDeleteVisibleChangeTree(KK)
        }))
      }
      _dropPendingEntries(KK) {
        this.changes.delete(KK.ref[VK]), KK.forEachChild((KK => this._dropPendingEntries(KK)))
      }
      _removeViewField(KK, wK, iK) {
        const pK = wK.get(iK) === aK.ADD;
        wK.set(iK, aK.DELETE);
        const AK = KK.ref[KK.encDescriptor.names[iK]],
          XK = AK?.[tK];
        XK && (this.unmarkVisible(XK), this._recursiveDeleteVisibleChangeTree(XK), pK && this._dropPendingEntries(XK))
      }
    }

    function xp(KK) {
      KK.structSwitchEmitted || (KK.shouldEmitSwitch && (KK.buffer[KK.it.offset++] = 255, ww.number(KK.buffer, KK.ref[VK], KK.it)), KK.structSwitchEmitted = !0)
    }

    function yp(KK, wK) {
      mp(KK, wK, aK.ADD)
    }

    function zp(KK, wK) {
      if (wK._fullSyncGen === KK.gen) return;
      wK._fullSyncGen = KK.gen;
      if (!KK.hasView || KK.view.isChangeTreeVisible(wK)) {
        const iK = wK.encDescriptor;
        KK.changeTree = wK, KK.ref = wK.ref, KK.encoder = iK.encoder, KK.filter = iK.filter, KK.metadata = iK.metadata, KK.treeIsFiltered = wK.isFiltered, KK.isSchema = iK.isSchema, KK.filterBitmask = iK.filterBitmask, KK.tags = iK.tags, KK.structSwitchEmitted = !1, KK.shouldEmitSwitch = KK.hasView || KK.it.offset > KK.initialOffset || wK !== KK.rootChangeTree, wK.isArray && wK.collDirty.size > 0 && (wK.flags |= 512), Xi(wK, KK, yp)
      }
      ui(wK, KK, Sp)
    }

    function Sp(KK, wK, iK) {
      zp(KK, wK)
    }

    function mp(KK, wK, iK) {
      if (wK < 0) {
        if (KK.treeIsFiltered !== KK.emitFiltered) return;
        return xp(KK), void(KK.buffer[KK.it.offset++] = 255 & Math.abs(wK))
      }
      if ((KK.isSchema ? KK.treeIsFiltered || (wK < 32 ? 0 !== (KK.filterBitmask & 1 << wK) : void 0 !== KK.tags[wK]) : KK.treeIsFiltered) !== KK.emitFiltered) return;
      const pK = KK.isEncodeAll ? aK.ADD : iK;
      void 0 !== pK && (void 0 === KK.filter || KK.filter(KK.ref, wK, KK.view)) && (xp(KK), KK.encoder(KK.self, KK.buffer, KK.changeTree, wK, pK, KK.it, KK.isEncodeAll, KK.hasView, KK.metadata))
    }

    function Tp(KK, wK) {
      const iK = new Uint8Array(KK.length + wK.length);
      return iK.set(KK, 0), iK.set(wK, KK.length), iK
    }
    class Gp {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(Gp.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(KK, wK) {
        this.context = xw.cache(KK.constructor), this.root = wK ?? new dp(this.context), this.setState(KK)
      }
      setState(KK) {
        this.state = KK, this.state[tK].setRoot(this.root)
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
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          wK = arguments.length > 1 ? arguments[1] : void 0,
          iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : KK.offset;
        return this._encodeChannel(KK, wK, iK, pK, !1)
      }
      encodeUnreliable() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          wK = arguments.length > 1 ? arguments[1] : void 0,
          iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : KK.offset;
        return this._encodeChannel(KK, wK, iK, pK, !0)
      }
      _encodeChannel(KK, wK, iK, pK, aK) {
        this.root.pendingFilterRefresh.length > 0 && ri(this.root);
        const AK = void 0 !== wK,
          XK = this.state[tK],
          VK = this._encodeCtx;
        VK.self = this, VK.buffer = iK, VK.it = KK, VK.view = wK, VK.isEncodeAll = !1, VK.hasView = AK, VK.emitFiltered = AK;
        let rK = aK ? this.root.unreliableChanges : this.root.changes;
        for (; rK = rK.next;) {
          const iK = rK.changeTree;
          if (AK && !wK.isChangeTreeVisible(iK)) continue;
          const QK = aK ? iK.unreliableRecorder : iK;
          if (!QK || !QK.has()) continue;
          const WK = iK.encDescriptor;
          VK.changeTree = iK, VK.ref = iK.ref, VK.encoder = WK.encoder, VK.filter = WK.filter, VK.metadata = WK.metadata, VK.treeIsFiltered = iK.isFiltered, VK.isSchema = WK.isSchema, VK.filterBitmask = WK.filterBitmask, VK.tags = WK.tags, VK.structSwitchEmitted = !1, VK.isRootTree = iK === XK, VK.shouldEmitSwitch = AK || KK.offset > pK || !VK.isRootTree, QK.forEachWithCtx(VK, mp)
        }
        return aK || AK || !this._isStreamBroadcastMode || this._emitStreamBroadcast(iK, KK), KK.offset > iK.byteLength ? (iK = this._resizeBuffer(iK, KK.offset), KK.offset = pK, this._encodeChannel(KK, wK, iK, pK, aK)) : iK.subarray(0, KK.offset)
      }
      encodeFullSync(KK, wK, iK, pK) {
        let aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : KK.offset;
        this.root.pendingFilterRefresh.length > 0 && ri(this.root);
        const AK = void 0 !== pK,
          XK = this.state[tK],
          VK = this._encodeCtx;
        return VK.self = this, VK.buffer = wK, VK.it = KK, VK.view = pK, VK.isEncodeAll = !0, VK.hasView = AK, VK.emitFiltered = iK, VK.gen = ++this._fullSyncGen, VK.initialOffset = aK, VK.rootChangeTree = XK, zp(VK, XK), KK.offset > wK.byteLength ? (wK = this._resizeBuffer(wK, KK.offset), KK.offset = aK, this.encodeFullSync(KK, wK, iK, pK, aK)) : wK.subarray(0, KK.offset)
      }
      _resizeBuffer(KK, wK) {
        const iK = Math.ceil(wK / Gp.BUFFER_SIZE) * Gp.BUFFER_SIZE,
          pK = new Uint8Array(iK);
        return pK.set(KK), KK === this.sharedBuffer && (this.sharedBuffer = pK), pK
      }
      encodeAll() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(KK, wK, !1)
      }
      encodeAllView(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const aK = iK.offset;
        return pK = this.encodeFullSync(iK, pK, !0, KK, aK), Tp(pK.subarray(0, wK), pK.subarray(aK, iK.offset))
      }
      ensureCapacity(KK, wK) {
        if (wK + Gp.BUFFER_SIZE <= KK.byteLength) return KK;
        const iK = Math.ceil((wK + Gp.BUFFER_SIZE) / Gp.BUFFER_SIZE) * Gp.BUFFER_SIZE,
          pK = new Uint8Array(iK);
        return pK.set(KK.subarray(0, wK)), KK === this.sharedBuffer && (this.sharedBuffer = pK), pK
      }
      encodeView(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          AK = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const XK = iK.offset;
        this._emitStreamPriority(KK);
        for (const rK of KK.changes.keys()) {
          const wK = KK.changes.get(rK),
            AK = this.root.changeTrees[rK];
          if (void 0 === AK) {
            KK.changes.delete(rK);
            continue
          }
          if (0 === wK.size) continue;
          const XK = AK.encDescriptor,
            QK = XK.encoder,
            WK = XK.metadata,
            UK = AK.ref,
            sK = AK.refTarget;
          pK = this.ensureCapacity(pK, iK.offset), pK[iK.offset++] = 255, ww.number(pK, UK[VK], iK);
          for (const [rK, jK] of wK) {
            let wK;
            if (-1 === rK) {
              const KK = sK.tmpItems,
                wK = sK.deletedIndexes;
              for (let XK = 0; XK < KK.length; XK++) void 0 !== KK[XK] && !0 !== wK[XK] && QK(this, pK, AK, XK, aK.ADD, iK, !1, !0, WK);
              continue
            }
            if ("number" === typeof rK) wK = rK;
            else {
              const iK = rK.indexInParent(UK);
              if (void 0 === iK) continue;
              if (wK = iK, jK === aK.ADD && AK.getChange(wK) === aK.DELETE) {
                KK.changes.delete(rK.ref[VK]);
                continue
              }
            }
            QK(this, pK, AK, wK, void 0 !== sK[vK](wK) && jK || aK.DELETE, iK, !1, !0, WK)
          }
        }
        return KK.changes.clear(), pK = this.encode(iK, KK, pK), AK ? Tp(pK.subarray(0, wK), pK.subarray(XK, iK.offset)) : pK.subarray(XK, iK.offset)
      }
      encodeUnreliableView(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const aK = iK.offset;
        return pK = this.encodeUnreliable(iK, KK, pK, aK), Tp(pK.subarray(0, wK), pK.subarray(aK, iK.offset))
      }
      _emitStreamBroadcast(KK, wK) {
        const iK = this.root.streamTrees;
        for (const pK of iK) {
          const iK = pK,
            AK = iK[tK],
            XK = iK[VK];
          if (void 0 === XK) continue;
          const rK = iK._stream,
            QK = rK.broadcastDeletes,
            WK = rK.broadcastPending,
            UK = rK.sentBroadcast,
            sK = QK.size > 0,
            jK = WK.size > 0,
            RK = AK.encDescriptor,
            cK = RK.encoder,
            PK = RK.metadata;
          if (sK || jK) {
            if (KK[wK.offset++] = 255, ww.number(KK, XK, wK), sK) {
              for (const iK of QK) cK(this, KK, AK, iK, aK.DELETE, wK, !1, !1, PK);
              QK.clear()
            }
            const pK = rK.maxPerTick,
              jK = [];
            let RK = 0;
            const uK = [];
            for (const XK of WK) {
              if (RK >= pK) break;
              const VK = iK[vK](XK);
              void 0 !== VK ? (cK(this, KK, AK, XK, aK.ADD, wK, !1, !1, PK), UK.add(XK), jK.push(VK), uK.push(XK), RK++) : uK.push(XK)
            }
            for (const KK of uK) WK.delete(KK);
            for (const iK of jK) {
              const pK = iK[tK];
              if (void 0 === pK) continue;
              const AK = iK[VK];
              if (void 0 === AK) continue;
              KK[wK.offset++] = 255, ww.number(KK, AK, wK);
              const XK = pK.encDescriptor,
                rK = XK.encoder,
                QK = XK.metadata;
              pK.forEachLive((iK => {
                Ew.hasUnreliableAtIndex(QK, iK) || rK(this, KK, pK, iK, aK.ADD, wK, !1, !1, QK)
              }))
            }
          }
          for (const pK of UK) {
            const aK = iK[vK](pK);
            if (void 0 === aK) continue;
            const AK = aK[tK];
            if (void 0 === AK || !AK.has()) continue;
            const XK = aK[VK];
            if (void 0 === XK) continue;
            KK[wK.offset++] = 255, ww.number(KK, XK, wK);
            const rK = AK.encDescriptor,
              QK = rK.encoder,
              WK = rK.metadata;
            AK.forEach(((iK, pK) => {
              iK < 0 || Ew.hasUnreliableAtIndex(WK, iK) || QK(this, KK, AK, iK, pK, wK, !1, !1, WK)
            }))
          }
        }
      }
      _emitStreamPriority(KK) {
        const wK = this.root.streamTrees;
        if (0 === wK.size) return;
        const iK = KK.id;
        for (const pK of wK) {
          const wK = pK,
            AK = wK._stream,
            XK = AK.pendingByView.get(iK);
          if (void 0 === XK || 0 === XK.size) continue;
          const rK = AK.priorityByView?.get(iK),
            QK = void 0 !== rK,
            WK = AK.priority,
            UK = AK.maxPerTick,
            sK = [],
            jK = [];
          if (QK || void 0 !== WK) {
            const iK = [],
              pK = [];
            let aK = 0;
            for (const AK of XK) {
              const XK = wK[vK](AK);
              if (void 0 === XK) {
                jK.push(AK);
                continue
              }
              const VK = QK ? rK(XK) : WK(KK, XK);
              if (aK < UK) {
                let KK = aK++;
                for (; KK > 0 && pK[KK - 1] < VK;) pK[KK] = pK[KK - 1], iK[KK] = iK[KK - 1], KK--;
                pK[KK] = VK, iK[KK] = AK
              } else if (VK > pK[UK - 1]) {
                let KK = UK - 1;
                for (; KK > 0 && pK[KK - 1] < VK;) pK[KK] = pK[KK - 1], iK[KK] = iK[KK - 1], KK--;
                pK[KK] = VK, iK[KK] = AK
              }
            }
            for (let KK = 0; KK < aK; KK++) sK.push(iK[KK])
          } else
            for (const KK of XK) {
              if (sK.length >= UK) break;
              sK.push(KK)
            }
          for (const KK of jK) XK.delete(KK);
          const RK = sK.length;
          let cK = AK.sentByView.get(iK);
          void 0 === cK && (cK = new Set, AK.sentByView.set(iK, cK));
          for (let iK = 0; iK < RK; iK++) {
            const pK = sK[iK],
              AK = wK[vK](pK);
            if (void 0 === AK) {
              XK.delete(pK);
              continue
            }
            KK._addImmediate(AK);
            const rK = AK[tK];
            if (void 0 !== rK) {
              const wK = AK[VK];
              let iK = KK.changes.get(wK);
              void 0 === iK && (iK = new Map, KK.changes.set(wK, iK));
              const pK = rK.metadata;
              rK.forEachLive((KK => {
                Ew.hasUnreliableAtIndex(pK, KK) || iK.set(KK, aK.ADD)
              }))
            }
            XK.delete(pK), cK.add(pK)
          }
        }
      }
      discardChanges() {
        const KK = this.root.changes;
        let wK = KK.next;
        const iK = this.root;
        for (; wK;) {
          const KK = wK.next;
          wK.changeTree.endEncode(), iK.releaseNode(wK), wK = KK
        }
        KK.next = void 0, KK.tail = void 0
      }
      discardUnreliableChanges() {
        const KK = this.root.unreliableChanges;
        let wK = KK.next;
        const iK = this.root;
        for (; wK;) {
          const KK = wK.next;
          wK.changeTree.endEncodeUnreliable(), iK.releaseNode(wK), wK = KK
        }
        KK.next = void 0, KK.tail = void 0
      }
      tryEncodeTypeId(KK, wK, iK, pK) {
        const aK = this.context.getTypeId(wK),
          AK = this.context.getTypeId(iK);
        void 0 !== AK ? aK !== AK && (KK[pK.offset++] = 213, ww.number(KK, AK, pK)) : console.warn(`@colyseus/schema WARNING: Class "${iK.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const KK = this.root;
        if (0 === KK.streamTrees.size) return !1;
        const wK = 0 === KK.activeViews.size;
        for (const iK of KK.streamTrees)
          if (wK ? Jw(iK) : Dw(iK, KK)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class Ep extends Error {
      constructor(KK) {
        super(KK), this.name = "DecodingWarning"
      }
    }
    const kp = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class lp {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(KK, wK) {
        let iK = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(KK, wK), void 0 === wK[VK] ? (kp.value = KK, Object.defineProperty(wK, VK, kp)) : wK[VK] !== KK && (wK[VK] = KK), iK && (this.refCount[KK] = (this.refCount[KK] || 0) + 1), this.deletedRefs.has(KK) && this.deletedRefs.delete(KK)
      }
      removeRef(KK) {
        const wK = this.refCount[KK];
        if (void 0 !== wK)
          if (0 !== wK)(this.refCount[KK] = wK - 1) <= 0 && this.deletedRefs.add(KK);
          else try {
            const wK = this.refs.get(KK);
            throw new Ep(`trying to remove refId '${KK}' with 0 refCount (${wK.constructor.name}: ${JSON.stringify(wK)})`)
          } catch (Qa) {
            console.warn(Qa)
          } else try {
            throw new Ep("trying to remove refId that doesn't exist: " + KK)
          } catch (Qa) {
            console.warn(Qa)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((KK => {
          if (this.refCount[KK] > 0) return;
          const wK = this.refs.get(KK),
            iK = wK.constructor[Symbol.metadata];
          if (null != iK)
            for (const pK in iK) {
              const KK = wK[iK[pK].name];
              if ("object" === typeof KK && KK) {
                const wK = KK[VK];
                void 0 === wK || this.deletedRefs.has(wK) || this.removeRef(wK)
              }
            } else "function" === typeof wK[RK] && Array.from(wK.values()).forEach((KK => {
              const wK = KK[VK];
              void 0 === wK || this.deletedRefs.has(wK) || this.removeRef(wK)
            }));
          this.refs.delete(KK), delete this.refCount[KK], delete this.callbacks[KK]
        })), this.deletedRefs.clear()
      }
      addCallback(KK, wK, iK) {
        if (void 0 === KK) {
          const KK = "number" === typeof wK ? aK[wK] : wK;
          throw new Error(`Can't addCallback on '${KK}' (refId is undefined)`)
        }
        return this.callbacks[KK] || (this.callbacks[KK] = {}), this.callbacks[KK][wK] || (this.callbacks[KK][wK] = []), this.callbacks[KK][wK].push(iK), () => this.removeCallback(KK, wK, iK)
      }
      removeCallback(KK, wK, iK) {
        const pK = this.callbacks?.[KK]?.[wK]?.indexOf(iK);
        void 0 !== pK && -1 !== pK && fp(this.callbacks[KK][wK], pK)
      }
    }
    class np {
      context;
      state;
      root;
      currentRefId = 0;
      XM;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(KK, wK) {
        this.setState(KK), this.context = wK || new xw(KK.constructor)
      }
      setState(KK) {
        this.state = KK, this.root = new lp, this.root.addRef(0, KK)
      }
      decode(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const aK = void 0 !== this.XM ? [] : null,
          AK = this.root,
          XK = KK.byteLength;
        let VK = iK.constructor[WK];
        for (this.currentRefId = 0; wK.offset < XK;) {
          if (KK[wK.offset] == pK) {
            wK.offset++, iK[YK]?.();
            const pK = Yw.number(KK, wK),
              aK = AK.refs.get(pK);
            aK ? (iK = aK, VK = iK.constructor[WK], this.currentRefId = pK) : (console.error(`"refId" not found: ${pK}`, {
              previousRef: iK,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(KK, wK, XK));
            continue
          } - 1 !== VK(this, KK, wK, iK, aK) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(KK, wK, XK))
        }
        return iK[YK]?.(), null !== this.resyncVisited && function(KK, wK) {
          KK.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : zi(KK, KK.state, new Set, wK)
        }(this, aK), null !== aK && this.XM?.(aK), AK.garbageCollectDeletedRefs(), aK
      }
      decodeResync(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(KK, wK)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(KK, wK, iK) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const aK = {
          offset: wK.offset
        };
        for (; wK.offset < iK && (KK[wK.offset] !== pK || (aK.offset = wK.offset + 1, !this.root.refs.has(Yw.number(KK, aK))));) wK.offset++
      }
      getInstanceType(KK, wK, iK) {
        let pK;
        if (213 === KK[wK.offset]) {
          wK.offset++;
          const iK = Yw.number(KK, wK);
          pK = this.context.get(iK)
        }
        return pK || iK
      }
      createInstanceOfType(KK) {
        return KK.initializeForDecoder()
      }
      removeChildRefs(KK, wK) {
        const iK = "string" !== typeof KK[RK],
          pK = KK[VK];
        KK.forEach(((AK, XK) => {
          wK?.push({
            ref: KK,
            refId: pK,
            op: aK.DELETE,
            field: XK,
            value: void 0,
            previousValue: AK
          }), iK && this.root.removeRef(AK[VK])
        }))
      }
    }
    const Bp = Dp({
        min: Rp.float64(),
        max: Rp.float64(),
        bits: Rp.uint8(),
        mode: Rp.uint8()
      }, "QuantizedDescriptor"),
      Ka = Dp({
        name: Rp.string(),
        type: Rp.string(),
        referencedType: Rp.number(),
        childPrimitive: Rp.string(),
        quantized: Rp.ref(Bp).optional()
      }, "ReflectionField"),
      wa = Dp({
        id: Rp.number(),
        extendsId: Rp.number(),
        fields: Rp.array(Ka)
      }, "ReflectionType"),
      ia = Dp({
        types: Rp.array(wa),
        rootType: Rp.number()
      }, "Reflection");

    function pa(KK) {
      const wK = KK.root,
        iK = wK.callbacks,
        pK = new WeakMap;
      let AK;

      function XK(KK, iK) {
        let QK = iK.instance?.constructor[Symbol.metadata] || KK,
          WK = iK.instance && "function" === typeof iK.instance.forEach || KK && !Mp.is(KK);
        if (QK && !WK) {
          const KK = function(KK, aK, XK, rK) {
            return rK && void 0 !== iK.instance[aK] && !pK.has(AK) && XK(iK.instance[aK], void 0), wK.addCallback(KK[VK], aK, XK)
          };
          return new Proxy({
            listen: function(wK, aK) {
              let XK = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (iK.instance) return KK(iK.instance, wK, aK, XK);
              {
                let VK = () => {};
                return iK.onInstanceAvailable(((iK, rK) => {
                  VK = KK(iK, wK, aK, XK && rK && !pK.has(AK))
                })), () => VK()
              }
            },
            onChange: function(KK) {
              return wK.addCallback(iK.instance[VK], aK.REPLACE, KK)
            },
            bindTo: function(KK, pK) {
              return pK || (pK = Object.keys(QK).map((KK => QK[KK].name))), wK.addCallback(iK.instance[VK], aK.REPLACE, (() => {
                pK.forEach((wK => KK[wK] = iK.instance[wK]))
              }))
            }
          }, {
            get(KK, wK) {
              const pK = QK[QK[wK]];
              if (pK) {
                const KK = iK.instance?.[wK],
                  aK = pK => {
                    const aK = rK(iK.instance).listen(wK, ((KK, wK) => {
                      pK(KK, !1), aK?.()
                    }), !1);
                    void 0 !== KK?.[VK] && pK(KK, !0)
                  };
                return XK(pK.type, {
                  instance: void 0 !== KK?.[VK] && KK,
                  parentInstance: iK.instance,
                  onInstanceAvailable: aK
                })
              }
              return KK[wK]
            },
            has: (KK, wK) => void 0 !== QK[wK],
            set(KK, wK, iK) {
              throw new Error("not allowed")
            },
            deleteProperty(KK, wK) {
              throw new Error("not allowed")
            }
          })
        } {
          const KK = function(KK, iK, XK) {
              return XK && KK.forEach(((KK, wK) => iK(KK, wK))), wK.addCallback(KK[VK], aK.ADD, ((KK, wK) => {
                pK.set(iK, !0), AK = iK, iK(KK, wK), pK.delete(iK), AK = void 0
              }))
            },
            XK = function(KK, iK) {
              return wK.addCallback(KK[VK], aK.DELETE, iK)
            },
            rK = function(KK, iK) {
              return wK.addCallback(KK[VK], aK.REPLACE, iK)
            };
          return new Proxy({
            cD: function(wK) {
              let aK = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (iK.instance) return KK(iK.instance, wK, aK && !pK.has(AK));
              if (iK.onInstanceAvailable) {
                let XK = () => {};
                return iK.onInstanceAvailable(((iK, VK) => {
                  XK = KK(iK, wK, aK && VK && !pK.has(AK))
                })), () => XK()
              }
            },
            QJ: function(KK) {
              if (iK.instance) return XK(iK.instance, KK);
              if (iK.onInstanceAvailable) {
                let wK = () => {};
                return iK.onInstanceAvailable((iK => {
                  wK = XK(iK, KK)
                })), () => wK()
              }
            },
            onChange: function(KK) {
              if (iK.instance) return rK(iK.instance, KK);
              if (iK.onInstanceAvailable) {
                let wK = () => {};
                return iK.onInstanceAvailable((iK => {
                  wK = rK(iK, KK)
                })), () => wK()
              }
            }
          }, {
            get(KK, wK) {
              if (!KK[wK]) throw new Error(`Can't access '${wK}' through callback proxy. access the instance directly.`);
              return KK[wK]
            },
            has: (KK, wK) => void 0 !== KK[wK],
            set(KK, wK, iK) {
              throw new Error("not allowed")
            },
            deleteProperty(KK, wK) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function rK(KK) {
        return XK(void 0, {
          instance: KK
        })
      }
      return KK.XM = function(KK) {
        const wK = new Set;
        for (let pK = 0, AK = KK.length; pK < AK; pK++) {
          const AK = KK[pK],
            XK = AK.refId,
            rK = AK.ref,
            QK = iK[XK];
          if (QK) {
            if ((AK.op & aK.DELETE) === aK.DELETE && Mp.isSchema(AK.previousValue)) {
              const KK = iK[AK.previousValue[VK]]?.[aK.DELETE];
              for (let wK = KK?.length - 1; wK >= 0; wK--) KK[wK]()
            }
            if (Mp.isSchema(rK)) {
              if (!wK.has(XK)) {
                const KK = QK?.[aK.REPLACE];
                for (let wK = KK?.length - 1; wK >= 0; wK--) KK[wK]()
              }
              if (QK.hasOwnProperty(AK.field)) {
                const KK = QK[AK.field];
                for (let wK = KK?.length - 1; wK >= 0; wK--) KK[wK](AK.value, AK.previousValue)
              }
            } else {
              if ((AK.op & aK.DELETE) === aK.DELETE) {
                if (void 0 !== AK.previousValue) {
                  const KK = QK[aK.DELETE];
                  for (let wK = KK?.length - 1; wK >= 0; wK--) KK[wK](AK.previousValue, AK.dynamicIndex ?? AK.field)
                }
                if ((AK.op & aK.ADD) === aK.ADD) {
                  const KK = QK[aK.ADD];
                  for (let wK = KK?.length - 1; wK >= 0; wK--) KK[wK](AK.value, AK.dynamicIndex ?? AK.field)
                }
              } else if ((AK.op & aK.ADD) === aK.ADD && AK.previousValue !== AK.value) {
                const KK = QK[aK.ADD];
                for (let wK = KK?.length - 1; wK >= 0; wK--) KK[wK](AK.value, AK.dynamicIndex ?? AK.field)
              }
              if (AK.value !== AK.previousValue && (void 0 !== AK.value || void 0 !== AK.previousValue)) {
                const KK = QK[aK.REPLACE];
                for (let wK = KK?.length - 1; wK >= 0; wK--) KK[wK](AK.value, AK.dynamicIndex ?? AK.field)
              }
            }
            wK.add(XK)
          }
        }
      }, rK
    }

    function aa(KK, wK) {
      KK.XM = wK
    }
    ia.encode = function(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const iK = KK.context,
        pK = new ia,
        aK = new Gp(pK),
        AK = iK.schemas.get(KK.state.constructor);
      AK > 0 && (pK.rootType = AK);
      const XK = new Set,
        VK = {},
        rK = KK => {
          if (void 0 === KK.extendsId || XK.has(KK.extendsId)) {
            XK.add(KK.id), pK.types.push(KK);
            const wK = VK[KK.id];
            void 0 !== wK && (delete VK[KK.id], wK.forEach((KK => rK(KK))))
          } else void 0 === VK[KK.extendsId] && (VK[KK.extendsId] = []), VK[KK.extendsId].push(KK)
        };
      iK.schemas.forEach(((KK, wK) => {
        const pK = new wa;
        pK.id = Number(KK);
        const aK = Object.getPrototypeOf(wK);
        aK !== Mp && (pK.extendsId = iK.schemas.get(aK));
        const AK = wK[Symbol.metadata];
        if (AK !== aK[Symbol.metadata]) {
          const KK = AK[hK] ?? -1;
          for (let wK = 0; wK <= KK; wK++) {
            const KK = AK[wK];
            if (void 0 === KK) continue;
            const aK = KK.name;
            if (!Object.prototype.hasOwnProperty.call(AK, aK)) continue;
            const XK = new Ka;
            let VK;
            if (XK.name = aK, "string" === typeof KK.type) VK = KK.type;
            else if (ew(KK.type)) {
              const wK = KK.type.quantized;
              VK = "quantized";
              const iK = new Bp;
              iK.min = wK.min, iK.max = wK.max, iK.bits = wK.bits, iK.mode = wK.wrap ? 1 : 0, XK.quantized = iK
            } else {
              let wK;
              Mp.is(KK.type) ? (VK = "ref", wK = KK.type) : (VK = Object.keys(KK.type)[0], "string" === typeof KK.type[VK] ? XK.childPrimitive = KK.type[VK] : wK = KK.type[VK]), XK.referencedType = wK ? iK.getTypeId(wK) : -1
            }
            XK.type = VK, pK.fields.push(XK)
          }
        }
        rK(pK)
      }));
      for (const QK in VK) VK[QK].forEach((KK => pK.types.push(KK)));
      return aK.encodeAll(wK).slice(0, wK.offset)
    }, ia.decode = function(KK, wK) {
      const iK = new ia;
      new np(iK).decode(KK, wK);
      const pK = new xw;
      iK.types.forEach((KK => {
        const wK = pK.get(KK.extendsId) ?? Mp,
          iK = class extends wK {};
        xw.register(iK), pK.add(iK, KK.id)
      }), {});
      iK.types.forEach((KK => {
        const wK = pK.get(KK.id),
          aK = Ew.initialize(wK),
          AK = [];
        let XK = KK;
        do {
          AK.push(XK), XK = iK.types.find((KK => KK.id === XK.extendsId))
        } while (XK);
        let VK = 0;
        AK.reverse().forEach((KK => {
          ((KK, wK, iK) => {
            wK.fields.forEach(((wK, aK) => {
              const AK = iK + aK;
              if (void 0 !== wK.quantized) {
                const iK = wK.quantized;
                Ew.addField(KK, AK, wK.name, {
                  quantized: fw({
                    min: iK.min,
                    max: iK.max,
                    bits: iK.bits,
                    mode: 1 === iK.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== wK.referencedType) {
                const iK = wK.type,
                  aK = pK.get(wK.referencedType) ?? wK.childPrimitive;
                "ref" === iK ? Ew.addField(KK, AK, wK.name, aK) : Ew.addField(KK, AK, wK.name, {
                  [iK]: aK
                })
              } else Ew.addField(KK, AK, wK.name, wK.type)
            }))
          })(aK, KK, VK), VK += KK.fields.length
        }))
      }));
      const aK = new(pK.get(iK.rootType || 0));
      return new np(aK, pK)
    }, ia.makeEncodable = function(KK) {
      const wK = KK[Symbol.metadata];
      if (!wK) return KK;
      const iK = wK[hK];
      if (void 0 === iK) return KK;
      for (let pK = 0; pK <= iK; pK++) {
        const iK = wK[pK];
        iK && Ew.defineField(KK, wK, pK, iK.name, iK.type)
      }
      return Object.prototype.hasOwnProperty.call(KK, LK) && delete KK[LK], KK
    };
    class Aa {
      ZU;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(KK) {
        this.ZU = KK, this.ZU.XM = this.XM.bind(this)
      }
      get callbacks() {
        return this.ZU.root.callbacks
      }
      get state() {
        return this.ZU.state
      }
      addCallback(KK, wK, iK) {
        return this.ZU.root.addCallback(KK, wK, iK)
      }
      addCallbackOrWaitCollectionAvailable(KK, wK, iK, pK) {
        let AK = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          XK = () => {};
        const rK = () => XK(),
          QK = KK[wK];
        if (QK && void 0 !== QK[VK]) return AK = AK && !1 === this.isTriggering, iK === aK.ADD && AK && QK.forEach(((KK, wK) => {
          pK(KK, wK)
        })), this.addCallback(QK[VK], iK, pK);
        {
          let aK;
          return aK = this.addCallback(KK[VK], wK, ((KK, wK) => {
            null !== KK && void 0 !== KK && (aK(), XK = this.addCallback(KK[VK], iK, pK))
          })), XK = aK, rK
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(KK, wK, iK) {
        let pK = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        pK = pK && !1 === this.isTriggering;
        const aK = KK[wK];
        return pK && null !== aK && void 0 !== aK && iK(aK, void 0), this.addCallback(KK[VK], wK, iK)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const KK = arguments.length <= 0 ? void 0 : arguments[0],
            wK = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(KK[VK], aK.REPLACE, wK)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], aK.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], aK.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      cD() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], aK.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], aK.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      QJ() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], aK.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], aK.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(KK, wK, iK) {
        let pK = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const AK = KK.constructor[Symbol.metadata];
        iK || (iK = Object.keys(AK).filter((KK => !isNaN(Number(KK)))).map((KK => AK[KK].name)));
        const XK = () => {
          for (const pK of iK) {
            const iK = KK[pK];
            void 0 !== iK && (wK[pK] = iK)
          }
        };
        return pK && XK(), this.addCallback(KK[VK], aK.REPLACE, XK)
      }
      XM(KK) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let wK = 0, iK = KK.length; wK < iK; wK++) {
          const iK = KK[wK],
            pK = iK.refId,
            AK = iK.ref,
            XK = this.callbacks[pK];
          if (XK) {
            if ((iK.op & aK.DELETE) === aK.DELETE && Mp.isSchema(iK.previousValue)) {
              const KK = iK.previousValue[VK],
                wK = this.callbacks[KK]?.[aK.DELETE];
              if (wK)
                for (let iK = wK.length - 1; iK >= 0; iK--) try {
                  wK[iK]()
                } catch (Qa) {
                  console.error(Qa)
                }
            }
            if (Mp.isSchema(AK)) {
              if (!this.uniqueRefIds.has(pK)) {
                const KK = XK[aK.REPLACE];
                if (KK)
                  for (let wK = KK.length - 1; wK >= 0; wK--) try {
                    KK[wK]()
                  } catch (Qa) {
                    console.error(Qa)
                  }
              }
              const KK = XK[iK.field];
              if (KK)
                for (let wK = KK.length - 1; wK >= 0; wK--) try {
                  KK[wK](iK.value, iK.previousValue)
                } catch (Qa) {
                  console.error(Qa)
                }
            } else {
              const KK = iK.dynamicIndex ?? iK.field;
              if ((iK.op & aK.DELETE) === aK.DELETE) {
                if (void 0 !== iK.previousValue) {
                  const wK = XK[aK.DELETE];
                  if (wK)
                    for (let pK = wK.length - 1; pK >= 0; pK--) try {
                      wK[pK](iK.previousValue, KK)
                    } catch (Qa) {
                      console.error(Qa)
                    }
                }
                if ((iK.op & aK.ADD) === aK.ADD) {
                  const wK = XK[aK.ADD];
                  if (wK)
                    for (let pK = wK.length - 1; pK >= 0; pK--) try {
                      wK[pK](iK.value, KK)
                    } catch (Qa) {
                      console.error(Qa)
                    }
                }
              } else if ((iK.op & aK.ADD) === aK.ADD && iK.previousValue !== iK.value) {
                const wK = XK[aK.ADD];
                if (wK)
                  for (let pK = wK.length - 1; pK >= 0; pK--) try {
                    wK[pK](iK.value, KK)
                  } catch (Qa) {
                    console.error(Qa)
                  }
              }
              if (iK.value !== iK.previousValue) {
                const wK = XK[aK.REPLACE];
                if (wK)
                  for (let pK = wK.length - 1; pK >= 0; pK--) try {
                    wK[pK](KK, iK.value)
                  } catch (Qa) {
                    console.error(Qa)
                  }
              }
            }
            this.uniqueRefIds.add(pK)
          }
        }
        this.isTriggering = !1
      }
    }
    const Xa = {
      get(KK) {
        if (KK instanceof np) return new Aa(KK);
        if ("ZU" in KK.rY) return new Aa(KK.rY.ZU);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(KK) {
        if (KK instanceof np) return pa(KK);
        if ("ZU" in KK.rY) return pa(KK.rY.ZU);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (KK, wK) => aa(KK, wK)
    };
    class Va {
      _free = [];
      _factory;
      _maxSize;
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = KK, this._maxSize = wK.maxSize ?? 1 / 0;
        const iK = wK.preallocate ?? 0;
        for (let pK = 0; pK < iK; pK++) this._free.push(KK())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(KK) {
        Mp.reset(KK), this._free.length < this._maxSize && this._free.push(KK)
      }
      get size() {
        return this._free.length
      }
    }

    function ra(KK) {
      return new Va((() => new KK), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    Iw("map", {
      constructor: Vp
    }), Iw("array", {
      constructor: Ap
    }), Iw("set", {
      constructor: Qp
    }), Iw("collection", {
      constructor: rp
    })
  },
  14234: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      __addDisposableResource: () => fK,
      __assign: () => AK,
      __asyncDelegator: () => HK,
      __asyncGenerator: () => LK,
      __asyncValues: () => hK,
      __await: () => IK,
      __awaiter: () => jK,
      __classPrivateFieldGet: () => MK,
      __classPrivateFieldIn: () => dK,
      __classPrivateFieldSet: () => OK,
      __createBinding: () => RK,
      __decorate: () => VK,
      __disposeResources: () => oK,
      __esDecorate: () => QK,
      __exportStar: () => cK,
      __extends: () => aK,
      __generator: () => tK,
      __importDefault: () => JK,
      __importStar: () => DK,
      __makeTemplateObject: () => NK,
      __metadata: () => sK,
      __param: () => rK,
      __propKey: () => UK,
      __read: () => uK,
      __rest: () => XK,
      __rewriteRelativeImportExtension: () => FK,
      __runInitializers: () => WK,
      __setFunctionName: () => vK,
      __spread: () => YK,
      __spreadArray: () => gK,
      __spreadArrays: () => qK,
      __values: () => PK,
      default: () => ZK
    });
    var pK = function(KK, wK) {
      return pK = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(KK, wK) {
        KK.__proto__ = wK
      } || function(KK, wK) {
        for (var iK in wK) Object.prototype.hasOwnProperty.call(wK, iK) && (KK[iK] = wK[iK])
      }, pK(KK, wK)
    };

    function aK(KK, wK) {
      if ("function" !== typeof wK && null !== wK) throw new TypeError("Class extends value " + String(wK) + " is not a constructor or null");

      function iK() {
        this.constructor = KK
      }
      pK(KK, wK), KK.prototype = null === wK ? Object.create(wK) : (iK.prototype = wK.prototype, new iK)
    }
    var AK = function() {
      return AK = Object.assign || function(KK) {
        for (var wK, iK = 1, pK = arguments.length; iK < pK; iK++)
          for (var aK in wK = arguments[iK]) Object.prototype.hasOwnProperty.call(wK, aK) && (KK[aK] = wK[aK]);
        return KK
      }, AK.apply(this, arguments)
    };

    function XK(KK, wK) {
      var iK = {};
      for (var pK in KK) Object.prototype.hasOwnProperty.call(KK, pK) && wK.indexOf(pK) < 0 && (iK[pK] = KK[pK]);
      if (null != KK && "function" === typeof Object.getOwnPropertySymbols) {
        var aK = 0;
        for (pK = Object.getOwnPropertySymbols(KK); aK < pK.length; aK++) wK.indexOf(pK[aK]) < 0 && Object.prototype.propertyIsEnumerable.call(KK, pK[aK]) && (iK[pK[aK]] = KK[pK[aK]])
      }
      return iK
    }

    function VK(KK, wK, iK, pK) {
      var aK, AK = arguments.length,
        XK = AK < 3 ? wK : null === pK ? pK = Object.getOwnPropertyDescriptor(wK, iK) : pK;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) XK = Reflect.decorate(KK, wK, iK, pK);
      else
        for (var VK = KK.length - 1; VK >= 0; VK--)(aK = KK[VK]) && (XK = (AK < 3 ? aK(XK) : AK > 3 ? aK(wK, iK, XK) : aK(wK, iK)) || XK);
      return AK > 3 && XK && Object.defineProperty(wK, iK, XK), XK
    }

    function rK(KK, wK) {
      return function(iK, pK) {
        wK(iK, pK, KK)
      }
    }

    function QK(KK, wK, iK, pK, aK, AK) {
      function XK(KK) {
        if (void 0 !== KK && "function" !== typeof KK) throw new TypeError("Function expected");
        return KK
      }
      for (var VK, rK = pK.kind, QK = "getter" === rK ? "get" : "setter" === rK ? "set" : "value", WK = !wK && KK ? pK.static ? KK : KK.prototype : null, UK = wK || (WK ? Object.getOwnPropertyDescriptor(WK, pK.name) : {}), vK = !1, sK = iK.length - 1; sK >= 0; sK--) {
        var jK = {};
        for (var tK in pK) jK[tK] = "access" === tK ? {} : pK[tK];
        for (var tK in pK.access) jK.access[tK] = pK.access[tK];
        jK.addInitializer = function(KK) {
          if (vK) throw new TypeError("Cannot add initializers after decoration has completed");
          AK.push(XK(KK || null))
        };
        var RK = (0, iK[sK])("accessor" === rK ? {
          get: UK.get,
          set: UK.set
        } : UK[QK], jK);
        if ("accessor" === rK) {
          if (void 0 === RK) continue;
          if (null === RK || "object" !== typeof RK) throw new TypeError("Object expected");
          (VK = XK(RK.get)) && (UK.get = VK), (VK = XK(RK.set)) && (UK.set = VK), (VK = XK(RK.init)) && aK.unshift(VK)
        } else(VK = XK(RK)) && ("field" === rK ? aK.unshift(VK) : UK[QK] = VK)
      }
      WK && Object.defineProperty(WK, pK.name, UK), vK = !0
    }

    function WK(KK, wK, iK) {
      for (var pK = arguments.length > 2, aK = 0; aK < wK.length; aK++) iK = pK ? wK[aK].call(KK, iK) : wK[aK].call(KK);
      return pK ? iK : void 0
    }

    function UK(KK) {
      return "symbol" === typeof KK ? KK : "".concat(KK)
    }

    function vK(KK, wK, iK) {
      return "symbol" === typeof wK && (wK = wK.description ? "[".concat(wK.description, "]") : ""), Object.defineProperty(KK, "name", {
        configurable: !0,
        value: iK ? "".concat(iK, " ", wK) : wK
      })
    }

    function sK(KK, wK) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(KK, wK)
    }

    function jK(KK, wK, iK, pK) {
      return new(iK || (iK = Promise))((function(aK, AK) {
        function XK(KK) {
          try {
            rK(pK.next(KK))
          } catch (wK) {
            AK(wK)
          }
        }

        function VK(KK) {
          try {
            rK(pK.throw(KK))
          } catch (wK) {
            AK(wK)
          }
        }

        function rK(KK) {
          var wK;
          KK.done ? aK(KK.value) : (wK = KK.value, wK instanceof iK ? wK : new iK((function(KK) {
            KK(wK)
          }))).then(XK, VK)
        }
        rK((pK = pK.apply(KK, wK || [])).next())
      }))
    }

    function tK(KK, wK) {
      var iK, pK, aK, AK = {
          label: 0,
          sent: function() {
            if (1 & aK[0]) throw aK[1];
            return aK[1]
          },
          trys: [],
          ops: []
        },
        XK = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return XK.next = VK(0), XK.throw = VK(1), XK.return = VK(2), "function" === typeof Symbol && (XK[Symbol.iterator] = function() {
        return this
      }), XK;

      function VK(VK) {
        return function(rK) {
          return function(VK) {
            if (iK) throw new TypeError("Generator is already executing.");
            for (; XK && (XK = 0, VK[0] && (AK = 0)), AK;) try {
              if (iK = 1, pK && (aK = 2 & VK[0] ? pK.return : VK[0] ? pK.throw || ((aK = pK.return) && aK.call(pK), 0) : pK.next) && !(aK = aK.call(pK, VK[1])).done) return aK;
              switch (pK = 0, aK && (VK = [2 & VK[0], aK.value]), VK[0]) {
                case 0:
                case 1:
                  aK = VK;
                  break;
                case 4:
                  return AK.label++, {
                    value: VK[1],
                    done: !1
                  };
                case 5:
                  AK.label++, pK = VK[1], VK = [0];
                  continue;
                case 7:
                  VK = AK.ops.pop(), AK.trys.pop();
                  continue;
                default:
                  if (!(aK = (aK = AK.trys).length > 0 && aK[aK.length - 1]) && (6 === VK[0] || 2 === VK[0])) {
                    AK = 0;
                    continue
                  }
                  if (3 === VK[0] && (!aK || VK[1] > aK[0] && VK[1] < aK[3])) {
                    AK.label = VK[1];
                    break
                  }
                  if (6 === VK[0] && AK.label < aK[1]) {
                    AK.label = aK[1], aK = VK;
                    break
                  }
                  if (aK && AK.label < aK[2]) {
                    AK.label = aK[2], AK.ops.push(VK);
                    break
                  }
                  aK[2] && AK.ops.pop(), AK.trys.pop();
                  continue
              }
              VK = wK.call(KK, AK)
            } catch (rK) {
              VK = [6, rK], pK = 0
            } finally {
              iK = aK = 0
            }
            if (5 & VK[0]) throw VK[1];
            return {
              value: VK[0] ? VK[1] : void 0,
              done: !0
            }
          }([VK, rK])
        }
      }
    }
    var RK = Object.create ? function(KK, wK, iK, pK) {
      void 0 === pK && (pK = iK);
      var aK = Object.getOwnPropertyDescriptor(wK, iK);
      aK && !("get" in aK ? !wK.__esModule : aK.writable || aK.configurable) || (aK = {
        enumerable: !0,
        get: function() {
          return wK[iK]
        }
      }), Object.defineProperty(KK, pK, aK)
    } : function(KK, wK, iK, pK) {
      void 0 === pK && (pK = iK), KK[pK] = wK[iK]
    };

    function cK(KK, wK) {
      for (var iK in KK) "default" === iK || Object.prototype.hasOwnProperty.call(wK, iK) || RK(wK, KK, iK)
    }

    function PK(KK) {
      var wK = "function" === typeof Symbol && Symbol.iterator,
        iK = wK && KK[wK],
        pK = 0;
      if (iK) return iK.call(KK);
      if (KK && "number" === typeof KK.length) return {
        next: function() {
          return KK && pK >= KK.length && (KK = void 0), {
            value: KK && KK[pK++],
            done: !KK
          }
        }
      };
      throw new TypeError(wK ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function uK(KK, wK) {
      var iK = "function" === typeof Symbol && KK[Symbol.iterator];
      if (!iK) return KK;
      var pK, aK, AK = iK.call(KK),
        XK = [];
      try {
        for (;
          (void 0 === wK || wK-- > 0) && !(pK = AK.next()).done;) XK.push(pK.value)
      } catch (VK) {
        aK = {
          error: VK
        }
      } finally {
        try {
          pK && !pK.done && (iK = AK.return) && iK.call(AK)
        } finally {
          if (aK) throw aK.error
        }
      }
      return XK
    }

    function YK() {
      for (var KK = [], wK = 0; wK < arguments.length; wK++) KK = KK.concat(uK(arguments[wK]));
      return KK
    }

    function qK() {
      for (var KK = 0, wK = 0, iK = arguments.length; wK < iK; wK++) KK += arguments[wK].length;
      var pK = Array(KK),
        aK = 0;
      for (wK = 0; wK < iK; wK++)
        for (var AK = arguments[wK], XK = 0, VK = AK.length; XK < VK; XK++, aK++) pK[aK] = AK[XK];
      return pK
    }

    function gK(KK, wK, iK) {
      if (iK || 2 === arguments.length)
        for (var pK, aK = 0, AK = wK.length; aK < AK; aK++) !pK && aK in wK || (pK || (pK = Array.prototype.slice.call(wK, 0, aK)), pK[aK] = wK[aK]);
      return KK.concat(pK || Array.prototype.slice.call(wK))
    }

    function IK(KK) {
      return this instanceof IK ? (this.v = KK, this) : new IK(KK)
    }

    function LK(KK, wK, iK) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var pK, aK = iK.apply(KK, wK || []),
        AK = [];
      return pK = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), XK("next"), XK("throw"), XK("return", (function(KK) {
        return function(wK) {
          return Promise.resolve(wK).then(KK, QK)
        }
      })), pK[Symbol.asyncIterator] = function() {
        return this
      }, pK;

      function XK(KK, wK) {
        aK[KK] && (pK[KK] = function(wK) {
          return new Promise((function(iK, pK) {
            AK.push([KK, wK, iK, pK]) > 1 || VK(KK, wK)
          }))
        }, wK && (pK[KK] = wK(pK[KK])))
      }

      function VK(KK, wK) {
        try {
          (iK = aK[KK](wK)).value instanceof IK ? Promise.resolve(iK.value.v).then(rK, QK) : WK(AK[0][2], iK)
        } catch (pK) {
          WK(AK[0][3], pK)
        }
        var iK
      }

      function rK(KK) {
        VK("next", KK)
      }

      function QK(KK) {
        VK("throw", KK)
      }

      function WK(KK, wK) {
        KK(wK), AK.shift(), AK.length && VK(AK[0][0], AK[0][1])
      }
    }

    function HK(KK) {
      var wK, iK;
      return wK = {}, pK("next"), pK("throw", (function(KK) {
        throw KK
      })), pK("return"), wK[Symbol.iterator] = function() {
        return this
      }, wK;

      function pK(pK, aK) {
        wK[pK] = KK[pK] ? function(wK) {
          return (iK = !iK) ? {
            value: IK(KK[pK](wK)),
            done: !1
          } : aK ? aK(wK) : wK
        } : aK
      }
    }

    function hK(KK) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var wK, iK = KK[Symbol.asyncIterator];
      return iK ? iK.call(KK) : (KK = PK(KK), wK = {}, pK("next"), pK("throw"), pK("return"), wK[Symbol.asyncIterator] = function() {
        return this
      }, wK);

      function pK(iK) {
        wK[iK] = KK[iK] && function(wK) {
          return new Promise((function(pK, aK) {
            (function(KK, wK, iK, pK) {
              Promise.resolve(pK).then((function(wK) {
                KK({
                  value: wK,
                  done: iK
                })
              }), wK)
            })(pK, aK, (wK = KK[iK](wK)).done, wK.value)
          }))
        }
      }
    }

    function NK(KK, wK) {
      return Object.defineProperty ? Object.defineProperty(KK, "raw", {
        value: wK
      }) : KK.raw = wK, KK
    }
    var bK = Object.create ? function(KK, wK) {
        Object.defineProperty(KK, "default", {
          enumerable: !0,
          value: wK
        })
      } : function(KK, wK) {
        KK.default = wK
      },
      CK = function(KK) {
        return CK = Object.getOwnPropertyNames || function(KK) {
          var wK = [];
          for (var iK in KK) Object.prototype.hasOwnProperty.call(KK, iK) && (wK[wK.length] = iK);
          return wK
        }, CK(KK)
      };

    function DK(KK) {
      if (KK && KK.__esModule) return KK;
      var wK = {};
      if (null != KK)
        for (var iK = CK(KK), pK = 0; pK < iK.length; pK++) "default" !== iK[pK] && RK(wK, KK, iK[pK]);
      return bK(wK, KK), wK
    }

    function JK(KK) {
      return KK && KK.__esModule ? KK : {
        default: KK
      }
    }

    function MK(KK, wK, iK, pK) {
      if ("a" === iK && !pK) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof wK ? KK !== wK || !pK : !wK.has(KK)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === iK ? pK : "a" === iK ? pK.call(KK) : pK ? pK.value : wK.get(KK)
    }

    function OK(KK, wK, iK, pK, aK) {
      if ("m" === pK) throw new TypeError("Private method is not writable");
      if ("a" === pK && !aK) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof wK ? KK !== wK || !aK : !wK.has(KK)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === pK ? aK.call(KK, iK) : aK ? aK.value = iK : wK.set(KK, iK), iK
    }

    function dK(KK, wK) {
      if (null === wK || "object" !== typeof wK && "function" !== typeof wK) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof KK ? wK === KK : KK.has(wK)
    }

    function fK(KK, wK, iK) {
      if (null !== wK && void 0 !== wK) {
        if ("object" !== typeof wK && "function" !== typeof wK) throw new TypeError("Object expected.");
        var pK, aK;
        if (iK) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          pK = wK[Symbol.asyncDispose]
        }
        if (void 0 === pK) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          pK = wK[Symbol.dispose], iK && (aK = pK)
        }
        if ("function" !== typeof pK) throw new TypeError("Object not disposable.");
        aK && (pK = function() {
          try {
            aK.call(this)
          } catch (KK) {
            return Promise.reject(KK)
          }
        }), KK.stack.push({
          value: wK,
          dispose: pK,
          async: iK
        })
      } else iK && KK.stack.push({
        async: !0
      });
      return wK
    }
    var eK = "function" === typeof SuppressedError ? SuppressedError : function(KK, wK, iK) {
      var pK = new Error(iK);
      return pK.name = "SuppressedError", pK.error = KK, pK.suppressed = wK, pK
    };

    function oK(KK) {
      function wK(wK) {
        KK.error = KK.hasError ? new eK(wK, KK.error, "An error was suppressed during disposal.") : wK, KK.hasError = !0
      }
      var iK, pK = 0;
      return function aK() {
        for (; iK = KK.stack.pop();) try {
          if (!iK.async && 1 === pK) return pK = 0, KK.stack.push(iK), Promise.resolve().then(aK);
          if (iK.dispose) {
            var AK = iK.dispose.call(iK.value);
            if (iK.async) return pK |= 2, Promise.resolve(AK).then(aK, (function(KK) {
              return wK(KK), aK()
            }))
          } else pK |= 1
        } catch (XK) {
          wK(XK)
        }
        if (1 === pK) return KK.hasError ? Promise.reject(KK.error) : Promise.resolve();
        if (KK.hasError) throw KK.error
      }()
    }

    function FK(KK, wK) {
      return "string" === typeof KK && /^\.\.?\//.test(KK) ? KK.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(KK, iK, pK, aK, AK) {
        return iK ? wK ? ".jsx" : ".js" : !pK || aK && AK ? pK + aK + "." + AK.toLowerCase() + "js" : KK
      })) : KK
    }
    const ZK = {
      __extends: aK,
      __assign: AK,
      __rest: XK,
      __decorate: VK,
      __param: rK,
      __esDecorate: QK,
      __runInitializers: WK,
      __propKey: UK,
      __setFunctionName: vK,
      __metadata: sK,
      __awaiter: jK,
      __generator: tK,
      __createBinding: RK,
      __exportStar: cK,
      __values: PK,
      __read: uK,
      __spread: YK,
      __spreadArrays: qK,
      __spreadArray: gK,
      __await: IK,
      __asyncGenerator: LK,
      __asyncDelegator: HK,
      __asyncValues: hK,
      __makeTemplateObject: NK,
      __importStar: DK,
      __importDefault: JK,
      __classPrivateFieldGet: MK,
      __classPrivateFieldSet: OK,
      __classPrivateFieldIn: dK,
      __addDisposableResource: fK,
      __disposeResources: oK,
      __rewriteRelativeImportExtension: FK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);