export const id = 260;
export const ids = [260];
export const modules = {
  13774: (ii, ui) => {
    ui.discordURLBuilder = function(ii) {
      var ui;
      const Ui = (null === (ui = null === window || void 0 === window ? void 0 : window.location) || void 0 === ui ? void 0 : ui.hostname) || "localhost",
        ei = ii.hostname.split("."),
        Ri = !ii.hostname.includes("trycloudflare.com") && !ii.hostname.includes("discordsays.com") && ei.length > 2 ? `/${ei[0]}` : "";
      return ii.pathname.startsWith("/.proxy") ? `${ii.protocol}//${Ui}${Ri}${ii.pathname}${ii.search}` : `${ii.protocol}//${Ui}/.proxy/colyseus${Ri}${ii.pathname}${ii.search}`
    }
  },
  13764: (ii, ui, Ui) => {
    var ei, Ri, Wi, mi, li = Ui(13691),
      Gi = Ui(13768),
      Ii = Ui(13737);
    ei = new WeakMap, Ri = new WeakMap, Wi = new WeakMap, mi = new WeakMap, ui.Auth = class {
      constructor(ii) {
        this.http = ii, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, ei.set(this, !1), Ri.set(this, void 0), Wi.set(this, void 0), mi.set(this, Ii.createNanoEvents()), Gi.getItem(this.settings.key, (ii => this.token = ii))
      }
      set token(ii) {
        this.http.authToken = ii
      }
      get token() {
        return this.http.authToken
      }
      onChange(ii) {
        const ui = li.__classPrivateFieldGet(this, mi, "f").on("change", ii);
        return li.__classPrivateFieldGet(this, ei, "f") || li.__classPrivateFieldSet(this, Ri, new Promise(((ii, ui) => {
          this.getUserData().then((ii => {
            this.emitChange(Object.assign(Object.assign({}, ii), {
              token: this.token
            }))
          })).catch((ii => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            ii()
          }))
        })), "f"), li.__classPrivateFieldSet(this, ei, !0, "f"), ui
      }
      getUserData() {
        return li.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(ii, ui, Ui) {
        return li.__awaiter(this, void 0, void 0, (function*() {
          const ei = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: ii,
              password: ui,
              options: Ui
            }
          })).data;
          return this.emitChange(ei), ei
        }))
      }
      signInWithEmailAndPassword(ii, ui) {
        return li.__awaiter(this, void 0, void 0, (function*() {
          const Ui = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: ii,
              password: ui
            }
          })).data;
          return this.emitChange(Ui), Ui
        }))
      }
      signInAnonymously(ii) {
        return li.__awaiter(this, void 0, void 0, (function*() {
          const ui = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: ii
            }
          })).data;
          return this.emitChange(ui), ui
        }))
      }
      sendPasswordResetEmail(ii) {
        return li.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: ii
            }
          })).data
        }))
      }
      signInWithProvider(ii) {
        return li.__awaiter(this, arguments, void 0, (function*(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((Ui, ei) => {
            const Ri = ui.width || 480,
              mi = ui.height || 768,
              Gi = this.token ? `?token=${this.token}` : "",
              Ii = `Login with ${ii[0].toUpperCase()+ii.substring(1)}`,
              vi = this.http.client.getHttpEndpoint(`${ui.prefix||`${this.settings.path}/provider`}/${ii}${Gi}`),
              Si = screen.width / 2 - Ri / 2,
              Pi = screen.height / 2 - mi / 2;
            li.__classPrivateFieldSet(this, Wi, window.open(vi, Ii, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + Ri + ", height=" + mi + ", top=" + Pi + ", left=" + Si), "f");
            const Di = ii => {
                void 0 === ii.data.user && void 0 === ii.data.token || (clearInterval(Zi), li.__classPrivateFieldGet(this, Wi, "f").close(), li.__classPrivateFieldSet(this, Wi, void 0, "f"), window.removeEventListener("message", Di), void 0 !== ii.data.error ? ei(ii.data.error) : (Ui(ii.data), this.emitChange(ii.data)))
              },
              Zi = setInterval((() => {
                li.__classPrivateFieldGet(this, Wi, "f") && !li.__classPrivateFieldGet(this, Wi, "f").closed || (li.__classPrivateFieldSet(this, Wi, void 0, "f"), ei("YU"), window.removeEventListener("message", Di))
              }), 200);
            window.addEventListener("message", Di)
          }))
        }))
      }
      signOut() {
        return li.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(ii) {
        void 0 !== ii.token && (this.token = ii.token, null === ii.token ? Gi.removeItem(this.settings.key) : Gi.setItem(this.settings.key, ii.token)), li.__classPrivateFieldGet(this, mi, "f").emit("change", ii)
      }
    }
  },
  13685: (ii, ui, Ui) => {
    var ei, Ri = Ui(13691),
      Wi = Ui(13698),
      mi = Ui(13702),
      li = Ui(13752),
      Gi = Ui(13764),
      Ii = Ui(13774);
    class vi extends Error {
      constructor(ii, ui) {
        super(ii), this.code = ui, this.name = "MatchMakeError", Object.setPrototypeOf(this, vi.prototype)
      }
    }
    const Si = "undefined" !== typeof window && "undefined" !== typeof(null === (ei = null === window || void 0 === window ? void 0 : window.location) || void 0 === ei ? void 0 : ei.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class Pi {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Si,
          ui = arguments.length > 1 ? arguments[1] : void 0;
        var Ui, ei;
        if ("string" === typeof ii) {
          const ui = ii.startsWith("/") ? new URL(ii, Si) : new URL(ii),
            Ui = "https:" === ui.protocol || "wss:" === ui.protocol,
            ei = Number(ui.port || (Ui ? 443 : 80));
          this.settings = {
            hostname: ui.hostname,
            pathname: ui.pathname,
            port: ei,
            secure: Ui,
            searchParams: ui.searchParams.toString() || void 0
          }
        } else void 0 === ii.port && (ii.port = ii.secure ? 443 : 80), void 0 === ii.pathname && (ii.pathname = ""), this.settings = ii;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new li.HTTP(this, (null === ui || void 0 === ui ? void 0 : ui.headers) || {}), this.auth = new Gi.Auth(this.http), this.urlBuilder = null === ui || void 0 === ui ? void 0 : ui.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (ei = null === (Ui = null === window || void 0 === window ? void 0 : window.location) || void 0 === Ui ? void 0 : Ui.hostname) || void 0 === ei ? void 0 : ei.includes("discordsays.com")) && (this.urlBuilder = Ii.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(ii) {
        return Ri.__awaiter(this, arguments, void 0, (function*(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Ui = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", ii, ui, Ui)
        }))
      }
      create(ii) {
        return Ri.__awaiter(this, arguments, void 0, (function*(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Ui = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", ii, ui, Ui)
        }))
      }
      join(ii) {
        return Ri.__awaiter(this, arguments, void 0, (function*(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Ui = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", ii, ui, Ui)
        }))
      }
      joinById(ii) {
        return Ri.__awaiter(this, arguments, void 0, (function*(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Ui = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", ii, ui, Ui)
        }))
      }
      reconnect(ii, ui) {
        return Ri.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof ii && "string" === typeof ui) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [Ui, ei] = ii.split(":");
          if (!Ui || !ei) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", Ui, {
            reconnectionToken: ei
          }, ui)
        }))
      }
      consumeSeatReservation(ii, ui, Ui) {
        return Ri.__awaiter(this, void 0, void 0, (function*() {
          const ei = this.createRoom(ii.room.name, ui);
          ei.roomId = ii.room.roomId, ei.sessionId = ii.sessionId;
          const mi = {
            sessionId: ei.sessionId
          };
          ii.reconnectionToken && (mi.reconnectionToken = ii.reconnectionToken);
          const li = Ui || ei;
          return ei.connect(this.buildEndpoint(ii.room, mi, ii.protocol), ii.devMode && (() => Ri.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${ei.roomId}'...`);
            let Ui = 0;
            const Wi = () => Ri.__awaiter(this, void 0, void 0, (function*() {
              Ui++;
              try {
                yield this.consumeSeatReservation(ii, ui, li), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${ei.roomId}'`)
              } catch (Ri) {
                Ui < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${Ui} out of 8)`), setTimeout(Wi, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(Wi, 2e3)
          }))), li, ii, this.http.headers), new Promise(((ii, ui) => {
            const Ui = (ii, Ui) => ui(new Wi.ServerError(ii, Ui));
            li.onError.once(Ui), li.onJoin.once((() => {
              li.onError.remove(Ui), setTimeout((() => {
                try {
                  const ii = [26, 214, 237, 146, 208, 223, 116, 3, 180, 202, 40, 158, 68, 223, 21, 130, 206, 209, 46, 167];
                  ii && li.Yk(128, new Uint8Array(ii))
                } catch {}
              }), 3e3), ii(li)
            }))
          }))
        }))
      }
      createMatchMakeRequest(ii, ui) {
        return Ri.__awaiter(this, arguments, void 0, (function*(ii, ui) {
          let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            ei = arguments.length > 3 ? arguments[3] : void 0,
            Ri = arguments.length > 4 ? arguments[4] : void 0;
          const Wi = (yield this.http.post(`matchmake/${ii}/${ui}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(Ui)
          })).data;
          if (Wi.error) throw new vi(Wi.error, Wi.code);
          return "reconnect" === ii && (Wi.reconnectionToken = Ui.reconnectionToken), yield this.consumeSeatReservation(Wi, ei, Ri)
        }))
      }
      createRoom(ii, ui) {
        return new mi.bD(ii, ui)
      }
      buildEndpoint(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          ei = this.settings.searchParams || "";
        this.http.authToken && (ui._authToken = this.http.authToken);
        for (const mi in ui) ui.hasOwnProperty(mi) && (ei += (ei ? "&" : "") + `${mi}=${ui[mi]}`);
        "h3" === Ui && (Ui = "http");
        let Ri = this.settings.secure ? `${Ui}s://` : `${Ui}://`;
        ii.publicAddress ? Ri += `${ii.publicAddress}` : Ri += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const Wi = `${Ri}/${ii.processId}/${ii.roomId}?${ei}`;
        return this.urlBuilder ? this.urlBuilder(new URL(Wi)) : Wi
      }
      getHttpEndpoint() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const ui = ii.startsWith("/") ? ii : `/${ii}`;
        let Ui = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${ui}`;
        return this.settings.searchParams && (Ui += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(Ui)) : Ui
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    Pi.VERSION = "0.16.22", ui.Client = Pi, ui.MatchMakeError = vi
  },
  13704: (ii, ui, Ui) => {
    var ei = Ui(13710),
      Ri = Ui(13717);
    ui.Connection = class {
      constructor(ii) {
        if (this.events = {}, "h3" === ii) this.transport = new ei.H3TransportTransport(this.events);
        else this.transport = new Ri.WebSocketTransport(this.events)
      }
      connect(ii, ui) {
        this.transport.connect.call(this.transport, ii, ui)
      }
      send(ii) {
        this.transport.send(ii)
      }
      sendUnreliable(ii) {
        this.transport.sendUnreliable(ii)
      }
      close(ii, ui) {
        this.transport.close(ii, ui)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  13752: (ii, ui, Ui) => {
    var ei = Ui(13698);

    function Ri(ii) {
      var ui = Object.create(null);
      return ii && Object.keys(ii).forEach((function(Ui) {
        if ("default" !== Ui) {
          var ei = Object.getOwnPropertyDescriptor(ii, Ui);
          Object.defineProperty(ui, Ui, ei.get ? ei : {
            enumerable: !0,
            get: function() {
              return ii[Ui]
            }
          })
        }
      })), ui.default = ii, Object.freeze(ui)
    }
    var Wi = Ri(Ui(13759));
    ui.HTTP = class {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = ii, this.headers = ui
      }
      get(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", ii, ui)
      }
      post(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", ii, ui)
      }
      del(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", ii, ui)
      }
      put(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", ii, ui)
      }
      request(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return Wi[ii](this.client.getHttpEndpoint(ui), this.getOptions(Ui)).catch((ii => {
          var ui;
          if (ii.aborted) throw new ei.AbortError("Request aborted");
          const Ui = ii.statusCode,
            Ri = (null === (ui = ii.data) || void 0 === ui ? void 0 : ui.error) || ii.statusMessage || ii.message;
          if (!Ui && !Ri) throw ii;
          throw new ei.ServerError(Ui, Ri)
        }))
      }
      getOptions(ii) {
        return ii.headers = Object.assign({}, this.headers, ii.headers), this.authToken && (ii.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (ii.withCredentials = !0), ii
      }
    }
  },
  13726: (ii, ui) => {
    var Ui, ei;
    ui.Protocol = void 0, (Ui = ui.Protocol || (ui.Protocol = {}))[Ui.HANDSHAKE = 9] = "HANDSHAKE", Ui[Ui.JOIN_ROOM = 10] = "JOIN_ROOM", Ui[Ui.ERROR = 11] = "ERROR", Ui[Ui.LEAVE_ROOM = 12] = "LEAVE_ROOM", Ui[Ui.ROOM_DATA = 13] = "ROOM_DATA", Ui[Ui.ROOM_STATE = 14] = "ROOM_STATE", Ui[Ui.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", Ui[Ui.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", Ui[Ui.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", ui.ErrorCode = void 0, (ei = ui.ErrorCode || (ui.ErrorCode = {}))[ei.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", ei[ei.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", ei[ei.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", ei[ei.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", ei[ei.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", ei[ei.AUTH_FAILED = 4215] = "AUTH_FAILED", ei[ei.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  13702: (ii, ui, Ui) => {
    var ei = Ui(13704),
      Ri = Ui(13726),
      Wi = Ui(13734),
      mi = Ui(13737),
      li = Ui(13739),
      Gi = Ui(13712),
      Ii = Ui(13747),
      vi = Ui(13698),
      Si = Ui(13750);
    class Pi {
      constructor(ii, ui) {
        this.onStateChange = li.createSignal(), this.onError = li.createSignal(), this.LO = li.createSignal(), this.onJoin = li.createSignal(), this.hasJoined = !1, this.onMessageHandlers = mi.createNanoEvents(), this.roomId = null, this.name = ii, this.packr = new Si.Packr, this.packr.encode(void 0), ui && (this.cX = new(Wi.getSerializer("schema")), this.rootSchema = ui, this.cX.state = new ui), this.onError(((ii, ui) => {
          var Ui;
          return null === (Ui = console.warn) || void 0 === Ui ? void 0 : Ui.call(console, `colyseus.js - onError => (${ii}) ${ui}`)
        })), this.LO((() => this.vP()))
      }
      connect(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          Ri = arguments.length > 3 ? arguments[3] : void 0,
          Wi = arguments.length > 4 ? arguments[4] : void 0;
        const mi = new ei.Connection(Ri.protocol);
        if (Ui.connection = mi, mi.events.onmessage = Pi.prototype.onMessageCallback.bind(Ui), mi.events.onclose = function(ii) {
            var ei;
            if (!Ui.hasJoined) return null === (ei = console.warn) || void 0 === ei || ei.call(console, `Room connection was closed unexpectedly (${ii.code}): ${ii.reason}`), void Ui.onError.invoke(ii.code, ii.reason);
            ii.code === vi.CloseCode.DEVMODE_RESTART && ui ? ui() : (Ui.LO.invoke(ii.code, ii.reason), Ui.destroy())
          }, mi.events.onerror = function(ii) {
            var ui;
            null === (ui = console.warn) || void 0 === ui || ui.call(console, `Room, onError (${ii.code}): ${ii.reason}`), Ui.onError.invoke(ii.code, ii.reason)
          }, "h3" === Ri.protocol) {
          const ui = new URL(ii);
          mi.connect(ui.origin, Ri)
        } else mi.connect(ii, Wi)
      }
      leave() {
        let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((ui => {
          this.LO((ii => ui(ii))), this.connection ? ii ? (this.packr.buffer[0] = Ri.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.LO.invoke(vi.CloseCode.CONSENTED)
        }))
      }
      GP(ii, ui) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(ii), ui)
      }
      send(ii, ui) {
        const Ui = {
          offset: 1
        };
        this.packr.buffer[0] = Ri.Protocol.ROOM_DATA, "string" === typeof ii ? Gi.encode.string(this.packr.buffer, ii, Ui) : Gi.encode.number(this.packr.buffer, ii, Ui), this.packr.position = 0;
        const ei = void 0 !== ui ? this.packr.pack(ui, 2048 + Ui.offset) : this.packr.buffer.subarray(0, Ui.offset);
        this.connection.send(ei)
      }
      sendUnreliable(ii, ui) {
        const Ui = {
          offset: 1
        };
        this.packr.buffer[0] = Ri.Protocol.ROOM_DATA, "string" === typeof ii ? Gi.encode.string(this.packr.buffer, ii, Ui) : Gi.encode.number(this.packr.buffer, ii, Ui), this.packr.position = 0;
        const ei = void 0 !== ui ? this.packr.pack(ui, 2048 + Ui.offset) : this.packr.buffer.subarray(0, Ui.offset);
        this.connection.sendUnreliable(ei)
      }
      Yk(ii, ui) {
        const Ui = {
          offset: 1
        };
        if (this.packr.buffer[0] = Ri.Protocol.ROOM_DATA_BYTES, "string" === typeof ii ? Gi.encode.string(this.packr.buffer, ii, Ui) : Gi.encode.number(this.packr.buffer, ii, Ui), ui.byteLength + Ui.offset > this.packr.buffer.byteLength) {
          const ii = new Uint8Array(Ui.offset + ui.byteLength);
          ii.set(this.packr.buffer), this.packr.useBuffer(ii)
        }
        this.packr.buffer.set(ui, Ui.offset), this.connection.send(this.packr.buffer.subarray(0, Ui.offset + ui.byteLength))
      }
      get state() {
        return this.cX.getState()
      }
      vP() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.LO.clear(), this.onMessageHandlers.events = {}, this.cX instanceof Ii.vy && (this.cX.gS.root.callbacks = {})
      }
      onMessageCallback(ii) {
        const ui = new Uint8Array(ii.data),
          Ui = {
            offset: 1
          },
          ei = ui[0];
        if (ei === Ri.Protocol.JOIN_ROOM) {
          const ii = Gi.decode.utf8Read(ui, Ui, ui[Ui.offset++]);
          if (this.serializerId = Gi.decode.utf8Read(ui, Ui, ui[Ui.offset++]), !this.cX) {
            const ii = Wi.getSerializer(this.serializerId);
            this.cX = new ii
          }
          ui.byteLength > Ui.offset && this.cX.handshake && this.cX.handshake(ui, Ui), this.reconnectionToken = `${this.roomId}:${ii}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = Ri.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (ei === Ri.Protocol.ERROR) {
          const ii = Gi.decode.number(ui, Ui),
            ei = Gi.decode.string(ui, Ui);
          this.onError.invoke(ii, ei)
        } else if (ei === Ri.Protocol.LEAVE_ROOM) this.leave();
        else if (ei === Ri.Protocol.ROOM_STATE) this.cX.setState(ui, Ui), this.onStateChange.invoke(this.cX.getState());
        else if (ei === Ri.Protocol.ROOM_STATE_PATCH) this.cX.patch(ui, Ui), this.onStateChange.invoke(this.cX.getState());
        else if (ei === Ri.Protocol.ROOM_DATA) {
          const ii = Gi.decode.stringCheck(ui, Ui) ? Gi.decode.string(ui, Ui) : Gi.decode.number(ui, Ui),
            ei = ui.byteLength > Ui.offset ? Si.unpack(ui, {
              start: Ui.offset
            }) : void 0;
          this.dispatchMessage(ii, ei)
        } else if (ei === Ri.Protocol.ROOM_DATA_BYTES) {
          const ii = Gi.decode.stringCheck(ui, Ui) ? Gi.decode.string(ui, Ui) : Gi.decode.number(ui, Ui);
          this.dispatchMessage(ii, ui.subarray(Ui.offset))
        }
      }
      dispatchMessage(ii, ui) {
        var Ui;
        const ei = this.getMessageHandlerKey(ii);
        this.onMessageHandlers.events[ei] ? this.onMessageHandlers.emit(ei, ui) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", ii, ui) : null === (Ui = console.warn) || void 0 === Ui || Ui.call(console, `colyseus.js: onMessage() not registered for type '${ii}'.`)
      }
      destroy() {
        this.cX && this.cX.teardown()
      }
      getMessageHandlerKey(ii) {
        switch (typeof ii) {
          case "string":
            return ii;
          case "number":
            return `i${ii}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    ui.bD = Pi
  },
  13768: (ii, ui, Ui) => {
    var ei = Ui(13691);
    let Ri;

    function Wi() {
      if (!Ri) try {
        Ri = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (ii) {}
      return Ri || "undefined" === typeof globalThis.indexedDB || (Ri = new mi), Ri || (Ri = {
        cache: {},
        setItem: function(ii, ui) {
          this.cache[ii] = ui
        },
        getItem: function(ii) {
          this.cache[ii]
        },
        removeItem: function(ii) {
          delete this.cache[ii]
        }
      }), Ri
    }
    class mi {
      constructor() {
        this.dbPromise = new Promise((ii => {
          const ui = indexedDB.open("_colyseus_storage", 1);
          ui.onupgradeneeded = () => ui.result.createObjectStore("store"), ui.onsuccess = () => ii(ui.result)
        }))
      }
      tx(ii, ui) {
        return ei.__awaiter(this, void 0, void 0, (function*() {
          const Ui = (yield this.dbPromise).transaction("store", ii).objectStore("store");
          return ui(Ui)
        }))
      }
      setItem(ii, ui) {
        return this.tx("readwrite", (Ui => Ui.put(ui, ii))).then()
      }
      getItem(ii) {
        return ei.__awaiter(this, void 0, void 0, (function*() {
          const ui = yield this.tx("readonly", (ui => ui.get(ii)));
          return new Promise((ii => {
            ui.onsuccess = () => ii(ui.result)
          }))
        }))
      }
      removeItem(ii) {
        return this.tx("readwrite", (ui => ui.delete(ii))).then()
      }
    }
    ui.getItem = function(ii, ui) {
      const Ui = Wi().getItem(ii);
      "undefined" !== typeof Promise && Ui instanceof Promise ? Ui.then((ii => ui(ii))) : ui(Ui)
    }, ui.removeItem = function(ii) {
      Wi().removeItem(ii)
    }, ui.setItem = function(ii, ui) {
      Wi().setItem(ii, ui)
    }
  },
  13737: (ii, ui) => {
    ui.createNanoEvents = () => ({
      emit(ii) {
        let ui = this.events[ii] || [];
        for (var Ui = arguments.length, ei = new Array(Ui > 1 ? Ui - 1 : 0), Ri = 1; Ri < Ui; Ri++) ei[Ri - 1] = arguments[Ri];
        for (let Wi = 0, mi = ui.length; Wi < mi; Wi++) ui[Wi](...ei)
      },
      events: {},
      on(ii, ui) {
        var Ui;
        return (null === (Ui = this.events[ii]) || void 0 === Ui ? void 0 : Ui.push(ui)) || (this.events[ii] = [ui]), () => {
          var Ui;
          this.events[ii] = null === (Ui = this.events[ii]) || void 0 === Ui ? void 0 : Ui.filter((ii => ui !== ii))
        }
      }
    })
  },
  13739: (ii, ui) => {
    class Ui {
      constructor() {
        this.handlers = []
      }
      register(ii) {
        return this.handlers.push(ii), this
      }
      invoke() {
        for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
        this.handlers.forEach((ii => ii.apply(this, ui)))
      }
      invokeAsync() {
        for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
        return Promise.all(this.handlers.map((ii => ii.apply(this, ui))))
      }
      remove(ii) {
        const ui = this.handlers.indexOf(ii);
        this.handlers[ui] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    ui.EventEmitter = Ui, ui.createSignal = function() {
      const ii = new Ui;

      function ui(ui) {
        return ii.register(ui, null === this)
      }
      return ui.once = ui => {
        const Ui = function() {
          for (var ei = arguments.length, Ri = new Array(ei), Wi = 0; Wi < ei; Wi++) Ri[Wi] = arguments[Wi];
          ui.apply(this, Ri), ii.remove(Ui)
        };
        ii.register(Ui)
      }, ui.remove = ui => ii.remove(ui), ui.invoke = function() {
        return ii.invoke(...arguments)
      }, ui.invokeAsync = function() {
        return ii.invokeAsync(...arguments)
      }, ui.clear = () => ii.clear(), ui
    }
  },
  13698: (ii, ui) => {
    var Ui;
    ui.CloseCode = void 0, (Ui = ui.CloseCode || (ui.CloseCode = {}))[Ui.CONSENTED = 4e3] = "CONSENTED", Ui[Ui.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class ei extends Error {
      constructor(ii, ui) {
        super(ui), this.name = "ServerError", this.code = ii
      }
    }
    class Ri extends Error {
      constructor(ii) {
        super(ii), this.name = "AbortError"
      }
    }
    ui.AbortError = Ri, ui.ServerError = ei
  },
  13670: (ii, ui, Ui) => {
    Ui(13676);
    var ei = Ui(13685),
      Ri = Ui(13726),
      Wi = Ui(13702),
      mi = Ui(13764),
      li = Ui(13698),
      Gi = Ui(13747),
      Ii = Ui(13781),
      vi = Ui(13734);
    vi.registerSerializer("schema", Gi.vy), vi.registerSerializer("none", Ii.NoneSerializer), ui.Client = ei.Client, ui.MatchMakeError = ei.MatchMakeError, Object.defineProperty(ui, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return Ri.ErrorCode
      }
    }), Object.defineProperty(ui, "Protocol", {
      enumerable: !0,
      get: function() {
        return Ri.Protocol
      }
    }), ui.bD = Wi.bD, ui.Auth = mi.Auth, ui.ServerError = li.ServerError, ui.vy = Gi.vy, ui.getStateCallbacks = Gi.getStateCallbacks, ui.registerSerializer = vi.registerSerializer
  },
  13676: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = ii => null !== ii && "object" === typeof ii && ii.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  13781: (ii, ui) => {
    ui.NoneSerializer = class {
      setState(ii) {}
      getState() {
        return null
      }
      patch(ii) {}
      teardown() {}
      handshake(ii) {}
    }
  },
  13747: (ii, ui, Ui) => {
    var ei = Ui(13712);
    ui.vy = class {
      setState(ii, ui) {
        this.gS.decode(ii, ui)
      }
      getState() {
        return this.state
      }
      patch(ii, ui) {
        return this.gS.decode(ii, ui)
      }
      teardown() {
        this.gS.root.clearRefs()
      }
      handshake(ii, ui) {
        this.state ? (ei.Reflection.decode(ii, ui), this.gS = new ei.Decoder(this.state)) : (this.gS = ei.Reflection.decode(ii, ui), this.state = this.gS.state)
      }
    }, ui.getStateCallbacks = function(ii) {
      try {
        return ei.getDecoderStateCallbacks(ii.cX.gS)
      } catch (ui) {
        return
      }
    }
  },
  13734: (ii, ui) => {
    const Ui = {};
    ui.getSerializer = function(ii) {
      const ui = Ui[ii];
      if (!ui) throw new Error("missing serializer: " + ii);
      return ui
    }, ui.registerSerializer = function(ii, ui) {
      Ui[ii] = ui
    }
  },
  13710: (ii, ui, Ui) => {
    var ei = Ui(13691),
      Ri = Ui(13712);
    ui.H3TransportTransport = class {
      constructor(ii) {
        this.events = ii, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ui = ui.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(ui.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(ii, Ui), this.wt.ready.then((ii => {
          console.log("WebTransport ready!", ii), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((ii => {
            this.reader = ii.value.readable.getReader(), this.writer = ii.value.writable.getWriter(), this.sendSeatReservation(ui.room.roomId, ui.sessionId, ui.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((ii => {
            console.error("failed to read incoming stream", ii), console.error("TODO: close the connection")
          }))
        })).catch((ii => {
          console.log("WebTransport not ready!", ii), this._close()
        })), this.wt.closed.then((ii => {
          console.log("WebTransport closed w/ success", ii), this.events.onclose({
            code: ii.closeCode,
            reason: ii.reason
          })
        })).catch((ii => {
          console.log("WebTransport closed w/ error", ii), this.events.onerror(ii), this.events.onclose({
            code: ii.closeCode,
            reason: ii.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(ii) {
        const ui = Ri.encode.number(this.lengthPrefixBuffer, ii.length, {
            offset: 0
          }),
          Ui = new Uint8Array(ui + ii.length);
        Ui.set(this.lengthPrefixBuffer.subarray(0, ui), 0), Ui.set(ii, ui), this.writer.write(Ui)
      }
      sendUnreliable(ii) {
        const ui = Ri.encode.number(this.lengthPrefixBuffer, ii.length, {
            offset: 0
          }),
          Ui = new Uint8Array(ui + ii.length);
        Ui.set(this.lengthPrefixBuffer.subarray(0, ui), 0), Ui.set(ii, ui), this.unreliableWriter.write(Ui)
      }
      close(ii, ui) {
        try {
          this.wt.close({
            closeCode: ii,
            reason: ui
          })
        } catch (Ui) {
          console.error(Ui)
        }
      }
      readIncomingData() {
        return ei.__awaiter(this, void 0, void 0, (function*() {
          let ii;
          for (; this.isOpen;) {
            try {
              ii = yield this.reader.read();
              const ui = ii.value,
                Ui = {
                  offset: 0
                };
              do {
                const ii = Ri.decode.number(ui, Ui);
                this.events.onmessage({
                  data: ui.subarray(Ui.offset, Ui.offset + ii)
                }), Ui.offset += ii
              } while (Ui.offset < ui.length)
            } catch (ui) {
              -1 === ui.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", ui);
              break
            }
            if (ii.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return ei.__awaiter(this, void 0, void 0, (function*() {
          let ii;
          for (; this.isOpen;) {
            try {
              ii = yield this.unreliableReader.read();
              const ui = ii.value,
                Ui = {
                  offset: 0
                };
              do {
                const ii = Ri.decode.number(ui, Ui);
                this.events.onmessage({
                  data: ui.subarray(Ui.offset, Ui.offset + ii)
                }), Ui.offset += ii
              } while (Ui.offset < ui.length)
            } catch (ui) {
              -1 === ui.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", ui);
              break
            }
            if (ii.done) break
          }
        }))
      }
      sendSeatReservation(ii, ui, Ui) {
        const ei = {
            offset: 0
          },
          Wi = [];
        Ri.encode.string(Wi, ii, ei), Ri.encode.string(Wi, ui, ei), Ui && Ri.encode.string(Wi, Ui, ei), this.writer.write(new Uint8Array(Wi).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  13717: (ii, ui, Ui) => {
    var ei = Ui(13721);
    const Ri = globalThis.WebSocket || ei;
    ui.WebSocketTransport = class {
      constructor(ii) {
        this.events = ii
      }
      send(ii) {
        this.ws.send(ii)
      }
      sendUnreliable(ii) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(ii, ui) {
        try {
          this.ws = new Ri(ii, {
            headers: ui,
            protocols: this.protocols
          })
        } catch (Ui) {
          this.ws = new Ri(ii, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(ii, ui) {
        this.ws.close(ii, ui)
      }
      get isOpen() {
        return this.ws.readyState === Ri.OPEN
      }
    }
  },
  13721: ii => {
    ii.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  13759: (ii, ui, Ui) => {
    function ei(ii, ui) {
      ui.headers = ii.headers || {}, ui.statusMessage = ii.statusText, ui.statusCode = ii.status, ui.data = ii.response
    }

    function Ri(ii, ui, Ui) {
      return new Promise((function(Ri, Wi) {
        Ui = Ui || {};
        var mi, li, Gi, Ii = new XMLHttpRequest,
          vi = Ui.body,
          Si = Ui.headers || {};
        for (mi in Ui.timeout && (Ii.timeout = Ui.timeout), Ii.ontimeout = Ii.onerror = function(ii) {
            ii.timeout = "timeout" == ii.type, Wi(ii)
          }, Ii.onabort = function(ii) {
            ii.aborted = !0, Wi(ii)
          }, Ii.open(ii, ui.href || ui), Ii.onload = function() {
            for (Gi = Ii.getAllResponseHeaders().trim().split(/[\r\n]+/), ei(Ii, Ii); li = Gi.shift();) li = li.split(": "), Ii.headers[li.shift().toLowerCase()] = li.join(": ");
            if ((li = Ii.headers["content-type"]) && ~li.indexOf("application/json")) try {
              Ii.data = JSON.parse(Ii.data, Ui.reviver)
            } catch (ii) {
              return ei(Ii, ii), Wi(ii)
            }(Ii.status >= 400 ? Wi : Ri)(Ii)
          }, typeof FormData < "u" && vi instanceof FormData || vi && "object" == typeof vi && (Si["content-type"] = "application/json", vi = JSON.stringify(vi)), Ii.withCredentials = !!Ui.withCredentials, Si) Ii.setRequestHeader(mi, Si[mi]);
        Ii.send(vi), Ui.signal && Ui.signal.addEventListener("abort", (function() {
          Ii.abort()
        }))
      }))
    }
    Ui.r(ui), Ui.d(ui, {
      del: () => Gi,
      get: () => Wi,
      patch: () => li,
      post: () => mi,
      put: () => Ii,
      send: () => Ri
    });
    var Wi = Ri.bind(Ri, "GET"),
      mi = Ri.bind(Ri, "POST"),
      li = Ri.bind(Ri, "PATCH"),
      Gi = Ri.bind(Ri, "DELETE"),
      Ii = Ri.bind(Ri, "PUT")
  },
  13750: (ii, ui, Ui) => {
    var ei, Ri, Wi;
    Ui.r(ui), Ui.d(ui, {
      ALWAYS: () => wu,
      C1: () => Oi,
      DECIMAL_FIT: () => pu,
      DECIMAL_ROUND: () => Bu,
      Decoder: () => vu,
      Encoder: () => bu,
      FLOAT32_OPTIONS: () => Xu,
      NEVER: () => Ju,
      Packr: () => Nu,
      RESERVE_START_SPACE: () => iU,
      RESET_BUFFER_MODE: () => Cu,
      REUSE_BUFFER_MODE: () => Lu,
      Unpackr: () => ki,
      addExtension: () => Fu,
      clearSource: () => Gu,
      decode: () => Zu,
      decodeIter: () => uU,
      encode: () => Mu,
      encodeIter: () => UU,
      isNativeAccelerationEnabled: () => Fi,
      mapsAsObjects: () => RU,
      pack: () => Au,
      roundFloat32: () => Ou,
      unpack: () => Pu,
      unpackMultiple: () => Du,
      useRecords: () => eU
    });
    try {
      ei = new TextDecoder
    } catch (WU) {}
    var mi = 0;
    const li = [];
    var Gi, Ii, vi, Si, Pi, Di = li,
      Zi = 0,
      Xi = {},
      Qi = 0,
      zi = 0,
      Yi = [],
      di = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class si {}
    const Oi = new si;
    Oi.name = "MessagePack 0xC1";
    var ti, Ti, qi, gi = !1,
      ri = 2;
    try {
      new Function("")
    } catch (WU) {
      ri = 1 / 0
    }
    class ki {
      constructor(ii) {
        ii && (!1 === ii.useRecords && void 0 === ii.mapsAsObjects && (ii.mapsAsObjects = !0), ii.sequential && !1 !== ii.trusted && (ii.trusted = !0, ii.structures || 0 == ii.useRecords || (ii.structures = [], ii.maxSharedStructures || (ii.maxSharedStructures = 0))), ii.structures ? ii.structures.sharedLength = ii.structures.length : ii.getStructures && ((ii.structures = []).uninitialized = !0, ii.structures.sharedLength = 0), ii.int64AsNumber && (ii.int64AsType = "number")), Object.assign(this, ii)
      }
      unpack(ii, ui) {
        if (Ri) return lu((() => (Gu(), this ? this.unpack(ii, ui) : ki.prototype.unpack.call(di, ii, ui))));
        ii.buffer || ii.constructor !== ArrayBuffer || (ii = "undefined" !== typeof Buffer ? Buffer.from(ii) : new Uint8Array(ii)), "object" === typeof ui ? (Wi = ui.end || ii.length, mi = ui.start || 0) : (mi = 0, Wi = ui > -1 ? ui : ii.length), Zi = 0, zi = 0, Ii = null, Di = li, vi = null, Ri = ii;
        try {
          Pi = ii.dataView || (ii.dataView = new DataView(ii.buffer, ii.byteOffset, ii.byteLength))
        } catch (WU) {
          if (Ri = null, ii instanceof Uint8Array) throw WU;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (ii && "object" == typeof ii ? ii.constructor.name : typeof ii))
        }
        if (this instanceof ki) {
          if (Xi = this, this.structures) return Gi = this.structures, ji(ui);
          (!Gi || Gi.length > 0) && (Gi = [])
        } else Xi = di, (!Gi || Gi.length > 0) && (Gi = []);
        return ji(ui)
      }
      unpackMultiple(ii, ui) {
        let Ui, ei = 0;
        try {
          gi = !0;
          let Ri = ii.length,
            Wi = this ? this.unpack(ii, Ri) : Su.unpack(ii, Ri);
          if (!ui) {
            for (Ui = [Wi]; mi < Ri;) ei = mi, Ui.push(ji());
            return Ui
          }
          if (!1 === ui(Wi, ei, mi)) return;
          for (; mi < Ri;)
            if (ei = mi, !1 === ui(ji(), ei, mi)) return
        } catch (WU) {
          throw WU.lastPosition = ei, WU.values = Ui, WU
        } finally {
          gi = !1, Gu()
        }
      }
      _mergeStructures(ii, ui) {
        Ti && (ii = Ti.call(this, ii)), ii = ii || [], Object.isFrozen(ii) && (ii = ii.map((ii => ii.slice(0))));
        for (let Ui = 0, ei = ii.length; Ui < ei; Ui++) {
          let ui = ii[Ui];
          ui && (ui.isShared = !0, Ui >= 32 && (ui.highByte = Ui - 32 >> 5))
        }
        ii.sharedLength = ii.length;
        for (let Ui in ui || [])
          if (Ui >= 0) {
            let ei = ii[Ui],
              Ri = ui[Ui];
            Ri && (ei && ((ii.restoreStructures || (ii.restoreStructures = []))[Ui] = ei), ii[Ui] = Ri)
          } return this.structures = ii
      }
      decode(ii, ui) {
        return this.unpack(ii, ui)
      }
    }

    function ji(ii) {
      try {
        if (!Xi.trusted && !gi) {
          let ii = Gi.sharedLength || 0;
          ii < Gi.length && (Gi.length = ii)
        }
        let ui;
        if (Xi.randomAccessStructure && Ri[mi] < 64 && Ri[mi] >= 32 && ti ? (ui = ti(Ri, mi, Wi, Xi), Ri = null, ii && ii.lazy || !ui || (ui = ui.toJSON()), mi = Wi) : ui = Vi(), vi && (mi = vi.postBundlePosition, vi = null), gi && (Gi.restoreStructures = null), mi == Wi) Gi && Gi.restoreStructures && ni(), Gi = null, Ri = null, Si && (Si = null);
        else {
          if (mi > Wi) throw new Error("Unexpected end of MessagePack data");
          if (!gi) {
            let ii;
            try {
              ii = JSON.stringify(ui, ((ii, ui) => "bigint" === typeof ui ? `${ui}n` : ui)).slice(0, 100)
            } catch (WU) {
              ii = "(JSON view not available " + WU + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + ii)
          }
        }
        return ui
      } catch (WU) {
        throw Gi && Gi.restoreStructures && ni(), Gu(), (WU instanceof RangeError || WU.message.startsWith("Unexpected end of buffer") || mi > Wi) && (WU.incomplete = !0), WU
      }
    }

    function ni() {
      for (let ii in Gi.restoreStructures) Gi[ii] = Gi.restoreStructures[ii];
      Gi.restoreStructures = null
    }

    function Vi() {
      let ii = Ri[mi++];
      if (ii < 160) {
        if (ii < 128) {
          if (ii < 64) return ii;
          {
            let ui = Gi[63 & ii] || Xi.getStructures && Ni()[63 & ii];
            return ui ? (ui.read || (ui.read = Ei(ui, 63 & ii)), ui.read()) : ii
          }
        }
        if (ii < 144) {
          if (ii -= 128, Xi.mapsAsObjects) {
            let ui = {};
            for (let Ui = 0; Ui < ii; Ui++) {
              let ii = iu();
              "__proto__" === ii && (ii = "__proto_"), ui[ii] = Vi()
            }
            return ui
          } {
            let ui = new Map;
            for (let Ui = 0; Ui < ii; Ui++) ui.set(Vi(), Vi());
            return ui
          }
        } {
          ii -= 144;
          let ui = new Array(ii);
          for (let Ui = 0; Ui < ii; Ui++) ui[Ui] = Vi();
          return Xi.freezeData ? Object.freeze(ui) : ui
        }
      }
      if (ii < 192) {
        let ui = ii - 160;
        if (zi >= mi) return Ii.slice(mi - Qi, (mi += ui) - Qi);
        if (0 == zi && Wi < 140) {
          let ii = ui < 16 ? Ji(ui) : bi(ui);
          if (null != ii) return ii
        }
        return yi(ui)
      } {
        let ui;
        switch (ii) {
          case 192:
            return null;
          case 193:
            return vi ? (ui = Vi(), ui > 0 ? vi[1].slice(vi.position1, vi.position1 += ui) : vi[0].slice(vi.position0, vi.position0 -= ui)) : Oi;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (ui = Ri[mi++], void 0 === ui) throw new Error("Unexpected end of buffer");
            return Bi(ui);
          case 197:
            return ui = Pi.getUint16(mi), mi += 2, Bi(ui);
          case 198:
            return ui = Pi.getUint32(mi), mi += 4, Bi(ui);
          case 199:
            return Li(Ri[mi++]);
          case 200:
            return ui = Pi.getUint16(mi), mi += 2, Li(ui);
          case 201:
            return ui = Pi.getUint32(mi), mi += 4, Li(ui);
          case 202:
            if (ui = Pi.getFloat32(mi), Xi.useFloat32 > 2) {
              let ii = Iu[(127 & Ri[mi]) << 1 | Ri[mi + 1] >> 7];
              return mi += 4, (ii * ui + (ui > 0 ? .5 : -.5) | 0) / ii
            }
            return mi += 4, ui;
          case 203:
            return ui = Pi.getFloat64(mi), mi += 8, ui;
          case 204:
            return Ri[mi++];
          case 205:
            return ui = Pi.getUint16(mi), mi += 2, ui;
          case 206:
            return ui = Pi.getUint32(mi), mi += 4, ui;
          case 207:
            return "number" === Xi.int64AsType ? (ui = 4294967296 * Pi.getUint32(mi), ui += Pi.getUint32(mi + 4)) : "string" === Xi.int64AsType ? ui = Pi.getBigUint64(mi).toString() : "auto" === Xi.int64AsType ? (ui = Pi.getBigUint64(mi), ui <= BigInt(2) << BigInt(52) && (ui = Number(ui))) : ui = Pi.getBigUint64(mi), mi += 8, ui;
          case 208:
            return Pi.getInt8(mi++);
          case 209:
            return ui = Pi.getInt16(mi), mi += 2, ui;
          case 210:
            return ui = Pi.getInt32(mi), mi += 4, ui;
          case 211:
            return "number" === Xi.int64AsType ? (ui = 4294967296 * Pi.getInt32(mi), ui += Pi.getUint32(mi + 4)) : "string" === Xi.int64AsType ? ui = Pi.getBigInt64(mi).toString() : "auto" === Xi.int64AsType ? (ui = Pi.getBigInt64(mi), ui >= BigInt(-2) << BigInt(52) && ui <= BigInt(2) << BigInt(52) && (ui = Number(ui))) : ui = Pi.getBigInt64(mi), mi += 8, ui;
          case 212:
            if (ui = Ri[mi++], 114 == ui) return Uu(63 & Ri[mi++]);
            {
              let ii = Yi[ui];
              if (ii) return ii.read ? (mi++, ii.read(Vi())) : ii.noBuffer ? (mi++, ii()) : ii(Ri.subarray(mi, ++mi));
              throw new Error("Unknown extension " + ui)
            }
          case 213:
            return ui = Ri[mi], 114 == ui ? (mi++, Uu(63 & Ri[mi++], Ri[mi++])) : Li(2);
          case 214:
            return Li(4);
          case 215:
            return Li(8);
          case 216:
            return Li(16);
          case 217:
            return ui = Ri[mi++], zi >= mi ? Ii.slice(mi - Qi, (mi += ui) - Qi) : Ki(ui);
          case 218:
            return ui = Pi.getUint16(mi), zi >= (mi += 2) ? Ii.slice(mi - Qi, (mi += ui) - Qi) : ci(ui);
          case 219:
            return ui = Pi.getUint32(mi), zi >= (mi += 4) ? Ii.slice(mi - Qi, (mi += ui) - Qi) : oi(ui);
          case 220:
            return ui = Pi.getUint16(mi), mi += 2, ai(ui);
          case 221:
            return ui = Pi.getUint32(mi), mi += 4, ai(ui);
          case 222:
            return ui = Pi.getUint16(mi), mi += 2, Ai(ui);
          case 223:
            return ui = Pi.getUint32(mi), mi += 4, Ai(ui);
          default:
            if (ii >= 224) return ii - 256;
            if (void 0 === ii) {
              let ii = new Error("Unexpected end of MessagePack data");
              throw ii.incomplete = !0, ii
            }
            throw new Error("Unknown MessagePack token " + ii)
        }
      }
    }
    const Hi = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function Ei(ii, ui) {
      function Ui() {
        if (Ui.count++ > ri) {
          let Ui = ii.read = new Function("r", "return function(){return " + (Xi.freezeData ? "Object.freeze" : "") + "({" + ii.map((ii => "__proto__" === ii ? "__proto_:r()" : Hi.test(ii) ? ii + ":r()" : "[" + JSON.stringify(ii) + "]:r()")).join(",") + "})}")(Vi);
          return 0 === ii.highByte && (ii.read = fi(ui, ii.read)), Ui()
        }
        let ei = {};
        for (let ui = 0, Ui = ii.length; ui < Ui; ui++) {
          let Ui = ii[ui];
          "__proto__" === Ui && (Ui = "__proto_"), ei[Ui] = Vi()
        }
        return Xi.freezeData ? Object.freeze(ei) : ei
      }
      return Ui.count = 0, 0 === ii.highByte ? fi(ui, Ui) : Ui
    }
    const fi = (ii, ui) => function() {
      let Ui = Ri[mi++];
      if (0 === Ui) return ui();
      let ei = ii < 32 ? -(ii + (Ui << 5)) : ii + (Ui << 5),
        Wi = Gi[ei] || Ni()[ei];
      if (!Wi) throw new Error("Record id is not defined for " + ei);
      return Wi.read || (Wi.read = Ei(Wi, ii)), Wi.read()
    };

    function Ni() {
      let ii = lu((() => (Ri = null, Xi.getStructures())));
      return Gi = Xi._mergeStructures(ii, Gi)
    }
    var yi = xi,
      Ki = xi,
      ci = xi,
      oi = xi;
    let Fi = !1;

    function xi(ii) {
      let ui;
      if (ii < 16 && (ui = Ji(ii))) return ui;
      if (ii > 64 && ei) return ei.decode(Ri.subarray(mi, mi += ii));
      const Ui = mi + ii,
        Wi = [];
      for (ui = ""; mi < Ui;) {
        const ii = Ri[mi++];
        if (0 === (128 & ii)) Wi.push(ii);
        else if (192 === (224 & ii)) {
          const ui = 63 & Ri[mi++];
          Wi.push((31 & ii) << 6 | ui)
        } else if (224 === (240 & ii)) {
          const ui = 63 & Ri[mi++],
            Ui = 63 & Ri[mi++];
          Wi.push((31 & ii) << 12 | ui << 6 | Ui)
        } else if (240 === (248 & ii)) {
          let ui = (7 & ii) << 18 | (63 & Ri[mi++]) << 12 | (63 & Ri[mi++]) << 6 | 63 & Ri[mi++];
          ui > 65535 && (ui -= 65536, Wi.push(ui >>> 10 & 1023 | 55296), ui = 56320 | 1023 & ui), Wi.push(ui)
        } else Wi.push(ii);
        Wi.length >= 4096 && (ui += Mi.apply(String, Wi), Wi.length = 0)
      }
      return Wi.length > 0 && (ui += Mi.apply(String, Wi)), ui
    }

    function ai(ii) {
      let ui = new Array(ii);
      for (let Ui = 0; Ui < ii; Ui++) ui[Ui] = Vi();
      return Xi.freezeData ? Object.freeze(ui) : ui
    }

    function Ai(ii) {
      if (Xi.mapsAsObjects) {
        let ui = {};
        for (let Ui = 0; Ui < ii; Ui++) {
          let ii = iu();
          "__proto__" === ii && (ii = "__proto_"), ui[ii] = Vi()
        }
        return ui
      } {
        let ui = new Map;
        for (let Ui = 0; Ui < ii; Ui++) ui.set(Vi(), Vi());
        return ui
      }
    }
    var Mi = String.fromCharCode;

    function bi(ii) {
      let ui = mi,
        Ui = new Array(ii);
      for (let ei = 0; ei < ii; ei++) {
        const ii = Ri[mi++];
        if ((128 & ii) > 0) return void(mi = ui);
        Ui[ei] = ii
      }
      return Mi.apply(String, Ui)
    }

    function Ji(ii) {
      if (ii < 4) {
        if (ii < 2) {
          if (0 === ii) return "";
          {
            let ii = Ri[mi++];
            return (128 & ii) > 1 ? void(mi -= 1) : Mi(ii)
          }
        } {
          let ui = Ri[mi++],
            Ui = Ri[mi++];
          if ((128 & ui) > 0 || (128 & Ui) > 0) return void(mi -= 2);
          if (ii < 3) return Mi(ui, Ui);
          let ei = Ri[mi++];
          return (128 & ei) > 0 ? void(mi -= 3) : Mi(ui, Ui, ei)
        }
      } {
        let ui = Ri[mi++],
          Ui = Ri[mi++],
          ei = Ri[mi++],
          Wi = Ri[mi++];
        if ((128 & ui) > 0 || (128 & Ui) > 0 || (128 & ei) > 0 || (128 & Wi) > 0) return void(mi -= 4);
        if (ii < 6) {
          if (4 === ii) return Mi(ui, Ui, ei, Wi);
          {
            let ii = Ri[mi++];
            return (128 & ii) > 0 ? void(mi -= 5) : Mi(ui, Ui, ei, Wi, ii)
          }
        }
        if (ii < 8) {
          let li = Ri[mi++],
            Gi = Ri[mi++];
          if ((128 & li) > 0 || (128 & Gi) > 0) return void(mi -= 6);
          if (ii < 7) return Mi(ui, Ui, ei, Wi, li, Gi);
          let Ii = Ri[mi++];
          return (128 & Ii) > 0 ? void(mi -= 7) : Mi(ui, Ui, ei, Wi, li, Gi, Ii)
        } {
          let li = Ri[mi++],
            Gi = Ri[mi++],
            Ii = Ri[mi++],
            vi = Ri[mi++];
          if ((128 & li) > 0 || (128 & Gi) > 0 || (128 & Ii) > 0 || (128 & vi) > 0) return void(mi -= 8);
          if (ii < 10) {
            if (8 === ii) return Mi(ui, Ui, ei, Wi, li, Gi, Ii, vi);
            {
              let ii = Ri[mi++];
              return (128 & ii) > 0 ? void(mi -= 9) : Mi(ui, Ui, ei, Wi, li, Gi, Ii, vi, ii)
            }
          }
          if (ii < 12) {
            let Si = Ri[mi++],
              Pi = Ri[mi++];
            if ((128 & Si) > 0 || (128 & Pi) > 0) return void(mi -= 10);
            if (ii < 11) return Mi(ui, Ui, ei, Wi, li, Gi, Ii, vi, Si, Pi);
            let Di = Ri[mi++];
            return (128 & Di) > 0 ? void(mi -= 11) : Mi(ui, Ui, ei, Wi, li, Gi, Ii, vi, Si, Pi, Di)
          } {
            let Si = Ri[mi++],
              Pi = Ri[mi++],
              Di = Ri[mi++],
              Zi = Ri[mi++];
            if ((128 & Si) > 0 || (128 & Pi) > 0 || (128 & Di) > 0 || (128 & Zi) > 0) return void(mi -= 12);
            if (ii < 14) {
              if (12 === ii) return Mi(ui, Ui, ei, Wi, li, Gi, Ii, vi, Si, Pi, Di, Zi);
              {
                let ii = Ri[mi++];
                return (128 & ii) > 0 ? void(mi -= 13) : Mi(ui, Ui, ei, Wi, li, Gi, Ii, vi, Si, Pi, Di, Zi, ii)
              }
            } {
              let Xi = Ri[mi++],
                Qi = Ri[mi++];
              if ((128 & Xi) > 0 || (128 & Qi) > 0) return void(mi -= 14);
              if (ii < 15) return Mi(ui, Ui, ei, Wi, li, Gi, Ii, vi, Si, Pi, Di, Zi, Xi, Qi);
              let zi = Ri[mi++];
              return (128 & zi) > 0 ? void(mi -= 15) : Mi(ui, Ui, ei, Wi, li, Gi, Ii, vi, Si, Pi, Di, Zi, Xi, Qi, zi)
            }
          }
        }
      }
    }

    function wi() {
      let ii, ui = Ri[mi++];
      if (ui < 192) ii = ui - 160;
      else switch (ui) {
        case 217:
          ii = Ri[mi++];
          break;
        case 218:
          ii = Pi.getUint16(mi), mi += 2;
          break;
        case 219:
          ii = Pi.getUint32(mi), mi += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return xi(ii)
    }

    function Bi(ii) {
      return Xi.copyBuffers ? Uint8Array.prototype.slice.call(Ri, mi, mi += ii) : Ri.subarray(mi, mi += ii)
    }

    function Li(ii) {
      let ui = Ri[mi++];
      if (Yi[ui]) {
        let Ui;
        return Yi[ui](Ri.subarray(mi, Ui = mi += ii), (ii => {
          mi = ii;
          try {
            return Vi()
          } finally {
            mi = Ui
          }
        }))
      }
      throw new Error("Unknown extension type " + ui)
    }
    var Ci = new Array(4096);

    function iu() {
      let ii = Ri[mi++];
      if (!(ii >= 160 && ii < 192)) return mi--, uu(Vi());
      if (ii -= 160, zi >= mi) return Ii.slice(mi - Qi, (mi += ii) - Qi);
      if (!(0 == zi && Wi < 180)) return yi(ii);
      let ui, Ui = 4095 & (ii << 5 ^ (ii > 1 ? Pi.getUint16(mi) : ii > 0 ? Ri[mi] : 0)),
        ei = Ci[Ui],
        li = mi,
        Gi = mi + ii - 3,
        vi = 0;
      if (ei && ei.bytes == ii) {
        for (; li < Gi;) {
          if (ui = Pi.getUint32(li), ui != ei[vi++]) {
            li = 1879048192;
            break
          }
          li += 4
        }
        for (Gi += 3; li < Gi;)
          if (ui = Ri[li++], ui != ei[vi++]) {
            li = 1879048192;
            break
          } if (li === Gi) return mi = li, ei.string;
        Gi -= 3, li = mi
      }
      for (ei = [], Ci[Ui] = ei, ei.bytes = ii; li < Gi;) ui = Pi.getUint32(li), ei.push(ui), li += 4;
      for (Gi += 3; li < Gi;) ui = Ri[li++], ei.push(ui);
      let Si = ii < 16 ? Ji(ii) : bi(ii);
      return ei.string = null != Si ? Si : yi(ii)
    }

    function uu(ii) {
      if ("string" === typeof ii) return ii;
      if ("number" === typeof ii || "boolean" === typeof ii || "bigint" === typeof ii) return ii.toString();
      if (null == ii) return ii + "";
      if (Xi.allowArraysInMapKeys && Array.isArray(ii) && ii.flat().every((ii => ["string", "number", "boolean", "bigint"].includes(typeof ii)))) return ii.flat().toString();
      throw new Error("Invalid property type for record: " + typeof ii)
    }
    const Uu = (ii, ui) => {
      let Ui = Vi().map(uu),
        ei = ii;
      void 0 !== ui && (ii = ii < 32 ? -((ui << 5) + ii) : (ui << 5) + ii, Ui.highByte = ui);
      let Ri = Gi[ii];
      return Ri && (Ri.isShared || gi) && ((Gi.restoreStructures || (Gi.restoreStructures = []))[ii] = Ri), Gi[ii] = Ui, Ui.read = Ei(Ui, ei), Ui.read()
    };
    Yi[0] = () => {}, Yi[0].noBuffer = !0, Yi[66] = ii => {
      let ui = ii.length,
        Ui = BigInt(128 & ii[0] ? ii[0] - 256 : ii[0]);
      for (let ei = 1; ei < ui; ei++) Ui <<= BigInt(8), Ui += BigInt(ii[ei]);
      return Ui
    };
    let eu = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    Yi[101] = () => {
      let ii = Vi();
      return (eu[ii[0]] || Error)(ii[1], {
        cause: ii[2]
      })
    }, Yi[105] = ii => {
      if (!1 === Xi.structuredClone) throw new Error("Structured clone extension is disabled");
      let ui = Pi.getUint32(mi - 4);
      Si || (Si = new Map);
      let Ui, ei = Ri[mi];
      Ui = ei >= 144 && ei < 160 || 220 == ei || 221 == ei ? [] : {};
      let Wi = {
        target: Ui
      };
      Si.set(ui, Wi);
      let li = Vi();
      return Wi.used ? Object.assign(Ui, li) : (Wi.target = li, li)
    }, Yi[112] = ii => {
      if (!1 === Xi.structuredClone) throw new Error("Structured clone extension is disabled");
      let ui = Pi.getUint32(mi - 4),
        Ui = Si.get(ui);
      return Ui.used = !0, Ui.target
    }, Yi[115] = () => new Set(Vi());
    const Ru = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((ii => ii + "Array"));
    let Wu = "object" === typeof globalThis ? globalThis : window;
    Yi[116] = ii => {
      let ui = ii[0],
        Ui = Ru[ui];
      if (!Ui) {
        if (16 === ui) {
          let ui = new ArrayBuffer(ii.length - 1);
          return new Uint8Array(ui).set(ii.subarray(1)), ui
        }
        throw new Error("Could not find typed array for code " + ui)
      }
      return new Wu[Ui](Uint8Array.prototype.slice.call(ii, 1).buffer)
    }, Yi[120] = () => {
      let ii = Vi();
      return new RegExp(ii[0], ii[1])
    };
    const mu = [];

    function lu(ii) {
      qi && qi();
      let ui = Wi,
        Ui = mi,
        ei = Zi,
        li = Qi,
        Yi = zi,
        di = Ii,
        si = Di,
        Oi = Si,
        ti = vi,
        Ti = new Uint8Array(Ri.slice(0, Wi)),
        ri = Gi,
        ki = Gi.slice(0, Gi.length),
        ji = Xi,
        ni = gi,
        Vi = ii();
      return Wi = ui, mi = Ui, Zi = ei, Qi = li, zi = Yi, Ii = di, Di = si, Si = Oi, vi = ti, Ri = Ti, gi = ni, (Gi = ri).splice(0, Gi.length, ...ki), Xi = ji, Pi = new DataView(Ri.buffer, Ri.byteOffset, Ri.byteLength), Vi
    }

    function Gu() {
      Ri = null, Si = null, Gi = null
    }
    Yi[98] = ii => {
      let ui = (ii[0] << 24) + (ii[1] << 16) + (ii[2] << 8) + ii[3],
        Ui = mi;
      return mi += ui - ii.length, vi = mu, (vi = [wi(), wi()]).position0 = 0, vi.position1 = 0, vi.postBundlePosition = mi, mi = Ui, Vi()
    }, Yi[255] = ii => 4 == ii.length ? new Date(1e3 * (16777216 * ii[0] + (ii[1] << 16) + (ii[2] << 8) + ii[3])) : 8 == ii.length ? new Date(((ii[0] << 22) + (ii[1] << 14) + (ii[2] << 6) + (ii[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & ii[3]) + 16777216 * ii[4] + (ii[5] << 16) + (ii[6] << 8) + ii[7])) : 12 == ii.length ? new Date(((ii[0] << 24) + (ii[1] << 16) + (ii[2] << 8) + ii[3]) / 1e6 + 1e3 * ((128 & ii[4] ? -281474976710656 : 0) + 1099511627776 * ii[6] + 4294967296 * ii[7] + 16777216 * ii[8] + (ii[9] << 16) + (ii[10] << 8) + ii[11])) : new Date("invalid");
    const Iu = new Array(147);
    for (let mU = 0; mU < 256; mU++) Iu[mU] = +("1e" + Math.floor(45.15 - .30103 * mU));
    const vu = ki;
    var Su = new ki({
      useRecords: !1
    });
    const Pu = Su.unpack,
      Du = Su.unpackMultiple,
      Zu = Su.unpack,
      Xu = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let Qu, zu, Yu, du = new Float32Array(1),
      su = new Uint8Array(du.buffer, 0, 4);

    function Ou(ii) {
      du[0] = ii;
      let ui = Iu[(127 & su[3]) << 1 | su[2] >> 7];
      return (ui * ii + (ii > 0 ? .5 : -.5) | 0) / ui
    }
    try {
      Qu = new TextEncoder
    } catch (WU) {}
    const tu = "undefined" !== typeof Buffer,
      Tu = tu ? function(ii) {
        return Buffer.allocUnsafeSlow(ii)
      } : Uint8Array,
      qu = tu ? Buffer : Uint8Array,
      hu = tu ? 4294967296 : 2144337920;
    let gu, ru, ku, ju, nu, Vu = 0,
      Hu = null;
    const Eu = /[\u0080-\uFFFF]/,
      fu = Symbol("record-id");
    class Nu extends ki {
      constructor(ii) {
        let ui, Ui, ei, Ri;
        super(ii), this.offset = 0;
        let Wi = qu.prototype.utf8Write ? function(ii, ui) {
            return gu.utf8Write(ii, ui, gu.byteLength - ui)
          } : !(!Qu || !Qu.encodeInto) && function(ii, ui) {
            return Qu.encodeInto(ii, gu.subarray(ui)).written
          },
          mi = this;
        ii || (ii = {});
        let li = ii && ii.sequential,
          Gi = ii.structures || ii.saveStructures,
          Ii = ii.maxSharedStructures;
        if (null == Ii && (Ii = Gi ? 32 : 0), Ii > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        ii.structuredClone && void 0 == ii.moreTypes && (this.moreTypes = !0);
        let vi = ii.maxOwnStructures;
        null == vi && (vi = Gi ? 32 : 64), this.structures || 0 == ii.useRecords || (this.structures = []);
        let Si = Ii > 32 || vi + Ii > 64,
          Pi = Ii + 64,
          Di = Ii + vi + 64;
        if (Di > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let Zi = [],
          Xi = 0,
          Qi = 0;
        this.pack = this.encode = function(ii, Wi) {
          if (gu || (gu = new Tu(8192), ku = gu.dataView || (gu.dataView = new DataView(gu.buffer, 0, 8192)), Vu = 0), ju = gu.length - 10, ju - Vu < 2048 ? (gu = new Tu(gu.length), ku = gu.dataView || (gu.dataView = new DataView(gu.buffer, 0, gu.length)), ju = gu.length - 10, Vu = 0) : Vu = Vu + 7 & 2147483640, ui = Vu, Wi & iU && (Vu += 255 & Wi), Ri = mi.structuredClone ? new Map : null, mi.bundleStrings && "string" !== typeof ii ? (Hu = [], Hu.size = 1 / 0) : Hu = null, ei = mi.structures, ei) {
            ei.uninitialized && (ei = mi._mergeStructures(mi.getStructures()));
            let ii = ei.sharedLength || 0;
            if (ii > Ii) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + ei.sharedLength);
            if (!ei.transitions) {
              ei.transitions = Object.create(null);
              for (let ui = 0; ui < ii; ui++) {
                let ii = ei[ui];
                if (!ii) continue;
                let Ui, Ri = ei.transitions;
                for (let ui = 0, ei = ii.length; ui < ei; ui++) {
                  let ei = ii[ui];
                  Ui = Ri[ei], Ui || (Ui = Ri[ei] = Object.create(null)), Ri = Ui
                }
                Ri[fu] = ui + 64
              }
              this.lastNamedStructuresLength = ii
            }
            li || (ei.nextId = ii + 64)
          }
          let Gi;
          Ui && (Ui = !1);
          try {
            mi.randomAccessStructure && ii && ii.constructor && ii.constructor === Object ? ki(ii) : di(ii);
            let Ui = Hu;
            if (Hu && ou(ui, di, 0), Ri && Ri.idsToInsert) {
              let ii = Ri.idsToInsert.sort(((ii, ui) => ii.offset > ui.offset ? 1 : -1)),
                ei = ii.length,
                Wi = -1;
              for (; Ui && ei > 0;) {
                let Ri = ii[--ei].offset + ui;
                Ri < Ui.stringsPosition + ui && -1 === Wi && (Wi = 0), Ri > Ui.position + ui ? Wi >= 0 && (Wi += 6) : (Wi >= 0 && (ku.setUint32(Ui.position + ui, ku.getUint32(Ui.position + ui) + Wi), Wi = -1), Ui = Ui.previous, ei++)
              }
              Wi >= 0 && Ui && ku.setUint32(Ui.position + ui, ku.getUint32(Ui.position + ui) + Wi), Vu += 6 * ii.length, Vu > ju && qi(Vu), mi.offset = Vu;
              let li = function(ii, ui) {
                let Ui, ei = 6 * ui.length,
                  Ri = ii.length - ei;
                for (; Ui = ui.pop();) {
                  let ui = Ui.offset,
                    Wi = Ui.id;
                  ii.copyWithin(ui + ei, ui, Ri), ei -= 6;
                  let mi = ui + ei;
                  ii[mi++] = 214, ii[mi++] = 105, ii[mi++] = Wi >> 24, ii[mi++] = Wi >> 16 & 255, ii[mi++] = Wi >> 8 & 255, ii[mi++] = 255 & Wi, Ri = ui
                }
                return ii
              }(gu.subarray(ui, Vu), ii);
              return Ri = null, li
            }
            return mi.offset = Vu, Wi & Lu ? (gu.start = ui, gu.end = Vu, gu) : gu.subarray(ui, Vu)
          } catch (WU) {
            throw Gi = WU, WU
          } finally {
            if (ei && (zi(), Ui && mi.saveStructures)) {
              let Ui = ei.sharedLength || 0,
                Ri = gu.subarray(ui, Vu),
                li = xu(ei, mi);
              if (!Gi) return !1 === mi.saveStructures(li, li.isCompatible) ? mi.pack(ii, Wi) : (mi.lastNamedStructuresLength = Ui, gu.length > 1073741824 && (gu = null), Ri)
            }
            gu.length > 1073741824 && (gu = null), Wi & Cu && (Vu = ui)
          }
        };
        const zi = () => {
            Qi < 10 && Qi++;
            let ii = ei.sharedLength || 0;
            if (ei.length > ii && !li && (ei.length = ii), Xi > 1e4) ei.transitions = null, Qi = 0, Xi = 0, Zi.length > 0 && (Zi = []);
            else if (Zi.length > 0 && !li) {
              for (let ii = 0, ui = Zi.length; ii < ui; ii++) Zi[ii][fu] = 0;
              Zi = []
            }
          },
          Yi = ii => {
            var ui = ii.length;
            ui < 16 ? gu[Vu++] = 144 | ui : ui < 65536 ? (gu[Vu++] = 220, gu[Vu++] = ui >> 8, gu[Vu++] = 255 & ui) : (gu[Vu++] = 221, ku.setUint32(Vu, ui), Vu += 4);
            for (let Ui = 0; Ui < ui; Ui++) di(ii[Ui])
          },
          di = ii => {
            Vu > ju && (gu = qi(Vu));
            var Ui, ei = typeof ii;
            if ("string" === ei) {
              let ei, Ri = ii.length;
              if (Hu && Ri >= 4 && Ri < 4096) {
                if ((Hu.size += Ri) > 21760) {
                  let ii, Ui, ei = (Hu[0] ? 3 * Hu[0].length + Hu[1].length : 0) + 10;
                  Vu + ei > ju && (gu = qi(Vu + ei)), Hu.position ? (Ui = Hu, gu[Vu] = 200, Vu += 3, gu[Vu++] = 98, ii = Vu - ui, Vu += 4, ou(ui, di, 0), ku.setUint16(ii + ui - 3, Vu - ui - ii)) : (gu[Vu++] = 214, gu[Vu++] = 98, ii = Vu - ui, Vu += 4), Hu = ["", ""], Hu.previous = Ui, Hu.size = 0, Hu.position = ii
                }
                let Ui = Eu.test(ii);
                return Hu[Ui ? 0 : 1] += ii, gu[Vu++] = 193, void di(Ui ? -Ri : Ri)
              }
              ei = Ri < 32 ? 1 : Ri < 256 ? 2 : Ri < 65536 ? 3 : 5;
              let mi = 3 * Ri;
              if (Vu + mi > ju && (gu = qi(Vu + mi)), Ri < 64 || !Wi) {
                let ui, Wi, mi, li = Vu + ei;
                for (ui = 0; ui < Ri; ui++) Wi = ii.charCodeAt(ui), Wi < 128 ? gu[li++] = Wi : Wi < 2048 ? (gu[li++] = Wi >> 6 | 192, gu[li++] = 63 & Wi | 128) : 55296 === (64512 & Wi) && 56320 === (64512 & (mi = ii.charCodeAt(ui + 1))) ? (Wi = 65536 + ((1023 & Wi) << 10) + (1023 & mi), ui++, gu[li++] = Wi >> 18 | 240, gu[li++] = Wi >> 12 & 63 | 128, gu[li++] = Wi >> 6 & 63 | 128, gu[li++] = 63 & Wi | 128) : (gu[li++] = Wi >> 12 | 224, gu[li++] = Wi >> 6 & 63 | 128, gu[li++] = 63 & Wi | 128);
                Ui = li - Vu - ei
              } else Ui = Wi(ii, Vu + ei);
              Ui < 32 ? gu[Vu++] = 160 | Ui : Ui < 256 ? (ei < 2 && gu.copyWithin(Vu + 2, Vu + 1, Vu + 1 + Ui), gu[Vu++] = 217, gu[Vu++] = Ui) : Ui < 65536 ? (ei < 3 && gu.copyWithin(Vu + 3, Vu + 2, Vu + 2 + Ui), gu[Vu++] = 218, gu[Vu++] = Ui >> 8, gu[Vu++] = 255 & Ui) : (ei < 5 && gu.copyWithin(Vu + 5, Vu + 3, Vu + 3 + Ui), gu[Vu++] = 219, ku.setUint32(Vu, Ui), Vu += 4), Vu += Ui
            } else if ("number" === ei)
              if (ii >>> 0 === ii) ii < 32 || ii < 128 && !1 === this.useRecords || ii < 64 && !this.randomAccessStructure ? gu[Vu++] = ii : ii < 256 ? (gu[Vu++] = 204, gu[Vu++] = ii) : ii < 65536 ? (gu[Vu++] = 205, gu[Vu++] = ii >> 8, gu[Vu++] = 255 & ii) : (gu[Vu++] = 206, ku.setUint32(Vu, ii), Vu += 4);
              else if ((ii | 0) === ii) ii >= -32 ? gu[Vu++] = 256 + ii : ii >= -128 ? (gu[Vu++] = 208, gu[Vu++] = ii + 256) : ii >= -32768 ? (gu[Vu++] = 209, ku.setInt16(Vu, ii), Vu += 2) : (gu[Vu++] = 210, ku.setInt32(Vu, ii), Vu += 4);
            else {
              let ui;
              if ((ui = this.useFloat32) > 0 && ii < 4294967296 && ii >= -2147483648) {
                let Ui;
                if (gu[Vu++] = 202, ku.setFloat32(Vu, ii), ui < 4 || ((Ui = ii * Iu[(127 & gu[Vu]) << 1 | gu[Vu + 1] >> 7]) | 0) === Ui) return void(Vu += 4);
                Vu--
              }
              gu[Vu++] = 203, ku.setFloat64(Vu, ii), Vu += 8
            } else if ("object" === ei || "function" === ei)
              if (ii) {
                if (Ri) {
                  let Ui = Ri.get(ii);
                  if (Ui) {
                    if (!Ui.id) {
                      let ii = Ri.idsToInsert || (Ri.idsToInsert = []);
                      Ui.id = ii.push(Ui)
                    }
                    return gu[Vu++] = 214, gu[Vu++] = 112, ku.setUint32(Vu, Ui.id), void(Vu += 4)
                  }
                  Ri.set(ii, {
                    offset: Vu - ui
                  })
                }
                let Wi = ii.constructor;
                if (Wi === Object) Ti(ii);
                else if (Wi === Array) Yi(ii);
                else if (Wi === Map)
                  if (this.mapAsEmptyObject) gu[Vu++] = 128;
                  else {
                    (Ui = ii.size) < 16 ? gu[Vu++] = 128 | Ui : Ui < 65536 ? (gu[Vu++] = 222, gu[Vu++] = Ui >> 8, gu[Vu++] = 255 & Ui) : (gu[Vu++] = 223, ku.setUint32(Vu, Ui), Vu += 4);
                    for (let [ui, Ui] of ii) di(ui), di(Ui)
                  }
                else {
                  for (let ui = 0, Ui = zu.length; ui < Ui; ui++) {
                    if (ii instanceof Yu[ui]) {
                      let Ui = zu[ui];
                      if (Ui.write) {
                        Ui.type && (gu[Vu++] = 212, gu[Vu++] = Ui.type, gu[Vu++] = 0);
                        let ui = Ui.write.call(this, ii);
                        return void(ui === ii ? Array.isArray(ii) ? Yi(ii) : Ti(ii) : di(ui))
                      }
                      let ei, Ri = gu,
                        Wi = ku,
                        mi = Vu;
                      gu = null;
                      try {
                        ei = Ui.pack.call(this, ii, (ii => (gu = Ri, Ri = null, Vu += ii, Vu > ju && qi(Vu), {
                          target: gu,
                          targetView: ku,
                          position: Vu - ii
                        })), di)
                      } finally {
                        Ri && (gu = Ri, ku = Wi, Vu = mi, ju = gu.length - 10)
                      }
                      return void(ei && (ei.length + Vu > ju && qi(ei.length + Vu), Vu = cu(ei, gu, Vu, Ui.type)))
                    }
                  }
                  if (Array.isArray(ii)) Yi(ii);
                  else {
                    if (ii.toJSON) {
                      const ui = ii.toJSON();
                      if (ui !== ii) return di(ui)
                    }
                    if ("function" === ei) return di(this.writeFunction && this.writeFunction(ii));
                    Ti(ii)
                  }
                }
              } else gu[Vu++] = 192;
            else if ("boolean" === ei) gu[Vu++] = ii ? 195 : 194;
            else if ("bigint" === ei) {
              if (ii < BigInt(1) << BigInt(63) && ii >= -(BigInt(1) << BigInt(63))) gu[Vu++] = 211, ku.setBigInt64(Vu, ii);
              else if (ii < BigInt(1) << BigInt(64) && ii > 0) gu[Vu++] = 207, ku.setBigUint64(Vu, ii);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return di(ii.toString());
                  if (this.useBigIntExtension && ii < BigInt(2) ** BigInt(1023) && ii > -(BigInt(2) ** BigInt(1023))) {
                    gu[Vu++] = 199, Vu++, gu[Vu++] = 66;
                    let ui, Ui = [];
                    do {
                      let ei = ii & BigInt(255);
                      ui = (ei & BigInt(128)) === (ii < BigInt(0) ? BigInt(128) : BigInt(0)), Ui.push(ei), ii >>= BigInt(8)
                    } while (ii !== BigInt(0) && ii !== BigInt(-1) || !ui);
                    gu[Vu - 2] = Ui.length;
                    for (let ii = Ui.length; ii > 0;) gu[Vu++] = Number(Ui[--ii]);
                    return
                  }
                  throw new RangeError(ii + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                gu[Vu++] = 203, ku.setFloat64(Vu, Number(ii))
              }
              Vu += 8
            } else {
              if ("undefined" !== ei) throw new Error("Unknown type: " + ei);
              this.encodeUndefinedAsNil ? gu[Vu++] = 192 : (gu[Vu++] = 212, gu[Vu++] = 0, gu[Vu++] = 0)
            }
          },
          si = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? ii => {
            let ui;
            if (this.skipValues) {
              ui = [];
              for (let Ui in ii) "function" === typeof ii.hasOwnProperty && !ii.hasOwnProperty(Ui) || this.skipValues.includes(ii[Ui]) || ui.push(Ui)
            } else ui = Object.keys(ii);
            let Ui, ei = ui.length;
            if (ei < 16 ? gu[Vu++] = 128 | ei : ei < 65536 ? (gu[Vu++] = 222, gu[Vu++] = ei >> 8, gu[Vu++] = 255 & ei) : (gu[Vu++] = 223, ku.setUint32(Vu, ei), Vu += 4), this.coercibleKeyAsNumber)
              for (let Ri = 0; Ri < ei; Ri++) {
                Ui = ui[Ri];
                let ei = Number(Ui);
                di(isNaN(ei) ? Ui : ei), di(ii[Ui])
              } else
                for (let Ri = 0; Ri < ei; Ri++) di(Ui = ui[Ri]), di(ii[Ui])
          } : ii => {
            gu[Vu++] = 222;
            let Ui = Vu - ui;
            Vu += 2;
            let ei = 0;
            for (let ui in ii)("function" !== typeof ii.hasOwnProperty || ii.hasOwnProperty(ui)) && (di(ui), di(ii[ui]), ei++);
            if (ei > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            gu[Ui++ + ui] = ei >> 8, gu[Ui + ui] = 255 & ei
          },
          Oi = !1 === this.useRecords ? si : ii.progressiveRecords && !Si ? ii => {
            let Ui, Ri, Wi = ei.transitions || (ei.transitions = Object.create(null)),
              mi = Vu++ - ui;
            for (let li in ii)
              if ("function" !== typeof ii.hasOwnProperty || ii.hasOwnProperty(li)) {
                if (Ui = Wi[li], Ui) Wi = Ui;
                else {
                  let Gi = Object.keys(ii),
                    Ii = Wi;
                  Wi = ei.transitions;
                  let vi = 0;
                  for (let ii = 0, ui = Gi.length; ii < ui; ii++) {
                    let ui = Gi[ii];
                    Ui = Wi[ui], Ui || (Ui = Wi[ui] = Object.create(null), vi++), Wi = Ui
                  }
                  mi + ui + 1 == Vu ? (Vu--, gi(Wi, Gi, vi)) : ri(Wi, Gi, mi, vi), Ri = !0, Wi = Ii[li]
                }
                di(ii[li])
              } if (!Ri) {
              let Ui = Wi[fu];
              Ui ? gu[mi + ui] = Ui : ri(Wi, Object.keys(ii), mi, 0)
            }
          } : ii => {
            let ui, Ui = ei.transitions || (ei.transitions = Object.create(null)),
              Ri = 0;
            for (let ei in ii)("function" !== typeof ii.hasOwnProperty || ii.hasOwnProperty(ei)) && (ui = Ui[ei], ui || (ui = Ui[ei] = Object.create(null), Ri++), Ui = ui);
            let Wi = Ui[fu];
            Wi ? Wi >= 96 && Si ? (gu[Vu++] = 96 + (31 & (Wi -= 96)), gu[Vu++] = Wi >> 5) : gu[Vu++] = Wi : gi(Ui, Ui.__keys__ || Object.keys(ii), Ri);
            for (let ei in ii)("function" !== typeof ii.hasOwnProperty || ii.hasOwnProperty(ei)) && di(ii[ei])
          },
          ti = "function" == typeof this.useRecords && this.useRecords,
          Ti = ti ? ii => {
            ti(ii) ? Oi(ii) : si(ii)
          } : Oi,
          qi = ii => {
            let Ui;
            if (ii > 16777216) {
              if (ii - ui > hu) throw new Error("Packed buffer would be larger than maximum buffer size");
              Ui = Math.min(hu, 4096 * Math.round(Math.max((ii - ui) * (ii > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else Ui = 1 + (Math.max(ii - ui << 2, gu.length - 1) >> 12) << 12;
            let ei = new Tu(Ui);
            return ku = ei.dataView || (ei.dataView = new DataView(ei.buffer, 0, Ui)), ii = Math.min(ii, gu.length), gu.copy ? gu.copy(ei, 0, ui, ii) : ei.set(gu.slice(ui, ii)), Vu -= ui, ui = 0, ju = ei.length - 10, gu = ei
          },
          gi = (ii, ui, Ri) => {
            let Wi = ei.nextId;
            Wi || (Wi = 64), Wi < Pi && this.shouldShareStructure && !this.shouldShareStructure(ui) ? (Wi = ei.nextOwnId, Wi < Di || (Wi = Pi), ei.nextOwnId = Wi + 1) : (Wi >= Di && (Wi = Pi), ei.nextId = Wi + 1);
            let mi = ui.highByte = Wi >= 96 && Si ? Wi - 96 >> 5 : -1;
            ii[fu] = Wi, ii.__keys__ = ui, ei[Wi - 64] = ui, Wi < Pi ? (ui.isShared = !0, ei.sharedLength = Wi - 63, Ui = !0, mi >= 0 ? (gu[Vu++] = 96 + (31 & Wi), gu[Vu++] = mi) : gu[Vu++] = Wi) : (mi >= 0 ? (gu[Vu++] = 213, gu[Vu++] = 114, gu[Vu++] = 96 + (31 & Wi), gu[Vu++] = mi) : (gu[Vu++] = 212, gu[Vu++] = 114, gu[Vu++] = Wi), Ri && (Xi += Qi * Ri), Zi.length >= vi && (Zi.shift()[fu] = 0), Zi.push(ii), di(ui))
          },
          ri = (ii, Ui, ei, Ri) => {
            let Wi = gu,
              mi = Vu,
              li = ju,
              Gi = ui;
            gu = ru, Vu = 0, ui = 0, gu || (ru = gu = new Tu(8192)), ju = gu.length - 10, gi(ii, Ui, Ri), ru = gu;
            let Ii = Vu;
            if (gu = Wi, Vu = mi, ju = li, ui = Gi, Ii > 1) {
              let ii = Vu + Ii - 1;
              ii > ju && qi(ii);
              let Ui = ei + ui;
              gu.copyWithin(Ui + Ii, Ui + 1, Vu), gu.set(ru.slice(0, Ii), Ui), Vu = ii
            } else gu[ei + ui] = ru[0]
          },
          ki = ii => {
            let Ri = nu(ii, gu, ui, Vu, ei, qi, ((ii, ui, ei) => {
              if (ei) return Ui = !0;
              Vu = ui;
              let Ri = gu;
              return di(ii), zi(), Ri !== gu ? {
                position: Vu,
                targetView: ku,
                target: gu
              } : Vu
            }), this);
            if (0 === Ri) return Ti(ii);
            Vu = Ri
          }
      }
      useBuffer(ii) {
        gu = ii, ku = gu.dataView || (gu.dataView = new DataView(gu.buffer, gu.byteOffset, gu.byteLength)), Vu = 0
      }
      set position(ii) {
        Vu = ii
      }
      get position() {
        return Vu
      }
      set buffer(ii) {
        gu = ii
      }
      get buffer() {
        return gu
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function yu(ii, ui, Ui, ei) {
      let Ri = ii.byteLength;
      if (Ri + 1 < 256) {
        var {
          target: Wi,
          position: mi
        } = Ui(4 + Ri);
        Wi[mi++] = 199, Wi[mi++] = Ri + 1
      } else if (Ri + 1 < 65536) {
        var {
          target: Wi,
          position: mi
        } = Ui(5 + Ri);
        Wi[mi++] = 200, Wi[mi++] = Ri + 1 >> 8, Wi[mi++] = Ri + 1 & 255
      } else {
        var {
          target: Wi,
          position: mi,
          targetView: li
        } = Ui(7 + Ri);
        Wi[mi++] = 201, li.setUint32(mi, Ri + 1), mi += 4
      }
      Wi[mi++] = 116, Wi[mi++] = ui, ii.buffer || (ii = new Uint8Array(ii)), Wi.set(new Uint8Array(ii.buffer, ii.byteOffset, ii.byteLength), mi)
    }

    function Ku(ii, ui) {
      let Ui = ii.byteLength;
      var ei, Ri;
      if (Ui < 256) {
        var {
          target: ei,
          position: Ri
        } = ui(Ui + 2);
        ei[Ri++] = 196, ei[Ri++] = Ui
      } else if (Ui < 65536) {
        var {
          target: ei,
          position: Ri
        } = ui(Ui + 3);
        ei[Ri++] = 197, ei[Ri++] = Ui >> 8, ei[Ri++] = 255 & Ui
      } else {
        var {
          target: ei,
          position: Ri,
          targetView: Wi
        } = ui(Ui + 5);
        ei[Ri++] = 198, Wi.setUint32(Ri, Ui), Ri += 4
      }
      ei.set(ii, Ri)
    }

    function cu(ii, ui, Ui, ei) {
      let Ri = ii.length;
      switch (Ri) {
        case 1:
          ui[Ui++] = 212;
          break;
        case 2:
          ui[Ui++] = 213;
          break;
        case 4:
          ui[Ui++] = 214;
          break;
        case 8:
          ui[Ui++] = 215;
          break;
        case 16:
          ui[Ui++] = 216;
          break;
        default:
          Ri < 256 ? (ui[Ui++] = 199, ui[Ui++] = Ri) : Ri < 65536 ? (ui[Ui++] = 200, ui[Ui++] = Ri >> 8, ui[Ui++] = 255 & Ri) : (ui[Ui++] = 201, ui[Ui++] = Ri >> 24, ui[Ui++] = Ri >> 16 & 255, ui[Ui++] = Ri >> 8 & 255, ui[Ui++] = 255 & Ri)
      }
      return ui[Ui++] = ei, ui.set(ii, Ui), Ui += Ri
    }

    function ou(ii, ui, Ui) {
      if (Hu.length > 0) {
        ku.setUint32(Hu.position + ii, Vu + Ui - Hu.position - ii), Hu.stringsPosition = Vu - ii;
        let ei = Hu;
        Hu = null, ui(ei[0]), ui(ei[1])
      }
    }

    function Fu(ii) {
      if (ii.Class) {
        if (!ii.pack && !ii.write) throw new Error("Extension has no pack or write function");
        if (ii.pack && !ii.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        Yu.unshift(ii.Class), zu.unshift(ii)
      }! function(ii) {
        ii.unpack ? Yi[ii.type] = ii.unpack : Yi[ii.type] = ii
      }(ii)
    }

    function xu(ii, ui) {
      return ii.isCompatible = ii => {
        let Ui = !ii || (ui.lastNamedStructuresLength || 0) === ii.length;
        return Ui || ui._mergeStructures(ii), Ui
      }, ii
    }
    Yu = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, si], zu = [{
      pack(ii, ui, Ui) {
        let ei = ii.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === ii.getMilliseconds()) && ei >= 0 && ei < 4294967296) {
          let {
            target: ii,
            targetView: Ui,
            position: Ri
          } = ui(6);
          ii[Ri++] = 214, ii[Ri++] = 255, Ui.setUint32(Ri, ei)
        } else if (ei > 0 && ei < 4294967296) {
          let {
            target: Ui,
            targetView: Ri,
            position: Wi
          } = ui(10);
          Ui[Wi++] = 215, Ui[Wi++] = 255, Ri.setUint32(Wi, 4e6 * ii.getMilliseconds() + (ei / 1e3 / 4294967296 | 0)), Ri.setUint32(Wi + 4, ei)
        } else if (isNaN(ei)) {
          if (this.onInvalidDate) return ui(0), Ui(this.onInvalidDate());
          let {
            target: ii,
            targetView: ei,
            position: Ri
          } = ui(3);
          ii[Ri++] = 212, ii[Ri++] = 255, ii[Ri++] = 255
        } else {
          let {
            target: Ui,
            targetView: Ri,
            position: Wi
          } = ui(15);
          Ui[Wi++] = 199, Ui[Wi++] = 12, Ui[Wi++] = 255, Ri.setUint32(Wi, 1e6 * ii.getMilliseconds()), Ri.setBigInt64(Wi + 4, BigInt(Math.floor(ei)))
        }
      }
    }, {
      pack(ii, ui, Ui) {
        if (this.setAsEmptyObject) return ui(0), Ui({});
        let ei = Array.from(ii),
          {
            target: Ri,
            position: Wi
          } = ui(this.moreTypes ? 3 : 0);
        this.moreTypes && (Ri[Wi++] = 212, Ri[Wi++] = 115, Ri[Wi++] = 0), Ui(ei)
      }
    }, {
      pack(ii, ui, Ui) {
        let {
          target: ei,
          position: Ri
        } = ui(this.moreTypes ? 3 : 0);
        this.moreTypes && (ei[Ri++] = 212, ei[Ri++] = 101, ei[Ri++] = 0), Ui([ii.name, ii.message, ii.cause])
      }
    }, {
      pack(ii, ui, Ui) {
        let {
          target: ei,
          position: Ri
        } = ui(this.moreTypes ? 3 : 0);
        this.moreTypes && (ei[Ri++] = 212, ei[Ri++] = 120, ei[Ri++] = 0), Ui([ii.source, ii.flags])
      }
    }, {
      pack(ii, ui) {
        this.moreTypes ? yu(ii, 16, ui) : Ku(tu ? Buffer.from(ii) : new Uint8Array(ii), ui)
      }
    }, {
      pack(ii, ui) {
        let Ui = ii.constructor;
        Ui !== qu && this.moreTypes ? yu(ii, Ru.indexOf(Ui.name), ui) : Ku(ii, ui)
      }
    }, {
      pack(ii, ui) {
        let {
          target: Ui,
          position: ei
        } = ui(1);
        Ui[ei] = 193
      }
    }];
    let au = new Nu({
      useRecords: !1
    });
    const Au = au.pack,
      Mu = au.pack,
      bu = Nu,
      {
        NEVER: Ju,
        ALWAYS: wu,
        DECIMAL_ROUND: Bu,
        DECIMAL_FIT: pu
      } = Xu,
      Lu = 512,
      Cu = 1024,
      iU = 2048;
    const uU = function(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!ii || "object" !== typeof ii) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const Ui = new ki(ui);
        let ei;
        const Ri = ii => {
          let ui;
          ei && (ii = Buffer.concat([ei, ii]), ei = void 0);
          try {
            ui = Ui.unpackMultiple(ii)
          } catch (Ri) {
            if (!Ri.incomplete) throw Ri;
            ei = ii.slice(Ri.lastPosition), ui = Ri.values
          }
          return ui
        };
        return "function" === typeof ii[Symbol.iterator] ? function*() {
          for (const ui of ii) yield* Ri(ui)
        }() : "function" === typeof ii[Symbol.asyncIterator] ? async function*() {
          for await (const ui of ii) yield* Ri(ui)
        }(): void 0
      },
      UU = function(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ii && "object" === typeof ii) {
          if ("function" === typeof ii[Symbol.iterator]) return function*(ii, ui) {
            const Ui = new Nu(ui);
            for (const ei of ii) yield Ui.pack(ei)
          }(ii, ui);
          if ("function" === typeof ii.then || "function" === typeof ii[Symbol.asyncIterator]) return async function*(ii, ui) {
            const Ui = new Nu(ui);
            for await (const ei of ii) yield Ui.pack(ei)
          }(ii, ui);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      eU = !1,
      RU = !0
  },
  13712: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      $changes: () => Xi,
      $childType: () => Qi,
      $decoder: () => vi,
      $deleteByIndex: () => Di,
      $encoder: () => Ii,
      $filter: () => Si,
      $getByIndex: () => Pi,
      $numFields: () => ri,
      $refId: () => li,
      $track: () => Gi,
      $values: () => Oi,
      ArraySchema: () => Re,
      Callbacks: () => RR,
      ChangeTree: () => VU,
      CollectionSchema: () => le,
      Decoder: () => Be,
      Encoder: () => Me,
      FieldBuilder: () => ve,
      MapSchema: () => me,
      Metadata: () => Bu,
      OPERATION: () => Ri,
      Reflection: () => iR,
      ReflectionField: () => Le,
      ReflectionType: () => Ce,
      Root: () => He,
      Schema: () => ne,
      SetSchema: () => Ge,
      StateCallbackStrategy: () => eR,
      StateView: () => Ke,
      StreamSchema: () => Ie,
      TypeContext: () => xu,
      createPool: () => mR,
      decode: () => Ou,
      decodeKeyValueOperation: () => LU,
      decodeSchemaOperation: () => pU,
      defineCustomTypes: () => hu,
      defineTypes: () => re,
      deprecated: () => he,
      dumpChanges: () => je,
      encode: () => eu,
      encodeArray: () => oU,
      encodeIndexedEntry: () => KU,
      encodeKeyValueOperation: () => cU,
      encodeMapEntry: () => yU,
      encodeSchemaOperation: () => NU,
      SP: () => ze,
      fullStateOnly: () => Oe,
      getDecoderStateCallbacks: () => uR,
      getEncodeDescriptor: () => UU,
      getRawChangesCallback: () => UR,
      isBuilder: () => Se,
      patchOnly: () => se,
      registerType: () => qu,
      schema: () => ke,
      t: () => Xe,
      type: () => te,
      unreliable: () => de,
      view: () => Ye
    });
    const ei = 255;
    var Ri;

    function Wi(ii) {
      Object.defineProperty(ii, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(ii) {
      ii[ii.ADD = 128] = "ADD", ii[ii.REPLACE = 0] = "REPLACE", ii[ii.DELETE = 64] = "DELETE", ii[ii.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", ii[ii.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", ii[ii.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", ii[ii.CLEAR = 10] = "CLEAR", ii[ii.REVERSE = 15] = "REVERSE", ii[ii.MOVE = 32] = "MOVE", ii[ii.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", ii[ii.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(Ri || (Ri = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const mi = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const ii = "colyseus.symbolRegistry",
        ui = mi[ii] || (mi[ii] = Object.create(null));
      Symbol.for = function(ii) {
        return ui[ii] || (ui[ii] = Symbol(ii))
      }, Symbol.keyFor = function(ii) {
        for (const Ui in ui)
          if (ui[Ui] === ii) return Ui
      }
    }
    const li = Symbol.for("$refId"),
      Gi = "~track",
      Ii = "~encoder",
      vi = "~decoder",
      Si = "~filter",
      Pi = "~getByIndex",
      Di = "~deleteByIndex",
      Zi = "~resyncPrune",
      Xi = Symbol.for("$changes"),
      Qi = Symbol.for("$childType"),
      zi = Symbol.for("$proxyTarget"),
      Yi = "~onEncodeEnd",
      di = "~reset",
      si = "~onDecodeEnd",
      Oi = Symbol.for("$values"),
      ti = "~builder",
      Ti = "~descriptors",
      qi = "~__encodeDescriptor",
      gi = "~encoders",
      ri = "~__numFields",
      ki = "~__refTypeFieldIndexes",
      ji = "~__viewFieldIndexes",
      ni = "$__fieldIndexesByViewTag",
      Vi = "~__unreliableFieldIndexes",
      Hi = "~__patchOnlyFieldIndexes",
      Ei = "~__fullSyncSkipIndexes",
      fi = "~__fullStateOnlyFieldIndexes",
      Ni = "~__streamFieldIndexes",
      yi = "~__streamPriorities";
    let Ki;
    try {
      Ki = new TextEncoder
    } catch (lR) {}
    const ci = new ArrayBuffer(8),
      oi = new Int32Array(ci),
      Fi = new Float32Array(ci),
      xi = new Float64Array(ci),
      ai = new BigInt64Array(ci),
      Ai = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(ii, ui) {
        for (var Ui = 0, ei = 0, Ri = 0, Wi = ii.length; Ri < Wi; Ri++)(Ui = ii.charCodeAt(Ri)) < 128 ? ei += 1 : Ui < 2048 ? ei += 2 : Ui < 55296 || Ui >= 57344 ? ei += 3 : (Ri++, ei += 4);
        return ei
      };

    function Mi(ii, ui, Ui) {
      for (var ei = 0, Ri = 0, Wi = ui.length; Ri < Wi; Ri++)(ei = ui.charCodeAt(Ri)) < 128 ? ii[Ui.offset++] = ei : ei < 2048 ? (ii[Ui.offset] = 192 | ei >> 6, ii[Ui.offset + 1] = 128 | 63 & ei, Ui.offset += 2) : ei < 55296 || ei >= 57344 ? (ii[Ui.offset] = 224 | ei >> 12, ii[Ui.offset + 1] = 128 | ei >> 6 & 63, ii[Ui.offset + 2] = 128 | 63 & ei, Ui.offset += 3) : (Ri++, ei = 65536 + ((1023 & ei) << 10 | 1023 & ui.charCodeAt(Ri)), ii[Ui.offset] = 240 | ei >> 18, ii[Ui.offset + 1] = 128 | ei >> 12 & 63, ii[Ui.offset + 2] = 128 | ei >> 6 & 63, ii[Ui.offset + 3] = 128 | 63 & ei, Ui.offset += 4)
    }

    function bi(ii, ui, Ui) {
      ii[Ui.offset++] = 255 & ui
    }

    function Ji(ii, ui, Ui) {
      ii[Ui.offset++] = 255 & ui, ii[Ui.offset++] = ui >> 8 & 255
    }

    function wi(ii, ui, Ui) {
      ii[Ui.offset++] = 255 & ui, ii[Ui.offset++] = ui >> 8 & 255
    }

    function Bi(ii, ui, Ui) {
      ii[Ui.offset++] = 255 & ui, ii[Ui.offset++] = ui >> 8 & 255, ii[Ui.offset++] = ui >> 16 & 255, ii[Ui.offset++] = ui >> 24 & 255
    }

    function Li(ii, ui, Ui) {
      const ei = ui >> 24,
        Ri = ui >> 16,
        Wi = ui >> 8,
        mi = ui;
      ii[Ui.offset++] = 255 & mi, ii[Ui.offset++] = 255 & Wi, ii[Ui.offset++] = 255 & Ri, ii[Ui.offset++] = 255 & ei
    }

    function Ci(ii, ui, Ui) {
      const ei = Math.floor(ui / Math.pow(2, 32));
      Li(ii, ui >>> 0, Ui), Li(ii, ei, Ui)
    }

    function iu(ii, ui, Ui) {
      const ei = ui / Math.pow(2, 32) | 0;
      Li(ii, ui >>> 0, Ui), Li(ii, ei, Ui)
    }

    function uu(ii, ui, Ui) {
      Fi[0] = ui, Bi(ii, oi[0], Ui)
    }

    function Uu(ii, ui, Ui) {
      xi[0] = ui, Bi(ii, oi[0], Ui), Bi(ii, oi[1], Ui)
    }
    const eu = {
        int8: bi,
        uint8: function(ii, ui, Ui) {
          ii[Ui.offset++] = 255 & ui
        },
        int16: Ji,
        uint16: wi,
        int32: Bi,
        uint32: Li,
        int64: Ci,
        uint64: iu,
        bigint64: function(ii, ui, Ui) {
          ai[0] = BigInt.asIntN(64, ui), Bi(ii, oi[0], Ui), Bi(ii, oi[1], Ui)
        },
        biguint64: function(ii, ui, Ui) {
          ai[0] = BigInt.asIntN(64, ui), Bi(ii, oi[0], Ui), Bi(ii, oi[1], Ui)
        },
        float32: uu,
        float64: Uu,
        boolean: function(ii, ui, Ui) {
          ii[Ui.offset++] = ui ? 1 : 0
        },
        string: function(ii, ui, Ui) {
          ui || (ui = "");
          let ei = Ai(ui, "utf8"),
            Ri = 0;
          if (ei < 32) ii[Ui.offset++] = 160 | ei, Ri = 1;
          else if (ei < 256) ii[Ui.offset++] = 217, ii[Ui.offset++] = ei, Ri = 2;
          else if (ei < 65536) ii[Ui.offset++] = 218, wi(ii, ei, Ui), Ri = 3;
          else {
            if (!(ei < 4294967296)) throw new Error("String too long");
            ii[Ui.offset++] = 219, Li(ii, ei, Ui), Ri = 5
          }
          return Mi(ii, ui, Ui), Ri + ei
        },
        number: function ii(ui, Ui, ei) {
          return isNaN(Ui) ? ii(ui, 0, ei) : isFinite(Ui) ? Ui !== (0 | Ui) ? Math.abs(Ui) <= 34028235e31 && (Fi[0] = Ui, Math.abs(Math.abs(Fi[0]) - Math.abs(Ui)) < 1e-4) ? (ui[ei.offset++] = 202, uu(ui, Ui, ei), 5) : (ui[ei.offset++] = 203, Uu(ui, Ui, ei), 9) : Ui >= 0 ? Ui < 128 ? (ui[ei.offset++] = 255 & Ui, 1) : Ui < 256 ? (ui[ei.offset++] = 204, ui[ei.offset++] = 255 & Ui, 2) : Ui < 65536 ? (ui[ei.offset++] = 205, wi(ui, Ui, ei), 3) : Ui < 4294967296 ? (ui[ei.offset++] = 206, Li(ui, Ui, ei), 5) : (ui[ei.offset++] = 207, iu(ui, Ui, ei), 9) : Ui >= -32 ? (ui[ei.offset++] = 224 | Ui + 32, 1) : Ui >= -128 ? (ui[ei.offset++] = 208, bi(ui, Ui, ei), 2) : Ui >= -32768 ? (ui[ei.offset++] = 209, Ji(ui, Ui, ei), 3) : Ui >= -2147483648 ? (ui[ei.offset++] = 210, Bi(ui, Ui, ei), 5) : (ui[ei.offset++] = 211, Ci(ui, Ui, ei), 9) : ii(ui, Ui > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, ei)
        },
        utf8Write: Mi,
        utf8Length: Ai
      },
      Ru = new ArrayBuffer(8),
      Wu = new Int32Array(Ru),
      mu = new Float32Array(Ru),
      lu = new Float64Array(Ru),
      Gu = new BigUint64Array(Ru),
      Iu = new BigInt64Array(Ru);

    function vu(ii, ui, Ui) {
      Ui > ii.length - ui.offset && (Ui = ii.length - ui.offset);
      for (var ei = "", Ri = 0, Wi = ui.offset, mi = ui.offset + Ui; Wi < mi; Wi++) {
        var li = ii[Wi];
        if (0 !== (128 & li))
          if (192 !== (224 & li))
            if (224 !== (240 & li)) {
              if (240 !== (248 & li)) {
                console.error("decode.utf8Read(): Invalid byte " + li + " at offset " + Wi + ". Skip to end of string: " + (ui.offset + Ui));
                break
              }(Ri = (7 & li) << 18 | (63 & ii[++Wi]) << 12 | (63 & ii[++Wi]) << 6 | 63 & ii[++Wi]) >= 65536 ? (Ri -= 65536, ei += String.fromCharCode(55296 + (Ri >>> 10), 56320 + (1023 & Ri))) : ei += String.fromCharCode(Ri)
            } else ei += String.fromCharCode((15 & li) << 12 | (63 & ii[++Wi]) << 6 | 63 & ii[++Wi]);
        else ei += String.fromCharCode((31 & li) << 6 | 63 & ii[++Wi]);
        else ei += String.fromCharCode(li)
      }
      return ui.offset += Ui, ei
    }

    function Su(ii, ui) {
      return Pu(ii, ui) << 24 >> 24
    }

    function Pu(ii, ui) {
      return ii[ui.offset++]
    }

    function Du(ii, ui) {
      return Zu(ii, ui) << 16 >> 16
    }

    function Zu(ii, ui) {
      return ii[ui.offset++] | ii[ui.offset++] << 8
    }

    function Xu(ii, ui) {
      return ii[ui.offset++] | ii[ui.offset++] << 8 | ii[ui.offset++] << 16 | ii[ui.offset++] << 24
    }

    function Qu(ii, ui) {
      return Xu(ii, ui) >>> 0
    }

    function zu(ii, ui) {
      return Wu[0] = Xu(ii, ui), mu[0]
    }

    function Yu(ii, ui) {
      return Wu[0] = Xu(ii, ui), Wu[1] = Xu(ii, ui), lu[0]
    }

    function du(ii, ui) {
      const Ui = Qu(ii, ui);
      return Xu(ii, ui) * Math.pow(2, 32) + Ui
    }

    function su(ii, ui) {
      const Ui = Qu(ii, ui);
      return Qu(ii, ui) * Math.pow(2, 32) + Ui
    }
    const Ou = {
        utf8Read: vu,
        int8: Su,
        uint8: Pu,
        int16: Du,
        uint16: Zu,
        int32: Xu,
        uint32: Qu,
        float32: zu,
        float64: Yu,
        int64: du,
        uint64: su,
        bigint64: function(ii, ui) {
          return Wu[0] = Xu(ii, ui), Wu[1] = Xu(ii, ui), Iu[0]
        },
        biguint64: function(ii, ui) {
          return Wu[0] = Xu(ii, ui), Wu[1] = Xu(ii, ui), Gu[0]
        },
        boolean: function(ii, ui) {
          return Pu(ii, ui) > 0
        },
        string: function(ii, ui) {
          const Ui = ii[ui.offset++];
          let ei;
          return Ui < 192 ? ei = 31 & Ui : 217 === Ui ? ei = Pu(ii, ui) : 218 === Ui ? ei = Zu(ii, ui) : 219 === Ui && (ei = Qu(ii, ui)), vu(ii, ui, ei)
        },
        number: function(ii, ui) {
          const Ui = ii[ui.offset++];
          return Ui < 128 ? Ui : 202 === Ui ? zu(ii, ui) : 203 === Ui ? Yu(ii, ui) : 204 === Ui ? Pu(ii, ui) : 205 === Ui ? Zu(ii, ui) : 206 === Ui ? Qu(ii, ui) : 207 === Ui ? su(ii, ui) : 208 === Ui ? Su(ii, ui) : 209 === Ui ? Du(ii, ui) : 210 === Ui ? Xu(ii, ui) : 211 === Ui ? du(ii, ui) : Ui > 223 ? -1 * (255 - Ui + 1) : void 0
        },
        stringCheck: function(ii, ui) {
          const Ui = ii[ui.offset];
          return Ui < 192 && Ui > 160 || 217 === Ui || 218 === Ui || 219 === Ui
        }
      },
      tu = {},
      Tu = new Map;

    function qu(ii, ui) {
      ui.constructor && (Object.prototype.hasOwnProperty.call(ui, "constructor") && null == ui.constructor[Symbol.metadata] && Wi(ui.constructor), Tu.set(ui.constructor, ii), tu[ii] = ui), ui.encode && (eu[ii] = ui.encode), ui.decode && (Ou[ii] = ui.decode)
    }

    function hu(ii) {
      for (const ui in ii) qu(ui, ii[ui]);
      return ii => te(ii)
    }
    const gu = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function ru() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function ku(ii) {
      return ii._stream ??= ru()
    }

    function ju(ii, ui, Ui) {
      0 === ui.activeViews.size && ku(ii).broadcastPending.add(Ui)
    }

    function nu(ii, ui, Ui, ei) {
      const Wi = ii._stream;
      if (void 0 === Wi) return !0;
      let mi = !1;
      return Wi.broadcastPending.delete(ei) ? mi = !0 : Wi.sentBroadcast.delete(ei) && Wi.broadcastDeletes.add(ei), ui.forEachActiveView((ii => {
        const ui = Wi.pendingByView.get(ii.id);
        if (ui?.has(ei)) return ui.delete(ei), void(mi = !0);
        const li = Wi.sentByView.get(ii.id);
        if (li?.has(ei)) {
          li.delete(ei);
          let ui = ii.changes.get(Ui);
          void 0 === ui && (ui = new Map, ii.changes.set(Ui, ui)), ui.set(ei, Ri.DELETE)
        }
      })), mi
    }

    function Vu(ii, ui) {
      const Ui = ii._stream?.pendingByView;
      if (void 0 === Ui) return !1;
      for (const [ei, Ri] of Ui)
        if (Ri.size > 0 && void 0 !== ui.activeViews.get(ei)?.deref()) return !0;
      return !1
    }

    function Hu(ii) {
      const ui = ii._stream;
      return void 0 !== ui && (ui.broadcastPending.size > 0 || ui.broadcastDeletes.size > 0)
    }

    function Eu(ii, ui, Ui) {
      const ei = ku(ii);
      let Ri = ei.pendingByView.get(ui);
      void 0 === Ri && (Ri = new Set, ei.pendingByView.set(ui, Ri)), Ri.add(Ui)
    }

    function fu(ii, ui) {
      const Ui = ii._stream;
      void 0 !== Ui && (Ui.pendingByView.delete(ui), Ui.sentByView.delete(ui), Ui.priorityByView?.delete(ui))
    }
    const Nu = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function yu(ii) {
      if (null == ii || "object" !== typeof ii) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: ui,
        max: Ui
      } = ii;
      if ("number" !== typeof ui || "number" !== typeof Ui || !(Ui > ui) || !Number.isFinite(ui) || !Number.isFinite(Ui)) throw new Error(`t.quantized(): require finite min < max (got min=${ui}, max=${Ui}).`);
      const ei = ii.bits ?? 16;
      if (8 !== ei && 16 !== ei && 32 !== ei) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${ei}).`);
      const Ri = ii.mode ?? "clamp";
      if ("clamp" !== Ri && "wrap" !== Ri) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(Ri)}).`);
      const Wi = "wrap" === Ri,
        mi = Math.pow(2, ei);
      return {
        min: ui,
        max: Ui,
        bits: ei,
        wrap: Wi,
        wire: Nu[ei],
        range: Ui - ui,
        span: Wi ? mi : ui === -Ui ? mi - 2 : mi - 1
      }
    }

    function Ku(ii) {
      return null !== ii && "object" === typeof ii && void 0 !== ii.quantized
    }

    function cu(ii, ui) {
      if (ii.wrap) {
        if (!Number.isFinite(ui)) return 0;
        const Ui = ii.range;
        let ei = (ui - ii.min) % Ui;
        ei < 0 && (ei += Ui);
        const Ri = ii.span;
        return Math.floor(ei / Ui * Ri + .5) % Ri
      }
      if (ui !== ui) return 0;
      const Ui = ui < ii.min ? ii.min : ui > ii.max ? ii.max : ui;
      return Math.floor((Ui - ii.min) / ii.range * ii.span + .5)
    }

    function ou(ii, ui) {
      return ii.min + ui / ii.span * ii.range
    }

    function Fu(ii) {
      const ui = eu[ii.wire];
      return (Ui, ei, Ri) => ui(Ui, cu(ii, ei), Ri)
    }
    class xu {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(ii) {
        const ui = Object.getPrototypeOf(ii);
        if (ui !== ne) {
          let Ui = xu.inheritedTypes.get(ui);
          Ui || (Ui = new Set, xu.inheritedTypes.set(ui, Ui)), Ui.add(ii)
        }
      }
      static cache(ii) {
        let ui = xu.cachedContexts.get(ii);
        return ui || (ui = new xu(ii), xu.cachedContexts.set(ii, ui)), ui
      }
      constructor(ii) {
        ii && this.discoverTypes(ii)
      }
      has(ii) {
        return this.schemas.has(ii)
      }
      get(ii) {
        return this.types[ii]
      }
      add(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(ii) && (this.types[ui] = ii, null == ii[Symbol.metadata] && Bu.initialize(ii), this.schemas.set(ii, ui), !0)
      }
      getTypeId(ii) {
        return this.schemas.get(ii)
      }
      discoverTypes(ii) {
        if (!this.add(ii)) return;
        xu.inheritedTypes.get(ii)?.forEach((ii => {
          this.discoverTypes(ii)
        }));
        let ui = ii;
        for (;
          (ui = Object.getPrototypeOf(ui)) && ui !== ne && ui !== Function.prototype;) this.discoverTypes(ui);
        const Ui = ii[Symbol.metadata];
        (Ui[ji] || Ui[Ni]) && (this.hasFilters = !0);
        for (const ei in Ui) {
          const ii = Ui[ei].type;
          if ("string" !== typeof ii && !Ku(ii))
            if ("function" === typeof ii) this.discoverTypes(ii);
            else {
              const ui = Object.values(ii)[0];
              if ("string" === typeof ui) continue;
              this.discoverTypes(ui)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function au(ii) {
      const ui = Mu(ii);
      return ui ? {
        complexTypeKlass: tu[ui],
        childType: ii[ui]
      } : {
        complexTypeKlass: !1,
        childType: ii
      }
    }

    function Au(ii, ui) {
      const Ui = bu(ii),
        ei = Mu(Ui),
        Ri = ei && Mu(Ui[ei]);
      if (Ri) throw new Error(`${ui?`${ui}: `:""}@colyseus/schema: nested collections are not supported ("${ei}" of "${Ri}"). Collections can only hold primitive types or Schema classes, wrap the inner ${Ri} in a Schema class.`);
      return Ui
    }

    function Mu(ii) {
      return "object" === typeof ii && null !== ii ? Object.keys(ii).find((ii => void 0 !== tu[ii])) : void 0
    }

    function bu(ii) {
      if ("object" !== typeof ii || null === ii) return ii;
      if (Array.isArray(ii)) return {
        array: bu(ii[0])
      };
      const ui = function(ii) {
        const ui = Object.keys(ii),
          Ui = ui.filter((ii => /\d+/.test(ii)));
        if (Ui.length > 0 && Ui.length === ui.length / 2 && ii[ii[Ui[0]]] == Ui[0]) return "number";
        if (ui.length > 0 && ui.every((ui => ii[ui] === ui))) return "string"
      }(ii);
      if (ui) return ui;
      if (Ku(ii)) return "string" === typeof ii.quantized.wire ? ii : {
        quantized: yu(ii.quantized)
      };
      if (void 0 !== ii.type) return bu(ii.type);
      const Ui = Mu(ii);
      return Ui && (ii[Ui] = bu(ii[Ui])), ii
    }
    const Ju = [ki, Vi, Hi, Ei, fi, Ni, gi];

    function wu(ii, ui, Ui) {
      ii[ui] || Object.defineProperty(ii, ui, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), ii[ui].push(Ui)
    }
    const Bu = {
        addField(ii, ui, Ui, ei, Ri) {
          if (ui >= 63) throw new Error(`Can't define field '${Ui}'.\nSchema instances may only have up to 63 fields.`);
          ii[ui] = Object.assign(ii[ui] || {}, {
            type: ei,
            index: ui,
            name: Ui
          }), Object.defineProperty(ii, Ti, {
            value: ii[Ti] || {},
            enumerable: !1,
            configurable: !0
          }), ii[Ti][Ui] = Ri || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(ii, ri, {
            value: ui,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(ii, Ui, {
            value: ui,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof ii[ui].type || Ku(ii[ui].type) || (void 0 === ii[ki] && Object.defineProperty(ii, ki, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), ii[ki].push(ui));
          const Wi = ii[ui].type;
          if (Wi && "object" === typeof Wi && void 0 !== Wi.stream) {
            if (void 0 !== Wi.array) throw new Error(gu);
            ii[ui].stream = !0, ii[Ni] || Object.defineProperty(ii, Ni, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), ii[Ni].includes(ui) || ii[Ni].push(ui);
            const Ri = ei?.priority;
            "function" === typeof Ri && Bu.setStreamPriority(ii, Ui, Ri)
          }
        },
        setTag(ii, ui, Ui) {
          const ei = ii[ui];
          if (ii[ei].tag = Ui, ii[ji] || (Object.defineProperty(ii, ji, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(ii, ni, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), ii[ji].push(ei), Ui < 0) ii[ni][Ui] || (ii[ni][Ui] = []), ii[ni][Ui].push(ei);
          else
            for (let Ri = Ui; Ri > 0; Ri &= Ri - 1) {
              const ui = Ri & -Ri;
              ii[ni][ui] || (ii[ni][ui] = []), ii[ni][ui].push(ei)
            }
        },
        setUnreliable(ii, ui) {
          const Ui = ii[ui];
          if ("string" !== typeof ii[Ui].type) throw new Error(`@unreliable cannot be applied to ref-type field "${ui}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          ii[Ui].unreliable = !0, ii[Vi] || Object.defineProperty(ii, Vi, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ii[Vi].push(Ui)
        },
        setPatchOnly(ii, ui) {
          const Ui = ii[ui];
          if (ii[Ui].fullStateOnly) throw new Error(`field "${ui}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          ii[Ui].patchOnly = !0, wu(ii, Hi, Ui), wu(ii, Ei, Ui)
        },
        setDeprecated(ii, ui) {
          const Ui = ii[ui];
          ii[Ui].deprecated = !0, wu(ii, Ei, Ui), Object.defineProperty(ii, Ui, {
            value: ii[Ui],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(ii, ui) {
          const Ui = ii[ui];
          if (ii[Ui].patchOnly) throw new Error(`field "${ui}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          ii[Ui].fullStateOnly = !0, wu(ii, fi, Ui)
        },
        setStream(ii, ui) {
          const Ui = ii[ui];
          ii[Ui].stream = !0, ii[Ni] || Object.defineProperty(ii, Ni, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ii[Ni].push(Ui)
        },
        setStreamPriority(ii, ui, Ui) {
          const ei = ii[ui];
          ii[yi] || Object.defineProperty(ii, yi, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ii[yi][ei] = Ui
        },
        getStreamPriority: (ii, ui) => ii?.[yi]?.[ui],
        defineField(ii, ui, Ui, ei, Ri) {
          const Wi = Au(Ri, `${ii.name}.${ei}`),
            {
              complexTypeKlass: mi,
              childType: li
            } = au(Wi);
          Bu.addField(ui, Ui, ei, Wi, qe(ei, Ui, li, mi)), ui[Ti][ei] && Object.defineProperty(ii.prototype, ei, ui[Ti][ei]), ("string" === typeof Wi || Ku(Wi)) && (ui[gi] || Object.defineProperty(ui, gi, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ui[gi][Ui] = "string" === typeof Wi ? eu[Wi] : Fu(Wi.quantized))
        },
        setFields(ii, ui) {
          const Ui = ii.prototype.constructor;
          xu.register(Ui);
          const ei = Object.getPrototypeOf(Ui),
            Ri = ei && ei[Symbol.metadata],
            Wi = Bu.initialize(Ui);
          Ui[Gi] || (Ui[Gi] = ne[Gi]), Ui[Ii] || (Ui[Ii] = ne[Ii]), Ui[vi] || (Ui[vi] = ne[vi]), Ui.prototype.toJSON || (Ui.prototype.toJSON = ne.prototype.toJSON);
          let mi = Wi[ri] ?? (Ri && Ri[ri]) ?? -1;
          mi++, Wi[gi] || Object.defineProperty(Wi, gi, {
            value: Ri?.[gi] ? [...Ri[gi]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const li in ui) {
            if (void 0 !== Wi[li]) throw new Error(`@colyseus/schema: Duplicate '${li}' definition on '${Ui.name||"(anonymous)"}'.`);
            Bu.defineField(Ui, Wi, mi, li, ui[li]), mi++
          }
          return ii
        },
        isDeprecated: (ii, ui) => !0 === ii[ui].deprecated,
        initialize(ii) {
          const ui = Object.getPrototypeOf(ii),
            Ui = ui[Symbol.metadata];
          let ei = ii[Symbol.metadata] ?? Object.create(null);
          if (ui !== ne && ei === Ui && (ei = Object.create(null), Ui)) {
            Object.setPrototypeOf(ei, Ui), Object.defineProperty(ei, ri, {
              value: Ui[ri],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== Ui[ji] && (Object.defineProperty(ei, ji, {
              value: [...Ui[ji]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(ei, ni, {
              value: {
                ...Ui[ni]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const ii of Ju) {
              const ui = Ui[ii];
              void 0 !== ui && Object.defineProperty(ei, ii, {
                value: [...ui],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(ei, Ti, {
              value: {
                ...Ui[Ti]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(ii, Symbol.metadata, {
            value: ei,
            writable: !1,
            configurable: !0
          }), ei
        },
        isValidInstance: ii => ii.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(ii.constructor[Symbol.metadata], ri),
        getFields(ii) {
          const ui = ii[Symbol.metadata],
            Ui = {};
          for (let ei = 0; ei <= ui[ri]; ei++) Ui[ui[ei].name] = ui[ei].type;
          return Ui
        },
        hasViewTagAtIndex: (ii, ui) => ii?.[ji]?.includes(ui),
        hasUnreliableAtIndex: (ii, ui) => ii?.[Vi]?.includes(ui),
        hasPatchOnlyAtIndex: (ii, ui) => ii?.[Hi]?.includes(ui),
        hasFullStateOnlyAtIndex: (ii, ui) => ii?.[fi]?.includes(ui),
        hasStreamAtIndex: (ii, ui) => ii?.[Ni]?.includes(ui)
      },
      pu = (ii, ui, Ui) => ii(ui, Ui);
    class Lu {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(ii) {
        this.ops = new Uint8Array(Math.max(ii + 1, 1))
      }
      record(ii, ui) {
        const Ui = this.ops[ii];
        0 === Ui ? this.ops[ii] = ui : (Ui === Ri.DELETE || Ui === Ri.ADD && ui === Ri.DELETE_AND_ADD) && (this.ops[ii] = Ri.DELETE_AND_ADD), ii < 32 ? this.dirtyLow |= 1 << ii : this.dirtyHigh |= 1 << ii - 32
      }
      recordDelete(ii, ui) {
        this.ops[ii] = ui, ii < 32 ? this.dirtyLow |= 1 << ii : this.dirtyHigh |= 1 << ii - 32
      }
      recordRaw(ii, ui) {
        this.record(ii, ui)
      }
      operationAt(ii) {
        const ui = this.ops[ii];
        return 0 === ui ? void 0 : ui
      }
      setOperationAt(ii, ui) {
        this.ops[ii] = ui
      }
      forEach(ii) {
        this.forEachWithCtx(ii, pu)
      }
      forEachWithCtx(ii, ui) {
        let Ui = this.dirtyLow,
          ei = this.dirtyHigh;
        const Ri = this.ops;
        for (; 0 !== Ui;) {
          const ei = Ui & -Ui,
            Wi = 31 - Math.clz32(ei);
          Ui ^= ei, ui(ii, Wi, Ri[Wi])
        }
        for (; 0 !== ei;) {
          const Ui = ei & -ei,
            Wi = 31 - Math.clz32(Ui) + 32;
          ei ^= Ui, ui(ii, Wi, Ri[Wi])
        }
      }
      size() {
        return iU(this.dirtyLow) + iU(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class Cu {
      iN = new Map;
      pureOps = [];
      record(ii, ui) {
        const Ui = this.iN.get(ii);
        void 0 === Ui ? this.iN.set(ii, ui) : (Ui === Ri.DELETE || Ui === Ri.ADD && ui === Ri.DELETE_AND_ADD) && this.iN.set(ii, Ri.DELETE_AND_ADD)
      }
      recordDelete(ii, ui) {
        this.iN.set(ii, ui)
      }
      recordRaw(ii, ui) {
        this.iN.set(ii, ui)
      }
      recordPure(ii) {
        this.pureOps.push([this.iN.size, ii])
      }
      operationAt(ii) {
        return this.iN.get(ii)
      }
      setOperationAt(ii, ui) {
        this.iN.has(ii) && this.iN.set(ii, ui)
      }
      forEach(ii) {
        this.forEachWithCtx(ii, pu)
      }
      forEachWithCtx(ii, ui) {
        const Ui = this.pureOps;
        if (Ui.length > 0) {
          let ei = 0,
            Ri = 0;
          for (const [Wi, mi] of this.iN) {
            for (; ei < Ui.length && Ui[ei][0] <= Ri;) {
              const Ri = Ui[ei++][1];
              ui(ii, -Ri, Ri)
            }
            ui(ii, Wi, mi), Ri++
          }
          for (; ei < Ui.length;) {
            const Ri = Ui[ei++][1];
            ui(ii, -Ri, Ri)
          }
        } else
          for (const [ei, Ri] of this.iN) ui(ii, ei, Ri)
      }
      size() {
        return this.iN.size + this.pureOps.length
      }
      has() {
        return this.iN.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.iN.clear(), this.pureOps.length = 0
      }
      shift(ii) {
        const ui = new Map;
        for (const [Ui, ei] of this.iN) ui.set(Ui + ii, ei);
        this.iN = ui
      }
    }

    function iU(ii) {
      return 16843009 * ((ii = (858993459 & (ii -= ii >>> 1 & 1431655765)) + (ii >>> 2 & 858993459)) + (ii >>> 4) & 252645135) >>> 24
    }

    function uU(ii) {
      if (void 0 === ii) return 0;
      let ui = 0;
      for (let Ui = 0, ei = ii.length; Ui < ei; Ui++) {
        const ei = ii[Ui];
        ei < 32 && (ui |= 1 << ei)
      }
      return ui
    }

    function UU(ii) {
      const ui = ii.constructor;
      if (Object.prototype.hasOwnProperty.call(ui, qi)) return ui[qi];
      const Ui = ui[Symbol.metadata],
        ei = Bu.isValidInstance(ii),
        Ri = (Ui?.[ji]?.length ?? 0) > 0,
        Wi = function(ii) {
          const ui = [],
            Ui = [],
            ei = [],
            Ri = [],
            Wi = ii?.[ri];
          if (void 0 === Wi) return {
            names: ui,
            types: Ui,
            tags: ei,
            encoders: Ri
          };
          const mi = ii[gi];
          for (let li = 0; li <= Wi; li++) {
            const Wi = ii[li];
            void 0 !== Wi ? (ui[li] = Wi.name, Ui[li] = Wi.type, ei[li] = Wi.tag, Ri[li] = mi?.[li]) : (ui[li] = void 0, Ui[li] = void 0, ei[li] = void 0, Ri[li] = void 0)
          }
          return {
            names: ui,
            types: Ui,
            tags: ei,
            encoders: Ri
          }
        }(Ui),
        mi = ei && !Ri ? void 0 : ui[Si],
        li = {
          encoder: ui[Ii],
          filter: mi,
          metadata: Ui,
          isSchema: ei,
          filterBitmask: ei ? uU(Ui?.[ji]) : 0,
          hasAnyFullStateOnly: (Ui?.[fi]?.length ?? 0) > 0,
          hasAnyUnreliable: (Ui?.[Vi]?.length ?? 0) > 0,
          hasAnyStream: (Ui?.[Ni]?.length ?? 0) > 0,
          hasAnyView: Ri,
          fullStateOnlyBitmask: uU(Ui?.[fi]),
          unreliableBitmask: uU(Ui?.[Vi]),
          streamBitmask: uU(Ui?.[Ni]),
          names: Wi.names,
          types: Wi.types,
          tags: Wi.tags,
          encoders: Wi.encoders
        };
      return Object.defineProperty(ui, qi, {
        value: li,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), li
    }

    function eU(ii, ui) {
      if (void 0 !== ii.parentRef && ui(ii.parentRef, ii._parentIndex)) return !0;
      for (let Ui = ii.extraParents; void 0 !== Ui; Ui = Ui.next)
        if (ui(Ui.ref, Ui.index)) return !0;
      return !1
    }
    const RU = (ii, ui) => {
        ii.isFieldUnreliable(ui) ? ii.ensureUnreliableRecorder().record(ui, Ri.ADD) : ii.record(ui, Ri.ADD)
      },
      WU = (ii, ui) => ii(ui);

    function mU(ii, ui, Ui) {
      const ei = ii.refTarget;
      if (void 0 !== ei[Qi]) {
        if (ii.isPatchOnly) return;
        if (Array.isArray(ei.items)) {
          const ii = ei.items;
          for (let ei = 0, Ri = ii.length; ei < Ri; ei++) void 0 !== ii[ei] && Ui(ui, ei)
        } else if (void 0 !== ei.journal)
          for (const [ii, Ri] of ei.journal.keyByIndex) ei.$items.has(Ri) && Ui(ui, ii);
        else if (void 0 !== ei.$items)
          for (const ii of ei.$items.keys()) Ui(ui, ii)
      } else {
        const Ri = ii.metadata;
        if (!Ri) return;
        const Wi = Ri[ri] ?? -1,
          mi = Ri[Ei],
          li = ii.encDescriptor.names;
        for (let ii = 0; ii <= Wi; ii++) {
          const Ri = li[ii];
          if (void 0 === Ri) continue;
          if (mi && mi.includes(ii)) continue;
          const Wi = ei[Ri];
          void 0 !== Wi && null !== Wi && Ui(ui, ii)
        }
      }
    }

    function lU(ii, ui, Ui, ei) {
      ! function(ii, ui, Ui) {
        if (!ui) return;
        const ei = ui[Xi],
          Ri = !ei._isSchema;
        let Wi;
        Ri ? (ui = ei.parent, Ui = ei.parentIndex, Wi = ui?.[Xi].metadata) : Wi = ei.metadata;
        const mi = (Wi?.[Hi]?.includes(Ui) ? gU : 0) | (Wi?.[fi]?.includes(Ui) ? rU : 0),
          li = ei.flags & nU | mi,
          Gi = ii.flags;
        ii.flags = Gi | li;
        li & ~Gi & rU && (ii.reset(), ii.unreliableRecorder?.reset());
        const Ii = ii.root?.types;
        if (!Ii?.hasFilters) return;
        const vi = Wi?.[ji]?.includes(Ui) ?? !1,
          Si = Wi?.[Ni]?.includes(Ui) ?? !1,
          Pi = ei.isFiltered || vi || Si;
        if (ii.isFiltered = Pi, Si && !Ri) {
          ii.isStreamCollection = !0;
          const ui = ku(ii.ref);
          if (void 0 === ui.priority) {
            const ii = Bu.getStreamPriority(Wi, Ui);
            void 0 !== ii && (ui.priority = ii)
          }
          ii.root?.registerStream(ii.ref)
        }
        if (Pi) {
          const ui = IU(ii);
          ii.isVisibilitySharedWithParent = ei.isFiltered && ui && !Si && (!vi || Ri && Wi[Ui].tag !== Qe)
        }
      }(ii, ui, Ui), ii.isFullStateOnly || (ii.has() && ii.root?.enqueueChangeTree(ii), ii.unreliableRecorder?.has() && ii.root?.enqueueUnreliable(ii), ii.has() || ii.unreliableRecorder?.has() || ii.root?.enqueueChangeTree(ii))
    }

    function GU(ii) {
      const ui = ii.pendingFilterRefresh;
      for (let Ui = 0; Ui < ui.length; Ui++) {
        const ii = ui[Ui];
        0 !== (ii.flags & jU) && vU(ii)
      }
      ui.length = 0
    }

    function IU(ii) {
      return ii._isSchema || "string" !== typeof ii.refTarget[Qi]
    }

    function vU(ii) {
      ii.flags &= ~jU;
      const ui = ii.root;
      if (void 0 === ui || void 0 === ii.parentRef) return;
      const Ui = IU(ii);
      let ei = XU(ii, ii.parentRef, ii._parentIndex, Ui);
      for (let Wi = ii.extraParents; void 0 !== Wi && ei !== ZU; Wi = Wi.next) ei |= XU(ii, Wi.ref, Wi.index, Ui);
      if (0 === ei) return;
      ii.isVisibilitySharedWithParent = 0 !== (ei & DU);
      const Ri = 0 === (ei & PU);
      Ri !== ii.isFiltered && (ii.isFiltered = Ri, Ri || ii.isFullStateOnly || (ii.forEachLiveWithCtx(ii, RU), ii.has() && ui.enqueueChangeTree(ii), ii.unreliableRecorder?.has() && ui.enqueueUnreliable(ii)), ii.forEachChildWithCtx(ii, QU))
    }
    const SU = 1,
      PU = 2,
      DU = 4,
      ZU = SU | PU | DU;

    function XU(ii, ui, Ui, ei) {
      const Ri = ui[Xi];
      if (Ri.root !== ii.root || ! function(ii, ui, Ui) {
          const ei = ui.refTarget;
          if (ui.isArray) {
            const ui = ei.items,
              Ri = ui[Ui];
            if (void 0 !== Ri && Ri[Xi] === ii) return !0;
            for (let Ui = 0, ei = ui.length; Ui < ei; Ui++) {
              const ei = ui[Ui];
              if (void 0 !== ei && ei[Xi] === ii) return !0
            }
            return !1
          }
          const Ri = ui.getValue(Ui);
          return void 0 !== Ri && Ri[Xi] === ii
        }(ii, Ri, Ui)) return 0;
      Ri.flags & jU && vU(Ri);
      let Wi = SU;
      if (Ri._isSchema) {
        void 0 !== Ri.encDescriptor.tags[Ui] || Ri.isFieldStream(Ui) || (Ri.isFiltered ? ei && (Wi |= DU) : Wi |= PU)
      } else if (Ri.isFiltered) {
        if (ei && !Ri.isStreamCollection) {
          const ii = Ri.parent?.[Xi];
          (ii?._isSchema ? ii.encDescriptor.tags[Ri.parentIndex] : void 0) !== Qe && (Wi |= DU)
        }
      } else Wi |= PU;
      return Wi
    }
    const QU = (ii, ui, Ui) => {
      vU(ui)
    };

    function zU(ii, ui, Ui, ei) {
      if (ii.addParent(ui, ei), !Ui) return;
      const Ri = Ui.add(ii);
      Ui !== ii.root && (ii.root = Ui, lU(ii, ui, ei));
      const Wi = ui?.[Xi];
      if (void 0 !== Wi && void 0 !== Wi.subscribedViews && void 0 !== ui[Qi] && function(ii, ui, Ui, ei) {
          const Ri = ii.subscribedViews;
          if (void 0 === Ri) return;
          const Wi = ii.isStreamCollection,
            mi = Wi ? ii.ref : void 0,
            li = Wi ? void 0 : Ui[Xi];
          for (let Gi = 0, Ii = Ri.length; Gi < Ii; Gi++) {
            let ii = Ri[Gi];
            for (; 0 !== ii;) {
              const Ui = ii & -ii;
              ii ^= Ui;
              const Ii = 32 * Gi + (31 - Math.clz32(Ui)),
                vi = ei.activeViews.get(Ii),
                Si = vi?.deref();
              void 0 !== Si ? Wi ? Eu(mi, Ii, ui) : void 0 !== li && Si.markVisible(li) : Ri[Gi] &= ~Ui
            }
          }
        }(Wi, ei, ii.ref, Ui), Ri) {
        let ui = OU[tU];
        void 0 === ui && (ui = {
          parentRef: void 0,
          root: void 0
        }, OU[tU] = ui), ui.parentRef = ii.ref, ui.root = Ui, tU++, dU(ii, ui, TU), tU--
      }
    }

    function YU(ii, ui, Ui) {
      ii(ui, Ui)
    }

    function dU(ii, ui, Ui) {
      const ei = ii.refTarget;
      if (ei[Qi]) {
        if ("string" !== typeof ei[Qi]) {
          const ii = ei.items;
          if (void 0 !== ii)
            for (let ei = 0, Ri = ii.length; ei < Ri; ei++) {
              const Ri = ii[ei];
              Ri && Ui(ui, Ri[Xi], ei)
            } else {
              const ii = ei.$items,
                Ri = ei._collectionIndexes;
              for (const ei of ii.keys()) {
                const Wi = ii.get(ei);
                Wi && Ui(ui, Wi[Xi], Ri?.[ei] ?? ei)
              }
            }
        }
      } else {
        const Ri = ii.metadata,
          Wi = Ri?.[ki];
        if (!Wi) return;
        const mi = ii.encDescriptor.names;
        for (let ii = 0, li = Wi.length; ii < li; ii++) {
          const Ri = Wi[ii],
            li = ei[mi[Ri]];
          li && Ui(ui, li[Xi], Ri)
        }
      }
    }

    function sU(ii, ui, Ui) {
      ui.root !== ii ? ui.setRoot(ii) : ii.add(ui)
    }
    const OU = [];
    let tU = 0;

    function TU(ii, ui, Ui) {
      if (ui.root === ii.root) return ii.root.add(ui), void ii.root.moveNextToParent(ui);
      ui.setParent(ii.parentRef, ii.root, Ui)
    }

    function qU(ii, ui, Ui) {
      const ei = (3 & Ui) << 3;
      return Ui < 4 ? ii >>> ei & 255 : ui >>> ei & 255
    }
    const hU = (ii, ui, Ui) => ii(ui, Ui);
    const gU = 16,
      rU = 32,
      kU = 128,
      jU = 256,
      nU = gU | rU;
    class VU {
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
      set isFiltered(ii) {
        this.flags = ii ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(ii) {
        this.flags = ii ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(ii) {
        this.flags = ii ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(ii) {
        this.flags = ii ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & gU)
      }
      set isPatchOnly(ii) {
        this.flags = ii ? this.flags | gU : this.flags & ~gU
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & rU)
      }
      set isFullStateOnly(ii) {
        this.flags = ii ? this.flags | rU : this.flags & ~rU
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(ii) {
        this.flags = ii ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & kU)
      }
      set needsRestage(ii) {
        this.flags = ii ? this.flags | kU : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new Lu(this.metadata?.[ri] ?? 0) : new Cu), this.unreliableRecorder
      }
      isFieldUnreliable(ii) {
        const ui = this.encDescriptor;
        return !!ui.hasAnyUnreliable && (ii < 32 ? 0 !== (ui.unreliableBitmask & 1 << ii) : Bu.hasUnreliableAtIndex(this.metadata, ii))
      }
      isFieldFullStateOnly(ii) {
        if (this.isFullStateOnly) return !0;
        const ui = this.encDescriptor;
        return !!ui.hasAnyFullStateOnly && (ii < 32 ? 0 !== (ui.fullStateOnlyBitmask & 1 << ii) : Bu.hasFullStateOnlyAtIndex(this.metadata, ii))
      }
      isFieldStream(ii) {
        const ui = this.encDescriptor;
        return !!ui.hasAnyStream && (ii < 32 ? 0 !== (ui.streamBitmask & 1 << ii) : Bu.hasStreamAtIndex(this.metadata, ii))
      }
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ii;
        this.ref = ii, this.refTarget = ui;
        const Ui = UU(ii);
        this.encDescriptor = Ui, this.metadata = Ui.metadata;
        const ei = Ui.isSchema;
        if (this._isSchema = ei, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, ei) {
          const ii = this.metadata?.[ri] ?? 0;
          ii > 7 && (this.ops = new Uint8Array(ii + 1))
        } else this.collDirty = new Map
      }
      _opAt(ii) {
        const ui = this.ops;
        if (void 0 !== ui) return ui[ii];
        const Ui = (3 & ii) << 3;
        return ii < 4 ? this.opsLow >>> Ui & 255 : this.opsHigh >>> Ui & 255
      }
      _opPut(ii, ui) {
        const Ui = this.ops;
        if (void 0 !== Ui) return void(Ui[ii] = ui);
        const ei = (3 & ii) << 3,
          Ri = ~(255 << ei);
        ii < 4 ? this.opsLow = this.opsLow & Ri | ui << ei : this.opsHigh = this.opsHigh & Ri | ui << ei
      }
      _markDirty(ii) {
        ii < 32 ? this.dirtyLow |= 1 << ii : this.dirtyHigh |= 1 << ii - 32
      }
      record(ii, ui) {
        if (this._isSchema) {
          const Ui = this._opAt(ii);
          0 === Ui ? this._opPut(ii, ui) : (Ui === Ri.DELETE || Ui === Ri.ADD && ui === Ri.DELETE_AND_ADD) && this._opPut(ii, Ri.DELETE_AND_ADD), this._markDirty(ii)
        } else {
          const Ui = this.collDirty,
            ei = Ui.get(ii);
          let Wi;
          Wi = void 0 === ei ? ui : ei === Ri.DELETE || ei === Ri.ADD && ui === Ri.DELETE_AND_ADD ? Ri.DELETE_AND_ADD : ei, Ui.set(ii, Wi)
        }
      }
      recordDelete(ii, ui) {
        this._isSchema ? (this._opPut(ii, ui), this._markDirty(ii)) : this.collDirty.set(ii, ui)
      }
      recordRaw(ii, ui) {
        this._isSchema ? (this._opPut(ii, ui), this._markDirty(ii)) : this.collDirty.set(ii, ui)
      }
      recordPure(ii) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, ii])
      }
      operationAt(ii) {
        if (this._isSchema) {
          const ui = this._opAt(ii);
          return 0 === ui ? void 0 : ui
        }
        return this.collDirty.get(ii)
      }
      setOperationAt(ii, ui) {
        if (this._isSchema) this._opPut(ii, ui);
        else {
          const Ui = this.collDirty;
          Ui.has(ii) && Ui.set(ii, ui)
        }
      }
      forEach(ii) {
        this.forEachWithCtx(ii, hU)
      }
      forEachWithCtx(ii, ui) {
        if (this._isSchema) {
          let Ui = this.dirtyLow,
            ei = this.dirtyHigh;
          const Ri = this.ops;
          if (void 0 !== Ri) {
            for (; 0 !== Ui;) {
              const ei = Ui & -Ui,
                Wi = 31 - Math.clz32(ei);
              Ui ^= ei, ui(ii, Wi, Ri[Wi])
            }
            for (; 0 !== ei;) {
              const Ui = ei & -ei,
                Wi = 31 - Math.clz32(Ui) + 32;
              ei ^= Ui, ui(ii, Wi, Ri[Wi])
            }
          } else {
            const ei = this.opsLow,
              Ri = this.opsHigh;
            for (; 0 !== Ui;) {
              const Wi = Ui & -Ui,
                mi = 31 - Math.clz32(Wi);
              Ui ^= Wi, ui(ii, mi, qU(ei, Ri, mi))
            }
          }
          return
        }
        const Ui = this.collDirty,
          ei = this.collPureOps;
        if (void 0 !== ei && ei.length > 0) {
          let Ri = 0,
            Wi = 0;
          for (const [mi, li] of Ui) {
            for (; Ri < ei.length && ei[Ri][0] <= Wi;) {
              const Ui = ei[Ri++][1];
              ui(ii, -Ui, Ui)
            }
            ui(ii, mi, li), Wi++
          }
          for (; Ri < ei.length;) {
            const Ui = ei[Ri++][1];
            ui(ii, -Ui, Ui)
          }
        } else
          for (const [Ri, Wi] of Ui) ui(ii, Ri, Wi)
      }
      size() {
        return this._isSchema ? iU(this.dirtyLow) + iU(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(ii, ui) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const Ui = this.collDirty,
          ei = new Map,
          Wi = !this.paused && !this.isFullStateOnly;
        if (ii > 0)
          for (const [Ri, mi] of Ui) Ri < ii && ei.set(Ri, mi);
        if (Wi)
          for (let mi = 0; mi < ui; mi++) ei.set(ii + mi, Ri.ADD);
        for (const [Ri, mi] of Ui) Ri >= ii && ei.set(Ri + ui, mi);
        this.collDirty = ei, Wi && this.root?.enqueueChangeTree(this)
      }
      removeAt(ii, ui) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const Ui = this.collDirty,
          ei = ii + ui;
        let Ri = !1;
        for (const mi of Ui.keys())
          if (mi >= ei) {
            Ri = !0;
            break
          } if (!Ri) {
          for (let ui = ii; ui < ei; ui++) Ui.delete(ui);
          return
        }
        const Wi = new Map;
        for (const [mi, li] of Ui) mi < ii ? Wi.set(mi, li) : mi >= ei && Wi.set(mi - ui, li);
        this.collDirty = Wi
      }
      unshift(ii) {
        this.insertAt(0, ii)
      }
      setRoot(ii) {
        ! function(ii, ui) {
          ii.root = ui;
          const Ui = ui.add(ii);
          lU(ii, ii.parent, ii.parentIndex), Ui && dU(ii, ui, sU)
        }(this, ii)
      }
      setParent(ii, ui, Ui) {
        zU(this, ii, ui, Ui)
      }
      forEachChild(ii) {
        dU(this, ii, YU)
      }
      forEachChildWithCtx(ii, ui) {
        dU(this, ii, ui)
      }
      forEachLive(ii) {
        mU(this, ii, WU)
      }
      forEachLiveWithCtx(ii, ui) {
        mU(this, ii, ui)
      }
      operation(ii) {
        this.paused || this.isFullStateOnly || (this.recordPure(ii), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(ii, ui, Ui) {
        if (!this.paused && !this.isFieldFullStateOnly(ii)) {
          if (this.isFieldUnreliable(ii) && !this.isNew) {
            const ei = this.ensureUnreliableRecorder();
            return Ui ? ei.recordRaw(ii, ui) : ei.record(ii, ui), void this.root?.enqueueUnreliable(this)
          }
          Ui ? this.recordRaw(ii, ui) : this.record(ii, ui), this.root?.enqueueChangeTree(this)
        }
      }
      change(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ri.ADD;
        this._routeAndRecord(ii, ui, !1)
      }
      indexedOperation(ii, ui) {
        this._routeAndRecord(ii, ui, !0)
      }
      getChange(ii) {
        return this.operationAt(ii)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(ii) {
        const ui = this.paused;
        this.paused = !0;
        try {
          return ii()
        } finally {
          this.paused = ui
        }
      }
      markDirty(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ri.ADD;
        const Ui = this.paused;
        this.paused = !1;
        try {
          this.change(ii, ui)
        } finally {
          this.paused = Ui
        }
      }
      getValue(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[Pi](ii, ui)
      }
      delete(ii, ui) {
        if (void 0 === ii) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${ii}'`)
          } catch (lR) {
            console.warn(lR)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(ii)) return this.getValue(ii);
        const Ui = this.isFieldUnreliable(ii) && !this.isNew;
        Ui ? this.ensureUnreliableRecorder().recordDelete(ii, ui ?? Ri.DELETE) : this.recordDelete(ii, ui ?? Ri.DELETE);
        const ei = this.getValue(ii);
        return ei && ei[Xi] && this.root?.remove(ei[Xi]), Ui ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), ei
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[Yi]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[Yi]?.()
      }
      discard() {
        this._isSchema || this.refTarget[Yi]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const ii = ii => {
          if (ii < 0) return;
          const ui = this.getValue(ii);
          ui && ui[Xi] && ui[Xi].discardAll()
        };
        this.forEach(ii), this.unreliableRecorder?.forEach(ii), this.discard()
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
      addParent(ii, ui) {
        ! function(ii, ui, Ui) {
          if (ii.parentRef) {
            if (ii.parentRef[Xi] === ui[Xi]) return void(ii._parentIndex = Ui);
            if (eU(ii, ((ii, Ui) => ii[Xi] === ui[Xi]))) return void(ii._parentIndex = Ui)
          }
          void 0 === ii.parentRef ? (ii.parentRef = ui, ii._parentIndex = Ui) : (ii.extraParents = {
            ref: ii.parentRef,
            index: ii._parentIndex,
            next: ii.extraParents
          }, ii.parentRef = ui, ii._parentIndex = Ui)
        }(this, ii, ui)
      }
      setParentIndex(ii, ui) {
        ! function(ii, ui, Ui) {
          if (void 0 !== ii.extraParents)
            if (ii.parentRef[Xi] !== ui[Xi]) {
              for (let ei = ii.extraParents; void 0 !== ei; ei = ei.next)
                if (ei.ref[Xi] === ui[Xi]) return void(ei.index = Ui)
            } else ii._parentIndex = Ui;
          else ii._parentIndex = Ui
        }(this, ii, ui)
      }
      removeParent() {
        return function(ii, ui) {
          if (ii.parentRef && ii.parentRef[Xi] === ui[Xi]) return ii.extraParents ? (ii.parentRef = ii.extraParents.ref, ii._parentIndex = ii.extraParents.index, ii.extraParents = ii.extraParents.next) : (ii.parentRef = void 0, ii._parentIndex = void 0), !0;
          let Ui = ii.extraParents,
            ei = null;
          for (; Ui;) {
            if (Ui.ref[Xi] === ui[Xi]) return ei ? ei.next = Ui.next : ii.extraParents = Ui.next, !0;
            ei = Ui, Ui = Ui.next
          }
          return void 0 === ii.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(ii) {
        return function(ii, ui) {
          if (void 0 !== ii.parentRef && ui(ii.parentRef, ii._parentIndex)) return {
            ref: ii.parentRef,
            index: ii._parentIndex
          };
          for (let Ui = ii.extraParents; void 0 !== Ui; Ui = Ui.next)
            if (ui(Ui.ref, Ui.index)) return {
              ref: Ui.ref,
              index: Ui.index
            }
        }(this, ii)
      }
      hasParent(ii) {
        return eU(this, ii)
      }
      indexInParent(ii) {
        return function(ii, ui) {
          if (ii.parentRef && ii.parentRef[Xi] === ui[Xi]) return ii._parentIndex;
          for (let Ui = ii.extraParents; void 0 !== Ui; Ui = Ui.next)
            if (Ui.ref[Xi] === ui[Xi]) return Ui.index
        }(this, ii)
      }
      getAllParents() {
        return function(ii) {
          const ui = [];
          ii.parentRef && ui.push({
            ref: ii.parentRef,
            index: ii._parentIndex
          });
          let Ui = ii.extraParents;
          for (; Ui;) ui.push({
            ref: Ui.ref,
            index: Ui.index
          }), Ui = Ui.next;
          return ui
        }(this)
      }
    }
    class HU {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(ii) {
        this.ref = ii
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
      untracked(ii) {
        return ii()
      }
      markDirty() {}
      forEachChild(ii) {
        const ui = this.ref;
        if (ui[Qi]) {
          if ("string" !== typeof ui[Qi])
            for (const [Ui, ei] of ui.entries()) ei && ii(ei[Xi], ui._collectionIndexes?.[Ui] ?? Ui);
          return
        }
        const Ui = ui.constructor,
          ei = Ui?.[Symbol.metadata];
        if (!ei) return;
        const Ri = ei[ki] ?? [];
        for (let Wi = 0; Wi < Ri.length; Wi++) {
          const Ui = Ri[Wi],
            mi = ui[ei[Ui].name];
          mi && ii(mi[Xi], Ui)
        }
      }
      forEachChildWithCtx(ii, ui) {
        this.forEachChild(((Ui, ei) => ui(ii, Ui, ei)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function EU(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ii;
      var Ui;
      Object.defineProperty(ii, Xi, {
        value: (Ui = ui, new HU(Ui)),
        enumerable: !1,
        writable: !0
      })
    }

    function fU(ii, ui, Ui, ei, Wi, mi, Gi) {
      void 0 !== Gi ? Gi(ui, ei, mi) : "string" === typeof Ui ? eu[Ui]?.(ui, ei, mi) : null != Ui[Symbol.metadata] ? (eu.number(ui, ei[li], mi), (Wi & Ri.ADD) === Ri.ADD && ii.tryEncodeTypeId(ui, Ui, ei.constructor, mi)) : eu.number(ui, ei[li], mi)
    }
    const NU = function(ii, ui, Ui, ei, Wi, mi, li, Gi) {
        if (ui[mi.offset++] = 255 & (ei | Wi), Wi === Ri.DELETE) return;
        const Ii = Ui.encDescriptor,
          vi = Ui.ref,
          Si = vi[Oi][ei] ?? vi[Ii.names[ei]];
        fU(ii, ui, Ii.types[ei], Si, Wi, mi, Ii.encoders[ei])
      },
      yU = function(ii, ui, Ui, ei, Wi, mi) {
        if (ui[mi.offset++] = 255 & Wi, eu.number(ui, ei, mi), Wi === Ri.DELETE) return;
        const li = Ui.ref;
        if ((Wi & Ri.ADD) === Ri.ADD) {
          const ii = li.$indexes.get(ei);
          eu.string(ui, ii, mi)
        }
        fU(ii, ui, li[Qi], li[Pi](ei), Wi, mi)
      },
      KU = function(ii, ui, Ui, ei, Wi, mi) {
        if (ui[mi.offset++] = 255 & Wi, eu.number(ui, ei, mi), Wi === Ri.DELETE) return;
        const li = Ui.ref;
        fU(ii, ui, li[Qi], li[Pi](ei), Wi, mi)
      },
      cU = function(ii, ui, Ui, ei, Wi, mi) {
        const li = Ui.ref;
        (Wi & Ri.ADD) === Ri.ADD && "function" === typeof li.set ? yU(ii, ui, Ui, ei, Wi, mi) : KU(ii, ui, Ui, ei, Wi, mi)
      },
      oU = function(ii, ui, Ui, ei, Wi, mi, Gi, Ii) {
        const vi = Ui.refTarget,
          Si = vi[Qi],
          Di = "string" !== typeof Si;
        let Zi;
        if (Ii && Ui.isFiltered && Di) {
          const ii = vi.tmpItems[ei];
          if (!ii) return;
          if (Zi = ii[li], Wi === Ri.DELETE) Wi = Ri.DELETE_BY_REFID;
          else if ((Wi & Ri.ADD) === Ri.ADD) Wi = Ri.ADD_BY_REFID;
          else if ((Wi & Ri.MOVE) === Ri.MOVE) return
        } else if (Wi === Ri.DELETE && Di) {
          const ii = vi.tmpItems[ei];
          if (!ii) return;
          Zi = ii[li], Wi = Ri.DELETE_BY_REFID
        } else Zi = ei;
        if (ui[mi.offset++] = 255 & Wi, eu.number(ui, Zi, mi), Wi === Ri.DELETE || Wi === Ri.DELETE_BY_REFID) return;
        fU(ii, ui, Si, vi[Pi](ei, Gi), Wi, mi)
      };

    function FU(ii, ui, Ui, ei, Wi, mi, Gi) {
      const Ii = ii.resyncVisited;
      let vi = Ii.get(ii.currentRefId);
      if (void 0 === vi && Ii.set(ii.currentRefId, vi = new Set), vi.add(ei), void 0 !== Wi && Ui === Ri.ADD && Wi !== mi) {
        const Ui = Wi[li];
        void 0 !== Ui && (ii.root.removeRef(Ui), Gi?.push({
          ref: ui,
          refId: ii.currentRefId,
          op: Ri.DELETE,
          dynamicIndex: ei,
          value: void 0,
          previousValue: Wi
        }))
      }
    }

    function xU(ii, ui, Ui, ei) {
      const Ri = ui[li];
      if (void 0 === Ri || Ui.has(Ri)) return;
      Ui.add(Ri);
      const Wi = ui.constructor[Symbol.metadata],
        mi = Wi?.[ki];
      if (void 0 === mi) return;
      const Gi = Wi[Hi];
      for (let li = 0; li < mi.length; li++) {
        const Ri = mi[li];
        if (void 0 !== Gi && Gi.includes(Ri)) continue;
        const Ii = Wi[Ri],
          vi = ui[Ii.name];
        vi && (ne.is(Ii.type) ? xU(ii, vi, Ui, ei) : aU(ii, vi, Ui, ei))
      }
    }

    function aU(ii, ui, Ui, ei) {
      const Wi = ui[zi] ?? ui,
        mi = Wi[li];
      if (void 0 === mi || Ui.has(mi)) return;
      Ui.add(mi);
      const Gi = ii.resyncVisited.get(mi);
      if (void 0 === Gi) return;
      const Ii = ii.root;
      Wi[Zi](Gi, ((ii, Ui) => {
        ei?.push({
          ref: ui,
          refId: mi,
          op: Ri.DELETE,
          dynamicIndex: Ui,
          value: void 0,
          previousValue: ii
        });
        const Wi = ii?.[li];
        void 0 !== Wi && Ii.removeRef(Wi)
      }), (ui => {
        ne.isSchema(ui) && xU(ii, ui, Ui, ei)
      }))
    }
    const AU = 1,
      MU = 2,
      bU = 3,
      JU = 4,
      wU = 5;

    function BU(ii, ui, Ui, ei, Wi, mi, Gi, Ii, vi) {
      const Si = ii.root;
      let Pi;
      if ((ui & Ri.DELETE) === Ri.DELETE) {
        const ii = Wi?.[li];
        void 0 !== ii && Si.removeRef(ii), ui !== Ri.DELETE_AND_ADD && Ui[Di](ei), Pi = void 0
      }
      if (ui === Ri.DELETE);
      else if ("string" === typeof mi) Pi = Ou[mi](Gi, Ii);
      else if (Ku(mi)) Pi = function(ii, ui, Ui) {
        return ou(ii, (0, Ou[ii.wire])(ui, Ui))
      }(mi.quantized, Gi, Ii);
      else if (ne.is(mi)) {
        const Ui = Ou.number(Gi, Ii);
        if (Pi = Si.refs.get(Ui), (ui & Ri.ADD) === Ri.ADD) {
          const ei = ii.getInstanceType(Gi, Ii, mi);
          Pi || (Pi = ii.createInstanceOfType(ei)), Si.addRef(Ui, Pi, Pi !== Wi || ui === Ri.DELETE_AND_ADD && Pi === Wi)
        }
      } else {
        const Ui = (Zi = Object.keys(mi)[0], tu[Zi]),
          ei = Ou.number(Gi, Ii);
        null !== ii.resyncVisited && function(ii, ui) {
          const Ui = ii.resyncVisited;
          Ui.has(ui) || Ui.set(ui, new Set)
        }(ii, ei);
        const Di = Si.refs.has(ei) ? Wi || Si.refs.get(ei) : Ui.constructor.initializeForDecoder();
        if (Pi = Di.clone(!0), Pi[Qi] = Object.values(mi)[0], Wi) {
          let ii = Wi[li];
          if (void 0 !== ii && ei !== ii) {
            (ui & Ri.DELETE) !== Ri.DELETE && Si.removeRef(ii);
            const Ui = Wi.entries();
            let ei;
            for (;
              (ei = Ui.next()) && !ei.done;) {
              const [ui, Ui] = ei.value;
              "object" === typeof Ui && (ii = Ui[li]), vi?.push({
                ref: Wi,
                refId: ii,
                op: Ri.DELETE,
                field: ui,
                value: void 0,
                previousValue: Ui
              })
            }
          }
        }
        Si.addRef(ei, Pi, Di !== Wi || ui === Ri.DELETE_AND_ADD && Di === Wi)
      }
      var Zi;
      return Pi
    }
    const pU = function(ii, ui, Ui, ei, Ri) {
        const Wi = ui[Ui.offset++],
          mi = ei.constructor[Symbol.metadata],
          li = Wi >> 6 << 6,
          Gi = Wi % (li || 255),
          Ii = mi[Gi];
        if (void 0 === Ii) return console.warn("@colyseus/schema: field not defined at", {
          index: Gi,
          ref: ei.constructor.name,
          metadata: mi
        }), -1;
        const vi = !0 === Ii.deprecated,
          Si = vi ? void 0 : ei[Pi](Gi),
          Di = BU(ii, li, ei, Gi, Si, Ii.type, ui, Ui, Ri);
        vi || (null !== Di && void 0 !== Di && (ei[Ii.name] = Di), Si !== Di && Ri?.push({
          ref: ei,
          refId: ii.currentRefId,
          op: li,
          field: Ii.name,
          value: Di,
          previousValue: Si
        }))
      },
      LU = function(ii, ui, Ui, ei, Wi) {
        const mi = ei[zi] ?? ei,
          li = ui[Ui.offset++];
        if (li === Ri.CLEAR) return ii.removeChildRefs(mi, Wi), void mi.clear();
        const Gi = Ou.number(ui, Ui),
          Ii = mi[Qi],
          vi = mi.constructor.COLLECTION_KIND;
        let Si;
        (li & Ri.ADD) === Ri.ADD ? vi === AU ? (Si = Ou.string(ui, Ui), mi.setIndex(Gi, Si)) : Si = Gi : Si = mi.getIndex(Gi);
        const Di = mi[Pi](Gi),
          Zi = BU(ii, li, ei, Gi, Di, Ii, ui, Ui, Wi);
        if (null !== ii.resyncVisited && FU(ii, ei, li, Si, Di, Zi, Wi), null !== Zi && void 0 !== Zi) switch (vi) {
          case AU:
            mi.$items.set(Si, Zi);
            break;
          case MU:
            mi.$setAt(Gi, Zi, null !== ii.resyncVisited && li === Ri.ADD ? Ri.REPLACE : li);
            break;
          case bU:
          case JU:
          case wU:
            mi.$items.has(Gi) || (mi.$items.set(Gi, Zi), "number" === typeof mi.$refId && Gi >= mi.$refId && (mi.$refId = Gi + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${mi.constructor?.name} \u2014 item at index ${Gi} was not stored.`)
        }
        Di !== Zi && Wi?.push({
          ref: ei,
          refId: ii.currentRefId,
          op: li,
          dynamicIndex: Si,
          value: Zi,
          previousValue: Di
        })
      },
      CU = function(ii, ui, Ui, ei, Wi) {
        const mi = ei[zi] ?? ei;
        let li, Gi = ui[Ui.offset++];
        if (Gi === Ri.CLEAR) return ii.removeChildRefs(mi, Wi), void mi.clear();
        if (Gi === Ri.REVERSE) return void mi.items.reverse();
        if (Gi === Ri.DELETE_BY_REFID) {
          const Gi = Ou.number(ui, Ui),
            Ii = ii.root.refs.get(Gi);
          if (void 0 === Ii) return;
          if (ii.root.removeRef(Gi), li = mi.findIndex((ii => ii === Ii)), -1 === li) return;
          return mi[Di](li), void Wi?.push({
            ref: ei,
            refId: ii.currentRefId,
            op: Ri.DELETE,
            dynamicIndex: li,
            value: void 0,
            previousValue: Ii
          })
        }
        if (Gi === Ri.ADD_BY_REFID) {
          const ei = Ou.number(ui, Ui),
            Ri = ii.root.refs.get(ei);
          Ri && (li = mi.findIndex((ii => ii === Ri))), -1 !== li && void 0 !== li || (li = mi.length)
        } else li = Ou.number(ui, Ui);
        const Ii = mi[Qi];
        let vi = li;
        const Si = mi.items[li],
          Pi = BU(ii, Gi, ei, li, Si, Ii, ui, Ui, Wi);
        null !== ii.resyncVisited && FU(ii, ei, Gi, li, Si, Pi, Wi), null !== Pi && void 0 !== Pi && Pi !== Si && mi.$setAt(li, Pi, null !== ii.resyncVisited && Gi === Ri.ADD ? Ri.REPLACE : Gi), Si !== Pi && Wi?.push({
          ref: ei,
          refId: ii.currentRefId,
          op: Gi,
          dynamicIndex: vi,
          value: Pi,
          previousValue: Si
        })
      };
    class ie extends Error {}

    function ue(ii, ui, Ui, ei) {
      if (!(ii instanceof ui)) throw new ie(`a '${ui.name}' was expected, but '${ii&&ii.constructor.name}' was provided in ${Ui.constructor.name}#${ei}`)
    }
    const Ue = (ii, ui) => {
        const Ui = ii.toString(),
          ei = ui.toString();
        return Ui < ei ? -1 : Ui > ei ? 1 : 0
      },
      ee = {
        get: (ii, ui) => "symbol" === typeof ui || isNaN(ui) ? Reflect.get(ii, ui) : ii.items[ui],
        set: (ii, ui, Ui) => {
          if ("symbol" !== typeof ui && !isNaN(ui)) {
            if (void 0 === Ui || null === Ui) ii.$deleteAt(ui);
            else {
              let ei;
              if (Ui[Xi]) {
                ue(Ui, ii[Qi], ii, ui);
                const Wi = ii.items[ui];
                ii.isMovingItems ? (ei = ii.$wireIndex(Number(ui)), void 0 !== Wi ? Ui[Xi].isNew ? ii[Xi].indexedOperation(ei, Ri.MOVE_AND_ADD) : (ii[Xi].getChange(ei) & Ri.DELETE) === Ri.DELETE ? ii[Xi].indexedOperation(ei, Ri.DELETE_AND_MOVE) : ii[Xi].indexedOperation(ei, Ri.MOVE) : Ui[Xi].isNew && ii[Xi].indexedOperation(ei, Ri.ADD), Ui[Xi].setParent(ii, ii[Xi].root, ei)) : ei = ii.$changeAt(Number(ui), Ui), void 0 !== Wi && Wi[Xi].root?.remove(Wi[Xi])
              } else ei = ii.$changeAt(Number(ui), Ui);
              ii.items[ui] = Ui, void 0 !== ei && (ii.tmpItems[ei] = Ui)
            }
            return !0
          }
          return Reflect.set(ii, ui, Ui)
        },
        deleteProperty: (ii, ui) => ("number" === typeof ui ? ii.$deleteAt(ui) : delete ii[ui], !0),
        has: (ii, ui) => "symbol" === typeof ui || isNaN(Number(ui)) ? Reflect.has(ii, ui) : Reflect.has(ii.items, ui)
      };
    class Re {
      [Xi];
      [li];
      [zi];
      [Qi];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[Ii] = oU;
      static[vi] = CU;
      static COLLECTION_KIND = MU;
      static[Si](ii, ui, Ui) {
        if (!Ui) return !0;
        const ei = ii[zi] ?? ii;
        return "string" === typeof ei[Qi] || Ui.isChangeTreeVisible(ei.tmpItems[ui]?.[Xi])
      }
      static is(ii) {
        return Array.isArray(ii) || void 0 !== ii.array
      }
      static from(ii) {
        return new Re(...Array.from(ii))
      }
      constructor() {
        this[Qi] = void 0, this[zi] = this;
        const ii = new Proxy(this, ee);
        return Object.defineProperty(this, Xi, {
          value: new VU(ii, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), ii
      }
      static initializeForDecoder() {
        const ii = Object.create(Re.prototype);
        ii.items = [], ii.isMovingItems = !1, ii._needsCompaction = !1, ii[Qi] = void 0, ii[zi] = ii;
        const ui = new Proxy(ii, ee);
        return EU(ii, ui), ui
      }
      set length(ii) {
        0 === ii ? this.clear() : ii < this.items.length ? this.splice(ii, this.length - ii) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[Xi].pause()
      }
      resumeTracking() {
        this[Xi].resume()
      }
      untracked(ii) {
        return this[Xi].untracked(ii)
      }
      get isTrackingPaused() {
        return this[Xi].paused
      }
      push() {
        const ii = this[zi],
          ui = ii.items,
          Ui = ii.tmpItems,
          ei = ii[Xi],
          Wi = ii[Qi];
        let mi = Ui.length;
        for (let li = 0, Gi = arguments.length; li < Gi; li++, mi++) {
          const Gi = li < 0 || arguments.length <= li ? void 0 : arguments[li];
          if (void 0 === Gi || null === Gi) return;
          "object" === typeof Gi && Wi && ue(Gi, Wi, ii, li), ei.indexedOperation(mi, Ri.ADD), ui.push(Gi), Ui.push(Gi), Gi[Xi]?.setParent(this, ei.root, mi)
        }
        return mi
      }
      pop() {
        const ii = this[zi],
          ui = ii.tmpItems,
          Ui = ii.deletedIndexes;
        let ei = -1;
        for (let Wi = ui.length - 1; Wi >= 0; Wi--)
          if (!0 !== Ui[Wi]) {
            ei = Wi;
            break
          } if (ei < 0) return;
        const Ri = ii.$isUnsentAdd(ei);
        return ii[Xi].delete(ei), Ri ? ii.$cancelAdd(ei) : Ui[ei] = !0, ii.items.pop()
      }
      at(ii) {
        return ii < 0 && (ii += this.length), this.items[ii]
      }
      $wireIndex(ii) {
        const ui = this.deletedIndexes;
        if (0 === ui.length) return ii;
        const Ui = this.tmpItems;
        let ei = 0;
        for (let Ri = 0; Ri < Ui.length; Ri++)
          if (!0 !== ui[Ri]) {
            if (ei === ii) return Ri;
            ei++
          } return Ui.length + (ii - ei)
      }
      $isUnsentAdd(ii) {
        const ui = this[Xi];
        return 0 === (576 & ui.flags) && !ui.paused && "string" !== typeof this[Qi] && ui.operationAt(ii) === Ri.ADD
      }
      $cancelAdd(ii) {
        let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Ui = this[Xi],
          ei = this.tmpItems[ii];
        this.tmpItems.splice(ii, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(ii, 1), Ui.removeAt(ii, 1);
        const Ri = ei?.[Xi];
        void 0 !== Ri && void 0 === Ri.root && Ri.removeParent(this), ui && this.$reindexChildren(ii)
      }
      $reindexChildren(ii, ui) {
        if (!this[Xi].hasFilteredFields) return;
        if ("string" === typeof this[Qi]) return;
        const Ui = this.tmpItems,
          ei = Ui.length;
        if (void 0 !== ui)
          for (; ii < ei && Ui[ii] === ui[ii];) ii++;
        for (let Ri = ii; Ri < ei; Ri++) Ui[Ri]?.[Xi]?.setParentIndex(this, Ri)
      }
      $changeAt(ii, ui) {
        if (void 0 === ui || null === ui) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[ii] === ui) return;
        const Ui = void 0 !== this.items[ii] ? "object" === typeof ui ? Ri.DELETE_AND_ADD : Ri.REPLACE : Ri.ADD,
          ei = this.$wireIndex(ii),
          Wi = this[Xi];
        return Wi.change(ei, Ui), ui[Xi]?.setParent(this, Wi.root, ei), ei
      }
      $deleteAt(ii, ui) {
        this[Xi].delete(this.$wireIndex(ii), ui)
      }
      $setAt(ii, ui, Ui) {
        Ui === Ri.ADD && void 0 !== this.items[ii] ? this.items.splice(ii, 0, ui) : Ui === Ri.DELETE_AND_MOVE ? (this.items.splice(ii, 1), this.items[ii] = ui) : (ii > this.items.length && (this._needsCompaction = !0), this.items[ii] = ui)
      }
      clear() {
        const ii = this[zi];
        if (0 === ii.items.length) return;
        const ui = ii[Xi];
        ui.forEachChild(((ii, Ui) => {
          ui.root?.remove(ii)
        })), ui.discard(), ui.operation(Ri.CLEAR), ii.items.length = 0, ii.tmpItems.length = 0
      } [di]() {
        const ii = this[zi] ?? this,
          ui = ii[Xi];
        if (ui.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const Ui = ii.items;
        for (let ei = 0; ei < Ui.length; ei++) Ui[ei]?.[di]?.();
        ii.items.length = 0, ii.tmpItems.length = 0, ii.deletedIndexes.length = 0, ui.recycle(), ii[li] = void 0
      }
      concat() {
        return new Re(...this.items.concat(...arguments))
      }
      join(ii) {
        return this.items.join(ii)
      }
      reverse() {
        const ii = this[zi],
          ui = ii[Xi];
        if (ui.has() || ii.deletedIndexes.length > 0) {
          const ui = ii.items.slice().reverse();
          return this.clear(), this.push(...ui), this
        }
        return ui.operation(Ri.REVERSE), ii.items.reverse(), ii.tmpItems.reverse(), ii.$reindexChildren(0), this
      }
      shift() {
        const ii = this[zi],
          ui = ii.items;
        if (0 === ui.length) return;
        const Ui = ii[Xi],
          ei = ii.deletedIndexes;
        let Wi = 0;
        for (; !0 === ei[Wi];) Wi++;
        const mi = ii.$isUnsentAdd(Wi);
        return Ui.delete(Wi, Ri.DELETE), mi ? ii.$cancelAdd(Wi) : ei[Wi] = !0, ui.shift()
      }
      slice(ii, ui) {
        const Ui = new Re;
        return Ui.push(...this.items.slice(ii, ui)), Ui
      }
      sort() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ue;
        const ui = this[zi];
        ui.isMovingItems = !0;
        const Ui = ui[Xi];
        return ui.items.sort(ii).forEach(((ii, ui) => Ui.change(ui, Ri.REPLACE))), ui.tmpItems.sort(ii), ui.$reindexChildren(0), ui.isMovingItems = !1, this
      }
      splice(ii, ui) {
        const Ui = this[zi],
          ei = Ui[Xi],
          Wi = Ui.items,
          mi = Ui.tmpItems,
          li = Ui.deletedIndexes,
          Gi = Wi.length,
          Ii = mi.length;
        for (var vi = arguments.length, Si = new Array(vi > 2 ? vi - 2 : 0), Pi = 2; Pi < vi; Pi++) Si[Pi - 2] = arguments[Pi];
        const Di = Si.length,
          Zi = [];
        for (let Ri = 0; Ri < Ii; Ri++) !0 !== li[Ri] && Zi.push(Ri);
        let Qi;
        if (Gi > ii) {
          void 0 === ui && (ui = Gi - ii);
          for (let Wi = ii; Wi < ii + ui; Wi++) {
            const ii = Zi[Wi],
              ui = Ui.$isUnsentAdd(ii);
            ei.delete(ii, Ri.DELETE), ui ? (Qi ??= []).push(ii) : li[ii] = !0
          }
        } else ui = 0;
        if (Di > 0) {
          const Wi = Zi[ii] ?? Gi,
            Ii = Math.min(Di, ui);
          for (let ii = 0; ii < Ii; ii++) {
            const ui = Wi + ii;
            let Ui;
            const Gi = void 0 !== Qi ? Qi.indexOf(ui) : -1; - 1 !== Gi ? (Qi.splice(Gi, 1), Ui = Ri.ADD) : Ui = li[ui] ? Ri.DELETE_AND_ADD : Ri.ADD, ei.indexedOperation(ui, Ui), mi[ui] = Si[ii], li[ui] = !1, Si[ii][Xi]?.setParent(this, ei.root, ui)
          }
          const vi = Di - Ii;
          if (vi > 0) {
            const ii = Wi + Ii;
            ei.insertAt(ii, vi);
            for (let ui = 0; ui < vi; ui++) Si[Ii + ui][Xi]?.setParent(this, ei.root, ii + ui);
            li.length > 0 && li.splice(ii, 0, ...new Array(vi).fill(!1)), mi.splice(ii, 0, ...Si.slice(Ii)), Ui.$reindexChildren(ii + vi)
          }
        }
        if (void 0 !== Qi && Qi.length > 0) {
          for (let ii = Qi.length - 1; ii >= 0; ii--) Ui.$cancelAdd(Qi[ii], !1);
          Ui.$reindexChildren(Qi[0])
        }
        return ei.root?.enqueueChangeTree(ei), Wi.splice(ii, ui, ...Si)
      }
      unshift() {
        const ii = this[zi],
          ui = ii[Xi];
        ui.unshift(arguments.length);
        for (let ei = 0; ei < arguments.length; ei++)(ei < 0 || arguments.length <= ei ? void 0 : arguments[ei])?.[Xi]?.setParent(this, ui.root, ei);
        const Ui = ii.deletedIndexes;
        return Ui.length > 0 && Ui.unshift(...new Array(arguments.length).fill(!1)), ii.tmpItems.unshift(...arguments), ii.$reindexChildren(arguments.length), ii.items.unshift(...arguments)
      }
      indexOf(ii, ui) {
        return this.items.indexOf(ii, ui)
      }
      lastIndexOf(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(ii, ui)
      }
      every(ii, ui) {
        return this.items.every(ii, ui)
      }
      some(ii, ui) {
        return this.items.some(ii, ui)
      }
      forEach(ii, ui) {
        return this.items.forEach(ii, ui)
      }
      map(ii, ui) {
        return this.items.map(ii, ui)
      }
      filter(ii, ui) {
        return this.items.filter(ii, ui)
      }
      reduce(ii, ui) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(ii, ui) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(ii, ui) {
        return this.items.find(ii, ui)
      }
      findIndex(ii, ui) {
        return this.items.findIndex(ii, ui)
      }
      fill(ii, ui, Ui) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(ii, ui, Ui) {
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
        return Re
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
      includes(ii, ui) {
        return this.items.includes(ii, ui)
      }
      flatMap(ii, ui) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(ii) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(ii, ui) {
        const Ui = this.items.slice();
        return ii < 0 && (ii += this.length), Ui[ii] = ui, new Re(...Ui)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(ii) {
        return this.items.slice().sort(ii)
      }
      toSpliced(ii, ui) {
        for (var Ui = arguments.length, ei = new Array(Ui > 2 ? Ui - 2 : 0), Ri = 2; Ri < Ui; Ri++) ei[Ri - 2] = arguments[Ri];
        const Wi = this.items.slice();
        return Wi.splice.apply(Wi, arguments), Wi
      }
      shuffle() {
        return this.move((ii => {
          let ui = this.items.length;
          for (; 0 != ui;) {
            let ii = Math.floor(Math.random() * ui);
            ui--, [this[ui], this[ii]] = [this[ii], this[ui]]
          }
        }))
      }
      move(ii) {
        return this.isMovingItems = !0, ii(this), this.isMovingItems = !1, this
      } [Pi](ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ui = this[zi] ?? this;
        return ui || Ui.deletedIndexes[ii] ? Ui.items[ii] : Ui.tmpItems[ii] || Ui.items[ii]
      } [Di](ii) {
        const ui = this[zi] ?? this;
        ui.items[ii] = void 0, ui._needsCompaction = !0
      } [Yi]() {
        const ii = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, ii), this.deletedIndexes.length = 0)
      } [si]() {
        const ii = this[zi] ?? this;
        ii._needsCompaction && (ii._needsCompaction = !1, ii.items = ii.items.filter((ii => void 0 !== ii)))
      } [Zi](ii, ui, Ui) {
        const ei = this[zi] ?? this,
          Ri = ei.items;
        let Wi = !1;
        for (let mi = 0; mi < Ri.length; mi++) {
          const li = Ri[mi];
          ii.has(mi) ? Ui(li) : (Wi = !0, ui(li, mi), ei[Di](mi))
        }
        Wi && ei[si]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((ii => "function" === typeof ii.toJSON ? ii.toJSON() : ii))
      }
      clone(ii) {
        let ui;
        return ii ? (ui = new Re, ui.push(...this.items)) : ui = new Re(...this.map((ii => ii[Xi] ? ii.clone() : ii))), ui
      }
    }
    qu("array", {
      constructor: Re
    });
    class We {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(ii) {
        const ui = this.indexByKey[ii];
        return void 0 === ui ? void 0 : ui
      }
      assign(ii) {
        const ui = this.nextIndex++;
        return this.indexByKey[ii] = ui, this.keyByIndex.set(ui, ii), ui
      }
      snapshot(ii, ui) {
        (this.snapshots ??= new Map).set(ii, ui)
      }
      forgetSnapshot(ii) {
        this.snapshots?.delete(ii)
      }
      snapshotAt(ii) {
        return this.snapshots?.get(ii)
      }
      setIndex(ii, ui) {
        this.keyByIndex.set(ii, ui), this.indexByKey[ui] = ii
      }
      keyOf(ii) {
        return this.keyByIndex.get(ii)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [ii] of this.snapshots) {
            const ui = this.keyByIndex.get(ii);
            void 0 !== ui && (delete this.indexByKey[ui], this.keyByIndex.delete(ii))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class me {
      [Xi];
      [li];
      childType;
      [Qi];
      $items = new Map;
      journal = new We;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ii) {
        (this._stream ??= ru()).maxPerTick = ii
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ii) {
        (this._stream ??= ru()).priority = ii
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[Ii] = yU;
      static[vi] = LU;
      static COLLECTION_KIND = AU;
      static[Si](ii, ui, Ui) {
        if (!Ui || "string" === typeof ii[Qi]) return !0;
        const ei = ii[Pi](ui) ?? ii.journal.snapshotAt(ui);
        return Ui.isChangeTreeVisible(ei[Xi])
      }
      static is(ii) {
        return void 0 !== ii.map
      }
      constructor(ii) {
        if (Object.defineProperty(this, Xi, {
            value: new VU(this),
            enumerable: !1,
            writable: !0
          }), this[Qi] = void 0, ii)
          if (ii instanceof Map || ii instanceof me) ii.forEach(((ii, ui) => this.set(ui, ii)));
          else
            for (const ui in ii) this.set(ui, ii[ui])
      }
      static initializeForDecoder() {
        const ii = Object.create(me.prototype);
        return ii.$items = new Map, ii.journal = new We, ii[Qi] = void 0, EU(ii), ii
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return me
      }
      set(ii, ui) {
        if (void 0 === ui || null === ui) throw new Error(`MapSchema#set('${ii}', ${ui}): trying to set ${ui} value on '${ii}'.`);
        "object" === typeof ui && this[Qi] && ue(ui, this[Qi], this, ii), ii = ii.toString();
        const Ui = this[Xi],
          ei = void 0 !== ui[Xi],
          Wi = this.journal;
        let mi, li = Wi.indexOf(ii);
        if (void 0 !== li) {
          mi = Ri.REPLACE;
          const Ui = this.$items.get(ii);
          if (Ui === ui) return;
          ei && (mi = Ri.DELETE_AND_ADD, void 0 !== Ui && Ui[Xi].root?.remove(Ui[Xi])), void 0 !== Wi.snapshotAt(li) && Wi.forgetSnapshot(li)
        } else li = Wi.assign(ii), mi = Ri.ADD;
        return this.$items.set(ii, ui), mi === Ri.ADD && Ui.isStreamCollection ? void 0 !== Ui.root && ju(this, Ui.root, li) : Ui.change(li, mi), ei && ui[Xi].setParent(this, Ui.root, li), this
      }
      get(ii) {
        return this.$items.get(ii)
      }
      getOrInsert(ii, ui) {
        return this.$items.has(ii) ? this.$items.get(ii) : (this.set(ii, ui), ui)
      }
      getOrInsertComputed(ii, ui) {
        if (this.$items.has(ii)) return this.$items.get(ii);
        const Ui = ui(ii);
        return this.set(ii, Ui), Ui
      }
      delete(ii) {
        if (!this.$items.has(ii)) return !1;
        const ui = this.journal.indexOf(ii),
          Ui = this.$items.get(ii),
          ei = this[Xi];
        if (ei.isStreamCollection) {
          const Ri = ei.root;
          let Wi = !1;
          return void 0 !== Ri && (Wi = nu(this, Ri, this[li], ui)), void 0 !== Ui?.[Xi] && Ri?.remove(Ui[Xi]), this.$items.delete(ii), Wi || this.journal.snapshot(ui, Ui), !0
        }
        return this.journal.snapshot(ui, Ui), ei.delete(ui), this.$items.delete(ii)
      }
      clear() {
        const ii = this[Xi];
        ii.discard(), ii.forEachChild(((ui, Ui) => {
          ii.root?.remove(ui)
        })), this.journal.reset(), this.$items.clear(), ii.operation(Ri.CLEAR)
      } [di]() {
        const ii = this[Xi];
        if (ii.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((ii => ii?.[di]?.())), this.$items.clear(), this.journal.reset(), ii.recycle(), this[li] = void 0
      }
      has(ii) {
        return this.$items.has(ii)
      }
      forEach(ii) {
        this.$items.forEach(ii)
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
        this[Xi].pause()
      }
      resumeTracking() {
        this[Xi].resume()
      }
      untracked(ii) {
        return this[Xi].untracked(ii)
      }
      get isTrackingPaused() {
        return this[Xi].paused
      }
      setIndex(ii, ui) {
        this.journal.setIndex(ii, ui)
      }
      getIndex(ii) {
        return this.journal.keyOf(ii)
      } [Pi](ii) {
        const ui = this.journal.keyOf(ii);
        return void 0 !== ui ? this.$items.get(ui) : void 0
      } [Di](ii) {
        const ui = this.journal.keyOf(ii);
        void 0 !== ui && (this.$items.delete(ui), this.journal.keyByIndex.delete(ii))
      } [Zi](ii, ui, Ui) {
        let ei = null;
        if (this.$items.forEach(((Ri, Wi) => {
            ii.has(Wi) ? Ui(Ri) : ((ei ??= new Set).add(Wi), ui(Ri, Wi))
          })), null !== ei) {
          ei.forEach((ii => {
            this.$items.delete(ii), delete this.journal.indexByKey[ii]
          }));
          const ii = [];
          this.journal.keyByIndex.forEach(((ui, Ui) => {
            ei.has(ui) && ii.push(Ui)
          }));
          for (let ui = 0; ui < ii.length; ui++) this.journal.keyByIndex.delete(ii[ui])
        }
      } [Yi]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(ii) {
        fu(this, ii)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (ii => {
          let [ui, Ui] = ii;
          return [ui, "function" === typeof Ui.toJSON ? Ui.toJSON() : Ui]
        })))
      }
      clone(ii) {
        let ui;
        return ii ? ui = Object.assign(new me, this) : (ui = new me, this.forEach(((ii, Ui) => {
          ii[Xi] ? ui.set(Ui, ii.clone()) : ui.set(Ui, ii)
        }))), ui
      }
    }
    qu("map", {
      constructor: me
    });
    class le {
      [Xi];
      [li];
      [Qi];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ii) {
        (this._stream ??= ru()).maxPerTick = ii
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ii) {
        (this._stream ??= ru()).priority = ii
      }
      static[Ii] = KU;
      static[vi] = LU;
      static COLLECTION_KIND = JU;
      static[Si](ii, ui, Ui) {
        return !Ui || "string" === typeof ii[Qi] || Ui.isChangeTreeVisible((ii[Pi](ui) ?? ii.deletedItems[ui])[Xi])
      }
      static is(ii) {
        return void 0 !== ii.collection
      }
      constructor(ii) {
        Object.defineProperty(this, Xi, {
          value: new VU(this),
          enumerable: !1,
          writable: !0
        }), this[Qi] = void 0, ii && ii.forEach((ii => this.add(ii)))
      }
      static initializeForDecoder() {
        const ii = Object.create(le.prototype);
        return ii.$items = new Map, ii.deletedItems = {}, ii.$refId = 0, ii[Qi] = void 0, EU(ii), ii
      }
      add(ii) {
        const ui = this.$refId++,
          Ui = this[Xi];
        return this.$items.set(ui, ii), Ui.isStreamCollection ? void 0 !== Ui.root && ju(this, Ui.root, ui) : Ui.change(ui), void 0 !== ii[Xi] && ii[Xi].setParent(this, Ui.root, ui), ui
      }
      at(ii) {
        const ui = Array.from(this.$items.keys())[ii];
        return this.$items.get(ui)
      }
      entries() {
        return this.$items.entries()
      }
      delete(ii) {
        const ui = this.$items.entries();
        let Ui, ei;
        for (;
          (ei = ui.next()) && !ei.done;)
          if (ii === ei.value[1]) {
            Ui = ei.value[0];
            break
          } if (void 0 === Ui) return !1;
        const Ri = this[Xi];
        if (Ri.isStreamCollection) {
          const ii = Ri.root,
            ui = this.$items.get(Ui);
          return void 0 !== ii && nu(this, ii, this[li], Ui), void 0 !== ui?.[Xi] && ii?.remove(ui[Xi]), this.deletedItems[Ui] = ui, this.$items.delete(Ui)
        }
        return this.deletedItems[Ui] = Ri.delete(Ui), this.$items.delete(Ui)
      }
      clear() {
        const ii = this[Xi];
        ii.discard(), ii.forEachChild(((ui, Ui) => {
          ii.root?.remove(ui)
        })), this.$items.clear(), ii.operation(Ri.CLEAR)
      } [di]() {
        const ii = this[Xi];
        if (ii.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((ii => ii?.[di]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ii.recycle(), this[li] = void 0
      }
      has(ii) {
        return Array.from(this.$items.values()).some((ui => ui === ii))
      }
      forEach(ii) {
        this.$items.forEach(((ui, Ui, ei) => ii(ui, Ui, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Xi].pause()
      }
      resumeTracking() {
        this[Xi].resume()
      }
      untracked(ii) {
        return this[Xi].untracked(ii)
      }
      get isTrackingPaused() {
        return this[Xi].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(ii, ui) {}
      getIndex(ii) {
        return ii
      } [Pi](ii) {
        return this.$items.get(ii)
      } [Di](ii) {
        this.$items.delete(ii)
      } [Zi](ii, ui, Ui) {
        let ei = null;
        if (this.$items.forEach(((Ri, Wi) => {
            ii.has(Wi) ? Ui(Ri) : ((ei ??= []).push(Wi), ui(Ri, Wi))
          })), null !== ei)
          for (let Ri = 0; Ri < ei.length; Ri++) this[Di](ei[Ri])
      } [Yi]() {
        for (const ii in this.deletedItems) delete this.deletedItems[ii]
      }
      _dropView(ii) {
        fu(this, ii)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ii = [];
        return this.forEach(((ui, Ui) => {
          ii.push("function" === typeof ui.toJSON ? ui.toJSON() : ui)
        })), ii
      }
      clone(ii) {
        let ui;
        return ii ? ui = Object.assign(new le, this) : (ui = new le, this.forEach((ii => {
          ii[Xi] ? ui.add(ii.clone()) : ui.add(ii)
        }))), ui
      }
    }
    qu("collection", {
      constructor: le
    });
    class Ge {
      [Xi];
      [li];
      [Qi];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ii) {
        (this._stream ??= ru()).maxPerTick = ii
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ii) {
        (this._stream ??= ru()).priority = ii
      }
      static[Ii] = KU;
      static[vi] = LU;
      static COLLECTION_KIND = bU;
      static[Si](ii, ui, Ui) {
        return !Ui || "string" === typeof ii[Qi] || Ui.isVisible((ii[Pi](ui) ?? ii.deletedItems[ui])[Xi])
      }
      static is(ii) {
        return void 0 !== ii.set
      }
      constructor(ii) {
        Object.defineProperty(this, Xi, {
          value: new VU(this),
          enumerable: !1,
          writable: !0
        }), this[Qi] = void 0, ii && ii.forEach((ii => this.add(ii)))
      }
      static initializeForDecoder() {
        const ii = Object.create(Ge.prototype);
        return ii.$items = new Map, ii.deletedItems = {}, ii.$refId = 0, ii[Qi] = void 0, EU(ii), ii
      }
      add(ii) {
        if (this.has(ii)) return !1;
        const ui = this.$refId++,
          Ui = this[Xi];
        return this.$items.set(ui, ii), Ui.isStreamCollection ? void 0 !== Ui.root && ju(this, Ui.root, ui) : Ui.change(ui, Ri.ADD), void 0 !== ii[Xi] && ii[Xi].setParent(this, Ui.root, ui), ui
      }
      entries() {
        return this.$items.entries()
      }
      delete(ii) {
        const ui = this.$items.entries();
        let Ui, ei;
        for (;
          (ei = ui.next()) && !ei.done;)
          if (ii === ei.value[1]) {
            Ui = ei.value[0];
            break
          } if (void 0 === Ui) return !1;
        const Ri = this[Xi];
        if (Ri.isStreamCollection) {
          const ii = Ri.root,
            ui = this.$items.get(Ui);
          return void 0 !== ii && nu(this, ii, this[li], Ui), void 0 !== ui?.[Xi] && ii?.remove(ui[Xi]), this.deletedItems[Ui] = ui, this.$items.delete(Ui)
        }
        return this.deletedItems[Ui] = Ri.delete(Ui), this.$items.delete(Ui)
      }
      clear() {
        const ii = this[Xi];
        ii.discard(), this.$items.clear(), ii.operation(Ri.CLEAR)
      } [di]() {
        const ii = this[Xi];
        if (ii.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((ii => ii?.[di]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ii.recycle(), this[li] = void 0
      }
      has(ii) {
        const ui = this.$items.values();
        let Ui, ei = !1;
        for (;
          (Ui = ui.next()) && !Ui.done;)
          if (ii === Ui.value) {
            ei = !0;
            break
          } return ei
      }
      forEach(ii) {
        this.$items.forEach(((ui, Ui, ei) => ii(ui, Ui, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Xi].pause()
      }
      resumeTracking() {
        this[Xi].resume()
      }
      untracked(ii) {
        return this[Xi].untracked(ii)
      }
      get isTrackingPaused() {
        return this[Xi].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(ii, ui) {}
      getIndex(ii) {
        return ii
      } [Pi](ii) {
        return this.$items.get(ii)
      } [Di](ii) {
        this.$items.delete(ii)
      } [Zi](ii, ui, Ui) {
        let ei = null;
        if (this.$items.forEach(((Ri, Wi) => {
            ii.has(Wi) ? Ui(Ri) : ((ei ??= []).push(Wi), ui(Ri, Wi))
          })), null !== ei)
          for (let Ri = 0; Ri < ei.length; Ri++) this[Di](ei[Ri])
      } [Yi]() {
        for (const ii in this.deletedItems) delete this.deletedItems[ii]
      }
      _dropView(ii) {
        fu(this, ii)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ii = [];
        return this.forEach(((ui, Ui) => {
          ii.push("function" === typeof ui.toJSON ? ui.toJSON() : ui)
        })), ii
      }
      clone(ii) {
        let ui;
        return ii ? ui = Object.assign(new Ge, this) : (ui = new Ge, this.forEach((ii => {
          ii[Xi] ? ui.add(ii.clone()) : ui.add(ii)
        }))), ui
      }
    }
    qu("set", {
      constructor: Ge
    });
    class Ie {
      [Xi];
      [li];
      [Qi];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ii) {
        (this._stream ??= ru()).maxPerTick = ii
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ii) {
        (this._stream ??= ru()).priority = ii
      }
      static $isStream = !0;
      static[Ii] = KU;
      static[vi] = LU;
      static COLLECTION_KIND = wU;
      static[Si](ii, ui, Ui) {
        if (!Ui) return !0;
        const ei = ii[Pi](ui);
        return void 0 !== ei && Ui.isVisible(ei[Xi])
      }
      static is(ii) {
        return ii && void 0 !== ii.stream
      }
      constructor() {
        Object.defineProperty(this, Xi, {
          value: new VU(this),
          enumerable: !1,
          writable: !0
        }), this[Qi] = void 0
      }
      static initializeForDecoder() {
        const ii = Object.create(Ie.prototype);
        return ii.$items = new Map, ii.$nextPosition = 0, ii._itemIndex = new Map, ii[Qi] = void 0, EU(ii), ii
      }
      add(ii) {
        if (this._itemIndex.has(ii)) return -1;
        const ui = this.$nextPosition++;
        this.$items.set(ui, ii), this._itemIndex.set(ii, ui);
        const Ui = this[Xi].root;
        return void 0 !== ii[Xi] && ii[Xi].setParent(this, Ui, ui), void 0 !== Ui && ju(this, Ui, ui), ui
      }
      remove(ii) {
        const ui = this._itemIndex.get(ii);
        if (void 0 === ui) return !1;
        this._itemIndex.delete(ii), this.$items.delete(ui);
        const Ui = this[Xi].root;
        return void 0 !== Ui && (nu(this, Ui, this[li], ui), void 0 !== ii[Xi] && Ui.remove(ii[Xi])), !0
      }
      has(ii) {
        return this._itemIndex.has(ii)
      }
      clear() {
        const ii = this[Xi].root;
        if (void 0 !== ii) {
          ! function(ii, ui, Ui) {
            const ei = ii._stream;
            if (void 0 !== ei) {
              ei.broadcastPending.clear();
              for (const ii of ei.sentBroadcast) ei.broadcastDeletes.add(ii);
              ei.sentBroadcast.clear(), ui.forEachActiveView((ii => {
                ei.pendingByView.get(ii.id)?.clear();
                const ui = ei.sentByView.get(ii.id);
                if (void 0 !== ui && ui.size > 0) {
                  let ei = ii.changes.get(Ui);
                  void 0 === ei && (ei = new Map, ii.changes.set(Ui, ei));
                  for (const ii of ui) ei.set(ii, Ri.DELETE);
                  ui.clear()
                }
              }))
            }
          }(this, ii, this[li]);
          for (const ui of this.$items.values()) void 0 !== ui[Xi] && ii.remove(ui[Xi])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(ii) {
        for (const [ui, Ui] of this.$items) ii(Ui, ui, this)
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
      setIndex(ii, ui) {}
      getIndex(ii) {
        return ii
      } [Pi](ii) {
        return this.$items.get(ii)
      } [Di](ii) {
        const ui = this.$items.get(ii);
        void 0 !== ui && (this._itemIndex.delete(ui), this.$items.delete(ii))
      } [Zi]() {} [Yi]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ii = [];
        return this.forEach((ui => {
          ii.push("function" === typeof ui?.toJSON ? ui.toJSON() : ui)
        })), ii
      }
      clone(ii) {
        if (ii) {
          return Object.assign(new Ie, this)
        }
        const ui = new Ie;
        return ui.maxPerTick = this.maxPerTick, this.forEach((ii => {
          ui.add("function" === typeof ii?.clone ? ii.clone() : ii)
        })), ui
      }
      _dropView(ii) {
        fu(this, ii)
      }
      _unregister() {}
    }
    qu("stream", {
      constructor: Ie
    });
    class ve {
      [ti] = !0;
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
      constructor(ii) {
        this._type = ii
      }
      default (ii) {
        return this._default = ii, this._hasDefault = !0, this
      }
      view(ii) {
        return this._view = ii ?? -1, this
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
        const ii = this._type;
        if (ii && "object" === typeof ii && void 0 !== ii.array) throw new Error(gu);
        return this._stream = !0, this
      }
      priority(ii) {
        return this._streamPriority = ii, this
      }
      deprecated() {
        let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = ii, this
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

    function Se(ii) {
      return null != ii && !0 === ii[ti]
    }

    function Pe(ii) {
      return () => new ve(ii)
    }

    function De(ii) {
      if (Se(ii)) {
        const ui = ii._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof ui?`use the type name instead: t.array("${ui}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return ii
    }

    function Ze(ii) {
      return new ve({
        quantized: yu(ii)
      })
    }
    const Xe = Object.freeze({
        string: Pe("string"),
        number: Pe("number"),
        boolean: Pe("boolean"),
        int8: Pe("int8"),
        uint8: Pe("uint8"),
        int16: Pe("int16"),
        uint16: Pe("uint16"),
        int32: Pe("int32"),
        uint32: Pe("uint32"),
        int64: Pe("int64"),
        uint64: Pe("uint64"),
        float32: Pe("float32"),
        float64: Pe("float64"),
        bigint64: Pe("bigint64"),
        biguint64: Pe("biguint64"),
        ref: ii => new ve(ii),
        array: ii => new ve({
          array: De(ii)
        }),
        map: ii => new ve({
          map: De(ii)
        }),
        set: ii => new ve({
          set: De(ii)
        }),
        collection: ii => new ve({
          collection: De(ii)
        }),
        stream: ii => {
          const ui = new ve({
            stream: De(ii)
          });
          return ui._stream = !0, ui
        },
        quantized: Ze,
        angle: ii => Ze({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: ii?.bits ?? 16
        })
      }),
      Qe = -1;

    function ze(ii) {
      return xu.register(ii), ii
    }

    function Ye() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Qe;
      return function(ui, Ui) {
        const ei = Bu.initialize(ui.constructor);
        Bu.setTag(ei, Ui, ii)
      }
    }

    function de(ii, ui) {
      const Ui = Bu.initialize(ii.constructor);
      Bu.setUnreliable(Ui, ui)
    }

    function se(ii, ui) {
      const Ui = Bu.initialize(ii.constructor);
      Bu.setPatchOnly(Ui, ui)
    }

    function Oe(ii, ui) {
      const Ui = Bu.initialize(ii.constructor);
      Bu.setFullStateOnly(Ui, ui)
    }

    function te(ii, ui) {
      return function(Ui, ei) {
        const Ri = Ui.constructor;
        if (!ii) throw new Error(`${Ri.name}: @type() reference provided for "${ei}" is undefined. Make sure you don't have any circular dependencies.`);
        ii = Au(ii, `${Ri.name}.${ei}`), xu.register(Ri);
        const Wi = Object.getPrototypeOf(Ri)[Symbol.metadata],
          mi = Bu.initialize(Ri);
        let li = mi[ei];
        if (void 0 !== mi[li]) {
          if (mi[li].deprecated) return;
          if (void 0 !== mi[li].type) {
            const ii = new Error(`@colyseus/schema: Duplicate '${ei}' definition on '${Ri.name}'.\nCheck @type() annotation`);
            throw new Error(`${ii.message} ${ii.stack.split("\n")[4].trim()}`)
          }
        } else li = mi[ri] ?? (Wi && Wi[ri]) ?? -1, li++;
        if (ui && ui.manual) Bu.addField(mi, li, ei, ii, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: ui,
            childType: Ui
          } = au(ii);
          Bu.addField(mi, li, ei, ii, qe(ei, li, Ui, ui))
        }
        mi[Ti][ei] && Object.defineProperty(Ui, ei, mi[Ti][ei]), ("string" === typeof ii || Ku(ii)) && (mi[gi] || Object.defineProperty(mi, gi, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), mi[gi][li] = "string" === typeof ii ? eu[ii] : Fu(ii.quantized))
      }
    }
    const Te = {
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

    function qe(ii, ui, Ui, ei) {
      let Wi;
      return Wi = ei ? function(ii, ui, Ui, ei) {
        const Wi = ei.constructor === Re,
          mi = ei.constructor === me;
        return function(ii) {
          const ei = this[Oi],
            li = ei[ui];
          if (ii !== li) {
            if (void 0 !== ii && null !== ii) {
              if (!Wi || ii instanceof Re)
                if (!mi || ii instanceof me) ii[Qi] = Ui;
                else {
                  const ui = new me;
                  if (ui[Qi] = Ui, ii instanceof Map) ii.forEach(((ii, Ui) => ui.set(Ui, ii)));
                  else
                    for (const Ui in ii) ui.set(Ui, ii[Ui]);
                  ii = ui
                }
              else {
                const ui = new Re;
                ui[Qi] = Ui, ui.push(...ii), ii = ui
              }
              const ei = this[Xi],
                Ii = this.constructor;
              void 0 !== li && null !== li && li[Xi] ? (ei.root?.remove(li[Xi]), Ii[Gi](ei, ui, Ri.DELETE_AND_ADD)) : Ii[Gi](ei, ui, Ri.ADD), ii[Xi]?.setParent(this, ei.root, ui)
            } else void 0 !== li && null !== li && this[Xi].delete(ui);
            ei[ui] = ii
          }
        }
      }(0, ui, Ui, ei) : "string" === typeof Ui ? function(ii, ui, Ui) {
        const ei = Te[Ui],
          Wi = "string" === Ui,
          mi = "boolean" === Ui;
        return function(Ui) {
          const li = this[Oi],
            Ii = li[ui];
          if (Ui !== Ii) {
            if (void 0 !== Ui && null !== Ui) {
              if (!mi && void 0 !== ei && typeof Ui !== ei && (!Wi || null !== Ui)) {
                const ui = Ui && Ui.constructor ? ` (${Ui.constructor.name})` : "";
                throw new ie(`a '${ei}' was expected, but '${JSON.stringify(Ui)}'${ui} was provided in ${this.constructor.name}#${ii}`)
              }
              this.constructor[Gi](this[Xi], ui, Ri.ADD)
            } else void 0 !== Ii && null !== Ii && this[Xi].delete(ui);
            li[ui] = Ui
          }
        }
      }(ii, ui, Ui) : Ku(Ui) ? function(ii, ui, Ui) {
        return function(ei) {
          const Wi = this[Oi],
            mi = Wi[ui];
          if (void 0 !== ei && null !== ei) {
            if ("number" !== typeof ei) throw new ie(`a 'number' was expected, but '${JSON.stringify(ei)}' was provided in ${this.constructor.name}#${ii}`);
            if ((ei = ou(Ui, cu(Ui, ei))) === mi) return;
            this.constructor[Gi](this[Xi], ui, Ri.ADD)
          } else {
            if (ei === mi) return;
            void 0 !== mi && null !== mi && this[Xi].delete(ui)
          }
          Wi[ui] = ei
        }
      }(ii, ui, Ui.quantized) : function(ii, ui, Ui) {
        return function(ei) {
          const Wi = this[Oi],
            mi = Wi[ui];
          if (ei !== mi) {
            if (void 0 !== ei && null !== ei) {
              ue(ei, Ui, this, ii);
              const Wi = this[Xi],
                li = this.constructor;
              void 0 !== mi && null !== mi && mi[Xi] ? (Wi.root?.remove(mi[Xi]), li[Gi](Wi, ui, Ri.DELETE_AND_ADD)) : li[Gi](Wi, ui, Ri.ADD), ei[Xi]?.setParent(this, Wi.root, ui)
            } else void 0 !== mi && null !== mi && this[Xi].delete(ui);
            Wi[ui] = ei
          }
        }
      }(ii, ui, Ui), {
        get: function() {
          return this[Oi][ui]
        },
        set: Wi,
        enumerable: !0,
        configurable: !0
      }
    }

    function he() {
      let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(ui, Ui) {
        const ei = Bu.initialize(ui.constructor);
        Bu.setDeprecated(ei, Ui), ii && (ei[Ti] ??= {}, ei[Ti][Ui] = {
          get: function() {
            throw new Error(`${Ui} is deprecated.`)
          },
          set: function(ii) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(ui, Ui, ei[Ti][Ui]))
      }
    }
    let ge = !1;

    function re(ii, ui, Ui) {
      ge || (ge = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let ei in ui) te(ui[ei], Ui)(ii.prototype, ei);
      return ii
    }

    function ke(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ne;
      if (null == ii || "object" !== typeof ii) throw new Error(`schema(): first argument must be a fields object (got ${typeof ii}).`);
      const ei = {},
        Ri = {},
        Wi = {},
        mi = {},
        li = (ii, ui) => {
          if (ui.hasDefault)((ii, ui) => {
            "function" === typeof ui ? mi[ii] = ui : ui && "function" === typeof ui.clone ? mi[ii] = () => ui.clone() : Wi[ii] = ui
          })(ii, ui.default);
          else if (!ui.optional) {
            const Ui = function(ii) {
              if (ii && "object" === typeof ii) {
                if (void 0 !== ii.array) return () => new Re;
                if (void 0 !== ii.map) return () => new me;
                if (void 0 !== ii.set) return () => new Ge;
                if (void 0 !== ii.collection) return () => new le;
                if (void 0 !== ii.stream) return () => new Ie
              } else if ("function" === typeof ii && ne.is(ii) && (!ii.prototype.initialize || 0 === ii.prototype.initialize.length)) return () => new ii
            }(ui.type);
            Ui && (mi[ii] = Ui)
          }
        },
        Gi = {},
        Ii = [],
        vi = [],
        Si = {},
        Pi = [],
        Di = [],
        Zi = {},
        Xi = [];
      for (const Oi in ii) {
        const Ui = ii[Oi],
          Wi = `schema(${ui?`'${ui}'`:""}): field '${Oi}'`;
        if (Se(Ui)) {
          const ii = Ui.toDefinition();
          if (ii.noSync) {
            if (void 0 !== ii.view || ii.unreliable || ii.patchOnly || ii.fullStateOnly || ii.stream) throw new Error(`${Wi} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            li(Oi, ii);
            continue
          }
          if (ii.patchOnly && ii.fullStateOnly) throw new Error(`${Wi} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const ui = Au(ii.type, Wi);
          if ("function" === typeof ui && !ne.is(ui)) throw new Error(`${Wi} is a synced ref to non-Schema class '${ui.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          ei[Oi] = ui, void 0 !== ii.view && (Gi[Oi] = ii.view), ii.unreliable && Ii.push(Oi), ii.patchOnly && vi.push(Oi), ii.deprecated && (Si[Oi] = ii.deprecatedThrows), ii.fullStateOnly && Pi.push(Oi), ii.stream && Di.push(Oi), void 0 !== ii.streamPriority && (Zi[Oi] = ii.streamPriority), ii.optional && Xi.push(Oi), li(Oi, ii)
        } else {
          if ("function" !== typeof Ui) throw new Error(`${Wi} must be a t.* builder, Schema subclass, or method (got ${typeof Ui}).`);
          ne.is(Ui) ? (ei[Oi] = Ui, Ui.prototype.initialize && 0 !== Ui.prototype.initialize.length || (mi[Oi] = () => new Ui)) : Ri[Oi] = Ui
        }
      }
      const Qi = ii => {
          for (const ui in Wi) ii[ui] = Wi[ui];
          for (const ui in mi) ii[ui] = mi[ui]()
        },
        zi = () => {
          const ii = {};
          return Qi(ii), ii
        },
        Yi = "function" === typeof Ri.initialize,
        di = Ri.initialize ?? Ui._initialize,
        si = class extends Ui {
          constructor() {
            for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
            const Ri = ui[0];
            void 0 === Ri ? (super(), Qi(this)) : super(Object.assign(zi(), Yi ? (ii => {
              const ui = Object.keys(ei),
                Ui = {};
              for (const ei in ii) ui.includes(ei) || (Ui[ei] = ii[ei]);
              return Ui
            })(Ri) : Ri)), di && new.target === si && di.apply(this, ui)
          }
        };
      ui && Object.defineProperty(si, "name", {
        value: ui
      }), Bu.setFields(si, ei), si._getDefaultValues = zi, si._initialize = di, Object.assign(si.prototype, Ri);
      for (const Oi in Gi) Ye(Gi[Oi])(si.prototype, Oi);
      for (const Oi of Ii) de(si.prototype, Oi);
      for (const Oi of vi) se(si.prototype, Oi);
      for (const Oi in Si) he(Si[Oi])(si.prototype, Oi);
      if (Pi.length > 0 || Di.length > 0) {
        const ii = si[Symbol.metadata];
        for (const ui of Pi) Bu.setFullStateOnly(ii, ui);
        for (const ui of Di) Bu.setStream(ii, ui);
        for (const ui in Zi) Bu.setStreamPriority(ii, ui, Zi[ui])
      }
      if (Xi.length > 0) {
        const ii = si[Symbol.metadata];
        for (const ui of Xi) ii[ii[ui]].optional = !0
      }
      return si.extend = (ii, ui) => ke(ii, ui, si), si
    }

    function je(ii) {
      const ui = ii[Xi].root,
        Ui = {
          ops: {},
          refs: []
        };
      let ei = ui.changes.next;
      for (; ei;) {
        const ii = ei.changeTree;
        void 0 !== ii ? (Ui.refs.push(`refId#${ii.ref[li]}`), ii.forEach(((ii, ui) => {
          if (ii < 0 || !ui) return;
          const ei = Ri[ui];
          Ui.ops[ei] || (Ui.ops[ei] = 0), Ui.ops[ei]++
        })), ei = ei.next) : ei = ei.next
      }
      return Ui
    }
    class ne {
      static[Ii] = NU;
      static[vi] = pU;
      [li];
      [Oi];
      static initialize(ii) {
        Object.defineProperty(ii, Xi, {
          value: new VU(ii),
          enumerable: !1,
          writable: !0
        }), ii[Oi] = []
      }
      static initializeForDecoder() {
        const ii = Object.create(this.prototype);
        return EU(ii), ii[Oi] = [], ii
      }
      static reset(ii) {
        const ui = ii?.[Xi];
        if (void 0 === ui || "function" !== typeof ui.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== ui.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${ii.constructor.name}) with multiple parents.`);
        ii[di]()
      } [di]() {
        const ii = this.constructor[Symbol.metadata],
          ui = ii?.[ki] ?? [],
          Ui = this[Oi];
        for (let ei = 0; ei < ui.length; ei++) {
          const ii = Ui[ui[ei]];
          ii?.[di]?.()
        }
        this[Xi].recycle(), this[li] = void 0
      }
      static is(ii) {
        const ui = ii[Symbol.metadata];
        return "object" === typeof ui && null !== ui
      }
      static isSchema(ii) {
        return "function" === typeof ii?.assign
      }
      static[Gi](ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ri.ADD;
        ii.change(ui, Ui)
      }
      static[Si](ii, ui, Ui) {
        const ei = ii.constructor[Symbol.metadata],
          Ri = ei[ui]?.tag;
        return void 0 === Ui ? void 0 === Ri : void 0 === Ri || (Ri === Qe ? Ui.isChangeTreeVisible(ii[Xi]) : Ui.hasTagOnTree(ii[Xi], Ri))
      }
      constructor(ii) {
        ne.initialize(this), ii && ne.assignProps(this, ii)
      }
      assign(ii) {
        return ne.assignProps(this, ii), this
      }
      static assignProps(ii, ui) {
        const Ui = ii.constructor[Symbol.metadata];
        if (Ui && void 0 !== Ui[ri])
          for (let Ri = 0; Ri <= Ui[ri]; Ri++) {
            const ei = Ui[Ri];
            if (!ei) continue;
            const Wi = ui[ei.name];
            void 0 !== Wi && (ii[ei.name] = Wi)
          }
        const ei = Object.keys(ui);
        for (let Ri = 0; Ri < ei.length; Ri++) {
          const Wi = ei[Ri];
          Ui && void 0 !== Ui[Wi] || (ii[Wi] = ui[Wi])
        }
      }
      restore(ii) {
        const ui = this.constructor[Symbol.metadata];
        for (const Ui in ui) {
          const ei = ui[Ui],
            Ri = ei.name,
            Wi = ei.type,
            mi = ii[Ri];
          if (void 0 !== mi && null !== mi)
            if ("string" === typeof Wi) this[Ri] = mi;
            else if (ne.is(Wi)) {
            const ii = new Wi;
            ii.restore(mi), this[Ri] = ii
          } else if ("object" === typeof Wi) {
            const ii = Object.keys(Wi)[0],
              ui = Wi[ii];
            if ("map" === ii) {
              const ii = this[Ri];
              for (const Ui in mi)
                if (ne.is(ui)) {
                  const ei = new ui;
                  ei.restore(mi[Ui]), ii.set(Ui, ei)
                } else ii.set(Ui, mi[Ui])
            } else if ("array" === ii) {
              const ii = this[Ri];
              for (let Ui = 0; Ui < mi.length; Ui++)
                if (ne.is(ui)) {
                  const ei = new ui;
                  ei.restore(mi[Ui]), ii.push(ei)
                } else ii.push(mi[Ui])
            }
          }
        }
        return this
      }
      setDirty(ii, ui) {
        const Ui = this.constructor[Symbol.metadata];
        this[Xi].change(Ui[Ui[ii]].index, ui)
      }
      pauseTracking() {
        this[Xi].pause()
      }
      resumeTracking() {
        this[Xi].resume()
      }
      untracked(ii) {
        return this[Xi].untracked(ii)
      }
      get isTrackingPaused() {
        return this[Xi].paused
      }
      clone() {
        const ii = Object.create(this.constructor.prototype);
        ne.initialize(ii);
        const ui = this.constructor[Symbol.metadata];
        for (const Ui in ui) {
          const ei = ui[Ui].name;
          "object" === typeof this[ei] && "function" === typeof this[ei]?.clone ? ii[ei] = this[ei].clone() : ii[ei] = this[ei]
        }
        return ii
      }
      toJSON() {
        const ii = {},
          ui = this.constructor[Symbol.metadata];
        for (const Ui in ui) {
          const ei = ui[Ui],
            Ri = ei.name;
          ei.deprecated || null === this[Ri] || "undefined" === typeof this[Ri] || (ii[Ri] = "function" === typeof this[Ri].toJSON ? this[Ri].toJSON() : this[Ri])
        }
        return ii
      }
      discardAllChanges() {
        this[Xi].discardAll()
      } [Pi](ii) {
        return this[this.constructor[Symbol.metadata][ii].name]
      } [Di](ii) {
        this[this.constructor[Symbol.metadata][ii].name] = void 0
      }
      static debugRefIds(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ei = arguments.length > 3 ? arguments[3] : void 0,
          Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const Wi = ui ? ` - ${JSON.stringify(ii.toJSON())}` : "",
          mi = ii[Xi],
          Gi = ii[li],
          Ii = ei ? ei.root.refCount[Gi] : mi.refCount,
          vi = Ii > 1 ? ` [\xd7${Ii}]` : "";
        let Si = `${function(ii){return new Array(ii).fill(0).map(((ui,Ui)=>Ui===ii-1?"\u2514\u2500 ":"   ")).join("")}(Ui)}${Ri}${ii.constructor.name} (refId: ${Gi})${vi}${Wi}\n`;
        return mi.forEachChild(((Ri, Wi) => {
          let mi = Wi;
          "number" === typeof Wi && ii.$indexes && (mi = ii.$indexes.get(Wi) ?? Wi);
          const li = void 0 !== ii.forEach && void 0 !== mi ? `["${mi}"]: ` : "";
          Si += this.debugRefIds(Ri.ref, ui, Ui + 1, ei, li)
        })), Si
      }
      static debugRefIdEncodingOrder(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const Ui = [],
          ei = ii[Xi];
        if ("changes" === ui) {
          let ii = ei.root.changes?.next;
          for (; ii;) ii.changeTree && Ui.push(ii.changeTree.ref[li]), ii = ii.next;
          return Ui
        }
        const Ri = "allFilteredChanges" === ui,
          Wi = new Set,
          mi = ii => {
            Wi.has(ii) || (Wi.add(ii), ii.isFiltered === Ri && Ui.push(ii.ref[li]), ii.forEachChild(((ii, ui) => mi(ii))))
          };
        return mi(ei), Ui
      }
      static debugRefIdsFromDecoder(ii) {
        return this.debugRefIds(ii.state, !1, 0, ii)
      }
      static debugChanges(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ui = ii[Xi],
          ei = ui ? "allChanges" : "changes";
        let Wi = `${ii.constructor.name} (${ii[li]}) -> .${ei}:\n`;
        return ui ? Ui.forEachLive((ii => {
          Wi += `- [${ii}]: ADD (${JSON.stringify(Ui.getValue(Number(ii),!0))})\n`
        })) : Ui.forEach(((ii, ui) => {
          ii < 0 || !ui || (Wi += `- [${ii}]: ${Ri[ui]} (${JSON.stringify(Ui.getValue(Number(ii),!1))})\n`)
        })), Wi
      }
    }
    Wi(ne);
    const Ve = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class He {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const ii = {};
        for (const ui in this.changeTrees) ii[ui] = this.changeTrees[ui].refCount;
        return ii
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
      enqueueFilterRefresh(ii) {
        this.types.hasFilters && (ii.flags & jU || (ii.flags |= jU, this.pendingFilterRefresh.push(ii)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(ii) {
        this._freeViewIds.push(ii)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(ii) {
        this.activeViews.set(ii.id, new WeakRef(ii))
      }
      unregisterView(ii) {
        this.activeViews.delete(ii.id);
        const ui = ii.id;
        for (const Ui of this.streamTrees) Ui._dropView(ui)
      }
      forEachActiveView(ii) {
        for (const [ui, Ui] of this.activeViews) {
          const ei = Ui.deref();
          if (void 0 !== ei) ii(ei);
          else {
            this.activeViews.delete(ui);
            for (const ii of this.streamTrees) ii._dropView(ui)
          }
        }
      }
      registerStream(ii) {
        this.streamTrees.add(ii)
      }
      unregisterStream(ii) {
        this.streamTrees.delete(ii)
      }
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = ii, this.nextUniqueId = ui
      }
      add(ii) {
        const ui = ii.ref;
        void 0 === ui[li] && (Ve.value = this.nextUniqueId++, Object.defineProperty(ui, li, Ve));
        const Ui = ui[li],
          ei = void 0 === this.changeTrees[Ui];
        ei && (this.changeTrees[Ui] = ii), ii.needsRestage && (ii.needsRestage = !1, ii.forEachLiveWithCtx(ii, RU));
        const Ri = ei ? 0 : ii.refCount;
        return ii.refCount = Ri + 1, Ri > 0 && this.enqueueFilterRefresh(ii), ei
      }
      remove(ii) {
        const ui = ii.refCount - 1;
        if (ui <= 0) {
          if (ii.root = void 0, delete this.changeTrees[ii.ref[li]], ii.isStreamCollection) {
            const ui = ii.ref;
            ui._unregister?.(), this.unregisterStream(ui)
          }
          this.removeFromQueue(ii), this.removeFromUnreliableQueue(ii), ii.refCount = 0, ii.needsRestage = !0, ii.forEachChild(((ui, Ui) => {
            ui.removeParent(ii.ref) && (void 0 === ui.parentRef || ui.refCount > 0 ? this.remove(ui) : this.moveNextToParent(ui))
          }))
        } else ii.refCount = ui, this.enqueueFilterRefresh(ii), this.recursivelyMoveNextToParent(ii);
        return ui
      }
      recursivelyMoveNextToParent(ii) {
        this.moveNextToParent(ii), ii.forEachChild(((ii, ui) => this.recursivelyMoveNextToParent(ii)))
      }
      moveNextToParent(ii) {
        ii.changesNode && this._moveNextToParentInList(this.changes, ii, ii.changesNode, "changesNode"), ii.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, ii, ii.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(ii, ui, Ui, ei) {
        const Ri = ui.parent;
        if (!Ri || !Ri[Xi]) return;
        const Wi = Ri[Xi][ei];
        Wi && Wi !== Ui && (Ui.position > Wi.position || (Ui.prev ? Ui.prev.next = Ui.next : ii.next = Ui.next, Ui.next ? Ui.next.prev = Ui.prev : ii.tail = Ui.prev, Ui.prev = ii.tail, Ui.next = void 0, ii.tail.next = Ui, ii.tail = Ui, Ui.position = ii.nextPosition++))
      }
      enqueueChangeTree(ii) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ii.changesNode) || (ii.changesNode = this._appendToList(this.changes, ii))
      }
      enqueueUnreliable(ii) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ii.unreliableChangesNode) || (ii.unreliableChangesNode = this._appendToList(this.unreliableChanges, ii))
      }
      _appendToList(ii, ui) {
        const Ui = this._nodePool;
        let ei;
        return Ui.length > 0 ? (ei = Ui.pop(), ei.changeTree = ui, ei.next = void 0, ei.prev = void 0) : ei = {
          changeTree: ui,
          next: void 0,
          prev: void 0,
          position: 0
        }, ii.next ? (ei.prev = ii.tail, ii.tail.next = ei, ii.tail = ei) : (ii.nextPosition = 0, ii.next = ei, ii.tail = ei), ei.position = ii.nextPosition++, ei
      }
      releaseNode(ii) {
        ii.changeTree = void 0, ii.prev = void 0, ii.next = void 0, this._nodePool.push(ii)
      }
      removeFromQueue(ii) {
        return this._removeNode(this.changes, ii, ii.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(ii) {
        return this._removeNode(this.unreliableChanges, ii, ii.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(ii, ui, Ui, ei) {
        return !(!Ui || Ui.changeTree !== ui) && (Ui.prev ? Ui.prev.next = Ui.next : ii.next = Ui.next, Ui.next ? Ui.next.prev = Ui.prev : ii.tail = Ui.prev, ui[ei] = void 0, this.releaseNode(Ui), !0)
      }
    }

    function Ee(ii, ui) {
      if (-1 === ui || ui >= ii.length) return !1;
      const Ui = ii.length - 1;
      for (let ei = ui; ei < Ui; ei++) ii[ei] = ii[ei + 1];
      return ii.length = Ui, !0
    }

    function fe(ii, ui, Ui) {
      const ei = ~Ui,
        Ri = ii.changeTrees;
      for (const Wi in Ri) {
        const ii = Ri[Wi],
          Ui = ii.visibleViews;
        void 0 !== Ui && ui < Ui.length && (Ui[ui] &= ei);
        const mi = ii.subscribedViews;
        void 0 !== mi && ui < mi.length && (mi[ui] &= ei);
        const li = ii.tagViews;
        void 0 !== li && li.forEach((ii => {
          ui < ii.length && (ii[ui] &= ei)
        }))
      }
    }
    const Ne = new FinalizationRegistry((ii => {
      let {
        root: ui,
        id: Ui,
        slot: ei,
        bit: Ri
      } = ii;
      fe(ui, ei, Ri), ui.activeViews.delete(Ui);
      for (const Wi of ui.streamTrees) Wi._dropView(Ui);
      ui.releaseViewId(Ui)
    }));

    function ye(ii) {
      if (void 0 === ii) return "undefined";
      if (null === ii) return "null";
      const ui = typeof ii;
      return "string" === ui ? JSON.stringify(ii.length > 30 ? `${ii.slice(0,30)}\u2026` : ii) : "object" !== ui && "function" !== ui ? `${ui} ${String(ii)}` : Array.isArray(ii) ? `Array(${ii.length})` : ii.constructor?.name ?? "Object"
    }
    class Ke {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = ii, ii && (this.items = [])
      }
      _bindRoot(ii) {
        void 0 === this._root && (this._root = ii, this.id = ii.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), ii.registerView(this), Ne.register(this, {
          root: ii,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), fe(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), Ne.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(ii) {
        const ui = ii.visibleViews,
          Ui = this._slot;
        return void 0 !== ui && Ui < ui.length && 0 !== (ui[Ui] & this._bit)
      }
      markVisible(ii) {
        const ui = this._slot;
        let Ui = ii.visibleViews;
        for (void 0 === Ui && (Ui = ii.visibleViews = []); Ui.length <= ui;) Ui.push(0);
        Ui[ui] |= this._bit
      }
      unmarkVisible(ii) {
        const ui = ii.visibleViews;
        if (void 0 === ui) return;
        const Ui = this._slot;
        Ui < ui.length && (ui[Ui] &= ~this._bit)
      }
      isSubscribed(ii) {
        const ui = ii.subscribedViews,
          Ui = this._slot;
        return void 0 !== ui && Ui < ui.length && 0 !== (ui[Ui] & this._bit)
      }
      _setSubscribed(ii) {
        const ui = this._slot;
        let Ui = ii.subscribedViews;
        for (void 0 === Ui && (Ui = ii.subscribedViews = []); Ui.length <= ui;) Ui.push(0);
        Ui[ui] |= this._bit
      }
      _clearSubscribed(ii) {
        const ui = ii.subscribedViews;
        if (void 0 === ui) return;
        const Ui = this._slot;
        Ui < ui.length && (ui[Ui] &= ~this._bit)
      }
      hasTagOnTree(ii, ui) {
        const Ui = ii.tagViews;
        if (void 0 === Ui) return !1;
        const ei = this._slot,
          Ri = this._bit;
        for (let Wi = ui; 0 !== Wi; Wi &= Wi - 1) {
          const ii = Ui.get(Wi & -Wi);
          if (void 0 !== ii && ei < ii.length && 0 !== (ii[ei] & Ri)) return !0
        }
        return !1
      }
      addTag(ii, ui) {
        if (ui === Qe) return;
        let Ui = ii.tagViews;
        void 0 === Ui && (Ui = ii.tagViews = new Map);
        const ei = this._slot,
          Ri = this._bit;
        for (let Wi = ui; Wi > 0; Wi &= Wi - 1) {
          const ii = Wi & -Wi;
          let ui = Ui.get(ii);
          for (void 0 === ui && (ui = [], Ui.set(ii, ui)); ui.length <= ei;) ui.push(0);
          ui[ei] |= Ri
        }
      }
      removeTag(ii, ui) {
        if (ui === Qe) return;
        const Ui = ii.tagViews;
        if (void 0 === Ui) return;
        const ei = this._slot,
          Ri = ~this._bit;
        for (let Wi = ui; Wi > 0; Wi &= Wi - 1) {
          const ii = Ui.get(Wi & -Wi);
          void 0 !== ii && ei < ii.length && (ii[ei] &= Ri)
        }
      }
      removeAllTagsOnTree(ii) {
        const ui = ii.tagViews;
        if (void 0 === ui) return;
        const Ui = this._slot,
          ei = ~this._bit;
        ui.forEach((ii => {
          Ui < ii.length && (ii[Ui] &= ei)
        }))
      }
      add(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qe,
          Ui = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(ii, ui, Ui, !1)
      }
      _addImmediate(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qe;
        this._add(ii, ui, !0, !0)
      }
      _add(ii, ui, Ui, ei) {
        const Wi = ii?.[Xi];
        if (!Wi) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${ye(ii)}`), !1;
        const mi = Wi.parent;
        if (!mi && 0 !== ii[li]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${Wi.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== Wi.root && this._bindRoot(Wi.root);
        const Gi = mi?.[Xi];
        if (!ei && Gi?.isStreamCollection) return Eu(mi, this.id, Wi.parentIndex), !0;
        const Ii = ii.constructor[Symbol.metadata],
          vi = this.isVisible(Wi);
        if (!this.iterable || !Ui || vi && -1 !== this.items.indexOf(ii) || this.items.push(ii), this.markVisible(Wi), Ui && mi && this.addParentOf(Wi, ui), !ei && Wi.isStreamCollection) return !0;
        if (ui === Qe && Wi.isNew) return this._markSubtreeVisible(Wi, ui), !1;
        let Si = this.changes.get(ii[li]);
        void 0 === Si && (Si = new Map, this.changes.set(ii[li], Si));
        let Pi = !1;
        const Di = Wi.encDescriptor.tags;
        if (Wi.forEachChild(((ii, Ui) => {
            const ei = Di[Ui];
            if (void 0 !== ei) {
              if (!(ei === Qe || ui !== Qe && 0 !== (ei & ui))) return
            }
            this.add(ii.ref, ui, !1) && (Pi = !0)
          })), ui !== Qe) {
          this.addTag(Wi, ui);
          const ii = Ii?.[ni];
          if (void 0 !== ii)
            for (let Ui = ui; Ui > 0; Ui &= Ui - 1) ii[Ui & -Ui]?.forEach((ii => {
              Wi.getChange(ii) !== Ri.DELETE && Si.set(ii, Ri.ADD)
            }))
        }
        if ((ui === Qe || !vi) && (!Wi.isNew || Pi))
          if (Wi.isArray && "string" !== typeof Wi.refTarget[Qi]) Wi.refTarget.items.length > 0 && (Si.set(-1, Ri.ADD), Pi = !0);
          else {
            const ii = Wi.encDescriptor.tags;
            Wi.forEachLive((Ui => {
              const ei = ii[Ui];
              (void 0 === ei || ei === Qe || ui !== Qe && 0 !== (ei & ui)) && (Si.set(Ui, Ri.ADD), Pi = !0)
            }))
          } return Pi
      }
      _markSubtreeVisible(ii, ui) {
        const Ui = ii.encDescriptor.tags;
        ii.forEachChild(((ii, ei) => {
          const Ri = Ui[ei];
          if (void 0 !== Ri) {
            if (!(Ri === Qe || ui !== Qe && 0 !== (Ri & ui))) return
          }
          ii.isNew ? (this.markVisible(ii), this._markSubtreeVisible(ii, ui)) : this._add(ii.ref, ui, !1, !1)
        }))
      }
      addParentOf(ii, ui) {
        const Ui = ii.parent[Xi],
          ei = ii.parentIndex;
        this.isVisible(Ui) || this.markVisible(Ui);
        const Wi = Ui.parent?.[Xi];
        if (Wi && this.addParentOf(Ui, ui), Ui.hasFilteredFields && Ui.getChange(ei) !== Ri.DELETE) {
          let Wi = this.changes.get(Ui.ref[li]);
          void 0 === Wi && (Wi = new Map, this.changes.set(Ui.ref[li], Wi));
          const mi = Ui.encDescriptor.tags[ei];
          void 0 !== mi && mi !== Qe && 0 !== (mi & ui) && this.addTag(Ui, ui), Wi.set(Ui.isArray ? ii : ei, Ri.ADD)
        }
      }
      _touchAncestorsOf(ii) {
        let ui = ii.parent?.[Xi];
        if (void 0 === ui) return;
        const Ui = [];
        for (; void 0 !== ui;) {
          if (ui.hasFilteredFields) {
            const ii = ui.ref[li];
            if (this.changes.has(ii)) break;
            Ui.push(ui)
          }
          ui = ui.parent?.[Xi]
        }
        for (let ei = Ui.length - 1; ei >= 0; ei--) this.changes.set(Ui[ei].ref[li], new Map)
      }
      remove(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qe,
          Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const ei = ii?.[Xi];
        if (!ei) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${ye(ii)}`), this;
        const Wi = ei.parent?.[Xi];
        if (Wi?.isStreamCollection) return this.unmarkVisible(ei), this.iterable && !Ui && Ee(this.items, this.items.indexOf(ii)),
          function(ii, ui, Ui, ei, Wi) {
            const mi = ii._stream;
            if (void 0 === mi) return !1;
            const li = mi.pendingByView.get(ui);
            if (li?.has(ei)) return li.delete(ei), !1;
            const Gi = mi.sentByView.get(ui);
            if (Gi?.has(ei)) {
              Gi.delete(ei);
              let ii = Wi.get(Ui);
              return void 0 === ii && (ii = new Map, Wi.set(Ui, ii)), ii.set(ei, Ri.DELETE), !0
            }
          }(ei.parent, this.id, ei.parent[li], ei.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(ei), this;
        if (ei.isStreamCollection) {
          this.unmarkVisible(ei), this.iterable && !Ui && Ee(this.items, this.items.indexOf(ii));
          const ui = ei.ref,
            Wi = ui._stream;
          if (void 0 !== Wi) {
            Wi.pendingByView.get(this.id)?.clear();
            const ii = Wi.sentByView.get(this.id);
            if (void 0 !== ii && ii.size > 0) {
              const Ui = ui[li];
              let ei = this.changes.get(Ui);
              void 0 === ei && (ei = new Map, this.changes.set(Ui, ei));
              for (const ui of ii) ei.set(ui, Ri.DELETE);
              ii.clear()
            }
          }
          return this
        }
        this.unmarkVisible(ei), this.iterable && !Ui && Ee(this.items, this.items.indexOf(ii));
        const mi = ei.ref,
          Gi = mi.constructor[Symbol.metadata],
          Ii = mi[li];
        this._touchAncestorsOf(ei);
        let vi = this.changes.get(Ii);
        if (void 0 === vi && (vi = new Map, this.changes.set(Ii, vi)), ui === Qe) {
          const ii = ei.parent;
          if (ii && !Bu.isValidInstance(ii) && ei.isFiltered) {
            const ui = Wi.isArray ? ei : ei.parentIndex,
              Ui = ii[li];
            let mi = this.changes.get(Ui);
            void 0 === mi ? (mi = new Map, this.changes.set(Ui, mi)) : mi.get(ui) === Ri.ADD && this._dropPendingEntries(ei), mi.set(ui, Ri.DELETE), this._recursiveDeleteVisibleChangeTree(ei)
          } else Gi?.[ji]?.forEach((ii => this._removeViewField(ei, vi, ii)))
        } else {
          const ii = Gi?.[ni];
          if (void 0 !== ii)
            for (let Ui = ui; Ui > 0; Ui &= Ui - 1) ii[Ui & -Ui]?.forEach((ii => this._removeViewField(ei, vi, ii)))
        }
        return void 0 === ui ? this.removeAllTagsOnTree(ei) : this.removeTag(ei, ui), this
      }
      has(ii) {
        return this.isVisible(ii[Xi])
      }
      hasTag(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qe;
        return this.hasTagOnTree(ii[Xi], ui)
      }
      subscribe(ii, ui) {
        const Ui = ii?.[Xi];
        if (!Ui) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${ye(ii)}`), this;
        if (void 0 === this._root && void 0 !== Ui.root && this._bindRoot(Ui.root), void 0 !== ui)
          if (Ui.isStreamCollection) {
            const Ui = ku(ii);
            null === ui ? Ui.priorityByView?.delete(this.id) : (Ui.priorityByView ??= new Map).set(this.id, ui)
          } else {
            const ui = ii?.constructor?.name ?? "collection",
              ei = Ui.parent;
            if (void 0 === ei) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${ui} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const ii = ei?.constructor?.[Symbol.metadata]?.[Ui.parentIndex]?.name,
                Ri = ii ? `${ei.constructor.name}#${ii}` : ui;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${Ri} is a ${ui}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(Ui)) return this;
        const ei = void 0 !== Ui.parent && !this.isVisible(Ui);
        if (ei ? (this.addParentOf(Ui, Qe), this._add(ii, Qe, !1, !1)) : this.markVisible(Ui), this._setSubscribed(Ui), Ui.isStreamCollection) {
          const ui = ii;
          Ui.forEachChild(((ii, Ui) => {
            Eu(ui, this.id, Ui)
          }))
        } else ei || Ui.forEachChild((ii => {
          this.markVisible(ii)
        }));
        return this
      }
      unsubscribe(ii) {
        const ui = ii?.[Xi];
        if (!ui) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${ye(ii)}`), this;
        if (!this.isSubscribed(ui)) return this;
        this._clearSubscribed(ui);
        const Ui = ui.ref[li];
        if (ui.isStreamCollection) {
          const ui = ii._stream;
          if (void 0 !== ui) {
            ui.pendingByView.get(this.id)?.clear();
            const ii = ui.sentByView.get(this.id);
            if (void 0 !== ii && ii.size > 0) {
              let ui = this.changes.get(Ui);
              void 0 === ui && (ui = new Map, this.changes.set(Ui, ui));
              for (const Ui of ii) ui.set(Ui, Ri.DELETE);
              ii.clear()
            }
          }
        } else {
          const ii = ui.isArray;
          let ei = this.changes.get(Ui);
          ui.forEachChild(((ui, Wi) => {
            void 0 === ei && (ei = new Map, this.changes.set(Ui, ei)), ei.set(ii ? ui : Wi, Ri.DELETE), this.unmarkVisible(ui)
          }))
        }
        return this.unmarkVisible(ui), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let ii = 0, ui = this.items.length; ii < ui; ii++) this.remove(this.items[ii], Qe, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(ii) {
        let ui = this.isVisible(ii);
        if (!ui && ii.isVisibilitySharedWithParent)
          if (this.isVisible(ii.parent[Xi])) this.markVisible(ii), ui = !0;
          else
            for (let Ui = ii.extraParents; void 0 !== Ui; Ui = Ui.next) {
              const ei = Ui.ref[Xi];
              if (ei.isFiltered && this.isVisible(ei)) {
                this.markVisible(ii), ui = !0;
                break
              }
            }
        return ui
      }
      _recursiveDeleteVisibleChangeTree(ii) {
        ii.forEachChild((ii => {
          this.unmarkVisible(ii), this._recursiveDeleteVisibleChangeTree(ii)
        }))
      }
      _dropPendingEntries(ii) {
        this.changes.delete(ii.ref[li]), ii.forEachChild((ii => this._dropPendingEntries(ii)))
      }
      _removeViewField(ii, ui, Ui) {
        const ei = ui.get(Ui) === Ri.ADD;
        ui.set(Ui, Ri.DELETE);
        const Wi = ii.ref[ii.encDescriptor.names[Ui]],
          mi = Wi?.[Xi];
        mi && (this.unmarkVisible(mi), this._recursiveDeleteVisibleChangeTree(mi), ei && this._dropPendingEntries(mi))
      }
    }

    function ce(ii) {
      ii.structSwitchEmitted || (ii.shouldEmitSwitch && (ii.buffer[ii.it.offset++] = 255, eu.number(ii.buffer, ii.ref[li], ii.it)), ii.structSwitchEmitted = !0)
    }

    function oe(ii, ui) {
      ae(ii, ui, Ri.ADD)
    }

    function Fe(ii, ui) {
      if (ui._fullSyncGen === ii.gen) return;
      ui._fullSyncGen = ii.gen;
      if (!ii.hasView || ii.view.isChangeTreeVisible(ui)) {
        const Ui = ui.encDescriptor;
        ii.changeTree = ui, ii.ref = ui.ref, ii.encoder = Ui.encoder, ii.filter = Ui.filter, ii.metadata = Ui.metadata, ii.treeIsFiltered = ui.isFiltered, ii.isSchema = Ui.isSchema, ii.filterBitmask = Ui.filterBitmask, ii.tags = Ui.tags, ii.structSwitchEmitted = !1, ii.shouldEmitSwitch = ii.hasView || ii.it.offset > ii.initialOffset || ui !== ii.rootChangeTree, ui.isArray && ui.collDirty.size > 0 && (ui.flags |= 512), mU(ui, ii, oe)
      }
      dU(ui, ii, xe)
    }

    function xe(ii, ui, Ui) {
      Fe(ii, ui)
    }

    function ae(ii, ui, Ui) {
      if (ui < 0) {
        if (ii.treeIsFiltered !== ii.emitFiltered) return;
        return ce(ii), void(ii.buffer[ii.it.offset++] = 255 & Math.abs(ui))
      }
      if ((ii.isSchema ? ii.treeIsFiltered || (ui < 32 ? 0 !== (ii.filterBitmask & 1 << ui) : void 0 !== ii.tags[ui]) : ii.treeIsFiltered) !== ii.emitFiltered) return;
      const ei = ii.isEncodeAll ? Ri.ADD : Ui;
      void 0 !== ei && (void 0 === ii.filter || ii.filter(ii.ref, ui, ii.view)) && (ce(ii), ii.encoder(ii.self, ii.buffer, ii.changeTree, ui, ei, ii.it, ii.isEncodeAll, ii.hasView, ii.metadata))
    }

    function Ae(ii, ui) {
      const Ui = new Uint8Array(ii.length + ui.length);
      return Ui.set(ii, 0), Ui.set(ui, ii.length), Ui
    }
    class Me {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(Me.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(ii, ui) {
        this.context = xu.cache(ii.constructor), this.root = ui ?? new He(this.context), this.setState(ii)
      }
      setState(ii) {
        this.state = ii, this.state[Xi].setRoot(this.root)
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
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          ui = arguments.length > 1 ? arguments[1] : void 0,
          Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ii.offset;
        return this._encodeChannel(ii, ui, Ui, ei, !1)
      }
      encodeUnreliable() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          ui = arguments.length > 1 ? arguments[1] : void 0,
          Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ii.offset;
        return this._encodeChannel(ii, ui, Ui, ei, !0)
      }
      _encodeChannel(ii, ui, Ui, ei, Ri) {
        this.root.pendingFilterRefresh.length > 0 && GU(this.root);
        const Wi = void 0 !== ui,
          mi = this.state[Xi],
          li = this._encodeCtx;
        li.self = this, li.buffer = Ui, li.it = ii, li.view = ui, li.isEncodeAll = !1, li.hasView = Wi, li.emitFiltered = Wi;
        let Gi = Ri ? this.root.unreliableChanges : this.root.changes;
        for (; Gi = Gi.next;) {
          const Ui = Gi.changeTree;
          if (Wi && !ui.isChangeTreeVisible(Ui)) continue;
          const Ii = Ri ? Ui.unreliableRecorder : Ui;
          if (!Ii || !Ii.has()) continue;
          const vi = Ui.encDescriptor;
          li.changeTree = Ui, li.ref = Ui.ref, li.encoder = vi.encoder, li.filter = vi.filter, li.metadata = vi.metadata, li.treeIsFiltered = Ui.isFiltered, li.isSchema = vi.isSchema, li.filterBitmask = vi.filterBitmask, li.tags = vi.tags, li.structSwitchEmitted = !1, li.isRootTree = Ui === mi, li.shouldEmitSwitch = Wi || ii.offset > ei || !li.isRootTree, Ii.forEachWithCtx(li, ae)
        }
        return Ri || Wi || !this._isStreamBroadcastMode || this._emitStreamBroadcast(Ui, ii), ii.offset > Ui.byteLength ? (Ui = this._resizeBuffer(Ui, ii.offset), ii.offset = ei, this._encodeChannel(ii, ui, Ui, ei, Ri)) : Ui.subarray(0, ii.offset)
      }
      encodeFullSync(ii, ui, Ui, ei) {
        let Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ii.offset;
        this.root.pendingFilterRefresh.length > 0 && GU(this.root);
        const Wi = void 0 !== ei,
          mi = this.state[Xi],
          li = this._encodeCtx;
        return li.self = this, li.buffer = ui, li.it = ii, li.view = ei, li.isEncodeAll = !0, li.hasView = Wi, li.emitFiltered = Ui, li.gen = ++this._fullSyncGen, li.initialOffset = Ri, li.rootChangeTree = mi, Fe(li, mi), ii.offset > ui.byteLength ? (ui = this._resizeBuffer(ui, ii.offset), ii.offset = Ri, this.encodeFullSync(ii, ui, Ui, ei, Ri)) : ui.subarray(0, ii.offset)
      }
      _resizeBuffer(ii, ui) {
        const Ui = Math.ceil(ui / Me.BUFFER_SIZE) * Me.BUFFER_SIZE,
          ei = new Uint8Array(Ui);
        return ei.set(ii), ii === this.sharedBuffer && (this.sharedBuffer = ei), ei
      }
      encodeAll() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(ii, ui, !1)
      }
      encodeAllView(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Ri = Ui.offset;
        return ei = this.encodeFullSync(Ui, ei, !0, ii, Ri), Ae(ei.subarray(0, ui), ei.subarray(Ri, Ui.offset))
      }
      ensureCapacity(ii, ui) {
        if (ui + Me.BUFFER_SIZE <= ii.byteLength) return ii;
        const Ui = Math.ceil((ui + Me.BUFFER_SIZE) / Me.BUFFER_SIZE) * Me.BUFFER_SIZE,
          ei = new Uint8Array(Ui);
        return ei.set(ii.subarray(0, ui)), ii === this.sharedBuffer && (this.sharedBuffer = ei), ei
      }
      encodeView(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          Wi = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const mi = Ui.offset;
        this._emitStreamPriority(ii);
        for (const Gi of ii.changes.keys()) {
          const ui = ii.changes.get(Gi),
            Wi = this.root.changeTrees[Gi];
          if (void 0 === Wi) {
            ii.changes.delete(Gi);
            continue
          }
          if (0 === ui.size) continue;
          const mi = Wi.encDescriptor,
            Ii = mi.encoder,
            vi = mi.metadata,
            Si = Wi.ref,
            Di = Wi.refTarget;
          ei = this.ensureCapacity(ei, Ui.offset), ei[Ui.offset++] = 255, eu.number(ei, Si[li], Ui);
          for (const [Gi, Zi] of ui) {
            let ui;
            if (-1 === Gi) {
              const ii = Di.tmpItems,
                ui = Di.deletedIndexes;
              for (let mi = 0; mi < ii.length; mi++) void 0 !== ii[mi] && !0 !== ui[mi] && Ii(this, ei, Wi, mi, Ri.ADD, Ui, !1, !0, vi);
              continue
            }
            if ("number" === typeof Gi) ui = Gi;
            else {
              const Ui = Gi.indexInParent(Si);
              if (void 0 === Ui) continue;
              if (ui = Ui, Zi === Ri.ADD && Wi.getChange(ui) === Ri.DELETE) {
                ii.changes.delete(Gi.ref[li]);
                continue
              }
            }
            Ii(this, ei, Wi, ui, void 0 !== Di[Pi](ui) && Zi || Ri.DELETE, Ui, !1, !0, vi)
          }
        }
        return ii.changes.clear(), ei = this.encode(Ui, ii, ei), Wi ? Ae(ei.subarray(0, ui), ei.subarray(mi, Ui.offset)) : ei.subarray(mi, Ui.offset)
      }
      encodeUnreliableView(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Ri = Ui.offset;
        return ei = this.encodeUnreliable(Ui, ii, ei, Ri), Ae(ei.subarray(0, ui), ei.subarray(Ri, Ui.offset))
      }
      _emitStreamBroadcast(ii, ui) {
        const Ui = this.root.streamTrees;
        for (const ei of Ui) {
          const Ui = ei,
            Wi = Ui[Xi],
            mi = Ui[li];
          if (void 0 === mi) continue;
          const Gi = Ui._stream,
            Ii = Gi.broadcastDeletes,
            vi = Gi.broadcastPending,
            Si = Gi.sentBroadcast,
            Di = Ii.size > 0,
            Zi = vi.size > 0,
            Qi = Wi.encDescriptor,
            zi = Qi.encoder,
            Yi = Qi.metadata;
          if (Di || Zi) {
            if (ii[ui.offset++] = 255, eu.number(ii, mi, ui), Di) {
              for (const Ui of Ii) zi(this, ii, Wi, Ui, Ri.DELETE, ui, !1, !1, Yi);
              Ii.clear()
            }
            const ei = Gi.maxPerTick,
              Zi = [];
            let Qi = 0;
            const di = [];
            for (const mi of vi) {
              if (Qi >= ei) break;
              const li = Ui[Pi](mi);
              void 0 !== li ? (zi(this, ii, Wi, mi, Ri.ADD, ui, !1, !1, Yi), Si.add(mi), Zi.push(li), di.push(mi), Qi++) : di.push(mi)
            }
            for (const ii of di) vi.delete(ii);
            for (const Ui of Zi) {
              const ei = Ui[Xi];
              if (void 0 === ei) continue;
              const Wi = Ui[li];
              if (void 0 === Wi) continue;
              ii[ui.offset++] = 255, eu.number(ii, Wi, ui);
              const mi = ei.encDescriptor,
                Gi = mi.encoder,
                Ii = mi.metadata;
              ei.forEachLive((Ui => {
                Bu.hasUnreliableAtIndex(Ii, Ui) || Gi(this, ii, ei, Ui, Ri.ADD, ui, !1, !1, Ii)
              }))
            }
          }
          for (const ei of Si) {
            const Ri = Ui[Pi](ei);
            if (void 0 === Ri) continue;
            const Wi = Ri[Xi];
            if (void 0 === Wi || !Wi.has()) continue;
            const mi = Ri[li];
            if (void 0 === mi) continue;
            ii[ui.offset++] = 255, eu.number(ii, mi, ui);
            const Gi = Wi.encDescriptor,
              Ii = Gi.encoder,
              vi = Gi.metadata;
            Wi.forEach(((Ui, ei) => {
              Ui < 0 || Bu.hasUnreliableAtIndex(vi, Ui) || Ii(this, ii, Wi, Ui, ei, ui, !1, !1, vi)
            }))
          }
        }
      }
      _emitStreamPriority(ii) {
        const ui = this.root.streamTrees;
        if (0 === ui.size) return;
        const Ui = ii.id;
        for (const ei of ui) {
          const ui = ei,
            Wi = ui._stream,
            mi = Wi.pendingByView.get(Ui);
          if (void 0 === mi || 0 === mi.size) continue;
          const Gi = Wi.priorityByView?.get(Ui),
            Ii = void 0 !== Gi,
            vi = Wi.priority,
            Si = Wi.maxPerTick,
            Di = [],
            Zi = [];
          if (Ii || void 0 !== vi) {
            const Ui = [],
              ei = [];
            let Ri = 0;
            for (const Wi of mi) {
              const mi = ui[Pi](Wi);
              if (void 0 === mi) {
                Zi.push(Wi);
                continue
              }
              const li = Ii ? Gi(mi) : vi(ii, mi);
              if (Ri < Si) {
                let ii = Ri++;
                for (; ii > 0 && ei[ii - 1] < li;) ei[ii] = ei[ii - 1], Ui[ii] = Ui[ii - 1], ii--;
                ei[ii] = li, Ui[ii] = Wi
              } else if (li > ei[Si - 1]) {
                let ii = Si - 1;
                for (; ii > 0 && ei[ii - 1] < li;) ei[ii] = ei[ii - 1], Ui[ii] = Ui[ii - 1], ii--;
                ei[ii] = li, Ui[ii] = Wi
              }
            }
            for (let ii = 0; ii < Ri; ii++) Di.push(Ui[ii])
          } else
            for (const ii of mi) {
              if (Di.length >= Si) break;
              Di.push(ii)
            }
          for (const ii of Zi) mi.delete(ii);
          const Qi = Di.length;
          let zi = Wi.sentByView.get(Ui);
          void 0 === zi && (zi = new Set, Wi.sentByView.set(Ui, zi));
          for (let Ui = 0; Ui < Qi; Ui++) {
            const ei = Di[Ui],
              Wi = ui[Pi](ei);
            if (void 0 === Wi) {
              mi.delete(ei);
              continue
            }
            ii._addImmediate(Wi);
            const Gi = Wi[Xi];
            if (void 0 !== Gi) {
              const ui = Wi[li];
              let Ui = ii.changes.get(ui);
              void 0 === Ui && (Ui = new Map, ii.changes.set(ui, Ui));
              const ei = Gi.metadata;
              Gi.forEachLive((ii => {
                Bu.hasUnreliableAtIndex(ei, ii) || Ui.set(ii, Ri.ADD)
              }))
            }
            mi.delete(ei), zi.add(ei)
          }
        }
      }
      discardChanges() {
        const ii = this.root.changes;
        let ui = ii.next;
        const Ui = this.root;
        for (; ui;) {
          const ii = ui.next;
          ui.changeTree.endEncode(), Ui.releaseNode(ui), ui = ii
        }
        ii.next = void 0, ii.tail = void 0
      }
      discardUnreliableChanges() {
        const ii = this.root.unreliableChanges;
        let ui = ii.next;
        const Ui = this.root;
        for (; ui;) {
          const ii = ui.next;
          ui.changeTree.endEncodeUnreliable(), Ui.releaseNode(ui), ui = ii
        }
        ii.next = void 0, ii.tail = void 0
      }
      tryEncodeTypeId(ii, ui, Ui, ei) {
        const Ri = this.context.getTypeId(ui),
          Wi = this.context.getTypeId(Ui);
        void 0 !== Wi ? Ri !== Wi && (ii[ei.offset++] = 213, eu.number(ii, Wi, ei)) : console.warn(`@colyseus/schema WARNING: Class "${Ui.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const ii = this.root;
        if (0 === ii.streamTrees.size) return !1;
        const ui = 0 === ii.activeViews.size;
        for (const Ui of ii.streamTrees)
          if (ui ? Hu(Ui) : Vu(Ui, ii)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class be extends Error {
      constructor(ii) {
        super(ii), this.name = "DecodingWarning"
      }
    }
    const Je = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class we {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(ii, ui) {
        let Ui = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(ii, ui), void 0 === ui[li] ? (Je.value = ii, Object.defineProperty(ui, li, Je)) : ui[li] !== ii && (ui[li] = ii), Ui && (this.refCount[ii] = (this.refCount[ii] || 0) + 1), this.deletedRefs.has(ii) && this.deletedRefs.delete(ii)
      }
      removeRef(ii) {
        const ui = this.refCount[ii];
        if (void 0 !== ui)
          if (0 !== ui)(this.refCount[ii] = ui - 1) <= 0 && this.deletedRefs.add(ii);
          else try {
            const ui = this.refs.get(ii);
            throw new be(`trying to remove refId '${ii}' with 0 refCount (${ui.constructor.name}: ${JSON.stringify(ui)})`)
          } catch (lR) {
            console.warn(lR)
          } else try {
            throw new be("trying to remove refId that doesn't exist: " + ii)
          } catch (lR) {
            console.warn(lR)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((ii => {
          if (this.refCount[ii] > 0) return;
          const ui = this.refs.get(ii),
            Ui = ui.constructor[Symbol.metadata];
          if (null != Ui)
            for (const ei in Ui) {
              const ii = ui[Ui[ei].name];
              if ("object" === typeof ii && ii) {
                const ui = ii[li];
                void 0 === ui || this.deletedRefs.has(ui) || this.removeRef(ui)
              }
            } else "function" === typeof ui[Qi] && Array.from(ui.values()).forEach((ii => {
              const ui = ii[li];
              void 0 === ui || this.deletedRefs.has(ui) || this.removeRef(ui)
            }));
          this.refs.delete(ii), delete this.refCount[ii], delete this.callbacks[ii]
        })), this.deletedRefs.clear()
      }
      addCallback(ii, ui, Ui) {
        if (void 0 === ii) {
          const ii = "number" === typeof ui ? Ri[ui] : ui;
          throw new Error(`Can't addCallback on '${ii}' (refId is undefined)`)
        }
        return this.callbacks[ii] || (this.callbacks[ii] = {}), this.callbacks[ii][ui] || (this.callbacks[ii][ui] = []), this.callbacks[ii][ui].push(Ui), () => this.removeCallback(ii, ui, Ui)
      }
      removeCallback(ii, ui, Ui) {
        const ei = this.callbacks?.[ii]?.[ui]?.indexOf(Ui);
        void 0 !== ei && -1 !== ei && Ee(this.callbacks[ii][ui], ei)
      }
    }
    class Be {
      context;
      state;
      root;
      currentRefId = 0;
      Sy;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(ii, ui) {
        this.setState(ii), this.context = ui || new xu(ii.constructor)
      }
      setState(ii) {
        this.state = ii, this.root = new we, this.root.addRef(0, ii)
      }
      decode(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const Ri = void 0 !== this.Sy ? [] : null,
          Wi = this.root,
          mi = ii.byteLength;
        let li = Ui.constructor[vi];
        for (this.currentRefId = 0; ui.offset < mi;) {
          if (ii[ui.offset] == ei) {
            ui.offset++, Ui[si]?.();
            const ei = Ou.number(ii, ui),
              Ri = Wi.refs.get(ei);
            Ri ? (Ui = Ri, li = Ui.constructor[vi], this.currentRefId = ei) : (console.error(`"refId" not found: ${ei}`, {
              previousRef: Ui,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(ii, ui, mi));
            continue
          } - 1 !== li(this, ii, ui, Ui, Ri) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(ii, ui, mi))
        }
        return Ui[si]?.(), null !== this.resyncVisited && function(ii, ui) {
          ii.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : xU(ii, ii.state, new Set, ui)
        }(this, Ri), null !== Ri && this.Sy?.(Ri), Wi.garbageCollectDeletedRefs(), Ri
      }
      decodeResync(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(ii, ui)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(ii, ui, Ui) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const Ri = {
          offset: ui.offset
        };
        for (; ui.offset < Ui && (ii[ui.offset] !== ei || (Ri.offset = ui.offset + 1, !this.root.refs.has(Ou.number(ii, Ri))));) ui.offset++
      }
      getInstanceType(ii, ui, Ui) {
        let ei;
        if (213 === ii[ui.offset]) {
          ui.offset++;
          const Ui = Ou.number(ii, ui);
          ei = this.context.get(Ui)
        }
        return ei || Ui
      }
      createInstanceOfType(ii) {
        return ii.initializeForDecoder()
      }
      removeChildRefs(ii, ui) {
        const Ui = "string" !== typeof ii[Qi],
          ei = ii[li];
        ii.forEach(((Wi, mi) => {
          ui?.push({
            ref: ii,
            refId: ei,
            op: Ri.DELETE,
            field: mi,
            value: void 0,
            previousValue: Wi
          }), Ui && this.root.removeRef(Wi[li])
        }))
      }
    }
    const pe = ke({
        min: Xe.float64(),
        max: Xe.float64(),
        bits: Xe.uint8(),
        mode: Xe.uint8()
      }, "QuantizedDescriptor"),
      Le = ke({
        name: Xe.string(),
        type: Xe.string(),
        referencedType: Xe.number(),
        childPrimitive: Xe.string(),
        quantized: Xe.ref(pe).optional()
      }, "ReflectionField"),
      Ce = ke({
        id: Xe.number(),
        extendsId: Xe.number(),
        fields: Xe.array(Le)
      }, "ReflectionType"),
      iR = ke({
        types: Xe.array(Ce),
        rootType: Xe.number()
      }, "Reflection");

    function uR(ii) {
      const ui = ii.root,
        Ui = ui.callbacks,
        ei = new WeakMap;
      let Wi;

      function mi(ii, Ui) {
        let Ii = Ui.instance?.constructor[Symbol.metadata] || ii,
          vi = Ui.instance && "function" === typeof Ui.instance.forEach || ii && !ne.is(ii);
        if (Ii && !vi) {
          const ii = function(ii, Ri, mi, Gi) {
            return Gi && void 0 !== Ui.instance[Ri] && !ei.has(Wi) && mi(Ui.instance[Ri], void 0), ui.addCallback(ii[li], Ri, mi)
          };
          return new Proxy({
            listen: function(ui, Ri) {
              let mi = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (Ui.instance) return ii(Ui.instance, ui, Ri, mi);
              {
                let li = () => {};
                return Ui.onInstanceAvailable(((Ui, Gi) => {
                  li = ii(Ui, ui, Ri, mi && Gi && !ei.has(Wi))
                })), () => li()
              }
            },
            onChange: function(ii) {
              return ui.addCallback(Ui.instance[li], Ri.REPLACE, ii)
            },
            bindTo: function(ii, ei) {
              return ei || (ei = Object.keys(Ii).map((ii => Ii[ii].name))), ui.addCallback(Ui.instance[li], Ri.REPLACE, (() => {
                ei.forEach((ui => ii[ui] = Ui.instance[ui]))
              }))
            }
          }, {
            get(ii, ui) {
              const ei = Ii[Ii[ui]];
              if (ei) {
                const ii = Ui.instance?.[ui],
                  Ri = ei => {
                    const Ri = Gi(Ui.instance).listen(ui, ((ii, ui) => {
                      ei(ii, !1), Ri?.()
                    }), !1);
                    void 0 !== ii?.[li] && ei(ii, !0)
                  };
                return mi(ei.type, {
                  instance: void 0 !== ii?.[li] && ii,
                  parentInstance: Ui.instance,
                  onInstanceAvailable: Ri
                })
              }
              return ii[ui]
            },
            has: (ii, ui) => void 0 !== Ii[ui],
            set(ii, ui, Ui) {
              throw new Error("not allowed")
            },
            deleteProperty(ii, ui) {
              throw new Error("not allowed")
            }
          })
        } {
          const ii = function(ii, Ui, mi) {
              return mi && ii.forEach(((ii, ui) => Ui(ii, ui))), ui.addCallback(ii[li], Ri.ADD, ((ii, ui) => {
                ei.set(Ui, !0), Wi = Ui, Ui(ii, ui), ei.delete(Ui), Wi = void 0
              }))
            },
            mi = function(ii, Ui) {
              return ui.addCallback(ii[li], Ri.DELETE, Ui)
            },
            Gi = function(ii, Ui) {
              return ui.addCallback(ii[li], Ri.REPLACE, Ui)
            };
          return new Proxy({
            TE: function(ui) {
              let Ri = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (Ui.instance) return ii(Ui.instance, ui, Ri && !ei.has(Wi));
              if (Ui.onInstanceAvailable) {
                let mi = () => {};
                return Ui.onInstanceAvailable(((Ui, li) => {
                  mi = ii(Ui, ui, Ri && li && !ei.has(Wi))
                })), () => mi()
              }
            },
            kN: function(ii) {
              if (Ui.instance) return mi(Ui.instance, ii);
              if (Ui.onInstanceAvailable) {
                let ui = () => {};
                return Ui.onInstanceAvailable((Ui => {
                  ui = mi(Ui, ii)
                })), () => ui()
              }
            },
            onChange: function(ii) {
              if (Ui.instance) return Gi(Ui.instance, ii);
              if (Ui.onInstanceAvailable) {
                let ui = () => {};
                return Ui.onInstanceAvailable((Ui => {
                  ui = Gi(Ui, ii)
                })), () => ui()
              }
            }
          }, {
            get(ii, ui) {
              if (!ii[ui]) throw new Error(`Can't access '${ui}' through callback proxy. access the instance directly.`);
              return ii[ui]
            },
            has: (ii, ui) => void 0 !== ii[ui],
            set(ii, ui, Ui) {
              throw new Error("not allowed")
            },
            deleteProperty(ii, ui) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function Gi(ii) {
        return mi(void 0, {
          instance: ii
        })
      }
      return ii.Sy = function(ii) {
        const ui = new Set;
        for (let ei = 0, Wi = ii.length; ei < Wi; ei++) {
          const Wi = ii[ei],
            mi = Wi.refId,
            Gi = Wi.ref,
            Ii = Ui[mi];
          if (Ii) {
            if ((Wi.op & Ri.DELETE) === Ri.DELETE && ne.isSchema(Wi.previousValue)) {
              const ii = Ui[Wi.previousValue[li]]?.[Ri.DELETE];
              for (let ui = ii?.length - 1; ui >= 0; ui--) ii[ui]()
            }
            if (ne.isSchema(Gi)) {
              if (!ui.has(mi)) {
                const ii = Ii?.[Ri.REPLACE];
                for (let ui = ii?.length - 1; ui >= 0; ui--) ii[ui]()
              }
              if (Ii.hasOwnProperty(Wi.field)) {
                const ii = Ii[Wi.field];
                for (let ui = ii?.length - 1; ui >= 0; ui--) ii[ui](Wi.value, Wi.previousValue)
              }
            } else {
              if ((Wi.op & Ri.DELETE) === Ri.DELETE) {
                if (void 0 !== Wi.previousValue) {
                  const ii = Ii[Ri.DELETE];
                  for (let ui = ii?.length - 1; ui >= 0; ui--) ii[ui](Wi.previousValue, Wi.dynamicIndex ?? Wi.field)
                }
                if ((Wi.op & Ri.ADD) === Ri.ADD) {
                  const ii = Ii[Ri.ADD];
                  for (let ui = ii?.length - 1; ui >= 0; ui--) ii[ui](Wi.value, Wi.dynamicIndex ?? Wi.field)
                }
              } else if ((Wi.op & Ri.ADD) === Ri.ADD && Wi.previousValue !== Wi.value) {
                const ii = Ii[Ri.ADD];
                for (let ui = ii?.length - 1; ui >= 0; ui--) ii[ui](Wi.value, Wi.dynamicIndex ?? Wi.field)
              }
              if (Wi.value !== Wi.previousValue && (void 0 !== Wi.value || void 0 !== Wi.previousValue)) {
                const ii = Ii[Ri.REPLACE];
                for (let ui = ii?.length - 1; ui >= 0; ui--) ii[ui](Wi.value, Wi.dynamicIndex ?? Wi.field)
              }
            }
            ui.add(mi)
          }
        }
      }, Gi
    }

    function UR(ii, ui) {
      ii.Sy = ui
    }
    iR.encode = function(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const Ui = ii.context,
        ei = new iR,
        Ri = new Me(ei),
        Wi = Ui.schemas.get(ii.state.constructor);
      Wi > 0 && (ei.rootType = Wi);
      const mi = new Set,
        li = {},
        Gi = ii => {
          if (void 0 === ii.extendsId || mi.has(ii.extendsId)) {
            mi.add(ii.id), ei.types.push(ii);
            const ui = li[ii.id];
            void 0 !== ui && (delete li[ii.id], ui.forEach((ii => Gi(ii))))
          } else void 0 === li[ii.extendsId] && (li[ii.extendsId] = []), li[ii.extendsId].push(ii)
        };
      Ui.schemas.forEach(((ii, ui) => {
        const ei = new Ce;
        ei.id = Number(ii);
        const Ri = Object.getPrototypeOf(ui);
        Ri !== ne && (ei.extendsId = Ui.schemas.get(Ri));
        const Wi = ui[Symbol.metadata];
        if (Wi !== Ri[Symbol.metadata]) {
          const ii = Wi[ri] ?? -1;
          for (let ui = 0; ui <= ii; ui++) {
            const ii = Wi[ui];
            if (void 0 === ii) continue;
            const Ri = ii.name;
            if (!Object.prototype.hasOwnProperty.call(Wi, Ri)) continue;
            const mi = new Le;
            let li;
            if (mi.name = Ri, "string" === typeof ii.type) li = ii.type;
            else if (Ku(ii.type)) {
              const ui = ii.type.quantized;
              li = "quantized";
              const Ui = new pe;
              Ui.min = ui.min, Ui.max = ui.max, Ui.bits = ui.bits, Ui.mode = ui.wrap ? 1 : 0, mi.quantized = Ui
            } else {
              let ui;
              ne.is(ii.type) ? (li = "ref", ui = ii.type) : (li = Object.keys(ii.type)[0], "string" === typeof ii.type[li] ? mi.childPrimitive = ii.type[li] : ui = ii.type[li]), mi.referencedType = ui ? Ui.getTypeId(ui) : -1
            }
            mi.type = li, ei.fields.push(mi)
          }
        }
        Gi(ei)
      }));
      for (const Ii in li) li[Ii].forEach((ii => ei.types.push(ii)));
      return Ri.encodeAll(ui).slice(0, ui.offset)
    }, iR.decode = function(ii, ui) {
      const Ui = new iR;
      new Be(Ui).decode(ii, ui);
      const ei = new xu;
      Ui.types.forEach((ii => {
        const ui = ei.get(ii.extendsId) ?? ne,
          Ui = class extends ui {};
        xu.register(Ui), ei.add(Ui, ii.id)
      }), {});
      Ui.types.forEach((ii => {
        const ui = ei.get(ii.id),
          Ri = Bu.initialize(ui),
          Wi = [];
        let mi = ii;
        do {
          Wi.push(mi), mi = Ui.types.find((ii => ii.id === mi.extendsId))
        } while (mi);
        let li = 0;
        Wi.reverse().forEach((ii => {
          ((ii, ui, Ui) => {
            ui.fields.forEach(((ui, Ri) => {
              const Wi = Ui + Ri;
              if (void 0 !== ui.quantized) {
                const Ui = ui.quantized;
                Bu.addField(ii, Wi, ui.name, {
                  quantized: yu({
                    min: Ui.min,
                    max: Ui.max,
                    bits: Ui.bits,
                    mode: 1 === Ui.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== ui.referencedType) {
                const Ui = ui.type,
                  Ri = ei.get(ui.referencedType) ?? ui.childPrimitive;
                "ref" === Ui ? Bu.addField(ii, Wi, ui.name, Ri) : Bu.addField(ii, Wi, ui.name, {
                  [Ui]: Ri
                })
              } else Bu.addField(ii, Wi, ui.name, ui.type)
            }))
          })(Ri, ii, li), li += ii.fields.length
        }))
      }));
      const Ri = new(ei.get(Ui.rootType || 0));
      return new Be(Ri, ei)
    }, iR.makeEncodable = function(ii) {
      const ui = ii[Symbol.metadata];
      if (!ui) return ii;
      const Ui = ui[ri];
      if (void 0 === Ui) return ii;
      for (let ei = 0; ei <= Ui; ei++) {
        const Ui = ui[ei];
        Ui && Bu.defineField(ii, ui, ei, Ui.name, Ui.type)
      }
      return Object.prototype.hasOwnProperty.call(ii, qi) && delete ii[qi], ii
    };
    class eR {
      gS;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(ii) {
        this.gS = ii, this.gS.Sy = this.Sy.bind(this)
      }
      get callbacks() {
        return this.gS.root.callbacks
      }
      get state() {
        return this.gS.state
      }
      addCallback(ii, ui, Ui) {
        return this.gS.root.addCallback(ii, ui, Ui)
      }
      addCallbackOrWaitCollectionAvailable(ii, ui, Ui, ei) {
        let Wi = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          mi = () => {};
        const Gi = () => mi(),
          Ii = ii[ui];
        if (Ii && void 0 !== Ii[li]) return Wi = Wi && !1 === this.isTriggering, Ui === Ri.ADD && Wi && Ii.forEach(((ii, ui) => {
          ei(ii, ui)
        })), this.addCallback(Ii[li], Ui, ei);
        {
          let Ri;
          return Ri = this.addCallback(ii[li], ui, ((ii, ui) => {
            null !== ii && void 0 !== ii && (Ri(), mi = this.addCallback(ii[li], Ui, ei))
          })), mi = Ri, Gi
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(ii, ui, Ui) {
        let ei = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        ei = ei && !1 === this.isTriggering;
        const Ri = ii[ui];
        return ei && null !== Ri && void 0 !== Ri && Ui(Ri, void 0), this.addCallback(ii[li], ui, Ui)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const ii = arguments.length <= 0 ? void 0 : arguments[0],
            ui = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(ii[li], Ri.REPLACE, ui)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Ri.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Ri.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      TE() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Ri.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Ri.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      kN() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Ri.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Ri.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(ii, ui, Ui) {
        let ei = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Wi = ii.constructor[Symbol.metadata];
        Ui || (Ui = Object.keys(Wi).filter((ii => !isNaN(Number(ii)))).map((ii => Wi[ii].name)));
        const mi = () => {
          for (const ei of Ui) {
            const Ui = ii[ei];
            void 0 !== Ui && (ui[ei] = Ui)
          }
        };
        return ei && mi(), this.addCallback(ii[li], Ri.REPLACE, mi)
      }
      Sy(ii) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let ui = 0, Ui = ii.length; ui < Ui; ui++) {
          const Ui = ii[ui],
            ei = Ui.refId,
            Wi = Ui.ref,
            mi = this.callbacks[ei];
          if (mi) {
            if ((Ui.op & Ri.DELETE) === Ri.DELETE && ne.isSchema(Ui.previousValue)) {
              const ii = Ui.previousValue[li],
                ui = this.callbacks[ii]?.[Ri.DELETE];
              if (ui)
                for (let Ui = ui.length - 1; Ui >= 0; Ui--) try {
                  ui[Ui]()
                } catch (lR) {
                  console.error(lR)
                }
            }
            if (ne.isSchema(Wi)) {
              if (!this.uniqueRefIds.has(ei)) {
                const ii = mi[Ri.REPLACE];
                if (ii)
                  for (let ui = ii.length - 1; ui >= 0; ui--) try {
                    ii[ui]()
                  } catch (lR) {
                    console.error(lR)
                  }
              }
              const ii = mi[Ui.field];
              if (ii)
                for (let ui = ii.length - 1; ui >= 0; ui--) try {
                  ii[ui](Ui.value, Ui.previousValue)
                } catch (lR) {
                  console.error(lR)
                }
            } else {
              const ii = Ui.dynamicIndex ?? Ui.field;
              if ((Ui.op & Ri.DELETE) === Ri.DELETE) {
                if (void 0 !== Ui.previousValue) {
                  const ui = mi[Ri.DELETE];
                  if (ui)
                    for (let ei = ui.length - 1; ei >= 0; ei--) try {
                      ui[ei](Ui.previousValue, ii)
                    } catch (lR) {
                      console.error(lR)
                    }
                }
                if ((Ui.op & Ri.ADD) === Ri.ADD) {
                  const ui = mi[Ri.ADD];
                  if (ui)
                    for (let ei = ui.length - 1; ei >= 0; ei--) try {
                      ui[ei](Ui.value, ii)
                    } catch (lR) {
                      console.error(lR)
                    }
                }
              } else if ((Ui.op & Ri.ADD) === Ri.ADD && Ui.previousValue !== Ui.value) {
                const ui = mi[Ri.ADD];
                if (ui)
                  for (let ei = ui.length - 1; ei >= 0; ei--) try {
                    ui[ei](Ui.value, ii)
                  } catch (lR) {
                    console.error(lR)
                  }
              }
              if (Ui.value !== Ui.previousValue) {
                const ui = mi[Ri.REPLACE];
                if (ui)
                  for (let ei = ui.length - 1; ei >= 0; ei--) try {
                    ui[ei](ii, Ui.value)
                  } catch (lR) {
                    console.error(lR)
                  }
              }
            }
            this.uniqueRefIds.add(ei)
          }
        }
        this.isTriggering = !1
      }
    }
    const RR = {
      get(ii) {
        if (ii instanceof Be) return new eR(ii);
        if ("gS" in ii.cX) return new eR(ii.cX.gS);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(ii) {
        if (ii instanceof Be) return uR(ii);
        if ("gS" in ii.cX) return uR(ii.cX.gS);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (ii, ui) => UR(ii, ui)
    };
    class WR {
      _free = [];
      _factory;
      _maxSize;
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = ii, this._maxSize = ui.maxSize ?? 1 / 0;
        const Ui = ui.preallocate ?? 0;
        for (let ei = 0; ei < Ui; ei++) this._free.push(ii())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(ii) {
        ne.reset(ii), this._free.length < this._maxSize && this._free.push(ii)
      }
      get size() {
        return this._free.length
      }
    }

    function mR(ii) {
      return new WR((() => new ii), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    qu("map", {
      constructor: me
    }), qu("array", {
      constructor: Re
    }), qu("set", {
      constructor: Ge
    }), qu("collection", {
      constructor: le
    })
  },
  13691: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      __addDisposableResource: () => yi,
      __assign: () => Wi,
      __asyncDelegator: () => gi,
      __asyncGenerator: () => qi,
      __asyncValues: () => ri,
      __await: () => Ti,
      __awaiter: () => Zi,
      __classPrivateFieldGet: () => Ei,
      __classPrivateFieldIn: () => Ni,
      __classPrivateFieldSet: () => fi,
      __createBinding: () => Qi,
      __decorate: () => li,
      __disposeResources: () => ci,
      __esDecorate: () => Ii,
      __exportStar: () => zi,
      __extends: () => Ri,
      __generator: () => Xi,
      __importDefault: () => Hi,
      __importStar: () => Vi,
      __makeTemplateObject: () => ki,
      __metadata: () => Di,
      __param: () => Gi,
      __propKey: () => Si,
      __read: () => di,
      __rest: () => mi,
      __rewriteRelativeImportExtension: () => oi,
      __runInitializers: () => vi,
      __setFunctionName: () => Pi,
      __spread: () => si,
      __spreadArray: () => ti,
      __spreadArrays: () => Oi,
      __values: () => Yi,
      default: () => Fi
    });
    var ei = function(ii, ui) {
      return ei = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(ii, ui) {
        ii.__proto__ = ui
      } || function(ii, ui) {
        for (var Ui in ui) Object.prototype.hasOwnProperty.call(ui, Ui) && (ii[Ui] = ui[Ui])
      }, ei(ii, ui)
    };

    function Ri(ii, ui) {
      if ("function" !== typeof ui && null !== ui) throw new TypeError("Class extends value " + String(ui) + " is not a constructor or null");

      function Ui() {
        this.constructor = ii
      }
      ei(ii, ui), ii.prototype = null === ui ? Object.create(ui) : (Ui.prototype = ui.prototype, new Ui)
    }
    var Wi = function() {
      return Wi = Object.assign || function(ii) {
        for (var ui, Ui = 1, ei = arguments.length; Ui < ei; Ui++)
          for (var Ri in ui = arguments[Ui]) Object.prototype.hasOwnProperty.call(ui, Ri) && (ii[Ri] = ui[Ri]);
        return ii
      }, Wi.apply(this, arguments)
    };

    function mi(ii, ui) {
      var Ui = {};
      for (var ei in ii) Object.prototype.hasOwnProperty.call(ii, ei) && ui.indexOf(ei) < 0 && (Ui[ei] = ii[ei]);
      if (null != ii && "function" === typeof Object.getOwnPropertySymbols) {
        var Ri = 0;
        for (ei = Object.getOwnPropertySymbols(ii); Ri < ei.length; Ri++) ui.indexOf(ei[Ri]) < 0 && Object.prototype.propertyIsEnumerable.call(ii, ei[Ri]) && (Ui[ei[Ri]] = ii[ei[Ri]])
      }
      return Ui
    }

    function li(ii, ui, Ui, ei) {
      var Ri, Wi = arguments.length,
        mi = Wi < 3 ? ui : null === ei ? ei = Object.getOwnPropertyDescriptor(ui, Ui) : ei;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) mi = Reflect.decorate(ii, ui, Ui, ei);
      else
        for (var li = ii.length - 1; li >= 0; li--)(Ri = ii[li]) && (mi = (Wi < 3 ? Ri(mi) : Wi > 3 ? Ri(ui, Ui, mi) : Ri(ui, Ui)) || mi);
      return Wi > 3 && mi && Object.defineProperty(ui, Ui, mi), mi
    }

    function Gi(ii, ui) {
      return function(Ui, ei) {
        ui(Ui, ei, ii)
      }
    }

    function Ii(ii, ui, Ui, ei, Ri, Wi) {
      function mi(ii) {
        if (void 0 !== ii && "function" !== typeof ii) throw new TypeError("Function expected");
        return ii
      }
      for (var li, Gi = ei.kind, Ii = "getter" === Gi ? "get" : "setter" === Gi ? "set" : "value", vi = !ui && ii ? ei.static ? ii : ii.prototype : null, Si = ui || (vi ? Object.getOwnPropertyDescriptor(vi, ei.name) : {}), Pi = !1, Di = Ui.length - 1; Di >= 0; Di--) {
        var Zi = {};
        for (var Xi in ei) Zi[Xi] = "access" === Xi ? {} : ei[Xi];
        for (var Xi in ei.access) Zi.access[Xi] = ei.access[Xi];
        Zi.addInitializer = function(ii) {
          if (Pi) throw new TypeError("Cannot add initializers after decoration has completed");
          Wi.push(mi(ii || null))
        };
        var Qi = (0, Ui[Di])("accessor" === Gi ? {
          get: Si.get,
          set: Si.set
        } : Si[Ii], Zi);
        if ("accessor" === Gi) {
          if (void 0 === Qi) continue;
          if (null === Qi || "object" !== typeof Qi) throw new TypeError("Object expected");
          (li = mi(Qi.get)) && (Si.get = li), (li = mi(Qi.set)) && (Si.set = li), (li = mi(Qi.init)) && Ri.unshift(li)
        } else(li = mi(Qi)) && ("field" === Gi ? Ri.unshift(li) : Si[Ii] = li)
      }
      vi && Object.defineProperty(vi, ei.name, Si), Pi = !0
    }

    function vi(ii, ui, Ui) {
      for (var ei = arguments.length > 2, Ri = 0; Ri < ui.length; Ri++) Ui = ei ? ui[Ri].call(ii, Ui) : ui[Ri].call(ii);
      return ei ? Ui : void 0
    }

    function Si(ii) {
      return "symbol" === typeof ii ? ii : "".concat(ii)
    }

    function Pi(ii, ui, Ui) {
      return "symbol" === typeof ui && (ui = ui.description ? "[".concat(ui.description, "]") : ""), Object.defineProperty(ii, "name", {
        configurable: !0,
        value: Ui ? "".concat(Ui, " ", ui) : ui
      })
    }

    function Di(ii, ui) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(ii, ui)
    }

    function Zi(ii, ui, Ui, ei) {
      return new(Ui || (Ui = Promise))((function(Ri, Wi) {
        function mi(ii) {
          try {
            Gi(ei.next(ii))
          } catch (ui) {
            Wi(ui)
          }
        }

        function li(ii) {
          try {
            Gi(ei.throw(ii))
          } catch (ui) {
            Wi(ui)
          }
        }

        function Gi(ii) {
          var ui;
          ii.done ? Ri(ii.value) : (ui = ii.value, ui instanceof Ui ? ui : new Ui((function(ii) {
            ii(ui)
          }))).then(mi, li)
        }
        Gi((ei = ei.apply(ii, ui || [])).next())
      }))
    }

    function Xi(ii, ui) {
      var Ui, ei, Ri, Wi = {
          label: 0,
          sent: function() {
            if (1 & Ri[0]) throw Ri[1];
            return Ri[1]
          },
          trys: [],
          ops: []
        },
        mi = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return mi.next = li(0), mi.throw = li(1), mi.return = li(2), "function" === typeof Symbol && (mi[Symbol.iterator] = function() {
        return this
      }), mi;

      function li(li) {
        return function(Gi) {
          return function(li) {
            if (Ui) throw new TypeError("Generator is already executing.");
            for (; mi && (mi = 0, li[0] && (Wi = 0)), Wi;) try {
              if (Ui = 1, ei && (Ri = 2 & li[0] ? ei.return : li[0] ? ei.throw || ((Ri = ei.return) && Ri.call(ei), 0) : ei.next) && !(Ri = Ri.call(ei, li[1])).done) return Ri;
              switch (ei = 0, Ri && (li = [2 & li[0], Ri.value]), li[0]) {
                case 0:
                case 1:
                  Ri = li;
                  break;
                case 4:
                  return Wi.label++, {
                    value: li[1],
                    done: !1
                  };
                case 5:
                  Wi.label++, ei = li[1], li = [0];
                  continue;
                case 7:
                  li = Wi.ops.pop(), Wi.trys.pop();
                  continue;
                default:
                  if (!(Ri = (Ri = Wi.trys).length > 0 && Ri[Ri.length - 1]) && (6 === li[0] || 2 === li[0])) {
                    Wi = 0;
                    continue
                  }
                  if (3 === li[0] && (!Ri || li[1] > Ri[0] && li[1] < Ri[3])) {
                    Wi.label = li[1];
                    break
                  }
                  if (6 === li[0] && Wi.label < Ri[1]) {
                    Wi.label = Ri[1], Ri = li;
                    break
                  }
                  if (Ri && Wi.label < Ri[2]) {
                    Wi.label = Ri[2], Wi.ops.push(li);
                    break
                  }
                  Ri[2] && Wi.ops.pop(), Wi.trys.pop();
                  continue
              }
              li = ui.call(ii, Wi)
            } catch (Gi) {
              li = [6, Gi], ei = 0
            } finally {
              Ui = Ri = 0
            }
            if (5 & li[0]) throw li[1];
            return {
              value: li[0] ? li[1] : void 0,
              done: !0
            }
          }([li, Gi])
        }
      }
    }
    var Qi = Object.create ? function(ii, ui, Ui, ei) {
      void 0 === ei && (ei = Ui);
      var Ri = Object.getOwnPropertyDescriptor(ui, Ui);
      Ri && !("get" in Ri ? !ui.__esModule : Ri.writable || Ri.configurable) || (Ri = {
        enumerable: !0,
        get: function() {
          return ui[Ui]
        }
      }), Object.defineProperty(ii, ei, Ri)
    } : function(ii, ui, Ui, ei) {
      void 0 === ei && (ei = Ui), ii[ei] = ui[Ui]
    };

    function zi(ii, ui) {
      for (var Ui in ii) "default" === Ui || Object.prototype.hasOwnProperty.call(ui, Ui) || Qi(ui, ii, Ui)
    }

    function Yi(ii) {
      var ui = "function" === typeof Symbol && Symbol.iterator,
        Ui = ui && ii[ui],
        ei = 0;
      if (Ui) return Ui.call(ii);
      if (ii && "number" === typeof ii.length) return {
        next: function() {
          return ii && ei >= ii.length && (ii = void 0), {
            value: ii && ii[ei++],
            done: !ii
          }
        }
      };
      throw new TypeError(ui ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function di(ii, ui) {
      var Ui = "function" === typeof Symbol && ii[Symbol.iterator];
      if (!Ui) return ii;
      var ei, Ri, Wi = Ui.call(ii),
        mi = [];
      try {
        for (;
          (void 0 === ui || ui-- > 0) && !(ei = Wi.next()).done;) mi.push(ei.value)
      } catch (li) {
        Ri = {
          error: li
        }
      } finally {
        try {
          ei && !ei.done && (Ui = Wi.return) && Ui.call(Wi)
        } finally {
          if (Ri) throw Ri.error
        }
      }
      return mi
    }

    function si() {
      for (var ii = [], ui = 0; ui < arguments.length; ui++) ii = ii.concat(di(arguments[ui]));
      return ii
    }

    function Oi() {
      for (var ii = 0, ui = 0, Ui = arguments.length; ui < Ui; ui++) ii += arguments[ui].length;
      var ei = Array(ii),
        Ri = 0;
      for (ui = 0; ui < Ui; ui++)
        for (var Wi = arguments[ui], mi = 0, li = Wi.length; mi < li; mi++, Ri++) ei[Ri] = Wi[mi];
      return ei
    }

    function ti(ii, ui, Ui) {
      if (Ui || 2 === arguments.length)
        for (var ei, Ri = 0, Wi = ui.length; Ri < Wi; Ri++) !ei && Ri in ui || (ei || (ei = Array.prototype.slice.call(ui, 0, Ri)), ei[Ri] = ui[Ri]);
      return ii.concat(ei || Array.prototype.slice.call(ui))
    }

    function Ti(ii) {
      return this instanceof Ti ? (this.v = ii, this) : new Ti(ii)
    }

    function qi(ii, ui, Ui) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var ei, Ri = Ui.apply(ii, ui || []),
        Wi = [];
      return ei = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), mi("next"), mi("throw"), mi("return", (function(ii) {
        return function(ui) {
          return Promise.resolve(ui).then(ii, Ii)
        }
      })), ei[Symbol.asyncIterator] = function() {
        return this
      }, ei;

      function mi(ii, ui) {
        Ri[ii] && (ei[ii] = function(ui) {
          return new Promise((function(Ui, ei) {
            Wi.push([ii, ui, Ui, ei]) > 1 || li(ii, ui)
          }))
        }, ui && (ei[ii] = ui(ei[ii])))
      }

      function li(ii, ui) {
        try {
          (Ui = Ri[ii](ui)).value instanceof Ti ? Promise.resolve(Ui.value.v).then(Gi, Ii) : vi(Wi[0][2], Ui)
        } catch (ei) {
          vi(Wi[0][3], ei)
        }
        var Ui
      }

      function Gi(ii) {
        li("next", ii)
      }

      function Ii(ii) {
        li("throw", ii)
      }

      function vi(ii, ui) {
        ii(ui), Wi.shift(), Wi.length && li(Wi[0][0], Wi[0][1])
      }
    }

    function gi(ii) {
      var ui, Ui;
      return ui = {}, ei("next"), ei("throw", (function(ii) {
        throw ii
      })), ei("return"), ui[Symbol.iterator] = function() {
        return this
      }, ui;

      function ei(ei, Ri) {
        ui[ei] = ii[ei] ? function(ui) {
          return (Ui = !Ui) ? {
            value: Ti(ii[ei](ui)),
            done: !1
          } : Ri ? Ri(ui) : ui
        } : Ri
      }
    }

    function ri(ii) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var ui, Ui = ii[Symbol.asyncIterator];
      return Ui ? Ui.call(ii) : (ii = Yi(ii), ui = {}, ei("next"), ei("throw"), ei("return"), ui[Symbol.asyncIterator] = function() {
        return this
      }, ui);

      function ei(Ui) {
        ui[Ui] = ii[Ui] && function(ui) {
          return new Promise((function(ei, Ri) {
            (function(ii, ui, Ui, ei) {
              Promise.resolve(ei).then((function(ui) {
                ii({
                  value: ui,
                  done: Ui
                })
              }), ui)
            })(ei, Ri, (ui = ii[Ui](ui)).done, ui.value)
          }))
        }
      }
    }

    function ki(ii, ui) {
      return Object.defineProperty ? Object.defineProperty(ii, "raw", {
        value: ui
      }) : ii.raw = ui, ii
    }
    var ji = Object.create ? function(ii, ui) {
        Object.defineProperty(ii, "default", {
          enumerable: !0,
          value: ui
        })
      } : function(ii, ui) {
        ii.default = ui
      },
      ni = function(ii) {
        return ni = Object.getOwnPropertyNames || function(ii) {
          var ui = [];
          for (var Ui in ii) Object.prototype.hasOwnProperty.call(ii, Ui) && (ui[ui.length] = Ui);
          return ui
        }, ni(ii)
      };

    function Vi(ii) {
      if (ii && ii.__esModule) return ii;
      var ui = {};
      if (null != ii)
        for (var Ui = ni(ii), ei = 0; ei < Ui.length; ei++) "default" !== Ui[ei] && Qi(ui, ii, Ui[ei]);
      return ji(ui, ii), ui
    }

    function Hi(ii) {
      return ii && ii.__esModule ? ii : {
        default: ii
      }
    }

    function Ei(ii, ui, Ui, ei) {
      if ("a" === Ui && !ei) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof ui ? ii !== ui || !ei : !ui.has(ii)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === Ui ? ei : "a" === Ui ? ei.call(ii) : ei ? ei.value : ui.get(ii)
    }

    function fi(ii, ui, Ui, ei, Ri) {
      if ("m" === ei) throw new TypeError("Private method is not writable");
      if ("a" === ei && !Ri) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof ui ? ii !== ui || !Ri : !ui.has(ii)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === ei ? Ri.call(ii, Ui) : Ri ? Ri.value = Ui : ui.set(ii, Ui), Ui
    }

    function Ni(ii, ui) {
      if (null === ui || "object" !== typeof ui && "function" !== typeof ui) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof ii ? ui === ii : ii.has(ui)
    }

    function yi(ii, ui, Ui) {
      if (null !== ui && void 0 !== ui) {
        if ("object" !== typeof ui && "function" !== typeof ui) throw new TypeError("Object expected.");
        var ei, Ri;
        if (Ui) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          ei = ui[Symbol.asyncDispose]
        }
        if (void 0 === ei) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          ei = ui[Symbol.dispose], Ui && (Ri = ei)
        }
        if ("function" !== typeof ei) throw new TypeError("Object not disposable.");
        Ri && (ei = function() {
          try {
            Ri.call(this)
          } catch (ii) {
            return Promise.reject(ii)
          }
        }), ii.stack.push({
          value: ui,
          dispose: ei,
          async: Ui
        })
      } else Ui && ii.stack.push({
        async: !0
      });
      return ui
    }
    var Ki = "function" === typeof SuppressedError ? SuppressedError : function(ii, ui, Ui) {
      var ei = new Error(Ui);
      return ei.name = "SuppressedError", ei.error = ii, ei.suppressed = ui, ei
    };

    function ci(ii) {
      function ui(ui) {
        ii.error = ii.hasError ? new Ki(ui, ii.error, "An error was suppressed during disposal.") : ui, ii.hasError = !0
      }
      var Ui, ei = 0;
      return function Ri() {
        for (; Ui = ii.stack.pop();) try {
          if (!Ui.async && 1 === ei) return ei = 0, ii.stack.push(Ui), Promise.resolve().then(Ri);
          if (Ui.dispose) {
            var Wi = Ui.dispose.call(Ui.value);
            if (Ui.async) return ei |= 2, Promise.resolve(Wi).then(Ri, (function(ii) {
              return ui(ii), Ri()
            }))
          } else ei |= 1
        } catch (mi) {
          ui(mi)
        }
        if (1 === ei) return ii.hasError ? Promise.reject(ii.error) : Promise.resolve();
        if (ii.hasError) throw ii.error
      }()
    }

    function oi(ii, ui) {
      return "string" === typeof ii && /^\.\.?\//.test(ii) ? ii.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(ii, Ui, ei, Ri, Wi) {
        return Ui ? ui ? ".jsx" : ".js" : !ei || Ri && Wi ? ei + Ri + "." + Wi.toLowerCase() + "js" : ii
      })) : ii
    }
    const Fi = {
      __extends: Ri,
      __assign: Wi,
      __rest: mi,
      __decorate: li,
      __param: Gi,
      __esDecorate: Ii,
      __runInitializers: vi,
      __propKey: Si,
      __setFunctionName: Pi,
      __metadata: Di,
      __awaiter: Zi,
      __generator: Xi,
      __createBinding: Qi,
      __exportStar: zi,
      __values: Yi,
      __read: di,
      __spread: si,
      __spreadArrays: Oi,
      __spreadArray: ti,
      __await: Ti,
      __asyncGenerator: qi,
      __asyncDelegator: gi,
      __asyncValues: ri,
      __makeTemplateObject: ki,
      __importStar: Vi,
      __importDefault: Hi,
      __classPrivateFieldGet: Ei,
      __classPrivateFieldSet: fi,
      __classPrivateFieldIn: Ni,
      __addDisposableResource: yi,
      __disposeResources: ci,
      __rewriteRelativeImportExtension: oi
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);