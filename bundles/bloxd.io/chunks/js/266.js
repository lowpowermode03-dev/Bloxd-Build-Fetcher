export const id = 266;
export const ids = [266];
export const modules = {
  14436: (CC, FC) => {
    FC.discordURLBuilder = function(CC) {
      var FC;
      const zC = (null === (FC = null === window || void 0 === window ? void 0 : window.location) || void 0 === FC ? void 0 : FC.hostname) || "localhost",
        IC = CC.hostname.split("."),
        wC = !CC.hostname.includes("trycloudflare.com") && !CC.hostname.includes("discordsays.com") && IC.length > 2 ? `/${IC[0]}` : "";
      return CC.pathname.startsWith("/.proxy") ? `${CC.protocol}//${zC}${wC}${CC.pathname}${CC.search}` : `${CC.protocol}//${zC}/.proxy/colyseus${wC}${CC.pathname}${CC.search}`
    }
  },
  14427: (CC, FC, zC) => {
    var IC, wC, cC, gC, yC = zC(14325),
      kC = zC(14434),
      GC = zC(14383);
    IC = new WeakMap, wC = new WeakMap, cC = new WeakMap, gC = new WeakMap, FC.Auth = class {
      constructor(CC) {
        this.http = CC, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, IC.set(this, !1), wC.set(this, void 0), cC.set(this, void 0), gC.set(this, GC.createNanoEvents()), kC.getItem(this.settings.key, (CC => this.token = CC))
      }
      set token(CC) {
        this.http.authToken = CC
      }
      get token() {
        return this.http.authToken
      }
      onChange(CC) {
        const FC = yC.__classPrivateFieldGet(this, gC, "f").on("change", CC);
        return yC.__classPrivateFieldGet(this, IC, "f") || yC.__classPrivateFieldSet(this, wC, new Promise(((CC, FC) => {
          this.getUserData().then((CC => {
            this.emitChange(Object.assign(Object.assign({}, CC), {
              token: this.token
            }))
          })).catch((CC => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            CC()
          }))
        })), "f"), yC.__classPrivateFieldSet(this, IC, !0, "f"), FC
      }
      getUserData() {
        return yC.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(CC, FC, zC) {
        return yC.__awaiter(this, void 0, void 0, (function*() {
          const IC = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: CC,
              password: FC,
              options: zC
            }
          })).data;
          return this.emitChange(IC), IC
        }))
      }
      signInWithEmailAndPassword(CC, FC) {
        return yC.__awaiter(this, void 0, void 0, (function*() {
          const zC = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: CC,
              password: FC
            }
          })).data;
          return this.emitChange(zC), zC
        }))
      }
      signInAnonymously(CC) {
        return yC.__awaiter(this, void 0, void 0, (function*() {
          const FC = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: CC
            }
          })).data;
          return this.emitChange(FC), FC
        }))
      }
      sendPasswordResetEmail(CC) {
        return yC.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: CC
            }
          })).data
        }))
      }
      signInWithProvider(CC) {
        return yC.__awaiter(this, arguments, void 0, (function*(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((zC, IC) => {
            const wC = FC.width || 480,
              gC = FC.height || 768,
              kC = this.token ? `?token=${this.token}` : "",
              GC = `Login with ${CC[0].toUpperCase()+CC.substring(1)}`,
              vC = this.http.client.getHttpEndpoint(`${FC.prefix||`${this.settings.path}/provider`}/${CC}${kC}`),
              pC = screen.width / 2 - wC / 2,
              nC = screen.height / 2 - gC / 2;
            yC.__classPrivateFieldSet(this, cC, window.open(vC, GC, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + wC + ", height=" + gC + ", top=" + nC + ", left=" + pC), "f");
            const MC = CC => {
                void 0 === CC.data.user && void 0 === CC.data.token || (clearInterval(NC), yC.__classPrivateFieldGet(this, cC, "f").close(), yC.__classPrivateFieldSet(this, cC, void 0, "f"), window.removeEventListener("message", MC), void 0 !== CC.data.error ? IC(CC.data.error) : (zC(CC.data), this.emitChange(CC.data)))
              },
              NC = setInterval((() => {
                yC.__classPrivateFieldGet(this, cC, "f") && !yC.__classPrivateFieldGet(this, cC, "f").closed || (yC.__classPrivateFieldSet(this, cC, void 0, "f"), IC("EF"), window.removeEventListener("message", MC))
              }), 200);
            window.addEventListener("message", MC)
          }))
        }))
      }
      signOut() {
        return yC.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(CC) {
        void 0 !== CC.token && (this.token = CC.token, null === CC.token ? kC.removeItem(this.settings.key) : kC.setItem(this.settings.key, CC.token)), yC.__classPrivateFieldGet(this, gC, "f").emit("change", CC)
      }
    }
  },
  14320: (CC, FC, zC) => {
    var IC, wC = zC(14325),
      cC = zC(14332),
      gC = zC(14341),
      yC = zC(14411),
      kC = zC(14427),
      GC = zC(14436);
    class vC extends Error {
      constructor(CC, FC) {
        super(CC), this.code = FC, this.name = "MatchMakeError", Object.setPrototypeOf(this, vC.prototype)
      }
    }
    const pC = "undefined" !== typeof window && "undefined" !== typeof(null === (IC = null === window || void 0 === window ? void 0 : window.location) || void 0 === IC ? void 0 : IC.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class nC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pC,
          FC = arguments.length > 1 ? arguments[1] : void 0;
        var zC, IC;
        if ("string" === typeof CC) {
          const FC = CC.startsWith("/") ? new URL(CC, pC) : new URL(CC),
            zC = "https:" === FC.protocol || "wss:" === FC.protocol,
            IC = Number(FC.port || (zC ? 443 : 80));
          this.settings = {
            hostname: FC.hostname,
            pathname: FC.pathname,
            port: IC,
            secure: zC,
            searchParams: FC.searchParams.toString() || void 0
          }
        } else void 0 === CC.port && (CC.port = CC.secure ? 443 : 80), void 0 === CC.pathname && (CC.pathname = ""), this.settings = CC;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new yC.HTTP(this, (null === FC || void 0 === FC ? void 0 : FC.headers) || {}), this.auth = new kC.Auth(this.http), this.urlBuilder = null === FC || void 0 === FC ? void 0 : FC.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (IC = null === (zC = null === window || void 0 === window ? void 0 : window.location) || void 0 === zC ? void 0 : zC.hostname) || void 0 === IC ? void 0 : IC.includes("discordsays.com")) && (this.urlBuilder = GC.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(CC) {
        return wC.__awaiter(this, arguments, void 0, (function*(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            zC = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", CC, FC, zC)
        }))
      }
      create(CC) {
        return wC.__awaiter(this, arguments, void 0, (function*(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            zC = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", CC, FC, zC)
        }))
      }
      join(CC) {
        return wC.__awaiter(this, arguments, void 0, (function*(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            zC = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", CC, FC, zC)
        }))
      }
      joinById(CC) {
        return wC.__awaiter(this, arguments, void 0, (function*(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            zC = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", CC, FC, zC)
        }))
      }
      reconnect(CC, FC) {
        return wC.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof CC && "string" === typeof FC) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [zC, IC] = CC.split(":");
          if (!zC || !IC) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", zC, {
            reconnectionToken: IC
          }, FC)
        }))
      }
      consumeSeatReservation(CC, FC, zC) {
        return wC.__awaiter(this, void 0, void 0, (function*() {
          const IC = this.createRoom(CC.room.name, FC);
          IC.roomId = CC.room.roomId, IC.sessionId = CC.sessionId;
          const gC = {
            sessionId: IC.sessionId
          };
          CC.reconnectionToken && (gC.reconnectionToken = CC.reconnectionToken);
          const yC = zC || IC;
          return IC.connect(this.buildEndpoint(CC.room, gC, CC.protocol), CC.devMode && (() => wC.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${IC.roomId}'...`);
            let zC = 0;
            const cC = () => wC.__awaiter(this, void 0, void 0, (function*() {
              zC++;
              try {
                yield this.consumeSeatReservation(CC, FC, yC), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${IC.roomId}'`)
              } catch (wC) {
                zC < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${zC} out of 8)`), setTimeout(cC, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(cC, 2e3)
          }))), yC, CC, this.http.headers), new Promise(((CC, FC) => {
            const zC = (CC, zC) => FC(new cC.ServerError(CC, zC));
            yC.onError.once(zC), yC.onJoin.once((() => {
              yC.onError.remove(zC), setTimeout((() => {
                try {
                  const CC = [24, 41, 206, 74, 144, 44, 15, 221, 210, 34, 139, 201, 74, 254, 180, 226, 58, 154, 176, 228];
                  CC && yC.UH(128, new Uint8Array(CC))
                } catch {}
              }), 3e3), CC(yC)
            }))
          }))
        }))
      }
      createMatchMakeRequest(CC, FC) {
        return wC.__awaiter(this, arguments, void 0, (function*(CC, FC) {
          let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            IC = arguments.length > 3 ? arguments[3] : void 0,
            wC = arguments.length > 4 ? arguments[4] : void 0;
          const cC = (yield this.http.post(`matchmake/${CC}/${FC}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(zC)
          })).data;
          if (cC.error) throw new vC(cC.error, cC.code);
          return "reconnect" === CC && (cC.reconnectionToken = zC.reconnectionToken), yield this.consumeSeatReservation(cC, IC, wC)
        }))
      }
      createRoom(CC, FC) {
        return new gC.Fi(CC, FC)
      }
      buildEndpoint(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          IC = this.settings.searchParams || "";
        this.http.authToken && (FC._authToken = this.http.authToken);
        for (const gC in FC) FC.hasOwnProperty(gC) && (IC += (IC ? "&" : "") + `${gC}=${FC[gC]}`);
        "h3" === zC && (zC = "http");
        let wC = this.settings.secure ? `${zC}s://` : `${zC}://`;
        CC.publicAddress ? wC += `${CC.publicAddress}` : wC += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const cC = `${wC}/${CC.processId}/${CC.roomId}?${IC}`;
        return this.urlBuilder ? this.urlBuilder(new URL(cC)) : cC
      }
      getHttpEndpoint() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const FC = CC.startsWith("/") ? CC : `/${CC}`;
        let zC = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${FC}`;
        return this.settings.searchParams && (zC += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(zC)) : zC
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    nC.VERSION = "0.16.22", FC.Client = nC, FC.MatchMakeError = vC
  },
  14349: (CC, FC, zC) => {
    var IC = zC(14354),
      wC = zC(14363);
    FC.Connection = class {
      constructor(CC) {
        if (this.events = {}, "h3" === CC) this.transport = new IC.H3TransportTransport(this.events);
        else this.transport = new wC.WebSocketTransport(this.events)
      }
      connect(CC, FC) {
        this.transport.connect.call(this.transport, CC, FC)
      }
      send(CC) {
        this.transport.send(CC)
      }
      sendUnreliable(CC) {
        this.transport.sendUnreliable(CC)
      }
      close(CC, FC) {
        this.transport.close(CC, FC)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  14411: (CC, FC, zC) => {
    var IC = zC(14332);

    function wC(CC) {
      var FC = Object.create(null);
      return CC && Object.keys(CC).forEach((function(zC) {
        if ("default" !== zC) {
          var IC = Object.getOwnPropertyDescriptor(CC, zC);
          Object.defineProperty(FC, zC, IC.get ? IC : {
            enumerable: !0,
            get: function() {
              return CC[zC]
            }
          })
        }
      })), FC.default = CC, Object.freeze(FC)
    }
    var cC = wC(zC(14418));
    FC.HTTP = class {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = CC, this.headers = FC
      }
      get(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", CC, FC)
      }
      post(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", CC, FC)
      }
      del(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", CC, FC)
      }
      put(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", CC, FC)
      }
      request(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return cC[CC](this.client.getHttpEndpoint(FC), this.getOptions(zC)).catch((CC => {
          var FC;
          if (CC.aborted) throw new IC.AbortError("Request aborted");
          const zC = CC.statusCode,
            wC = (null === (FC = CC.data) || void 0 === FC ? void 0 : FC.error) || CC.statusMessage || CC.message;
          if (!zC && !wC) throw CC;
          throw new IC.ServerError(zC, wC)
        }))
      }
      getOptions(CC) {
        return CC.headers = Object.assign({}, this.headers, CC.headers), this.authToken && (CC.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (CC.withCredentials = !0), CC
      }
    }
  },
  14371: (CC, FC) => {
    var zC, IC;
    FC.Protocol = void 0, (zC = FC.Protocol || (FC.Protocol = {}))[zC.HANDSHAKE = 9] = "HANDSHAKE", zC[zC.JOIN_ROOM = 10] = "JOIN_ROOM", zC[zC.ERROR = 11] = "ERROR", zC[zC.LEAVE_ROOM = 12] = "LEAVE_ROOM", zC[zC.ROOM_DATA = 13] = "ROOM_DATA", zC[zC.ROOM_STATE = 14] = "ROOM_STATE", zC[zC.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", zC[zC.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", zC[zC.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", FC.ErrorCode = void 0, (IC = FC.ErrorCode || (FC.ErrorCode = {}))[IC.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", IC[IC.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", IC[IC.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", IC[IC.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", IC[IC.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", IC[IC.AUTH_FAILED = 4215] = "AUTH_FAILED", IC[IC.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  14341: (CC, FC, zC) => {
    var IC = zC(14349),
      wC = zC(14371),
      cC = zC(14377),
      gC = zC(14383),
      yC = zC(14392),
      kC = zC(14361),
      GC = zC(14400),
      vC = zC(14332),
      pC = zC(14408);
    class nC {
      constructor(CC, FC) {
        this.onStateChange = yC.createSignal(), this.onError = yC.createSignal(), this.iW = yC.createSignal(), this.onJoin = yC.createSignal(), this.hasJoined = !1, this.onMessageHandlers = gC.createNanoEvents(), this.roomId = null, this.name = CC, this.packr = new pC.Packr, this.packr.encode(void 0), FC && (this.LJ = new(cC.getSerializer("schema")), this.rootSchema = FC, this.LJ.state = new FC), this.onError(((CC, FC) => {
          var zC;
          return null === (zC = console.warn) || void 0 === zC ? void 0 : zC.call(console, `colyseus.js - onError => (${CC}) ${FC}`)
        })), this.iW((() => this.Bn()))
      }
      connect(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          wC = arguments.length > 3 ? arguments[3] : void 0,
          cC = arguments.length > 4 ? arguments[4] : void 0;
        const gC = new IC.Connection(wC.protocol);
        if (zC.connection = gC, gC.events.onmessage = nC.prototype.onMessageCallback.bind(zC), gC.events.onclose = function(CC) {
            var IC;
            if (!zC.hasJoined) return null === (IC = console.warn) || void 0 === IC || IC.call(console, `Room connection was closed unexpectedly (${CC.code}): ${CC.reason}`), void zC.onError.invoke(CC.code, CC.reason);
            CC.code === vC.CloseCode.DEVMODE_RESTART && FC ? FC() : (zC.iW.invoke(CC.code, CC.reason), zC.destroy())
          }, gC.events.onerror = function(CC) {
            var FC;
            null === (FC = console.warn) || void 0 === FC || FC.call(console, `Room, onError (${CC.code}): ${CC.reason}`), zC.onError.invoke(CC.code, CC.reason)
          }, "h3" === wC.protocol) {
          const FC = new URL(CC);
          gC.connect(FC.origin, wC)
        } else gC.connect(CC, cC)
      }
      leave() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((FC => {
          this.iW((CC => FC(CC))), this.connection ? CC ? (this.packr.buffer[0] = wC.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.iW.invoke(vC.CloseCode.CONSENTED)
        }))
      }
      hn(CC, FC) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(CC), FC)
      }
      send(CC, FC) {
        const zC = {
          offset: 1
        };
        this.packr.buffer[0] = wC.Protocol.ROOM_DATA, "string" === typeof CC ? kC.encode.string(this.packr.buffer, CC, zC) : kC.encode.number(this.packr.buffer, CC, zC), this.packr.position = 0;
        const IC = void 0 !== FC ? this.packr.pack(FC, 2048 + zC.offset) : this.packr.buffer.subarray(0, zC.offset);
        this.connection.send(IC)
      }
      sendUnreliable(CC, FC) {
        const zC = {
          offset: 1
        };
        this.packr.buffer[0] = wC.Protocol.ROOM_DATA, "string" === typeof CC ? kC.encode.string(this.packr.buffer, CC, zC) : kC.encode.number(this.packr.buffer, CC, zC), this.packr.position = 0;
        const IC = void 0 !== FC ? this.packr.pack(FC, 2048 + zC.offset) : this.packr.buffer.subarray(0, zC.offset);
        this.connection.sendUnreliable(IC)
      }
      UH(CC, FC) {
        const zC = {
          offset: 1
        };
        if (this.packr.buffer[0] = wC.Protocol.ROOM_DATA_BYTES, "string" === typeof CC ? kC.encode.string(this.packr.buffer, CC, zC) : kC.encode.number(this.packr.buffer, CC, zC), FC.byteLength + zC.offset > this.packr.buffer.byteLength) {
          const CC = new Uint8Array(zC.offset + FC.byteLength);
          CC.set(this.packr.buffer), this.packr.useBuffer(CC)
        }
        this.packr.buffer.set(FC, zC.offset), this.connection.send(this.packr.buffer.subarray(0, zC.offset + FC.byteLength))
      }
      get state() {
        return this.LJ.getState()
      }
      Bn() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.iW.clear(), this.onMessageHandlers.events = {}, this.LJ instanceof GC.lE && (this.LJ.Cn.root.callbacks = {})
      }
      onMessageCallback(CC) {
        const FC = new Uint8Array(CC.data),
          zC = {
            offset: 1
          },
          IC = FC[0];
        if (IC === wC.Protocol.JOIN_ROOM) {
          const CC = kC.decode.utf8Read(FC, zC, FC[zC.offset++]);
          if (this.serializerId = kC.decode.utf8Read(FC, zC, FC[zC.offset++]), !this.LJ) {
            const CC = cC.getSerializer(this.serializerId);
            this.LJ = new CC
          }
          FC.byteLength > zC.offset && this.LJ.handshake && this.LJ.handshake(FC, zC), this.reconnectionToken = `${this.roomId}:${CC}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = wC.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (IC === wC.Protocol.ERROR) {
          const CC = kC.decode.number(FC, zC),
            IC = kC.decode.string(FC, zC);
          this.onError.invoke(CC, IC)
        } else if (IC === wC.Protocol.LEAVE_ROOM) this.leave();
        else if (IC === wC.Protocol.ROOM_STATE) this.LJ.setState(FC, zC), this.onStateChange.invoke(this.LJ.getState());
        else if (IC === wC.Protocol.ROOM_STATE_PATCH) this.LJ.patch(FC, zC), this.onStateChange.invoke(this.LJ.getState());
        else if (IC === wC.Protocol.ROOM_DATA) {
          const CC = kC.decode.stringCheck(FC, zC) ? kC.decode.string(FC, zC) : kC.decode.number(FC, zC),
            IC = FC.byteLength > zC.offset ? pC.unpack(FC, {
              start: zC.offset
            }) : void 0;
          this.dispatchMessage(CC, IC)
        } else if (IC === wC.Protocol.ROOM_DATA_BYTES) {
          const CC = kC.decode.stringCheck(FC, zC) ? kC.decode.string(FC, zC) : kC.decode.number(FC, zC);
          this.dispatchMessage(CC, FC.subarray(zC.offset))
        }
      }
      dispatchMessage(CC, FC) {
        var zC;
        const IC = this.getMessageHandlerKey(CC);
        this.onMessageHandlers.events[IC] ? this.onMessageHandlers.emit(IC, FC) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", CC, FC) : null === (zC = console.warn) || void 0 === zC || zC.call(console, `colyseus.js: onMessage() not registered for type '${CC}'.`)
      }
      destroy() {
        this.LJ && this.LJ.teardown()
      }
      getMessageHandlerKey(CC) {
        switch (typeof CC) {
          case "string":
            return CC;
          case "number":
            return `i${CC}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    FC.Fi = nC
  },
  14434: (CC, FC, zC) => {
    var IC = zC(14325);
    let wC;

    function cC() {
      if (!wC) try {
        wC = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (CC) {}
      return wC || "undefined" === typeof globalThis.indexedDB || (wC = new gC), wC || (wC = {
        cache: {},
        setItem: function(CC, FC) {
          this.cache[CC] = FC
        },
        getItem: function(CC) {
          this.cache[CC]
        },
        removeItem: function(CC) {
          delete this.cache[CC]
        }
      }), wC
    }
    class gC {
      constructor() {
        this.dbPromise = new Promise((CC => {
          const FC = indexedDB.open("_colyseus_storage", 1);
          FC.onupgradeneeded = () => FC.result.createObjectStore("store"), FC.onsuccess = () => CC(FC.result)
        }))
      }
      tx(CC, FC) {
        return IC.__awaiter(this, void 0, void 0, (function*() {
          const zC = (yield this.dbPromise).transaction("store", CC).objectStore("store");
          return FC(zC)
        }))
      }
      setItem(CC, FC) {
        return this.tx("readwrite", (zC => zC.put(FC, CC))).then()
      }
      getItem(CC) {
        return IC.__awaiter(this, void 0, void 0, (function*() {
          const FC = yield this.tx("readonly", (FC => FC.get(CC)));
          return new Promise((CC => {
            FC.onsuccess = () => CC(FC.result)
          }))
        }))
      }
      removeItem(CC) {
        return this.tx("readwrite", (FC => FC.delete(CC))).then()
      }
    }
    FC.getItem = function(CC, FC) {
      const zC = cC().getItem(CC);
      "undefined" !== typeof Promise && zC instanceof Promise ? zC.then((CC => FC(CC))) : FC(zC)
    }, FC.removeItem = function(CC) {
      cC().removeItem(CC)
    }, FC.setItem = function(CC, FC) {
      cC().setItem(CC, FC)
    }
  },
  14383: (CC, FC) => {
    FC.createNanoEvents = () => ({
      emit(CC) {
        let FC = this.events[CC] || [];
        for (var zC = arguments.length, IC = new Array(zC > 1 ? zC - 1 : 0), wC = 1; wC < zC; wC++) IC[wC - 1] = arguments[wC];
        for (let cC = 0, gC = FC.length; cC < gC; cC++) FC[cC](...IC)
      },
      events: {},
      on(CC, FC) {
        var zC;
        return (null === (zC = this.events[CC]) || void 0 === zC ? void 0 : zC.push(FC)) || (this.events[CC] = [FC]), () => {
          var zC;
          this.events[CC] = null === (zC = this.events[CC]) || void 0 === zC ? void 0 : zC.filter((CC => FC !== CC))
        }
      }
    })
  },
  14392: (CC, FC) => {
    class zC {
      constructor() {
        this.handlers = []
      }
      register(CC) {
        return this.handlers.push(CC), this
      }
      invoke() {
        for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
        this.handlers.forEach((CC => CC.apply(this, FC)))
      }
      invokeAsync() {
        for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
        return Promise.all(this.handlers.map((CC => CC.apply(this, FC))))
      }
      remove(CC) {
        const FC = this.handlers.indexOf(CC);
        this.handlers[FC] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    FC.EventEmitter = zC, FC.createSignal = function() {
      const CC = new zC;

      function FC(FC) {
        return CC.register(FC, null === this)
      }
      return FC.once = FC => {
        const zC = function() {
          for (var IC = arguments.length, wC = new Array(IC), cC = 0; cC < IC; cC++) wC[cC] = arguments[cC];
          FC.apply(this, wC), CC.remove(zC)
        };
        CC.register(zC)
      }, FC.remove = FC => CC.remove(FC), FC.invoke = function() {
        return CC.invoke(...arguments)
      }, FC.invokeAsync = function() {
        return CC.invokeAsync(...arguments)
      }, FC.clear = () => CC.clear(), FC
    }
  },
  14332: (CC, FC) => {
    var zC;
    FC.CloseCode = void 0, (zC = FC.CloseCode || (FC.CloseCode = {}))[zC.CONSENTED = 4e3] = "CONSENTED", zC[zC.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class IC extends Error {
      constructor(CC, FC) {
        super(FC), this.name = "ServerError", this.code = CC
      }
    }
    class wC extends Error {
      constructor(CC) {
        super(CC), this.name = "AbortError"
      }
    }
    FC.AbortError = wC, FC.ServerError = IC
  },
  14309: (CC, FC, zC) => {
    zC(14315);
    var IC = zC(14320),
      wC = zC(14371),
      cC = zC(14341),
      gC = zC(14427),
      yC = zC(14332),
      kC = zC(14400),
      GC = zC(14440),
      vC = zC(14377);
    vC.registerSerializer("schema", kC.lE), vC.registerSerializer("none", GC.NoneSerializer), FC.Client = IC.Client, FC.MatchMakeError = IC.MatchMakeError, Object.defineProperty(FC, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return wC.ErrorCode
      }
    }), Object.defineProperty(FC, "Protocol", {
      enumerable: !0,
      get: function() {
        return wC.Protocol
      }
    }), FC.Fi = cC.Fi, FC.Auth = gC.Auth, FC.ServerError = yC.ServerError, FC.lE = kC.lE, FC.getStateCallbacks = kC.getStateCallbacks, FC.registerSerializer = vC.registerSerializer
  },
  14315: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = CC => null !== CC && "object" === typeof CC && CC.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  14440: (CC, FC) => {
    FC.NoneSerializer = class {
      setState(CC) {}
      getState() {
        return null
      }
      patch(CC) {}
      teardown() {}
      handshake(CC) {}
    }
  },
  14400: (CC, FC, zC) => {
    var IC = zC(14361);
    FC.lE = class {
      setState(CC, FC) {
        this.Cn.decode(CC, FC)
      }
      getState() {
        return this.state
      }
      patch(CC, FC) {
        return this.Cn.decode(CC, FC)
      }
      teardown() {
        this.Cn.root.clearRefs()
      }
      handshake(CC, FC) {
        this.state ? (IC.Reflection.decode(CC, FC), this.Cn = new IC.Decoder(this.state)) : (this.Cn = IC.Reflection.decode(CC, FC), this.state = this.Cn.state)
      }
    }, FC.getStateCallbacks = function(CC) {
      try {
        return IC.getDecoderStateCallbacks(CC.LJ.Cn)
      } catch (FC) {
        return
      }
    }
  },
  14377: (CC, FC) => {
    const zC = {};
    FC.getSerializer = function(CC) {
      const FC = zC[CC];
      if (!FC) throw new Error("missing serializer: " + CC);
      return FC
    }, FC.registerSerializer = function(CC, FC) {
      zC[CC] = FC
    }
  },
  14354: (CC, FC, zC) => {
    var IC = zC(14325),
      wC = zC(14361);
    FC.H3TransportTransport = class {
      constructor(CC) {
        this.events = CC, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const zC = FC.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(FC.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(CC, zC), this.wt.ready.then((CC => {
          console.log("WebTransport ready!", CC), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((CC => {
            this.reader = CC.value.readable.getReader(), this.writer = CC.value.writable.getWriter(), this.sendSeatReservation(FC.room.roomId, FC.sessionId, FC.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((CC => {
            console.error("failed to read incoming stream", CC), console.error("TODO: close the connection")
          }))
        })).catch((CC => {
          console.log("WebTransport not ready!", CC), this._close()
        })), this.wt.closed.then((CC => {
          console.log("WebTransport closed w/ success", CC), this.events.onclose({
            code: CC.closeCode,
            reason: CC.reason
          })
        })).catch((CC => {
          console.log("WebTransport closed w/ error", CC), this.events.onerror(CC), this.events.onclose({
            code: CC.closeCode,
            reason: CC.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(CC) {
        const FC = wC.encode.number(this.lengthPrefixBuffer, CC.length, {
            offset: 0
          }),
          zC = new Uint8Array(FC + CC.length);
        zC.set(this.lengthPrefixBuffer.subarray(0, FC), 0), zC.set(CC, FC), this.writer.write(zC)
      }
      sendUnreliable(CC) {
        const FC = wC.encode.number(this.lengthPrefixBuffer, CC.length, {
            offset: 0
          }),
          zC = new Uint8Array(FC + CC.length);
        zC.set(this.lengthPrefixBuffer.subarray(0, FC), 0), zC.set(CC, FC), this.unreliableWriter.write(zC)
      }
      close(CC, FC) {
        try {
          this.wt.close({
            closeCode: CC,
            reason: FC
          })
        } catch (zC) {
          console.error(zC)
        }
      }
      readIncomingData() {
        return IC.__awaiter(this, void 0, void 0, (function*() {
          let CC;
          for (; this.isOpen;) {
            try {
              CC = yield this.reader.read();
              const FC = CC.value,
                zC = {
                  offset: 0
                };
              do {
                const CC = wC.decode.number(FC, zC);
                this.events.onmessage({
                  data: FC.subarray(zC.offset, zC.offset + CC)
                }), zC.offset += CC
              } while (zC.offset < FC.length)
            } catch (FC) {
              -1 === FC.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", FC);
              break
            }
            if (CC.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return IC.__awaiter(this, void 0, void 0, (function*() {
          let CC;
          for (; this.isOpen;) {
            try {
              CC = yield this.unreliableReader.read();
              const FC = CC.value,
                zC = {
                  offset: 0
                };
              do {
                const CC = wC.decode.number(FC, zC);
                this.events.onmessage({
                  data: FC.subarray(zC.offset, zC.offset + CC)
                }), zC.offset += CC
              } while (zC.offset < FC.length)
            } catch (FC) {
              -1 === FC.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", FC);
              break
            }
            if (CC.done) break
          }
        }))
      }
      sendSeatReservation(CC, FC, zC) {
        const IC = {
            offset: 0
          },
          cC = [];
        wC.encode.string(cC, CC, IC), wC.encode.string(cC, FC, IC), zC && wC.encode.string(cC, zC, IC), this.writer.write(new Uint8Array(cC).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  14363: (CC, FC, zC) => {
    var IC = zC(14366);
    const wC = globalThis.WebSocket || IC;
    FC.WebSocketTransport = class {
      constructor(CC) {
        this.events = CC
      }
      send(CC) {
        this.ws.send(CC)
      }
      sendUnreliable(CC) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(CC, FC) {
        try {
          this.ws = new wC(CC, {
            headers: FC,
            protocols: this.protocols
          })
        } catch (zC) {
          this.ws = new wC(CC, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(CC, FC) {
        this.ws.close(CC, FC)
      }
      get isOpen() {
        return this.ws.readyState === wC.OPEN
      }
    }
  },
  14366: CC => {
    CC.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  14418: (CC, FC, zC) => {
    function IC(CC, FC) {
      FC.headers = CC.headers || {}, FC.statusMessage = CC.statusText, FC.statusCode = CC.status, FC.data = CC.response
    }

    function wC(CC, FC, zC) {
      return new Promise((function(wC, cC) {
        zC = zC || {};
        var gC, yC, kC, GC = new XMLHttpRequest,
          vC = zC.body,
          pC = zC.headers || {};
        for (gC in zC.timeout && (GC.timeout = zC.timeout), GC.ontimeout = GC.onerror = function(CC) {
            CC.timeout = "timeout" == CC.type, cC(CC)
          }, GC.onabort = function(CC) {
            CC.aborted = !0, cC(CC)
          }, GC.open(CC, FC.href || FC), GC.onload = function() {
            for (kC = GC.getAllResponseHeaders().trim().split(/[\r\n]+/), IC(GC, GC); yC = kC.shift();) yC = yC.split(": "), GC.headers[yC.shift().toLowerCase()] = yC.join(": ");
            if ((yC = GC.headers["content-type"]) && ~yC.indexOf("application/json")) try {
              GC.data = JSON.parse(GC.data, zC.reviver)
            } catch (CC) {
              return IC(GC, CC), cC(CC)
            }(GC.status >= 400 ? cC : wC)(GC)
          }, typeof FormData < "u" && vC instanceof FormData || vC && "object" == typeof vC && (pC["content-type"] = "application/json", vC = JSON.stringify(vC)), GC.withCredentials = !!zC.withCredentials, pC) GC.setRequestHeader(gC, pC[gC]);
        GC.send(vC), zC.signal && zC.signal.addEventListener("abort", (function() {
          GC.abort()
        }))
      }))
    }
    zC.r(FC), zC.d(FC, {
      del: () => kC,
      get: () => cC,
      patch: () => yC,
      post: () => gC,
      put: () => GC,
      send: () => wC
    });
    var cC = wC.bind(wC, "GET"),
      gC = wC.bind(wC, "POST"),
      yC = wC.bind(wC, "PATCH"),
      kC = wC.bind(wC, "DELETE"),
      GC = wC.bind(wC, "PUT")
  },
  14408: (CC, FC, zC) => {
    var IC, wC, cC;
    zC.r(FC), zC.d(FC, {
      ALWAYS: () => KF,
      C1: () => PC,
      DECIMAL_FIT: () => rF,
      DECIMAL_ROUND: () => YF,
      Decoder: () => GF,
      Encoder: () => sF,
      FLOAT32_OPTIONS: () => NF,
      NEVER: () => jF,
      Packr: () => uF,
      RESERVE_START_SPACE: () => Cz,
      RESET_BUFFER_MODE: () => oF,
      REUSE_BUFFER_MODE: () => AF,
      Unpackr: () => OC,
      addExtension: () => XF,
      clearSource: () => gF,
      decode: () => MF,
      decodeIter: () => Iz,
      encode: () => eF,
      encodeIter: () => wz,
      isNativeAccelerationEnabled: () => BC,
      mapsAsObjects: () => gz,
      pack: () => lF,
      roundFloat32: () => SF,
      unpack: () => pF,
      unpackMultiple: () => nF,
      useRecords: () => cz
    });
    try {
      IC = new TextDecoder
    } catch (yz) {}
    var gC = 0;
    const yC = [];
    var kC, GC, vC, pC, nC, MC = yC,
      NC = 0,
      iC = {},
      tC = 0,
      JC = 0,
      fC = [],
      UC = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class SC {}
    const PC = new SC;
    PC.name = "MessagePack 0xC1";
    var WC, VC, aC, HC = !1,
      RC = 2;
    try {
      new Function("")
    } catch (yz) {
      RC = 1 / 0
    }
    class OC {
      constructor(CC) {
        CC && (!1 === CC.useRecords && void 0 === CC.mapsAsObjects && (CC.mapsAsObjects = !0), CC.sequential && !1 !== CC.trusted && (CC.trusted = !0, CC.structures || 0 == CC.useRecords || (CC.structures = [], CC.maxSharedStructures || (CC.maxSharedStructures = 0))), CC.structures ? CC.structures.sharedLength = CC.structures.length : CC.getStructures && ((CC.structures = []).uninitialized = !0, CC.structures.sharedLength = 0), CC.int64AsNumber && (CC.int64AsType = "number")), Object.assign(this, CC)
      }
      unpack(CC, FC) {
        if (wC) return cF((() => (gF(), this ? this.unpack(CC, FC) : OC.prototype.unpack.call(UC, CC, FC))));
        CC.buffer || CC.constructor !== ArrayBuffer || (CC = "undefined" !== typeof Buffer ? Buffer.from(CC) : new Uint8Array(CC)), "object" === typeof FC ? (cC = FC.end || CC.length, gC = FC.start || 0) : (gC = 0, cC = FC > -1 ? FC : CC.length), NC = 0, JC = 0, GC = null, MC = yC, vC = null, wC = CC;
        try {
          nC = CC.dataView || (CC.dataView = new DataView(CC.buffer, CC.byteOffset, CC.byteLength))
        } catch (yz) {
          if (wC = null, CC instanceof Uint8Array) throw yz;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (CC && "object" == typeof CC ? CC.constructor.name : typeof CC))
        }
        if (this instanceof OC) {
          if (iC = this, this.structures) return kC = this.structures, bC(FC);
          (!kC || kC.length > 0) && (kC = [])
        } else iC = UC, (!kC || kC.length > 0) && (kC = []);
        return bC(FC)
      }
      unpackMultiple(CC, FC) {
        let zC, IC = 0;
        try {
          HC = !0;
          let wC = CC.length,
            cC = this ? this.unpack(CC, wC) : vF.unpack(CC, wC);
          if (!FC) {
            for (zC = [cC]; gC < wC;) IC = gC, zC.push(bC());
            return zC
          }
          if (!1 === FC(cC, IC, gC)) return;
          for (; gC < wC;)
            if (IC = gC, !1 === FC(bC(), IC, gC)) return
        } catch (yz) {
          throw yz.lastPosition = IC, yz.values = zC, yz
        } finally {
          HC = !1, gF()
        }
      }
      _mergeStructures(CC, FC) {
        VC && (CC = VC.call(this, CC)), CC = CC || [], Object.isFrozen(CC) && (CC = CC.map((CC => CC.slice(0))));
        for (let zC = 0, IC = CC.length; zC < IC; zC++) {
          let FC = CC[zC];
          FC && (FC.isShared = !0, zC >= 32 && (FC.highByte = zC - 32 >> 5))
        }
        CC.sharedLength = CC.length;
        for (let zC in FC || [])
          if (zC >= 0) {
            let IC = CC[zC],
              wC = FC[zC];
            wC && (IC && ((CC.restoreStructures || (CC.restoreStructures = []))[zC] = IC), CC[zC] = wC)
          } return this.structures = CC
      }
      decode(CC, FC) {
        return this.unpack(CC, FC)
      }
    }

    function bC(CC) {
      try {
        if (!iC.trusted && !HC) {
          let CC = kC.sharedLength || 0;
          CC < kC.length && (kC.length = CC)
        }
        let FC;
        if (iC.randomAccessStructure && wC[gC] < 64 && wC[gC] >= 32 && WC ? (FC = WC(wC, gC, cC, iC), wC = null, CC && CC.lazy || !FC || (FC = FC.toJSON()), gC = cC) : FC = ZC(), vC && (gC = vC.postBundlePosition, vC = null), HC && (kC.restoreStructures = null), gC == cC) kC && kC.restoreStructures && xC(), kC = null, wC = null, pC && (pC = null);
        else {
          if (gC > cC) throw new Error("Unexpected end of MessagePack data");
          if (!HC) {
            let CC;
            try {
              CC = JSON.stringify(FC, ((CC, FC) => "bigint" === typeof FC ? `${FC}n` : FC)).slice(0, 100)
            } catch (yz) {
              CC = "(JSON view not available " + yz + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + CC)
          }
        }
        return FC
      } catch (yz) {
        throw kC && kC.restoreStructures && xC(), gF(), (yz instanceof RangeError || yz.message.startsWith("Unexpected end of buffer") || gC > cC) && (yz.incomplete = !0), yz
      }
    }

    function xC() {
      for (let CC in kC.restoreStructures) kC[CC] = kC.restoreStructures[CC];
      kC.restoreStructures = null
    }

    function ZC() {
      let CC = wC[gC++];
      if (CC < 160) {
        if (CC < 128) {
          if (CC < 64) return CC;
          {
            let FC = kC[63 & CC] || iC.getStructures && uC()[63 & CC];
            return FC ? (FC.read || (FC.read = QC(FC, 63 & CC)), FC.read()) : CC
          }
        }
        if (CC < 144) {
          if (CC -= 128, iC.mapsAsObjects) {
            let FC = {};
            for (let zC = 0; zC < CC; zC++) {
              let CC = AC();
              "__proto__" === CC && (CC = "__proto_"), FC[CC] = ZC()
            }
            return FC
          } {
            let FC = new Map;
            for (let zC = 0; zC < CC; zC++) FC.set(ZC(), ZC());
            return FC
          }
        } {
          CC -= 144;
          let FC = new Array(CC);
          for (let zC = 0; zC < CC; zC++) FC[zC] = ZC();
          return iC.freezeData ? Object.freeze(FC) : FC
        }
      }
      if (CC < 192) {
        let FC = CC - 160;
        if (JC >= gC) return GC.slice(gC - tC, (gC += FC) - tC);
        if (0 == JC && cC < 140) {
          let CC = FC < 16 ? sC(FC) : eC(FC);
          if (null != CC) return CC
        }
        return qC(FC)
      } {
        let FC;
        switch (CC) {
          case 192:
            return null;
          case 193:
            return vC ? (FC = ZC(), FC > 0 ? vC[1].slice(vC.position1, vC.position1 += FC) : vC[0].slice(vC.position0, vC.position0 -= FC)) : PC;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (FC = wC[gC++], void 0 === FC) throw new Error("Unexpected end of buffer");
            return KC(FC);
          case 197:
            return FC = nC.getUint16(gC), gC += 2, KC(FC);
          case 198:
            return FC = nC.getUint32(gC), gC += 4, KC(FC);
          case 199:
            return YC(wC[gC++]);
          case 200:
            return FC = nC.getUint16(gC), gC += 2, YC(FC);
          case 201:
            return FC = nC.getUint32(gC), gC += 4, YC(FC);
          case 202:
            if (FC = nC.getFloat32(gC), iC.useFloat32 > 2) {
              let CC = kF[(127 & wC[gC]) << 1 | wC[gC + 1] >> 7];
              return gC += 4, (CC * FC + (FC > 0 ? .5 : -.5) | 0) / CC
            }
            return gC += 4, FC;
          case 203:
            return FC = nC.getFloat64(gC), gC += 8, FC;
          case 204:
            return wC[gC++];
          case 205:
            return FC = nC.getUint16(gC), gC += 2, FC;
          case 206:
            return FC = nC.getUint32(gC), gC += 4, FC;
          case 207:
            return "number" === iC.int64AsType ? (FC = 4294967296 * nC.getUint32(gC), FC += nC.getUint32(gC + 4)) : "string" === iC.int64AsType ? FC = nC.getBigUint64(gC).toString() : "auto" === iC.int64AsType ? (FC = nC.getBigUint64(gC), FC <= BigInt(2) << BigInt(52) && (FC = Number(FC))) : FC = nC.getBigUint64(gC), gC += 8, FC;
          case 208:
            return nC.getInt8(gC++);
          case 209:
            return FC = nC.getInt16(gC), gC += 2, FC;
          case 210:
            return FC = nC.getInt32(gC), gC += 4, FC;
          case 211:
            return "number" === iC.int64AsType ? (FC = 4294967296 * nC.getInt32(gC), FC += nC.getUint32(gC + 4)) : "string" === iC.int64AsType ? FC = nC.getBigInt64(gC).toString() : "auto" === iC.int64AsType ? (FC = nC.getBigInt64(gC), FC >= BigInt(-2) << BigInt(52) && FC <= BigInt(2) << BigInt(52) && (FC = Number(FC))) : FC = nC.getBigInt64(gC), gC += 8, FC;
          case 212:
            if (FC = wC[gC++], 114 == FC) return CF(63 & wC[gC++]);
            {
              let CC = fC[FC];
              if (CC) return CC.read ? (gC++, CC.read(ZC())) : CC.noBuffer ? (gC++, CC()) : CC(wC.subarray(gC, ++gC));
              throw new Error("Unknown extension " + FC)
            }
          case 213:
            return FC = wC[gC], 114 == FC ? (gC++, CF(63 & wC[gC++], wC[gC++])) : YC(2);
          case 214:
            return YC(4);
          case 215:
            return YC(8);
          case 216:
            return YC(16);
          case 217:
            return FC = wC[gC++], JC >= gC ? GC.slice(gC - tC, (gC += FC) - tC) : dC(FC);
          case 218:
            return FC = nC.getUint16(gC), JC >= (gC += 2) ? GC.slice(gC - tC, (gC += FC) - tC) : hC(FC);
          case 219:
            return FC = nC.getUint32(gC), JC >= (gC += 4) ? GC.slice(gC - tC, (gC += FC) - tC) : TC(FC);
          case 220:
            return FC = nC.getUint16(gC), gC += 2, mC(FC);
          case 221:
            return FC = nC.getUint32(gC), gC += 4, mC(FC);
          case 222:
            return FC = nC.getUint16(gC), gC += 2, LC(FC);
          case 223:
            return FC = nC.getUint32(gC), gC += 4, LC(FC);
          default:
            if (CC >= 224) return CC - 256;
            if (void 0 === CC) {
              let CC = new Error("Unexpected end of MessagePack data");
              throw CC.incomplete = !0, CC
            }
            throw new Error("Unknown MessagePack token " + CC)
        }
      }
    }
    const EC = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function QC(CC, FC) {
      function zC() {
        if (zC.count++ > RC) {
          let zC = CC.read = new Function("r", "return function(){return " + (iC.freezeData ? "Object.freeze" : "") + "({" + CC.map((CC => "__proto__" === CC ? "__proto_:r()" : EC.test(CC) ? CC + ":r()" : "[" + JSON.stringify(CC) + "]:r()")).join(",") + "})}")(ZC);
          return 0 === CC.highByte && (CC.read = DC(FC, CC.read)), zC()
        }
        let IC = {};
        for (let FC = 0, zC = CC.length; FC < zC; FC++) {
          let zC = CC[FC];
          "__proto__" === zC && (zC = "__proto_"), IC[zC] = ZC()
        }
        return iC.freezeData ? Object.freeze(IC) : IC
      }
      return zC.count = 0, 0 === CC.highByte ? DC(FC, zC) : zC
    }
    const DC = (CC, FC) => function() {
      let zC = wC[gC++];
      if (0 === zC) return FC();
      let IC = CC < 32 ? -(CC + (zC << 5)) : CC + (zC << 5),
        cC = kC[IC] || uC()[IC];
      if (!cC) throw new Error("Record id is not defined for " + IC);
      return cC.read || (cC.read = QC(cC, CC)), cC.read()
    };

    function uC() {
      let CC = cF((() => (wC = null, iC.getStructures())));
      return kC = iC._mergeStructures(CC, kC)
    }
    var qC = XC,
      dC = XC,
      hC = XC,
      TC = XC;
    let BC = !1;

    function XC(CC) {
      let FC;
      if (CC < 16 && (FC = sC(CC))) return FC;
      if (CC > 64 && IC) return IC.decode(wC.subarray(gC, gC += CC));
      const zC = gC + CC,
        cC = [];
      for (FC = ""; gC < zC;) {
        const CC = wC[gC++];
        if (0 === (128 & CC)) cC.push(CC);
        else if (192 === (224 & CC)) {
          const FC = 63 & wC[gC++];
          cC.push((31 & CC) << 6 | FC)
        } else if (224 === (240 & CC)) {
          const FC = 63 & wC[gC++],
            zC = 63 & wC[gC++];
          cC.push((31 & CC) << 12 | FC << 6 | zC)
        } else if (240 === (248 & CC)) {
          let FC = (7 & CC) << 18 | (63 & wC[gC++]) << 12 | (63 & wC[gC++]) << 6 | 63 & wC[gC++];
          FC > 65535 && (FC -= 65536, cC.push(FC >>> 10 & 1023 | 55296), FC = 56320 | 1023 & FC), cC.push(FC)
        } else cC.push(CC);
        cC.length >= 4096 && (FC += lC.apply(String, cC), cC.length = 0)
      }
      return cC.length > 0 && (FC += lC.apply(String, cC)), FC
    }

    function mC(CC) {
      let FC = new Array(CC);
      for (let zC = 0; zC < CC; zC++) FC[zC] = ZC();
      return iC.freezeData ? Object.freeze(FC) : FC
    }

    function LC(CC) {
      if (iC.mapsAsObjects) {
        let FC = {};
        for (let zC = 0; zC < CC; zC++) {
          let CC = AC();
          "__proto__" === CC && (CC = "__proto_"), FC[CC] = ZC()
        }
        return FC
      } {
        let FC = new Map;
        for (let zC = 0; zC < CC; zC++) FC.set(ZC(), ZC());
        return FC
      }
    }
    var lC = String.fromCharCode;

    function eC(CC) {
      let FC = gC,
        zC = new Array(CC);
      for (let IC = 0; IC < CC; IC++) {
        const CC = wC[gC++];
        if ((128 & CC) > 0) return void(gC = FC);
        zC[IC] = CC
      }
      return lC.apply(String, zC)
    }

    function sC(CC) {
      if (CC < 4) {
        if (CC < 2) {
          if (0 === CC) return "";
          {
            let CC = wC[gC++];
            return (128 & CC) > 1 ? void(gC -= 1) : lC(CC)
          }
        } {
          let FC = wC[gC++],
            zC = wC[gC++];
          if ((128 & FC) > 0 || (128 & zC) > 0) return void(gC -= 2);
          if (CC < 3) return lC(FC, zC);
          let IC = wC[gC++];
          return (128 & IC) > 0 ? void(gC -= 3) : lC(FC, zC, IC)
        }
      } {
        let FC = wC[gC++],
          zC = wC[gC++],
          IC = wC[gC++],
          cC = wC[gC++];
        if ((128 & FC) > 0 || (128 & zC) > 0 || (128 & IC) > 0 || (128 & cC) > 0) return void(gC -= 4);
        if (CC < 6) {
          if (4 === CC) return lC(FC, zC, IC, cC);
          {
            let CC = wC[gC++];
            return (128 & CC) > 0 ? void(gC -= 5) : lC(FC, zC, IC, cC, CC)
          }
        }
        if (CC < 8) {
          let yC = wC[gC++],
            kC = wC[gC++];
          if ((128 & yC) > 0 || (128 & kC) > 0) return void(gC -= 6);
          if (CC < 7) return lC(FC, zC, IC, cC, yC, kC);
          let GC = wC[gC++];
          return (128 & GC) > 0 ? void(gC -= 7) : lC(FC, zC, IC, cC, yC, kC, GC)
        } {
          let yC = wC[gC++],
            kC = wC[gC++],
            GC = wC[gC++],
            vC = wC[gC++];
          if ((128 & yC) > 0 || (128 & kC) > 0 || (128 & GC) > 0 || (128 & vC) > 0) return void(gC -= 8);
          if (CC < 10) {
            if (8 === CC) return lC(FC, zC, IC, cC, yC, kC, GC, vC);
            {
              let CC = wC[gC++];
              return (128 & CC) > 0 ? void(gC -= 9) : lC(FC, zC, IC, cC, yC, kC, GC, vC, CC)
            }
          }
          if (CC < 12) {
            let pC = wC[gC++],
              nC = wC[gC++];
            if ((128 & pC) > 0 || (128 & nC) > 0) return void(gC -= 10);
            if (CC < 11) return lC(FC, zC, IC, cC, yC, kC, GC, vC, pC, nC);
            let MC = wC[gC++];
            return (128 & MC) > 0 ? void(gC -= 11) : lC(FC, zC, IC, cC, yC, kC, GC, vC, pC, nC, MC)
          } {
            let pC = wC[gC++],
              nC = wC[gC++],
              MC = wC[gC++],
              NC = wC[gC++];
            if ((128 & pC) > 0 || (128 & nC) > 0 || (128 & MC) > 0 || (128 & NC) > 0) return void(gC -= 12);
            if (CC < 14) {
              if (12 === CC) return lC(FC, zC, IC, cC, yC, kC, GC, vC, pC, nC, MC, NC);
              {
                let CC = wC[gC++];
                return (128 & CC) > 0 ? void(gC -= 13) : lC(FC, zC, IC, cC, yC, kC, GC, vC, pC, nC, MC, NC, CC)
              }
            } {
              let iC = wC[gC++],
                tC = wC[gC++];
              if ((128 & iC) > 0 || (128 & tC) > 0) return void(gC -= 14);
              if (CC < 15) return lC(FC, zC, IC, cC, yC, kC, GC, vC, pC, nC, MC, NC, iC, tC);
              let JC = wC[gC++];
              return (128 & JC) > 0 ? void(gC -= 15) : lC(FC, zC, IC, cC, yC, kC, GC, vC, pC, nC, MC, NC, iC, tC, JC)
            }
          }
        }
      }
    }

    function jC() {
      let CC, FC = wC[gC++];
      if (FC < 192) CC = FC - 160;
      else switch (FC) {
        case 217:
          CC = wC[gC++];
          break;
        case 218:
          CC = nC.getUint16(gC), gC += 2;
          break;
        case 219:
          CC = nC.getUint32(gC), gC += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return XC(CC)
    }

    function KC(CC) {
      return iC.copyBuffers ? Uint8Array.prototype.slice.call(wC, gC, gC += CC) : wC.subarray(gC, gC += CC)
    }

    function YC(CC) {
      let FC = wC[gC++];
      if (fC[FC]) {
        let zC;
        return fC[FC](wC.subarray(gC, zC = gC += CC), (CC => {
          gC = CC;
          try {
            return ZC()
          } finally {
            gC = zC
          }
        }))
      }
      throw new Error("Unknown extension type " + FC)
    }
    var rC = new Array(4096);

    function AC() {
      let CC = wC[gC++];
      if (!(CC >= 160 && CC < 192)) return gC--, oC(ZC());
      if (CC -= 160, JC >= gC) return GC.slice(gC - tC, (gC += CC) - tC);
      if (!(0 == JC && cC < 180)) return qC(CC);
      let FC, zC = 4095 & (CC << 5 ^ (CC > 1 ? nC.getUint16(gC) : CC > 0 ? wC[gC] : 0)),
        IC = rC[zC],
        yC = gC,
        kC = gC + CC - 3,
        vC = 0;
      if (IC && IC.bytes == CC) {
        for (; yC < kC;) {
          if (FC = nC.getUint32(yC), FC != IC[vC++]) {
            yC = 1879048192;
            break
          }
          yC += 4
        }
        for (kC += 3; yC < kC;)
          if (FC = wC[yC++], FC != IC[vC++]) {
            yC = 1879048192;
            break
          } if (yC === kC) return gC = yC, IC.string;
        kC -= 3, yC = gC
      }
      for (IC = [], rC[zC] = IC, IC.bytes = CC; yC < kC;) FC = nC.getUint32(yC), IC.push(FC), yC += 4;
      for (kC += 3; yC < kC;) FC = wC[yC++], IC.push(FC);
      let pC = CC < 16 ? sC(CC) : eC(CC);
      return IC.string = null != pC ? pC : qC(CC)
    }

    function oC(CC) {
      if ("string" === typeof CC) return CC;
      if ("number" === typeof CC || "boolean" === typeof CC || "bigint" === typeof CC) return CC.toString();
      if (null == CC) return CC + "";
      if (iC.allowArraysInMapKeys && Array.isArray(CC) && CC.flat().every((CC => ["string", "number", "boolean", "bigint"].includes(typeof CC)))) return CC.flat().toString();
      throw new Error("Invalid property type for record: " + typeof CC)
    }
    const CF = (CC, FC) => {
      let zC = ZC().map(oC),
        IC = CC;
      void 0 !== FC && (CC = CC < 32 ? -((FC << 5) + CC) : (FC << 5) + CC, zC.highByte = FC);
      let wC = kC[CC];
      return wC && (wC.isShared || HC) && ((kC.restoreStructures || (kC.restoreStructures = []))[CC] = wC), kC[CC] = zC, zC.read = QC(zC, IC), zC.read()
    };
    fC[0] = () => {}, fC[0].noBuffer = !0, fC[66] = CC => {
      let FC = CC.length,
        zC = BigInt(128 & CC[0] ? CC[0] - 256 : CC[0]);
      for (let IC = 1; IC < FC; IC++) zC <<= BigInt(8), zC += BigInt(CC[IC]);
      return zC
    };
    let FF = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    fC[101] = () => {
      let CC = ZC();
      return (FF[CC[0]] || Error)(CC[1], {
        cause: CC[2]
      })
    }, fC[105] = CC => {
      if (!1 === iC.structuredClone) throw new Error("Structured clone extension is disabled");
      let FC = nC.getUint32(gC - 4);
      pC || (pC = new Map);
      let zC, IC = wC[gC];
      zC = IC >= 144 && IC < 160 || 220 == IC || 221 == IC ? [] : {};
      let cC = {
        target: zC
      };
      pC.set(FC, cC);
      let yC = ZC();
      return cC.used ? Object.assign(zC, yC) : (cC.target = yC, yC)
    }, fC[112] = CC => {
      if (!1 === iC.structuredClone) throw new Error("Structured clone extension is disabled");
      let FC = nC.getUint32(gC - 4),
        zC = pC.get(FC);
      return zC.used = !0, zC.target
    }, fC[115] = () => new Set(ZC());
    const zF = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((CC => CC + "Array"));
    let IF = "object" === typeof globalThis ? globalThis : window;
    fC[116] = CC => {
      let FC = CC[0],
        zC = zF[FC];
      if (!zC) {
        if (16 === FC) {
          let FC = new ArrayBuffer(CC.length - 1);
          return new Uint8Array(FC).set(CC.subarray(1)), FC
        }
        throw new Error("Could not find typed array for code " + FC)
      }
      return new IF[zC](Uint8Array.prototype.slice.call(CC, 1).buffer)
    }, fC[120] = () => {
      let CC = ZC();
      return new RegExp(CC[0], CC[1])
    };
    const wF = [];

    function cF(CC) {
      aC && aC();
      let FC = cC,
        zC = gC,
        IC = NC,
        yC = tC,
        fC = JC,
        UC = GC,
        SC = MC,
        PC = pC,
        WC = vC,
        VC = new Uint8Array(wC.slice(0, cC)),
        RC = kC,
        OC = kC.slice(0, kC.length),
        bC = iC,
        xC = HC,
        ZC = CC();
      return cC = FC, gC = zC, NC = IC, tC = yC, JC = fC, GC = UC, MC = SC, pC = PC, vC = WC, wC = VC, HC = xC, (kC = RC).splice(0, kC.length, ...OC), iC = bC, nC = new DataView(wC.buffer, wC.byteOffset, wC.byteLength), ZC
    }

    function gF() {
      wC = null, pC = null, kC = null
    }

    function yF(CC) {
      CC.unpack ? fC[CC.type] = CC.unpack : fC[CC.type] = CC
    }
    fC[98] = CC => {
      let FC = (CC[0] << 24) + (CC[1] << 16) + (CC[2] << 8) + CC[3],
        zC = gC;
      return gC += FC - CC.length, vC = wF, (vC = [jC(), jC()]).position0 = 0, vC.position1 = 0, vC.postBundlePosition = gC, gC = zC, ZC()
    }, fC[255] = CC => 4 == CC.length ? new Date(1e3 * (16777216 * CC[0] + (CC[1] << 16) + (CC[2] << 8) + CC[3])) : 8 == CC.length ? new Date(((CC[0] << 22) + (CC[1] << 14) + (CC[2] << 6) + (CC[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & CC[3]) + 16777216 * CC[4] + (CC[5] << 16) + (CC[6] << 8) + CC[7])) : 12 == CC.length ? new Date(((CC[0] << 24) + (CC[1] << 16) + (CC[2] << 8) + CC[3]) / 1e6 + 1e3 * ((128 & CC[4] ? -281474976710656 : 0) + 1099511627776 * CC[6] + 4294967296 * CC[7] + 16777216 * CC[8] + (CC[9] << 16) + (CC[10] << 8) + CC[11])) : new Date("invalid");
    const kF = new Array(147);
    for (let kz = 0; kz < 256; kz++) kF[kz] = +("1e" + Math.floor(45.15 - .30103 * kz));
    const GF = OC;
    var vF = new OC({
      useRecords: !1
    });
    const pF = vF.unpack,
      nF = vF.unpackMultiple,
      MF = vF.unpack,
      NF = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let iF, tF, JF, fF = new Float32Array(1),
      UF = new Uint8Array(fF.buffer, 0, 4);

    function SF(CC) {
      fF[0] = CC;
      let FC = kF[(127 & UF[3]) << 1 | UF[2] >> 7];
      return (FC * CC + (CC > 0 ? .5 : -.5) | 0) / FC
    }
    try {
      iF = new TextEncoder
    } catch (yz) {}
    const PF = "undefined" !== typeof Buffer,
      WF = PF ? function(CC) {
        return Buffer.allocUnsafeSlow(CC)
      } : Uint8Array,
      VF = PF ? Buffer : Uint8Array,
      aF = PF ? 4294967296 : 2144337920;
    let HF, RF, OF, bF, xF, ZF = 0,
      EF = null;
    const QF = /[\u0080-\uFFFF]/,
      DF = Symbol("record-id");
    class uF extends OC {
      constructor(CC) {
        let FC, zC, IC, wC;
        super(CC), this.offset = 0;
        let cC = VF.prototype.utf8Write ? function(CC, FC) {
            return HF.utf8Write(CC, FC, HF.byteLength - FC)
          } : !(!iF || !iF.encodeInto) && function(CC, FC) {
            return iF.encodeInto(CC, HF.subarray(FC)).written
          },
          gC = this;
        CC || (CC = {});
        let yC = CC && CC.sequential,
          kC = CC.structures || CC.saveStructures,
          GC = CC.maxSharedStructures;
        if (null == GC && (GC = kC ? 32 : 0), GC > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        CC.structuredClone && void 0 == CC.moreTypes && (this.moreTypes = !0);
        let vC = CC.maxOwnStructures;
        null == vC && (vC = kC ? 32 : 64), this.structures || 0 == CC.useRecords || (this.structures = []);
        let pC = GC > 32 || vC + GC > 64,
          nC = GC + 64,
          MC = GC + vC + 64;
        if (MC > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let NC = [],
          iC = 0,
          tC = 0;
        this.pack = this.encode = function(CC, cC) {
          if (HF || (HF = new WF(8192), OF = HF.dataView || (HF.dataView = new DataView(HF.buffer, 0, 8192)), ZF = 0), bF = HF.length - 10, bF - ZF < 2048 ? (HF = new WF(HF.length), OF = HF.dataView || (HF.dataView = new DataView(HF.buffer, 0, HF.length)), bF = HF.length - 10, ZF = 0) : ZF = ZF + 7 & 2147483640, FC = ZF, cC & Cz && (ZF += 255 & cC), wC = gC.structuredClone ? new Map : null, gC.bundleStrings && "string" !== typeof CC ? (EF = [], EF.size = 1 / 0) : EF = null, IC = gC.structures, IC) {
            IC.uninitialized && (IC = gC._mergeStructures(gC.getStructures()));
            let CC = IC.sharedLength || 0;
            if (CC > GC) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + IC.sharedLength);
            if (!IC.transitions) {
              IC.transitions = Object.create(null);
              for (let FC = 0; FC < CC; FC++) {
                let CC = IC[FC];
                if (!CC) continue;
                let zC, wC = IC.transitions;
                for (let FC = 0, IC = CC.length; FC < IC; FC++) {
                  let IC = CC[FC];
                  zC = wC[IC], zC || (zC = wC[IC] = Object.create(null)), wC = zC
                }
                wC[DF] = FC + 64
              }
              this.lastNamedStructuresLength = CC
            }
            yC || (IC.nextId = CC + 64)
          }
          let kC;
          zC && (zC = !1);
          try {
            gC.randomAccessStructure && CC && CC.constructor && CC.constructor === Object ? OC(CC) : UC(CC);
            let zC = EF;
            if (EF && BF(FC, UC, 0), wC && wC.idsToInsert) {
              let CC = wC.idsToInsert.sort(((CC, FC) => CC.offset > FC.offset ? 1 : -1)),
                IC = CC.length,
                cC = -1;
              for (; zC && IC > 0;) {
                let wC = CC[--IC].offset + FC;
                wC < zC.stringsPosition + FC && -1 === cC && (cC = 0), wC > zC.position + FC ? cC >= 0 && (cC += 6) : (cC >= 0 && (OF.setUint32(zC.position + FC, OF.getUint32(zC.position + FC) + cC), cC = -1), zC = zC.previous, IC++)
              }
              cC >= 0 && zC && OF.setUint32(zC.position + FC, OF.getUint32(zC.position + FC) + cC), ZF += 6 * CC.length, ZF > bF && aC(ZF), gC.offset = ZF;
              let yC = TF(HF.subarray(FC, ZF), CC);
              return wC = null, yC
            }
            return gC.offset = ZF, cC & AF ? (HF.start = FC, HF.end = ZF, HF) : HF.subarray(FC, ZF)
          } catch (yz) {
            throw kC = yz, yz
          } finally {
            if (IC && (JC(), zC && gC.saveStructures)) {
              let zC = IC.sharedLength || 0,
                wC = HF.subarray(FC, ZF),
                yC = mF(IC, gC);
              if (!kC) return !1 === gC.saveStructures(yC, yC.isCompatible) ? gC.pack(CC, cC) : (gC.lastNamedStructuresLength = zC, HF.length > 1073741824 && (HF = null), wC)
            }
            HF.length > 1073741824 && (HF = null), cC & oF && (ZF = FC)
          }
        };
        const JC = () => {
            tC < 10 && tC++;
            let CC = IC.sharedLength || 0;
            if (IC.length > CC && !yC && (IC.length = CC), iC > 1e4) IC.transitions = null, tC = 0, iC = 0, NC.length > 0 && (NC = []);
            else if (NC.length > 0 && !yC) {
              for (let CC = 0, FC = NC.length; CC < FC; CC++) NC[CC][DF] = 0;
              NC = []
            }
          },
          fC = CC => {
            var FC = CC.length;
            FC < 16 ? HF[ZF++] = 144 | FC : FC < 65536 ? (HF[ZF++] = 220, HF[ZF++] = FC >> 8, HF[ZF++] = 255 & FC) : (HF[ZF++] = 221, OF.setUint32(ZF, FC), ZF += 4);
            for (let zC = 0; zC < FC; zC++) UC(CC[zC])
          },
          UC = CC => {
            ZF > bF && (HF = aC(ZF));
            var zC, IC = typeof CC;
            if ("string" === IC) {
              let IC, wC = CC.length;
              if (EF && wC >= 4 && wC < 4096) {
                if ((EF.size += wC) > 21760) {
                  let CC, zC, IC = (EF[0] ? 3 * EF[0].length + EF[1].length : 0) + 10;
                  ZF + IC > bF && (HF = aC(ZF + IC)), EF.position ? (zC = EF, HF[ZF] = 200, ZF += 3, HF[ZF++] = 98, CC = ZF - FC, ZF += 4, BF(FC, UC, 0), OF.setUint16(CC + FC - 3, ZF - FC - CC)) : (HF[ZF++] = 214, HF[ZF++] = 98, CC = ZF - FC, ZF += 4), EF = ["", ""], EF.previous = zC, EF.size = 0, EF.position = CC
                }
                let zC = QF.test(CC);
                return EF[zC ? 0 : 1] += CC, HF[ZF++] = 193, void UC(zC ? -wC : wC)
              }
              IC = wC < 32 ? 1 : wC < 256 ? 2 : wC < 65536 ? 3 : 5;
              let gC = 3 * wC;
              if (ZF + gC > bF && (HF = aC(ZF + gC)), wC < 64 || !cC) {
                let FC, cC, gC, yC = ZF + IC;
                for (FC = 0; FC < wC; FC++) cC = CC.charCodeAt(FC), cC < 128 ? HF[yC++] = cC : cC < 2048 ? (HF[yC++] = cC >> 6 | 192, HF[yC++] = 63 & cC | 128) : 55296 === (64512 & cC) && 56320 === (64512 & (gC = CC.charCodeAt(FC + 1))) ? (cC = 65536 + ((1023 & cC) << 10) + (1023 & gC), FC++, HF[yC++] = cC >> 18 | 240, HF[yC++] = cC >> 12 & 63 | 128, HF[yC++] = cC >> 6 & 63 | 128, HF[yC++] = 63 & cC | 128) : (HF[yC++] = cC >> 12 | 224, HF[yC++] = cC >> 6 & 63 | 128, HF[yC++] = 63 & cC | 128);
                zC = yC - ZF - IC
              } else zC = cC(CC, ZF + IC);
              zC < 32 ? HF[ZF++] = 160 | zC : zC < 256 ? (IC < 2 && HF.copyWithin(ZF + 2, ZF + 1, ZF + 1 + zC), HF[ZF++] = 217, HF[ZF++] = zC) : zC < 65536 ? (IC < 3 && HF.copyWithin(ZF + 3, ZF + 2, ZF + 2 + zC), HF[ZF++] = 218, HF[ZF++] = zC >> 8, HF[ZF++] = 255 & zC) : (IC < 5 && HF.copyWithin(ZF + 5, ZF + 3, ZF + 3 + zC), HF[ZF++] = 219, OF.setUint32(ZF, zC), ZF += 4), ZF += zC
            } else if ("number" === IC)
              if (CC >>> 0 === CC) CC < 32 || CC < 128 && !1 === this.useRecords || CC < 64 && !this.randomAccessStructure ? HF[ZF++] = CC : CC < 256 ? (HF[ZF++] = 204, HF[ZF++] = CC) : CC < 65536 ? (HF[ZF++] = 205, HF[ZF++] = CC >> 8, HF[ZF++] = 255 & CC) : (HF[ZF++] = 206, OF.setUint32(ZF, CC), ZF += 4);
              else if ((CC | 0) === CC) CC >= -32 ? HF[ZF++] = 256 + CC : CC >= -128 ? (HF[ZF++] = 208, HF[ZF++] = CC + 256) : CC >= -32768 ? (HF[ZF++] = 209, OF.setInt16(ZF, CC), ZF += 2) : (HF[ZF++] = 210, OF.setInt32(ZF, CC), ZF += 4);
            else {
              let FC;
              if ((FC = this.useFloat32) > 0 && CC < 4294967296 && CC >= -2147483648) {
                let zC;
                if (HF[ZF++] = 202, OF.setFloat32(ZF, CC), FC < 4 || ((zC = CC * kF[(127 & HF[ZF]) << 1 | HF[ZF + 1] >> 7]) | 0) === zC) return void(ZF += 4);
                ZF--
              }
              HF[ZF++] = 203, OF.setFloat64(ZF, CC), ZF += 8
            } else if ("object" === IC || "function" === IC)
              if (CC) {
                if (wC) {
                  let zC = wC.get(CC);
                  if (zC) {
                    if (!zC.id) {
                      let CC = wC.idsToInsert || (wC.idsToInsert = []);
                      zC.id = CC.push(zC)
                    }
                    return HF[ZF++] = 214, HF[ZF++] = 112, OF.setUint32(ZF, zC.id), void(ZF += 4)
                  }
                  wC.set(CC, {
                    offset: ZF - FC
                  })
                }
                let cC = CC.constructor;
                if (cC === Object) VC(CC);
                else if (cC === Array) fC(CC);
                else if (cC === Map)
                  if (this.mapAsEmptyObject) HF[ZF++] = 128;
                  else {
                    (zC = CC.size) < 16 ? HF[ZF++] = 128 | zC : zC < 65536 ? (HF[ZF++] = 222, HF[ZF++] = zC >> 8, HF[ZF++] = 255 & zC) : (HF[ZF++] = 223, OF.setUint32(ZF, zC), ZF += 4);
                    for (let [FC, zC] of CC) UC(FC), UC(zC)
                  }
                else {
                  for (let FC = 0, zC = tF.length; FC < zC; FC++) {
                    if (CC instanceof JF[FC]) {
                      let zC = tF[FC];
                      if (zC.write) {
                        zC.type && (HF[ZF++] = 212, HF[ZF++] = zC.type, HF[ZF++] = 0);
                        let FC = zC.write.call(this, CC);
                        return void(FC === CC ? Array.isArray(CC) ? fC(CC) : VC(CC) : UC(FC))
                      }
                      let IC, wC = HF,
                        cC = OF,
                        gC = ZF;
                      HF = null;
                      try {
                        IC = zC.pack.call(this, CC, (CC => (HF = wC, wC = null, ZF += CC, ZF > bF && aC(ZF), {
                          target: HF,
                          targetView: OF,
                          position: ZF - CC
                        })), UC)
                      } finally {
                        wC && (HF = wC, OF = cC, ZF = gC, bF = HF.length - 10)
                      }
                      return void(IC && (IC.length + ZF > bF && aC(IC.length + ZF), ZF = hF(IC, HF, ZF, zC.type)))
                    }
                  }
                  if (Array.isArray(CC)) fC(CC);
                  else {
                    if (CC.toJSON) {
                      const FC = CC.toJSON();
                      if (FC !== CC) return UC(FC)
                    }
                    if ("function" === IC) return UC(this.writeFunction && this.writeFunction(CC));
                    VC(CC)
                  }
                }
              } else HF[ZF++] = 192;
            else if ("boolean" === IC) HF[ZF++] = CC ? 195 : 194;
            else if ("bigint" === IC) {
              if (CC < BigInt(1) << BigInt(63) && CC >= -(BigInt(1) << BigInt(63))) HF[ZF++] = 211, OF.setBigInt64(ZF, CC);
              else if (CC < BigInt(1) << BigInt(64) && CC > 0) HF[ZF++] = 207, OF.setBigUint64(ZF, CC);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return UC(CC.toString());
                  if (this.useBigIntExtension && CC < BigInt(2) ** BigInt(1023) && CC > -(BigInt(2) ** BigInt(1023))) {
                    HF[ZF++] = 199, ZF++, HF[ZF++] = 66;
                    let FC, zC = [];
                    do {
                      let IC = CC & BigInt(255);
                      FC = (IC & BigInt(128)) === (CC < BigInt(0) ? BigInt(128) : BigInt(0)), zC.push(IC), CC >>= BigInt(8)
                    } while (CC !== BigInt(0) && CC !== BigInt(-1) || !FC);
                    HF[ZF - 2] = zC.length;
                    for (let CC = zC.length; CC > 0;) HF[ZF++] = Number(zC[--CC]);
                    return
                  }
                  throw new RangeError(CC + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                HF[ZF++] = 203, OF.setFloat64(ZF, Number(CC))
              }
              ZF += 8
            } else {
              if ("undefined" !== IC) throw new Error("Unknown type: " + IC);
              this.encodeUndefinedAsNil ? HF[ZF++] = 192 : (HF[ZF++] = 212, HF[ZF++] = 0, HF[ZF++] = 0)
            }
          },
          SC = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? CC => {
            let FC;
            if (this.skipValues) {
              FC = [];
              for (let zC in CC) "function" === typeof CC.hasOwnProperty && !CC.hasOwnProperty(zC) || this.skipValues.includes(CC[zC]) || FC.push(zC)
            } else FC = Object.keys(CC);
            let zC, IC = FC.length;
            if (IC < 16 ? HF[ZF++] = 128 | IC : IC < 65536 ? (HF[ZF++] = 222, HF[ZF++] = IC >> 8, HF[ZF++] = 255 & IC) : (HF[ZF++] = 223, OF.setUint32(ZF, IC), ZF += 4), this.coercibleKeyAsNumber)
              for (let wC = 0; wC < IC; wC++) {
                zC = FC[wC];
                let IC = Number(zC);
                UC(isNaN(IC) ? zC : IC), UC(CC[zC])
              } else
                for (let wC = 0; wC < IC; wC++) UC(zC = FC[wC]), UC(CC[zC])
          } : CC => {
            HF[ZF++] = 222;
            let zC = ZF - FC;
            ZF += 2;
            let IC = 0;
            for (let FC in CC)("function" !== typeof CC.hasOwnProperty || CC.hasOwnProperty(FC)) && (UC(FC), UC(CC[FC]), IC++);
            if (IC > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            HF[zC++ + FC] = IC >> 8, HF[zC + FC] = 255 & IC
          },
          PC = !1 === this.useRecords ? SC : CC.progressiveRecords && !pC ? CC => {
            let zC, wC, cC = IC.transitions || (IC.transitions = Object.create(null)),
              gC = ZF++ - FC;
            for (let yC in CC)
              if ("function" !== typeof CC.hasOwnProperty || CC.hasOwnProperty(yC)) {
                if (zC = cC[yC], zC) cC = zC;
                else {
                  let kC = Object.keys(CC),
                    GC = cC;
                  cC = IC.transitions;
                  let vC = 0;
                  for (let CC = 0, FC = kC.length; CC < FC; CC++) {
                    let FC = kC[CC];
                    zC = cC[FC], zC || (zC = cC[FC] = Object.create(null), vC++), cC = zC
                  }
                  gC + FC + 1 == ZF ? (ZF--, HC(cC, kC, vC)) : RC(cC, kC, gC, vC), wC = !0, cC = GC[yC]
                }
                UC(CC[yC])
              } if (!wC) {
              let zC = cC[DF];
              zC ? HF[gC + FC] = zC : RC(cC, Object.keys(CC), gC, 0)
            }
          } : CC => {
            let FC, zC = IC.transitions || (IC.transitions = Object.create(null)),
              wC = 0;
            for (let IC in CC)("function" !== typeof CC.hasOwnProperty || CC.hasOwnProperty(IC)) && (FC = zC[IC], FC || (FC = zC[IC] = Object.create(null), wC++), zC = FC);
            let cC = zC[DF];
            cC ? cC >= 96 && pC ? (HF[ZF++] = 96 + (31 & (cC -= 96)), HF[ZF++] = cC >> 5) : HF[ZF++] = cC : HC(zC, zC.__keys__ || Object.keys(CC), wC);
            for (let IC in CC)("function" !== typeof CC.hasOwnProperty || CC.hasOwnProperty(IC)) && UC(CC[IC])
          },
          WC = "function" == typeof this.useRecords && this.useRecords,
          VC = WC ? CC => {
            WC(CC) ? PC(CC) : SC(CC)
          } : PC,
          aC = CC => {
            let zC;
            if (CC > 16777216) {
              if (CC - FC > aF) throw new Error("Packed buffer would be larger than maximum buffer size");
              zC = Math.min(aF, 4096 * Math.round(Math.max((CC - FC) * (CC > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else zC = 1 + (Math.max(CC - FC << 2, HF.length - 1) >> 12) << 12;
            let IC = new WF(zC);
            return OF = IC.dataView || (IC.dataView = new DataView(IC.buffer, 0, zC)), CC = Math.min(CC, HF.length), HF.copy ? HF.copy(IC, 0, FC, CC) : IC.set(HF.slice(FC, CC)), ZF -= FC, FC = 0, bF = IC.length - 10, HF = IC
          },
          HC = (CC, FC, wC) => {
            let cC = IC.nextId;
            cC || (cC = 64), cC < nC && this.shouldShareStructure && !this.shouldShareStructure(FC) ? (cC = IC.nextOwnId, cC < MC || (cC = nC), IC.nextOwnId = cC + 1) : (cC >= MC && (cC = nC), IC.nextId = cC + 1);
            let gC = FC.highByte = cC >= 96 && pC ? cC - 96 >> 5 : -1;
            CC[DF] = cC, CC.__keys__ = FC, IC[cC - 64] = FC, cC < nC ? (FC.isShared = !0, IC.sharedLength = cC - 63, zC = !0, gC >= 0 ? (HF[ZF++] = 96 + (31 & cC), HF[ZF++] = gC) : HF[ZF++] = cC) : (gC >= 0 ? (HF[ZF++] = 213, HF[ZF++] = 114, HF[ZF++] = 96 + (31 & cC), HF[ZF++] = gC) : (HF[ZF++] = 212, HF[ZF++] = 114, HF[ZF++] = cC), wC && (iC += tC * wC), NC.length >= vC && (NC.shift()[DF] = 0), NC.push(CC), UC(FC))
          },
          RC = (CC, zC, IC, wC) => {
            let cC = HF,
              gC = ZF,
              yC = bF,
              kC = FC;
            HF = RF, ZF = 0, FC = 0, HF || (RF = HF = new WF(8192)), bF = HF.length - 10, HC(CC, zC, wC), RF = HF;
            let GC = ZF;
            if (HF = cC, ZF = gC, bF = yC, FC = kC, GC > 1) {
              let CC = ZF + GC - 1;
              CC > bF && aC(CC);
              let zC = IC + FC;
              HF.copyWithin(zC + GC, zC + 1, ZF), HF.set(RF.slice(0, GC), zC), ZF = CC
            } else HF[IC + FC] = RF[0]
          },
          OC = CC => {
            let wC = xF(CC, HF, FC, ZF, IC, aC, ((CC, FC, IC) => {
              if (IC) return zC = !0;
              ZF = FC;
              let wC = HF;
              return UC(CC), JC(), wC !== HF ? {
                position: ZF,
                targetView: OF,
                target: HF
              } : ZF
            }), this);
            if (0 === wC) return VC(CC);
            ZF = wC
          }
      }
      useBuffer(CC) {
        HF = CC, OF = HF.dataView || (HF.dataView = new DataView(HF.buffer, HF.byteOffset, HF.byteLength)), ZF = 0
      }
      set position(CC) {
        ZF = CC
      }
      get position() {
        return ZF
      }
      set buffer(CC) {
        HF = CC
      }
      get buffer() {
        return HF
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function qF(CC, FC, zC, IC) {
      let wC = CC.byteLength;
      if (wC + 1 < 256) {
        var {
          target: cC,
          position: gC
        } = zC(4 + wC);
        cC[gC++] = 199, cC[gC++] = wC + 1
      } else if (wC + 1 < 65536) {
        var {
          target: cC,
          position: gC
        } = zC(5 + wC);
        cC[gC++] = 200, cC[gC++] = wC + 1 >> 8, cC[gC++] = wC + 1 & 255
      } else {
        var {
          target: cC,
          position: gC,
          targetView: yC
        } = zC(7 + wC);
        cC[gC++] = 201, yC.setUint32(gC, wC + 1), gC += 4
      }
      cC[gC++] = 116, cC[gC++] = FC, CC.buffer || (CC = new Uint8Array(CC)), cC.set(new Uint8Array(CC.buffer, CC.byteOffset, CC.byteLength), gC)
    }

    function dF(CC, FC) {
      let zC = CC.byteLength;
      var IC, wC;
      if (zC < 256) {
        var {
          target: IC,
          position: wC
        } = FC(zC + 2);
        IC[wC++] = 196, IC[wC++] = zC
      } else if (zC < 65536) {
        var {
          target: IC,
          position: wC
        } = FC(zC + 3);
        IC[wC++] = 197, IC[wC++] = zC >> 8, IC[wC++] = 255 & zC
      } else {
        var {
          target: IC,
          position: wC,
          targetView: cC
        } = FC(zC + 5);
        IC[wC++] = 198, cC.setUint32(wC, zC), wC += 4
      }
      IC.set(CC, wC)
    }

    function hF(CC, FC, zC, IC) {
      let wC = CC.length;
      switch (wC) {
        case 1:
          FC[zC++] = 212;
          break;
        case 2:
          FC[zC++] = 213;
          break;
        case 4:
          FC[zC++] = 214;
          break;
        case 8:
          FC[zC++] = 215;
          break;
        case 16:
          FC[zC++] = 216;
          break;
        default:
          wC < 256 ? (FC[zC++] = 199, FC[zC++] = wC) : wC < 65536 ? (FC[zC++] = 200, FC[zC++] = wC >> 8, FC[zC++] = 255 & wC) : (FC[zC++] = 201, FC[zC++] = wC >> 24, FC[zC++] = wC >> 16 & 255, FC[zC++] = wC >> 8 & 255, FC[zC++] = 255 & wC)
      }
      return FC[zC++] = IC, FC.set(CC, zC), zC += wC
    }

    function TF(CC, FC) {
      let zC, IC = 6 * FC.length,
        wC = CC.length - IC;
      for (; zC = FC.pop();) {
        let FC = zC.offset,
          cC = zC.id;
        CC.copyWithin(FC + IC, FC, wC), IC -= 6;
        let gC = FC + IC;
        CC[gC++] = 214, CC[gC++] = 105, CC[gC++] = cC >> 24, CC[gC++] = cC >> 16 & 255, CC[gC++] = cC >> 8 & 255, CC[gC++] = 255 & cC, wC = FC
      }
      return CC
    }

    function BF(CC, FC, zC) {
      if (EF.length > 0) {
        OF.setUint32(EF.position + CC, ZF + zC - EF.position - CC), EF.stringsPosition = ZF - CC;
        let IC = EF;
        EF = null, FC(IC[0]), FC(IC[1])
      }
    }

    function XF(CC) {
      if (CC.Class) {
        if (!CC.pack && !CC.write) throw new Error("Extension has no pack or write function");
        if (CC.pack && !CC.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        JF.unshift(CC.Class), tF.unshift(CC)
      }
      yF(CC)
    }

    function mF(CC, FC) {
      return CC.isCompatible = CC => {
        let zC = !CC || (FC.lastNamedStructuresLength || 0) === CC.length;
        return zC || FC._mergeStructures(CC), zC
      }, CC
    }
    JF = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, SC], tF = [{
      pack(CC, FC, zC) {
        let IC = CC.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === CC.getMilliseconds()) && IC >= 0 && IC < 4294967296) {
          let {
            target: CC,
            targetView: zC,
            position: wC
          } = FC(6);
          CC[wC++] = 214, CC[wC++] = 255, zC.setUint32(wC, IC)
        } else if (IC > 0 && IC < 4294967296) {
          let {
            target: zC,
            targetView: wC,
            position: cC
          } = FC(10);
          zC[cC++] = 215, zC[cC++] = 255, wC.setUint32(cC, 4e6 * CC.getMilliseconds() + (IC / 1e3 / 4294967296 | 0)), wC.setUint32(cC + 4, IC)
        } else if (isNaN(IC)) {
          if (this.onInvalidDate) return FC(0), zC(this.onInvalidDate());
          let {
            target: CC,
            targetView: IC,
            position: wC
          } = FC(3);
          CC[wC++] = 212, CC[wC++] = 255, CC[wC++] = 255
        } else {
          let {
            target: zC,
            targetView: wC,
            position: cC
          } = FC(15);
          zC[cC++] = 199, zC[cC++] = 12, zC[cC++] = 255, wC.setUint32(cC, 1e6 * CC.getMilliseconds()), wC.setBigInt64(cC + 4, BigInt(Math.floor(IC)))
        }
      }
    }, {
      pack(CC, FC, zC) {
        if (this.setAsEmptyObject) return FC(0), zC({});
        let IC = Array.from(CC),
          {
            target: wC,
            position: cC
          } = FC(this.moreTypes ? 3 : 0);
        this.moreTypes && (wC[cC++] = 212, wC[cC++] = 115, wC[cC++] = 0), zC(IC)
      }
    }, {
      pack(CC, FC, zC) {
        let {
          target: IC,
          position: wC
        } = FC(this.moreTypes ? 3 : 0);
        this.moreTypes && (IC[wC++] = 212, IC[wC++] = 101, IC[wC++] = 0), zC([CC.name, CC.message, CC.cause])
      }
    }, {
      pack(CC, FC, zC) {
        let {
          target: IC,
          position: wC
        } = FC(this.moreTypes ? 3 : 0);
        this.moreTypes && (IC[wC++] = 212, IC[wC++] = 120, IC[wC++] = 0), zC([CC.source, CC.flags])
      }
    }, {
      pack(CC, FC) {
        this.moreTypes ? qF(CC, 16, FC) : dF(PF ? Buffer.from(CC) : new Uint8Array(CC), FC)
      }
    }, {
      pack(CC, FC) {
        let zC = CC.constructor;
        zC !== VF && this.moreTypes ? qF(CC, zF.indexOf(zC.name), FC) : dF(CC, FC)
      }
    }, {
      pack(CC, FC) {
        let {
          target: zC,
          position: IC
        } = FC(1);
        zC[IC] = 193
      }
    }];
    let LF = new uF({
      useRecords: !1
    });
    const lF = LF.pack,
      eF = LF.pack,
      sF = uF,
      {
        NEVER: jF,
        ALWAYS: KF,
        DECIMAL_ROUND: YF,
        DECIMAL_FIT: rF
      } = NF,
      AF = 512,
      oF = 1024,
      Cz = 2048;

    function* Fz(CC, FC) {
      const zC = new uF(FC);
      for (const IC of CC) yield zC.pack(IC)
    }
    async function* zz(CC, FC) {
      const zC = new uF(FC);
      for await (const IC of CC) yield zC.pack(IC)
    }
    const Iz = function(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!CC || "object" !== typeof CC) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const zC = new OC(FC);
        let IC;
        const wC = CC => {
          let FC;
          IC && (CC = Buffer.concat([IC, CC]), IC = void 0);
          try {
            FC = zC.unpackMultiple(CC)
          } catch (wC) {
            if (!wC.incomplete) throw wC;
            IC = CC.slice(wC.lastPosition), FC = wC.values
          }
          return FC
        };
        return "function" === typeof CC[Symbol.iterator] ? function*() {
          for (const FC of CC) yield* wC(FC)
        }() : "function" === typeof CC[Symbol.asyncIterator] ? async function*() {
          for await (const FC of CC) yield* wC(FC)
        }(): void 0
      },
      wz = function(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (CC && "object" === typeof CC) {
          if ("function" === typeof CC[Symbol.iterator]) return Fz(CC, FC);
          if ("function" === typeof CC.then || "function" === typeof CC[Symbol.asyncIterator]) return zz(CC, FC);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      cz = !1,
      gz = !0
  },
  14361: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      $changes: () => iC,
      $childType: () => tC,
      $decoder: () => vC,
      $deleteByIndex: () => MC,
      $encoder: () => GC,
      $filter: () => pC,
      $getByIndex: () => nC,
      $numFields: () => RC,
      $refId: () => yC,
      $track: () => kC,
      $values: () => PC,
      ArraySchema: () => UI,
      Callbacks: () => Rw,
      ChangeTree: () => ez,
      CollectionSchema: () => WI,
      Decoder: () => fw,
      Encoder: () => Nw,
      FieldBuilder: () => HI,
      MapSchema: () => PI,
      Metadata: () => AF,
      OPERATION: () => wC,
      Reflection: () => Ww,
      ReflectionField: () => Sw,
      ReflectionType: () => Pw,
      Root: () => Fw,
      Schema: () => oI,
      SetSchema: () => VI,
      StateCallbackStrategy: () => Hw,
      StateView: () => yw,
      StreamSchema: () => aI,
      TypeContext: () => LF,
      createPool: () => bw,
      decode: () => UF,
      decodeKeyValueOperation: () => MI,
      decodeSchemaOperation: () => nI,
      defineCustomTypes: () => VF,
      defineTypes: () => jI,
      deprecated: () => eI,
      dumpChanges: () => AI,
      encode: () => FF,
      encodeArray: () => CI,
      encodeIndexedEntry: () => Az,
      encodeKeyValueOperation: () => oz,
      encodeMapEntry: () => rz,
      encodeSchemaOperation: () => Yz,
      Xn: () => QI,
      fullStateOnly: () => dI,
      getDecoderStateCallbacks: () => Vw,
      getEncodeDescriptor: () => cz,
      getRawChangesCallback: () => aw,
      isBuilder: () => RI,
      patchOnly: () => qI,
      registerType: () => WF,
      schema: () => YI,
      t: () => ZI,
      type: () => hI,
      unreliable: () => uI,
      view: () => DI
    });
    const IC = 255;
    var wC;

    function cC(CC) {
      Object.defineProperty(CC, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(CC) {
      CC[CC.ADD = 128] = "ADD", CC[CC.REPLACE = 0] = "REPLACE", CC[CC.DELETE = 64] = "DELETE", CC[CC.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", CC[CC.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", CC[CC.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", CC[CC.CLEAR = 10] = "CLEAR", CC[CC.REVERSE = 15] = "REVERSE", CC[CC.MOVE = 32] = "MOVE", CC[CC.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", CC[CC.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(wC || (wC = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const gC = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const CC = "colyseus.symbolRegistry",
        FC = gC[CC] || (gC[CC] = Object.create(null));
      Symbol.for = function(CC) {
        return FC[CC] || (FC[CC] = Symbol(CC))
      }, Symbol.keyFor = function(CC) {
        for (const zC in FC)
          if (FC[zC] === CC) return zC
      }
    }
    const yC = Symbol.for("$refId"),
      kC = "~track",
      GC = "~encoder",
      vC = "~decoder",
      pC = "~filter",
      nC = "~getByIndex",
      MC = "~deleteByIndex",
      NC = "~resyncPrune",
      iC = Symbol.for("$changes"),
      tC = Symbol.for("$childType"),
      JC = Symbol.for("$proxyTarget"),
      fC = "~onEncodeEnd",
      UC = "~reset",
      SC = "~onDecodeEnd",
      PC = Symbol.for("$values"),
      WC = "~builder",
      VC = "~descriptors",
      aC = "~__encodeDescriptor",
      HC = "~encoders",
      RC = "~__numFields",
      OC = "~__refTypeFieldIndexes",
      bC = "~__viewFieldIndexes",
      xC = "$__fieldIndexesByViewTag",
      ZC = "~__unreliableFieldIndexes",
      EC = "~__patchOnlyFieldIndexes",
      QC = "~__fullSyncSkipIndexes",
      DC = "~__fullStateOnlyFieldIndexes",
      uC = "~__streamFieldIndexes",
      qC = "~__streamPriorities";
    let dC;
    try {
      dC = new TextEncoder
    } catch (xw) {}
    const hC = new ArrayBuffer(8),
      TC = new Int32Array(hC),
      BC = new Float32Array(hC),
      XC = new Float64Array(hC),
      mC = new BigInt64Array(hC),
      LC = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(CC, FC) {
        for (var zC = 0, IC = 0, wC = 0, cC = CC.length; wC < cC; wC++)(zC = CC.charCodeAt(wC)) < 128 ? IC += 1 : zC < 2048 ? IC += 2 : zC < 55296 || zC >= 57344 ? IC += 3 : (wC++, IC += 4);
        return IC
      };

    function lC(CC, FC, zC) {
      for (var IC = 0, wC = 0, cC = FC.length; wC < cC; wC++)(IC = FC.charCodeAt(wC)) < 128 ? CC[zC.offset++] = IC : IC < 2048 ? (CC[zC.offset] = 192 | IC >> 6, CC[zC.offset + 1] = 128 | 63 & IC, zC.offset += 2) : IC < 55296 || IC >= 57344 ? (CC[zC.offset] = 224 | IC >> 12, CC[zC.offset + 1] = 128 | IC >> 6 & 63, CC[zC.offset + 2] = 128 | 63 & IC, zC.offset += 3) : (wC++, IC = 65536 + ((1023 & IC) << 10 | 1023 & FC.charCodeAt(wC)), CC[zC.offset] = 240 | IC >> 18, CC[zC.offset + 1] = 128 | IC >> 12 & 63, CC[zC.offset + 2] = 128 | IC >> 6 & 63, CC[zC.offset + 3] = 128 | 63 & IC, zC.offset += 4)
    }

    function eC(CC, FC, zC) {
      CC[zC.offset++] = 255 & FC
    }

    function sC(CC, FC, zC) {
      CC[zC.offset++] = 255 & FC, CC[zC.offset++] = FC >> 8 & 255
    }

    function jC(CC, FC, zC) {
      CC[zC.offset++] = 255 & FC, CC[zC.offset++] = FC >> 8 & 255
    }

    function KC(CC, FC, zC) {
      CC[zC.offset++] = 255 & FC, CC[zC.offset++] = FC >> 8 & 255, CC[zC.offset++] = FC >> 16 & 255, CC[zC.offset++] = FC >> 24 & 255
    }

    function YC(CC, FC, zC) {
      const IC = FC >> 24,
        wC = FC >> 16,
        cC = FC >> 8,
        gC = FC;
      CC[zC.offset++] = 255 & gC, CC[zC.offset++] = 255 & cC, CC[zC.offset++] = 255 & wC, CC[zC.offset++] = 255 & IC
    }

    function rC(CC, FC, zC) {
      const IC = Math.floor(FC / Math.pow(2, 32));
      YC(CC, FC >>> 0, zC), YC(CC, IC, zC)
    }

    function AC(CC, FC, zC) {
      const IC = FC / Math.pow(2, 32) | 0;
      YC(CC, FC >>> 0, zC), YC(CC, IC, zC)
    }

    function oC(CC, FC, zC) {
      BC[0] = FC, KC(CC, TC[0], zC)
    }

    function CF(CC, FC, zC) {
      XC[0] = FC, KC(CC, TC[0], zC), KC(CC, TC[1], zC)
    }
    const FF = {
        int8: eC,
        uint8: function(CC, FC, zC) {
          CC[zC.offset++] = 255 & FC
        },
        int16: sC,
        uint16: jC,
        int32: KC,
        uint32: YC,
        int64: rC,
        uint64: AC,
        bigint64: function(CC, FC, zC) {
          mC[0] = BigInt.asIntN(64, FC), KC(CC, TC[0], zC), KC(CC, TC[1], zC)
        },
        biguint64: function(CC, FC, zC) {
          mC[0] = BigInt.asIntN(64, FC), KC(CC, TC[0], zC), KC(CC, TC[1], zC)
        },
        float32: oC,
        float64: CF,
        boolean: function(CC, FC, zC) {
          CC[zC.offset++] = FC ? 1 : 0
        },
        string: function(CC, FC, zC) {
          FC || (FC = "");
          let IC = LC(FC, "utf8"),
            wC = 0;
          if (IC < 32) CC[zC.offset++] = 160 | IC, wC = 1;
          else if (IC < 256) CC[zC.offset++] = 217, CC[zC.offset++] = IC, wC = 2;
          else if (IC < 65536) CC[zC.offset++] = 218, jC(CC, IC, zC), wC = 3;
          else {
            if (!(IC < 4294967296)) throw new Error("String too long");
            CC[zC.offset++] = 219, YC(CC, IC, zC), wC = 5
          }
          return lC(CC, FC, zC), wC + IC
        },
        number: function CC(FC, zC, IC) {
          return isNaN(zC) ? CC(FC, 0, IC) : isFinite(zC) ? zC !== (0 | zC) ? Math.abs(zC) <= 34028235e31 && (BC[0] = zC, Math.abs(Math.abs(BC[0]) - Math.abs(zC)) < 1e-4) ? (FC[IC.offset++] = 202, oC(FC, zC, IC), 5) : (FC[IC.offset++] = 203, CF(FC, zC, IC), 9) : zC >= 0 ? zC < 128 ? (FC[IC.offset++] = 255 & zC, 1) : zC < 256 ? (FC[IC.offset++] = 204, FC[IC.offset++] = 255 & zC, 2) : zC < 65536 ? (FC[IC.offset++] = 205, jC(FC, zC, IC), 3) : zC < 4294967296 ? (FC[IC.offset++] = 206, YC(FC, zC, IC), 5) : (FC[IC.offset++] = 207, AC(FC, zC, IC), 9) : zC >= -32 ? (FC[IC.offset++] = 224 | zC + 32, 1) : zC >= -128 ? (FC[IC.offset++] = 208, eC(FC, zC, IC), 2) : zC >= -32768 ? (FC[IC.offset++] = 209, sC(FC, zC, IC), 3) : zC >= -2147483648 ? (FC[IC.offset++] = 210, KC(FC, zC, IC), 5) : (FC[IC.offset++] = 211, rC(FC, zC, IC), 9) : CC(FC, zC > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, IC)
        },
        utf8Write: lC,
        utf8Length: LC
      },
      zF = new ArrayBuffer(8),
      IF = new Int32Array(zF),
      wF = new Float32Array(zF),
      cF = new Float64Array(zF),
      gF = new BigUint64Array(zF),
      yF = new BigInt64Array(zF);

    function kF(CC, FC, zC) {
      zC > CC.length - FC.offset && (zC = CC.length - FC.offset);
      for (var IC = "", wC = 0, cC = FC.offset, gC = FC.offset + zC; cC < gC; cC++) {
        var yC = CC[cC];
        if (0 !== (128 & yC))
          if (192 !== (224 & yC))
            if (224 !== (240 & yC)) {
              if (240 !== (248 & yC)) {
                console.error("decode.utf8Read(): Invalid byte " + yC + " at offset " + cC + ". Skip to end of string: " + (FC.offset + zC));
                break
              }(wC = (7 & yC) << 18 | (63 & CC[++cC]) << 12 | (63 & CC[++cC]) << 6 | 63 & CC[++cC]) >= 65536 ? (wC -= 65536, IC += String.fromCharCode(55296 + (wC >>> 10), 56320 + (1023 & wC))) : IC += String.fromCharCode(wC)
            } else IC += String.fromCharCode((15 & yC) << 12 | (63 & CC[++cC]) << 6 | 63 & CC[++cC]);
        else IC += String.fromCharCode((31 & yC) << 6 | 63 & CC[++cC]);
        else IC += String.fromCharCode(yC)
      }
      return FC.offset += zC, IC
    }

    function GF(CC, FC) {
      return vF(CC, FC) << 24 >> 24
    }

    function vF(CC, FC) {
      return CC[FC.offset++]
    }

    function pF(CC, FC) {
      return nF(CC, FC) << 16 >> 16
    }

    function nF(CC, FC) {
      return CC[FC.offset++] | CC[FC.offset++] << 8
    }

    function MF(CC, FC) {
      return CC[FC.offset++] | CC[FC.offset++] << 8 | CC[FC.offset++] << 16 | CC[FC.offset++] << 24
    }

    function NF(CC, FC) {
      return MF(CC, FC) >>> 0
    }

    function iF(CC, FC) {
      return IF[0] = MF(CC, FC), wF[0]
    }

    function tF(CC, FC) {
      return IF[0] = MF(CC, FC), IF[1] = MF(CC, FC), cF[0]
    }

    function JF(CC, FC) {
      const zC = NF(CC, FC);
      return MF(CC, FC) * Math.pow(2, 32) + zC
    }

    function fF(CC, FC) {
      const zC = NF(CC, FC);
      return NF(CC, FC) * Math.pow(2, 32) + zC
    }
    const UF = {
        utf8Read: kF,
        int8: GF,
        uint8: vF,
        int16: pF,
        uint16: nF,
        int32: MF,
        uint32: NF,
        float32: iF,
        float64: tF,
        int64: JF,
        uint64: fF,
        bigint64: function(CC, FC) {
          return IF[0] = MF(CC, FC), IF[1] = MF(CC, FC), yF[0]
        },
        biguint64: function(CC, FC) {
          return IF[0] = MF(CC, FC), IF[1] = MF(CC, FC), gF[0]
        },
        boolean: function(CC, FC) {
          return vF(CC, FC) > 0
        },
        string: function(CC, FC) {
          const zC = CC[FC.offset++];
          let IC;
          return zC < 192 ? IC = 31 & zC : 217 === zC ? IC = vF(CC, FC) : 218 === zC ? IC = nF(CC, FC) : 219 === zC && (IC = NF(CC, FC)), kF(CC, FC, IC)
        },
        number: function(CC, FC) {
          const zC = CC[FC.offset++];
          return zC < 128 ? zC : 202 === zC ? iF(CC, FC) : 203 === zC ? tF(CC, FC) : 204 === zC ? vF(CC, FC) : 205 === zC ? nF(CC, FC) : 206 === zC ? NF(CC, FC) : 207 === zC ? fF(CC, FC) : 208 === zC ? GF(CC, FC) : 209 === zC ? pF(CC, FC) : 210 === zC ? MF(CC, FC) : 211 === zC ? JF(CC, FC) : zC > 223 ? -1 * (255 - zC + 1) : void 0
        },
        stringCheck: function(CC, FC) {
          const zC = CC[FC.offset];
          return zC < 192 && zC > 160 || 217 === zC || 218 === zC || 219 === zC
        }
      },
      SF = {},
      PF = new Map;

    function WF(CC, FC) {
      FC.constructor && (Object.prototype.hasOwnProperty.call(FC, "constructor") && null == FC.constructor[Symbol.metadata] && cC(FC.constructor), PF.set(FC.constructor, CC), SF[CC] = FC), FC.encode && (FF[CC] = FC.encode), FC.decode && (UF[CC] = FC.decode)
    }

    function VF(CC) {
      for (const FC in CC) WF(FC, CC[FC]);
      return CC => hI(CC)
    }
    const aF = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function HF() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function RF(CC) {
      return CC._stream ??= HF()
    }

    function OF(CC, FC, zC) {
      0 === FC.activeViews.size && RF(CC).broadcastPending.add(zC)
    }

    function bF(CC, FC, zC, IC) {
      const cC = CC._stream;
      if (void 0 === cC) return !0;
      let gC = !1;
      return cC.broadcastPending.delete(IC) ? gC = !0 : cC.sentBroadcast.delete(IC) && cC.broadcastDeletes.add(IC), FC.forEachActiveView((CC => {
        const FC = cC.pendingByView.get(CC.id);
        if (FC?.has(IC)) return FC.delete(IC), void(gC = !0);
        const yC = cC.sentByView.get(CC.id);
        if (yC?.has(IC)) {
          yC.delete(IC);
          let FC = CC.changes.get(zC);
          void 0 === FC && (FC = new Map, CC.changes.set(zC, FC)), FC.set(IC, wC.DELETE)
        }
      })), gC
    }

    function xF(CC, FC, zC) {
      const IC = CC._stream;
      if (void 0 !== IC) {
        IC.broadcastPending.clear();
        for (const CC of IC.sentBroadcast) IC.broadcastDeletes.add(CC);
        IC.sentBroadcast.clear(), FC.forEachActiveView((CC => {
          IC.pendingByView.get(CC.id)?.clear();
          const FC = IC.sentByView.get(CC.id);
          if (void 0 !== FC && FC.size > 0) {
            let IC = CC.changes.get(zC);
            void 0 === IC && (IC = new Map, CC.changes.set(zC, IC));
            for (const CC of FC) IC.set(CC, wC.DELETE);
            FC.clear()
          }
        }))
      }
    }

    function ZF(CC, FC) {
      const zC = CC._stream?.pendingByView;
      if (void 0 === zC) return !1;
      for (const [IC, wC] of zC)
        if (wC.size > 0 && void 0 !== FC.activeViews.get(IC)?.deref()) return !0;
      return !1
    }

    function EF(CC) {
      const FC = CC._stream;
      return void 0 !== FC && (FC.broadcastPending.size > 0 || FC.broadcastDeletes.size > 0)
    }

    function QF(CC, FC, zC) {
      const IC = RF(CC);
      let wC = IC.pendingByView.get(FC);
      void 0 === wC && (wC = new Set, IC.pendingByView.set(FC, wC)), wC.add(zC)
    }

    function DF(CC, FC, zC, IC, cC) {
      const gC = CC._stream;
      if (void 0 === gC) return !1;
      const yC = gC.pendingByView.get(FC);
      if (yC?.has(IC)) return yC.delete(IC), !1;
      const kC = gC.sentByView.get(FC);
      if (kC?.has(IC)) {
        kC.delete(IC);
        let CC = cC.get(zC);
        return void 0 === CC && (CC = new Map, cC.set(zC, CC)), CC.set(IC, wC.DELETE), !0
      }
      return !1
    }

    function uF(CC, FC) {
      const zC = CC._stream;
      void 0 !== zC && (zC.pendingByView.delete(FC), zC.sentByView.delete(FC), zC.priorityByView?.delete(FC))
    }
    const qF = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function dF(CC) {
      if (null == CC || "object" !== typeof CC) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: FC,
        max: zC
      } = CC;
      if ("number" !== typeof FC || "number" !== typeof zC || !(zC > FC) || !Number.isFinite(FC) || !Number.isFinite(zC)) throw new Error(`t.quantized(): require finite min < max (got min=${FC}, max=${zC}).`);
      const IC = CC.bits ?? 16;
      if (8 !== IC && 16 !== IC && 32 !== IC) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${IC}).`);
      const wC = CC.mode ?? "clamp";
      if ("clamp" !== wC && "wrap" !== wC) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(wC)}).`);
      const cC = "wrap" === wC,
        gC = Math.pow(2, IC);
      return {
        min: FC,
        max: zC,
        bits: IC,
        wrap: cC,
        wire: qF[IC],
        range: zC - FC,
        span: cC ? gC : FC === -zC ? gC - 2 : gC - 1
      }
    }

    function hF(CC) {
      return null !== CC && "object" === typeof CC && void 0 !== CC.quantized
    }

    function TF(CC, FC) {
      if (CC.wrap) {
        if (!Number.isFinite(FC)) return 0;
        const zC = CC.range;
        let IC = (FC - CC.min) % zC;
        IC < 0 && (IC += zC);
        const wC = CC.span;
        return Math.floor(IC / zC * wC + .5) % wC
      }
      if (FC !== FC) return 0;
      const zC = FC < CC.min ? CC.min : FC > CC.max ? CC.max : FC;
      return Math.floor((zC - CC.min) / CC.range * CC.span + .5)
    }

    function BF(CC, FC) {
      return CC.min + FC / CC.span * CC.range
    }

    function XF(CC) {
      const FC = FF[CC.wire];
      return (zC, IC, wC) => FC(zC, TF(CC, IC), wC)
    }

    function mF(CC, FC, zC) {
      return BF(CC, (0, UF[CC.wire])(FC, zC))
    }
    class LF {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(CC) {
        const FC = Object.getPrototypeOf(CC);
        if (FC !== oI) {
          let zC = LF.inheritedTypes.get(FC);
          zC || (zC = new Set, LF.inheritedTypes.set(FC, zC)), zC.add(CC)
        }
      }
      static cache(CC) {
        let FC = LF.cachedContexts.get(CC);
        return FC || (FC = new LF(CC), LF.cachedContexts.set(CC, FC)), FC
      }
      constructor(CC) {
        CC && this.discoverTypes(CC)
      }
      has(CC) {
        return this.schemas.has(CC)
      }
      get(CC) {
        return this.types[CC]
      }
      add(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(CC) && (this.types[FC] = CC, null == CC[Symbol.metadata] && AF.initialize(CC), this.schemas.set(CC, FC), !0)
      }
      getTypeId(CC) {
        return this.schemas.get(CC)
      }
      discoverTypes(CC) {
        if (!this.add(CC)) return;
        LF.inheritedTypes.get(CC)?.forEach((CC => {
          this.discoverTypes(CC)
        }));
        let FC = CC;
        for (;
          (FC = Object.getPrototypeOf(FC)) && FC !== oI && FC !== Function.prototype;) this.discoverTypes(FC);
        const zC = CC[Symbol.metadata];
        (zC[bC] || zC[uC]) && (this.hasFilters = !0);
        for (const IC in zC) {
          const CC = zC[IC].type;
          if ("string" !== typeof CC && !hF(CC))
            if ("function" === typeof CC) this.discoverTypes(CC);
            else {
              const FC = Object.values(CC)[0];
              if ("string" === typeof FC) continue;
              this.discoverTypes(FC)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function lF(CC) {
      const FC = sF(CC);
      return FC ? {
        complexTypeKlass: SF[FC],
        childType: CC[FC]
      } : {
        complexTypeKlass: !1,
        childType: CC
      }
    }

    function eF(CC, FC) {
      const zC = jF(CC),
        IC = sF(zC),
        wC = IC && sF(zC[IC]);
      if (wC) throw new Error(`${FC?`${FC}: `:""}@colyseus/schema: nested collections are not supported ("${IC}" of "${wC}"). Collections can only hold primitive types or Schema classes, wrap the inner ${wC} in a Schema class.`);
      return zC
    }

    function sF(CC) {
      return "object" === typeof CC && null !== CC ? Object.keys(CC).find((CC => void 0 !== SF[CC])) : void 0
    }

    function jF(CC) {
      if ("object" !== typeof CC || null === CC) return CC;
      if (Array.isArray(CC)) return {
        array: jF(CC[0])
      };
      const FC = KF(CC);
      if (FC) return FC;
      if (hF(CC)) return "string" === typeof CC.quantized.wire ? CC : {
        quantized: dF(CC.quantized)
      };
      if (void 0 !== CC.type) return jF(CC.type);
      const zC = sF(CC);
      return zC && (CC[zC] = jF(CC[zC])), CC
    }

    function KF(CC) {
      const FC = Object.keys(CC),
        zC = FC.filter((CC => /\d+/.test(CC)));
      return zC.length > 0 && zC.length === FC.length / 2 && CC[CC[zC[0]]] == zC[0] ? "number" : FC.length > 0 && FC.every((FC => CC[FC] === FC)) ? "string" : void 0
    }
    const YF = [OC, ZC, EC, QC, DC, uC, HC];

    function rF(CC, FC, zC) {
      CC[FC] || Object.defineProperty(CC, FC, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), CC[FC].push(zC)
    }
    const AF = {
        addField(CC, FC, zC, IC, wC) {
          if (FC >= 63) throw new Error(`Can't define field '${zC}'.\nSchema instances may only have up to 63 fields.`);
          CC[FC] = Object.assign(CC[FC] || {}, {
            type: IC,
            index: FC,
            name: zC
          }), Object.defineProperty(CC, VC, {
            value: CC[VC] || {},
            enumerable: !1,
            configurable: !0
          }), CC[VC][zC] = wC || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(CC, RC, {
            value: FC,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(CC, zC, {
            value: FC,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof CC[FC].type || hF(CC[FC].type) || (void 0 === CC[OC] && Object.defineProperty(CC, OC, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), CC[OC].push(FC));
          const cC = CC[FC].type;
          if (cC && "object" === typeof cC && void 0 !== cC.stream) {
            if (void 0 !== cC.array) throw new Error(aF);
            CC[FC].stream = !0, CC[uC] || Object.defineProperty(CC, uC, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), CC[uC].includes(FC) || CC[uC].push(FC);
            const wC = IC?.priority;
            "function" === typeof wC && AF.setStreamPriority(CC, zC, wC)
          }
        },
        setTag(CC, FC, zC) {
          const IC = CC[FC];
          if (CC[IC].tag = zC, CC[bC] || (Object.defineProperty(CC, bC, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(CC, xC, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), CC[bC].push(IC), zC < 0) CC[xC][zC] || (CC[xC][zC] = []), CC[xC][zC].push(IC);
          else
            for (let wC = zC; wC > 0; wC &= wC - 1) {
              const FC = wC & -wC;
              CC[xC][FC] || (CC[xC][FC] = []), CC[xC][FC].push(IC)
            }
        },
        setUnreliable(CC, FC) {
          const zC = CC[FC];
          if ("string" !== typeof CC[zC].type) throw new Error(`@unreliable cannot be applied to ref-type field "${FC}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          CC[zC].unreliable = !0, CC[ZC] || Object.defineProperty(CC, ZC, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), CC[ZC].push(zC)
        },
        setPatchOnly(CC, FC) {
          const zC = CC[FC];
          if (CC[zC].fullStateOnly) throw new Error(`field "${FC}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          CC[zC].patchOnly = !0, rF(CC, EC, zC), rF(CC, QC, zC)
        },
        setDeprecated(CC, FC) {
          const zC = CC[FC];
          CC[zC].deprecated = !0, rF(CC, QC, zC), Object.defineProperty(CC, zC, {
            value: CC[zC],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(CC, FC) {
          const zC = CC[FC];
          if (CC[zC].patchOnly) throw new Error(`field "${FC}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          CC[zC].fullStateOnly = !0, rF(CC, DC, zC)
        },
        setStream(CC, FC) {
          const zC = CC[FC];
          CC[zC].stream = !0, CC[uC] || Object.defineProperty(CC, uC, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), CC[uC].push(zC)
        },
        setStreamPriority(CC, FC, zC) {
          const IC = CC[FC];
          CC[qC] || Object.defineProperty(CC, qC, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), CC[qC][IC] = zC
        },
        getStreamPriority: (CC, FC) => CC?.[qC]?.[FC],
        defineField(CC, FC, zC, IC, wC) {
          const cC = eF(wC, `${CC.name}.${IC}`),
            {
              complexTypeKlass: gC,
              childType: yC
            } = lF(cC);
          AF.addField(FC, zC, IC, cC, lI(IC, zC, yC, gC)), FC[VC][IC] && Object.defineProperty(CC.prototype, IC, FC[VC][IC]), ("string" === typeof cC || hF(cC)) && (FC[HC] || Object.defineProperty(FC, HC, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), FC[HC][zC] = "string" === typeof cC ? FF[cC] : XF(cC.quantized))
        },
        setFields(CC, FC) {
          const zC = CC.prototype.constructor;
          LF.register(zC);
          const IC = Object.getPrototypeOf(zC),
            wC = IC && IC[Symbol.metadata],
            cC = AF.initialize(zC);
          zC[kC] || (zC[kC] = oI[kC]), zC[GC] || (zC[GC] = oI[GC]), zC[vC] || (zC[vC] = oI[vC]), zC.prototype.toJSON || (zC.prototype.toJSON = oI.prototype.toJSON);
          let gC = cC[RC] ?? (wC && wC[RC]) ?? -1;
          gC++, cC[HC] || Object.defineProperty(cC, HC, {
            value: wC?.[HC] ? [...wC[HC]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const yC in FC) {
            if (void 0 !== cC[yC]) throw new Error(`@colyseus/schema: Duplicate '${yC}' definition on '${zC.name||"(anonymous)"}'.`);
            AF.defineField(zC, cC, gC, yC, FC[yC]), gC++
          }
          return CC
        },
        isDeprecated: (CC, FC) => !0 === CC[FC].deprecated,
        initialize(CC) {
          const FC = Object.getPrototypeOf(CC),
            zC = FC[Symbol.metadata];
          let IC = CC[Symbol.metadata] ?? Object.create(null);
          if (FC !== oI && IC === zC && (IC = Object.create(null), zC)) {
            Object.setPrototypeOf(IC, zC), Object.defineProperty(IC, RC, {
              value: zC[RC],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== zC[bC] && (Object.defineProperty(IC, bC, {
              value: [...zC[bC]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(IC, xC, {
              value: {
                ...zC[xC]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const CC of YF) {
              const FC = zC[CC];
              void 0 !== FC && Object.defineProperty(IC, CC, {
                value: [...FC],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(IC, VC, {
              value: {
                ...zC[VC]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(CC, Symbol.metadata, {
            value: IC,
            writable: !1,
            configurable: !0
          }), IC
        },
        isValidInstance: CC => CC.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(CC.constructor[Symbol.metadata], RC),
        getFields(CC) {
          const FC = CC[Symbol.metadata],
            zC = {};
          for (let IC = 0; IC <= FC[RC]; IC++) zC[FC[IC].name] = FC[IC].type;
          return zC
        },
        hasViewTagAtIndex: (CC, FC) => CC?.[bC]?.includes(FC),
        hasUnreliableAtIndex: (CC, FC) => CC?.[ZC]?.includes(FC),
        hasPatchOnlyAtIndex: (CC, FC) => CC?.[EC]?.includes(FC),
        hasFullStateOnlyAtIndex: (CC, FC) => CC?.[DC]?.includes(FC),
        hasStreamAtIndex: (CC, FC) => CC?.[uC]?.includes(FC)
      },
      oF = (CC, FC, zC) => CC(FC, zC);
    class Cz {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(CC) {
        this.ops = new Uint8Array(Math.max(CC + 1, 1))
      }
      record(CC, FC) {
        const zC = this.ops[CC];
        0 === zC ? this.ops[CC] = FC : (zC === wC.DELETE || zC === wC.ADD && FC === wC.DELETE_AND_ADD) && (this.ops[CC] = wC.DELETE_AND_ADD), CC < 32 ? this.dirtyLow |= 1 << CC : this.dirtyHigh |= 1 << CC - 32
      }
      recordDelete(CC, FC) {
        this.ops[CC] = FC, CC < 32 ? this.dirtyLow |= 1 << CC : this.dirtyHigh |= 1 << CC - 32
      }
      recordRaw(CC, FC) {
        this.record(CC, FC)
      }
      operationAt(CC) {
        const FC = this.ops[CC];
        return 0 === FC ? void 0 : FC
      }
      setOperationAt(CC, FC) {
        this.ops[CC] = FC
      }
      forEach(CC) {
        this.forEachWithCtx(CC, oF)
      }
      forEachWithCtx(CC, FC) {
        let zC = this.dirtyLow,
          IC = this.dirtyHigh;
        const wC = this.ops;
        for (; 0 !== zC;) {
          const IC = zC & -zC,
            cC = 31 - Math.clz32(IC);
          zC ^= IC, FC(CC, cC, wC[cC])
        }
        for (; 0 !== IC;) {
          const zC = IC & -IC,
            cC = 31 - Math.clz32(zC) + 32;
          IC ^= zC, FC(CC, cC, wC[cC])
        }
      }
      size() {
        return zz(this.dirtyLow) + zz(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class Fz {
      bZ = new Map;
      pureOps = [];
      record(CC, FC) {
        const zC = this.bZ.get(CC);
        void 0 === zC ? this.bZ.set(CC, FC) : (zC === wC.DELETE || zC === wC.ADD && FC === wC.DELETE_AND_ADD) && this.bZ.set(CC, wC.DELETE_AND_ADD)
      }
      recordDelete(CC, FC) {
        this.bZ.set(CC, FC)
      }
      recordRaw(CC, FC) {
        this.bZ.set(CC, FC)
      }
      recordPure(CC) {
        this.pureOps.push([this.bZ.size, CC])
      }
      operationAt(CC) {
        return this.bZ.get(CC)
      }
      setOperationAt(CC, FC) {
        this.bZ.has(CC) && this.bZ.set(CC, FC)
      }
      forEach(CC) {
        this.forEachWithCtx(CC, oF)
      }
      forEachWithCtx(CC, FC) {
        const zC = this.pureOps;
        if (zC.length > 0) {
          let IC = 0,
            wC = 0;
          for (const [cC, gC] of this.bZ) {
            for (; IC < zC.length && zC[IC][0] <= wC;) {
              const wC = zC[IC++][1];
              FC(CC, -wC, wC)
            }
            FC(CC, cC, gC), wC++
          }
          for (; IC < zC.length;) {
            const wC = zC[IC++][1];
            FC(CC, -wC, wC)
          }
        } else
          for (const [IC, wC] of this.bZ) FC(CC, IC, wC)
      }
      size() {
        return this.bZ.size + this.pureOps.length
      }
      has() {
        return this.bZ.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.bZ.clear(), this.pureOps.length = 0
      }
      shift(CC) {
        const FC = new Map;
        for (const [zC, IC] of this.bZ) FC.set(zC + CC, IC);
        this.bZ = FC
      }
    }

    function zz(CC) {
      return 16843009 * ((CC = (858993459 & (CC -= CC >>> 1 & 1431655765)) + (CC >>> 2 & 858993459)) + (CC >>> 4) & 252645135) >>> 24
    }

    function Iz(CC) {
      if (void 0 === CC) return 0;
      let FC = 0;
      for (let zC = 0, IC = CC.length; zC < IC; zC++) {
        const IC = CC[zC];
        IC < 32 && (FC |= 1 << IC)
      }
      return FC
    }

    function wz(CC) {
      const FC = [],
        zC = [],
        IC = [],
        wC = [],
        cC = CC?.[RC];
      if (void 0 === cC) return {
        names: FC,
        types: zC,
        tags: IC,
        encoders: wC
      };
      const gC = CC[HC];
      for (let yC = 0; yC <= cC; yC++) {
        const cC = CC[yC];
        void 0 !== cC ? (FC[yC] = cC.name, zC[yC] = cC.type, IC[yC] = cC.tag, wC[yC] = gC?.[yC]) : (FC[yC] = void 0, zC[yC] = void 0, IC[yC] = void 0, wC[yC] = void 0)
      }
      return {
        names: FC,
        types: zC,
        tags: IC,
        encoders: wC
      }
    }

    function cz(CC) {
      const FC = CC.constructor;
      if (Object.prototype.hasOwnProperty.call(FC, aC)) return FC[aC];
      const zC = FC[Symbol.metadata],
        IC = AF.isValidInstance(CC),
        wC = (zC?.[bC]?.length ?? 0) > 0,
        cC = wz(zC),
        gC = IC && !wC ? void 0 : FC[pC],
        yC = {
          encoder: FC[GC],
          filter: gC,
          metadata: zC,
          isSchema: IC,
          filterBitmask: IC ? Iz(zC?.[bC]) : 0,
          hasAnyFullStateOnly: (zC?.[DC]?.length ?? 0) > 0,
          hasAnyUnreliable: (zC?.[ZC]?.length ?? 0) > 0,
          hasAnyStream: (zC?.[uC]?.length ?? 0) > 0,
          hasAnyView: wC,
          fullStateOnlyBitmask: Iz(zC?.[DC]),
          unreliableBitmask: Iz(zC?.[ZC]),
          streamBitmask: Iz(zC?.[uC]),
          names: cC.names,
          types: cC.types,
          tags: cC.tags,
          encoders: cC.encoders
        };
      return Object.defineProperty(FC, aC, {
        value: yC,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), yC
    }

    function gz(CC, FC, zC) {
      if (CC.parentRef) {
        if (CC.parentRef[iC] === FC[iC]) return void(CC._parentIndex = zC);
        if (vz(CC, ((CC, zC) => CC[iC] === FC[iC]))) return void(CC._parentIndex = zC)
      }
      void 0 === CC.parentRef ? (CC.parentRef = FC, CC._parentIndex = zC) : (CC.extraParents = {
        ref: CC.parentRef,
        index: CC._parentIndex,
        next: CC.extraParents
      }, CC.parentRef = FC, CC._parentIndex = zC)
    }

    function yz(CC, FC, zC) {
      if (void 0 !== CC.extraParents)
        if (CC.parentRef[iC] !== FC[iC]) {
          for (let IC = CC.extraParents; void 0 !== IC; IC = IC.next)
            if (IC.ref[iC] === FC[iC]) return void(IC.index = zC)
        } else CC._parentIndex = zC;
      else CC._parentIndex = zC
    }

    function kz(CC, FC) {
      if (CC.parentRef && CC.parentRef[iC] === FC[iC]) return CC.extraParents ? (CC.parentRef = CC.extraParents.ref, CC._parentIndex = CC.extraParents.index, CC.extraParents = CC.extraParents.next) : (CC.parentRef = void 0, CC._parentIndex = void 0), !0;
      let zC = CC.extraParents,
        IC = null;
      for (; zC;) {
        if (zC.ref[iC] === FC[iC]) return IC ? IC.next = zC.next : CC.extraParents = zC.next, !0;
        IC = zC, zC = zC.next
      }
      return void 0 === CC.parentRef
    }

    function Gz(CC, FC) {
      if (void 0 !== CC.parentRef && FC(CC.parentRef, CC._parentIndex)) return {
        ref: CC.parentRef,
        index: CC._parentIndex
      };
      for (let zC = CC.extraParents; void 0 !== zC; zC = zC.next)
        if (FC(zC.ref, zC.index)) return {
          ref: zC.ref,
          index: zC.index
        }
    }

    function vz(CC, FC) {
      if (void 0 !== CC.parentRef && FC(CC.parentRef, CC._parentIndex)) return !0;
      for (let zC = CC.extraParents; void 0 !== zC; zC = zC.next)
        if (FC(zC.ref, zC.index)) return !0;
      return !1
    }

    function pz(CC, FC) {
      if (CC.parentRef && CC.parentRef[iC] === FC[iC]) return CC._parentIndex;
      for (let zC = CC.extraParents; void 0 !== zC; zC = zC.next)
        if (zC.ref[iC] === FC[iC]) return zC.index
    }

    function nz(CC) {
      const FC = [];
      CC.parentRef && FC.push({
        ref: CC.parentRef,
        index: CC._parentIndex
      });
      let zC = CC.extraParents;
      for (; zC;) FC.push({
        ref: zC.ref,
        index: zC.index
      }), zC = zC.next;
      return FC
    }

    function Mz(CC, FC, zC) {
      const IC = FC.refTarget;
      if (FC.isArray) {
        const FC = IC.items,
          wC = FC[zC];
        if (void 0 !== wC && wC[iC] === CC) return !0;
        for (let zC = 0, IC = FC.length; zC < IC; zC++) {
          const IC = FC[zC];
          if (void 0 !== IC && IC[iC] === CC) return !0
        }
        return !1
      }
      const wC = FC.getValue(zC);
      return void 0 !== wC && wC[iC] === CC
    }
    const Nz = (CC, FC) => {
        CC.isFieldUnreliable(FC) ? CC.ensureUnreliableRecorder().record(FC, wC.ADD) : CC.record(FC, wC.ADD)
      },
      iz = (CC, FC) => CC(FC);

    function tz(CC, FC, zC) {
      const IC = CC.refTarget;
      if (void 0 !== IC[tC]) {
        if (CC.isPatchOnly) return;
        if (Array.isArray(IC.items)) {
          const CC = IC.items;
          for (let IC = 0, wC = CC.length; IC < wC; IC++) void 0 !== CC[IC] && zC(FC, IC)
        } else if (void 0 !== IC.journal)
          for (const [CC, wC] of IC.journal.keyByIndex) IC.$items.has(wC) && zC(FC, CC);
        else if (void 0 !== IC.$items)
          for (const CC of IC.$items.keys()) zC(FC, CC)
      } else {
        const wC = CC.metadata;
        if (!wC) return;
        const cC = wC[RC] ?? -1,
          gC = wC[QC],
          yC = CC.encDescriptor.names;
        for (let CC = 0; CC <= cC; CC++) {
          const wC = yC[CC];
          if (void 0 === wC) continue;
          if (gC && gC.includes(CC)) continue;
          const cC = IC[wC];
          void 0 !== cC && null !== cC && zC(FC, CC)
        }
      }
    }

    function Jz(CC, FC, zC, IC) {
      fz(CC, FC, zC), CC.isFullStateOnly || (CC.has() && CC.root?.enqueueChangeTree(CC), CC.unreliableRecorder?.has() && CC.root?.enqueueUnreliable(CC), CC.has() || CC.unreliableRecorder?.has() || CC.root?.enqueueChangeTree(CC))
    }

    function fz(CC, FC, zC) {
      if (!FC) return;
      const IC = FC[iC],
        wC = !IC._isSchema;
      let cC;
      wC ? (FC = IC.parent, zC = IC.parentIndex, cC = FC?.[iC].metadata) : cC = IC.metadata;
      const gC = (cC?.[EC]?.includes(zC) ? Bz : 0) | (cC?.[DC]?.includes(zC) ? Xz : 0),
        yC = IC.flags & lz | gC,
        kC = CC.flags;
      CC.flags = kC | yC;
      yC & ~kC & Xz && (CC.reset(), CC.unreliableRecorder?.reset());
      const GC = CC.root?.types;
      if (!GC?.hasFilters) return;
      const vC = cC?.[bC]?.includes(zC) ?? !1,
        pC = cC?.[uC]?.includes(zC) ?? !1,
        nC = IC.isFiltered || vC || pC;
      if (CC.isFiltered = nC, pC && !wC) {
        CC.isStreamCollection = !0;
        const FC = RF(CC.ref);
        if (void 0 === FC.priority) {
          const CC = AF.getStreamPriority(cC, zC);
          void 0 !== CC && (FC.priority = CC)
        }
        CC.root?.registerStream(CC.ref)
      }
      if (nC) {
        const FC = Sz(CC);
        CC.isVisibilitySharedWithParent = IC.isFiltered && FC && !pC && (!vC || wC && cC[zC].tag !== EI)
      }
    }

    function Uz(CC) {
      const FC = CC.pendingFilterRefresh;
      for (let zC = 0; zC < FC.length; zC++) {
        const CC = FC[zC];
        0 !== (CC.flags & Lz) && Pz(CC)
      }
      FC.length = 0
    }

    function Sz(CC) {
      return CC._isSchema || "string" !== typeof CC.refTarget[tC]
    }

    function Pz(CC) {
      CC.flags &= ~Lz;
      const FC = CC.root;
      if (void 0 === FC || void 0 === CC.parentRef) return;
      const zC = Sz(CC);
      let IC = Rz(CC, CC.parentRef, CC._parentIndex, zC);
      for (let cC = CC.extraParents; void 0 !== cC && IC !== Hz; cC = cC.next) IC |= Rz(CC, cC.ref, cC.index, zC);
      if (0 === IC) return;
      CC.isVisibilitySharedWithParent = 0 !== (IC & az);
      const wC = 0 === (IC & Vz);
      wC !== CC.isFiltered && (CC.isFiltered = wC, wC || CC.isFullStateOnly || (CC.forEachLiveWithCtx(CC, Nz), CC.has() && FC.enqueueChangeTree(CC), CC.unreliableRecorder?.has() && FC.enqueueUnreliable(CC)), CC.forEachChildWithCtx(CC, Oz))
    }
    const Wz = 1,
      Vz = 2,
      az = 4,
      Hz = Wz | Vz | az;

    function Rz(CC, FC, zC, IC) {
      const wC = FC[iC];
      if (wC.root !== CC.root || !Mz(CC, wC, zC)) return 0;
      wC.flags & Lz && Pz(wC);
      let cC = Wz;
      if (wC._isSchema) {
        void 0 !== wC.encDescriptor.tags[zC] || wC.isFieldStream(zC) || (wC.isFiltered ? IC && (cC |= az) : cC |= Vz)
      } else if (wC.isFiltered) {
        if (IC && !wC.isStreamCollection) {
          const CC = wC.parent?.[iC];
          (CC?._isSchema ? CC.encDescriptor.tags[wC.parentIndex] : void 0) !== EI && (cC |= az)
        }
      } else cC |= Vz;
      return cC
    }
    const Oz = (CC, FC, zC) => {
      Pz(FC)
    };

    function bz(CC, FC, zC, IC) {
      const wC = CC.subscribedViews;
      if (void 0 === wC) return;
      const cC = CC.isStreamCollection,
        gC = cC ? CC.ref : void 0,
        yC = cC ? void 0 : zC[iC];
      for (let kC = 0, GC = wC.length; kC < GC; kC++) {
        let CC = wC[kC];
        for (; 0 !== CC;) {
          const zC = CC & -CC;
          CC ^= zC;
          const GC = 32 * kC + (31 - Math.clz32(zC)),
            vC = IC.activeViews.get(GC),
            pC = vC?.deref();
          void 0 !== pC ? cC ? QF(gC, GC, FC) : void 0 !== yC && pC.markVisible(yC) : wC[kC] &= ~zC
        }
      }
    }

    function xz(CC, FC) {
      CC.root = FC;
      const zC = FC.add(CC);
      Jz(CC, CC.parent, CC.parentIndex), zC && Qz(CC, FC, Dz)
    }

    function Zz(CC, FC, zC, IC) {
      if (CC.addParent(FC, IC), !zC) return;
      const wC = zC.add(CC);
      zC !== CC.root && (CC.root = zC, Jz(CC, FC, IC));
      const cC = FC?.[iC];
      if (void 0 !== cC && void 0 !== cC.subscribedViews && void 0 !== FC[tC] && bz(cC, IC, CC.ref, zC), wC) {
        let FC = uz[qz];
        void 0 === FC && (FC = {
          parentRef: void 0,
          root: void 0
        }, uz[qz] = FC), FC.parentRef = CC.ref, FC.root = zC, qz++, Qz(CC, FC, dz), qz--
      }
    }

    function Ez(CC, FC, zC) {
      CC(FC, zC)
    }

    function Qz(CC, FC, zC) {
      const IC = CC.refTarget;
      if (IC[tC]) {
        if ("string" !== typeof IC[tC]) {
          const CC = IC.items;
          if (void 0 !== CC)
            for (let IC = 0, wC = CC.length; IC < wC; IC++) {
              const wC = CC[IC];
              wC && zC(FC, wC[iC], IC)
            } else {
              const CC = IC.$items,
                wC = IC._collectionIndexes;
              for (const IC of CC.keys()) {
                const cC = CC.get(IC);
                cC && zC(FC, cC[iC], wC?.[IC] ?? IC)
              }
            }
        }
      } else {
        const wC = CC.metadata,
          cC = wC?.[OC];
        if (!cC) return;
        const gC = CC.encDescriptor.names;
        for (let CC = 0, yC = cC.length; CC < yC; CC++) {
          const wC = cC[CC],
            yC = IC[gC[wC]];
          yC && zC(FC, yC[iC], wC)
        }
      }
    }

    function Dz(CC, FC, zC) {
      FC.root !== CC ? FC.setRoot(CC) : CC.add(FC)
    }
    const uz = [];
    let qz = 0;

    function dz(CC, FC, zC) {
      if (FC.root === CC.root) return CC.root.add(FC), void CC.root.moveNextToParent(FC);
      FC.setParent(CC.parentRef, CC.root, zC)
    }

    function hz(CC, FC, zC) {
      const IC = (3 & zC) << 3;
      return zC < 4 ? CC >>> IC & 255 : FC >>> IC & 255
    }
    const Tz = (CC, FC, zC) => CC(FC, zC);
    const Bz = 16,
      Xz = 32,
      mz = 128,
      Lz = 256,
      lz = Bz | Xz;
    class ez {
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
      set isFiltered(CC) {
        this.flags = CC ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(CC) {
        this.flags = CC ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(CC) {
        this.flags = CC ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(CC) {
        this.flags = CC ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & Bz)
      }
      set isPatchOnly(CC) {
        this.flags = CC ? this.flags | Bz : this.flags & ~Bz
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & Xz)
      }
      set isFullStateOnly(CC) {
        this.flags = CC ? this.flags | Xz : this.flags & ~Xz
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(CC) {
        this.flags = CC ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & mz)
      }
      set needsRestage(CC) {
        this.flags = CC ? this.flags | mz : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new Cz(this.metadata?.[RC] ?? 0) : new Fz), this.unreliableRecorder
      }
      isFieldUnreliable(CC) {
        const FC = this.encDescriptor;
        return !!FC.hasAnyUnreliable && (CC < 32 ? 0 !== (FC.unreliableBitmask & 1 << CC) : AF.hasUnreliableAtIndex(this.metadata, CC))
      }
      isFieldFullStateOnly(CC) {
        if (this.isFullStateOnly) return !0;
        const FC = this.encDescriptor;
        return !!FC.hasAnyFullStateOnly && (CC < 32 ? 0 !== (FC.fullStateOnlyBitmask & 1 << CC) : AF.hasFullStateOnlyAtIndex(this.metadata, CC))
      }
      isFieldStream(CC) {
        const FC = this.encDescriptor;
        return !!FC.hasAnyStream && (CC < 32 ? 0 !== (FC.streamBitmask & 1 << CC) : AF.hasStreamAtIndex(this.metadata, CC))
      }
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC;
        this.ref = CC, this.refTarget = FC;
        const zC = cz(CC);
        this.encDescriptor = zC, this.metadata = zC.metadata;
        const IC = zC.isSchema;
        if (this._isSchema = IC, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, IC) {
          const CC = this.metadata?.[RC] ?? 0;
          CC > 7 && (this.ops = new Uint8Array(CC + 1))
        } else this.collDirty = new Map
      }
      _opAt(CC) {
        const FC = this.ops;
        if (void 0 !== FC) return FC[CC];
        const zC = (3 & CC) << 3;
        return CC < 4 ? this.opsLow >>> zC & 255 : this.opsHigh >>> zC & 255
      }
      _opPut(CC, FC) {
        const zC = this.ops;
        if (void 0 !== zC) return void(zC[CC] = FC);
        const IC = (3 & CC) << 3,
          wC = ~(255 << IC);
        CC < 4 ? this.opsLow = this.opsLow & wC | FC << IC : this.opsHigh = this.opsHigh & wC | FC << IC
      }
      _markDirty(CC) {
        CC < 32 ? this.dirtyLow |= 1 << CC : this.dirtyHigh |= 1 << CC - 32
      }
      record(CC, FC) {
        if (this._isSchema) {
          const zC = this._opAt(CC);
          0 === zC ? this._opPut(CC, FC) : (zC === wC.DELETE || zC === wC.ADD && FC === wC.DELETE_AND_ADD) && this._opPut(CC, wC.DELETE_AND_ADD), this._markDirty(CC)
        } else {
          const zC = this.collDirty,
            IC = zC.get(CC);
          let cC;
          cC = void 0 === IC ? FC : IC === wC.DELETE || IC === wC.ADD && FC === wC.DELETE_AND_ADD ? wC.DELETE_AND_ADD : IC, zC.set(CC, cC)
        }
      }
      recordDelete(CC, FC) {
        this._isSchema ? (this._opPut(CC, FC), this._markDirty(CC)) : this.collDirty.set(CC, FC)
      }
      recordRaw(CC, FC) {
        this._isSchema ? (this._opPut(CC, FC), this._markDirty(CC)) : this.collDirty.set(CC, FC)
      }
      recordPure(CC) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, CC])
      }
      operationAt(CC) {
        if (this._isSchema) {
          const FC = this._opAt(CC);
          return 0 === FC ? void 0 : FC
        }
        return this.collDirty.get(CC)
      }
      setOperationAt(CC, FC) {
        if (this._isSchema) this._opPut(CC, FC);
        else {
          const zC = this.collDirty;
          zC.has(CC) && zC.set(CC, FC)
        }
      }
      forEach(CC) {
        this.forEachWithCtx(CC, Tz)
      }
      forEachWithCtx(CC, FC) {
        if (this._isSchema) {
          let zC = this.dirtyLow,
            IC = this.dirtyHigh;
          const wC = this.ops;
          if (void 0 !== wC) {
            for (; 0 !== zC;) {
              const IC = zC & -zC,
                cC = 31 - Math.clz32(IC);
              zC ^= IC, FC(CC, cC, wC[cC])
            }
            for (; 0 !== IC;) {
              const zC = IC & -IC,
                cC = 31 - Math.clz32(zC) + 32;
              IC ^= zC, FC(CC, cC, wC[cC])
            }
          } else {
            const IC = this.opsLow,
              wC = this.opsHigh;
            for (; 0 !== zC;) {
              const cC = zC & -zC,
                gC = 31 - Math.clz32(cC);
              zC ^= cC, FC(CC, gC, hz(IC, wC, gC))
            }
          }
          return
        }
        const zC = this.collDirty,
          IC = this.collPureOps;
        if (void 0 !== IC && IC.length > 0) {
          let wC = 0,
            cC = 0;
          for (const [gC, yC] of zC) {
            for (; wC < IC.length && IC[wC][0] <= cC;) {
              const zC = IC[wC++][1];
              FC(CC, -zC, zC)
            }
            FC(CC, gC, yC), cC++
          }
          for (; wC < IC.length;) {
            const zC = IC[wC++][1];
            FC(CC, -zC, zC)
          }
        } else
          for (const [wC, cC] of zC) FC(CC, wC, cC)
      }
      size() {
        return this._isSchema ? zz(this.dirtyLow) + zz(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(CC, FC) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const zC = this.collDirty,
          IC = new Map,
          cC = !this.paused && !this.isFullStateOnly;
        if (CC > 0)
          for (const [wC, gC] of zC) wC < CC && IC.set(wC, gC);
        if (cC)
          for (let gC = 0; gC < FC; gC++) IC.set(CC + gC, wC.ADD);
        for (const [wC, gC] of zC) wC >= CC && IC.set(wC + FC, gC);
        this.collDirty = IC, cC && this.root?.enqueueChangeTree(this)
      }
      removeAt(CC, FC) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const zC = this.collDirty,
          IC = CC + FC;
        let wC = !1;
        for (const gC of zC.keys())
          if (gC >= IC) {
            wC = !0;
            break
          } if (!wC) {
          for (let FC = CC; FC < IC; FC++) zC.delete(FC);
          return
        }
        const cC = new Map;
        for (const [gC, yC] of zC) gC < CC ? cC.set(gC, yC) : gC >= IC && cC.set(gC - FC, yC);
        this.collDirty = cC
      }
      unshift(CC) {
        this.insertAt(0, CC)
      }
      setRoot(CC) {
        xz(this, CC)
      }
      setParent(CC, FC, zC) {
        Zz(this, CC, FC, zC)
      }
      forEachChild(CC) {
        Qz(this, CC, Ez)
      }
      forEachChildWithCtx(CC, FC) {
        Qz(this, CC, FC)
      }
      forEachLive(CC) {
        tz(this, CC, iz)
      }
      forEachLiveWithCtx(CC, FC) {
        tz(this, CC, FC)
      }
      operation(CC) {
        this.paused || this.isFullStateOnly || (this.recordPure(CC), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(CC, FC, zC) {
        if (!this.paused && !this.isFieldFullStateOnly(CC)) {
          if (this.isFieldUnreliable(CC) && !this.isNew) {
            const IC = this.ensureUnreliableRecorder();
            return zC ? IC.recordRaw(CC, FC) : IC.record(CC, FC), void this.root?.enqueueUnreliable(this)
          }
          zC ? this.recordRaw(CC, FC) : this.record(CC, FC), this.root?.enqueueChangeTree(this)
        }
      }
      change(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wC.ADD;
        this._routeAndRecord(CC, FC, !1)
      }
      indexedOperation(CC, FC) {
        this._routeAndRecord(CC, FC, !0)
      }
      getChange(CC) {
        return this.operationAt(CC)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(CC) {
        const FC = this.paused;
        this.paused = !0;
        try {
          return CC()
        } finally {
          this.paused = FC
        }
      }
      markDirty(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wC.ADD;
        const zC = this.paused;
        this.paused = !1;
        try {
          this.change(CC, FC)
        } finally {
          this.paused = zC
        }
      }
      getValue(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[nC](CC, FC)
      }
      delete(CC, FC) {
        if (void 0 === CC) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${CC}'`)
          } catch (xw) {
            console.warn(xw)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(CC)) return this.getValue(CC);
        const zC = this.isFieldUnreliable(CC) && !this.isNew;
        zC ? this.ensureUnreliableRecorder().recordDelete(CC, FC ?? wC.DELETE) : this.recordDelete(CC, FC ?? wC.DELETE);
        const IC = this.getValue(CC);
        return IC && IC[iC] && this.root?.remove(IC[iC]), zC ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), IC
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[fC]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[fC]?.()
      }
      discard() {
        this._isSchema || this.refTarget[fC]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const CC = CC => {
          if (CC < 0) return;
          const FC = this.getValue(CC);
          FC && FC[iC] && FC[iC].discardAll()
        };
        this.forEach(CC), this.unreliableRecorder?.forEach(CC), this.discard()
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
      addParent(CC, FC) {
        gz(this, CC, FC)
      }
      setParentIndex(CC, FC) {
        yz(this, CC, FC)
      }
      removeParent() {
        return kz(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(CC) {
        return Gz(this, CC)
      }
      hasParent(CC) {
        return vz(this, CC)
      }
      indexInParent(CC) {
        return pz(this, CC)
      }
      getAllParents() {
        return nz(this)
      }
    }
    class sz {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(CC) {
        this.ref = CC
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
      untracked(CC) {
        return CC()
      }
      markDirty() {}
      forEachChild(CC) {
        const FC = this.ref;
        if (FC[tC]) {
          if ("string" !== typeof FC[tC])
            for (const [zC, IC] of FC.entries()) IC && CC(IC[iC], FC._collectionIndexes?.[zC] ?? zC);
          return
        }
        const zC = FC.constructor,
          IC = zC?.[Symbol.metadata];
        if (!IC) return;
        const wC = IC[OC] ?? [];
        for (let cC = 0; cC < wC.length; cC++) {
          const zC = wC[cC],
            gC = FC[IC[zC].name];
          gC && CC(gC[iC], zC)
        }
      }
      forEachChildWithCtx(CC, FC) {
        this.forEachChild(((zC, IC) => FC(CC, zC, IC)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function jz(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC;
      var zC;
      Object.defineProperty(CC, iC, {
        value: (zC = FC, new sz(zC)),
        enumerable: !1,
        writable: !0
      })
    }

    function Kz(CC, FC, zC, IC, cC, gC, kC) {
      void 0 !== kC ? kC(FC, IC, gC) : "string" === typeof zC ? FF[zC]?.(FC, IC, gC) : null != zC[Symbol.metadata] ? (FF.number(FC, IC[yC], gC), (cC & wC.ADD) === wC.ADD && CC.tryEncodeTypeId(FC, zC, IC.constructor, gC)) : FF.number(FC, IC[yC], gC)
    }
    const Yz = function(CC, FC, zC, IC, cC, gC, yC, kC) {
        if (FC[gC.offset++] = 255 & (IC | cC), cC === wC.DELETE) return;
        const GC = zC.encDescriptor,
          vC = zC.ref,
          pC = vC[PC][IC] ?? vC[GC.names[IC]];
        Kz(CC, FC, GC.types[IC], pC, cC, gC, GC.encoders[IC])
      },
      rz = function(CC, FC, zC, IC, cC, gC) {
        if (FC[gC.offset++] = 255 & cC, FF.number(FC, IC, gC), cC === wC.DELETE) return;
        const yC = zC.ref;
        if ((cC & wC.ADD) === wC.ADD) {
          const CC = yC.$indexes.get(IC);
          FF.string(FC, CC, gC)
        }
        Kz(CC, FC, yC[tC], yC[nC](IC), cC, gC)
      },
      Az = function(CC, FC, zC, IC, cC, gC) {
        if (FC[gC.offset++] = 255 & cC, FF.number(FC, IC, gC), cC === wC.DELETE) return;
        const yC = zC.ref;
        Kz(CC, FC, yC[tC], yC[nC](IC), cC, gC)
      },
      oz = function(CC, FC, zC, IC, cC, gC) {
        const yC = zC.ref;
        (cC & wC.ADD) === wC.ADD && "function" === typeof yC.set ? rz(CC, FC, zC, IC, cC, gC) : Az(CC, FC, zC, IC, cC, gC)
      },
      CI = function(CC, FC, zC, IC, cC, gC, kC, GC) {
        const vC = zC.refTarget,
          pC = vC[tC],
          MC = "string" !== typeof pC;
        let NC;
        if (GC && zC.isFiltered && MC) {
          const CC = vC.tmpItems[IC];
          if (!CC) return;
          if (NC = CC[yC], cC === wC.DELETE) cC = wC.DELETE_BY_REFID;
          else if ((cC & wC.ADD) === wC.ADD) cC = wC.ADD_BY_REFID;
          else if ((cC & wC.MOVE) === wC.MOVE) return
        } else if (cC === wC.DELETE && MC) {
          const CC = vC.tmpItems[IC];
          if (!CC) return;
          NC = CC[yC], cC = wC.DELETE_BY_REFID
        } else NC = IC;
        if (FC[gC.offset++] = 255 & cC, FF.number(FC, NC, gC), cC === wC.DELETE || cC === wC.DELETE_BY_REFID) return;
        Kz(CC, FC, pC, vC[nC](IC, kC), cC, gC)
      };

    function FI(CC, FC, zC, IC, cC, gC, kC) {
      const GC = CC.resyncVisited;
      let vC = GC.get(CC.currentRefId);
      if (void 0 === vC && GC.set(CC.currentRefId, vC = new Set), vC.add(IC), void 0 !== cC && zC === wC.ADD && cC !== gC) {
        const zC = cC[yC];
        void 0 !== zC && (CC.root.removeRef(zC), kC?.push({
          ref: FC,
          refId: CC.currentRefId,
          op: wC.DELETE,
          dynamicIndex: IC,
          value: void 0,
          previousValue: cC
        }))
      }
    }

    function zI(CC, FC) {
      const zC = CC.resyncVisited;
      zC.has(FC) || zC.set(FC, new Set)
    }

    function II(CC, FC) {
      CC.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : wI(CC, CC.state, new Set, FC)
    }

    function wI(CC, FC, zC, IC) {
      const wC = FC[yC];
      if (void 0 === wC || zC.has(wC)) return;
      zC.add(wC);
      const cC = FC.constructor[Symbol.metadata],
        gC = cC?.[OC];
      if (void 0 === gC) return;
      const kC = cC[EC];
      for (let yC = 0; yC < gC.length; yC++) {
        const wC = gC[yC];
        if (void 0 !== kC && kC.includes(wC)) continue;
        const GC = cC[wC],
          vC = FC[GC.name];
        vC && (oI.is(GC.type) ? wI(CC, vC, zC, IC) : cI(CC, vC, zC, IC))
      }
    }

    function cI(CC, FC, zC, IC) {
      const cC = FC[JC] ?? FC,
        gC = cC[yC];
      if (void 0 === gC || zC.has(gC)) return;
      zC.add(gC);
      const kC = CC.resyncVisited.get(gC);
      if (void 0 === kC) return;
      const GC = CC.root;
      cC[NC](kC, ((CC, zC) => {
        IC?.push({
          ref: FC,
          refId: gC,
          op: wC.DELETE,
          dynamicIndex: zC,
          value: void 0,
          previousValue: CC
        });
        const cC = CC?.[yC];
        void 0 !== cC && GC.removeRef(cC)
      }), (FC => {
        oI.isSchema(FC) && wI(CC, FC, zC, IC)
      }))
    }
    const gI = 1,
      yI = 2,
      kI = 3,
      GI = 4,
      vI = 5;

    function pI(CC, FC, zC, IC, cC, gC, kC, GC, vC) {
      const pC = CC.root;
      let nC;
      if ((FC & wC.DELETE) === wC.DELETE) {
        const CC = cC?.[yC];
        void 0 !== CC && pC.removeRef(CC), FC !== wC.DELETE_AND_ADD && zC[MC](IC), nC = void 0
      }
      if (FC === wC.DELETE);
      else if ("string" === typeof gC) nC = UF[gC](kC, GC);
      else if (hF(gC)) nC = mF(gC.quantized, kC, GC);
      else if (oI.is(gC)) {
        const zC = UF.number(kC, GC);
        if (nC = pC.refs.get(zC), (FC & wC.ADD) === wC.ADD) {
          const IC = CC.getInstanceType(kC, GC, gC);
          nC || (nC = CC.createInstanceOfType(IC)), pC.addRef(zC, nC, nC !== cC || FC === wC.DELETE_AND_ADD && nC === cC)
        }
      } else {
        const zC = (NC = Object.keys(gC)[0], SF[NC]),
          IC = UF.number(kC, GC);
        null !== CC.resyncVisited && zI(CC, IC);
        const MC = pC.refs.has(IC) ? cC || pC.refs.get(IC) : zC.constructor.initializeForDecoder();
        if (nC = MC.clone(!0), nC[tC] = Object.values(gC)[0], cC) {
          let CC = cC[yC];
          if (void 0 !== CC && IC !== CC) {
            (FC & wC.DELETE) !== wC.DELETE && pC.removeRef(CC);
            const zC = cC.entries();
            let IC;
            for (;
              (IC = zC.next()) && !IC.done;) {
              const [FC, zC] = IC.value;
              "object" === typeof zC && (CC = zC[yC]), vC?.push({
                ref: cC,
                refId: CC,
                op: wC.DELETE,
                field: FC,
                value: void 0,
                previousValue: zC
              })
            }
          }
        }
        pC.addRef(IC, nC, MC !== cC || FC === wC.DELETE_AND_ADD && MC === cC)
      }
      var NC;
      return nC
    }
    const nI = function(CC, FC, zC, IC, wC) {
        const cC = FC[zC.offset++],
          gC = IC.constructor[Symbol.metadata],
          yC = cC >> 6 << 6,
          kC = cC % (yC || 255),
          GC = gC[kC];
        if (void 0 === GC) return console.warn("@colyseus/schema: field not defined at", {
          index: kC,
          ref: IC.constructor.name,
          metadata: gC
        }), -1;
        const vC = !0 === GC.deprecated,
          pC = vC ? void 0 : IC[nC](kC),
          MC = pI(CC, yC, IC, kC, pC, GC.type, FC, zC, wC);
        vC || (null !== MC && void 0 !== MC && (IC[GC.name] = MC), pC !== MC && wC?.push({
          ref: IC,
          refId: CC.currentRefId,
          op: yC,
          field: GC.name,
          value: MC,
          previousValue: pC
        }))
      },
      MI = function(CC, FC, zC, IC, cC) {
        const gC = IC[JC] ?? IC,
          yC = FC[zC.offset++];
        if (yC === wC.CLEAR) return CC.removeChildRefs(gC, cC), void gC.clear();
        const kC = UF.number(FC, zC),
          GC = gC[tC],
          vC = gC.constructor.COLLECTION_KIND;
        let pC;
        (yC & wC.ADD) === wC.ADD ? vC === gI ? (pC = UF.string(FC, zC), gC.setIndex(kC, pC)) : pC = kC : pC = gC.getIndex(kC);
        const MC = gC[nC](kC),
          NC = pI(CC, yC, IC, kC, MC, GC, FC, zC, cC);
        if (null !== CC.resyncVisited && FI(CC, IC, yC, pC, MC, NC, cC), null !== NC && void 0 !== NC) switch (vC) {
          case gI:
            gC.$items.set(pC, NC);
            break;
          case yI:
            gC.$setAt(kC, NC, null !== CC.resyncVisited && yC === wC.ADD ? wC.REPLACE : yC);
            break;
          case kI:
          case GI:
          case vI:
            gC.$items.has(kC) || (gC.$items.set(kC, NC), "number" === typeof gC.$refId && kC >= gC.$refId && (gC.$refId = kC + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${gC.constructor?.name} \u2014 item at index ${kC} was not stored.`)
        }
        MC !== NC && cC?.push({
          ref: IC,
          refId: CC.currentRefId,
          op: yC,
          dynamicIndex: pC,
          value: NC,
          previousValue: MC
        })
      },
      NI = function(CC, FC, zC, IC, cC) {
        const gC = IC[JC] ?? IC;
        let yC, kC = FC[zC.offset++];
        if (kC === wC.CLEAR) return CC.removeChildRefs(gC, cC), void gC.clear();
        if (kC === wC.REVERSE) return void gC.items.reverse();
        if (kC === wC.DELETE_BY_REFID) {
          const kC = UF.number(FC, zC),
            GC = CC.root.refs.get(kC);
          if (void 0 === GC) return;
          if (CC.root.removeRef(kC), yC = gC.findIndex((CC => CC === GC)), -1 === yC) return;
          return gC[MC](yC), void cC?.push({
            ref: IC,
            refId: CC.currentRefId,
            op: wC.DELETE,
            dynamicIndex: yC,
            value: void 0,
            previousValue: GC
          })
        }
        if (kC === wC.ADD_BY_REFID) {
          const IC = UF.number(FC, zC),
            wC = CC.root.refs.get(IC);
          wC && (yC = gC.findIndex((CC => CC === wC))), -1 !== yC && void 0 !== yC || (yC = gC.length)
        } else yC = UF.number(FC, zC);
        const GC = gC[tC];
        let vC = yC;
        const pC = gC.items[yC],
          nC = pI(CC, kC, IC, yC, pC, GC, FC, zC, cC);
        null !== CC.resyncVisited && FI(CC, IC, kC, yC, pC, nC, cC), null !== nC && void 0 !== nC && nC !== pC && gC.$setAt(yC, nC, null !== CC.resyncVisited && kC === wC.ADD ? wC.REPLACE : kC), pC !== nC && cC?.push({
          ref: IC,
          refId: CC.currentRefId,
          op: kC,
          dynamicIndex: vC,
          value: nC,
          previousValue: pC
        })
      };
    class iI extends Error {}

    function tI(CC, FC, zC, IC) {
      if (!(CC instanceof FC)) throw new iI(`a '${FC.name}' was expected, but '${CC&&CC.constructor.name}' was provided in ${zC.constructor.name}#${IC}`)
    }
    const JI = (CC, FC) => {
        const zC = CC.toString(),
          IC = FC.toString();
        return zC < IC ? -1 : zC > IC ? 1 : 0
      },
      fI = {
        get: (CC, FC) => "symbol" === typeof FC || isNaN(FC) ? Reflect.get(CC, FC) : CC.items[FC],
        set: (CC, FC, zC) => {
          if ("symbol" !== typeof FC && !isNaN(FC)) {
            if (void 0 === zC || null === zC) CC.$deleteAt(FC);
            else {
              let IC;
              if (zC[iC]) {
                tI(zC, CC[tC], CC, FC);
                const cC = CC.items[FC];
                CC.isMovingItems ? (IC = CC.$wireIndex(Number(FC)), void 0 !== cC ? zC[iC].isNew ? CC[iC].indexedOperation(IC, wC.MOVE_AND_ADD) : (CC[iC].getChange(IC) & wC.DELETE) === wC.DELETE ? CC[iC].indexedOperation(IC, wC.DELETE_AND_MOVE) : CC[iC].indexedOperation(IC, wC.MOVE) : zC[iC].isNew && CC[iC].indexedOperation(IC, wC.ADD), zC[iC].setParent(CC, CC[iC].root, IC)) : IC = CC.$changeAt(Number(FC), zC), void 0 !== cC && cC[iC].root?.remove(cC[iC])
              } else IC = CC.$changeAt(Number(FC), zC);
              CC.items[FC] = zC, void 0 !== IC && (CC.tmpItems[IC] = zC)
            }
            return !0
          }
          return Reflect.set(CC, FC, zC)
        },
        deleteProperty: (CC, FC) => ("number" === typeof FC ? CC.$deleteAt(FC) : delete CC[FC], !0),
        has: (CC, FC) => "symbol" === typeof FC || isNaN(Number(FC)) ? Reflect.has(CC, FC) : Reflect.has(CC.items, FC)
      };
    class UI {
      [iC];
      [yC];
      [JC];
      [tC];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[GC] = CI;
      static[vC] = NI;
      static COLLECTION_KIND = yI;
      static[pC](CC, FC, zC) {
        if (!zC) return !0;
        const IC = CC[JC] ?? CC;
        return "string" === typeof IC[tC] || zC.isChangeTreeVisible(IC.tmpItems[FC]?.[iC])
      }
      static is(CC) {
        return Array.isArray(CC) || void 0 !== CC.array
      }
      static from(CC) {
        return new UI(...Array.from(CC))
      }
      constructor() {
        this[tC] = void 0, this[JC] = this;
        const CC = new Proxy(this, fI);
        return Object.defineProperty(this, iC, {
          value: new ez(CC, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), CC
      }
      static initializeForDecoder() {
        const CC = Object.create(UI.prototype);
        CC.items = [], CC.isMovingItems = !1, CC._needsCompaction = !1, CC[tC] = void 0, CC[JC] = CC;
        const FC = new Proxy(CC, fI);
        return jz(CC, FC), FC
      }
      set length(CC) {
        0 === CC ? this.clear() : CC < this.items.length ? this.splice(CC, this.length - CC) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[iC].pause()
      }
      resumeTracking() {
        this[iC].resume()
      }
      untracked(CC) {
        return this[iC].untracked(CC)
      }
      get isTrackingPaused() {
        return this[iC].paused
      }
      push() {
        const CC = this[JC],
          FC = CC.items,
          zC = CC.tmpItems,
          IC = CC[iC],
          cC = CC[tC];
        let gC = zC.length;
        for (let yC = 0, kC = arguments.length; yC < kC; yC++, gC++) {
          const kC = yC < 0 || arguments.length <= yC ? void 0 : arguments[yC];
          if (void 0 === kC || null === kC) return;
          "object" === typeof kC && cC && tI(kC, cC, CC, yC), IC.indexedOperation(gC, wC.ADD), FC.push(kC), zC.push(kC), kC[iC]?.setParent(this, IC.root, gC)
        }
        return gC
      }
      pop() {
        const CC = this[JC],
          FC = CC.tmpItems,
          zC = CC.deletedIndexes;
        let IC = -1;
        for (let cC = FC.length - 1; cC >= 0; cC--)
          if (!0 !== zC[cC]) {
            IC = cC;
            break
          } if (IC < 0) return;
        const wC = CC.$isUnsentAdd(IC);
        return CC[iC].delete(IC), wC ? CC.$cancelAdd(IC) : zC[IC] = !0, CC.items.pop()
      }
      at(CC) {
        return CC < 0 && (CC += this.length), this.items[CC]
      }
      $wireIndex(CC) {
        const FC = this.deletedIndexes;
        if (0 === FC.length) return CC;
        const zC = this.tmpItems;
        let IC = 0;
        for (let wC = 0; wC < zC.length; wC++)
          if (!0 !== FC[wC]) {
            if (IC === CC) return wC;
            IC++
          } return zC.length + (CC - IC)
      }
      $isUnsentAdd(CC) {
        const FC = this[iC];
        return 0 === (576 & FC.flags) && !FC.paused && "string" !== typeof this[tC] && FC.operationAt(CC) === wC.ADD
      }
      $cancelAdd(CC) {
        let FC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const zC = this[iC],
          IC = this.tmpItems[CC];
        this.tmpItems.splice(CC, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(CC, 1), zC.removeAt(CC, 1);
        const wC = IC?.[iC];
        void 0 !== wC && void 0 === wC.root && wC.removeParent(this), FC && this.$reindexChildren(CC)
      }
      $reindexChildren(CC, FC) {
        if (!this[iC].hasFilteredFields) return;
        if ("string" === typeof this[tC]) return;
        const zC = this.tmpItems,
          IC = zC.length;
        if (void 0 !== FC)
          for (; CC < IC && zC[CC] === FC[CC];) CC++;
        for (let wC = CC; wC < IC; wC++) zC[wC]?.[iC]?.setParentIndex(this, wC)
      }
      $changeAt(CC, FC) {
        if (void 0 === FC || null === FC) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[CC] === FC) return;
        const zC = void 0 !== this.items[CC] ? "object" === typeof FC ? wC.DELETE_AND_ADD : wC.REPLACE : wC.ADD,
          IC = this.$wireIndex(CC),
          cC = this[iC];
        return cC.change(IC, zC), FC[iC]?.setParent(this, cC.root, IC), IC
      }
      $deleteAt(CC, FC) {
        this[iC].delete(this.$wireIndex(CC), FC)
      }
      $setAt(CC, FC, zC) {
        zC === wC.ADD && void 0 !== this.items[CC] ? this.items.splice(CC, 0, FC) : zC === wC.DELETE_AND_MOVE ? (this.items.splice(CC, 1), this.items[CC] = FC) : (CC > this.items.length && (this._needsCompaction = !0), this.items[CC] = FC)
      }
      clear() {
        const CC = this[JC];
        if (0 === CC.items.length) return;
        const FC = CC[iC];
        FC.forEachChild(((CC, zC) => {
          FC.root?.remove(CC)
        })), FC.discard(), FC.operation(wC.CLEAR), CC.items.length = 0, CC.tmpItems.length = 0
      } [UC]() {
        const CC = this[JC] ?? this,
          FC = CC[iC];
        if (FC.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const zC = CC.items;
        for (let IC = 0; IC < zC.length; IC++) zC[IC]?.[UC]?.();
        CC.items.length = 0, CC.tmpItems.length = 0, CC.deletedIndexes.length = 0, FC.recycle(), CC[yC] = void 0
      }
      concat() {
        return new UI(...this.items.concat(...arguments))
      }
      join(CC) {
        return this.items.join(CC)
      }
      reverse() {
        const CC = this[JC],
          FC = CC[iC];
        if (FC.has() || CC.deletedIndexes.length > 0) {
          const FC = CC.items.slice().reverse();
          return this.clear(), this.push(...FC), this
        }
        return FC.operation(wC.REVERSE), CC.items.reverse(), CC.tmpItems.reverse(), CC.$reindexChildren(0), this
      }
      shift() {
        const CC = this[JC],
          FC = CC.items;
        if (0 === FC.length) return;
        const zC = CC[iC],
          IC = CC.deletedIndexes;
        let cC = 0;
        for (; !0 === IC[cC];) cC++;
        const gC = CC.$isUnsentAdd(cC);
        return zC.delete(cC, wC.DELETE), gC ? CC.$cancelAdd(cC) : IC[cC] = !0, FC.shift()
      }
      slice(CC, FC) {
        const zC = new UI;
        return zC.push(...this.items.slice(CC, FC)), zC
      }
      sort() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JI;
        const FC = this[JC];
        FC.isMovingItems = !0;
        const zC = FC[iC];
        return FC.items.sort(CC).forEach(((CC, FC) => zC.change(FC, wC.REPLACE))), FC.tmpItems.sort(CC), FC.$reindexChildren(0), FC.isMovingItems = !1, this
      }
      splice(CC, FC) {
        const zC = this[JC],
          IC = zC[iC],
          cC = zC.items,
          gC = zC.tmpItems,
          yC = zC.deletedIndexes,
          kC = cC.length,
          GC = gC.length;
        for (var vC = arguments.length, pC = new Array(vC > 2 ? vC - 2 : 0), nC = 2; nC < vC; nC++) pC[nC - 2] = arguments[nC];
        const MC = pC.length,
          NC = [];
        for (let wC = 0; wC < GC; wC++) !0 !== yC[wC] && NC.push(wC);
        let tC;
        if (kC > CC) {
          void 0 === FC && (FC = kC - CC);
          for (let cC = CC; cC < CC + FC; cC++) {
            const CC = NC[cC],
              FC = zC.$isUnsentAdd(CC);
            IC.delete(CC, wC.DELETE), FC ? (tC ??= []).push(CC) : yC[CC] = !0
          }
        } else FC = 0;
        if (MC > 0) {
          const cC = NC[CC] ?? kC,
            GC = Math.min(MC, FC);
          for (let CC = 0; CC < GC; CC++) {
            const FC = cC + CC;
            let zC;
            const kC = void 0 !== tC ? tC.indexOf(FC) : -1; - 1 !== kC ? (tC.splice(kC, 1), zC = wC.ADD) : zC = yC[FC] ? wC.DELETE_AND_ADD : wC.ADD, IC.indexedOperation(FC, zC), gC[FC] = pC[CC], yC[FC] = !1, pC[CC][iC]?.setParent(this, IC.root, FC)
          }
          const vC = MC - GC;
          if (vC > 0) {
            const CC = cC + GC;
            IC.insertAt(CC, vC);
            for (let FC = 0; FC < vC; FC++) pC[GC + FC][iC]?.setParent(this, IC.root, CC + FC);
            yC.length > 0 && yC.splice(CC, 0, ...new Array(vC).fill(!1)), gC.splice(CC, 0, ...pC.slice(GC)), zC.$reindexChildren(CC + vC)
          }
        }
        if (void 0 !== tC && tC.length > 0) {
          for (let CC = tC.length - 1; CC >= 0; CC--) zC.$cancelAdd(tC[CC], !1);
          zC.$reindexChildren(tC[0])
        }
        return IC.root?.enqueueChangeTree(IC), cC.splice(CC, FC, ...pC)
      }
      unshift() {
        const CC = this[JC],
          FC = CC[iC];
        FC.unshift(arguments.length);
        for (let IC = 0; IC < arguments.length; IC++)(IC < 0 || arguments.length <= IC ? void 0 : arguments[IC])?.[iC]?.setParent(this, FC.root, IC);
        const zC = CC.deletedIndexes;
        return zC.length > 0 && zC.unshift(...new Array(arguments.length).fill(!1)), CC.tmpItems.unshift(...arguments), CC.$reindexChildren(arguments.length), CC.items.unshift(...arguments)
      }
      indexOf(CC, FC) {
        return this.items.indexOf(CC, FC)
      }
      lastIndexOf(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(CC, FC)
      }
      every(CC, FC) {
        return this.items.every(CC, FC)
      }
      some(CC, FC) {
        return this.items.some(CC, FC)
      }
      forEach(CC, FC) {
        return this.items.forEach(CC, FC)
      }
      map(CC, FC) {
        return this.items.map(CC, FC)
      }
      filter(CC, FC) {
        return this.items.filter(CC, FC)
      }
      reduce(CC, FC) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(CC, FC) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(CC, FC) {
        return this.items.find(CC, FC)
      }
      findIndex(CC, FC) {
        return this.items.findIndex(CC, FC)
      }
      fill(CC, FC, zC) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(CC, FC, zC) {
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
        return UI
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
      includes(CC, FC) {
        return this.items.includes(CC, FC)
      }
      flatMap(CC, FC) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(CC) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(CC, FC) {
        const zC = this.items.slice();
        return CC < 0 && (CC += this.length), zC[CC] = FC, new UI(...zC)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(CC) {
        return this.items.slice().sort(CC)
      }
      toSpliced(CC, FC) {
        for (var zC = arguments.length, IC = new Array(zC > 2 ? zC - 2 : 0), wC = 2; wC < zC; wC++) IC[wC - 2] = arguments[wC];
        const cC = this.items.slice();
        return cC.splice.apply(cC, arguments), cC
      }
      shuffle() {
        return this.move((CC => {
          let FC = this.items.length;
          for (; 0 != FC;) {
            let CC = Math.floor(Math.random() * FC);
            FC--, [this[FC], this[CC]] = [this[CC], this[FC]]
          }
        }))
      }
      move(CC) {
        return this.isMovingItems = !0, CC(this), this.isMovingItems = !1, this
      } [nC](CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const zC = this[JC] ?? this;
        return FC || zC.deletedIndexes[CC] ? zC.items[CC] : zC.tmpItems[CC] || zC.items[CC]
      } [MC](CC) {
        const FC = this[JC] ?? this;
        FC.items[CC] = void 0, FC._needsCompaction = !0
      } [fC]() {
        const CC = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, CC), this.deletedIndexes.length = 0)
      } [SC]() {
        const CC = this[JC] ?? this;
        CC._needsCompaction && (CC._needsCompaction = !1, CC.items = CC.items.filter((CC => void 0 !== CC)))
      } [NC](CC, FC, zC) {
        const IC = this[JC] ?? this,
          wC = IC.items;
        let cC = !1;
        for (let gC = 0; gC < wC.length; gC++) {
          const yC = wC[gC];
          CC.has(gC) ? zC(yC) : (cC = !0, FC(yC, gC), IC[MC](gC))
        }
        cC && IC[SC]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((CC => "function" === typeof CC.toJSON ? CC.toJSON() : CC))
      }
      clone(CC) {
        let FC;
        return CC ? (FC = new UI, FC.push(...this.items)) : FC = new UI(...this.map((CC => CC[iC] ? CC.clone() : CC))), FC
      }
    }
    WF("array", {
      constructor: UI
    });
    class SI {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(CC) {
        const FC = this.indexByKey[CC];
        return void 0 === FC ? void 0 : FC
      }
      assign(CC) {
        const FC = this.nextIndex++;
        return this.indexByKey[CC] = FC, this.keyByIndex.set(FC, CC), FC
      }
      snapshot(CC, FC) {
        (this.snapshots ??= new Map).set(CC, FC)
      }
      forgetSnapshot(CC) {
        this.snapshots?.delete(CC)
      }
      snapshotAt(CC) {
        return this.snapshots?.get(CC)
      }
      setIndex(CC, FC) {
        this.keyByIndex.set(CC, FC), this.indexByKey[FC] = CC
      }
      keyOf(CC) {
        return this.keyByIndex.get(CC)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [CC] of this.snapshots) {
            const FC = this.keyByIndex.get(CC);
            void 0 !== FC && (delete this.indexByKey[FC], this.keyByIndex.delete(CC))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class PI {
      [iC];
      [yC];
      childType;
      [tC];
      $items = new Map;
      journal = new SI;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(CC) {
        (this._stream ??= HF()).maxPerTick = CC
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(CC) {
        (this._stream ??= HF()).priority = CC
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[GC] = rz;
      static[vC] = MI;
      static COLLECTION_KIND = gI;
      static[pC](CC, FC, zC) {
        if (!zC || "string" === typeof CC[tC]) return !0;
        const IC = CC[nC](FC) ?? CC.journal.snapshotAt(FC);
        return zC.isChangeTreeVisible(IC[iC])
      }
      static is(CC) {
        return void 0 !== CC.map
      }
      constructor(CC) {
        if (Object.defineProperty(this, iC, {
            value: new ez(this),
            enumerable: !1,
            writable: !0
          }), this[tC] = void 0, CC)
          if (CC instanceof Map || CC instanceof PI) CC.forEach(((CC, FC) => this.set(FC, CC)));
          else
            for (const FC in CC) this.set(FC, CC[FC])
      }
      static initializeForDecoder() {
        const CC = Object.create(PI.prototype);
        return CC.$items = new Map, CC.journal = new SI, CC[tC] = void 0, jz(CC), CC
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return PI
      }
      set(CC, FC) {
        if (void 0 === FC || null === FC) throw new Error(`MapSchema#set('${CC}', ${FC}): trying to set ${FC} value on '${CC}'.`);
        "object" === typeof FC && this[tC] && tI(FC, this[tC], this, CC), CC = CC.toString();
        const zC = this[iC],
          IC = void 0 !== FC[iC],
          cC = this.journal;
        let gC, yC = cC.indexOf(CC);
        if (void 0 !== yC) {
          gC = wC.REPLACE;
          const zC = this.$items.get(CC);
          if (zC === FC) return;
          IC && (gC = wC.DELETE_AND_ADD, void 0 !== zC && zC[iC].root?.remove(zC[iC])), void 0 !== cC.snapshotAt(yC) && cC.forgetSnapshot(yC)
        } else yC = cC.assign(CC), gC = wC.ADD;
        return this.$items.set(CC, FC), gC === wC.ADD && zC.isStreamCollection ? void 0 !== zC.root && OF(this, zC.root, yC) : zC.change(yC, gC), IC && FC[iC].setParent(this, zC.root, yC), this
      }
      get(CC) {
        return this.$items.get(CC)
      }
      getOrInsert(CC, FC) {
        return this.$items.has(CC) ? this.$items.get(CC) : (this.set(CC, FC), FC)
      }
      getOrInsertComputed(CC, FC) {
        if (this.$items.has(CC)) return this.$items.get(CC);
        const zC = FC(CC);
        return this.set(CC, zC), zC
      }
      delete(CC) {
        if (!this.$items.has(CC)) return !1;
        const FC = this.journal.indexOf(CC),
          zC = this.$items.get(CC),
          IC = this[iC];
        if (IC.isStreamCollection) {
          const wC = IC.root;
          let cC = !1;
          return void 0 !== wC && (cC = bF(this, wC, this[yC], FC)), void 0 !== zC?.[iC] && wC?.remove(zC[iC]), this.$items.delete(CC), cC || this.journal.snapshot(FC, zC), !0
        }
        return this.journal.snapshot(FC, zC), IC.delete(FC), this.$items.delete(CC)
      }
      clear() {
        const CC = this[iC];
        CC.discard(), CC.forEachChild(((FC, zC) => {
          CC.root?.remove(FC)
        })), this.journal.reset(), this.$items.clear(), CC.operation(wC.CLEAR)
      } [UC]() {
        const CC = this[iC];
        if (CC.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((CC => CC?.[UC]?.())), this.$items.clear(), this.journal.reset(), CC.recycle(), this[yC] = void 0
      }
      has(CC) {
        return this.$items.has(CC)
      }
      forEach(CC) {
        this.$items.forEach(CC)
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
        this[iC].pause()
      }
      resumeTracking() {
        this[iC].resume()
      }
      untracked(CC) {
        return this[iC].untracked(CC)
      }
      get isTrackingPaused() {
        return this[iC].paused
      }
      setIndex(CC, FC) {
        this.journal.setIndex(CC, FC)
      }
      getIndex(CC) {
        return this.journal.keyOf(CC)
      } [nC](CC) {
        const FC = this.journal.keyOf(CC);
        return void 0 !== FC ? this.$items.get(FC) : void 0
      } [MC](CC) {
        const FC = this.journal.keyOf(CC);
        void 0 !== FC && (this.$items.delete(FC), this.journal.keyByIndex.delete(CC))
      } [NC](CC, FC, zC) {
        let IC = null;
        if (this.$items.forEach(((wC, cC) => {
            CC.has(cC) ? zC(wC) : ((IC ??= new Set).add(cC), FC(wC, cC))
          })), null !== IC) {
          IC.forEach((CC => {
            this.$items.delete(CC), delete this.journal.indexByKey[CC]
          }));
          const CC = [];
          this.journal.keyByIndex.forEach(((FC, zC) => {
            IC.has(FC) && CC.push(zC)
          }));
          for (let FC = 0; FC < CC.length; FC++) this.journal.keyByIndex.delete(CC[FC])
        }
      } [fC]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(CC) {
        uF(this, CC)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (CC => {
          let [FC, zC] = CC;
          return [FC, "function" === typeof zC.toJSON ? zC.toJSON() : zC]
        })))
      }
      clone(CC) {
        let FC;
        return CC ? FC = Object.assign(new PI, this) : (FC = new PI, this.forEach(((CC, zC) => {
          CC[iC] ? FC.set(zC, CC.clone()) : FC.set(zC, CC)
        }))), FC
      }
    }
    WF("map", {
      constructor: PI
    });
    class WI {
      [iC];
      [yC];
      [tC];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(CC) {
        (this._stream ??= HF()).maxPerTick = CC
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(CC) {
        (this._stream ??= HF()).priority = CC
      }
      static[GC] = Az;
      static[vC] = MI;
      static COLLECTION_KIND = GI;
      static[pC](CC, FC, zC) {
        return !zC || "string" === typeof CC[tC] || zC.isChangeTreeVisible((CC[nC](FC) ?? CC.deletedItems[FC])[iC])
      }
      static is(CC) {
        return void 0 !== CC.collection
      }
      constructor(CC) {
        Object.defineProperty(this, iC, {
          value: new ez(this),
          enumerable: !1,
          writable: !0
        }), this[tC] = void 0, CC && CC.forEach((CC => this.add(CC)))
      }
      static initializeForDecoder() {
        const CC = Object.create(WI.prototype);
        return CC.$items = new Map, CC.deletedItems = {}, CC.$refId = 0, CC[tC] = void 0, jz(CC), CC
      }
      add(CC) {
        const FC = this.$refId++,
          zC = this[iC];
        return this.$items.set(FC, CC), zC.isStreamCollection ? void 0 !== zC.root && OF(this, zC.root, FC) : zC.change(FC), void 0 !== CC[iC] && CC[iC].setParent(this, zC.root, FC), FC
      }
      at(CC) {
        const FC = Array.from(this.$items.keys())[CC];
        return this.$items.get(FC)
      }
      entries() {
        return this.$items.entries()
      }
      delete(CC) {
        const FC = this.$items.entries();
        let zC, IC;
        for (;
          (IC = FC.next()) && !IC.done;)
          if (CC === IC.value[1]) {
            zC = IC.value[0];
            break
          } if (void 0 === zC) return !1;
        const wC = this[iC];
        if (wC.isStreamCollection) {
          const CC = wC.root,
            FC = this.$items.get(zC);
          return void 0 !== CC && bF(this, CC, this[yC], zC), void 0 !== FC?.[iC] && CC?.remove(FC[iC]), this.deletedItems[zC] = FC, this.$items.delete(zC)
        }
        return this.deletedItems[zC] = wC.delete(zC), this.$items.delete(zC)
      }
      clear() {
        const CC = this[iC];
        CC.discard(), CC.forEachChild(((FC, zC) => {
          CC.root?.remove(FC)
        })), this.$items.clear(), CC.operation(wC.CLEAR)
      } [UC]() {
        const CC = this[iC];
        if (CC.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((CC => CC?.[UC]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, CC.recycle(), this[yC] = void 0
      }
      has(CC) {
        return Array.from(this.$items.values()).some((FC => FC === CC))
      }
      forEach(CC) {
        this.$items.forEach(((FC, zC, IC) => CC(FC, zC, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[iC].pause()
      }
      resumeTracking() {
        this[iC].resume()
      }
      untracked(CC) {
        return this[iC].untracked(CC)
      }
      get isTrackingPaused() {
        return this[iC].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(CC, FC) {}
      getIndex(CC) {
        return CC
      } [nC](CC) {
        return this.$items.get(CC)
      } [MC](CC) {
        this.$items.delete(CC)
      } [NC](CC, FC, zC) {
        let IC = null;
        if (this.$items.forEach(((wC, cC) => {
            CC.has(cC) ? zC(wC) : ((IC ??= []).push(cC), FC(wC, cC))
          })), null !== IC)
          for (let wC = 0; wC < IC.length; wC++) this[MC](IC[wC])
      } [fC]() {
        for (const CC in this.deletedItems) delete this.deletedItems[CC]
      }
      _dropView(CC) {
        uF(this, CC)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const CC = [];
        return this.forEach(((FC, zC) => {
          CC.push("function" === typeof FC.toJSON ? FC.toJSON() : FC)
        })), CC
      }
      clone(CC) {
        let FC;
        return CC ? FC = Object.assign(new WI, this) : (FC = new WI, this.forEach((CC => {
          CC[iC] ? FC.add(CC.clone()) : FC.add(CC)
        }))), FC
      }
    }
    WF("collection", {
      constructor: WI
    });
    class VI {
      [iC];
      [yC];
      [tC];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(CC) {
        (this._stream ??= HF()).maxPerTick = CC
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(CC) {
        (this._stream ??= HF()).priority = CC
      }
      static[GC] = Az;
      static[vC] = MI;
      static COLLECTION_KIND = kI;
      static[pC](CC, FC, zC) {
        return !zC || "string" === typeof CC[tC] || zC.isVisible((CC[nC](FC) ?? CC.deletedItems[FC])[iC])
      }
      static is(CC) {
        return void 0 !== CC.set
      }
      constructor(CC) {
        Object.defineProperty(this, iC, {
          value: new ez(this),
          enumerable: !1,
          writable: !0
        }), this[tC] = void 0, CC && CC.forEach((CC => this.add(CC)))
      }
      static initializeForDecoder() {
        const CC = Object.create(VI.prototype);
        return CC.$items = new Map, CC.deletedItems = {}, CC.$refId = 0, CC[tC] = void 0, jz(CC), CC
      }
      add(CC) {
        if (this.has(CC)) return !1;
        const FC = this.$refId++,
          zC = this[iC];
        return this.$items.set(FC, CC), zC.isStreamCollection ? void 0 !== zC.root && OF(this, zC.root, FC) : zC.change(FC, wC.ADD), void 0 !== CC[iC] && CC[iC].setParent(this, zC.root, FC), FC
      }
      entries() {
        return this.$items.entries()
      }
      delete(CC) {
        const FC = this.$items.entries();
        let zC, IC;
        for (;
          (IC = FC.next()) && !IC.done;)
          if (CC === IC.value[1]) {
            zC = IC.value[0];
            break
          } if (void 0 === zC) return !1;
        const wC = this[iC];
        if (wC.isStreamCollection) {
          const CC = wC.root,
            FC = this.$items.get(zC);
          return void 0 !== CC && bF(this, CC, this[yC], zC), void 0 !== FC?.[iC] && CC?.remove(FC[iC]), this.deletedItems[zC] = FC, this.$items.delete(zC)
        }
        return this.deletedItems[zC] = wC.delete(zC), this.$items.delete(zC)
      }
      clear() {
        const CC = this[iC];
        CC.discard(), this.$items.clear(), CC.operation(wC.CLEAR)
      } [UC]() {
        const CC = this[iC];
        if (CC.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((CC => CC?.[UC]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, CC.recycle(), this[yC] = void 0
      }
      has(CC) {
        const FC = this.$items.values();
        let zC, IC = !1;
        for (;
          (zC = FC.next()) && !zC.done;)
          if (CC === zC.value) {
            IC = !0;
            break
          } return IC
      }
      forEach(CC) {
        this.$items.forEach(((FC, zC, IC) => CC(FC, zC, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[iC].pause()
      }
      resumeTracking() {
        this[iC].resume()
      }
      untracked(CC) {
        return this[iC].untracked(CC)
      }
      get isTrackingPaused() {
        return this[iC].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(CC, FC) {}
      getIndex(CC) {
        return CC
      } [nC](CC) {
        return this.$items.get(CC)
      } [MC](CC) {
        this.$items.delete(CC)
      } [NC](CC, FC, zC) {
        let IC = null;
        if (this.$items.forEach(((wC, cC) => {
            CC.has(cC) ? zC(wC) : ((IC ??= []).push(cC), FC(wC, cC))
          })), null !== IC)
          for (let wC = 0; wC < IC.length; wC++) this[MC](IC[wC])
      } [fC]() {
        for (const CC in this.deletedItems) delete this.deletedItems[CC]
      }
      _dropView(CC) {
        uF(this, CC)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const CC = [];
        return this.forEach(((FC, zC) => {
          CC.push("function" === typeof FC.toJSON ? FC.toJSON() : FC)
        })), CC
      }
      clone(CC) {
        let FC;
        return CC ? FC = Object.assign(new VI, this) : (FC = new VI, this.forEach((CC => {
          CC[iC] ? FC.add(CC.clone()) : FC.add(CC)
        }))), FC
      }
    }
    WF("set", {
      constructor: VI
    });
    class aI {
      [iC];
      [yC];
      [tC];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(CC) {
        (this._stream ??= HF()).maxPerTick = CC
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(CC) {
        (this._stream ??= HF()).priority = CC
      }
      static $isStream = !0;
      static[GC] = Az;
      static[vC] = MI;
      static COLLECTION_KIND = vI;
      static[pC](CC, FC, zC) {
        if (!zC) return !0;
        const IC = CC[nC](FC);
        return void 0 !== IC && zC.isVisible(IC[iC])
      }
      static is(CC) {
        return CC && void 0 !== CC.stream
      }
      constructor() {
        Object.defineProperty(this, iC, {
          value: new ez(this),
          enumerable: !1,
          writable: !0
        }), this[tC] = void 0
      }
      static initializeForDecoder() {
        const CC = Object.create(aI.prototype);
        return CC.$items = new Map, CC.$nextPosition = 0, CC._itemIndex = new Map, CC[tC] = void 0, jz(CC), CC
      }
      add(CC) {
        if (this._itemIndex.has(CC)) return -1;
        const FC = this.$nextPosition++;
        this.$items.set(FC, CC), this._itemIndex.set(CC, FC);
        const zC = this[iC].root;
        return void 0 !== CC[iC] && CC[iC].setParent(this, zC, FC), void 0 !== zC && OF(this, zC, FC), FC
      }
      remove(CC) {
        const FC = this._itemIndex.get(CC);
        if (void 0 === FC) return !1;
        this._itemIndex.delete(CC), this.$items.delete(FC);
        const zC = this[iC].root;
        return void 0 !== zC && (bF(this, zC, this[yC], FC), void 0 !== CC[iC] && zC.remove(CC[iC])), !0
      }
      has(CC) {
        return this._itemIndex.has(CC)
      }
      clear() {
        const CC = this[iC].root;
        if (void 0 !== CC) {
          xF(this, CC, this[yC]);
          for (const FC of this.$items.values()) void 0 !== FC[iC] && CC.remove(FC[iC])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(CC) {
        for (const [FC, zC] of this.$items) CC(zC, FC, this)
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
      setIndex(CC, FC) {}
      getIndex(CC) {
        return CC
      } [nC](CC) {
        return this.$items.get(CC)
      } [MC](CC) {
        const FC = this.$items.get(CC);
        void 0 !== FC && (this._itemIndex.delete(FC), this.$items.delete(CC))
      } [NC]() {} [fC]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const CC = [];
        return this.forEach((FC => {
          CC.push("function" === typeof FC?.toJSON ? FC.toJSON() : FC)
        })), CC
      }
      clone(CC) {
        if (CC) {
          return Object.assign(new aI, this)
        }
        const FC = new aI;
        return FC.maxPerTick = this.maxPerTick, this.forEach((CC => {
          FC.add("function" === typeof CC?.clone ? CC.clone() : CC)
        })), FC
      }
      _dropView(CC) {
        uF(this, CC)
      }
      _unregister() {}
    }
    WF("stream", {
      constructor: aI
    });
    class HI {
      [WC] = !0;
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
      constructor(CC) {
        this._type = CC
      }
      default (CC) {
        return this._default = CC, this._hasDefault = !0, this
      }
      view(CC) {
        return this._view = CC ?? -1, this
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
        const CC = this._type;
        if (CC && "object" === typeof CC && void 0 !== CC.array) throw new Error(aF);
        return this._stream = !0, this
      }
      priority(CC) {
        return this._streamPriority = CC, this
      }
      deprecated() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = CC, this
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

    function RI(CC) {
      return null != CC && !0 === CC[WC]
    }

    function OI(CC) {
      return () => new HI(CC)
    }

    function bI(CC) {
      if (RI(CC)) {
        const FC = CC._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof FC?`use the type name instead: t.array("${FC}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return CC
    }

    function xI(CC) {
      return new HI({
        quantized: dF(CC)
      })
    }
    const ZI = Object.freeze({
        string: OI("string"),
        number: OI("number"),
        boolean: OI("boolean"),
        int8: OI("int8"),
        uint8: OI("uint8"),
        int16: OI("int16"),
        uint16: OI("uint16"),
        int32: OI("int32"),
        uint32: OI("uint32"),
        int64: OI("int64"),
        uint64: OI("uint64"),
        float32: OI("float32"),
        float64: OI("float64"),
        bigint64: OI("bigint64"),
        biguint64: OI("biguint64"),
        ref: CC => new HI(CC),
        array: CC => new HI({
          array: bI(CC)
        }),
        map: CC => new HI({
          map: bI(CC)
        }),
        set: CC => new HI({
          set: bI(CC)
        }),
        collection: CC => new HI({
          collection: bI(CC)
        }),
        stream: CC => {
          const FC = new HI({
            stream: bI(CC)
          });
          return FC._stream = !0, FC
        },
        quantized: xI,
        angle: CC => xI({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: CC?.bits ?? 16
        })
      }),
      EI = -1;

    function QI(CC) {
      return LF.register(CC), CC
    }

    function DI() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI;
      return function(FC, zC) {
        const IC = AF.initialize(FC.constructor);
        AF.setTag(IC, zC, CC)
      }
    }

    function uI(CC, FC) {
      const zC = AF.initialize(CC.constructor);
      AF.setUnreliable(zC, FC)
    }

    function qI(CC, FC) {
      const zC = AF.initialize(CC.constructor);
      AF.setPatchOnly(zC, FC)
    }

    function dI(CC, FC) {
      const zC = AF.initialize(CC.constructor);
      AF.setFullStateOnly(zC, FC)
    }

    function hI(CC, FC) {
      return function(zC, IC) {
        const wC = zC.constructor;
        if (!CC) throw new Error(`${wC.name}: @type() reference provided for "${IC}" is undefined. Make sure you don't have any circular dependencies.`);
        CC = eF(CC, `${wC.name}.${IC}`), LF.register(wC);
        const cC = Object.getPrototypeOf(wC)[Symbol.metadata],
          gC = AF.initialize(wC);
        let yC = gC[IC];
        if (void 0 !== gC[yC]) {
          if (gC[yC].deprecated) return;
          if (void 0 !== gC[yC].type) {
            const CC = new Error(`@colyseus/schema: Duplicate '${IC}' definition on '${wC.name}'.\nCheck @type() annotation`);
            throw new Error(`${CC.message} ${CC.stack.split("\n")[4].trim()}`)
          }
        } else yC = gC[RC] ?? (cC && cC[RC]) ?? -1, yC++;
        if (FC && FC.manual) AF.addField(gC, yC, IC, CC, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: FC,
            childType: zC
          } = lF(CC);
          AF.addField(gC, yC, IC, CC, lI(IC, yC, zC, FC))
        }
        gC[VC][IC] && Object.defineProperty(zC, IC, gC[VC][IC]), ("string" === typeof CC || hF(CC)) && (gC[HC] || Object.defineProperty(gC, HC, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), gC[HC][yC] = "string" === typeof CC ? FF[CC] : XF(CC.quantized))
      }
    }
    const TI = {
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

    function BI(CC, FC, zC) {
      const IC = TI[zC],
        cC = "string" === zC,
        gC = "boolean" === zC;
      return function(zC) {
        const yC = this[PC],
          GC = yC[FC];
        if (zC !== GC) {
          if (void 0 !== zC && null !== zC) {
            if (!gC && void 0 !== IC && typeof zC !== IC && (!cC || null !== zC)) {
              const FC = zC && zC.constructor ? ` (${zC.constructor.name})` : "";
              throw new iI(`a '${IC}' was expected, but '${JSON.stringify(zC)}'${FC} was provided in ${this.constructor.name}#${CC}`)
            }
            this.constructor[kC](this[iC], FC, wC.ADD)
          } else void 0 !== GC && null !== GC && this[iC].delete(FC);
          yC[FC] = zC
        }
      }
    }

    function XI(CC, FC, zC) {
      return function(IC) {
        const cC = this[PC],
          gC = cC[FC];
        if (IC !== gC) {
          if (void 0 !== IC && null !== IC) {
            tI(IC, zC, this, CC);
            const cC = this[iC],
              yC = this.constructor;
            void 0 !== gC && null !== gC && gC[iC] ? (cC.root?.remove(gC[iC]), yC[kC](cC, FC, wC.DELETE_AND_ADD)) : yC[kC](cC, FC, wC.ADD), IC[iC]?.setParent(this, cC.root, FC)
          } else void 0 !== gC && null !== gC && this[iC].delete(FC);
          cC[FC] = IC
        }
      }
    }

    function mI(CC, FC, zC, IC) {
      const cC = IC.constructor === UI,
        gC = IC.constructor === PI;
      return function(CC) {
        const IC = this[PC],
          yC = IC[FC];
        if (CC !== yC) {
          if (void 0 !== CC && null !== CC) {
            if (!cC || CC instanceof UI)
              if (!gC || CC instanceof PI) CC[tC] = zC;
              else {
                const FC = new PI;
                if (FC[tC] = zC, CC instanceof Map) CC.forEach(((CC, zC) => FC.set(zC, CC)));
                else
                  for (const zC in CC) FC.set(zC, CC[zC]);
                CC = FC
              }
            else {
              const FC = new UI;
              FC[tC] = zC, FC.push(...CC), CC = FC
            }
            const IC = this[iC],
              GC = this.constructor;
            void 0 !== yC && null !== yC && yC[iC] ? (IC.root?.remove(yC[iC]), GC[kC](IC, FC, wC.DELETE_AND_ADD)) : GC[kC](IC, FC, wC.ADD), CC[iC]?.setParent(this, IC.root, FC)
          } else void 0 !== yC && null !== yC && this[iC].delete(FC);
          IC[FC] = CC
        }
      }
    }

    function LI(CC, FC, zC) {
      return function(IC) {
        const cC = this[PC],
          gC = cC[FC];
        if (void 0 !== IC && null !== IC) {
          if ("number" !== typeof IC) throw new iI(`a 'number' was expected, but '${JSON.stringify(IC)}' was provided in ${this.constructor.name}#${CC}`);
          if ((IC = BF(zC, TF(zC, IC))) === gC) return;
          this.constructor[kC](this[iC], FC, wC.ADD)
        } else {
          if (IC === gC) return;
          void 0 !== gC && null !== gC && this[iC].delete(FC)
        }
        cC[FC] = IC
      }
    }

    function lI(CC, FC, zC, IC) {
      let wC;
      return wC = IC ? mI(0, FC, zC, IC) : "string" === typeof zC ? BI(CC, FC, zC) : hF(zC) ? LI(CC, FC, zC.quantized) : XI(CC, FC, zC), {
        get: function() {
          return this[PC][FC]
        },
        set: wC,
        enumerable: !0,
        configurable: !0
      }
    }

    function eI() {
      let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(FC, zC) {
        const IC = AF.initialize(FC.constructor);
        AF.setDeprecated(IC, zC), CC && (IC[VC] ??= {}, IC[VC][zC] = {
          get: function() {
            throw new Error(`${zC} is deprecated.`)
          },
          set: function(CC) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(FC, zC, IC[VC][zC]))
      }
    }
    let sI = !1;

    function jI(CC, FC, zC) {
      sI || (sI = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let IC in FC) hI(FC[IC], zC)(CC.prototype, IC);
      return CC
    }

    function KI(CC) {
      if (CC && "object" === typeof CC) {
        if (void 0 !== CC.array) return () => new UI;
        if (void 0 !== CC.map) return () => new PI;
        if (void 0 !== CC.set) return () => new VI;
        if (void 0 !== CC.collection) return () => new WI;
        if (void 0 !== CC.stream) return () => new aI
      } else if ("function" === typeof CC && oI.is(CC) && (!CC.prototype.initialize || 0 === CC.prototype.initialize.length)) return () => new CC
    }

    function YI(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oI;
      if (null == CC || "object" !== typeof CC) throw new Error(`schema(): first argument must be a fields object (got ${typeof CC}).`);
      const IC = {},
        wC = {},
        cC = {},
        gC = {},
        yC = (CC, FC) => {
          "function" === typeof FC ? gC[CC] = FC : FC && "function" === typeof FC.clone ? gC[CC] = () => FC.clone() : cC[CC] = FC
        },
        kC = (CC, FC) => {
          if (FC.hasDefault) yC(CC, FC.default);
          else if (!FC.optional) {
            const zC = KI(FC.type);
            zC && (gC[CC] = zC)
          }
        },
        GC = {},
        vC = [],
        pC = [],
        nC = {},
        MC = [],
        NC = [],
        iC = {},
        tC = [];
      for (const VC in CC) {
        const zC = CC[VC],
          cC = `schema(${FC?`'${FC}'`:""}): field '${VC}'`;
        if (RI(zC)) {
          const CC = zC.toDefinition();
          if (CC.noSync) {
            if (void 0 !== CC.view || CC.unreliable || CC.patchOnly || CC.fullStateOnly || CC.stream) throw new Error(`${cC} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            kC(VC, CC);
            continue
          }
          if (CC.patchOnly && CC.fullStateOnly) throw new Error(`${cC} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const FC = eF(CC.type, cC);
          if ("function" === typeof FC && !oI.is(FC)) throw new Error(`${cC} is a synced ref to non-Schema class '${FC.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          IC[VC] = FC, void 0 !== CC.view && (GC[VC] = CC.view), CC.unreliable && vC.push(VC), CC.patchOnly && pC.push(VC), CC.deprecated && (nC[VC] = CC.deprecatedThrows), CC.fullStateOnly && MC.push(VC), CC.stream && NC.push(VC), void 0 !== CC.streamPriority && (iC[VC] = CC.streamPriority), CC.optional && tC.push(VC), kC(VC, CC)
        } else {
          if ("function" !== typeof zC) throw new Error(`${cC} must be a t.* builder, Schema subclass, or method (got ${typeof zC}).`);
          oI.is(zC) ? (IC[VC] = zC, zC.prototype.initialize && 0 !== zC.prototype.initialize.length || (gC[VC] = () => new zC)) : wC[VC] = zC
        }
      }
      const JC = CC => {
          for (const FC in cC) CC[FC] = cC[FC];
          for (const FC in gC) CC[FC] = gC[FC]()
        },
        fC = () => {
          const CC = {};
          return JC(CC), CC
        },
        UC = CC => {
          const FC = Object.keys(IC),
            zC = {};
          for (const IC in CC) FC.includes(IC) || (zC[IC] = CC[IC]);
          return zC
        },
        SC = "function" === typeof wC.initialize,
        PC = wC.initialize ?? zC._initialize,
        WC = class extends zC {
          constructor() {
            for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
            const IC = FC[0];
            void 0 === IC ? (super(), JC(this)) : super(Object.assign(fC(), SC ? UC(IC) : IC)), PC && new.target === WC && PC.apply(this, FC)
          }
        };
      FC && Object.defineProperty(WC, "name", {
        value: FC
      }), AF.setFields(WC, IC), WC._getDefaultValues = fC, WC._initialize = PC, Object.assign(WC.prototype, wC);
      for (const VC in GC) DI(GC[VC])(WC.prototype, VC);
      for (const VC of vC) uI(WC.prototype, VC);
      for (const VC of pC) qI(WC.prototype, VC);
      for (const VC in nC) eI(nC[VC])(WC.prototype, VC);
      if (MC.length > 0 || NC.length > 0) {
        const CC = WC[Symbol.metadata];
        for (const FC of MC) AF.setFullStateOnly(CC, FC);
        for (const FC of NC) AF.setStream(CC, FC);
        for (const FC in iC) AF.setStreamPriority(CC, FC, iC[FC])
      }
      if (tC.length > 0) {
        const CC = WC[Symbol.metadata];
        for (const FC of tC) CC[CC[FC]].optional = !0
      }
      return WC.extend = (CC, FC) => YI(CC, FC, WC), WC
    }

    function rI(CC) {
      return new Array(CC).fill(0).map(((FC, zC) => zC === CC - 1 ? "\u2514\u2500 " : "   ")).join("")
    }

    function AI(CC) {
      const FC = CC[iC].root,
        zC = {
          ops: {},
          refs: []
        };
      let IC = FC.changes.next;
      for (; IC;) {
        const CC = IC.changeTree;
        void 0 !== CC ? (zC.refs.push(`refId#${CC.ref[yC]}`), CC.forEach(((CC, FC) => {
          if (CC < 0 || !FC) return;
          const IC = wC[FC];
          zC.ops[IC] || (zC.ops[IC] = 0), zC.ops[IC]++
        })), IC = IC.next) : IC = IC.next
      }
      return zC
    }
    class oI {
      static[GC] = Yz;
      static[vC] = nI;
      [yC];
      [PC];
      static initialize(CC) {
        Object.defineProperty(CC, iC, {
          value: new ez(CC),
          enumerable: !1,
          writable: !0
        }), CC[PC] = []
      }
      static initializeForDecoder() {
        const CC = Object.create(this.prototype);
        return jz(CC), CC[PC] = [], CC
      }
      static reset(CC) {
        const FC = CC?.[iC];
        if (void 0 === FC || "function" !== typeof FC.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== FC.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${CC.constructor.name}) with multiple parents.`);
        CC[UC]()
      } [UC]() {
        const CC = this.constructor[Symbol.metadata],
          FC = CC?.[OC] ?? [],
          zC = this[PC];
        for (let IC = 0; IC < FC.length; IC++) {
          const CC = zC[FC[IC]];
          CC?.[UC]?.()
        }
        this[iC].recycle(), this[yC] = void 0
      }
      static is(CC) {
        const FC = CC[Symbol.metadata];
        return "object" === typeof FC && null !== FC
      }
      static isSchema(CC) {
        return "function" === typeof CC?.assign
      }
      static[kC](CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wC.ADD;
        CC.change(FC, zC)
      }
      static[pC](CC, FC, zC) {
        const IC = CC.constructor[Symbol.metadata],
          wC = IC[FC]?.tag;
        return void 0 === zC ? void 0 === wC : void 0 === wC || (wC === EI ? zC.isChangeTreeVisible(CC[iC]) : zC.hasTagOnTree(CC[iC], wC))
      }
      constructor(CC) {
        oI.initialize(this), CC && oI.assignProps(this, CC)
      }
      assign(CC) {
        return oI.assignProps(this, CC), this
      }
      static assignProps(CC, FC) {
        const zC = CC.constructor[Symbol.metadata];
        if (zC && void 0 !== zC[RC])
          for (let wC = 0; wC <= zC[RC]; wC++) {
            const IC = zC[wC];
            if (!IC) continue;
            const cC = FC[IC.name];
            void 0 !== cC && (CC[IC.name] = cC)
          }
        const IC = Object.keys(FC);
        for (let wC = 0; wC < IC.length; wC++) {
          const cC = IC[wC];
          zC && void 0 !== zC[cC] || (CC[cC] = FC[cC])
        }
      }
      restore(CC) {
        const FC = this.constructor[Symbol.metadata];
        for (const zC in FC) {
          const IC = FC[zC],
            wC = IC.name,
            cC = IC.type,
            gC = CC[wC];
          if (void 0 !== gC && null !== gC)
            if ("string" === typeof cC) this[wC] = gC;
            else if (oI.is(cC)) {
            const CC = new cC;
            CC.restore(gC), this[wC] = CC
          } else if ("object" === typeof cC) {
            const CC = Object.keys(cC)[0],
              FC = cC[CC];
            if ("map" === CC) {
              const CC = this[wC];
              for (const zC in gC)
                if (oI.is(FC)) {
                  const IC = new FC;
                  IC.restore(gC[zC]), CC.set(zC, IC)
                } else CC.set(zC, gC[zC])
            } else if ("array" === CC) {
              const CC = this[wC];
              for (let zC = 0; zC < gC.length; zC++)
                if (oI.is(FC)) {
                  const IC = new FC;
                  IC.restore(gC[zC]), CC.push(IC)
                } else CC.push(gC[zC])
            }
          }
        }
        return this
      }
      setDirty(CC, FC) {
        const zC = this.constructor[Symbol.metadata];
        this[iC].change(zC[zC[CC]].index, FC)
      }
      pauseTracking() {
        this[iC].pause()
      }
      resumeTracking() {
        this[iC].resume()
      }
      untracked(CC) {
        return this[iC].untracked(CC)
      }
      get isTrackingPaused() {
        return this[iC].paused
      }
      clone() {
        const CC = Object.create(this.constructor.prototype);
        oI.initialize(CC);
        const FC = this.constructor[Symbol.metadata];
        for (const zC in FC) {
          const IC = FC[zC].name;
          "object" === typeof this[IC] && "function" === typeof this[IC]?.clone ? CC[IC] = this[IC].clone() : CC[IC] = this[IC]
        }
        return CC
      }
      toJSON() {
        const CC = {},
          FC = this.constructor[Symbol.metadata];
        for (const zC in FC) {
          const IC = FC[zC],
            wC = IC.name;
          IC.deprecated || null === this[wC] || "undefined" === typeof this[wC] || (CC[wC] = "function" === typeof this[wC].toJSON ? this[wC].toJSON() : this[wC])
        }
        return CC
      }
      discardAllChanges() {
        this[iC].discardAll()
      } [nC](CC) {
        return this[this.constructor[Symbol.metadata][CC].name]
      } [MC](CC) {
        this[this.constructor[Symbol.metadata][CC].name] = void 0
      }
      static debugRefIds(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          IC = arguments.length > 3 ? arguments[3] : void 0,
          wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const cC = FC ? ` - ${JSON.stringify(CC.toJSON())}` : "",
          gC = CC[iC],
          kC = CC[yC],
          GC = IC ? IC.root.refCount[kC] : gC.refCount,
          vC = GC > 1 ? ` [\xd7${GC}]` : "";
        let pC = `${rI(zC)}${wC}${CC.constructor.name} (refId: ${kC})${vC}${cC}\n`;
        return gC.forEachChild(((wC, cC) => {
          let gC = cC;
          "number" === typeof cC && CC.$indexes && (gC = CC.$indexes.get(cC) ?? cC);
          const yC = void 0 !== CC.forEach && void 0 !== gC ? `["${gC}"]: ` : "";
          pC += this.debugRefIds(wC.ref, FC, zC + 1, IC, yC)
        })), pC
      }
      static debugRefIdEncodingOrder(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const zC = [],
          IC = CC[iC];
        if ("changes" === FC) {
          let CC = IC.root.changes?.next;
          for (; CC;) CC.changeTree && zC.push(CC.changeTree.ref[yC]), CC = CC.next;
          return zC
        }
        const wC = "allFilteredChanges" === FC,
          cC = new Set,
          gC = CC => {
            cC.has(CC) || (cC.add(CC), CC.isFiltered === wC && zC.push(CC.ref[yC]), CC.forEachChild(((CC, FC) => gC(CC))))
          };
        return gC(IC), zC
      }
      static debugRefIdsFromDecoder(CC) {
        return this.debugRefIds(CC.state, !1, 0, CC)
      }
      static debugChanges(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const zC = CC[iC],
          IC = FC ? "allChanges" : "changes";
        let cC = `${CC.constructor.name} (${CC[yC]}) -> .${IC}:\n`;
        return FC ? zC.forEachLive((CC => {
          cC += `- [${CC}]: ADD (${JSON.stringify(zC.getValue(Number(CC),!0))})\n`
        })) : zC.forEach(((CC, FC) => {
          CC < 0 || !FC || (cC += `- [${CC}]: ${wC[FC]} (${JSON.stringify(zC.getValue(Number(CC),!1))})\n`)
        })), cC
      }
    }
    cC(oI);
    const Cw = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Fw {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const CC = {};
        for (const FC in this.changeTrees) CC[FC] = this.changeTrees[FC].refCount;
        return CC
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
      enqueueFilterRefresh(CC) {
        this.types.hasFilters && (CC.flags & Lz || (CC.flags |= Lz, this.pendingFilterRefresh.push(CC)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(CC) {
        this._freeViewIds.push(CC)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(CC) {
        this.activeViews.set(CC.id, new WeakRef(CC))
      }
      unregisterView(CC) {
        this.activeViews.delete(CC.id);
        const FC = CC.id;
        for (const zC of this.streamTrees) zC._dropView(FC)
      }
      forEachActiveView(CC) {
        for (const [FC, zC] of this.activeViews) {
          const IC = zC.deref();
          if (void 0 !== IC) CC(IC);
          else {
            this.activeViews.delete(FC);
            for (const CC of this.streamTrees) CC._dropView(FC)
          }
        }
      }
      registerStream(CC) {
        this.streamTrees.add(CC)
      }
      unregisterStream(CC) {
        this.streamTrees.delete(CC)
      }
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = CC, this.nextUniqueId = FC
      }
      add(CC) {
        const FC = CC.ref;
        void 0 === FC[yC] && (Cw.value = this.nextUniqueId++, Object.defineProperty(FC, yC, Cw));
        const zC = FC[yC],
          IC = void 0 === this.changeTrees[zC];
        IC && (this.changeTrees[zC] = CC), CC.needsRestage && (CC.needsRestage = !1, CC.forEachLiveWithCtx(CC, Nz));
        const wC = IC ? 0 : CC.refCount;
        return CC.refCount = wC + 1, wC > 0 && this.enqueueFilterRefresh(CC), IC
      }
      remove(CC) {
        const FC = CC.refCount - 1;
        if (FC <= 0) {
          if (CC.root = void 0, delete this.changeTrees[CC.ref[yC]], CC.isStreamCollection) {
            const FC = CC.ref;
            FC._unregister?.(), this.unregisterStream(FC)
          }
          this.removeFromQueue(CC), this.removeFromUnreliableQueue(CC), CC.refCount = 0, CC.needsRestage = !0, CC.forEachChild(((FC, zC) => {
            FC.removeParent(CC.ref) && (void 0 === FC.parentRef || FC.refCount > 0 ? this.remove(FC) : this.moveNextToParent(FC))
          }))
        } else CC.refCount = FC, this.enqueueFilterRefresh(CC), this.recursivelyMoveNextToParent(CC);
        return FC
      }
      recursivelyMoveNextToParent(CC) {
        this.moveNextToParent(CC), CC.forEachChild(((CC, FC) => this.recursivelyMoveNextToParent(CC)))
      }
      moveNextToParent(CC) {
        CC.changesNode && this._moveNextToParentInList(this.changes, CC, CC.changesNode, "changesNode"), CC.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, CC, CC.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(CC, FC, zC, IC) {
        const wC = FC.parent;
        if (!wC || !wC[iC]) return;
        const cC = wC[iC][IC];
        cC && cC !== zC && (zC.position > cC.position || (zC.prev ? zC.prev.next = zC.next : CC.next = zC.next, zC.next ? zC.next.prev = zC.prev : CC.tail = zC.prev, zC.prev = CC.tail, zC.next = void 0, CC.tail.next = zC, CC.tail = zC, zC.position = CC.nextPosition++))
      }
      enqueueChangeTree(CC) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC.changesNode) || (CC.changesNode = this._appendToList(this.changes, CC))
      }
      enqueueUnreliable(CC) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC.unreliableChangesNode) || (CC.unreliableChangesNode = this._appendToList(this.unreliableChanges, CC))
      }
      _appendToList(CC, FC) {
        const zC = this._nodePool;
        let IC;
        return zC.length > 0 ? (IC = zC.pop(), IC.changeTree = FC, IC.next = void 0, IC.prev = void 0) : IC = {
          changeTree: FC,
          next: void 0,
          prev: void 0,
          position: 0
        }, CC.next ? (IC.prev = CC.tail, CC.tail.next = IC, CC.tail = IC) : (CC.nextPosition = 0, CC.next = IC, CC.tail = IC), IC.position = CC.nextPosition++, IC
      }
      releaseNode(CC) {
        CC.changeTree = void 0, CC.prev = void 0, CC.next = void 0, this._nodePool.push(CC)
      }
      removeFromQueue(CC) {
        return this._removeNode(this.changes, CC, CC.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(CC) {
        return this._removeNode(this.unreliableChanges, CC, CC.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(CC, FC, zC, IC) {
        return !(!zC || zC.changeTree !== FC) && (zC.prev ? zC.prev.next = zC.next : CC.next = zC.next, zC.next ? zC.next.prev = zC.prev : CC.tail = zC.prev, FC[IC] = void 0, this.releaseNode(zC), !0)
      }
    }

    function zw(CC, FC) {
      if (-1 === FC || FC >= CC.length) return !1;
      const zC = CC.length - 1;
      for (let IC = FC; IC < zC; IC++) CC[IC] = CC[IC + 1];
      return CC.length = zC, !0
    }

    function Iw(CC, FC, zC) {
      const IC = ~zC,
        wC = CC.changeTrees;
      for (const cC in wC) {
        const CC = wC[cC],
          zC = CC.visibleViews;
        void 0 !== zC && FC < zC.length && (zC[FC] &= IC);
        const gC = CC.subscribedViews;
        void 0 !== gC && FC < gC.length && (gC[FC] &= IC);
        const yC = CC.tagViews;
        void 0 !== yC && yC.forEach((CC => {
          FC < CC.length && (CC[FC] &= IC)
        }))
      }
    }
    const ww = new FinalizationRegistry((CC => {
      let {
        root: FC,
        id: zC,
        slot: IC,
        bit: wC
      } = CC;
      Iw(FC, IC, wC), FC.activeViews.delete(zC);
      for (const cC of FC.streamTrees) cC._dropView(zC);
      FC.releaseViewId(zC)
    }));

    function gw(CC) {
      if (void 0 === CC) return "undefined";
      if (null === CC) return "null";
      const FC = typeof CC;
      return "string" === FC ? JSON.stringify(CC.length > 30 ? `${CC.slice(0,30)}\u2026` : CC) : "object" !== FC && "function" !== FC ? `${FC} ${String(CC)}` : Array.isArray(CC) ? `Array(${CC.length})` : CC.constructor?.name ?? "Object"
    }
    class yw {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = CC, CC && (this.items = [])
      }
      _bindRoot(CC) {
        void 0 === this._root && (this._root = CC, this.id = CC.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), CC.registerView(this), ww.register(this, {
          root: CC,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), Iw(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), ww.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(CC) {
        const FC = CC.visibleViews,
          zC = this._slot;
        return void 0 !== FC && zC < FC.length && 0 !== (FC[zC] & this._bit)
      }
      markVisible(CC) {
        const FC = this._slot;
        let zC = CC.visibleViews;
        for (void 0 === zC && (zC = CC.visibleViews = []); zC.length <= FC;) zC.push(0);
        zC[FC] |= this._bit
      }
      unmarkVisible(CC) {
        const FC = CC.visibleViews;
        if (void 0 === FC) return;
        const zC = this._slot;
        zC < FC.length && (FC[zC] &= ~this._bit)
      }
      isSubscribed(CC) {
        const FC = CC.subscribedViews,
          zC = this._slot;
        return void 0 !== FC && zC < FC.length && 0 !== (FC[zC] & this._bit)
      }
      _setSubscribed(CC) {
        const FC = this._slot;
        let zC = CC.subscribedViews;
        for (void 0 === zC && (zC = CC.subscribedViews = []); zC.length <= FC;) zC.push(0);
        zC[FC] |= this._bit
      }
      _clearSubscribed(CC) {
        const FC = CC.subscribedViews;
        if (void 0 === FC) return;
        const zC = this._slot;
        zC < FC.length && (FC[zC] &= ~this._bit)
      }
      hasTagOnTree(CC, FC) {
        const zC = CC.tagViews;
        if (void 0 === zC) return !1;
        const IC = this._slot,
          wC = this._bit;
        for (let cC = FC; 0 !== cC; cC &= cC - 1) {
          const CC = zC.get(cC & -cC);
          if (void 0 !== CC && IC < CC.length && 0 !== (CC[IC] & wC)) return !0
        }
        return !1
      }
      addTag(CC, FC) {
        if (FC === EI) return;
        let zC = CC.tagViews;
        void 0 === zC && (zC = CC.tagViews = new Map);
        const IC = this._slot,
          wC = this._bit;
        for (let cC = FC; cC > 0; cC &= cC - 1) {
          const CC = cC & -cC;
          let FC = zC.get(CC);
          for (void 0 === FC && (FC = [], zC.set(CC, FC)); FC.length <= IC;) FC.push(0);
          FC[IC] |= wC
        }
      }
      removeTag(CC, FC) {
        if (FC === EI) return;
        const zC = CC.tagViews;
        if (void 0 === zC) return;
        const IC = this._slot,
          wC = ~this._bit;
        for (let cC = FC; cC > 0; cC &= cC - 1) {
          const CC = zC.get(cC & -cC);
          void 0 !== CC && IC < CC.length && (CC[IC] &= wC)
        }
      }
      removeAllTagsOnTree(CC) {
        const FC = CC.tagViews;
        if (void 0 === FC) return;
        const zC = this._slot,
          IC = ~this._bit;
        FC.forEach((CC => {
          zC < CC.length && (CC[zC] &= IC)
        }))
      }
      add(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EI,
          zC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(CC, FC, zC, !1)
      }
      _addImmediate(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EI;
        this._add(CC, FC, !0, !0)
      }
      _add(CC, FC, zC, IC) {
        const cC = CC?.[iC];
        if (!cC) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${gw(CC)}`), !1;
        const gC = cC.parent;
        if (!gC && 0 !== CC[yC]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${cC.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== cC.root && this._bindRoot(cC.root);
        const kC = gC?.[iC];
        if (!IC && kC?.isStreamCollection) return QF(gC, this.id, cC.parentIndex), !0;
        const GC = CC.constructor[Symbol.metadata],
          vC = this.isVisible(cC);
        if (!this.iterable || !zC || vC && -1 !== this.items.indexOf(CC) || this.items.push(CC), this.markVisible(cC), zC && gC && this.addParentOf(cC, FC), !IC && cC.isStreamCollection) return !0;
        if (FC === EI && cC.isNew) return this._markSubtreeVisible(cC, FC), !1;
        let pC = this.changes.get(CC[yC]);
        void 0 === pC && (pC = new Map, this.changes.set(CC[yC], pC));
        let nC = !1;
        const MC = cC.encDescriptor.tags;
        if (cC.forEachChild(((CC, zC) => {
            const IC = MC[zC];
            if (void 0 !== IC) {
              if (!(IC === EI || FC !== EI && 0 !== (IC & FC))) return
            }
            this.add(CC.ref, FC, !1) && (nC = !0)
          })), FC !== EI) {
          this.addTag(cC, FC);
          const CC = GC?.[xC];
          if (void 0 !== CC)
            for (let zC = FC; zC > 0; zC &= zC - 1) CC[zC & -zC]?.forEach((CC => {
              cC.getChange(CC) !== wC.DELETE && pC.set(CC, wC.ADD)
            }))
        }
        if ((FC === EI || !vC) && (!cC.isNew || nC))
          if (cC.isArray && "string" !== typeof cC.refTarget[tC]) cC.refTarget.items.length > 0 && (pC.set(-1, wC.ADD), nC = !0);
          else {
            const CC = cC.encDescriptor.tags;
            cC.forEachLive((zC => {
              const IC = CC[zC];
              (void 0 === IC || IC === EI || FC !== EI && 0 !== (IC & FC)) && (pC.set(zC, wC.ADD), nC = !0)
            }))
          } return nC
      }
      _markSubtreeVisible(CC, FC) {
        const zC = CC.encDescriptor.tags;
        CC.forEachChild(((CC, IC) => {
          const wC = zC[IC];
          if (void 0 !== wC) {
            if (!(wC === EI || FC !== EI && 0 !== (wC & FC))) return
          }
          CC.isNew ? (this.markVisible(CC), this._markSubtreeVisible(CC, FC)) : this._add(CC.ref, FC, !1, !1)
        }))
      }
      addParentOf(CC, FC) {
        const zC = CC.parent[iC],
          IC = CC.parentIndex;
        this.isVisible(zC) || this.markVisible(zC);
        const cC = zC.parent?.[iC];
        if (cC && this.addParentOf(zC, FC), zC.hasFilteredFields && zC.getChange(IC) !== wC.DELETE) {
          let cC = this.changes.get(zC.ref[yC]);
          void 0 === cC && (cC = new Map, this.changes.set(zC.ref[yC], cC));
          const gC = zC.encDescriptor.tags[IC];
          void 0 !== gC && gC !== EI && 0 !== (gC & FC) && this.addTag(zC, FC), cC.set(zC.isArray ? CC : IC, wC.ADD)
        }
      }
      _touchAncestorsOf(CC) {
        let FC = CC.parent?.[iC];
        if (void 0 === FC) return;
        const zC = [];
        for (; void 0 !== FC;) {
          if (FC.hasFilteredFields) {
            const CC = FC.ref[yC];
            if (this.changes.has(CC)) break;
            zC.push(FC)
          }
          FC = FC.parent?.[iC]
        }
        for (let IC = zC.length - 1; IC >= 0; IC--) this.changes.set(zC[IC].ref[yC], new Map)
      }
      remove(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EI,
          zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const IC = CC?.[iC];
        if (!IC) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${gw(CC)}`), this;
        const cC = IC.parent?.[iC];
        if (cC?.isStreamCollection) return this.unmarkVisible(IC), this.iterable && !zC && zw(this.items, this.items.indexOf(CC)), DF(IC.parent, this.id, IC.parent[yC], IC.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(IC), this;
        if (IC.isStreamCollection) {
          this.unmarkVisible(IC), this.iterable && !zC && zw(this.items, this.items.indexOf(CC));
          const FC = IC.ref,
            cC = FC._stream;
          if (void 0 !== cC) {
            cC.pendingByView.get(this.id)?.clear();
            const CC = cC.sentByView.get(this.id);
            if (void 0 !== CC && CC.size > 0) {
              const zC = FC[yC];
              let IC = this.changes.get(zC);
              void 0 === IC && (IC = new Map, this.changes.set(zC, IC));
              for (const FC of CC) IC.set(FC, wC.DELETE);
              CC.clear()
            }
          }
          return this
        }
        this.unmarkVisible(IC), this.iterable && !zC && zw(this.items, this.items.indexOf(CC));
        const gC = IC.ref,
          kC = gC.constructor[Symbol.metadata],
          GC = gC[yC];
        this._touchAncestorsOf(IC);
        let vC = this.changes.get(GC);
        if (void 0 === vC && (vC = new Map, this.changes.set(GC, vC)), FC === EI) {
          const CC = IC.parent;
          if (CC && !AF.isValidInstance(CC) && IC.isFiltered) {
            const FC = cC.isArray ? IC : IC.parentIndex,
              zC = CC[yC];
            let gC = this.changes.get(zC);
            void 0 === gC ? (gC = new Map, this.changes.set(zC, gC)) : gC.get(FC) === wC.ADD && this._dropPendingEntries(IC), gC.set(FC, wC.DELETE), this._recursiveDeleteVisibleChangeTree(IC)
          } else kC?.[bC]?.forEach((CC => this._removeViewField(IC, vC, CC)))
        } else {
          const CC = kC?.[xC];
          if (void 0 !== CC)
            for (let zC = FC; zC > 0; zC &= zC - 1) CC[zC & -zC]?.forEach((CC => this._removeViewField(IC, vC, CC)))
        }
        return void 0 === FC ? this.removeAllTagsOnTree(IC) : this.removeTag(IC, FC), this
      }
      has(CC) {
        return this.isVisible(CC[iC])
      }
      hasTag(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EI;
        return this.hasTagOnTree(CC[iC], FC)
      }
      subscribe(CC, FC) {
        const zC = CC?.[iC];
        if (!zC) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${gw(CC)}`), this;
        if (void 0 === this._root && void 0 !== zC.root && this._bindRoot(zC.root), void 0 !== FC)
          if (zC.isStreamCollection) {
            const zC = RF(CC);
            null === FC ? zC.priorityByView?.delete(this.id) : (zC.priorityByView ??= new Map).set(this.id, FC)
          } else {
            const FC = CC?.constructor?.name ?? "collection",
              IC = zC.parent;
            if (void 0 === IC) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${FC} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const CC = IC?.constructor?.[Symbol.metadata]?.[zC.parentIndex]?.name,
                wC = CC ? `${IC.constructor.name}#${CC}` : FC;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${wC} is a ${FC}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(zC)) return this;
        const IC = void 0 !== zC.parent && !this.isVisible(zC);
        if (IC ? (this.addParentOf(zC, EI), this._add(CC, EI, !1, !1)) : this.markVisible(zC), this._setSubscribed(zC), zC.isStreamCollection) {
          const FC = CC;
          zC.forEachChild(((CC, zC) => {
            QF(FC, this.id, zC)
          }))
        } else IC || zC.forEachChild((CC => {
          this.markVisible(CC)
        }));
        return this
      }
      unsubscribe(CC) {
        const FC = CC?.[iC];
        if (!FC) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${gw(CC)}`), this;
        if (!this.isSubscribed(FC)) return this;
        this._clearSubscribed(FC);
        const zC = FC.ref[yC];
        if (FC.isStreamCollection) {
          const FC = CC._stream;
          if (void 0 !== FC) {
            FC.pendingByView.get(this.id)?.clear();
            const CC = FC.sentByView.get(this.id);
            if (void 0 !== CC && CC.size > 0) {
              let FC = this.changes.get(zC);
              void 0 === FC && (FC = new Map, this.changes.set(zC, FC));
              for (const zC of CC) FC.set(zC, wC.DELETE);
              CC.clear()
            }
          }
        } else {
          const CC = FC.isArray;
          let IC = this.changes.get(zC);
          FC.forEachChild(((FC, cC) => {
            void 0 === IC && (IC = new Map, this.changes.set(zC, IC)), IC.set(CC ? FC : cC, wC.DELETE), this.unmarkVisible(FC)
          }))
        }
        return this.unmarkVisible(FC), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let CC = 0, FC = this.items.length; CC < FC; CC++) this.remove(this.items[CC], EI, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(CC) {
        let FC = this.isVisible(CC);
        if (!FC && CC.isVisibilitySharedWithParent)
          if (this.isVisible(CC.parent[iC])) this.markVisible(CC), FC = !0;
          else
            for (let zC = CC.extraParents; void 0 !== zC; zC = zC.next) {
              const IC = zC.ref[iC];
              if (IC.isFiltered && this.isVisible(IC)) {
                this.markVisible(CC), FC = !0;
                break
              }
            }
        return FC
      }
      _recursiveDeleteVisibleChangeTree(CC) {
        CC.forEachChild((CC => {
          this.unmarkVisible(CC), this._recursiveDeleteVisibleChangeTree(CC)
        }))
      }
      _dropPendingEntries(CC) {
        this.changes.delete(CC.ref[yC]), CC.forEachChild((CC => this._dropPendingEntries(CC)))
      }
      _removeViewField(CC, FC, zC) {
        const IC = FC.get(zC) === wC.ADD;
        FC.set(zC, wC.DELETE);
        const cC = CC.ref[CC.encDescriptor.names[zC]],
          gC = cC?.[iC];
        gC && (this.unmarkVisible(gC), this._recursiveDeleteVisibleChangeTree(gC), IC && this._dropPendingEntries(gC))
      }
    }

    function kw(CC) {
      CC.structSwitchEmitted || (CC.shouldEmitSwitch && (CC.buffer[CC.it.offset++] = 255, FF.number(CC.buffer, CC.ref[yC], CC.it)), CC.structSwitchEmitted = !0)
    }

    function Gw(CC, FC) {
      nw(CC, FC, wC.ADD)
    }

    function vw(CC, FC) {
      if (FC._fullSyncGen === CC.gen) return;
      FC._fullSyncGen = CC.gen;
      if (!CC.hasView || CC.view.isChangeTreeVisible(FC)) {
        const zC = FC.encDescriptor;
        CC.changeTree = FC, CC.ref = FC.ref, CC.encoder = zC.encoder, CC.filter = zC.filter, CC.metadata = zC.metadata, CC.treeIsFiltered = FC.isFiltered, CC.isSchema = zC.isSchema, CC.filterBitmask = zC.filterBitmask, CC.tags = zC.tags, CC.structSwitchEmitted = !1, CC.shouldEmitSwitch = CC.hasView || CC.it.offset > CC.initialOffset || FC !== CC.rootChangeTree, FC.isArray && FC.collDirty.size > 0 && (FC.flags |= 512), tz(FC, CC, Gw)
      }
      Qz(FC, CC, pw)
    }

    function pw(CC, FC, zC) {
      vw(CC, FC)
    }

    function nw(CC, FC, zC) {
      if (FC < 0) {
        if (CC.treeIsFiltered !== CC.emitFiltered) return;
        return kw(CC), void(CC.buffer[CC.it.offset++] = 255 & Math.abs(FC))
      }
      if ((CC.isSchema ? CC.treeIsFiltered || (FC < 32 ? 0 !== (CC.filterBitmask & 1 << FC) : void 0 !== CC.tags[FC]) : CC.treeIsFiltered) !== CC.emitFiltered) return;
      const IC = CC.isEncodeAll ? wC.ADD : zC;
      void 0 !== IC && (void 0 === CC.filter || CC.filter(CC.ref, FC, CC.view)) && (kw(CC), CC.encoder(CC.self, CC.buffer, CC.changeTree, FC, IC, CC.it, CC.isEncodeAll, CC.hasView, CC.metadata))
    }

    function Mw(CC, FC) {
      const zC = new Uint8Array(CC.length + FC.length);
      return zC.set(CC, 0), zC.set(FC, CC.length), zC
    }
    class Nw {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(Nw.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(CC, FC) {
        this.context = LF.cache(CC.constructor), this.root = FC ?? new Fw(this.context), this.setState(CC)
      }
      setState(CC) {
        this.state = CC, this.state[iC].setRoot(this.root)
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
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          FC = arguments.length > 1 ? arguments[1] : void 0,
          zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CC.offset;
        return this._encodeChannel(CC, FC, zC, IC, !1)
      }
      encodeUnreliable() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          FC = arguments.length > 1 ? arguments[1] : void 0,
          zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CC.offset;
        return this._encodeChannel(CC, FC, zC, IC, !0)
      }
      _encodeChannel(CC, FC, zC, IC, wC) {
        this.root.pendingFilterRefresh.length > 0 && Uz(this.root);
        const cC = void 0 !== FC,
          gC = this.state[iC],
          yC = this._encodeCtx;
        yC.self = this, yC.buffer = zC, yC.it = CC, yC.view = FC, yC.isEncodeAll = !1, yC.hasView = cC, yC.emitFiltered = cC;
        let kC = wC ? this.root.unreliableChanges : this.root.changes;
        for (; kC = kC.next;) {
          const zC = kC.changeTree;
          if (cC && !FC.isChangeTreeVisible(zC)) continue;
          const GC = wC ? zC.unreliableRecorder : zC;
          if (!GC || !GC.has()) continue;
          const vC = zC.encDescriptor;
          yC.changeTree = zC, yC.ref = zC.ref, yC.encoder = vC.encoder, yC.filter = vC.filter, yC.metadata = vC.metadata, yC.treeIsFiltered = zC.isFiltered, yC.isSchema = vC.isSchema, yC.filterBitmask = vC.filterBitmask, yC.tags = vC.tags, yC.structSwitchEmitted = !1, yC.isRootTree = zC === gC, yC.shouldEmitSwitch = cC || CC.offset > IC || !yC.isRootTree, GC.forEachWithCtx(yC, nw)
        }
        return wC || cC || !this._isStreamBroadcastMode || this._emitStreamBroadcast(zC, CC), CC.offset > zC.byteLength ? (zC = this._resizeBuffer(zC, CC.offset), CC.offset = IC, this._encodeChannel(CC, FC, zC, IC, wC)) : zC.subarray(0, CC.offset)
      }
      encodeFullSync(CC, FC, zC, IC) {
        let wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : CC.offset;
        this.root.pendingFilterRefresh.length > 0 && Uz(this.root);
        const cC = void 0 !== IC,
          gC = this.state[iC],
          yC = this._encodeCtx;
        return yC.self = this, yC.buffer = FC, yC.it = CC, yC.view = IC, yC.isEncodeAll = !0, yC.hasView = cC, yC.emitFiltered = zC, yC.gen = ++this._fullSyncGen, yC.initialOffset = wC, yC.rootChangeTree = gC, vw(yC, gC), CC.offset > FC.byteLength ? (FC = this._resizeBuffer(FC, CC.offset), CC.offset = wC, this.encodeFullSync(CC, FC, zC, IC, wC)) : FC.subarray(0, CC.offset)
      }
      _resizeBuffer(CC, FC) {
        const zC = Math.ceil(FC / Nw.BUFFER_SIZE) * Nw.BUFFER_SIZE,
          IC = new Uint8Array(zC);
        return IC.set(CC), CC === this.sharedBuffer && (this.sharedBuffer = IC), IC
      }
      encodeAll() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(CC, FC, !1)
      }
      encodeAllView(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const wC = zC.offset;
        return IC = this.encodeFullSync(zC, IC, !0, CC, wC), Mw(IC.subarray(0, FC), IC.subarray(wC, zC.offset))
      }
      ensureCapacity(CC, FC) {
        if (FC + Nw.BUFFER_SIZE <= CC.byteLength) return CC;
        const zC = Math.ceil((FC + Nw.BUFFER_SIZE) / Nw.BUFFER_SIZE) * Nw.BUFFER_SIZE,
          IC = new Uint8Array(zC);
        return IC.set(CC.subarray(0, FC)), CC === this.sharedBuffer && (this.sharedBuffer = IC), IC
      }
      encodeView(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          cC = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const gC = zC.offset;
        this._emitStreamPriority(CC);
        for (const kC of CC.changes.keys()) {
          const FC = CC.changes.get(kC),
            cC = this.root.changeTrees[kC];
          if (void 0 === cC) {
            CC.changes.delete(kC);
            continue
          }
          if (0 === FC.size) continue;
          const gC = cC.encDescriptor,
            GC = gC.encoder,
            vC = gC.metadata,
            pC = cC.ref,
            MC = cC.refTarget;
          IC = this.ensureCapacity(IC, zC.offset), IC[zC.offset++] = 255, FF.number(IC, pC[yC], zC);
          for (const [kC, NC] of FC) {
            let FC;
            if (-1 === kC) {
              const CC = MC.tmpItems,
                FC = MC.deletedIndexes;
              for (let gC = 0; gC < CC.length; gC++) void 0 !== CC[gC] && !0 !== FC[gC] && GC(this, IC, cC, gC, wC.ADD, zC, !1, !0, vC);
              continue
            }
            if ("number" === typeof kC) FC = kC;
            else {
              const zC = kC.indexInParent(pC);
              if (void 0 === zC) continue;
              if (FC = zC, NC === wC.ADD && cC.getChange(FC) === wC.DELETE) {
                CC.changes.delete(kC.ref[yC]);
                continue
              }
            }
            GC(this, IC, cC, FC, void 0 !== MC[nC](FC) && NC || wC.DELETE, zC, !1, !0, vC)
          }
        }
        return CC.changes.clear(), IC = this.encode(zC, CC, IC), cC ? Mw(IC.subarray(0, FC), IC.subarray(gC, zC.offset)) : IC.subarray(gC, zC.offset)
      }
      encodeUnreliableView(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const wC = zC.offset;
        return IC = this.encodeUnreliable(zC, CC, IC, wC), Mw(IC.subarray(0, FC), IC.subarray(wC, zC.offset))
      }
      _emitStreamBroadcast(CC, FC) {
        const zC = this.root.streamTrees;
        for (const IC of zC) {
          const zC = IC,
            cC = zC[iC],
            gC = zC[yC];
          if (void 0 === gC) continue;
          const kC = zC._stream,
            GC = kC.broadcastDeletes,
            vC = kC.broadcastPending,
            pC = kC.sentBroadcast,
            MC = GC.size > 0,
            NC = vC.size > 0,
            tC = cC.encDescriptor,
            JC = tC.encoder,
            fC = tC.metadata;
          if (MC || NC) {
            if (CC[FC.offset++] = 255, FF.number(CC, gC, FC), MC) {
              for (const zC of GC) JC(this, CC, cC, zC, wC.DELETE, FC, !1, !1, fC);
              GC.clear()
            }
            const IC = kC.maxPerTick,
              NC = [];
            let tC = 0;
            const UC = [];
            for (const gC of vC) {
              if (tC >= IC) break;
              const yC = zC[nC](gC);
              void 0 !== yC ? (JC(this, CC, cC, gC, wC.ADD, FC, !1, !1, fC), pC.add(gC), NC.push(yC), UC.push(gC), tC++) : UC.push(gC)
            }
            for (const CC of UC) vC.delete(CC);
            for (const zC of NC) {
              const IC = zC[iC];
              if (void 0 === IC) continue;
              const cC = zC[yC];
              if (void 0 === cC) continue;
              CC[FC.offset++] = 255, FF.number(CC, cC, FC);
              const gC = IC.encDescriptor,
                kC = gC.encoder,
                GC = gC.metadata;
              IC.forEachLive((zC => {
                AF.hasUnreliableAtIndex(GC, zC) || kC(this, CC, IC, zC, wC.ADD, FC, !1, !1, GC)
              }))
            }
          }
          for (const IC of pC) {
            const wC = zC[nC](IC);
            if (void 0 === wC) continue;
            const cC = wC[iC];
            if (void 0 === cC || !cC.has()) continue;
            const gC = wC[yC];
            if (void 0 === gC) continue;
            CC[FC.offset++] = 255, FF.number(CC, gC, FC);
            const kC = cC.encDescriptor,
              GC = kC.encoder,
              vC = kC.metadata;
            cC.forEach(((zC, IC) => {
              zC < 0 || AF.hasUnreliableAtIndex(vC, zC) || GC(this, CC, cC, zC, IC, FC, !1, !1, vC)
            }))
          }
        }
      }
      _emitStreamPriority(CC) {
        const FC = this.root.streamTrees;
        if (0 === FC.size) return;
        const zC = CC.id;
        for (const IC of FC) {
          const FC = IC,
            cC = FC._stream,
            gC = cC.pendingByView.get(zC);
          if (void 0 === gC || 0 === gC.size) continue;
          const kC = cC.priorityByView?.get(zC),
            GC = void 0 !== kC,
            vC = cC.priority,
            pC = cC.maxPerTick,
            MC = [],
            NC = [];
          if (GC || void 0 !== vC) {
            const zC = [],
              IC = [];
            let wC = 0;
            for (const cC of gC) {
              const gC = FC[nC](cC);
              if (void 0 === gC) {
                NC.push(cC);
                continue
              }
              const yC = GC ? kC(gC) : vC(CC, gC);
              if (wC < pC) {
                let CC = wC++;
                for (; CC > 0 && IC[CC - 1] < yC;) IC[CC] = IC[CC - 1], zC[CC] = zC[CC - 1], CC--;
                IC[CC] = yC, zC[CC] = cC
              } else if (yC > IC[pC - 1]) {
                let CC = pC - 1;
                for (; CC > 0 && IC[CC - 1] < yC;) IC[CC] = IC[CC - 1], zC[CC] = zC[CC - 1], CC--;
                IC[CC] = yC, zC[CC] = cC
              }
            }
            for (let CC = 0; CC < wC; CC++) MC.push(zC[CC])
          } else
            for (const CC of gC) {
              if (MC.length >= pC) break;
              MC.push(CC)
            }
          for (const CC of NC) gC.delete(CC);
          const tC = MC.length;
          let JC = cC.sentByView.get(zC);
          void 0 === JC && (JC = new Set, cC.sentByView.set(zC, JC));
          for (let zC = 0; zC < tC; zC++) {
            const IC = MC[zC],
              cC = FC[nC](IC);
            if (void 0 === cC) {
              gC.delete(IC);
              continue
            }
            CC._addImmediate(cC);
            const kC = cC[iC];
            if (void 0 !== kC) {
              const FC = cC[yC];
              let zC = CC.changes.get(FC);
              void 0 === zC && (zC = new Map, CC.changes.set(FC, zC));
              const IC = kC.metadata;
              kC.forEachLive((CC => {
                AF.hasUnreliableAtIndex(IC, CC) || zC.set(CC, wC.ADD)
              }))
            }
            gC.delete(IC), JC.add(IC)
          }
        }
      }
      discardChanges() {
        const CC = this.root.changes;
        let FC = CC.next;
        const zC = this.root;
        for (; FC;) {
          const CC = FC.next;
          FC.changeTree.endEncode(), zC.releaseNode(FC), FC = CC
        }
        CC.next = void 0, CC.tail = void 0
      }
      discardUnreliableChanges() {
        const CC = this.root.unreliableChanges;
        let FC = CC.next;
        const zC = this.root;
        for (; FC;) {
          const CC = FC.next;
          FC.changeTree.endEncodeUnreliable(), zC.releaseNode(FC), FC = CC
        }
        CC.next = void 0, CC.tail = void 0
      }
      tryEncodeTypeId(CC, FC, zC, IC) {
        const wC = this.context.getTypeId(FC),
          cC = this.context.getTypeId(zC);
        void 0 !== cC ? wC !== cC && (CC[IC.offset++] = 213, FF.number(CC, cC, IC)) : console.warn(`@colyseus/schema WARNING: Class "${zC.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const CC = this.root;
        if (0 === CC.streamTrees.size) return !1;
        const FC = 0 === CC.activeViews.size;
        for (const zC of CC.streamTrees)
          if (FC ? EF(zC) : ZF(zC, CC)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class iw extends Error {
      constructor(CC) {
        super(CC), this.name = "DecodingWarning"
      }
    }
    const tw = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Jw {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(CC, FC) {
        let zC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(CC, FC), void 0 === FC[yC] ? (tw.value = CC, Object.defineProperty(FC, yC, tw)) : FC[yC] !== CC && (FC[yC] = CC), zC && (this.refCount[CC] = (this.refCount[CC] || 0) + 1), this.deletedRefs.has(CC) && this.deletedRefs.delete(CC)
      }
      removeRef(CC) {
        const FC = this.refCount[CC];
        if (void 0 !== FC)
          if (0 !== FC)(this.refCount[CC] = FC - 1) <= 0 && this.deletedRefs.add(CC);
          else try {
            const FC = this.refs.get(CC);
            throw new iw(`trying to remove refId '${CC}' with 0 refCount (${FC.constructor.name}: ${JSON.stringify(FC)})`)
          } catch (xw) {
            console.warn(xw)
          } else try {
            throw new iw("trying to remove refId that doesn't exist: " + CC)
          } catch (xw) {
            console.warn(xw)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((CC => {
          if (this.refCount[CC] > 0) return;
          const FC = this.refs.get(CC),
            zC = FC.constructor[Symbol.metadata];
          if (null != zC)
            for (const IC in zC) {
              const CC = FC[zC[IC].name];
              if ("object" === typeof CC && CC) {
                const FC = CC[yC];
                void 0 === FC || this.deletedRefs.has(FC) || this.removeRef(FC)
              }
            } else "function" === typeof FC[tC] && Array.from(FC.values()).forEach((CC => {
              const FC = CC[yC];
              void 0 === FC || this.deletedRefs.has(FC) || this.removeRef(FC)
            }));
          this.refs.delete(CC), delete this.refCount[CC], delete this.callbacks[CC]
        })), this.deletedRefs.clear()
      }
      addCallback(CC, FC, zC) {
        if (void 0 === CC) {
          const CC = "number" === typeof FC ? wC[FC] : FC;
          throw new Error(`Can't addCallback on '${CC}' (refId is undefined)`)
        }
        return this.callbacks[CC] || (this.callbacks[CC] = {}), this.callbacks[CC][FC] || (this.callbacks[CC][FC] = []), this.callbacks[CC][FC].push(zC), () => this.removeCallback(CC, FC, zC)
      }
      removeCallback(CC, FC, zC) {
        const IC = this.callbacks?.[CC]?.[FC]?.indexOf(zC);
        void 0 !== IC && -1 !== IC && zw(this.callbacks[CC][FC], IC)
      }
    }
    class fw {
      context;
      state;
      root;
      currentRefId = 0;
      FQ;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(CC, FC) {
        this.setState(CC), this.context = FC || new LF(CC.constructor)
      }
      setState(CC) {
        this.state = CC, this.root = new Jw, this.root.addRef(0, CC)
      }
      decode(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const wC = void 0 !== this.FQ ? [] : null,
          cC = this.root,
          gC = CC.byteLength;
        let yC = zC.constructor[vC];
        for (this.currentRefId = 0; FC.offset < gC;) {
          if (CC[FC.offset] == IC) {
            FC.offset++, zC[SC]?.();
            const IC = UF.number(CC, FC),
              wC = cC.refs.get(IC);
            wC ? (zC = wC, yC = zC.constructor[vC], this.currentRefId = IC) : (console.error(`"refId" not found: ${IC}`, {
              previousRef: zC,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(CC, FC, gC));
            continue
          } - 1 !== yC(this, CC, FC, zC, wC) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(CC, FC, gC))
        }
        return zC[SC]?.(), null !== this.resyncVisited && II(this, wC), null !== wC && this.FQ?.(wC), cC.garbageCollectDeletedRefs(), wC
      }
      decodeResync(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(CC, FC)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(CC, FC, zC) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const wC = {
          offset: FC.offset
        };
        for (; FC.offset < zC && (CC[FC.offset] !== IC || (wC.offset = FC.offset + 1, !this.root.refs.has(UF.number(CC, wC))));) FC.offset++
      }
      getInstanceType(CC, FC, zC) {
        let IC;
        if (213 === CC[FC.offset]) {
          FC.offset++;
          const zC = UF.number(CC, FC);
          IC = this.context.get(zC)
        }
        return IC || zC
      }
      createInstanceOfType(CC) {
        return CC.initializeForDecoder()
      }
      removeChildRefs(CC, FC) {
        const zC = "string" !== typeof CC[tC],
          IC = CC[yC];
        CC.forEach(((cC, gC) => {
          FC?.push({
            ref: CC,
            refId: IC,
            op: wC.DELETE,
            field: gC,
            value: void 0,
            previousValue: cC
          }), zC && this.root.removeRef(cC[yC])
        }))
      }
    }
    const Uw = YI({
        min: ZI.float64(),
        max: ZI.float64(),
        bits: ZI.uint8(),
        mode: ZI.uint8()
      }, "QuantizedDescriptor"),
      Sw = YI({
        name: ZI.string(),
        type: ZI.string(),
        referencedType: ZI.number(),
        childPrimitive: ZI.string(),
        quantized: ZI.ref(Uw).optional()
      }, "ReflectionField"),
      Pw = YI({
        id: ZI.number(),
        extendsId: ZI.number(),
        fields: ZI.array(Sw)
      }, "ReflectionType"),
      Ww = YI({
        types: ZI.array(Pw),
        rootType: ZI.number()
      }, "Reflection");

    function Vw(CC) {
      const FC = CC.root,
        zC = FC.callbacks,
        IC = new WeakMap;
      let cC;

      function gC(CC, zC) {
        let GC = zC.instance?.constructor[Symbol.metadata] || CC,
          vC = zC.instance && "function" === typeof zC.instance.forEach || CC && !oI.is(CC);
        if (GC && !vC) {
          const CC = function(CC, wC, gC, kC) {
            return kC && void 0 !== zC.instance[wC] && !IC.has(cC) && gC(zC.instance[wC], void 0), FC.addCallback(CC[yC], wC, gC)
          };
          return new Proxy({
            listen: function(FC, wC) {
              let gC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (zC.instance) return CC(zC.instance, FC, wC, gC);
              {
                let yC = () => {};
                return zC.onInstanceAvailable(((zC, kC) => {
                  yC = CC(zC, FC, wC, gC && kC && !IC.has(cC))
                })), () => yC()
              }
            },
            onChange: function(CC) {
              return FC.addCallback(zC.instance[yC], wC.REPLACE, CC)
            },
            bindTo: function(CC, IC) {
              return IC || (IC = Object.keys(GC).map((CC => GC[CC].name))), FC.addCallback(zC.instance[yC], wC.REPLACE, (() => {
                IC.forEach((FC => CC[FC] = zC.instance[FC]))
              }))
            }
          }, {
            get(CC, FC) {
              const IC = GC[GC[FC]];
              if (IC) {
                const CC = zC.instance?.[FC],
                  wC = IC => {
                    const wC = kC(zC.instance).listen(FC, ((CC, FC) => {
                      IC(CC, !1), wC?.()
                    }), !1);
                    void 0 !== CC?.[yC] && IC(CC, !0)
                  };
                return gC(IC.type, {
                  instance: void 0 !== CC?.[yC] && CC,
                  parentInstance: zC.instance,
                  onInstanceAvailable: wC
                })
              }
              return CC[FC]
            },
            has: (CC, FC) => void 0 !== GC[FC],
            set(CC, FC, zC) {
              throw new Error("not allowed")
            },
            deleteProperty(CC, FC) {
              throw new Error("not allowed")
            }
          })
        } {
          const CC = function(CC, zC, gC) {
              return gC && CC.forEach(((CC, FC) => zC(CC, FC))), FC.addCallback(CC[yC], wC.ADD, ((CC, FC) => {
                IC.set(zC, !0), cC = zC, zC(CC, FC), IC.delete(zC), cC = void 0
              }))
            },
            gC = function(CC, zC) {
              return FC.addCallback(CC[yC], wC.DELETE, zC)
            },
            kC = function(CC, zC) {
              return FC.addCallback(CC[yC], wC.REPLACE, zC)
            };
          return new Proxy({
            Kx: function(FC) {
              let wC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (zC.instance) return CC(zC.instance, FC, wC && !IC.has(cC));
              if (zC.onInstanceAvailable) {
                let gC = () => {};
                return zC.onInstanceAvailable(((zC, yC) => {
                  gC = CC(zC, FC, wC && yC && !IC.has(cC))
                })), () => gC()
              }
            },
            kE: function(CC) {
              if (zC.instance) return gC(zC.instance, CC);
              if (zC.onInstanceAvailable) {
                let FC = () => {};
                return zC.onInstanceAvailable((zC => {
                  FC = gC(zC, CC)
                })), () => FC()
              }
            },
            onChange: function(CC) {
              if (zC.instance) return kC(zC.instance, CC);
              if (zC.onInstanceAvailable) {
                let FC = () => {};
                return zC.onInstanceAvailable((zC => {
                  FC = kC(zC, CC)
                })), () => FC()
              }
            }
          }, {
            get(CC, FC) {
              if (!CC[FC]) throw new Error(`Can't access '${FC}' through callback proxy. access the instance directly.`);
              return CC[FC]
            },
            has: (CC, FC) => void 0 !== CC[FC],
            set(CC, FC, zC) {
              throw new Error("not allowed")
            },
            deleteProperty(CC, FC) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function kC(CC) {
        return gC(void 0, {
          instance: CC
        })
      }
      return CC.FQ = function(CC) {
        const FC = new Set;
        for (let IC = 0, cC = CC.length; IC < cC; IC++) {
          const cC = CC[IC],
            gC = cC.refId,
            kC = cC.ref,
            GC = zC[gC];
          if (GC) {
            if ((cC.op & wC.DELETE) === wC.DELETE && oI.isSchema(cC.previousValue)) {
              const CC = zC[cC.previousValue[yC]]?.[wC.DELETE];
              for (let FC = CC?.length - 1; FC >= 0; FC--) CC[FC]()
            }
            if (oI.isSchema(kC)) {
              if (!FC.has(gC)) {
                const CC = GC?.[wC.REPLACE];
                for (let FC = CC?.length - 1; FC >= 0; FC--) CC[FC]()
              }
              if (GC.hasOwnProperty(cC.field)) {
                const CC = GC[cC.field];
                for (let FC = CC?.length - 1; FC >= 0; FC--) CC[FC](cC.value, cC.previousValue)
              }
            } else {
              if ((cC.op & wC.DELETE) === wC.DELETE) {
                if (void 0 !== cC.previousValue) {
                  const CC = GC[wC.DELETE];
                  for (let FC = CC?.length - 1; FC >= 0; FC--) CC[FC](cC.previousValue, cC.dynamicIndex ?? cC.field)
                }
                if ((cC.op & wC.ADD) === wC.ADD) {
                  const CC = GC[wC.ADD];
                  for (let FC = CC?.length - 1; FC >= 0; FC--) CC[FC](cC.value, cC.dynamicIndex ?? cC.field)
                }
              } else if ((cC.op & wC.ADD) === wC.ADD && cC.previousValue !== cC.value) {
                const CC = GC[wC.ADD];
                for (let FC = CC?.length - 1; FC >= 0; FC--) CC[FC](cC.value, cC.dynamicIndex ?? cC.field)
              }
              if (cC.value !== cC.previousValue && (void 0 !== cC.value || void 0 !== cC.previousValue)) {
                const CC = GC[wC.REPLACE];
                for (let FC = CC?.length - 1; FC >= 0; FC--) CC[FC](cC.value, cC.dynamicIndex ?? cC.field)
              }
            }
            FC.add(gC)
          }
        }
      }, kC
    }

    function aw(CC, FC) {
      CC.FQ = FC
    }
    Ww.encode = function(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const zC = CC.context,
        IC = new Ww,
        wC = new Nw(IC),
        cC = zC.schemas.get(CC.state.constructor);
      cC > 0 && (IC.rootType = cC);
      const gC = new Set,
        yC = {},
        kC = CC => {
          if (void 0 === CC.extendsId || gC.has(CC.extendsId)) {
            gC.add(CC.id), IC.types.push(CC);
            const FC = yC[CC.id];
            void 0 !== FC && (delete yC[CC.id], FC.forEach((CC => kC(CC))))
          } else void 0 === yC[CC.extendsId] && (yC[CC.extendsId] = []), yC[CC.extendsId].push(CC)
        };
      zC.schemas.forEach(((CC, FC) => {
        const IC = new Pw;
        IC.id = Number(CC);
        const wC = Object.getPrototypeOf(FC);
        wC !== oI && (IC.extendsId = zC.schemas.get(wC));
        const cC = FC[Symbol.metadata];
        if (cC !== wC[Symbol.metadata]) {
          const CC = cC[RC] ?? -1;
          for (let FC = 0; FC <= CC; FC++) {
            const CC = cC[FC];
            if (void 0 === CC) continue;
            const wC = CC.name;
            if (!Object.prototype.hasOwnProperty.call(cC, wC)) continue;
            const gC = new Sw;
            let yC;
            if (gC.name = wC, "string" === typeof CC.type) yC = CC.type;
            else if (hF(CC.type)) {
              const FC = CC.type.quantized;
              yC = "quantized";
              const zC = new Uw;
              zC.min = FC.min, zC.max = FC.max, zC.bits = FC.bits, zC.mode = FC.wrap ? 1 : 0, gC.quantized = zC
            } else {
              let FC;
              oI.is(CC.type) ? (yC = "ref", FC = CC.type) : (yC = Object.keys(CC.type)[0], "string" === typeof CC.type[yC] ? gC.childPrimitive = CC.type[yC] : FC = CC.type[yC]), gC.referencedType = FC ? zC.getTypeId(FC) : -1
            }
            gC.type = yC, IC.fields.push(gC)
          }
        }
        kC(IC)
      }));
      for (const GC in yC) yC[GC].forEach((CC => IC.types.push(CC)));
      return wC.encodeAll(FC).slice(0, FC.offset)
    }, Ww.decode = function(CC, FC) {
      const zC = new Ww;
      new fw(zC).decode(CC, FC);
      const IC = new LF;
      zC.types.forEach((CC => {
        const FC = IC.get(CC.extendsId) ?? oI,
          zC = class extends FC {};
        LF.register(zC), IC.add(zC, CC.id)
      }), {});
      const wC = (CC, FC, zC) => {
        FC.fields.forEach(((FC, wC) => {
          const cC = zC + wC;
          if (void 0 !== FC.quantized) {
            const zC = FC.quantized;
            AF.addField(CC, cC, FC.name, {
              quantized: dF({
                min: zC.min,
                max: zC.max,
                bits: zC.bits,
                mode: 1 === zC.mode ? "wrap" : "clamp"
              })
            })
          } else if (void 0 !== FC.referencedType) {
            const zC = FC.type,
              wC = IC.get(FC.referencedType) ?? FC.childPrimitive;
            "ref" === zC ? AF.addField(CC, cC, FC.name, wC) : AF.addField(CC, cC, FC.name, {
              [zC]: wC
            })
          } else AF.addField(CC, cC, FC.name, FC.type)
        }))
      };
      zC.types.forEach((CC => {
        const FC = IC.get(CC.id),
          cC = AF.initialize(FC),
          gC = [];
        let yC = CC;
        do {
          gC.push(yC), yC = zC.types.find((CC => CC.id === yC.extendsId))
        } while (yC);
        let kC = 0;
        gC.reverse().forEach((CC => {
          wC(cC, CC, kC), kC += CC.fields.length
        }))
      }));
      const cC = new(IC.get(zC.rootType || 0));
      return new fw(cC, IC)
    }, Ww.makeEncodable = function(CC) {
      const FC = CC[Symbol.metadata];
      if (!FC) return CC;
      const zC = FC[RC];
      if (void 0 === zC) return CC;
      for (let IC = 0; IC <= zC; IC++) {
        const zC = FC[IC];
        zC && AF.defineField(CC, FC, IC, zC.name, zC.type)
      }
      return Object.prototype.hasOwnProperty.call(CC, aC) && delete CC[aC], CC
    };
    class Hw {
      Cn;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(CC) {
        this.Cn = CC, this.Cn.FQ = this.FQ.bind(this)
      }
      get callbacks() {
        return this.Cn.root.callbacks
      }
      get state() {
        return this.Cn.state
      }
      addCallback(CC, FC, zC) {
        return this.Cn.root.addCallback(CC, FC, zC)
      }
      addCallbackOrWaitCollectionAvailable(CC, FC, zC, IC) {
        let cC = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          gC = () => {};
        const kC = () => gC(),
          GC = CC[FC];
        if (GC && void 0 !== GC[yC]) return cC = cC && !1 === this.isTriggering, zC === wC.ADD && cC && GC.forEach(((CC, FC) => {
          IC(CC, FC)
        })), this.addCallback(GC[yC], zC, IC);
        {
          let wC;
          return wC = this.addCallback(CC[yC], FC, ((CC, FC) => {
            null !== CC && void 0 !== CC && (wC(), gC = this.addCallback(CC[yC], zC, IC))
          })), gC = wC, kC
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(CC, FC, zC) {
        let IC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        IC = IC && !1 === this.isTriggering;
        const wC = CC[FC];
        return IC && null !== wC && void 0 !== wC && zC(wC, void 0), this.addCallback(CC[yC], FC, zC)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const CC = arguments.length <= 0 ? void 0 : arguments[0],
            FC = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(CC[yC], wC.REPLACE, FC)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], wC.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], wC.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      Kx() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], wC.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], wC.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      kE() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], wC.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], wC.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(CC, FC, zC) {
        let IC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const cC = CC.constructor[Symbol.metadata];
        zC || (zC = Object.keys(cC).filter((CC => !isNaN(Number(CC)))).map((CC => cC[CC].name)));
        const gC = () => {
          for (const IC of zC) {
            const zC = CC[IC];
            void 0 !== zC && (FC[IC] = zC)
          }
        };
        return IC && gC(), this.addCallback(CC[yC], wC.REPLACE, gC)
      }
      FQ(CC) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let FC = 0, zC = CC.length; FC < zC; FC++) {
          const zC = CC[FC],
            IC = zC.refId,
            cC = zC.ref,
            gC = this.callbacks[IC];
          if (gC) {
            if ((zC.op & wC.DELETE) === wC.DELETE && oI.isSchema(zC.previousValue)) {
              const CC = zC.previousValue[yC],
                FC = this.callbacks[CC]?.[wC.DELETE];
              if (FC)
                for (let zC = FC.length - 1; zC >= 0; zC--) try {
                  FC[zC]()
                } catch (xw) {
                  console.error(xw)
                }
            }
            if (oI.isSchema(cC)) {
              if (!this.uniqueRefIds.has(IC)) {
                const CC = gC[wC.REPLACE];
                if (CC)
                  for (let FC = CC.length - 1; FC >= 0; FC--) try {
                    CC[FC]()
                  } catch (xw) {
                    console.error(xw)
                  }
              }
              const CC = gC[zC.field];
              if (CC)
                for (let FC = CC.length - 1; FC >= 0; FC--) try {
                  CC[FC](zC.value, zC.previousValue)
                } catch (xw) {
                  console.error(xw)
                }
            } else {
              const CC = zC.dynamicIndex ?? zC.field;
              if ((zC.op & wC.DELETE) === wC.DELETE) {
                if (void 0 !== zC.previousValue) {
                  const FC = gC[wC.DELETE];
                  if (FC)
                    for (let IC = FC.length - 1; IC >= 0; IC--) try {
                      FC[IC](zC.previousValue, CC)
                    } catch (xw) {
                      console.error(xw)
                    }
                }
                if ((zC.op & wC.ADD) === wC.ADD) {
                  const FC = gC[wC.ADD];
                  if (FC)
                    for (let IC = FC.length - 1; IC >= 0; IC--) try {
                      FC[IC](zC.value, CC)
                    } catch (xw) {
                      console.error(xw)
                    }
                }
              } else if ((zC.op & wC.ADD) === wC.ADD && zC.previousValue !== zC.value) {
                const FC = gC[wC.ADD];
                if (FC)
                  for (let IC = FC.length - 1; IC >= 0; IC--) try {
                    FC[IC](zC.value, CC)
                  } catch (xw) {
                    console.error(xw)
                  }
              }
              if (zC.value !== zC.previousValue) {
                const FC = gC[wC.REPLACE];
                if (FC)
                  for (let IC = FC.length - 1; IC >= 0; IC--) try {
                    FC[IC](CC, zC.value)
                  } catch (xw) {
                    console.error(xw)
                  }
              }
            }
            this.uniqueRefIds.add(IC)
          }
        }
        this.isTriggering = !1
      }
    }
    const Rw = {
      get(CC) {
        if (CC instanceof fw) return new Hw(CC);
        if ("Cn" in CC.LJ) return new Hw(CC.LJ.Cn);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(CC) {
        if (CC instanceof fw) return Vw(CC);
        if ("Cn" in CC.LJ) return Vw(CC.LJ.Cn);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (CC, FC) => aw(CC, FC)
    };
    class Ow {
      _free = [];
      _factory;
      _maxSize;
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = CC, this._maxSize = FC.maxSize ?? 1 / 0;
        const zC = FC.preallocate ?? 0;
        for (let IC = 0; IC < zC; IC++) this._free.push(CC())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(CC) {
        oI.reset(CC), this._free.length < this._maxSize && this._free.push(CC)
      }
      get size() {
        return this._free.length
      }
    }

    function bw(CC) {
      return new Ow((() => new CC), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    WF("map", {
      constructor: PI
    }), WF("array", {
      constructor: UI
    }), WF("set", {
      constructor: VI
    }), WF("collection", {
      constructor: WI
    })
  },
  14325: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      __addDisposableResource: () => qC,
      __assign: () => cC,
      __asyncDelegator: () => HC,
      __asyncGenerator: () => aC,
      __asyncValues: () => RC,
      __await: () => VC,
      __awaiter: () => NC,
      __classPrivateFieldGet: () => QC,
      __classPrivateFieldIn: () => uC,
      __classPrivateFieldSet: () => DC,
      __createBinding: () => tC,
      __decorate: () => yC,
      __disposeResources: () => hC,
      __esDecorate: () => GC,
      __exportStar: () => JC,
      __extends: () => wC,
      __generator: () => iC,
      __importDefault: () => EC,
      __importStar: () => ZC,
      __makeTemplateObject: () => OC,
      __metadata: () => MC,
      __param: () => kC,
      __propKey: () => pC,
      __read: () => UC,
      __rest: () => gC,
      __rewriteRelativeImportExtension: () => TC,
      __runInitializers: () => vC,
      __setFunctionName: () => nC,
      __spread: () => SC,
      __spreadArray: () => WC,
      __spreadArrays: () => PC,
      __values: () => fC,
      default: () => BC
    });
    var IC = function(CC, FC) {
      return IC = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(CC, FC) {
        CC.__proto__ = FC
      } || function(CC, FC) {
        for (var zC in FC) Object.prototype.hasOwnProperty.call(FC, zC) && (CC[zC] = FC[zC])
      }, IC(CC, FC)
    };

    function wC(CC, FC) {
      if ("function" !== typeof FC && null !== FC) throw new TypeError("Class extends value " + String(FC) + " is not a constructor or null");

      function zC() {
        this.constructor = CC
      }
      IC(CC, FC), CC.prototype = null === FC ? Object.create(FC) : (zC.prototype = FC.prototype, new zC)
    }
    var cC = function() {
      return cC = Object.assign || function(CC) {
        for (var FC, zC = 1, IC = arguments.length; zC < IC; zC++)
          for (var wC in FC = arguments[zC]) Object.prototype.hasOwnProperty.call(FC, wC) && (CC[wC] = FC[wC]);
        return CC
      }, cC.apply(this, arguments)
    };

    function gC(CC, FC) {
      var zC = {};
      for (var IC in CC) Object.prototype.hasOwnProperty.call(CC, IC) && FC.indexOf(IC) < 0 && (zC[IC] = CC[IC]);
      if (null != CC && "function" === typeof Object.getOwnPropertySymbols) {
        var wC = 0;
        for (IC = Object.getOwnPropertySymbols(CC); wC < IC.length; wC++) FC.indexOf(IC[wC]) < 0 && Object.prototype.propertyIsEnumerable.call(CC, IC[wC]) && (zC[IC[wC]] = CC[IC[wC]])
      }
      return zC
    }

    function yC(CC, FC, zC, IC) {
      var wC, cC = arguments.length,
        gC = cC < 3 ? FC : null === IC ? IC = Object.getOwnPropertyDescriptor(FC, zC) : IC;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) gC = Reflect.decorate(CC, FC, zC, IC);
      else
        for (var yC = CC.length - 1; yC >= 0; yC--)(wC = CC[yC]) && (gC = (cC < 3 ? wC(gC) : cC > 3 ? wC(FC, zC, gC) : wC(FC, zC)) || gC);
      return cC > 3 && gC && Object.defineProperty(FC, zC, gC), gC
    }

    function kC(CC, FC) {
      return function(zC, IC) {
        FC(zC, IC, CC)
      }
    }

    function GC(CC, FC, zC, IC, wC, cC) {
      function gC(CC) {
        if (void 0 !== CC && "function" !== typeof CC) throw new TypeError("Function expected");
        return CC
      }
      for (var yC, kC = IC.kind, GC = "getter" === kC ? "get" : "setter" === kC ? "set" : "value", vC = !FC && CC ? IC.static ? CC : CC.prototype : null, pC = FC || (vC ? Object.getOwnPropertyDescriptor(vC, IC.name) : {}), nC = !1, MC = zC.length - 1; MC >= 0; MC--) {
        var NC = {};
        for (var iC in IC) NC[iC] = "access" === iC ? {} : IC[iC];
        for (var iC in IC.access) NC.access[iC] = IC.access[iC];
        NC.addInitializer = function(CC) {
          if (nC) throw new TypeError("Cannot add initializers after decoration has completed");
          cC.push(gC(CC || null))
        };
        var tC = (0, zC[MC])("accessor" === kC ? {
          get: pC.get,
          set: pC.set
        } : pC[GC], NC);
        if ("accessor" === kC) {
          if (void 0 === tC) continue;
          if (null === tC || "object" !== typeof tC) throw new TypeError("Object expected");
          (yC = gC(tC.get)) && (pC.get = yC), (yC = gC(tC.set)) && (pC.set = yC), (yC = gC(tC.init)) && wC.unshift(yC)
        } else(yC = gC(tC)) && ("field" === kC ? wC.unshift(yC) : pC[GC] = yC)
      }
      vC && Object.defineProperty(vC, IC.name, pC), nC = !0
    }

    function vC(CC, FC, zC) {
      for (var IC = arguments.length > 2, wC = 0; wC < FC.length; wC++) zC = IC ? FC[wC].call(CC, zC) : FC[wC].call(CC);
      return IC ? zC : void 0
    }

    function pC(CC) {
      return "symbol" === typeof CC ? CC : "".concat(CC)
    }

    function nC(CC, FC, zC) {
      return "symbol" === typeof FC && (FC = FC.description ? "[".concat(FC.description, "]") : ""), Object.defineProperty(CC, "name", {
        configurable: !0,
        value: zC ? "".concat(zC, " ", FC) : FC
      })
    }

    function MC(CC, FC) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(CC, FC)
    }

    function NC(CC, FC, zC, IC) {
      return new(zC || (zC = Promise))((function(wC, cC) {
        function gC(CC) {
          try {
            kC(IC.next(CC))
          } catch (FC) {
            cC(FC)
          }
        }

        function yC(CC) {
          try {
            kC(IC.throw(CC))
          } catch (FC) {
            cC(FC)
          }
        }

        function kC(CC) {
          var FC;
          CC.done ? wC(CC.value) : (FC = CC.value, FC instanceof zC ? FC : new zC((function(CC) {
            CC(FC)
          }))).then(gC, yC)
        }
        kC((IC = IC.apply(CC, FC || [])).next())
      }))
    }

    function iC(CC, FC) {
      var zC, IC, wC, cC = {
          label: 0,
          sent: function() {
            if (1 & wC[0]) throw wC[1];
            return wC[1]
          },
          trys: [],
          ops: []
        },
        gC = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return gC.next = yC(0), gC.throw = yC(1), gC.return = yC(2), "function" === typeof Symbol && (gC[Symbol.iterator] = function() {
        return this
      }), gC;

      function yC(CC) {
        return function(FC) {
          return kC([CC, FC])
        }
      }

      function kC(yC) {
        if (zC) throw new TypeError("Generator is already executing.");
        for (; gC && (gC = 0, yC[0] && (cC = 0)), cC;) try {
          if (zC = 1, IC && (wC = 2 & yC[0] ? IC.return : yC[0] ? IC.throw || ((wC = IC.return) && wC.call(IC), 0) : IC.next) && !(wC = wC.call(IC, yC[1])).done) return wC;
          switch (IC = 0, wC && (yC = [2 & yC[0], wC.value]), yC[0]) {
            case 0:
            case 1:
              wC = yC;
              break;
            case 4:
              return cC.label++, {
                value: yC[1],
                done: !1
              };
            case 5:
              cC.label++, IC = yC[1], yC = [0];
              continue;
            case 7:
              yC = cC.ops.pop(), cC.trys.pop();
              continue;
            default:
              if (!(wC = (wC = cC.trys).length > 0 && wC[wC.length - 1]) && (6 === yC[0] || 2 === yC[0])) {
                cC = 0;
                continue
              }
              if (3 === yC[0] && (!wC || yC[1] > wC[0] && yC[1] < wC[3])) {
                cC.label = yC[1];
                break
              }
              if (6 === yC[0] && cC.label < wC[1]) {
                cC.label = wC[1], wC = yC;
                break
              }
              if (wC && cC.label < wC[2]) {
                cC.label = wC[2], cC.ops.push(yC);
                break
              }
              wC[2] && cC.ops.pop(), cC.trys.pop();
              continue
          }
          yC = FC.call(CC, cC)
        } catch (kC) {
          yC = [6, kC], IC = 0
        } finally {
          zC = wC = 0
        }
        if (5 & yC[0]) throw yC[1];
        return {
          value: yC[0] ? yC[1] : void 0,
          done: !0
        }
      }
    }
    var tC = Object.create ? function(CC, FC, zC, IC) {
      void 0 === IC && (IC = zC);
      var wC = Object.getOwnPropertyDescriptor(FC, zC);
      wC && !("get" in wC ? !FC.__esModule : wC.writable || wC.configurable) || (wC = {
        enumerable: !0,
        get: function() {
          return FC[zC]
        }
      }), Object.defineProperty(CC, IC, wC)
    } : function(CC, FC, zC, IC) {
      void 0 === IC && (IC = zC), CC[IC] = FC[zC]
    };

    function JC(CC, FC) {
      for (var zC in CC) "default" === zC || Object.prototype.hasOwnProperty.call(FC, zC) || tC(FC, CC, zC)
    }

    function fC(CC) {
      var FC = "function" === typeof Symbol && Symbol.iterator,
        zC = FC && CC[FC],
        IC = 0;
      if (zC) return zC.call(CC);
      if (CC && "number" === typeof CC.length) return {
        next: function() {
          return CC && IC >= CC.length && (CC = void 0), {
            value: CC && CC[IC++],
            done: !CC
          }
        }
      };
      throw new TypeError(FC ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function UC(CC, FC) {
      var zC = "function" === typeof Symbol && CC[Symbol.iterator];
      if (!zC) return CC;
      var IC, wC, cC = zC.call(CC),
        gC = [];
      try {
        for (;
          (void 0 === FC || FC-- > 0) && !(IC = cC.next()).done;) gC.push(IC.value)
      } catch (yC) {
        wC = {
          error: yC
        }
      } finally {
        try {
          IC && !IC.done && (zC = cC.return) && zC.call(cC)
        } finally {
          if (wC) throw wC.error
        }
      }
      return gC
    }

    function SC() {
      for (var CC = [], FC = 0; FC < arguments.length; FC++) CC = CC.concat(UC(arguments[FC]));
      return CC
    }

    function PC() {
      for (var CC = 0, FC = 0, zC = arguments.length; FC < zC; FC++) CC += arguments[FC].length;
      var IC = Array(CC),
        wC = 0;
      for (FC = 0; FC < zC; FC++)
        for (var cC = arguments[FC], gC = 0, yC = cC.length; gC < yC; gC++, wC++) IC[wC] = cC[gC];
      return IC
    }

    function WC(CC, FC, zC) {
      if (zC || 2 === arguments.length)
        for (var IC, wC = 0, cC = FC.length; wC < cC; wC++) !IC && wC in FC || (IC || (IC = Array.prototype.slice.call(FC, 0, wC)), IC[wC] = FC[wC]);
      return CC.concat(IC || Array.prototype.slice.call(FC))
    }

    function VC(CC) {
      return this instanceof VC ? (this.v = CC, this) : new VC(CC)
    }

    function aC(CC, FC, zC) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var IC, wC = zC.apply(CC, FC || []),
        cC = [];
      return IC = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), gC("next"), gC("throw"), gC("return", (function(CC) {
        return function(FC) {
          return Promise.resolve(FC).then(CC, GC)
        }
      })), IC[Symbol.asyncIterator] = function() {
        return this
      }, IC;

      function gC(CC, FC) {
        wC[CC] && (IC[CC] = function(FC) {
          return new Promise((function(zC, IC) {
            cC.push([CC, FC, zC, IC]) > 1 || yC(CC, FC)
          }))
        }, FC && (IC[CC] = FC(IC[CC])))
      }

      function yC(CC, FC) {
        try {
          (zC = wC[CC](FC)).value instanceof VC ? Promise.resolve(zC.value.v).then(kC, GC) : vC(cC[0][2], zC)
        } catch (IC) {
          vC(cC[0][3], IC)
        }
        var zC
      }

      function kC(CC) {
        yC("next", CC)
      }

      function GC(CC) {
        yC("throw", CC)
      }

      function vC(CC, FC) {
        CC(FC), cC.shift(), cC.length && yC(cC[0][0], cC[0][1])
      }
    }

    function HC(CC) {
      var FC, zC;
      return FC = {}, IC("next"), IC("throw", (function(CC) {
        throw CC
      })), IC("return"), FC[Symbol.iterator] = function() {
        return this
      }, FC;

      function IC(IC, wC) {
        FC[IC] = CC[IC] ? function(FC) {
          return (zC = !zC) ? {
            value: VC(CC[IC](FC)),
            done: !1
          } : wC ? wC(FC) : FC
        } : wC
      }
    }

    function RC(CC) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var FC, zC = CC[Symbol.asyncIterator];
      return zC ? zC.call(CC) : (CC = fC(CC), FC = {}, IC("next"), IC("throw"), IC("return"), FC[Symbol.asyncIterator] = function() {
        return this
      }, FC);

      function IC(zC) {
        FC[zC] = CC[zC] && function(FC) {
          return new Promise((function(IC, cC) {
            wC(IC, cC, (FC = CC[zC](FC)).done, FC.value)
          }))
        }
      }

      function wC(CC, FC, zC, IC) {
        Promise.resolve(IC).then((function(FC) {
          CC({
            value: FC,
            done: zC
          })
        }), FC)
      }
    }

    function OC(CC, FC) {
      return Object.defineProperty ? Object.defineProperty(CC, "raw", {
        value: FC
      }) : CC.raw = FC, CC
    }
    var bC = Object.create ? function(CC, FC) {
        Object.defineProperty(CC, "default", {
          enumerable: !0,
          value: FC
        })
      } : function(CC, FC) {
        CC.default = FC
      },
      xC = function(CC) {
        return xC = Object.getOwnPropertyNames || function(CC) {
          var FC = [];
          for (var zC in CC) Object.prototype.hasOwnProperty.call(CC, zC) && (FC[FC.length] = zC);
          return FC
        }, xC(CC)
      };

    function ZC(CC) {
      if (CC && CC.__esModule) return CC;
      var FC = {};
      if (null != CC)
        for (var zC = xC(CC), IC = 0; IC < zC.length; IC++) "default" !== zC[IC] && tC(FC, CC, zC[IC]);
      return bC(FC, CC), FC
    }

    function EC(CC) {
      return CC && CC.__esModule ? CC : {
        default: CC
      }
    }

    function QC(CC, FC, zC, IC) {
      if ("a" === zC && !IC) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof FC ? CC !== FC || !IC : !FC.has(CC)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === zC ? IC : "a" === zC ? IC.call(CC) : IC ? IC.value : FC.get(CC)
    }

    function DC(CC, FC, zC, IC, wC) {
      if ("m" === IC) throw new TypeError("Private method is not writable");
      if ("a" === IC && !wC) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof FC ? CC !== FC || !wC : !FC.has(CC)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === IC ? wC.call(CC, zC) : wC ? wC.value = zC : FC.set(CC, zC), zC
    }

    function uC(CC, FC) {
      if (null === FC || "object" !== typeof FC && "function" !== typeof FC) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof CC ? FC === CC : CC.has(FC)
    }

    function qC(CC, FC, zC) {
      if (null !== FC && void 0 !== FC) {
        if ("object" !== typeof FC && "function" !== typeof FC) throw new TypeError("Object expected.");
        var IC, wC;
        if (zC) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          IC = FC[Symbol.asyncDispose]
        }
        if (void 0 === IC) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          IC = FC[Symbol.dispose], zC && (wC = IC)
        }
        if ("function" !== typeof IC) throw new TypeError("Object not disposable.");
        wC && (IC = function() {
          try {
            wC.call(this)
          } catch (CC) {
            return Promise.reject(CC)
          }
        }), CC.stack.push({
          value: FC,
          dispose: IC,
          async: zC
        })
      } else zC && CC.stack.push({
        async: !0
      });
      return FC
    }
    var dC = "function" === typeof SuppressedError ? SuppressedError : function(CC, FC, zC) {
      var IC = new Error(zC);
      return IC.name = "SuppressedError", IC.error = CC, IC.suppressed = FC, IC
    };

    function hC(CC) {
      function FC(FC) {
        CC.error = CC.hasError ? new dC(FC, CC.error, "An error was suppressed during disposal.") : FC, CC.hasError = !0
      }
      var zC, IC = 0;
      return function wC() {
        for (; zC = CC.stack.pop();) try {
          if (!zC.async && 1 === IC) return IC = 0, CC.stack.push(zC), Promise.resolve().then(wC);
          if (zC.dispose) {
            var cC = zC.dispose.call(zC.value);
            if (zC.async) return IC |= 2, Promise.resolve(cC).then(wC, (function(CC) {
              return FC(CC), wC()
            }))
          } else IC |= 1
        } catch (gC) {
          FC(gC)
        }
        if (1 === IC) return CC.hasError ? Promise.reject(CC.error) : Promise.resolve();
        if (CC.hasError) throw CC.error
      }()
    }

    function TC(CC, FC) {
      return "string" === typeof CC && /^\.\.?\//.test(CC) ? CC.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(CC, zC, IC, wC, cC) {
        return zC ? FC ? ".jsx" : ".js" : !IC || wC && cC ? IC + wC + "." + cC.toLowerCase() + "js" : CC
      })) : CC
    }
    const BC = {
      __extends: wC,
      __assign: cC,
      __rest: gC,
      __decorate: yC,
      __param: kC,
      __esDecorate: GC,
      __runInitializers: vC,
      __propKey: pC,
      __setFunctionName: nC,
      __metadata: MC,
      __awaiter: NC,
      __generator: iC,
      __createBinding: tC,
      __exportStar: JC,
      __values: fC,
      __read: UC,
      __spread: SC,
      __spreadArrays: PC,
      __spreadArray: WC,
      __await: VC,
      __asyncGenerator: aC,
      __asyncDelegator: HC,
      __asyncValues: RC,
      __makeTemplateObject: OC,
      __importStar: ZC,
      __importDefault: EC,
      __classPrivateFieldGet: QC,
      __classPrivateFieldSet: DC,
      __classPrivateFieldIn: uC,
      __addDisposableResource: qC,
      __disposeResources: hC,
      __rewriteRelativeImportExtension: TC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);