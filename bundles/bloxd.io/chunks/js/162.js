export const id = 162;
export const ids = [162, 294];
export const modules = {
  39908: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ
    });
    var aZ = QZ(74);
    const sZ = 2e3,
      GZ = 10;

    function pZ(ZZ) {
      let {
        waiting: fZ,
        store: QZ,
        data: pZ,
        arrived: yZ,
        onArrived: rZ,
        onGaveUp: NZ
      } = ZZ;
      const gZ = (0, aZ.useRef)({
        arrived: yZ,
        onArrived: rZ,
        onGaveUp: NZ
      });
      gZ.current = {
        arrived: yZ,
        onArrived: rZ,
        onGaveUp: NZ
      }, (0, aZ.useEffect)((() => {
        fZ && gZ.current.arrived(pZ) && gZ.current.onArrived()
      }), [fZ, pZ]), (0, aZ.useEffect)((() => {
        if (!fZ) return;
        let ZZ, aZ = !1,
          pZ = 0;
        const yZ = () => {
            ZZ = setTimeout((() => {
              rZ()
            }), sZ)
          },
          rZ = async () => {
            pZ++, await QZ.refresh(), aZ || gZ.current.arrived(QZ.getState().data) || (pZ >= GZ ? gZ.current.onGaveUp() : yZ())
          };
        return yZ(), () => {
          aZ = !0, clearTimeout(ZZ)
        }
      }), [fZ, QZ])
    }
  },
  39601: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      EverythingMenu: () => bq
    });
    var aZ = QZ(74),
      sZ = QZ(92),
      GZ = QZ(1422),
      pZ = QZ(1200),
      yZ = QZ(4573),
      rZ = QZ(116),
      NZ = QZ(1509),
      gZ = QZ(2637),
      IZ = QZ(7392),
      CZ = QZ(1853),
      KZ = QZ(20),
      vZ = QZ(1364),
      uZ = QZ(1381),
      qZ = QZ(1900),
      zZ = QZ(481),
      hZ = QZ(472),
      oZ = QZ(826),
      nZ = QZ(39603),
      JZ = QZ(2586),
      cZ = QZ(5588),
      bZ = QZ(1845),
      AZ = QZ(34),
      WZ = QZ(7248);
    const SZ = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function LZ(ZZ) {
      return SZ.has(ZZ) ? gZ.gameBridge.lookup("DW", null) : null
    }

    function eZ(ZZ) {
      if (!(0, hZ.I)(KZ.e.get("clientEscMenuOptions")[ZZ])) return KZ.e.get("clientEscMenuOptions")[ZZ];
      const fZ = LZ(ZZ);
      return null !== fZ ? fZ[SZ.get(ZZ)] : AZ.j.getItem(ZZ)
    }

    function MZ(ZZ, fZ, QZ) {
      return null !== QZ && ZZ >= fZ && QZ > ZZ
    }

    function XZ(ZZ) {
      let fZ, QZ = null;
      const aZ = {
        own(aZ) {
          const sZ = function(ZZ, fZ) {
            if ((0, hZ.I)(AZ.j.getItem(ZZ))) return null;
            const QZ = "vertical" === SZ.get(ZZ) ? 1 : 0;
            return (0, JZ.e)((0, IZ.g)()[QZ], fZ[QZ], (0, nZ.d)(fZ)[QZ])
          }(ZZ, aZ);
          return void 0 !== fZ && sZ === fZ || (QZ = sZ), QZ
        },
        toSave(ZZ, QZ, sZ) {
          const GZ = aZ.own(sZ);
          return fZ = MZ(ZZ, QZ, GZ) ? GZ : ZZ, fZ
        }
      };
      return aZ
    }

    function dZ(ZZ, fZ, QZ) {
      return aZ => {
        const sZ = fZ.own(QZ);
        return MZ(aZ, ZZ, sZ) ? `\u2066${`${sZ}\xa0\u2192\xa0${aZ}`}\u2069` : String(aZ)
      }
    }

    function EZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fZ;
      if ("useTouchControls" === ZZ) return void(0, WZ.b)(fZ);
      ZZ in KZ.e.get("clientEscMenuOptions") && KZ.e.setClientEscMenuOptions({
        [ZZ]: fZ
      });
      const aZ = LZ(ZZ);
      null !== aZ && gZ.gameBridge.send("setChunkAddDistance", {
        ...aZ,
        [SZ.get(ZZ)]: fZ
      }), AZ.j.setItem(ZZ, QZ)
    }
    var tZ = QZ(904),
      iZ = QZ(1937);
    const HZ = /party\s*voice/i;
    let PZ = !1;

    function UZ(ZZ) {
      return Object.keys(ZZ).some((ZZ => ZZ.startsWith("__reactFiber$")))
    }
    const kZ = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function VZ(ZZ) {
      var fZ;
      return (null !== (fZ = ZZ.textContent) && void 0 !== fZ ? fZ : "").replace(/\s+/g, " ").trim()
    }

    function DZ(ZZ) {
      for (const fZ of function(ZZ) {
          const fZ = new Set;
          for (const QZ of ZZ.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) fZ.add(QZ);
          for (const QZ of [ZZ, ...ZZ.querySelectorAll(kZ)])
            for (const ZZ of QZ.children) fZ.add(ZZ);
          return [...fZ]
        }(ZZ))
        if (!UZ(fZ) || !fZ.matches(kZ) && HZ.test(VZ(fZ))) return fZ;
      return null
    }

    function YZ(ZZ) {
      return ZZ.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const OZ = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function FZ(ZZ) {
      const fZ = document.createTreeWalker(ZZ, NodeFilter.SHOW_TEXT, {
        acceptNode: ZZ => {
          var fZ, QZ;
          return OZ.has(null !== (fZ = null === (QZ = ZZ.parentElement) || void 0 === QZ ? void 0 : QZ.tagName.toUpperCase()) && void 0 !== fZ ? fZ : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let GZ = fZ.nextNode(); null !== GZ; GZ = fZ.nextNode()) {
        var QZ;
        const ZZ = (null !== (QZ = GZ.textContent) && void 0 !== QZ ? QZ : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== ZZ) {
          var aZ, sZ;
          return (null !== (aZ = null === (sZ = ZZ.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === sZ ? void 0 : sZ[0]) && void 0 !== aZ ? aZ : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function TZ(ZZ, fZ) {
      const QZ = YZ(fZ).slice(0, 40) || "blank";
      return `${(YZ(ZZ.toLowerCase())||"none").slice(0,Math.max(23,tZ.Ab-1-QZ.length))}:${QZ}`.slice(0, tZ.Ab)
    }
    const RZ = ["bug", "feedback"],
      mZ = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      lZ = ["idea", "balance", "like", "dislike", "other"],
      xZ = {
        bug: mZ,
        feedback: lZ
      },
      wZ = ["minor", "moderate", "urgent"];
    const jZ = ["image/png", "image/jpeg", "image/webp"],
      BZ = [...jZ, "video/mp4", "video/webm"];
    const Zf = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        breakStateLength: 500,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      ff = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var Qf = QZ(39610),
      af = QZ(459),
      sf = QZ(1532),
      Gf = QZ(1514),
      pf = QZ(1428);
    const yf = 1024 * Number.parseInt("32KB", 10),
      rf = ["recentErrors", "deviceLines"];

    function Nf(ZZ) {
      var fZ;
      return (new TextEncoder).encode(null !== (fZ = JSON.stringify(ZZ)) && void 0 !== fZ ? fZ : "").length
    }

    function gf(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var ZZ, fZ;
          const QZ = null !== (ZZ = null === (fZ = pf.userContextManager.peekCurrentUserContext()) || void 0 === fZ ? void 0 : fZ.getMetricsCookies()) && void 0 !== ZZ ? ZZ : null;
          return yf - (null === QZ ? 4096 : Nf(QZ) + 512)
        }(),
        QZ = ZZ;
      for (const aZ of rf) {
        if (Nf(QZ) <= fZ) break;
        const ZZ = {
          ...QZ.context
        };
        delete ZZ[aZ], QZ = {
          ...QZ,
          context: ZZ
        }
      }
      return QZ
    }
    var If = QZ(475),
      Cf = QZ(746),
      Kf = QZ(1940),
      vf = QZ(2282),
      uf = QZ(7751),
      qf = QZ(2464),
      zf = QZ(1756),
      hf = QZ(1247),
      of = QZ(1559);
    async function nf(ZZ, fZ) {
      let QZ;
      const aZ = new Promise((ZZ => {
        QZ = setTimeout((() => {
          ZZ(!1)
        }), fZ)
      }));
      try {
        return await Promise.race([ZZ.then((() => !0)), aZ])
      } finally {
        clearTimeout(QZ)
      }
    }
    var Jf = QZ(1230),
      bf = QZ(10264),
      Af = QZ(1608),
      Wf = QZ(8385),
      Sf = QZ(4543),
      Lf = QZ(1762);
    const ef = [
      [Sf.B.Keyboard, "typing"],
      [Sf.B.KeysDisabled, "keys off"],
      [Sf.B.LookFrozen, "look frozen"],
      [Sf.B.ClicksSuppressed, "clicks swallowed"],
      [Sf.B.Qte, "qte"],
      [Sf.B.TouchControls, "touch controls"],
      [Sf.B.Menu, "menu"],
      [Sf.B.InventoryOpen, "inventory"],
      [Sf.B.ScreenshotMode, "screenshot mode"]
    ];

    function Mf(ZZ) {
      return `${Math.max(0,Math.round(ZZ/1e3))}s`
    }

    function Xf(ZZ) {
      try {
        return (0, bf.g)(ZZ).slice(0, 60)
      } catch {
        return `block ${ZZ}`
      }
    }

    function df(ZZ, fZ) {
      switch (ZZ[fZ + Wf.o.Rule]) {
        case Wf.U.Default:
          return "game default";
        case Wf.U.Cell:
          return "block rule";
        case Wf.U.Type:
          return "block type rule";
        case Wf.U.Area: {
          const QZ = fZ + Wf.o.Area,
            [aZ, sZ, GZ] = [ZZ[QZ], ZZ[QZ + 1], ZZ[QZ + 2]];
          return sZ >= 1e4 ? `area rule ${aZ}x${GZ} full height` : `area rule ${aZ}x${sZ}x${GZ}`
        }
        default:
          return `rule ${ZZ[fZ+Wf.o.Rule]}`
      }
    }

    function Ef(ZZ) {
      const fZ = ZZ[Wf.o.Block];
      return 0 === fZ ? "target none" : `target ${Xf(fZ)}, ${1===ZZ[Wf.o.CanChange]?"can":"can't"} change it (${df(ZZ,0)})`
    }

    function tf() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
      const {
        words: fZ,
        gv: QZ,
        refusedAtMs: aZ
      } = (0, Lf.v)();
      if (null === fZ || fZ.length < Wf.o.Words) return;
      const sZ = [Ef(fZ)];
      if (null === QZ) sZ.push("pointer never locked");
      else {
        const fZ = Mf(ZZ - QZ.atMs),
          aZ = null === QZ.cW ? "" : ` after ${Mf(QZ.cW)} on`;
        sZ.push(QZ.locked ? `pointer lock on ${fZ}` : `pointer lock off ${fZ}${aZ}`)
      }
      sZ.push(null === aZ ? "no refusal" : `last refusal ${Mf(ZZ-aZ)} ago${function(ZZ){const fZ=ZZ[Wf.o.Refused+Wf.o.Block],QZ=1===ZZ[Wf.o.Refused+Wf.o.CanChange]?", can change it now":"";return 0===fZ?"":` on ${Xf(fZ)} (${df(ZZ,Wf.o.Refused)}${QZ})`}(fZ)}`);
      const GZ = fZ[Wf.o.Undos];
      sZ.push(0 === GZ ? "no server undo" : `server undos ${GZ} in a minute, last ${Mf(fZ[Wf.o.UndoAgeMs])} ago`), 1 === fZ[Wf.o.AltHeld] && sZ.push("alt held"), 1 === fZ[Wf.o.BreakHeld] && sZ.push("break held");
      const pZ = fZ[Wf.o.Capture],
        yZ = ef.filter((ZZ => {
          let [fZ] = ZZ;
          return 0 !== (pZ & fZ)
        })).map((ZZ => {
          let [, fZ] = ZZ;
          return fZ
        }));
      sZ.push(`capture ${0===yZ.length?"none":yZ.join("+")}`);
      const rZ = (0, Af.p)();
      return sZ.push(`open menus ${0===rZ.length?"none":rZ.join("+")}`), sZ.join("; ").slice(0, Zf.breakStateLength)
    }
    var Hf = QZ(1888);

    function Pf(ZZ, fZ) {
      const QZ = 10 ** fZ;
      return Math.round(ZZ * QZ) / QZ
    }

    function Uf(ZZ, fZ) {
      return `${Pf(ZZ,1)}x${Pf(fZ,1)}`
    }

    function kf(ZZ, fZ, QZ, aZ) {
      return `${Uf(ZZ,fZ)}+${Pf(QZ,1)}+${Pf(aZ,1)}`
    }

    function Vf() {
      var ZZ, fZ;
      const QZ = [`inner ${Uf(window.innerWidth,window.innerHeight)}`, `screen ${Uf(window.screen.width,window.screen.height)}`],
        aZ = window.visualViewport;
      aZ && QZ.push(`visual ${kf(aZ.width,aZ.height,aZ.offsetLeft,aZ.offsetTop)}@${Pf(aZ.scale,2)}`), QZ.push(`dpr ${Pf(window.devicePixelRatio,2)}`, "fullscreen " + ((0, Hf.o)() ? "yes" : "no"));
      const sZ = null === (ZZ = window.screen.orientation) || void 0 === ZZ ? void 0 : ZZ.type;
      sZ && QZ.push(`orientation ${sZ}`);
      const GZ = null !== (fZ = document.getElementById("wasm-game-canvas")) && void 0 !== fZ ? fZ : document.getElementById("noa-canvas");
      if (GZ) {
        const ZZ = GZ.getBoundingClientRect(),
          fZ = "hidden" === getComputedStyle(GZ).visibility ? " hidden" : "";
        QZ.push(`canvas ${kf(ZZ.width,ZZ.height,ZZ.left,ZZ.top)}${fZ}`)
      } else QZ.push("canvas none");
      return QZ.join(" ")
    }
    let Df = null;
    var Yf = QZ(2409);
    async function Of(ZZ) {
      const fZ = Zf,
        aZ = (0, hf.h)(),
        sZ = {
          build: "" === aZ ? String(If.d) : `${If.d}+${aZ}`,
          client: qf.q.client,
          site: oZ.siteUsed,
          userAgent: navigator.userAgent.slice(0, fZ.userAgentLength),
          language: of.f.get().getCurrentLanguageCode()
        },
        GZ = (0, Jf.peekVisitSessionId)();
      null !== GZ && (sZ.visitSessionId = GZ);
      const pZ = (0, Kf.b)().route.slice(0, fZ.routeLength);
      "" !== pZ && (sZ.route = pZ), sZ.viewport = function() {
        var ZZ;
        return null !== (ZZ = Df) && void 0 !== ZZ ? ZZ : Vf()
      }().slice(0, fZ.stringLength);
      const yZ = (0, uf.g)();
      null !== yZ && (sZ.replayRecordingId = yZ);
      const rZ = vf.appBridge.appHello;
      if (rZ) {
        sZ.app = {
          platform: rZ.platform
        };
        const ZZ = [rZ.appVersion, "" === rZ.build ? "" : `(${rZ.build})`].filter(Boolean).join(" ");
        "" !== ZZ && (sZ.app.version = ZZ.slice(0, fZ.stringLength))
      }
      const NZ = (0, Lf.z)();
      null !== NZ.renderBackend && (sZ.renderBackend = NZ.renderBackend.slice(0, fZ.stringLength));
      const gZ = (0, zf.e)();
      if (null !== gZ.gameNameWithVariation) {
        sZ.game = gZ.gameNameWithVariation, null !== gZ.lobbyName && (sZ.lobby = (0, Cf.F)(gZ.lobbyName) ? String(gZ.lobbyName) : "private");
        const ZZ = function(ZZ) {
          if (null !== ZZ) try {
            return new URL(ZZ).host || void 0
          } catch {
            return
          }
        }(gZ.websocketUrl);
        void 0 !== ZZ && (sZ.serverId = ZZ.slice(0, fZ.stringLength)), null !== NZ.fps && (sZ.fps = Math.round(10 * NZ.fps) / 10), null !== NZ.pingMs && (sZ.pingMs = Math.round(NZ.pingMs));
        const QZ = tf();
        void 0 !== QZ && (sZ.breakState = QZ)
      } else void 0 !== ZZ && "" !== ZZ && (sZ.game = ZZ.slice(0, fZ.stringLength));
      const IZ = function() {
        const ZZ = Zf.recentErrorFieldLength;
        return (0, Yf.n)().slice(-Zf.recentErrors).map((fZ => {
          let {
            atMs: QZ,
            kind: aZ,
            code: sZ,
            message: GZ,
            fingerprint: pZ
          } = fZ;
          const yZ = {
            atMs: Math.round(QZ),
            kind: aZ.slice(0, ZZ),
            code: sZ.slice(0, ZZ),
            message: GZ
          };
          return null !== pZ && (yZ.fingerprint = pZ), yZ
        }))
      }();
      IZ.length > 0 && (sZ.recentErrors = IZ);
      const CZ = await async function() {
        let ZZ;
        return await nf((async () => {
          const fZ = await QZ.e(38).then((() => QZ(13972)));
          await nf(fZ.clientHintsRead, 300), ZZ = fZ.debugDeviceLines().slice(0, Zf.deviceLines).map((ZZ => ZZ.slice(0, Zf.deviceLineLength)))
        })().catch((ZZ => {
          console.warn("The player report's device lines didn't load", ZZ)
        })), 1500), ZZ
      }();
      return void 0 !== CZ && (sZ.deviceLines = CZ), sZ
    }
    var Ff = QZ(1736),
      Tf = QZ(1698);
    let Rf = null,
      mf = null,
      lf = !1,
      xf = null,
      wf = 0;
    const jf = new Set;

    function Bf() {
      var ZZ;
      return !0 === (null !== (ZZ = Rf) && void 0 !== ZZ ? ZZ : mf) && !lf
    }

    function ZQ() {
      for (const fZ of [...jf]) try {
        fZ()
      } catch (ZZ) {
        console.warn("A player report listener threw", ZZ)
      }
    }

    function fQ() {
      return null !== xf || null !== Rf || performance.now() < wf || (xf = (0, Tf.o)(Ff.Y).catch((ZZ => (console.warn("The player reports flag couldn't be read", ZZ), null))).then((ZZ => {
        xf = null;
        const fZ = Bf();
        var QZ;
        null === ZZ || ZZ.ZC ? (wf = performance.now() + 6e4, mf = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.on) && void 0 !== QZ ? QZ : null) : Rf = ZZ.on, Bf() !== fZ && ZQ()
      }))), Bf()
    }

    function QQ(ZZ) {
      const {
        maxAttachments: fZ,
        contentTypes: QZ
      } = function(ZZ) {
        return ZZ ? {
          maxAttachments: 2,
          contentTypes: jZ
        } : {
          maxAttachments: 5,
          contentTypes: BZ
        }
      }(ZZ);
      return {
        maxFiles: fZ,
        contentTypes: QZ,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function aQ() {
      return QQ(function() {
        var ZZ;
        const fZ = null === (ZZ = pf.userContextManager.peekCurrentUserContext()) || void 0 === ZZ ? void 0 : ZZ.signedInAccountId();
        return void 0 === fZ || null === fZ
      }())
    }

    function sQ(ZZ, fZ) {
      let {
        kind: QZ,
        category: aZ,
        severity: sZ,
        text: GZ,
        files: pZ
      } = ZZ;
      if (!(QZ in xZ)) return "invalid";
      if (!xZ[QZ].includes(aZ)) return "badCategory";
      if (! function(ZZ, fZ) {
          return void 0 === fZ || null === fZ ? "bug" !== ZZ : wZ.includes(fZ)
        }(QZ, sZ)) return "badSeverity";
      if (GZ.length < fZ.minTextLength) return "textTooShort";
      if (GZ.length > fZ.maxTextLength) return "textTooLong";
      if (pZ.length > fZ.maxFiles) return "tooManyAttachments";
      for (const yZ of pZ) {
        if (!fZ.contentTypes.includes(yZ.type)) return "attachmentTypeNotAllowed";
        if (yZ.size < 1) return "invalid";
        if (yZ.size > fZ.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function GQ(ZZ, fZ) {
      const QZ = new Set,
        aZ = new Set;
      return await Promise.all(ZZ.map((async ZZ => {
        const sZ = fZ[ZZ.index];
        void 0 === sZ || aZ.has(ZZ.index) || (aZ.add(ZZ.index), await async function(ZZ, fZ) {
          try {
            const QZ = await fetch(ZZ.uploadUrl, {
                method: "PUT",
                headers: ZZ.headers,
                body: fZ,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, sf.v)(Qf.n + (0, Qf.r)(fZ.size))
              }),
              aZ = QZ.ok || 412 === QZ.status;
            return aZ || console.warn(`A player report attachment's upload was answered ${QZ.status}`), aZ
          } catch (QZ) {
            return console.warn("A player report attachment didn't upload", QZ instanceof Error ? QZ.name : ""), !1
          }
        }(ZZ, sZ) && QZ.add(ZZ.index))
      }))), fZ.flatMap(((ZZ, fZ) => QZ.has(fZ) ? [] : [fZ]))
    }

    function pQ(ZZ) {
      if (!(ZZ instanceof af.e)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === ZZ.httpCode) {
        const fZ = ZZ.responseBody,
          QZ = function(ZZ) {
            return "string" === typeof ZZ && ff.includes(ZZ)
          }(null === fZ || void 0 === fZ ? void 0 : fZ.reason) ? fZ.reason : "invalid";
        return "disabled" === QZ ? (function() {
          const ZZ = Bf();
          lf = !0, ZZ && ZQ()
        }(), {
          ok: !1,
          reason: QZ
        }) : "rateLimited" === QZ ? {
          ok: !1,
          reason: QZ
        } : {
          ok: !1,
          reason: "refused",
          refusal: QZ
        }
      }
      return 429 === ZZ.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === ZZ.httpCode || 400 === ZZ.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function yQ(ZZ) {
      return (0, pf.postJsonWithMetricsCookiesAndJsonResponse)(`${Gf.clientSideServerUrls.indexUrl}/index/player-report/submit`, ZZ, {
        retries: 0
      })
    }
    async function rQ(ZZ) {
      try {
        if (!1 === Rf || lf) return {
          ok: !1,
          reason: "disabled"
        };
        const QZ = {
            ...ZZ,
            text: ZZ.text.trim(),
            files: [...ZZ.files]
          },
          aZ = sQ(QZ, aQ());
        if (null !== aZ) return {
          ok: !1,
          reason: "refused",
          refusal: aZ
        };
        const sZ = QZ.files.map((ZZ => ({
            contentType: ZZ.type,
            byteLength: ZZ.size
          }))),
          GZ = await Of(QZ.game).catch((ZZ => (console.warn("A player report's context couldn't be read", ZZ), {}))),
          pZ = {
            kind: QZ.kind,
            category: QZ.category,
            text: QZ.text,
            attachments: sZ,
            context: GZ
          };
        let yZ;
        void 0 !== QZ.severity && (pZ.severity = QZ.severity);
        try {
          yZ = await async function(ZZ) {
            const fZ = gf(ZZ);
            try {
              return await yQ(fZ)
            } catch (QZ) {
              const aZ = gf(ZZ, 0);
              if (!(QZ instanceof af.e) || 413 !== QZ.httpCode || JSON.stringify(aZ) === JSON.stringify(fZ)) throw QZ;
              return await yQ(aZ)
            }
          }(pZ)
        } catch (fZ) {
          return pQ(fZ)
        }
        const rZ = !0 === yZ.attachmentsRefused,
          NZ = rZ ? [] : await GQ(Array.isArray(yZ.uploads) ? yZ.uploads : [], QZ.files);
        return {
          ok: !0,
          reportId: String(yZ.reportId),
          attachmentsFailed: NZ.length,
          attachmentsRefused: rZ
        }
      } catch (QZ) {
        return console.warn("A player report couldn't be sent", QZ instanceof Error ? QZ.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }

    function NQ() {
      const [ZZ, fZ] = (0, aZ.useState)(fQ);
      return (0, aZ.useEffect)((() => {
        const ZZ = () => {
          fZ(fQ())
        };
        return ZZ(), QZ = ZZ, jf.add(QZ), () => {
          jf.delete(QZ)
        };
        var QZ
      }), []), ZZ
    }
    var gQ = QZ(39617),
      IQ = QZ(39620),
      CQ = QZ(1909),
      KQ = QZ(1829),
      vQ = QZ(7695),
      uQ = QZ(2253),
      qQ = QZ(1923),
      zQ = QZ(10927),
      hQ = QZ(39653),
      oQ = QZ(4801),
      nQ = QZ(1395);

    function JQ(ZZ) {
      let {
        setApplySettingsCallback: fZ
      } = ZZ;
      const {
        clientEscMenuOptions: QZ
      } = (0, KZ.p)(["clientEscMenuOptions"]), [sZ, GZ] = (0, aZ.useState)(!1), [pZ, yZ] = (0, aZ.useState)(!1), [rZ, NZ] = (0, aZ.useState)(6400), [gZ, IZ] = (0, aZ.useState)(3600), [CZ, vZ] = (0, aZ.useState)(!1), [uZ, qZ] = (0, aZ.useState)(!1);

      function zZ(ZZ) {
        const fZ = "screenshot" === ZZ ? yZ : GZ;
        fZ(!0);
        const QZ = CZ ? "normals" : uZ ? "depth" : null;
        hQ.devTools.downloadScene(ZZ, {
          width: rZ,
          height: gZ,
          colouring: QZ
        }).catch((ZZ => {
          console.error("Couldn't download the scene", ZZ)
        })).finally((() => {
          fZ(!1)
        }))
      }
      return (0, nQ.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, nQ.jsxs)("div", {
          className: "SettingBox",
          children: [(0, nQ.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, nQ.jsx)(CQ.d, {
            onClick: oQ.i,
            children: "Open Console"
          })]
        }), (0, nQ.jsx)(zQ.b, {
          label: "Disable Ambient Occlusion",
          checked: QZ.disableAmbientOcclusion,
          onClick: ZZ => {
            KZ.e.setClientEscMenuOptions({
              disableAmbientOcclusion: ZZ
            }), fZ(zQ.i)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), hQ.devTools.supports("ambientLight") && (0, nQ.jsx)(zQ.g, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: QZ.ambientLightIntensity,
          onChange: ZZ => {
            hQ.devTools.setAmbientLightIntensity(ZZ).then((() => {
              KZ.e.setClientEscMenuOptions({
                ambientLightIntensity: ZZ
              })
            })).catch((ZZ => {
              console.error("Couldn't set the ambient light", ZZ)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), hQ.devTools.supports("weaponRaycasts") && (0, nQ.jsx)(zQ.b, {
          label: "Show Weapon Raycasts",
          checked: QZ.showWeaponRaycasts,
          onClick: ZZ => {
            KZ.e.setClientEscMenuOptions({
              showWeaponRaycasts: ZZ
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, nQ.jsx)(zQ.b, {
          label: "Hide Nametags",
          checked: QZ.hideNametags,
          onClick: ZZ => {
            KZ.e.setClientEscMenuOptions({
              hideNametags: ZZ
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), hQ.devTools.supports("sceneDownload") && (0, nQ.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, nQ.jsx)(zQ.b, {
            label: "Apply normal-based coloring",
            checked: CZ,
            onClick: ZZ => {
              vZ(ZZ), ZZ && qZ(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, nQ.jsx)(zQ.b, {
            label: "Apply depth-based coloring",
            checked: uZ,
            onClick: ZZ => {
              qZ(ZZ), ZZ && vZ(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, nQ.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, nQ.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, nQ.jsx)(uQ.e, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (ZZ, fZ) => {
                const QZ = parseInt(ZZ) || 6400;
                NZ(QZ)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: rZ.toString()
            }), (0, nQ.jsx)("span", {
              children: "X"
            }), (0, nQ.jsx)(uQ.e, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (ZZ, fZ) => {
                const QZ = parseInt(ZZ) || 3600;
                IZ(QZ)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: gZ.toString()
            }), (0, nQ.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, nQ.jsxs)(CQ.d, {
                onClick: () => {
                  zZ("screenshot")
                },
                disabled: pZ,
                children: [pZ && (0, nQ.jsx)(qQ.d, {}), "Download Screenshot"]
              }), (0, nQ.jsxs)(CQ.d, {
                onClick: () => {
                  zZ("glb")
                },
                disabled: sZ,
                children: [sZ && (0, nQ.jsx)(qQ.d, {}), "Download GLB"]
              })]
            })]
          }), (0, nQ.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var cQ = QZ(4008),
      bQ = QZ(6143),
      AQ = QZ(39513),
      WQ = QZ(5300),
      SQ = QZ(5320),
      LQ = QZ(1573),
      eQ = QZ(757),
      MQ = QZ(1970),
      XQ = QZ(4880);

    function dQ() {
      const {
        t: ZZ
      } = (0, NZ.J)(), {
        userContext: fZ
      } = (0, GZ.d)(), QZ = (0, MQ.useNavigatePreserveSearch)();
      return (0, nQ.jsxs)("div", {
        className: "AccountSettingsInGameNameRow",
        children: [(0, nQ.jsx)("div", {
          className: "AccountSettingsInGameName",
          children: (0, LQ.e)(fZ.getPlayerName(), !rZ.featureFlags.canSeeRealPlayerNames)
        }), (0, nQ.jsxs)(CQ.U, {
          className: "AccountSettingsEditName",
          title: ZZ("playerProfile:changeName"),
          onClick: () => {
            (0, XQ.j)(), QZ((0, eQ.i)({
              name: fZ.getPlayerName()
            }), {
              state: XQ.d
            })
          },
          children: [(0, nQ.jsx)(KQ.d, {
            name: "pen"
          }), " ", ZZ("general:edit")]
        })]
      })
    }
    var EQ = QZ(4807),
      tQ = QZ(2858),
      iQ = QZ(2994),
      HQ = QZ(39498),
      PQ = QZ(1957),
      UQ = QZ(167),
      kQ = QZ(437),
      VQ = QZ(4438),
      DQ = QZ(2798),
      YQ = QZ(7212),
      OQ = QZ(1540),
      FQ = QZ(5113),
      TQ = QZ(1782),
      RQ = QZ(4988),
      mQ = QZ(5662),
      lQ = QZ(5577);

    function xQ(ZZ) {
      let {
        preview: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, NZ.J)(), aZ = (0, mQ.c)().retiredRankRefundTextKey, sZ = (0, lQ.k)(fZ, aZ), GZ = fZ.premiumCurrency.toLocaleString();
      return (0, nQ.jsx)(nQ.Fragment, {
        children: QZ(aZ, {
          time: sZ,
          amount: GZ,
          superFriendLimit: (0, OQ.b)([kQ.q.rank]),
          friendLimit: (0, OQ.b)([])
        })
      })
    }

    function wQ(ZZ, fZ) {
      TQ.NotificationProvider.showAlertPopup({
        title: ZZ,
        textOpts: fZ,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function jQ(ZZ, fZ, QZ) {
      const aZ = fZ instanceof af.e ? fZ.errorMessageForUser : null;
      null === aZ && console.error(`Retired rank refund: ${ZZ} failed:`, fZ), wQ(null !== aZ && void 0 !== aZ ? aZ : QZ)
    }

    function BQ(ZZ) {
      let {
        className: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, NZ.J)(), [sZ, GZ] = (0, aZ.useState)(!1);
      return (0, nQ.jsx)(CQ.g, {
        className: fZ,
        loading: sZ,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          GZ(!0), async function() {
            let ZZ;
            try {
              ZZ = await (0, FQ.h)()
            } catch (fZ) {
              return void jQ("loading the preview", fZ, "store:rankCheckFailed")
            }
            if (!0 === await TQ.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, nQ.jsx)(xQ, {
                  preview: ZZ
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const ZZ = await (0, FQ.o)();
              (await pf.userContextManager.getCurrentUserContext()).setRanks(ZZ.ranks), RQ.premiumCurrencyWalletStore.refresh(), wQ("store:retiredRankRefunded", {
                title: {
                  amount: ZZ.premiumCurrency.toLocaleString()
                }
              })
            } catch (fZ) {
              jQ("refunding", fZ, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            GZ(!1)
          }))
        },
        children: QZ("store:retiredRankRefund")
      })
    }
    var Za = QZ(5133),
      fa = QZ(7198),
      Qa = QZ(7205);
    var aa = QZ(7063),
      sa = QZ(5305),
      Ga = QZ(5198),
      pa = QZ(2780),
      ya = QZ(10508);
    var ra = QZ(5566);

    function Na(ZZ) {
      var fZ;
      let {
        className: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, NZ.J)(), sZ = function() {
        const {
          userContext: ZZ
        } = (0, GZ.d)(), {
          superRankInfo: fZ
        } = ZZ, QZ = (0, UQ.rc)(fZ) ? fZ.tier : null, aZ = null === QZ ? null : (0, kQ.j)(QZ), sZ = null === aZ ? null : {
          entitlementId: aZ,
          placementId: (0, VQ.l)(kQ.d.id).placementId,
          renewalPlacementIdOf: ZZ => (0, Ga.c)({
            productId: ZZ
          }) ? pa.o : null
        }, pZ = (0, ya.e)(sZ, null !== QZ || ZZ.ranksMayChange);
        return {
          ...pZ,
          tierId: null === pZ.subscription ? null : QZ
        }
      }(), pZ = null === sZ.tierId ? "" : aZ((0, VQ.l)(sZ.tierId).nameKey), yZ = null === (fZ = sZ.subscription) || void 0 === fZ ? void 0 : fZ.info, rZ = void 0 !== yZ && (0, Ga.c)({
        productId: (0, ya.b)(yZ)
      });
      return (0, nQ.jsx)(ra.g, {
        management: sZ,
        name: pZ,
        weeklyName: rZ ? aZ("store:weeklyPlan", {
          rank: pZ
        }) : null,
        className: QZ
      })
    }
    var ga = QZ(5542),
      Ia = QZ(3283),
      Ca = QZ(5022),
      Ka = QZ(2737),
      va = QZ(5159),
      ua = QZ(4997),
      qa = QZ(2143),
      za = QZ(5219),
      ha = QZ(5551),
      oa = QZ(5528);

    function na(ZZ) {
      const {
        t: fZ,
        selectedLanguage: QZ
      } = (0, NZ.J)(), {
        userContext: sZ
      } = (0, GZ.d)(), {
        superRankInfo: pZ
      } = sZ, yZ = (0, Ka.usePurchasesAllowed)(), rZ = ZZ && ((0, UQ.rc)(pZ) || sZ.ranksMayChange) && yZ, {
        accountId: gZ,
        data: IZ
      } = (0, ua.i)(za.e, rZ);
      if ((0, aZ.useEffect)((() => {
          if (rZ) return za.e.watchAccount(), za.e.refreshOnPush(qa.e, "billing")
        }), [rZ]), !rZ || !(0, UQ.rc)(pZ) || null === IZ || gZ !== sZ.whamm) return null;
      const CZ = (0, kQ.j)(pZ.tier),
        KZ = null === CZ ? null : (0, oa.b)(IZ, CZ, Date.now());
      if (null === KZ) return null;
      const vZ = KZ.renews ? "store:renewsOn" : "store:endsOn",
        uZ = (0, NZ.i)(QZ.code, vZ, KZ.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        qZ = (0, Ka.getBillingStore)(),
        zZ = null !== qZ && (0, va.h)(qZ) ? (0, ha.k)(IZ, qZ) : null;
      return {
        text: fZ(vZ, {
          date: uZ
        }),
        manageUrl: zZ
      }
    }
    var Ja = QZ(5649),
      ca = QZ(5739),
      ba = QZ(1360),
      Aa = QZ.n(ba);

    function Wa(ZZ) {
      let {
        subscribable: fZ,
        days: QZ,
        price: sZ,
        buying: GZ,
        onBuyDays: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, NZ.J)(), [rZ, gZ] = (0, aZ.useState)(Ka.subscriptionsSold), IZ = (0, Ja.g)(fZ && rZ), CZ = fZ && rZ && !IZ;
      return (0, nQ.jsxs)(nQ.Fragment, {
        children: [fZ && (0, nQ.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, nQ.jsx)(ca.b, {
            onOfferedChange: gZ,
            source: "accountSettings"
          })
        }), CZ && (0, nQ.jsx)(Ja.c, {
          days: QZ,
          price: sZ,
          disabled: GZ,
          onClick: pZ
        }), !CZ && (0, nQ.jsxs)(CQ.k, {
          className: Aa()("AccountSettingsHyperRankProlong", {
            GemSalientB: IZ
          }),
          loading: GZ,
          onClick: pZ,
          children: [(0, nQ.jsx)(VQ.g, {}), yZ("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: QZ,
            price: sZ
          })]
        })]
      })
    }
    var Sa = QZ(1581),
      La = QZ(39516),
      ea = QZ(6088),
      Ma = QZ(4508);

    function Xa() {
      const {
        t: ZZ
      } = (0, NZ.J)(), {
        data: fZ,
        failed: QZ
      } = (0, ua.i)(ea.i, !0);
      return 0 === (null === fZ || void 0 === fZ ? void 0 : fZ.length) || null === fZ && !QZ ? null : (0, nQ.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, nQ.jsx)("div", {
          className: "AccountSettingsLabel",
          children: ZZ("paymentHistory:title")
        }), null === fZ && QZ && (0, nQ.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: ZZ("paymentHistory:loadFailed")
        }), null !== fZ && (0, nQ.jsx)("ul", {
          className: "PaymentHistoryList",
          children: fZ.map((fZ => (0, nQ.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, nQ.jsx)(Ma.c, {
              entry: fZ
            }), (0, nQ.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, nQ.jsx)("div", {
                children: (0, Ma.e)(ZZ, fZ)
              }), (0, nQ.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(fZ.at).toLocaleDateString(), "number" === typeof fZ.orderId && ` \xb7 ${ZZ("paymentHistory:order",{orderId:fZ.orderId})}`]
              })]
            })]
          }, (0, ea.e)(fZ))))
        })]
      })
    }
    var da = QZ(2771),
      Ea = QZ(5511),
      ta = QZ(10487),
      ia = QZ(10492),
      Ha = QZ(10503),
      Pa = QZ(10545),
      Ua = QZ(3237),
      ka = QZ(10517),
      Va = QZ(4513),
      Da = QZ(10536);

    function Ya() {
      return da.i ? (0, nQ.jsx)(Oa, {}) : null
    }

    function Oa() {
      var ZZ, fZ;
      const {
        t: QZ
      } = (0, NZ.J)(), {
        data: aZ,
        failed: sZ
      } = (0, ta.e)(), GZ = (0, ya.e)(ia.m, !0), pZ = null !== (ZZ = null === aZ || void 0 === aZ ? void 0 : aZ.active) && void 0 !== ZZ ? ZZ : [], yZ = (0, Ha.f)(GZ), rZ = (0, ia.j)(GZ.subscription, null !== (fZ = null === yZ || void 0 === yZ ? void 0 : yZ.movingTo) && void 0 !== fZ ? fZ : null, pZ), gZ = null !== aZ && (aZ.ownedCores > 0 || pZ.length > 0) || null !== GZ.subscription && (null !== aZ || sZ), IZ = null !== aZ && GZ.loaded && !gZ, CZ = (0, Da.h)(IZ);
      return gZ || null !== CZ ? (0, nQ.jsxs)("div", {
        className: "SettingBox AccountSettingsMemberCores",
        children: [(0, nQ.jsxs)("div", {
          className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
          children: [(0, nQ.jsx)(Va.e, {}), QZ("memberCores:planName"), null !== aZ && aZ.ownedCores > 0 && (0, nQ.jsxs)("div", {
            className: "AccountSettingsMemberCoresFree",
            children: ["(", QZ("memberCores:freeCount", {
              free: String(aZ.freeCores),
              owned: String(aZ.ownedCores)
            }), ")"]
          })]
        }), null !== CZ && (0, nQ.jsxs)(nQ.Fragment, {
          children: [(0, nQ.jsx)("div", {
            className: "SettingNote",
            children: QZ("memberCores:getNote")
          }), (0, nQ.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, nQ.jsxs)(CQ.k, {
              className: "AccountSettingsMemberCoresAction",
              to: Ua.h,
              analyticsClick: {
                id: "settings.member_cores",
                value: "get"
              },
              onClick: vZ.d,
              children: [(0, nQ.jsx)(Va.e, {}), QZ("memberCores:fromPrice", {
                price: (0, Ea.f)(QZ, CZ.smallestPlan, "long")
              })]
            })
          })]
        }), gZ && (0, nQ.jsxs)(nQ.Fragment, {
          children: [(0, nQ.jsx)(ka.e, {
            management: GZ,
            backsMemberships: null === aZ || pZ.length > 0
          }), null === aZ && (0, nQ.jsx)("div", {
            className: "SettingNote",
            children: QZ("memberCores:loadFailed")
          }), pZ.length > 0 && (0, nQ.jsxs)("div", {
            className: "AccountSettingsMemberCoresList",
            children: [(0, ta.d)(aZ, GZ) && (0, nQ.jsx)("div", {
              className: "SettingNote",
              children: QZ("memberCores:coresEnded")
            }), pZ.map((ZZ => {
              var fZ;
              return (0, nQ.jsx)(Pa.b, {
                delegation: ZZ,
                endsAt: null !== (fZ = rZ.get(ZZ.delegationId)) && void 0 !== fZ ? fZ : null,
                compact: !0
              }, ZZ.delegationId)
            }))]
          }), (0, nQ.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, nQ.jsx)(CQ.g, {
              className: "AccountSettingsMemberCoresAction",
              to: Ua.h,
              analyticsClick: {
                id: "settings.member_cores",
                value: "mine"
              },
              onClick: vZ.d,
              children: QZ("memberCores:title")
            })
          })]
        })]
      }) : null
    }
    var Fa = QZ(3012),
      Ta = QZ(39663),
      Ra = QZ(39671);

    function ma() {
      TQ.NotificationProvider.showCustomPopup({
        body: ZZ => (0, nQ.jsx)(Ra.c, {
          initialCode: null,
          onSpend: () => {
            ZZ(), (0, Ia.t)({
              mode: "self",
              source: "giftCardRedeem"
            })
          }
        }),
        middleScreenPopupClassName: "GiftCardRedeemPopup",
        ignoreBackgroundPress: !0,
        unlockPointerKey: "GiftCardRedeemPopup"
      })
    }

    function la() {
      const {
        t: ZZ
      } = (0, NZ.J)();
      return (0, Ta.d)() ? (0, nQ.jsxs)("div", {
        className: "SettingBox",
        children: [(0, nQ.jsx)("div", {
          className: "AccountSettingsLabel",
          children: ZZ("giftCardRedeem:settingsLabel")
        }), (0, nQ.jsx)(Fa.b, {
          onClick: ma,
          children: ZZ("giftCardRedeem:link")
        })]
      }) : null
    }
    var xa = QZ(5749),
      wa = QZ(1552),
      ja = QZ(7652),
      Ba = QZ(1149),
      Zs = QZ(1743),
      fs = QZ(3040),
      Qs = QZ(4740);
    const as = {
      appStore: {
        name: ha.q.appStore,
        ...zZ.tc.appStore
      },
      googlePlay: {
        name: ha.q.googlePlay,
        ...zZ.tc.googlePlay
      },
      discord: {
        name: ha.q.discord,
        ...zZ.tc.discord
      }
    };

    function ss(ZZ) {
      let {
        warnings: fZ,
        subscriptions: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, NZ.J)();
      return (0, nQ.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [fZ.map((ZZ => (0, nQ.jsx)("div", {
          className: "DeleteAccountSubtitleWarning",
          children: aZ(ZZ)
        }, ZZ))), null === QZ && (0, nQ.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: aZ("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== QZ && QZ.length > 0 && (0, nQ.jsxs)(nQ.Fragment, {
          children: [(0, nQ.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: aZ("auth:deleteAccountStoreSubscriptions")
          }), (0, nQ.jsx)(Qs.e, {
            className: "DeleteAccountSubtitleLinks",
            links: QZ.map((ZZ => {
              let {
                store: fZ,
                managementUrl: QZ
              } = ZZ;
              return {
                ...as[fZ],
                url: QZ
              }
            }))
          })]
        })]
      })
    }

    function Gs(ZZ) {
      let {
        deletion: fZ
      } = ZZ;
      const {
        t: QZ,
        selectedLanguage: aZ
      } = (0, NZ.J)(), sZ = ZZ => null === ZZ ? "" : (0, NZ.i)(aZ.code, fZ.message, ZZ, {
        dateStyle: "medium"
      });
      return (0, nQ.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [QZ(fZ.message, {
          date: sZ(fZ.erasesAt),
          until: sZ(fZ.keptUntil),
          reviewDate: sZ(fZ.reviewAt)
        }), (0, nQ.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: QZ("auth:accountDeletionFooter")
        })]
      })
    }
    var ps = QZ(7708);

    function ys() {
      const {
        userContext: ZZ,
        isUserContextUpdating: fZ
      } = (0, GZ.d)(), {
        t: QZ
      } = (0, NZ.J)(), [sZ, pZ] = (0, aZ.useState)(!1), [yZ, gZ] = (0, aZ.useState)(null), [IZ, CZ] = (0, aZ.useState)(null), vZ = (0, fs.b)(), uZ = fZ || sZ, qZ = sZ || fZ && (null === IZ || void 0 === IZ ? void 0 : IZ.account) === ZZ.whamm;
      return (0, nQ.jsxs)("div", {
        className: "AccountSettingsDeleteAccount",
        children: [(0, nQ.jsxs)(Fa.b, {
          onClick: async function() {
            if (!sZ) {
              pZ(!0);
              try {
                const fZ = await async function() {
                  const [fZ, aZ] = await Promise.all([(0, ha.d)(), Ns(ZZ)]);
                  if (!vZ.current) return wa.d.ok();
                  const sZ = (0, LQ.e)(ZZ.getPlayerName(), !rZ.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await TQ.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: sZ
                        }
                      },
                      subtitle: (0, nQ.jsx)(ss, {
                        warnings: rs(ZZ.hasLogin(), aZ),
                        subscriptions: fZ
                      }),
                      confirmText: "auth:deleteAccount",
                      tone: "destructive",
                      typedConfirm: aZ ? QZ("auth:deleteAccountTypedConfirm", {
                        playerName: sZ
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return wa.d.ok();
                  const GZ = await (0, pf.postJsonWithMetricsCookiesAndJsonResponse)(`${Gf.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: KZ.e.get("gameState")
                  }, {
                    retries: 3
                  }, ZZ.getMetricsCookies());
                  if (GZ.error) return wa.d.error(GZ.error);
                  const {
                    deletion: pZ
                  } = GZ;
                  return await TQ.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, nQ.jsx)(Gs, {
                      deletion: pZ
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, oZ.isDiscordClient)() && (0, Zs.q)("User deleted their account"), ps.b.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), CZ({
                    account: ZZ.whamm
                  }), (0, ja.g)(ZZ.whamm, {
                    keepStoredGuest: !0
                  }), wa.d.ok()
                }(), aZ = fZ.isError() ? fZ.asError().message : null;
                gZ(aZ)
              } catch (fZ) {
                console.error("Failed to delete account:", fZ), gZ(QZ("auth:genericDeleteAccountError"))
              }
              pZ(!1)
            }
          },
          className: "AccountSettingsDeleteAccountLink",
          disabled: uZ,
          children: [QZ("auth:deleteAccount"), qZ ? (0, nQ.jsx)("span", {
            className: "DeletingAccountLoader",
            children: (0, nQ.jsx)(qQ.d, {})
          }) : (0, nQ.jsx)(KQ.d, {
            name: "arrow-up-right-from-square"
          })]
        }), yZ && (0, nQ.jsx)("div", {
          className: "DeleteAccountError",
          children: yZ
        })]
      })
    }

    function rs(ZZ, fZ) {
      const QZ = ZZ ? ["auth:deleteAccountPromptWarning"] : [fZ ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"];
      return (0, oZ.isDiscordClient)() ? [...QZ, "auth:discordActivityKickWarning"] : QZ
    }
    async function Ns(ZZ) {
      try {
        const {
          accountCreatedAt: fZ
        } = await (0, Ba.i)(PQ.c.getPlayerProfile(ZZ, {
          lowerCaseName: ZZ.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== fZ && Date.now() - fZ >= 7 * UQ.e
      } catch (fZ) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", fZ), !0
      }
    }
    var gs = QZ(5837),
      Is = QZ(7009),
      Cs = QZ(7006);

    function Ks() {
      const {
        t: ZZ
      } = (0, NZ.J)(), {
        blockNonFriends: fZ
      } = (0, KZ.p)(["blockNonFriends"]), {
        userContext: QZ
      } = (0, GZ.d)(), [sZ, pZ] = (0, aZ.useState)(!1), [yZ, rZ] = (0, aZ.useState)(!1);
      return (0, nQ.jsx)(zQ.b, {
        label: ZZ("settingsMenu:blockNonFriends"),
        circleInfoText: ZZ("settingsMenu:blockNonFriendsInfo"),
        note: yZ ? ZZ("settingsMenu:blockNonFriendsFailed") : void 0,
        checked: fZ,
        disabled: sZ,
        onClick: ZZ => {
          (0, iZ.reportAnalyticsClick)({
            id: "social.block_non_friends",
            value: ZZ ? "on" : "off"
          }), pZ(!0), rZ(!1), PQ.c.setBlockNonFriends(QZ, ZZ).then((() => {
            KZ.e.set({
              blockNonFriends: ZZ
            })
          })).catch((ZZ => {
            console.error("[BlockNonFriendsCheckbox] Failed to change blocking non-friends", ZZ), rZ(!0)
          })).finally((() => {
            pZ(!1)
          }))
        }
      })
    }

    function vs() {
      const {
        t: ZZ
      } = (0, NZ.J)(), {
        data: fZ,
        failed: QZ
      } = (0, ua.i)(gs.e, !0), aZ = null === fZ ? null : (0, gs.h)(fZ);
      return (0, nQ.jsxs)(nQ.Fragment, {
        children: [(0, nQ.jsx)(Ks, {}), (0, nQ.jsxs)("div", {
          className: "SettingBox BlockedAndIgnoredPlayers",
          children: [(0, nQ.jsx)("div", {
            className: "AccountSettingsLabel",
            children: ZZ("settingsMenu:blockedAndIgnoredPlayers")
          }), null === aZ && !QZ && (0, nQ.jsx)(qQ.d, {}), null === aZ && QZ && (0, nQ.jsxs)("div", {
            className: "BlockedAndIgnoredPlayersError",
            children: [ZZ("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, nQ.jsx)(CQ.d, {
              className: "SmallTextLight",
              onClick: () => {
                gs.e.refresh()
              },
              children: ZZ("general:tryAgain")
            })]
          }), 0 === (null === aZ || void 0 === aZ ? void 0 : aZ.length) && (0, nQ.jsx)("div", {
            className: "BlockedAndIgnoredPlayersEmpty",
            children: ZZ("settingsMenu:noBlockedOrIgnoredPlayers")
          }), null !== aZ && aZ.length > 0 && (0, nQ.jsx)("ul", {
            className: "BlockedAndIgnoredPlayersList",
            children: aZ.map((fZ => {
              let {
                name: QZ,
                exclusion: aZ
              } = fZ;
              const sZ = Cs.h[aZ];
              return (0, nQ.jsxs)("li", {
                className: "BlockedAndIgnoredPlayer",
                children: [(0, nQ.jsx)("div", {
                  className: "BlockedAndIgnoredPlayerName",
                  children: QZ
                }), (0, nQ.jsx)(CQ.g, {
                  className: "SmallTextLight",
                  onClick: () => {
                    (0, Is.g)(sZ, QZ, {
                      chatMessage: null
                    })
                  },
                  children: ZZ(Cs.j[sZ].text)
                })]
              }, QZ)
            }))
          })]
        })]
      })
    }
    const us = (0, aZ.memo)((function(ZZ) {
      var fZ;
      let {
        inGame: QZ
      } = ZZ;
      const {
        t: sZ,
        selectedLanguage: pZ
      } = (0, NZ.J)(), {
        hideSocialLocationFrom: yZ
      } = (0, KZ.p)(["hideSocialLocationFrom"]), gZ = (0, Ka.usePurchasesAllowed)(), IZ = (0, xa.k)();
      (0, sa.i)();
      const CZ = (0, cQ.b)(),
        {
          userContext: vZ,
          isUserContextUpdating: uZ
        } = (0, GZ.d)();
      (0, EQ.i)();
      const qZ = (0, UQ.cc)((0, NZ.r)(pZ.code, "general:timeLeft"), vZ.superRankInfo),
        zZ = null === (fZ = na(!0)) || void 0 === fZ ? void 0 : fZ.text,
        hZ = Date.now(),
        oZ = (0, DQ.k)(hZ),
        nZ = (0, VQ.u)(hZ),
        JZ = (0, DQ.h)(hZ),
        cZ = (0, VQ.l)(oZ.id),
        {
          purchasing: bZ,
          error: AZ,
          purchase: WZ
        } = (0, WQ.d)(SQ.e),
        SZ = JZ && (0, nQ.jsxs)(CQ.k, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, Ca.e)({
              productId: nZ.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, nQ.jsx)(VQ.g, {}), sZ(cZ.giftKey)]
        }),
        LZ = (0, VQ.h)(vZ.getPlayerRanks(), hZ),
        eZ = (0, VQ.p)(vZ.superRankInfo, hZ),
        MZ = function() {
          var ZZ;
          return (0, Za.b)(Ff.lb, (null !== (ZZ = (0, Qa.f)()) && void 0 !== ZZ ? ZZ : fa.i).settingsLine)
        }(),
        XZ = (0, aa.e)(null !== eZ && void 0 !== eZ ? eZ : hZ, "superRankEnds:settingsLine"),
        dZ = oZ.id !== kQ.q.id || (0, UQ.rc)(vZ.superRankInfo),
        EZ = dZ && !LZ && (0, UQ.rc)(vZ.superRankInfo) ? vZ.superRankInfo : null,
        tZ = qZ ? sZ("general:timeLeft", {
          time: qZ
        }) : !(dZ && gZ) && zZ,
        [HZ, PZ] = (0, aZ.useState)(!1),
        UZ = (0, aZ.useRef)(null);
      (0, bQ.b)(UZ, QZ);
      const kZ = (0, tQ.e)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        VZ = vZ !== pf.NULL_USER_CONTEXT && !vZ.isLoggedIn() && 0 !== (null === kZ || void 0 === kZ ? void 0 : kZ.length),
        [DZ, YZ] = (0, aZ.useState)([]),
        [OZ, FZ] = (0, aZ.useState)(!1),
        TZ = vZ.playerHasRank("youtuber"),
        RZ = (0, aZ.useCallback)((() => PQ.c.getPlayerProfile(vZ, {
          lowerCaseName: vZ.getPlayerName().toLowerCase()
        }).then((ZZ => {
          YZ(ZZ.socialLinks)
        })).catch((ZZ => {
          console.error("Failed to refresh social links", ZZ)
        }))), [vZ]);
      (0, aZ.useEffect)((() => {
        const ZZ = setInterval(CZ, 1e3);
        return () => {
          clearInterval(ZZ)
        }
      }), [CZ]), (0, aZ.useEffect)((() => {
        if (!TZ || uZ) return;
        let ZZ = !1;
        return FZ(!0), YZ([]), PQ.c.getPlayerProfile(vZ, {
          lowerCaseName: vZ.getPlayerName().toLowerCase()
        }).then((fZ => {
          ZZ || YZ(fZ.socialLinks)
        })).catch((ZZ => {
          console.error("Failed to load social links", ZZ)
        })).finally((() => {
          ZZ || FZ(!1)
        })), () => {
          ZZ = !0
        }
      }), [TZ, uZ, vZ]);
      const mZ = (0, nQ.jsxs)("div", {
        className: "AccountSettingsLabel AccountSettingsNameLabel",
        children: [sZ("homePage:discordNamePopupTitle"), (0, nQ.jsxs)(MQ.LinkPreserveSearch, {
          className: "AccountSettingsViewProfile",
          to: (0, eQ.i)({
            name: vZ.getPlayerName()
          }),
          showPress: !0,
          ...(0, EQ.f)(vZ, {
            closeMenus: !QZ,
            plainClicksOnly: !0
          }),
          children: [(0, nQ.jsx)(KQ.d, {
            name: "arrow-up-right-from-square"
          }), " ", sZ(QZ ? "profileCard:viewProfileLeavesGame" : "profileCard:viewProfile")]
        })]
      });
      return (0, nQ.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [QZ && (0, nQ.jsx)(Sa.d, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: sZ("settingsMenu:accountSettingsInGameWarning")
        }), QZ && (0, nQ.jsxs)("div", {
          className: "SettingBox AccountSettingsInGameProfile SmallTextLight",
          children: [mZ, (0, nQ.jsx)(dQ, {})]
        }), (0, nQ.jsxs)("div", {
          ref: UZ,
          className: Aa()("AccountSettingsLockable", {
            AccountSettingsLocked: QZ
          }),
          "data-pad-ignore": QZ || void 0,
          children: [!QZ && (0, nQ.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [mZ, (0, nQ.jsx)(HQ.c, {})]
          }), (0, nQ.jsx)(zQ.b, {
            label: (() => {
              if ((0, OQ.l)(yZ)) {
                const ZZ = (0, NZ.r)(pZ.code, "general:timeLeft"),
                  fZ = (0, UQ.W)(ZZ, Date.now(), yZ + OQ.i);
                return `${sZ("settingsMenu:hideSocialLocation")} (${sZ("general:timeLeft",{time:fZ})})`
              }
              return sZ("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const ZZ = !(0, OQ.l)(yZ);
              (0, iZ.reportAnalyticsClick)({
                id: "social.hide_location",
                value: ZZ ? "on" : "off"
              }), PZ(!0), PQ.c.setHideSocialLocation(vZ, ZZ).then((() => {
                KZ.e.set({
                  hideSocialLocationFrom: ZZ ? Date.now() : null
                })
              })).finally((() => {
                PZ(!1)
              }))
            },
            checked: (0, OQ.l)(yZ),
            disabled: HZ
          }), TZ && (0, nQ.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, nQ.jsx)("div", {
              className: "AccountSettingsLabel",
              children: sZ("settingsMenu:socialLinks")
            }), OZ && (0, nQ.jsx)(qQ.d, {}), !OZ && (0, nQ.jsx)(La.b, {
              socialLinks: DZ,
              editable: !0,
              userContext: vZ,
              onLinksUpdated: RZ
            })]
          }), !QZ && (0, nQ.jsxs)("div", {
            className: "SettingBox",
            children: [(0, nQ.jsx)("div", {
              className: "AccountSettingsLabel",
              children: sZ(VZ ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, nQ.jsx)(iQ.c, {
              showProgressUpdateMessage: !0,
              withLostAccountLink: !0
            }), (0, AQ.g)(vZ) && (0, nQ.jsxs)(nQ.Fragment, {
              children: [(0, nQ.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, nQ.jsx)(AQ.e, {
                className: "AccountSettingsSignedInButton"
              })]
            }), (0, nQ.jsx)(ys, {})]
          }), QZ && (0, nQ.jsx)(ys, {}), null !== EZ && (0, nQ.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, nQ.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, nQ.jsx)(VQ.d, {
                tierId: EZ.tier
              })
            }), (0, nQ.jsx)(Na, {})]
          }), !LZ && gZ && (0, nQ.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, nQ.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, nQ.jsx)(VQ.d, {
                tierId: oZ.id
              })
            }), null !== eZ && (0, nQ.jsx)(YQ.b, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: eZ,
              timeLeft: MZ ? XZ : void 0
            }), (0, nQ.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, nQ.jsxs)(CQ.k, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, Ia.t)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, nQ.jsx)(VQ.g, {}), sZ(null !== eZ ? "store:upgradeToHyperRank" : cZ.getKey)]
              }), null !== eZ && (0, nQ.jsx)(BQ, {
                className: "AccountSettingsHyperRankProlong"
              }), SZ]
            }), (0, nQ.jsx)(xa.c, {
              ...IZ
            })]
          }), LZ && (0, nQ.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, nQ.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, nQ.jsx)(VQ.d, {
                tierId: oZ.id
              }), tZ && (0, nQ.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", tZ, ")"]
              })]
            }), dZ && (0, nQ.jsx)(Na, {}), gZ && JZ && (0, nQ.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, UQ.rc)(vZ.superRankInfo) && (0, nQ.jsx)(Wa, {
                subscribable: oZ.id === kQ.d.id,
                days: nZ.product.days,
                price: nZ.price,
                buying: bZ,
                onBuyDays: () => {
                  WZ(nZ.id, "accountSettings")
                }
              }), SZ]
            }), AZ && (0, nQ.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: sZ(AZ)
            }), (0, nQ.jsx)(xa.c, {
              ...IZ
            })]
          }), (0, nQ.jsx)(ga.c, {
            className: "SettingBox",
            labelClassName: "AccountSettingsLabel"
          }), (0, nQ.jsx)(Ya, {}), (0, nQ.jsx)(la, {}), (0, nQ.jsx)(Xa, {}), rZ.featureFlags.useSocialFeatures && (0, nQ.jsx)(vs, {})]
        })]
      })
    }));
    var qs = QZ(39692),
      zs = QZ(5697),
      hs = QZ(39699),
      os = QZ(2696),
      ns = QZ(13548),
      cs = QZ(39701);

    function bs() {
      const {
        t: ZZ
      } = (0, NZ.J)();
      return (0, os.i)("localPlayerAlive") ? (0, nQ.jsx)(ns.e, {
        icon: "camera-alt",
        title: ZZ("screenshotMode:title"),
        sub: ZZ("screenshotMode:entrySub"),
        onClick: cs.e
      }) : null
    }
    var As = QZ(39711),
      Ws = QZ(39716);
    const Ss = [.8, .9, 1, 1.1, 1.25];

    function Ls(ZZ, fZ) {
      if (null !== ZZ && "site" !== ZZ) return fZ("disableChat" === ZZ ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
    }
    const es = (0, aZ.memo)((function(ZZ) {
      let {
        inGame: fZ
      } = ZZ;
      const {
        t: QZ,
        selectedLanguage: aZ
      } = (0, NZ.J)(), {
        clientEscMenuOptions: sZ,
        showDebugOverlay: GZ,
        isTouchScreen: pZ
      } = (0, KZ.p)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), gZ = (0, yZ.i)("hideCoordinates"), IZ = (0, hs.h)(), CZ = (0, Ws.f)(sZ, pZ);
      let vZ = "settingsMenu:showCoordinates",
        uZ = "settingsMenu:showChunkCoordinates";

      function qZ(ZZ) {
        const fZ = new Intl.DisplayNames([ZZ], {
          type: "language"
        }).of(ZZ);
        return fZ.charAt(0).toUpperCase() + fZ.slice(1)
      }
      return gZ && (vZ = "settingsMenu:showCoordinatesHidden", uZ = "settingsMenu:showChunkCoordinatesHidden"), (0, nQ.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [fZ && rZ.featureFlags.canUseInviteLinks && (0, nQ.jsxs)("div", {
          className: "SettingBox",
          children: [(0, nQ.jsx)("div", {
            className: "SettingsMenuInviteHeader",
            children: QZ("settingsMenu:inviteLink")
          }), (0, nQ.jsx)(qs.f, {})]
        }), (0, nQ.jsxs)("div", {
          className: "SettingBox",
          children: [(0, nQ.jsx)("div", {
            className: "SliderText SettingsMenuLanguageLabel",
            children: QZ("settingsMenu:language")
          }), (0, nQ.jsx)(zs.c, {
            options: Object.entries(NZ.n).map((ZZ => {
              let [fZ, QZ] = ZZ;
              return {
                label: (0, nQ.jsxs)("div", {
                  className: "SettingsMenuLanguageOption",
                  children: [(0, nQ.jsx)("img", {
                    src: QZ.flagImg,
                    alt: "flag"
                  }), (0, nQ.jsxs)("span", {
                    children: [qZ(fZ), " ", (0, nQ.jsxs)("span", {
                      className: "SettingsMenuLanguageOptionCode",
                      children: ["(", fZ, ")"]
                    })]
                  })]
                }),
                value: fZ
              }
            })),
            value: aZ.code,
            onChange: ZZ => {
              of.f.get().setCurrentLanguage(ZZ.value)
            }
          })]
        }), (0, nQ.jsx)(zQ.f, {
          label: QZ("settingsMenu:uiSize"),
          options: Ss.map((ZZ => ({
            value: String(ZZ),
            label: `${Math.round(100*ZZ)}%`
          }))),
          value: String(sZ.uiSize),
          onChange: ZZ => {
            KZ.e.setClientEscMenuOptions({
              uiSize: Number(ZZ)
            })
          },
          circleInfoText: QZ("settingsMenu:uiSizeInfo")
        }), fZ && pZ && (0, As.d)() && (0, nQ.jsx)(bs, {}), !(0, rZ.isMobileApp)() && (0, Hf.i)() && rZ.featureFlags.useForceRotateForceFullscreenOverlay && (0, nQ.jsx)(zQ.b, {
          label: QZ("settingsMenu:disableFullscreenMode"),
          checked: sZ.disableFullscreen,
          onClick: ZZ => {
            KZ.e.setClientEscMenuOptions({
              disableFullscreen: ZZ
            })
          }
        }), (0, nQ.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, nQ.jsx)(zQ.b, {
            label: QZ(vZ),
            checked: sZ.showCoordinates,
            onClick: ZZ => {
              KZ.e.setClientEscMenuOptions({
                showCoordinates: ZZ
              })
            },
            disabled: gZ
          }), (0, nQ.jsx)(zQ.b, {
            label: QZ(uZ),
            checked: sZ.showChunkCoordinates,
            onClick: ZZ => {
              KZ.e.setClientEscMenuOptions({
                showChunkCoordinates: ZZ
              })
            },
            disabled: gZ
          }), (0, nQ.jsx)(zQ.b, {
            label: QZ("settingsMenu:showFps"),
            checked: sZ.showFPS,
            onClick: ZZ => {
              KZ.e.setClientEscMenuOptions({
                showFPS: ZZ
              })
            }
          }), sZ.experimentalNewHud && (0, nQ.jsx)(zQ.f, {
            label: QZ("hudInfo:position"),
            options: zZ.Kb.filter((ZZ => (0, Ws.d)(ZZ, pZ))).map((ZZ => ({
              value: ZZ,
              label: QZ(`hudInfo:${ZZ}`)
            }))),
            value: CZ,
            onChange: ZZ => {
              !async function(ZZ) {
                if ("topRight" === ZZ) {
                  const ZZ = TQ.NotificationProvider.showPromptPopup({
                    title: "hudInfo:topRightPopupTitle",
                    subtitle: "hudInfo:topRightNote",
                    confirmText: "hudInfo:topRightPopupConfirm",
                    confirmTooltip: "",
                    cancelText: "general:cancel",
                    cancelTooltip: "",
                    unlockPointerKey: "hudInfoTopRightPopup"
                  });
                  if (!0 !== await ZZ.getResult()) return
                }
                KZ.e.setClientEscMenuOptions({
                  hudInfoPosition: ZZ
                })
              }(ZZ)
            },
            circleInfoText: QZ("hudInfo:positionInfo"),
            note: "topRight" === CZ ? QZ("hudInfo:topRightNote") : void 0
          }), "site" !== IZ && (0, nQ.jsx)(zQ.b, {
            label: QZ("settingsMenu:showChat"),
            checked: null === IZ && sZ.showChat,
            onClick: ZZ => {
              KZ.e.setClientEscMenuOptions({
                showChat: ZZ
              })
            },
            disabled: null !== IZ,
            note: Ls(IZ, QZ)
          }), (0, nQ.jsx)(zQ.b, {
            label: QZ("settingsMenu:showDebugOverlay"),
            checked: GZ,
            onClick: ZZ => {
              KZ.e.set({
                showDebugOverlay: ZZ
              })
            }
          }), (0, nQ.jsx)(zQ.b, {
            label: QZ("settingsMenu:showNewItemIndicator"),
            checked: sZ.showNewItemIndicator,
            onClick: ZZ => {
              KZ.e.setClientEscMenuOptions({
                showNewItemIndicator: ZZ
              })
            }
          }), (0, nQ.jsx)(zQ.b, {
            label: QZ("settingsMenu:showTeamSymbols"),
            checked: sZ.showTeamSymbols,
            onClick: ZZ => {
              KZ.e.setClientEscMenuOptions({
                showTeamSymbols: ZZ
              })
            },
            circleInfoText: QZ("settingsMenu:showTeamSymbolsInfo")
          })]
        }), (0, nQ.jsx)(zQ.b, {
          label: QZ("settingsMenu:legacyNavigationBar"),
          checked: sZ.legacyNavigationBar,
          onClick: ZZ => {
            KZ.e.setClientEscMenuOptions({
              legacyNavigationBar: ZZ
            })
          },
          circleInfoText: QZ("settingsMenu:legacyNavigationBarInfo")
        }), (0, nQ.jsx)(zQ.b, {
          label: QZ("newHud:setting"),
          checked: sZ.experimentalNewHud,
          onClick: ZZ => {
            KZ.e.setClientEscMenuOptions({
              experimentalNewHud: ZZ
            }), (0, iZ.reportAnalyticsClick)({
              id: "settings.new_hud",
              value: ZZ ? "on" : "off"
            })
          },
          circleInfoText: QZ("newHud:settingInfo")
        })]
      })
    }));

    function Ms(ZZ) {
      return `${Math.round(100*ZZ)}%`
    }
    const Xs = (0, aZ.memo)((function() {
      const {
        t: ZZ
      } = (0, NZ.J)(), {
        soundVolume: fZ,
        musicVolume: QZ,
        clientEscMenuOptions: aZ
      } = (0, KZ.p)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, nQ.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, nQ.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, nQ.jsx)(zQ.g, {
            name: ZZ("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: QZ,
            onChange: ZZ => {
              KZ.e.set({
                musicVolume: Math.round(100 * ZZ) / 100
              })
            },
            format: Ms
          }), (0, nQ.jsx)(zQ.g, {
            name: ZZ("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: fZ,
            onChange: ZZ => {
              KZ.e.set({
                soundVolume: Math.round(100 * ZZ) / 100
              })
            },
            format: Ms
          })]
        }), (0, nQ.jsx)(zQ.b, {
          label: ZZ("settingsMenu:showSoundDirections"),
          checked: aZ.showSoundDirections,
          onClick: ZZ => {
            KZ.e.setClientEscMenuOptions({
              showSoundDirections: ZZ
            })
          },
          circleInfoText: ZZ("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var ds = QZ(1119),
      Es = QZ(3251),
      ts = QZ(3240);
    const Hs = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function Ps() {
      const {
        t: ZZ
      } = (0, NZ.J)(), fZ = (0, fs.b)(), {
        mobilePushNotificationsCanAsk: QZ
      } = (0, KZ.p)(["mobilePushNotificationsCanAsk"]), [sZ, GZ] = (0, aZ.useState)(null), [pZ, yZ] = (0, aZ.useState)(!1), [rZ, gZ] = (0, aZ.useState)(null), [IZ, CZ] = (0, aZ.useState)(!1), vZ = (0, aZ.useCallback)((() => {
        (0, Es.c)().then((ZZ => {
          fZ.current && (GZ(ZZ), yZ(!1))
        })).catch((ZZ => {
          console.error("Failed to load push notification targets:", ZZ), fZ.current && yZ(!0)
        }))
      }), [fZ]), uZ = (0, aZ.useCallback)((() => {
        (0, ts.e)().then((ZZ => {
          fZ.current && gZ((() => ZZ))
        }))
      }), [fZ]);
      (0, aZ.useEffect)((() => {
        vZ()
      }), [vZ]), (0, aZ.useEffect)((() => {
        uZ()
      }), [uZ, QZ]), (0, qZ.i)(Es.j, vZ);
      const zZ = null === sZ ? [] : Object.keys(Hs).filter((ZZ => sZ[ZZ] > 0));
      return (0, nQ.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, nQ.jsx)("div", {
          className: "SliderText",
          children: ZZ("notificationSettings:pushNotifications")
        }), null === sZ && pZ && (0, nQ.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: ZZ("notificationSettings:pushTargetsLoadFailed")
        }), null !== sZ && 0 === zZ.length && (0, nQ.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: ZZ("notificationSettings:pushTargetsNone")
        }), zZ.length > 0 && (0, nQ.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: zZ.map((fZ => {
            var QZ;
            return (0, nQ.jsx)("li", {
              children: ZZ(Hs[fZ], {
                count: null !== (QZ = null === sZ || void 0 === sZ ? void 0 : sZ[fZ]) && void 0 !== QZ ? QZ : 0
              })
            }, fZ)
          }))
        }), null !== rZ && (0, nQ.jsx)(CQ.d, {
          className: "PushNotificationSettingsButton",
          loading: IZ,
          onClick: () => {
            CZ(!0), rZ().catch((ZZ => {
              console.error("Failed to turn on push notifications:", ZZ)
            })).finally((() => {
              fZ.current && (CZ(!1), uZ())
            }))
          },
          children: ZZ("notificationSettings:pushTurnOn")
        })]
      })
    }
    var Us = QZ(4901),
      ks = QZ(3223),
      Vs = QZ(2158);
    async function Ds() {
      return "dailyDropReminderAsked_" + (await pf.userContextManager.getCurrentUserContext()).whamm
    }

    function Ys(ZZ) {
      return async function(ZZ) {
        if (ZZ.remindersOn || (0, KZ.h)(KZ.e.get("gameState"))) return null;
        const fZ = await Ds();
        if (null !== AZ.j.getItem(fZ)) return null;
        const [QZ, aZ] = await Promise.all([(0, ts.e)().catch((ZZ => (console.error("Couldn't tell whether this device can take push notifications:", ZZ), null))), Os()]);
        if (null === QZ && !aZ) return null;
        if (null !== QZ && ((0, ks.e)() || (0, ts.h)())) return null;
        return {
          askedKey: fZ,
          requester: QZ
        }
      }(ZZ).catch((ZZ => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", ZZ), null)))
    }

    function Os() {
      return (0, Es.c)().then((ZZ => ZZ.app + ZZ.browser + ZZ.msnPlay > 0), (ZZ => (console.error("Couldn't tell where push notifications reach this account:", ZZ), !0)))
    }
    async function Fs(ZZ) {
      const fZ = (0, Us.v)({
          remindersOn: !0
        }),
        QZ = null === ZZ ? Promise.resolve() : ZZ(),
        [aZ, sZ] = await Promise.allSettled([fZ, QZ]);
      "rejected" === aZ.status && console.error("Failed to turn on Lucky Skin Block reminders:", aZ.reason), "rejected" === sZ.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", sZ.reason), "rejected" !== aZ.status && "rejected" !== sZ.status || Vs.k.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const Ts = {
        toastAndTray: {
          label: "notificationSettings:friendRequestsAll",
          info: "notificationSettings:friendRequestsAllInfo"
        },
        trayOnly: {
          label: "notificationSettings:friendRequestsQuiet",
          info: "notificationSettings:friendRequestsQuietInfo"
        },
        off: {
          label: "notificationSettings:friendRequestsOff",
          info: "notificationSettings:friendRequestsOffInfo"
        }
      },
      Rs = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function ms(ZZ) {
      let {
        setting: fZ,
        value: QZ
      } = ZZ;
      const {
        t: sZ
      } = (0, NZ.J)(), GZ = (0, fs.b)(), [pZ, yZ] = (0, aZ.useState)(null), [rZ, gZ] = (0, aZ.useState)(!1), [IZ, CZ] = (0, aZ.useState)(null);
      return (0, aZ.useEffect)((() => {
        "remindersOn" === fZ && (0, ts.e)().then((ZZ => {
          GZ.current && CZ((() => ZZ))
        }), (ZZ => {
          console.error("Couldn't tell whether this device can take push notifications:", ZZ)
        }))
      }), [fZ, GZ]), (0, nQ.jsx)(zQ.b, {
        className: Aa()({
          DailyDropSettingFailed: rZ
        }),
        label: sZ(Rs[fZ].label),
        checked: null !== pZ && void 0 !== pZ ? pZ : QZ,
        note: rZ ? sZ("dailyDrop:settingFailed") : void 0,
        onClick: ZZ => {
          null === pZ && (yZ(ZZ), gZ(!1), ZZ && null !== IZ && IZ().catch((ZZ => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", ZZ)
          })), (0, Us.t)("daily_drop.setting", `${Rs[fZ].reportAs}_${ZZ?"on":"off"}`), "remindersOn" === fZ && Ds().then((ZZ => {
            AZ.j.setItem(ZZ, !0)
          }), (ZZ => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", ZZ)
          })), (0, Us.v)("hidden" === fZ ? {
            hidden: ZZ
          } : {
            remindersOn: ZZ
          }).catch((ZZ => {
            console.error(`Failed to save the Lucky Skin Block's ${fZ} setting:`, ZZ), GZ.current && gZ(!0)
          })).finally((() => {
            GZ.current && yZ(null)
          })))
        }
      })
    }
    const ls = (0, aZ.memo)((function() {
      const {
        t: ZZ
      } = (0, NZ.J)(), {
        clientEscMenuOptions: fZ
      } = (0, KZ.p)(["clientEscMenuOptions"]), {
        userContext: QZ
      } = (0, GZ.d)(), aZ = QZ.dailyDrop;
      return (0, nQ.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [rZ.featureFlags.useSocialFeatures && (0, nQ.jsx)(zQ.f, {
          label: ZZ("notificationSettings:friendRequests"),
          options: ds.c.map((fZ => ({
            value: fZ,
            label: ZZ(Ts[fZ].label)
          }))),
          value: fZ.friendRequestNotifications,
          onChange: ZZ => {
            KZ.e.setClientEscMenuOptions({
              friendRequestNotifications: ZZ
            })
          },
          circleInfoText: (0, nQ.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: ds.c.map((fZ => (0, nQ.jsxs)("div", {
              children: [(0, nQ.jsx)("b", {
                children: ZZ(Ts[fZ].label)
              }), ": ", ZZ(Ts[fZ].info)]
            }, fZ)))
          })
        }), rZ.featureFlags.useSocialFeatures && (0, nQ.jsx)(zQ.b, {
          label: ZZ("settingsMenu:showFriendOnlineToasts"),
          checked: fZ.showFriendOnlineToasts,
          onClick: ZZ => {
            KZ.e.setClientEscMenuOptions({
              showFriendOnlineToasts: ZZ
            })
          }
        }), null !== aZ && (0, nQ.jsxs)(nQ.Fragment, {
          children: [(0, nQ.jsx)(ms, {
            setting: "remindersOn",
            value: aZ.remindersOn
          }), (0, nQ.jsx)(ms, {
            setting: "hidden",
            value: aZ.hidden
          })]
        }), (0, nQ.jsx)(Ps, {})]
      })
    }));
    var xs = QZ(913),
      ws = QZ(1018),
      Bs = QZ(1071),
      ZG = QZ(10897),
      fG = QZ(6240),
      QG = QZ(23),
      aG = QZ(1158),
      sG = QZ(1184),
      GG = QZ(1167);

    function pG() {
      const {
        t: ZZ
      } = (0, NZ.J)(), {
        clientEscMenuOptions: fZ
      } = (0, KZ.p)(["clientEscMenuOptions"]), QZ = (0, GG.o)(aG.l), sZ = (0, aZ.useRef)({
        landscape: !1,
        portrait: !1
      });
      sZ.current.landscape ||= (0, sG.e)(), sZ.current.portrait ||= (0, sG.g)();
      const GZ = function(ZZ, fZ, QZ) {
        return ZZ ? fZ ? ["portrait", "landscape"] : ["portrait"] : QZ ? ["landscape", "portrait"] : ["landscape"]
      }(QZ, sZ.current.landscape, sZ.current.portrait);
      return (0, nQ.jsx)(nQ.Fragment, {
        children: GZ.map((QZ => {
          const aZ = function(ZZ) {
              return "portrait" === ZZ ? "cameraFOVPortrait" : "cameraFOV"
            }(QZ),
            sZ = "portrait" === QZ || GZ.length > 1,
            pZ = ZZ("portrait" === QZ ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, nQ.jsx)(zQ.g, {
            name: sZ ? `${ZZ("settingsMenu:fieldOfView")} (${pZ})` : ZZ("settingsMenu:fieldOfView"),
            min: aG.h,
            max: aG.g,
            step: 1,
            initValue: fZ[aZ],
            onChange: ZZ => {
              KZ.e.setClientEscMenuOptions("cameraFOVPortrait" === aZ ? {
                cameraFOVPortrait: ZZ
              } : {
                cameraFOV: ZZ
              })
            }
          }, QZ)
        }))
      })
    }
    var yG = QZ(7401),
      rG = QZ(39718);

    function NG() {
      var ZZ;
      const {
        t: fZ
      } = (0, NZ.J)(), {
        clientEscMenuOptions: QZ
      } = (0, KZ.p)(["clientEscMenuOptions"]), [sZ, GZ] = (0, aZ.useState)(!1), [pZ, yZ] = (0, aZ.useState)(!1), rZ = () => {
        GZ((0, rG.A)()), yZ((0, yG.f)("pixelScale"))
      };
      (0, aZ.useEffect)((() => (rZ(), (0, rG.H)(rZ))), []), (0, qZ.i)("appManagerUpdated|clientEscMenuOptions", rZ);
      const gZ = QZ.pixelSmoothing && (pZ || sZ) ? (0, nQ.jsx)(gG, {
        on: !pZ
      }) : null;
      return (0, nQ.jsx)(zQ.g, {
        name: fZ("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (ZZ = QZ.pixelScale) && void 0 !== ZZ ? ZZ : 1,
        onChange: ZZ => {
          const fZ = ZZ !== KZ.e.get("clientEscMenuOptions").pixelScale || (0, rG.z)();
          fZ && (0, yG.g)("pixelScale"), KZ.e.setClientEscMenuOptions({
            pixelScale: ZZ
          }), fZ && (0, rG.g)()
        },
        circleInfoText: fZ("settingsMenu:pixelScaleInfo"),
        note: sZ ? fZ("settingsMenu:pixelScaleLowered") : void 0,
        format: ZZ => `${ZZ}x`,
        labelAction: gZ
      })
    }

    function gG(ZZ) {
      let {
        on: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, NZ.J)();
      return (0, nQ.jsx)(CQ.U, {
        ariaLabel: QZ("settingsMenu:pixelScaleAutoLabel"),
        active: fZ,
        pressed: fZ,
        onClick: () => {
          fZ ? (0, yG.g)("pixelScale") : ((0, yG.d)("pixelScale"), KZ.e.setClientEscMenuOptions({
            pixelScale: (0, rZ.getDeviceDefaultPixelScale)()
          })), (0, rG.g)()
        },
        children: QZ("settingsMenu:pixelScaleAuto")
      })
    }
    var IG = QZ(39735),
      CG = QZ(39738),
      KG = QZ(39740);

    function vG(ZZ) {
      var fZ, sZ, GZ;
      let {
        minChunkAddDist: pZ,
        getValue: gZ,
        onChange: IZ,
        setApplySettingsCallback: CZ
      } = ZZ;
      const {
        t: vZ
      } = (0, NZ.J)(), {
        clientEscMenuOptions: uZ
      } = (0, KZ.p)(["clientEscMenuOptions", "showDistantNametags"]), [, oZ] = (0, aZ.useReducer)((ZZ => ZZ + 1), 0);
      (0, qZ.i)("updatedChunkLoadDist", oZ);
      const JZ = (0, aZ.useRef)(uZ.antiAliasing),
        cZ = (0, aZ.useRef)(uZ.useWebGpu),
        [bZ, WZ] = (0, aZ.useState)(null),
        [SZ, LZ] = (0, aZ.useState)(!1),
        [eZ, MZ] = (0, aZ.useState)((() => (0, fG.f)(rZ.featureFlags.settings.canUseShaderPacks))),
        [EZ] = (0, aZ.useState)((() => KZ.e.isWebGpuDefaultOff())),
        [tZ] = (0, aZ.useState)(ws.k),
        [iZ] = (0, aZ.useState)(Bs.i),
        [HZ] = (0, aZ.useState)((() => !0 === AZ.j.getItem(zZ.Kc)));
      (0, aZ.useEffect)((() => {
        let ZZ = !1;
        return (0, rZ.hasUsableWebGpuAdapter)().then((async fZ => {
          const QZ = !fZ && await (0, KG.g)();
          ZZ || (WZ(fZ || QZ), LZ(QZ))
        })), (0, fG.i)(rZ.featureFlags.settings.canUseShaderPacks) && (0, ZG.c)().then((async fZ => {
          const aZ = null !== fZ && await async function(ZZ) {
            const [{
              isShaderPackActive: fZ
            }, {
              loadPageShaderPackCompiler: aZ
            }] = await Promise.all([QZ.e(206).then((() => QZ(10893))), Promise.all([QZ.e(105), QZ.e(202), QZ.e(205)]).then((() => QZ(10843)))]);
            return fZ(ZZ, await aZ())
          }(fZ);
          ZZ || MZ(aZ)
        })), () => {
          ZZ = !0
        }
      }), []);
      const PZ = (!(eZ && !HZ) || !SZ) && bZ,
        UZ = function(ZZ, fZ, QZ, aZ, sZ, GZ) {
          return GZ ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : function(ZZ, fZ) {
            return ZZ && !fZ
          }(QZ, aZ) && !0 === fZ ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== fZ ? "settingsMenu:newWebGpu" : sZ ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: ZZ && !1 !== fZ,
            disabled: !0 !== fZ
          }
        }(uZ.useWebGpu, PZ, eZ, EZ, tZ, iZ),
        kZ = (0, yZ.i)("lightingOverride"),
        VZ = !(0, hZ.I)(kZ);
      let DZ = "settingsMenu:enableLighting";
      VZ && (DZ = kZ ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const YZ = ZZ => {
          var fZ, QZ;
          const aZ = null !== (fZ = ZZ.antiAliasing) && void 0 !== fZ ? fZ : uZ.antiAliasing,
            sZ = null !== (QZ = ZZ.useWebGpu) && void 0 !== QZ ? QZ : uZ.useWebGpu,
            GZ = aZ !== JZ.current || sZ !== cZ.current;
          CZ(GZ ? zQ.i : null)
        },
        OZ = (0, yZ.i)("fogChunkDistanceOverride"),
        FZ = (0, yZ.i)("fogBlockDistanceOverride"),
        TZ = !(0, hZ.I)(OZ) || !(0, hZ.I)(FZ),
        RZ = TZ ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [mZ, lZ] = (0, nZ.d)(pZ),
        [xZ, wZ] = (0, CG.c)(pZ),
        jZ = vZ("settingsMenu:chunkLoadDistanceDeviceLimit"),
        BZ = Math.min(null !== (fZ = gZ("chunkHorizAddDist")) && void 0 !== fZ ? fZ : pZ[0], xZ),
        [Zf] = (0, aZ.useState)((() => XZ("chunkHorizAddDist"))),
        [ff] = (0, aZ.useState)((() => XZ("chunkVertAddDist"))),
        Qf = !TZ && function(ZZ, fZ) {
          return !0 === ZZ.showFog && ZZ.fogChunkDistance > fZ
        }(uZ, BZ);
      return (0, nQ.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, nQ.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, nQ.jsx)(zQ.g, {
            name: vZ("settingsMenu:horizontalChunkLoadDistance"),
            min: pZ[0],
            max: mZ,
            selectableMax: xZ,
            cappedNote: jZ,
            cappedNoteOnPush: !0,
            formatLabel: dZ(xZ, Zf, pZ),
            step: 1,
            initValue: BZ,
            onChange: ZZ => {
              !0 === gZ("showFog") && ZZ < gZ("fogChunkDistance") && IZ("fogChunkDistance", ZZ), IZ("chunkHorizAddDist", ZZ, Zf.toSave(ZZ, xZ, pZ)), QG.l.jI("updatedChunkLoadDist")
            },
            circleInfoText: vZ("settingsMenu:chunkLoadDistanceInfo")
          }), (0, nQ.jsx)(zQ.g, {
            name: vZ("settingsMenu:verticalChunkLoadDistance"),
            min: pZ[1],
            max: lZ,
            selectableMax: wZ,
            cappedNote: jZ,
            cappedNoteOnPush: !0,
            formatLabel: dZ(wZ, ff, pZ),
            step: 1,
            initValue: Math.min(null !== (sZ = gZ("chunkVertAddDist")) && void 0 !== sZ ? sZ : pZ[1], wZ),
            onChange: ZZ => {
              IZ("chunkVertAddDist", ZZ, ff.toSave(ZZ, wZ, pZ)), QG.l.jI("updatedChunkLoadDist")
            },
            circleInfoText: vZ("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, nQ.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, nQ.jsx)(zQ.b, {
            label: vZ(RZ),
            checked: uZ.showFog,
            onClick: ZZ => {
              KZ.e.setClientEscMenuOptions({
                showFog: ZZ
              })
            },
            disabled: TZ,
            className: Aa()({
              SettingBoxWarning: Qf
            })
          }), (0, nQ.jsx)(zQ.g, {
            name: vZ("settingsMenu:fogChunkDistance"),
            min: pZ[0],
            max: xs.h.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (GZ = uZ.fogChunkDistance) && void 0 !== GZ ? GZ : pZ[0],
            onChange: ZZ => {
              KZ.e.setClientEscMenuOptions({
                fogChunkDistance: ZZ
              }), QG.l.jI("fogChunkDistanceChanged", ZZ)
            },
            circleInfoText: vZ("settingsMenu:fogChunkDistanceInfo"),
            disabled: TZ || !1 === gZ("showFog"),
            className: Aa()({
              SettingBoxWarning: Qf
            })
          }), Qf && (0, nQ.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: vZ("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, nQ.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, nQ.jsx)(pG, {}), (0, nQ.jsx)(NG, {})]
        }), (0, nQ.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, nQ.jsx)(zQ.b, {
            label: vZ("settingsMenu:chunkFadeIn"),
            checked: uZ.chunkFadeIn,
            onClick: ZZ => {
              KZ.e.setClientEscMenuOptions({
                chunkFadeIn: ZZ
              })
            },
            circleInfoText: vZ("settingsMenu:chunkFadeInInfo")
          }), hQ.devTools.supports("chunkBorders") && (0, nQ.jsx)(zQ.b, {
            label: vZ("settingsMenu:showChunkBorders"),
            checked: uZ.showChunkBorders,
            onClick: ZZ => {
              KZ.e.setClientEscMenuOptions({
                showChunkBorders: ZZ
              })
            },
            circleInfoText: vZ("settingsMenu:showChunkBordersInfo")
          }), (0, nQ.jsx)(zQ.b, {
            label: vZ(DZ),
            checked: uZ.enableLighting,
            onClick: ZZ => {
              KZ.e.setClientEscMenuOptions({
                enableLighting: ZZ
              })
            },
            disabled: VZ
          }), (0, nQ.jsx)(zQ.b, {
            label: vZ("settingsMenu:disableViewBobbing"),
            checked: uZ.disableBobbing,
            onClick: ZZ => {
              KZ.e.setClientEscMenuOptions({
                disableBobbing: ZZ
              })
            },
            circleInfoText: vZ("settingsMenu:disableViewBobbingInfo")
          }), (0, nQ.jsx)(zQ.b, {
            label: vZ("settingsMenu:antiAliasing"),
            checked: uZ.antiAliasing,
            onClick: ZZ => {
              YZ({
                antiAliasing: ZZ
              }), (0, yG.g)("antiAliasing"), KZ.e.setClientEscMenuOptions({
                antiAliasing: ZZ
              })
            },
            circleInfoText: vZ("settingsMenu:antiAliasingInfo")
          }), (0, nQ.jsx)(zQ.b, {
            label: vZ("settingsMenu:pixelSmoothing"),
            checked: uZ.pixelSmoothing,
            onClick: ZZ => {
              KZ.e.setClientEscMenuOptions({
                pixelSmoothing: ZZ
              })
            },
            circleInfoText: vZ("settingsMenu:pixelSmoothingInfo")
          }), (0, nQ.jsx)(zQ.b, {
            label: vZ("settingsMenu:distantNametags"),
            checked: (0, IG.b)(),
            onClick: ZZ => {
              KZ.e.set({
                showDistantNametags: ZZ
              })
            },
            circleInfoText: vZ("settingsMenu:distantNametagsInfo")
          }), (0, nQ.jsx)(zQ.b, {
            label: vZ(UZ.translationKey),
            checked: UZ.checked,
            onClick: ZZ => {
              YZ({
                useWebGpu: ZZ
              }), KZ.e.setWebGpuSettingByToggle(ZZ)
            },
            circleInfoText: vZ("settingsMenu:newWebGpuInfo"),
            disabled: UZ.disabled
          })]
        })]
      })
    }
    var uG = QZ(13524),
      qG = QZ(39747),
      zG = QZ(13532),
      hG = QZ(13556),
      oG = QZ(39756);
    const nG = {
        color: 16777215,
        name: "white"
      },
      JG = {
        color: 0,
        name: "black"
      },
      cG = [nG, {
        color: 5046092,
        name: "green"
      }, {
        color: 16776960,
        name: "yellow"
      }, {
        color: 65535,
        name: "cyan"
      }, {
        color: 16731391,
        name: "pink"
      }, {
        color: 16726843,
        name: "red"
      }, JG],
      bG = [JG, nG];

    function AG(ZZ) {
      return `${ZZ} px`
    }

    function WG(ZZ) {
      return `${ZZ}%`
    }

    function SG(ZZ) {
      let {
        settings: fZ,
        onChange: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, NZ.J)(), sZ = (ZZ, aZ) => {
        QZ((0, oG.u)(fZ, ZZ, aZ))
      }, GZ = function(ZZ, QZ) {
        let aZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AG;
        const {
          min: GZ,
          max: pZ,
          step: yZ
        } = oG.d[ZZ];
        return (0, nQ.jsx)(zQ.g, {
          name: QZ,
          min: GZ,
          max: pZ,
          step: yZ,
          initValue: fZ[ZZ],
          format: aZ,
          onChange: fZ => {
            sZ(ZZ, fZ)
          }
        }, ZZ)
      }, pZ = (ZZ, QZ, GZ) => (0, nQ.jsx)(hG.b, {
        label: ZZ,
        value: (0, oG.l)(fZ[QZ]),
        swatches: GZ.map((ZZ => {
          let {
            color: fZ,
            name: QZ
          } = ZZ;
          return {
            colour: (0, oG.l)(fZ),
            label: aZ(`crosshairSettings:color_${QZ}`)
          }
        })),
        customLabel: aZ("crosshairSettings:customColor"),
        onChange: ZZ => {
          const fZ = (0, oG.r)(ZZ);
          null !== fZ && sZ(QZ, fZ)
        }
      }), yZ = ["lines", "dot", "circle"].filter((ZZ => fZ[ZZ])), rZ = (ZZ, QZ, aZ) => (0, nQ.jsx)(zQ.b, {
        label: QZ,
        checked: fZ[ZZ],
        disabled: 1 === yZ.length && yZ[0] === ZZ,
        circleInfoText: aZ,
        onClick: fZ => {
          sZ(ZZ, fZ)
        }
      }, ZZ), gZ = "shapes" === fZ.style;
      return (0, nQ.jsxs)(nQ.Fragment, {
        children: [(0, nQ.jsx)(zQ.f, {
          label: aZ("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: aZ("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: aZ("crosshairSettings:styleShapes")
          }],
          value: fZ.style,
          onChange: ZZ => {
            sZ("style", ZZ)
          }
        }), pZ(aZ("crosshairSettings:color"), "color", cG), GZ("opacity", aZ("crosshairSettings:opacity"), WG), !gZ && GZ("size", aZ("crosshairSettings:size"), WG), gZ && (0, nQ.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [rZ("lines", aZ("crosshairSettings:lines")), fZ.lines && GZ("lineLength", aZ("crosshairSettings:lineLength")), fZ.lines && GZ("lineThickness", aZ("crosshairSettings:lineThickness")), fZ.lines && GZ("gap", aZ("crosshairSettings:gap")), fZ.lines && rZ("tStyle", aZ("crosshairSettings:tStyle"))]
        }), gZ && (0, nQ.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [rZ("dot", aZ("crosshairSettings:dot")), fZ.dot && GZ("dotSize", aZ("crosshairSettings:dotSize"))]
        }), gZ && (0, nQ.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [rZ("circle", aZ("crosshairSettings:circle")), fZ.circle && GZ("circleRadius", aZ("crosshairSettings:circleRadius")), fZ.circle && GZ("circleThickness", aZ("crosshairSettings:circleThickness"))]
        }), (0, nQ.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [GZ("outline", aZ("crosshairSettings:outline"), (ZZ => ZZ > 0 ? AG(ZZ) : aZ("crosshairSettings:off"))), fZ.outline > 0 && pZ(aZ("crosshairSettings:outlineColor"), "outlineColor", bG)]
        }), rZ("growOnClick", aZ("crosshairSettings:growOnClick")), gZ && rZ("forGuns", aZ("crosshairSettings:forGuns"), aZ("crosshairSettings:forGunsInfo"))]
      })
    }
    var LG = QZ(1590),
      eG = QZ(7841),
      MG = QZ(7974),
      XG = QZ(8008),
      dG = QZ(8017);
    const EG = ["sky", "grass", "stone", "sand", "snow", "night"],
      tG = "4rem";

    function iG(ZZ) {
      return {
        backgroundImage: `url(${ZZ})`,
        backgroundSize: `${tG} ${tG}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function HG(ZZ) {
      return {
        ...(() => {
          switch (ZZ) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return iG(eG);
            case "stone":
              return iG(MG);
            case "sand":
              return iG(XG);
            case "snow":
              return iG(dG);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function PG(ZZ) {
      return Object.freeze({
        ...oG.g,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...ZZ
      })
    }
    const UG = [{
        id: "default",
        settings: oG.g
      }, {
        id: "cross",
        settings: PG({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: PG({
          color: 65535,
          lines: !0,
          lineLength: 6,
          lineThickness: 2,
          gap: 4,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "dot",
        settings: PG({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: PG({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: PG({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: PG({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: PG({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      kG = ["growOnClick", "forGuns"];
    var VG = QZ(39762);

    function DG(ZZ) {
      let {
        label: fZ,
        selected: QZ,
        onClick: aZ,
        className: sZ,
        style: GZ,
        children: pZ
      } = ZZ;
      return (0, nQ.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": QZ,
        title: fZ,
        "aria-label": fZ,
        "data-pad-focusable": !0,
        className: Aa()("CrosshairBackdropSwatch", sZ, {
          Selected: QZ
        }),
        style: GZ,
        onClick: aZ,
        children: pZ
      })
    }

    function YG(ZZ) {
      let {
        backdrop: fZ,
        onChange: QZ,
        game: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, NZ.J)();
      return (0, nQ.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": sZ("crosshairSettings:background"),
        children: [aZ && (0, nQ.jsx)(DG, {
          label: sZ("crosshairSettings:bg_game"),
          selected: aZ.selected,
          onClick: aZ.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, nQ.jsx)(KQ.d, {
            name: "cube"
          })
        }), EG.map((ZZ => (0, nQ.jsx)(DG, {
          label: sZ(`crosshairSettings:bg_${ZZ}`),
          selected: !(null !== aZ && void 0 !== aZ && aZ.selected) && ZZ === fZ,
          style: HG(ZZ),
          onClick: () => {
            QZ(ZZ)
          }
        }, ZZ)))]
      })
    }

    function OG(ZZ) {
      let {
        settings: fZ,
        touch: QZ,
        backdrop: aZ,
        onChange: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, NZ.J)(), pZ = function(ZZ) {
        var fZ;
        return null !== (fZ = UG.find((fZ => (0, oG.s)(fZ.settings, ZZ, kG)))) && void 0 !== fZ ? fZ : null
      }(fZ);
      return (0, nQ.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": GZ("crosshairSettings:presets"),
        children: UG.map((ZZ => {
          const yZ = (null === pZ || void 0 === pZ ? void 0 : pZ.id) === ZZ.id;
          return (0, nQ.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": yZ,
            "data-pad-focusable": !0,
            className: Aa()("CrosshairPreset", {
              Selected: yZ
            }),
            onClick: () => {
              sZ(function(ZZ, fZ) {
                return {
                  ...fZ.settings,
                  growOnClick: ZZ.growOnClick,
                  forGuns: ZZ.forGuns
                }
              }(fZ, ZZ))
            },
            children: [(0, nQ.jsx)("div", {
              className: "CrosshairPresetStage",
              style: HG(aZ),
              children: (0, nQ.jsx)(VG.b, {
                settings: ZZ.settings,
                touch: QZ,
                inPreview: !0
              })
            }), (0, nQ.jsx)("div", {
              className: "CrosshairPresetName",
              children: GZ(`crosshairSettings:preset_${ZZ.id}`)
            })]
          }, ZZ.id)
        }))
      })
    }
    var FG = QZ(2243);

    function TG(ZZ, fZ) {
      const [QZ, sZ] = (0, aZ.useState)(!1), GZ = () => {
        sZ(!1)
      }, [pZ, yZ] = (0, aZ.useState)(!1), rZ = (0, aZ.useRef)({
        growOnClick: ZZ.growOnClick,
        forGuns: ZZ.forGuns
      });
      (0, aZ.useEffect)((() => {
        const fZ = rZ.current;
        rZ.current = {
          growOnClick: ZZ.growOnClick,
          forGuns: ZZ.forGuns
        }, (ZZ.growOnClick && !fZ.growOnClick || ZZ.forGuns && !fZ.forGuns) && yZ(!0)
      }), [ZZ.growOnClick, ZZ.forGuns]), (0, aZ.useEffect)((() => {
        if (!pZ) return;
        const ZZ = setTimeout((() => {
          yZ(!1)
        }), 600);
        return () => {
          clearTimeout(ZZ)
        }
      }), [pZ]);
      const NZ = QZ || pZ;
      return {
        view: {
          pressed: NZ,
          spread: NZ && ZZ.forGuns && !ZZ.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: ZZ => {
            !ZZ.target.closest(fZ) && (0, FG.c)(ZZ.currentTarget, ZZ.pointerId) && sZ(!0)
          },
          onPointerUp: GZ,
          onPointerCancel: GZ,
          onLostPointerCapture: GZ
        }
      }
    }

    function RG(ZZ) {
      let {
        settings: fZ,
        touch: QZ,
        backdrop: aZ,
        className: sZ,
        children: GZ,
        label: pZ
      } = ZZ;
      const yZ = TG(fZ, ".CrosshairStageControls");
      return (0, nQ.jsxs)(Sa.d, {
        level: 2,
        className: Aa()("CrosshairStage", sZ),
        style: HG(aZ),
        ...yZ.handlers,
        children: [(0, nQ.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": pZ,
          children: (0, nQ.jsx)(VG.b, {
            settings: fZ,
            touch: QZ,
            inPreview: !0,
            ...yZ.view
          })
        }), GZ]
      })
    }
    var mG = QZ(1902);
    const lG = "crosshairFullScreen";

    function xG(ZZ) {
      let {
        settings: fZ,
        touch: QZ,
        backdrop: GZ,
        onBackdrop: pZ,
        inGame: yZ,
        onChange: rZ,
        onClose: gZ
      } = ZZ;
      const {
        t: IZ
      } = (0, NZ.J)(), CZ = (0, aZ.useRef)(null);
      (0, LG.p)("popup", CZ, gZ),
      function(ZZ) {
        const fZ = (0, aZ.useRef)(ZZ);
        fZ.current = ZZ, (0, aZ.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [lG]: !0
          }, "");
          let ZZ = !1;
          const QZ = () => {
            ZZ = !0, fZ.current()
          };
          return window.addEventListener("popstate", QZ), () => {
            var fZ;
            window.removeEventListener("popstate", QZ), !ZZ && null !== (fZ = window.history.state) && void 0 !== fZ && fZ[lG] && window.history.back()
          }
        }), [])
      }(gZ);
      const vZ = (0, aZ.useRef)(gZ);
      vZ.current = gZ, (0, aZ.useEffect)((() => {
        function ZZ(ZZ) {
          "Escape" === ZZ.key && (ZZ.stopPropagation(), vZ.current())
        }
        return window.addEventListener("keydown", ZZ, !0), () => {
          window.removeEventListener("keydown", ZZ, !0)
        }
      }), []);
      const uZ = TG(fZ, ".CrosshairFullScreenPanel"),
        [qZ, zZ] = (0, aZ.useState)(!0),
        hZ = qZ && yZ;
      (0, aZ.useEffect)((() => {
        if (hZ) return KZ.e.set({
          crosshairGameView: !0
        }), () => {
          KZ.e.set({
            crosshairGameView: !1
          })
        }
      }), [hZ]);
      const [oZ, nZ] = (0, aZ.useState)(!0);
      return (0, sZ.createPortal)((0, nQ.jsxs)("div", {
        ref: CZ,
        className: "CrosshairFullScreen",
        style: hZ ? void 0 : HG(GZ),
        ...uZ.handlers,
        children: [(0, nQ.jsx)(VG.b, {
          settings: fZ,
          touch: QZ,
          inEditor: !0,
          ...uZ.view
        }), (0, nQ.jsxs)(Sa.d, {
          level: 2,
          className: Aa()("CrosshairFullScreenPanel", {
            Collapsed: !oZ
          }),
          children: [(0, nQ.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, nQ.jsx)(YG, {
              backdrop: GZ,
              onChange: ZZ => {
                zZ(!1), pZ(ZZ)
              },
              game: yZ ? {
                selected: hZ,
                onSelect: () => {
                  zZ(!0)
                }
              } : void 0
            }), (0, nQ.jsx)(CQ.U, {
              className: "CrosshairPanelToggle",
              ariaLabel: IZ(oZ ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                nZ(!oZ)
              },
              children: (0, nQ.jsx)(KQ.d, {
                name: oZ ? "caret-up" : "pen"
              })
            }), (0, nQ.jsx)(CQ.d, {
              className: "CrosshairFullScreenDone",
              onClick: gZ,
              padDefaultFocus: !0,
              children: IZ("crosshairSettings:done")
            })]
          }), oZ && (0, nQ.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, nQ.jsx)(OG, {
              settings: fZ,
              touch: QZ,
              backdrop: GZ,
              onChange: rZ
            }), (0, nQ.jsx)(SG, {
              settings: fZ,
              onChange: rZ
            })]
          })]
        })]
      }), (0, mG.f)())
    }
    var wG = QZ(5876),
      jG = QZ(39774);

    function BG(ZZ) {
      let {
        settings: fZ,
        onChange: QZ
      } = ZZ;
      const {
        t: sZ
      } = (0, NZ.J)(), GZ = (0, jG.i)(fZ), [pZ, yZ] = (0, wG.l)(), [rZ, gZ] = (0, aZ.useState)(!1), IZ = (0, aZ.useRef)(null), [CZ, KZ] = (0, wG.l)(), [vZ, uZ] = (0, aZ.useState)(!1);
      return (0, nQ.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, nQ.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, nQ.jsxs)(CQ.U, {
            className: Aa()("CrosshairCopy", {
              ActiveSecondaryButton: pZ
            }),
            onClick: () => {
              (0, wG.h)(GZ, {
                useShareSheet: !1,
                onOutcome: ZZ => {
                  gZ("failed" === ZZ), "copied" === ZZ && yZ()
                }
              })
            },
            children: [(0, nQ.jsx)(KQ.d, {
              name: pZ ? "check" : "copy"
            }), " ", sZ(pZ ? "general:copied" : "crosshairSettings:copy")]
          }), (0, nQ.jsx)(uQ.e, {
            className: "CrosshairPaste",
            domRef: IZ,
            ariaLabel: sZ("crosshairSettings:paste"),
            placeholderText: sZ("crosshairSettings:paste"),
            onValueChange: ZZ => {
              const fZ = (0, jG.g)(ZZ);
              uZ(!fZ && ZZ.trim().length >= jG.e), fZ && (QZ(fZ), IZ.current.value = "", KZ())
            }
          })]
        }), rZ && (0, nQ.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: GZ,
          "aria-label": sZ("crosshairSettings:copy"),
          onFocus: ZZ => {
            ZZ.currentTarget.select()
          }
        }), (0, nQ.jsxs)("div", {
          "aria-live": "polite",
          children: [vZ && (0, nQ.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: sZ("crosshairSettings:pasteInvalid")
          }), CZ && !vZ && (0, nQ.jsx)("div", {
            className: "CrosshairShareNote",
            children: sZ("crosshairSettings:applied")
          })]
        })]
      })
    }
    var Zp = QZ(39779);
    let fp = "sky";

    function Qp() {
      const {
        t: ZZ
      } = (0, NZ.J)(), {
        isTouchScreen: fZ,
        gameState: QZ,
        clientEscMenuOptions: sZ
      } = (0, KZ.p)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), GZ = (0, Zp.n)(), [pZ, yZ] = (0, aZ.useState)(fp), rZ = ZZ => {
        fp = ZZ, yZ(ZZ)
      }, [gZ, IZ] = (0, aZ.useState)(!1);
      return (0, nQ.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, nQ.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, nQ.jsx)(RG, {
            className: "CrosshairPreviewStage",
            settings: GZ,
            touch: fZ,
            backdrop: pZ,
            label: ZZ("crosshairSettings:preview"),
            children: (0, nQ.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, nQ.jsx)(YG, {
                backdrop: pZ,
                onChange: rZ
              }), (0, nQ.jsxs)(CQ.U, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  IZ(!0)
                },
                children: [(0, nQ.jsx)(KQ.d, {
                  name: "expand"
                }), " ", ZZ("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, nQ.jsx)("div", {
          className: "SettingBox",
          children: (0, nQ.jsx)(OG, {
            settings: GZ,
            touch: fZ,
            backdrop: pZ,
            onChange: Zp.g
          })
        }), (0, nQ.jsx)(BG, {
          settings: GZ,
          onChange: Zp.g
        }), fZ && (0, nQ.jsx)(zG.b, {
          note: (0, qG.f)(fZ, sZ.touchActionButtons) ? ZZ("crosshairSettings:touchNote") : void 0
        }), (0, nQ.jsx)(SG, {
          settings: GZ,
          onChange: Zp.g
        }), gZ && (0, nQ.jsx)(xG, {
          settings: GZ,
          touch: fZ,
          backdrop: pZ,
          onBackdrop: rZ,
          inGame: "inGame" === QZ,
          onChange: Zp.g,
          onClose: () => {
            IZ(!1)
          }
        })]
      })
    }
    var ap = QZ(13528),
      sp = QZ(8585),
      Gp = QZ(39782),
      pp = QZ(7055),
      yp = QZ(2602),
      rp = QZ(39784),
      Np = QZ(10648),
      gp = QZ(1128);
    const Ip = (0, aZ.memo)((function() {
      const {
        clientEscMenuOptions: ZZ
      } = (0, KZ.p)(["clientEscMenuOptions"]), {
        recording: fZ,
        clipping: QZ,
        hasClipBuffer: sZ
      } = (0, os.i)("replayRecorder"), GZ = (0, os.f)("connectedGame", (ZZ => ZZ.replay)), pZ = (0, pp.m)(), rZ = !1 === (0, yZ.i)("canRecordReplays"), NZ = !(0, rp.f)();
      (0, aZ.useEffect)((() => {
        gZ.gameBridge.send("setRecorderPrefs", {
          clipping: ZZ.enableClipping,
          clipSeconds: ZZ.clipDurationSeconds
        })
      }), [ZZ.enableClipping, ZZ.clipDurationSeconds]);
      const IZ = pZ || GZ,
        CZ = !IZ && !rZ && !NZ,
        uZ = fZ || CZ,
        qZ = CZ,
        zZ = qZ && QZ && !fZ;

      function hZ() {
        uZ && gZ.gameBridge.send("toggleRecording", null)
      }
      return (0, nQ.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, nQ.jsxs)("div", {
          className: "SettingBox",
          children: [(0, nQ.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: fZ ? (0, nQ.jsxs)(nQ.Fragment, {
              children: [(0, nQ.jsxs)(CQ.M, {
                className: "ReplayViewerCategoryButton",
                onClick: hZ,
                disabled: !uZ,
                children: [(0, nQ.jsx)("span", {
                  children: "Stop Recording"
                }), (0, nQ.jsx)(yp.b, {
                  noaAction: "recordGame"
                })]
              }), (0, nQ.jsx)(Gp.b, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, nQ.jsxs)(CQ.d, {
              className: "ReplayViewerCategoryButton",
              onClick: hZ,
              disabled: !uZ,
              children: [(0, nQ.jsx)("span", {
                children: "Start Recording"
              }), (0, nQ.jsx)(yp.b, {
                noaAction: "recordGame"
              })]
            })
          }), NZ && (0, nQ.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: Np.e.appCantSave.text
          }), rZ && !NZ && (0, nQ.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), IZ && !fZ && !NZ && (0, nQ.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, nQ.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, nQ.jsx)(zQ.b, {
            label: "Enable clipping",
            checked: ZZ.enableClipping,
            disabled: !qZ,
            onClick: function(ZZ) {
              qZ && KZ.e.setClientEscMenuOptions({
                enableClipping: ZZ
              })
            },
            className: Aa()({
              SettingBoxDisabled: !qZ
            })
          }), (0, nQ.jsx)(zQ.g, {
            name: "Clip duration (seconds)",
            min: gp.l,
            max: gp.h,
            step: gp.d,
            initValue: ZZ.clipDurationSeconds,
            onChange: function(ZZ) {
              KZ.e.setClientEscMenuOptions({
                clipDurationSeconds: ZZ
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !qZ || !ZZ.enableClipping
          })]
        }), (0, nQ.jsxs)("div", {
          className: "SettingBox",
          children: [(0, nQ.jsxs)(CQ.d, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              zZ && gZ.gameBridge.send("saveClip", null)
            },
            disabled: !zZ,
            children: [(0, nQ.jsx)("span", {
              children: "Record clip"
            }), (0, nQ.jsx)(yp.b, {
              noaAction: "recordClip"
            })]
          }), ZZ.enableClipping && !sZ && qZ && !fZ && (0, nQ.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), fZ && (0, nQ.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, nQ.jsxs)("div", {
          className: "SettingBox",
          children: [(0, nQ.jsxs)(CQ.d, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, pp.j)(!0), vZ.f.close()
            },
            disabled: pZ,
            children: [(0, nQ.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, nQ.jsx)(yp.b, {
              noaAction: "replayViewerOpen"
            })]
          }), pZ && (0, nQ.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, nQ.jsxs)("div", {
          className: "SettingBox",
          children: [(0, nQ.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, nQ.jsx)("iframe", {
            className: "ReplayViewerCategoryTutorial",
            src: "https://www.youtube.com/embed/-FsT0rNSuYA?playsinline=1&rel=0",
            title: "How to use Replay Mode",
            allow: "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
            allowFullScreen: !0,
            loading: "lazy"
          })]
        })]
      })
    }));
    var Cp = QZ(5467);
    const Kp = {
      kind: "bug",
      categories: {
        bug: null,
        feedback: null
      },
      severities: {
        bug: "minor",
        feedback: null
      },
      text: "",
      game: ""
    };
    let vp = Kp,
      qp = null,
      zp = 0;

    function hp() {
      var ZZ;
      const fZ = pf.userContextManager.peekCurrentUserContextOwner();
      return null === fZ ? null : null !== (ZZ = fZ.signedInAccountId()) && void 0 !== ZZ ? ZZ : "guest"
    }

    function op(ZZ, fZ) {
      return ZZ.kind === fZ.kind && ZZ.categories.bug === fZ.categories.bug && ZZ.categories.feedback === fZ.categories.feedback && ZZ.severities.bug === fZ.severities.bug && ZZ.severities.feedback === fZ.severities.feedback && ZZ.text === fZ.text && ZZ.game === fZ.game
    }

    function np() {
      const ZZ = hp();
      return null !== ZZ && null !== qp && ZZ !== qp && cp(), {
        opened: vp,
        owner: null !== ZZ && void 0 !== ZZ ? ZZ : qp,
        confirmedSends: zp
      }
    }

    function Jp(ZZ, fZ) {
      vp = function(ZZ) {
        let {
          categories: fZ,
          text: QZ,
          game: aZ
        } = ZZ;
        return null === fZ.bug && null === fZ.feedback && "" === QZ && "" === aZ
      }(ZZ) ? Kp : ZZ, qp = null !== fZ && void 0 !== fZ ? fZ : hp()
    }

    function cp() {
      vp = Kp, qp = null
    }
    const bp = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      Ap = {
        performance: "feedback:bugPerformance",
        connection: "feedback:bugConnection",
        gameplay: "feedback:bugGameplay",
        controls: "feedback:bugControls",
        graphics: "feedback:bugGraphics",
        ui: "feedback:bugUi",
        audio: "feedback:bugAudio",
        account: "feedback:bugAccount",
        shop: "feedback:bugShop",
        worlds: "feedback:bugWorlds",
        social: "feedback:bugSocial",
        other: "feedback:other"
      },
      Wp = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      Sp = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      Lp = {
        bug: {
          minor: "feedback:severityMinor",
          moderate: "feedback:severityModerate",
          urgent: "feedback:severityUrgent"
        },
        feedback: {
          minor: "feedback:importanceLow",
          moderate: "feedback:importanceMedium",
          urgent: "feedback:importanceHigh"
        }
      },
      ep = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      Mp = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      Xp = 1048576;

    function dp(ZZ) {
      return ZZ.contentTypes.some((ZZ => ZZ.startsWith("video/")))
    }

    function Ep(ZZ) {
      return {
        min: String(ZZ.minTextLength),
        max: String(ZZ.maxFiles),
        size: String(Math.floor(ZZ.maxFileBytes / Xp))
      }
    }
    const tp = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function ip(ZZ, fZ) {
      return "attachmentTypeNotAllowed" !== ZZ || dp(fZ) ? tp[ZZ] : "feedback:fileTypeImages"
    }
    var Hp = QZ(6489);
    const Pp = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function Up(ZZ) {
      var fZ;
      const QZ = null === (fZ = /\.([a-z0-9]+)$/i.exec(ZZ.name)) || void 0 === fZ ? void 0 : fZ[1].toLowerCase(),
        aZ = "" === ZZ.type && void 0 !== QZ ? Pp[QZ] : void 0;
      return void 0 === aZ ? ZZ : new File([ZZ], ZZ.name, {
        type: aZ,
        lastModified: ZZ.lastModified
      })
    }

    function kp(ZZ, fZ) {
      return ZZ.contentTypes.some((ZZ => ZZ === fZ))
    }

    function Vp(ZZ) {
      let {
        files: fZ,
        onChange: QZ,
        limits: sZ,
        disabled: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, NZ.J)(), yZ = (0, aZ.useRef)(null), [rZ, gZ] = (0, aZ.useState)(null), IZ = Ep(sZ);
      return (0, nQ.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, nQ.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, nQ.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [dp(sZ) && pZ("feedback:attachHintClips", IZ), !dp(sZ) && pZ("feedback:attachHintImages", IZ)]
          }), (0, nQ.jsx)("input", {
            ref: yZ,
            type: "file",
            accept: sZ.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: ZZ => {
              var aZ;
              const GZ = Array.from(null !== (aZ = ZZ.target.files) && void 0 !== aZ ? aZ : []);
              ZZ.target.value = "";
              const pZ = function(ZZ, fZ, QZ) {
                const aZ = [...ZZ];
                let sZ = null;
                for (const GZ of fZ.map(Up)) {
                  let ZZ = null;
                  kp(QZ, GZ.type) ? 0 === GZ.size ? ZZ = "invalid" : GZ.size > QZ.maxFileBytes ? ZZ = "attachmentTooLarge" : aZ.length >= QZ.maxFiles && (ZZ = "tooManyAttachments") : ZZ = "attachmentTypeNotAllowed", null === ZZ ? aZ.push(GZ) : sZ ??= ZZ
                }
                return {
                  files: aZ,
                  refusal: sZ
                }
              }(fZ, GZ, sZ);
              gZ(pZ.refusal), QZ(pZ.files)
            }
          }), (0, nQ.jsx)(CQ.d, {
            className: "PlayerFeedbackAttachButton",
            disabled: GZ || fZ.length >= sZ.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, Hp.d)(yZ.current)
            },
            children: pZ("feedback:attach")
          })]
        }), fZ.length > 0 && (0, nQ.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: fZ.map(((ZZ, aZ) => {
            return (0, nQ.jsxs)(Sa.d, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, nQ.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: ZZ.name
              }), (0, nQ.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (sZ = ZZ.size, sZ >= Xp ? `${(sZ/Xp).toFixed(1)} MB` : `${Math.max(1,Math.round(sZ/1024))} KB`)
              }), (0, nQ.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": pZ("feedback:removeFile", {
                  name: ZZ.name
                }),
                onClick: () => {
                  gZ(null), QZ(fZ.filter(((ZZ, fZ) => fZ !== aZ)))
                },
                children: (0, nQ.jsx)(KQ.d, {
                  name: "xmark"
                })
              })]
            }, `${aZ}:${ZZ.name}`);
            var sZ
          }))
        }), null !== rZ && (0, nQ.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: pZ(ip(rZ, sZ), IZ)
        })]
      })
    }

    function Dp(ZZ, fZ, QZ) {
      return ZZ.attachmentsRefused && fZ > 0 ? "feedback:sentWithoutAttachments" : ZZ.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : Mp[QZ]
    }

    function Yp(ZZ) {
      let {
        onSent: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, NZ.J)(), {
        gameState: sZ
      } = (0, KZ.p)(["gameState"]), GZ = aQ(), [pZ] = (0, aZ.useState)(np), {
        opened: yZ
      } = pZ, [gZ, IZ] = (0, aZ.useState)(yZ.kind), [CZ, uZ] = (0, aZ.useState)(yZ.categories), [qZ, hZ] = (0, aZ.useState)(yZ.severities), [oZ, nZ] = (0, aZ.useState)(yZ.text), [JZ, cZ] = (0, aZ.useState)(yZ.game), [bZ, AZ] = (0, aZ.useState)([]), [WZ, SZ] = (0, aZ.useState)(!1), [LZ, eZ] = (0, aZ.useState)(null), [MZ, XZ] = (0, aZ.useState)(0), dZ = (0, aZ.useRef)(!0), EZ = (0, aZ.useRef)(!1), tZ = (0, aZ.useRef)(yZ);
      tZ.current = {
        kind: gZ,
        categories: CZ,
        severities: qZ,
        text: oZ,
        game: JZ
      }, (0, aZ.useEffect)((() => () => {
        dZ.current = !1, EZ.current || function(ZZ, fZ) {
          fZ.confirmedSends !== zp && op(ZZ, fZ.opened) || Jp(ZZ, fZ.owner)
        }(tZ.current, pZ)
      }), [pZ]);
      const iZ = "bug" === gZ,
        HZ = CZ[gZ],
        PZ = qZ[gZ],
        UZ = oZ.trim(),
        kZ = UZ.length >= GZ.minTextLength,
        VZ = null !== HZ && kZ && !WZ,
        DZ = "inGame" !== sZ,
        YZ = !(0, rZ.isMobileApp)(),
        OZ = Ep(GZ),
        FZ = async () => {
          if (null === HZ || !VZ) return;
          SZ(!0), eZ(null);
          const ZZ = JZ.trim(),
            QZ = {
              kind: gZ,
              category: HZ,
              ...null === PZ ? {} : {
                severity: PZ
              },
              text: UZ,
              files: bZ,
              ...DZ && "" !== ZZ ? {
                game: ZZ
              } : {}
            },
            aZ = tZ.current;
          let sZ;
          EZ.current = !0, Jp(aZ, pZ.owner);
          try {
            sZ = await rQ(QZ)
          } catch (rZ) {
            console.warn("The feedback form's report threw", rZ), sZ = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === sZ.ok) return zp++, op(vp, aZ) && cp(), Vs.k.showMessage({
            translationKey: Dp(sZ, bZ.length, gZ)
          }), void fZ();
          if (!dZ.current) {
            const ZZ = "disabled" === sZ.reason ? "feedback:disabled" : function(ZZ) {
              const fZ = hp();
              return op(vp, ZZ) && (null === fZ || null === qp || fZ === qp)
            }(aZ) ? "feedback:failedKept" : "feedback:failed";
            return void Vs.k.showMessage({
              translationKey: ZZ
            })
          }
          const yZ = function(ZZ, fZ) {
            switch (ZZ.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return ip(ZZ.refusal, fZ);
              default:
                return "feedback:failed"
            }
          }(sZ, GZ);
          EZ.current = !1, SZ(!1), eZ(yZ)
        }, TZ = iZ ? mZ.map((ZZ => ({
          value: ZZ,
          label: QZ(Ap[ZZ])
        }))) : lZ.map((ZZ => ({
          value: ZZ,
          label: QZ(Wp[ZZ])
        })));
      return (0, nQ.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, nQ.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: WZ,
          children: (0, nQ.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, nQ.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, nQ.jsx)(Cp.d, {
                className: "PlayerFeedbackKind",
                ariaLabel: QZ("feedback:title"),
                options: RZ.map((ZZ => ({
                  value: ZZ,
                  label: QZ(bp[ZZ])
                }))),
                value: gZ,
                onChange: IZ
              })
            }), (0, nQ.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, nQ.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: QZ("feedback:type")
              }), (0, nQ.jsx)(zs.c, {
                options: TZ,
                value: null !== HZ && void 0 !== HZ ? HZ : "",
                placeholder: QZ("feedback:chooseType"),
                disabled: WZ,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: ZZ => {
                  if (iZ && "social" === ZZ.value) return XZ(MZ + 1), void
                  function(ZZ) {
                    "inGame" === ZZ ? (vZ.f.openPage(zZ.s.LOBBY_LEADERBOARD), Vs.k.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : rZ.featureFlags.useSocialFeatures ? (vZ.f.openPage(zZ.s.SOCIAL), Vs.k.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : Vs.k.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(sZ);
                  uZ(iZ ? {
                    ...CZ,
                    bug: ZZ.value
                  } : {
                    ...CZ,
                    feedback: ZZ.value
                  })
                }
              }, `${gZ}-${MZ}`)]
            }), (0, nQ.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, nQ.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: QZ(Sp[gZ])
              }), (0, nQ.jsx)(Cp.d, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: QZ(Sp[gZ]),
                options: wZ.map((ZZ => ({
                  value: ZZ,
                  label: QZ(Lp[gZ][ZZ])
                }))),
                value: PZ,
                onChange: ZZ => {
                  hZ({
                    ...qZ,
                    [gZ]: ZZ
                  })
                }
              })]
            }), DZ && (0, nQ.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, nQ.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: QZ("general:game")
              }), (0, nQ.jsx)(uQ.e, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: yZ.game,
                placeholderText: QZ("feedback:gamePlaceholder"),
                ariaLabel: QZ("feedback:gamePlaceholder"),
                onValueChange: cZ
              })]
            }), (0, nQ.jsx)(uQ.e, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: GZ.maxTextLength,
              defaultValue: yZ.text,
              placeholderText: QZ(ep[gZ]),
              ariaLabel: QZ(ep[gZ]),
              onValueChange: nZ
            }), (0, nQ.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, nQ.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!kZ && QZ("feedback:tooShort", OZ), kZ && null === HZ && QZ("feedback:chooseTypeToSend")]
              }), (0, nQ.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${oZ.length} / ${GZ.maxTextLength}`
              })]
            }), YZ && (0, nQ.jsx)(Vp, {
              files: bZ,
              onChange: AZ,
              limits: GZ,
              disabled: WZ
            }), iZ && (0, nQ.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: QZ("feedback:playerReportNote")
            })]
          })
        }), null !== LZ && (0, nQ.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: QZ(LZ, OZ)
        }), (0, nQ.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, nQ.jsx)(CQ.d, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              FZ()
            },
            disabled: !VZ,
            loading: WZ,
            children: QZ("feedback:send")
          })
        })]
      })
    }

    function Op() {
      const [ZZ, fZ] = (0, aZ.useState)(0);
      return (0, aZ.useEffect)((() => {
        ! function() {
          try {
            Df = Vf()
          } catch (ZZ) {
            Df = null, console.warn("The player report's viewport wasn't read", ZZ)
          }
        }()
      }), []), (0, nQ.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, nQ.jsx)(Yp, {
          onSent: () => {
            fZ((ZZ => ZZ + 1))
          }
        }, ZZ)
      })
    }
    var Fp = QZ(4436),
      Tp = QZ(4431);

    function Rp() {
      vZ.f.close()
    }

    function mp() {
      const [ZZ, fZ] = (0, aZ.useState)([]);
      return (0, aZ.useEffect)((() => {
        let ZZ = !1;
        return (0, Fp.b)().then((QZ => {
          ZZ || fZ(QZ)
        })).catch((ZZ => {
          console.warn("Failed to load the update logs", ZZ)
        })), () => {
          ZZ = !0
        }
      }), []), (0, nQ.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, nQ.jsx)("div", {
          className: "UpdateLogsContainer",
          children: ZZ.map(((ZZ, fZ) => (0, nQ.jsx)(Tp.c, {
            updateLog: ZZ,
            index: fZ,
            close: Rp
          }, fZ)))
        })
      })
    }

    function lp() {
      return Promise.all([QZ.e(105), QZ.e(201), QZ.e(202), QZ.e(198)]).then((() => QZ(45135))).then((ZZ => ({
        default: ZZ.ShaderPackCategory
      })), (ZZ => (console.error("Failed to load the shader pack settings", ZZ), {
        default: xp
      })))
    }

    function xp() {
      const {
        t: ZZ
      } = (0, NZ.J)();
      return (0, nQ.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: ZZ("shaderPack:tabLoadFailed")
      })
    }
    const wp = (0, aZ.lazy)((() => QZ.e(351).then((() => QZ(45122))).then((ZZ => ({
        default: ZZ.BloxdInformation
      }))))),
      jp = (0, aZ.lazy)(lp);

    function Bp() {
      const ZZ = new Date,
        fZ = 6 * (ZZ.getMonth() + ZZ.getDate()) % zZ.E.length;
      return [...zZ.E, ...zZ.E].slice(fZ, fZ + 6)
    }

    function Zy() {
      const {
        t: ZZ
      } = (0, NZ.J)(), [fZ] = (0, aZ.useState)(Bp);
      return (0, nQ.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, nQ.jsxs)("div", {
          className: "SettingBox",
          children: [(0, nQ.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: ZZ("settingsMenu:unblockedDomainsDescription")
          }), (0, nQ.jsx)("div", {
            className: "AlternativeDomainsList",
            children: fZ.map((ZZ => (0, nQ.jsxs)(CQ.d, {
              onClick: () => {
                window.open(`https://${ZZ}`)
              },
              children: [(0, nQ.jsx)(KQ.d, {
                name: "arrow-up-right-from-square"
              }), " ", ZZ]
            }, ZZ)))
          })]
        })
      })
    }
    const fy = (0, aZ.memo)((function(ZZ) {
      let {
        tab: fZ,
        inGame: QZ,
        minChunkAddDist: sZ,
        setApplySettingsCallback: GZ
      } = ZZ;
      switch (fZ) {
        case "account":
          return (0, nQ.jsx)(us, {
            inGame: QZ
          });
        case "general":
          return (0, nQ.jsx)(es, {
            inGame: QZ
          });
        case "audio":
          return (0, nQ.jsx)(Xs, {});
        case "notifications":
          return (0, nQ.jsx)(ls, {});
        case "graphics":
          return (0, nQ.jsx)(vG, {
            minChunkAddDist: sZ,
            getValue: eZ,
            onChange: EZ,
            setApplySettingsCallback: GZ
          });
        case "texturePack":
          return (0, nQ.jsx)(sp.b, {});
        case "VK":
          return (0, nQ.jsx)(aZ.Suspense, {
            fallback: (0, nQ.jsx)(vQ.b, {}),
            children: (0, nQ.jsx)(jp, {
              setApplySettingsCallback: GZ
            })
          });
        case "controls":
          return (0, nQ.jsx)(uG.g, {});
        case "crosshair":
          return (0, nQ.jsx)(Qp, {});
        case "controller":
          return (0, nQ.jsx)(ap.e, {});
        case "updateLog":
          return (0, nQ.jsx)(mp, {});
        case "information":
          return (0, nQ.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, nQ.jsx)("div", {
              className: "SettingBox",
              children: (0, nQ.jsx)(aZ.Suspense, {
                fallback: (0, nQ.jsx)(vQ.b, {}),
                children: (0, nQ.jsx)(wp, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, nQ.jsx)(Zy, {});
        case "replayViewer":
          return (0, nQ.jsx)(Ip, {});
        case "developerTools":
          return (0, nQ.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, nQ.jsx)(JQ, {
              setApplySettingsCallback: GZ
            })
          });
        case "feedback":
          return (0, nQ.jsx)(Op, {})
      }
    }));

    function Qy(ZZ) {
      return ZZ ? "general" : "account"
    }
    const ay = new Map,
      sy = [2, 2],
      Gy = (0, aZ.memo)((function(ZZ) {
        let {
          show: fZ
        } = ZZ;
        const {
          gameState: QZ,
          openSettingsCategory: sZ
        } = (0, KZ.p)(["gameState", "openSettingsCategory"]), {
          userContext: AZ
        } = (0, GZ.d)(), {
          t: WZ
        } = (0, NZ.J)(), SZ = NQ(), LZ = (0, aZ.useContext)(gQ.f).tabs, [MZ, XZ] = (0, aZ.useState)(null), dZ = (0, aZ.useRef)(null), tZ = (0, yZ.i)("minChunkAddDist"), HZ = "inGame" === QZ, [UZ, kZ] = (0, aZ.useState)({
          tab: Qy(HZ),
          seq: 0
        }), VZ = (0, aZ.useRef)(0), [YZ, OZ] = (0, aZ.useState)(null), RZ = (0, aZ.useRef)(YZ);
        RZ.current = YZ;
        const [mZ, lZ] = (0, aZ.useState)(!1), xZ = (0, aZ.useRef)(null), wZ = (0, qZ.k)(CZ.j, (0, CZ.d)()), jZ = (ZZ, fZ, QZ) => {
          switch (ZZ) {
            case "replayViewer":
              return HZ;
            case "developerTools":
              return (0, pZ.f)(AZ);
            case "texturePack":
              return rZ.featureFlags.settings.canChangeTexturePack;
            case "VK":
              return rZ.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return rZ.featureFlags.useSocialFeatures || null !== AZ.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== oZ.siteUsed;
            case "controller":
              return rZ.featureFlags.useControllerSupport && (wZ || "controller" === fZ);
            case "feedback":
              return QZ;
            default:
              return !0
          }
        }, BZ = UZ.tab, Zf = Object.keys(cZ.e).filter((ZZ => jZ(ZZ, BZ, SZ || mZ))), ff = Zf.includes(BZ) ? BZ : Qy(HZ), [Qf, af] = (0, aZ.useState)(!1), sf = (0, aZ.useRef)(null);
        if (Qf !== fZ)
          if (af(fZ), VZ.current++, fZ) {
            var Gf;
            const ZZ = KZ.e.get("openSettingsCategory");
            xZ.current = ZZ, lZ(SZ);
            const fZ = (0, bZ.k)() ? ay.get(HZ) : void 0,
              QZ = sf.current,
              aZ = QZ && vZ.f.stack().includes(QZ.screen) ? QZ.tab : null,
              sZ = null !== (Gf = null !== ZZ && void 0 !== ZZ ? ZZ : aZ) && void 0 !== Gf ? Gf : fZ;
            sf.current = null, kZ({
              tab: void 0 !== sZ && jZ(sZ, sZ, SZ) ? sZ : Qy(HZ),
              seq: UZ.seq + 1
            }), OZ(null)
          } else {
            const ZZ = vZ.f.stack().find((ZZ => "page" === ZZ.kind && ZZ.page === zZ.s.SETTINGS));
            sf.current = ZZ ? {
              tab: ff,
              screen: ZZ
            } : null
          }(0, qZ.i)("toggleFullCoordinateOverlay", (() => {
            const ZZ = eZ("showCoordinates") && eZ("showChunkCoordinates") && eZ("showFPS");
            EZ("showCoordinates", !ZZ), EZ("showChunkCoordinates", !ZZ), EZ("showFPS", !ZZ)
          }));
        const pf = null !== MZ && void 0 !== MZ ? MZ : LZ;
        (0, aZ.useEffect)((() => {
          if (fZ && null !== pf) return function(ZZ) {
            if (PZ) return () => {};
            let fZ = null,
              QZ = null;
            const aZ = () => {
                var ZZ;
                null !== QZ && (clearTimeout(QZ), QZ = null), null === (ZZ = fZ) || void 0 === ZZ || ZZ.disconnect(), fZ = null
              },
              sZ = () => {
                const fZ = DZ(ZZ);
                null !== fZ && (PZ = !0, aZ(), (0, iZ.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: TZ(window.location.hostname, FZ(fZ))
                }))
              };
            return QZ = setTimeout((() => {
              QZ = null, sZ(), PZ || (fZ = new MutationObserver(sZ), fZ.observe(ZZ, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), aZ
          }(pf)
        }), [fZ, pf]), (0, aZ.useLayoutEffect)((() => {
          null !== dZ.current && (dZ.current.scrollTop = 0)
        }), [UZ.seq]), (0, aZ.useEffect)((() => {
          if ((0, hZ.I)(tZ)) return;
          const [ZZ, fZ] = (0, IZ.g)(), [QZ, aZ] = (0, nZ.d)(tZ), sZ = (0, JZ.e)(tZ[0], ZZ, QZ), GZ = (0, JZ.e)(tZ[1], fZ, aZ);
          gZ.gameBridge.send("setChunkAddDistance", {
            horizontal: sZ,
            vertical: GZ
          })
        }), [tZ]);
        const yf = (0, aZ.useCallback)((ZZ => {
            OZ((() => ZZ))
          }), []),
          rf = (0, aZ.useRef)(!1),
          Nf = (0, aZ.useRef)(null),
          gf = (0, aZ.useCallback)((async () => {
            const ZZ = RZ.current;
            if (null !== ZZ) {
              RZ.current = null, OZ(null), rf.current = !0;
              try {
                await ZZ()
              } finally {
                rf.current = !1;
                const ZZ = Nf.current;
                Nf.current = null, ZZ && (0, uZ.y)(vZ.f.stack()) === zZ.s.SETTINGS && ZZ()
              }
            }
          }), []),
          If = (0, aZ.useCallback)((async ZZ => {
            ay.set(HZ, ZZ);
            const fZ = ++VZ.current;
            ZZ !== ff && await gf(), fZ === VZ.current && kZ((fZ => ({
              tab: ZZ,
              seq: fZ.seq + 1
            })))
          }), [HZ, ff, gf]);
        return (0, aZ.useEffect)((() => {
          if (null !== sZ) {
            if (KZ.e.set({
                openSettingsCategory: null
              }), xZ.current === sZ) return xZ.current = null, void ay.set(HZ, sZ);
            If(sZ)
          }
        }), [sZ, HZ, If]), (0, aZ.useEffect)((() => {
          if (!fZ) return;
          const ZZ = vZ.f.registerHold((ZZ => rf.current ? (Nf.current = ZZ, !0) : null !== RZ.current && (Nf.current = ZZ, gf(), !0)));
          return () => {
            ZZ(), Nf.current = null, gf()
          }
        }), [fZ, gf]), fZ ? (0, nQ.jsx)(IQ.h, {
          tabs: Zf.map((ZZ => ({
            value: ZZ,
            icon: cZ.e[ZZ].icon,
            label: WZ(cZ.e[ZZ].displayName)
          }))),
          value: ff,
          ariaLabel: WZ("general:settings"),
          swipeable: !0,
          tabsRef: XZ,
          tallTabs: !0,
          onChange: ZZ => {
            If(ZZ)
          },
          children: (0, nQ.jsx)("div", {
            ref: dZ,
            className: "SettingsMenu",
            children: (0, nQ.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, nQ.jsx)(fy, {
                tab: ff,
                inGame: HZ,
                minChunkAddDist: null !== tZ && void 0 !== tZ ? tZ : sy,
                setApplySettingsCallback: yf
              }, ff), null !== YZ && (0, nQ.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, nQ.jsx)(CQ.d, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    gf()
                  },
                  children: WZ("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var py = QZ(4818);

    function yy() {
      const {
        userContext: ZZ
      } = (0, GZ.d)();
      return (0, nQ.jsxs)("div", {
        className: "CharacterCustomisationLoading",
        children: [(0, nQ.jsx)("div", {
          className: "CharacterCustomisationLoadingItems"
        }), (0, nQ.jsx)("div", {
          className: "CharacterCustomisationLoadingFigure",
          children: (0, nQ.jsx)(py.d, {
            outfit: ZZ.getPlayerCosmetics()
          })
        })]
      })
    }
    var ry = QZ(4853),
      Ny = QZ(3344),
      gy = QZ(39792),
      Iy = QZ(5055);
    const Cy = (0, aZ.lazy)((() => (0, ry.b)((ZZ => ZZ.loadCharacterCustomisationUI()), (ZZ => ZZ.CharacterCustomisationUI)))),
      Ky = "openCustomisationTab";

    function vy(ZZ) {
      var fZ, QZ, sZ;
      let {
        show: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, NZ.J)(), {
        userContext: rZ
      } = (0, GZ.d)(), gZ = (0, Ka.usePurchasesAllowed)(), IZ = (0, aZ.useRef)(null);
      var CZ, KZ;
      rZ !== pf.NULL_USER_CONTEXT && (null === (fZ = IZ.current) || void 0 === fZ ? void 0 : fZ.whamm) !== rZ.whamm && (IZ.current = {
        whamm: rZ.whamm,
        mountKey: (null !== (CZ = null === (KZ = IZ.current) || void 0 === KZ ? void 0 : KZ.mountKey) && void 0 !== CZ ? CZ : -1) + 1
      });
      const [vZ, uZ] = (0, aZ.useState)("characters"), [hZ, oZ] = (0, aZ.useState)({
        tab: "characters",
        seq: 0
      }), nZ = ZZ => {
        oZ((fZ => ({
          tab: ZZ,
          seq: fZ.seq + 1
        })))
      };
      (0, qZ.i)(Ky, nZ);
      const JZ = null !== (0, Iy.o)(),
        cZ = rZ.getOwnedCosmeticPacks(),
        bZ = zZ.oc.filter((ZZ => "pet" === ZZ || "aura" === ZZ || "hands" === ZZ || "walk" === ZZ ? JZ || (0, Ny.o)(ZZ).some((fZ => fZ !== `${ZZ}_none` && (0, Ny.B)(ZZ, fZ, cZ))) : "cape" !== ZZ && "nameColour" !== ZZ || ((0, kQ.b)(rZ.getPlayerRanks()) || gZ || "cape" === ZZ && (0, Ny.o)(ZZ).some((fZ => !(0, Ny.q)(ZZ, fZ) && (0, Ny.B)(ZZ, fZ, cZ)))))).join(),
        AZ = (0, aZ.useMemo)((() => bZ.split(",")), [bZ]);
      return pZ ? (0, nQ.jsx)(IQ.h, {
        tabs: AZ.map((ZZ => ({
          value: ZZ,
          icon: zZ.Q[ZZ],
          label: yZ(zZ.T[ZZ])
        }))),
        value: vZ,
        ariaLabel: yZ("general:customize"),
        reselectable: !0,
        onChange: nZ,
        children: (0, nQ.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, nQ.jsx)("div", {
            className: "CharCustomisationMain",
            children: (0, nQ.jsx)(aZ.Suspense, {
              fallback: (0, nQ.jsx)(yy, {}),
              children: (0, nQ.jsx)(Cy, {
                sections: AZ,
                jump: hZ,
                onSectionShown: uZ
              }, null !== (QZ = null === (sZ = IZ.current) || void 0 === sZ ? void 0 : sZ.mountKey) && void 0 !== QZ ? QZ : 0)
            })
          })
        })
      }) : null
    }
    var uy = QZ(39794),
      qy = QZ(7453),
      zy = QZ(6841),
      hy = QZ(6900),
      oy = QZ(13401),
      ny = QZ(39800),
      Jy = QZ(39809),
      cy = QZ(10249),
      by = QZ(2820),
      Ay = QZ(8475);

    function Wy(ZZ) {
      let {
        item: fZ,
        size: QZ
      } = ZZ;
      const {
        image: aZ,
        schematicId: sZ,
        imageColour: GZ
      } = fZ;
      if (sZ) return (0, nQ.jsx)("div", {
        className: "ShopSchematic",
        style: QZ && {
          width: `${QZ.width}rem`,
          height: `${QZ.height}rem`
        },
        children: (0, nQ.jsx)(Ay.e, {
          game: {
            schematicId: sZ
          }
        })
      });
      if ((0, cy.l)(aZ)) {
        const ZZ = QZ && `${QZ.height}rem`;
        return (0, nQ.jsx)("img", {
          src: Va.j[aZ],
          style: QZ && {
            width: ZZ,
            height: ZZ
          },
          alt: aZ,
          draggable: !1
        })
      }
      var pZ, yZ, rZ;
      if ((0, by.h)(aZ)) return QZ ? (0, nQ.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${QZ.width}rem`,
          height: "0",
          minHeight: `${QZ.height}rem`
        },
        children: (0, nQ.jsx)(by.d, {
          itemName: aZ,
          amount: null !== (pZ = fZ.amount) && void 0 !== pZ ? pZ : 0,
          amountFontSize: QZ.height / 4 + "rem",
          enchantmentTier: null === (yZ = fZ.enchant) || void 0 === yZ ? void 0 : yZ.tier
        })
      }) : (0, nQ.jsx)(by.d, {
        itemName: aZ,
        amount: 0,
        enchantmentTier: null === (rZ = fZ.enchant) || void 0 === rZ ? void 0 : rZ.tier
      });
      const NZ = aZ.slice(-4);
      return ".jpg" === NZ || ".png" === NZ ? (0, nQ.jsx)(Sy, {
        image: aZ,
        width: null === QZ || void 0 === QZ ? void 0 : QZ.width
      }) : (0, nQ.jsx)(KQ.d, {
        name: aZ,
        className: "SelectedItemImage",
        style: {
          color: GZ
        }
      })
    }

    function Sy(ZZ) {
      let {
        image: fZ,
        width: QZ
      } = ZZ;
      const {
        gameNameWithVariation: aZ
      } = (0, os.i)("connectedGame"), sZ = fZ.endsWith(".jpg");
      return (0, nQ.jsx)("img", {
        className: Aa()({
          ShopPixelImage: !sZ
        }),
        style: void 0 === QZ ? void 0 : {
          width: `${sZ?1.6*QZ:QZ}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,UQ.Lb)(aZ)}/${fZ}`,
        alt: fZ,
        draggable: !1
      })
    }
    var Ly = QZ(2913),
      ey = QZ(39647),
      My = QZ(2593),
      Xy = QZ(39825),
      dy = QZ(1571),
      Ey = QZ(2237),
      ty = QZ(13502),
      iy = QZ(4590),
      Hy = QZ(4594),
      Py = QZ(39829);
    const Uy = [{
      threshold: 1e12,
      suffix: "T"
    }, {
      threshold: 1e9,
      suffix: "B"
    }, {
      threshold: 1e6,
      suffix: "M"
    }, {
      threshold: 1e3,
      suffix: "K"
    }];

    function ky(ZZ) {
      for (const {
          threshold: fZ,
          suffix: QZ
        }
        of Uy)
        if (ZZ >= fZ) {
          const aZ = ZZ / fZ;
          return aZ >= 100 ? `${Math.floor(aZ)}${QZ}` : aZ >= 10 ? `${aZ.toFixed(1).replace(/\.0$/,"")}${QZ}` : `${aZ.toFixed(2).replace(/\.?0+$/,"")}${QZ}`
        } return String(ZZ)
    }
    const Vy = {
        normal: "0.8em",
        big: "1em"
      },
      Dy = (0, aZ.memo)((function(ZZ) {
        let {
          item: fZ,
          amount: QZ = 0,
          size: aZ = "normal",
          tier: sZ = null
        } = ZZ;
        return (0, nQ.jsx)("div", {
          className: Aa()("SmpSlot", `SmpSlot-${aZ}`),
          children: fZ && (0, nQ.jsx)(by.d, {
            itemName: fZ,
            amount: QZ > 1 ? QZ : 0,
            amountFontSize: Vy[aZ],
            enchantmentTier: sZ
          })
        })
      }));

    function Yy(ZZ) {
      let {
        enchant: fZ
      } = ZZ;
      const QZ = fZ ? (0, ny.j)(fZ.enchantments) : [];
      return 0 === QZ.length ? null : (0, nQ.jsx)("small", {
        className: "SmpEnchantments",
        children: QZ.map((ZZ => {
          let [QZ, aZ] = ZZ;
          return (0, nQ.jsxs)("span", {
            children: [(0, nQ.jsx)(My.c, {
              text: [{
                icon: (0, ny.g)(QZ, null === fZ || void 0 === fZ ? void 0 : fZ.enchantmentData)
              }]
            }), (0, ny.i)(QZ, aZ)]
          }, QZ)
        }))
      })
    }

    function Oy(ZZ) {
      let {
        amount: fZ,
        exact: QZ = !1,
        className: aZ
      } = ZZ;
      return (0, nQ.jsxs)("span", {
        className: Aa()("SmpGold", aZ),
        children: [(0, nQ.jsx)("span", {
          className: "SmpCoin",
          children: (0, nQ.jsx)(by.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), QZ ? fZ.toLocaleString("en-US") : ky(fZ)]
      })
    }

    function Fy(ZZ) {
      let {
        className: fZ,
        children: QZ
      } = ZZ;
      return (0, nQ.jsx)(Sa.d, {
        level: 3,
        size: "medium",
        surface: "raised",
        className: fZ,
        children: QZ
      })
    }

    function Ty(ZZ) {
      let {
        className: fZ,
        children: QZ,
        ...aZ
      } = ZZ;
      return (0, nQ.jsx)(Sa.d, {
        ...aZ,
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: fZ,
        children: QZ
      })
    }

    function Ry(ZZ) {
      let {
        count: fZ = 5,
        grid: QZ = !1
      } = ZZ;
      return (0, nQ.jsx)("div", {
        className: QZ ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: fZ
        }, ((ZZ, fZ) => (0, nQ.jsxs)(Fy, {
          className: Aa()(QZ ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, nQ.jsx)("div", {
            className: Aa()("SmpSlot", QZ ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, nQ.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, nQ.jsx)("b", {}), (0, nQ.jsx)("small", {})]
          }), (0, nQ.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, fZ)))
      })
    }

    function my(ZZ) {
      let {
        title: fZ,
        children: QZ
      } = ZZ;
      return (0, nQ.jsxs)(Sa.d, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, nQ.jsx)("b", {
          children: fZ
        }), QZ && (0, nQ.jsx)("small", {
          children: QZ
        })]
      })
    }

    function ly(ZZ) {
      let {
        entry: fZ
      } = ZZ;
      return (0, nQ.jsx)(my, {
        title: (0, nQ.jsx)(My.c, {
          text: fZ.item.customTitle
        }),
        children: (0, nQ.jsx)(My.c, {
          text: fZ.item.description
        })
      })
    }

    function xy(ZZ) {
      return 0 === ZZ.options.length ? null : (0, nQ.jsx)(Cp.d, {
        ...ZZ,
        className: Aa()("SmpChoice", ZZ.className),
        reselectable: !0
      })
    }

    function wy() {
      return (0, nQ.jsx)("span", {
        className: "SmpLoader",
        children: (0, nQ.jsx)(qQ.d, {})
      })
    }

    function jy(ZZ) {
      let {
        value: fZ,
        onChange: QZ,
        min: sZ = 1,
        max: GZ,
        step: pZ = 1,
        label: yZ
      } = ZZ;
      const rZ = (0, aZ.useRef)(null),
        NZ = (0, aZ.useRef)(fZ);
      NZ.current = fZ;
      const [gZ, IZ] = (0, aZ.useState)(null), CZ = ZZ => Math.max(sZ, Math.min(GZ, Math.floor(ZZ))), KZ = ZZ => {
        const fZ = NZ.current,
          aZ = "function" === typeof pZ ? pZ(fZ, ZZ) : pZ,
          sZ = CZ(fZ + aZ * ZZ);
        NZ.current = sZ, QZ(sZ)
      };
      (0, aZ.useEffect)((() => {
        if (null === gZ) return;
        let ZZ;
        const fZ = () => {
            IZ(null)
          },
          QZ = setTimeout((() => {
            ZZ = setInterval((() => {
              KZ(gZ);
              const ZZ = NZ.current;
              (gZ > 0 ? ZZ >= GZ : ZZ <= sZ) && fZ()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", fZ), window.addEventListener("pointercancel", fZ), window.addEventListener("blur", fZ), () => {
          clearTimeout(QZ), clearInterval(ZZ), window.removeEventListener("pointerup", fZ), window.removeEventListener("pointercancel", fZ), window.removeEventListener("blur", fZ)
        }
      }), [gZ]), (0, aZ.useEffect)((() => {
        const ZZ = rZ.current;
        ZZ && document.activeElement !== ZZ && ZZ.value !== String(fZ) && (ZZ.value = String(fZ))
      }), [fZ]), (0, aZ.useEffect)((() => {
        const ZZ = rZ.current;
        if (!ZZ) return;
        const fZ = () => {
          ZZ.value = String(NZ.current)
        };
        return ZZ.addEventListener("blur", fZ), () => {
          ZZ.removeEventListener("blur", fZ)
        }
      }), []);
      const vZ = ZZ => (0, nQ.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${ZZ>0?"More":"Less"} ${yZ}`,
        disabled: ZZ > 0 ? fZ >= GZ : fZ <= sZ,
        onPointerDown: fZ => {
          0 === fZ.button && (KZ(ZZ), IZ(ZZ))
        },
        onKeyDown: fZ => {
          "Enter" !== fZ.key && " " !== fZ.key || KZ(ZZ)
        },
        onContextMenu: ZZ => {
          ZZ.preventDefault()
        },
        children: ZZ > 0 ? "+" : "\u2212"
      });
      return (0, nQ.jsxs)("div", {
        className: "SmpStepper",
        children: [vZ(-1), (0, nQ.jsx)(uQ.e, {
          className: "SmpStepperInput",
          domRef: rZ,
          defaultValue: String(fZ),
          ariaLabel: yZ,
          type: "text",
          blurOnEnter: !0,
          onValueChange: ZZ => {
            const fZ = ZZ.replace(/[^\d]/g, "");
            rZ.current && fZ !== ZZ && (rZ.current.value = fZ), "" !== fZ && QZ(CZ(Number(fZ)))
          }
        }), vZ(1)]
      })
    }

    function By(ZZ) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, ZZ))) - 1))
    }
    var Zr = QZ(39836),
      fr = QZ(764);
    const Qr = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    fr.s, UQ.zc.length;
    new Map;
    var ar = QZ(6709);

    function sr(ZZ, fZ) {
      var QZ;
      return fZ && (null === (QZ = ZZ[fZ]) || void 0 === QZ ? void 0 : QZ.smp) || null
    }

    function Gr(ZZ, fZ) {
      const QZ = [];
      for (const sZ of (0, Py.m)(ZZ)) {
        var aZ;
        const GZ = ZZ[sZ];
        (null === (aZ = GZ.smp) || void 0 === aZ ? void 0 : aZ.kind) === fZ && QZ.push({
          key: sZ,
          item: GZ,
          meta: GZ.smp
        })
      }
      return QZ
    }

    function pr(ZZ, fZ) {
      var QZ;
      return null !== (QZ = Gr(ZZ, fZ)[0]) && void 0 !== QZ ? QZ : null
    }
    const yr = "50% 0% 50% 0%",
      rr = [{
        divisor: 864e5,
        suffix: "d"
      }, {
        divisor: 36e5,
        suffix: "h"
      }, {
        divisor: 6e4,
        suffix: "m"
      }, {
        divisor: 1e3,
        suffix: "s"
      }];

    function Nr(ZZ) {
      const fZ = ZZ - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: QZ,
          suffix: aZ
        }
        of rr)
        if (fZ >= QZ) return `${Math.floor(fZ/QZ)}${aZ}`;
      return "<1s"
    }

    function gr(ZZ) {
      const fZ = ZZ.map(oy.d),
        QZ = [];
      return fZ.forEach(((ZZ, aZ) => {
        const sZ = function(ZZ) {
            const fZ = ZZ.match(/\d+/);
            return fZ ? Number(fZ[0]) : 0
          }(ZZ),
          GZ = aZ === fZ.length - 1;
        (GZ || 1 === sZ || 10 === sZ || 100 === sZ) && QZ.push({
          label: ZZ,
          quantity: sZ,
          isAll: GZ
        })
      })), QZ
    }
    let Ir = null;

    function Cr(ZZ, fZ) {
      const QZ = fZ.trim().toLowerCase();
      if (!QZ) return [];
      const aZ = ZZ => {
          if (ZZ === QZ) return 0;
          if (ZZ.startsWith(QZ)) return 1;
          const fZ = ZZ.indexOf(QZ);
          return -1 === fZ ? -1 : 2 + fZ
        },
        sZ = [];
      for (const yZ of ZZ) {
        const ZZ = [aZ(yZ.lowerLabel), aZ(yZ.lowerName)].filter((ZZ => -1 !== ZZ));
        ZZ.length && sZ.push({
          item: yZ,
          rank: Math.min(...ZZ)
        })
      }
      if (sZ.length > 0) return sZ.sort(((ZZ, fZ) => ZZ.rank - fZ.rank)).map((ZZ => ZZ.item));
      const GZ = [...QZ],
        pZ = ZZ => {
          let fZ = 0;
          for (const QZ of GZ) {
            if (fZ = ZZ.indexOf(QZ, fZ), -1 === fZ) return !1;
            fZ++
          }
          return !0
        };
      return ZZ.filter((ZZ => pZ(ZZ.lowerLabel) || pZ(ZZ.lowerName)))
    }

    function Kr(ZZ, fZ) {
      var QZ;
      return null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ[fZ]) && void 0 !== QZ ? QZ : fZ
    }

    function vr(ZZ, fZ) {
      const QZ = ZZ.userInput;
      return void 0 !== fZ && "dropdown" === (null === QZ || void 0 === QZ ? void 0 : QZ.type) && QZ.dropdownOptions.map(oy.d).includes(fZ) ? fZ : function(ZZ) {
        const fZ = ZZ.userInput;
        if ("dropdown" !== (null === fZ || void 0 === fZ ? void 0 : fZ.type) || 0 === fZ.dropdownOptions.length) return null;
        const QZ = fZ.dropdownOptions.map(oy.d);
        return fZ.initialValue && QZ.includes(fZ.initialValue) ? fZ.initialValue : QZ[QZ.length - 1]
      }(ZZ)
    }

    function ur(ZZ) {
      return void 0 === ZZ ? "" : JSON.stringify(ZZ)
    }
    const qr = (0, aZ.createContext)(null);

    function zr() {
      return (0, aZ.useContext)(qr)
    }
    var hr = QZ(5969);
    const or = (0, aZ.memo)((function(ZZ) {
        let {
          name: fZ,
          label: QZ,
          onPick: aZ
        } = ZZ;
        return (0, nQ.jsxs)(Ty, {
          className: "SmpCatalogueTile",
          title: QZ,
          onClick: () => {
            aZ(fZ)
          },
          children: [(0, nQ.jsx)(Dy, {
            item: fZ,
            size: "big"
          }), (0, nQ.jsx)("span", {
            children: QZ
          })]
        })
      })),
      nr = (0, aZ.memo)((function(ZZ) {
        let {
          items: fZ,
          query: QZ,
          onPick: sZ
        } = ZZ;
        const {
          t: GZ
        } = (0, NZ.J)(), [pZ, yZ] = (0, aZ.useState)(new Set), rZ = (0, aZ.useMemo)((() => function(ZZ) {
          const fZ = new Map;
          for (const QZ of ZZ) {
            let ZZ = fZ.get(QZ.category);
            ZZ || (ZZ = [], fZ.set(QZ.category, ZZ)), ZZ.push(QZ)
          }
          return [...Qr, "other"].filter((ZZ => fZ.has(ZZ))).map((ZZ => ({
            category: ZZ,
            items: fZ.get(ZZ)
          })))
        }(fZ)), [fZ]), gZ = (0, aZ.useMemo)((() => Cr(fZ, QZ).slice(0, 60)), [fZ, QZ]);
        return QZ.trim() ? 0 === gZ.length ? (0, nQ.jsx)(my, {
          title: GZ("smpShop:noItemsFound", {
            query: QZ.trim()
          }),
          children: GZ("smpShop:tryShorterName")
        }) : (0, nQ.jsx)(hr.e, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: yr,
          observerUpdateDeps: [QZ],
          children: gZ.map((ZZ => (0, nQ.jsx)(or, {
            name: ZZ.name,
            label: ZZ.label,
            onPick: sZ
          }, ZZ.name)))
        }) : (0, nQ.jsx)(nQ.Fragment, {
          children: rZ.map((ZZ => {
            let {
              category: fZ,
              items: QZ
            } = ZZ;
            const aZ = pZ.has(fZ) || QZ.length <= 48,
              rZ = aZ ? QZ : QZ.slice(0, 48);
            return (0, nQ.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, nQ.jsxs)("h4", {
                children: [GZ("other" === fZ ? "smpShop:otherItems" : `creativeInventory:${fZ}`), !aZ && (0, nQ.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    yZ(new Set([...pZ, fZ]))
                  },
                  children: GZ("smpShop:showAll", {
                    count: QZ.length
                  })
                })]
              }), (0, nQ.jsx)(hr.e, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: yr,
                observerUpdateDeps: [aZ],
                children: rZ.map((ZZ => (0, nQ.jsx)(or, {
                  name: ZZ.name,
                  label: ZZ.label,
                  onPick: sZ
                }, ZZ.name)))
              })]
            }, fZ)
          }))
        })
      }));

    function Jr(ZZ, fZ) {
      const {
        searched: QZ,
        shown: sZ,
        searchFor: GZ,
        loading: pZ
      } = function(ZZ, fZ) {
        var QZ;
        const sZ = zr(),
          [GZ, pZ] = (0, aZ.useState)(void 0),
          yZ = (0, aZ.useRef)(void 0),
          rZ = (0, aZ.useRef)(0),
          NZ = (0, aZ.useRef)(void 0),
          gZ = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.meta.item) && void 0 !== QZ ? QZ : null,
          IZ = !!ZZ && sZ.isPending(ZZ.key);
        (0, aZ.useEffect)((() => {
          if (!ZZ || IZ || !fZ || void 0 === GZ || GZ === gZ) return;
          const QZ = GZ === yZ.current && sZ.gaveUpAt(ZZ.key) > rZ.current && NZ.current !== GZ;
          (GZ !== yZ.current || QZ) && sZ.act(ZZ.key, null !== GZ && void 0 !== GZ ? GZ : "*", QZ) && (QZ && (NZ.current = GZ), yZ.current = GZ, rZ.current = Date.now())
        }), [ZZ, IZ, fZ, GZ, gZ, sZ]);
        const CZ = (0, aZ.useCallback)((ZZ => {
            yZ.current = void 0, NZ.current = void 0, pZ(ZZ)
          }), []),
          KZ = void 0 !== GZ && GZ !== gZ && (IZ || yZ.current !== GZ);
        return {
          searched: gZ,
          shown: KZ ? GZ : gZ,
          searchFor: CZ,
          loading: KZ || IZ || null !== gZ && !fZ
        }
      }(ZZ, fZ), yZ = (0, aZ.useMemo)((() => function() {
        var ZZ;
        let fZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          aZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const sZ = `${(0,ar.h)()}\x1f${fZ.join("\x1e")}\x1f${QZ.join("\x1e")}\x1f${JSON.stringify(aZ)}`;
        if ((null === (ZZ = Ir) || void 0 === ZZ ? void 0 : ZZ.key) === sZ) return Ir.items;
        const GZ = new Set(QZ),
          pZ = new Set,
          yZ = [],
          rZ = (ZZ, fZ) => {
            var QZ;
            if (!ZZ || pZ.has(ZZ) || GZ.has(ZZ)) return;
            pZ.add(ZZ);
            const sZ = null !== (QZ = aZ[ZZ]) && void 0 !== QZ ? QZ : ZZ;
            yZ.push({
              name: ZZ,
              label: sZ,
              lowerLabel: sZ.toLowerCase(),
              lowerName: ZZ.toLowerCase(),
              category: fZ
            })
          };
        for (const gZ of (0, Zr.creativeItemIds)()) {
          var NZ;
          (0, Zr.itemIsDisabled)(gZ, !0, !0, !1) || (0, Zr.showOnlyInCreativeSearch)(gZ) || rZ((0, ar.g)(gZ), null !== (NZ = (0, Zr.creativeCategoryOf)(gZ)) && void 0 !== NZ ? NZ : "other")
        }
        for (const gZ of fZ) rZ(gZ, "other");
        return Ir = {
          key: sZ,
          items: yZ
        }, yZ
      }(null === ZZ || void 0 === ZZ ? void 0 : ZZ.meta.extra, null === ZZ || void 0 === ZZ ? void 0 : ZZ.meta.excluded, null === ZZ || void 0 === ZZ ? void 0 : ZZ.meta.names)), [null === ZZ || void 0 === ZZ ? void 0 : ZZ.meta.extra, null === ZZ || void 0 === ZZ ? void 0 : ZZ.meta.excluded, null === ZZ || void 0 === ZZ ? void 0 : ZZ.meta.names]), [rZ, NZ] = (0, aZ.useState)(""), [gZ, IZ] = (0, aZ.useState)(0), [CZ, KZ] = (0, aZ.useState)("recent"), vZ = (0, aZ.useCallback)((ZZ => {
        NZ(""), IZ((ZZ => ZZ + 1)), GZ(ZZ)
      }), [GZ]), uZ = "browse" === CZ || "" !== rZ.trim();
      return {
        searched: QZ,
        shown: sZ,
        searchFor: GZ,
        loading: pZ,
        catalogue: yZ,
        names: null === ZZ || void 0 === ZZ ? void 0 : ZZ.meta.names,
        query: rZ,
        setQuery: NZ,
        searchBoxKey: gZ,
        pickItem: vZ,
        setView: KZ,
        browsing: uZ
      }
    }

    function cr(ZZ) {
      let {
        browser: fZ,
        children: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, NZ.J)(), sZ = zr();
      return (0, nQ.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, nQ.jsx)("div", {
          className: "SmpSearch",
          children: (0, nQ.jsx)(uQ.e, {
            className: "SmpSearchInput",
            placeholderText: aZ("smpShop:searchPlaceholder"),
            defaultValue: fZ.query,
            onValueChange: ZZ => {
              fZ.setQuery(ZZ), fZ.searched && ZZ.trim() && fZ.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const ZZ = Cr(fZ.catalogue, fZ.query)[0];
              ZZ ? fZ.pickItem(ZZ.name) : fZ.query.trim() && sZ.notify(aZ("smpShop:noItemsFound", {
                query: fZ.query.trim()
              }))
            }
          }, fZ.searchBoxKey)
        }), QZ]
      })
    }

    function br(ZZ) {
      let {
        browser: fZ,
        recentLabel: QZ,
        children: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, NZ.J)();
      return (0, nQ.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, nQ.jsx)(xy, {
          options: [{
            value: "recent",
            label: QZ
          }, {
            value: "browse",
            label: sZ("smpShop:browseItems")
          }],
          value: fZ.browsing ? "browse" : "recent",
          onChange: fZ.setView,
          ariaLabel: sZ("smpShop:show")
        }), !fZ.browsing && aZ]
      })
    }

    function Ar(ZZ) {
      let {
        item: fZ,
        names: QZ,
        summary: aZ,
        onBack: sZ,
        children: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, NZ.J)();
      return (0, nQ.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, nQ.jsx)(CQ.b, {
          className: "SmpBackButton",
          onClick: sZ,
          children: pZ("general:back")
        }), (0, nQ.jsx)(Dy, {
          item: fZ,
          size: "big"
        }), (0, nQ.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, nQ.jsx)("b", {
            children: Kr(QZ, fZ)
          }), aZ && (0, nQ.jsx)("small", {
            children: aZ
          })]
        }), GZ]
      })
    }

    function Wr(ZZ) {
      let {
        browser: fZ,
        className: QZ,
        action: aZ,
        above: sZ,
        list: GZ,
        summary: pZ,
        recentLabel: yZ,
        listControls: rZ,
        onBack: NZ
      } = ZZ;
      return (0, nQ.jsxs)("div", {
        className: Aa()("SmpScreen", QZ),
        children: [(0, nQ.jsx)(cr, {
          browser: fZ,
          children: aZ
        }), fZ.shown && (0, nQ.jsx)(Ar, {
          item: fZ.shown,
          names: fZ.names,
          summary: !fZ.loading && pZ,
          onBack: () => {
            null === NZ || void 0 === NZ || NZ(), fZ.searchFor(null)
          },
          children: rZ
        }), sZ, fZ.shown ? GZ : (0, nQ.jsxs)(nQ.Fragment, {
          children: [(0, nQ.jsx)(br, {
            browser: fZ,
            recentLabel: yZ,
            children: rZ
          }), fZ.browsing ? (0, nQ.jsx)(nr, {
            items: fZ.catalogue,
            query: fZ.query,
            onPick: fZ.pickItem
          }) : GZ]
        })]
      })
    }

    function Sr(ZZ, fZ) {
      const QZ = ZZ.map((ZZ => {
        let {
          meta: fZ
        } = ZZ;
        return fZ.pricePerItem
      }));
      return "min" === fZ ? Math.min(...QZ) : Math.max(...QZ)
    }
    var Lr = QZ(10808);
    const er = (0, aZ.memo)((function(ZZ) {
      var fZ, QZ, aZ;
      const {
        t: sZ
      } = (0, NZ.J)(), GZ = null === ZZ.seller, pZ = ZZ.quantity * ZZ.pricePerItem;
      return (0, nQ.jsxs)(Fy, {
        className: ZZ.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, nQ.jsx)(Dy, {
          item: ZZ.item,
          amount: ZZ.quantity,
          size: ZZ.grid ? "big" : "normal",
          tier: null !== (fZ = null === (QZ = ZZ.enchant) || void 0 === QZ ? void 0 : QZ.tier) && void 0 !== fZ ? fZ : null
        }), (0, nQ.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, nQ.jsx)("b", {
            children: (0, nQ.jsx)(My.c, {
              text: null !== (aZ = ZZ.title) && void 0 !== aZ ? aZ : `${ZZ.quantity}x ${ZZ.item}`
            })
          }), (0, nQ.jsx)(Yy, {
            enchant: ZZ.enchant
          }), (0, nQ.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, nQ.jsx)("span", {
              children: GZ ? sZ("smpShop:you") : (0, nQ.jsx)(My.c, {
                text: [{
                  entityName: ZZ.seller
                }]
              })
            }), (0, nQ.jsx)("span", {
              children: sZ("smpShop:timeLeft", {
                time: Nr(ZZ.expiresAt)
              })
            })]
          })]
        }), (0, nQ.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, nQ.jsx)(Oy, {
            amount: ZZ.pricePerItem
          }), (0, nQ.jsx)("small", {
            children: sZ("smpShop:each")
          })]
        }), (0, nQ.jsx)(CQ.d, {
          className: "SmpBuyButton",
          disabled: GZ || !ZZ.canAfford && !ZZ.busy,
          loading: ZZ.busy,
          onClick: () => {
            ZZ.onBuy(ZZ.itemKey)
          },
          children: GZ ? sZ("smpShop:yours") : (0, nQ.jsx)(Oy, {
            amount: pZ
          })
        })]
      })
    }));

    function Mr(ZZ) {
      let {
        view: fZ,
        onChange: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, NZ.J)();
      return (0, nQ.jsx)(Cp.d, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: aZ("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, nQ.jsx)(KQ.d, {
            name: "list"
          }),
          ariaLabel: aZ("smpShop:listView")
        }, {
          value: "grid",
          label: (0, nQ.jsx)(KQ.d, {
            name: "grid-2"
          }),
          ariaLabel: aZ("smpShop:gridView")
        }],
        value: fZ,
        onChange: QZ
      })
    }

    function Xr(ZZ) {
      let {
        entries: fZ,
        view: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, NZ.J)(), sZ = zr(), GZ = "grid" === QZ;
      return (0, nQ.jsxs)(nQ.Fragment, {
        children: [!GZ && (0, nQ.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, nQ.jsx)("span", {}), (0, nQ.jsx)("span", {
            children: aZ("smpShop:columnItem")
          }), (0, nQ.jsx)("span", {
            children: aZ("smpShop:columnPriceEach")
          }), (0, nQ.jsx)("span", {
            children: aZ("smpShop:columnTotal")
          })]
        }), (0, nQ.jsx)(hr.e, {
          lazyLoadedClassName: GZ ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: yr,
          observerUpdateDeps: [fZ.length],
          children: fZ.map((ZZ => {
            let {
              key: fZ,
              item: QZ,
              meta: aZ
            } = ZZ;
            const pZ = aZ.quantity * aZ.pricePerItem;
            return (0, nQ.jsx)(er, {
              itemKey: fZ,
              item: aZ.item,
              title: QZ.customTitle,
              quantity: aZ.quantity,
              pricePerItem: aZ.pricePerItem,
              seller: aZ.seller,
              expiresAt: aZ.expiresAt,
              enchant: QZ.enchant,
              busy: sZ.isPending(fZ) || null !== aZ.seller && !1 === QZ.canBuy,
              canAfford: sZ.canAfford(QZ, pZ),
              grid: GZ,
              onBuy: sZ.act
            }, fZ)
          }))
        }, QZ)]
      })
    }
    const dr = [1, 10, 100],
      Er = [1, 10, 100, 999];

    function tr(ZZ) {
      var fZ, QZ, sZ, GZ, pZ, yZ, rZ, gZ, IZ, CZ;
      const {
        t: KZ
      } = (0, NZ.J)(), vZ = zr(), {
        creator: uZ,
        mode: qZ
      } = ZZ, [zZ, hZ] = (0, aZ.useState)(null !== (fZ = null === uZ || void 0 === uZ ? void 0 : uZ.meta.item) && void 0 !== fZ ? fZ : null), [oZ, nZ] = (0, aZ.useState)(1), [JZ, cZ] = (0, aZ.useState)(0), [bZ, AZ] = (0, aZ.useState)(""), [WZ, SZ] = (0, aZ.useState)(0), LZ = (0, aZ.useRef)(zZ), eZ = (0, aZ.useRef)(!1), [MZ, XZ] = (0, aZ.useState)(!1), dZ = null !== (QZ = null === uZ || void 0 === uZ ? void 0 : uZ.meta.item) && void 0 !== QZ ? QZ : null, EZ = null !== (sZ = null === uZ || void 0 === uZ ? void 0 : uZ.meta.owned) && void 0 !== sZ ? sZ : 0;
      (0, aZ.useEffect)((() => {
        ZZ.searching || null === dZ || dZ === LZ.current || (LZ.current = dZ, eZ.current = !1, hZ(dZ), cZ(0), nZ("list" === qZ ? Math.max(1, EZ) : 1))
      }), [dZ, ZZ.searching]);
      const tZ = !!uZ && !!zZ && uZ.meta.item === zZ,
        iZ = tZ ? uZ.meta.owned : null !== (GZ = null === (pZ = ZZ.inventory) || void 0 === pZ || null === (yZ = pZ.find((ZZ => ZZ.item === zZ))) || void 0 === yZ ? void 0 : yZ.quantity) && void 0 !== GZ ? GZ : 0,
        HZ = "list" === qZ ? Math.max(1, iZ) : 45954,
        PZ = null !== (rZ = ZZ.prices[0]) && void 0 !== rZ ? rZ : null,
        UZ = ZZ.prices.length ? Math.round(ZZ.prices.reduce(((ZZ, fZ) => ZZ + fZ), 0) / ZZ.prices.length) : null,
        kZ = null === (gZ = ZZ.inventory) || void 0 === gZ || null === (IZ = gZ.find((ZZ => ZZ.item === zZ))) || void 0 === IZ ? void 0 : IZ.sellPrice;
      (0, aZ.useEffect)((() => {
        var ZZ;
        tZ && (nZ((ZZ => "list" === qZ ? Math.min(Math.max(1, ZZ), Math.max(1, iZ)) : ZZ)), eZ.current || cZ(null !== (ZZ = null !== PZ && void 0 !== PZ ? PZ : UZ) && void 0 !== ZZ ? ZZ : Math.max(1, null !== kZ && void 0 !== kZ ? kZ : 1)))
      }), [tZ, iZ, zZ, PZ, UZ]);
      const VZ = ZZ => {
          eZ.current = !0, cZ(ZZ)
        },
        DZ = fZ => {
          var QZ, aZ, sZ;
          LZ.current = fZ, eZ.current = !1, XZ(!1), AZ(""), SZ((ZZ => ZZ + 1)), hZ(fZ), cZ(0), nZ("list" === qZ && null !== (QZ = null === (aZ = ZZ.inventory) || void 0 === aZ || null === (sZ = aZ.find((ZZ => ZZ.item === fZ))) || void 0 === sZ ? void 0 : sZ.quantity) && void 0 !== QZ ? QZ : 1), (null === uZ || void 0 === uZ ? void 0 : uZ.meta.item) !== fZ && ZZ.onPickItem(fZ)
        },
        YZ = oZ * JZ,
        OZ = "list" === qZ && null !== uZ && void 0 !== uZ && uZ.meta.fee ? function(ZZ, fZ) {
          const QZ = Math.max(0, fZ - ZZ.taxFreeAllowance);
          return Math.ceil(Math.round(QZ * ZZ.rate * 1e6) / 1e6)
        }(uZ.meta.fee, YZ) : 0,
        FZ = !!uZ && vZ.isPending(uZ.key),
        TZ = tZ && !ZZ.searching && oZ >= 1 && JZ >= 1 && ("order" === qZ || iZ >= oZ) && !FZ,
        RZ = !!zZ && !tZ && !ZZ.searching && oZ >= 1 && JZ >= 1,
        mZ = () => {
          TZ ? vZ.act(uZ.key, `${oZ}|${JZ}`) : RZ && (ZZ.onPickItem(zZ), XZ(!0))
        };
      (0, aZ.useEffect)((() => {
        MZ && tZ && !ZZ.searching && (XZ(!1), mZ())
      }), [MZ, tZ, ZZ.searching]);
      const lZ = !!zZ && !tZ && (ZZ.searching || MZ),
        xZ = zZ ? Kr(ZZ.names, zZ) : "",
        wZ = (0, aZ.useMemo)((() => Cr(ZZ.catalogue, bZ).slice(0, 8)), [ZZ.catalogue, bZ]),
        jZ = ("list" === qZ ? dr.filter((ZZ => ZZ < iZ)) : Er).map((ZZ => ({
          value: ZZ,
          label: String(ZZ)
        })));
      "list" === qZ && iZ > 0 && jZ.push({
        value: iZ,
        label: KZ("smpShop:all", {
          count: iZ
        })
      });
      const BZ = [];
      return null !== PZ && (PZ > 1 && BZ.push({
        value: PZ - 1,
        label: KZ("smpShop:undercut", {
          price: ky(PZ - 1)
        })
      }), BZ.push({
        value: PZ,
        label: KZ("smpShop:lowest", {
          price: ky(PZ)
        })
      })), null !== UZ && UZ !== PZ && BZ.push({
        value: UZ,
        label: KZ("smpShop:average", {
          price: ky(UZ)
        })
      }), (0, nQ.jsxs)(Sa.d, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, nQ.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, nQ.jsx)("b", {
            children: KZ("list" === qZ ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, nQ.jsx)(Ty, {
            className: "SmpIconButton",
            "aria-label": KZ("smpShop:close"),
            onClick: ZZ.onClose,
            children: (0, nQ.jsx)(KQ.d, {
              name: "xmark"
            })
          })]
        }), "list" === qZ && (0, nQ.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (CZ = ZZ.inventory) && void 0 !== CZ && CZ.length ? ZZ.inventory.map((ZZ => {
            let {
              item: fZ,
              quantity: QZ
            } = ZZ;
            return (0, nQ.jsx)(Ty, {
              title: fZ,
              className: Aa()("SmpPickerSlot", {
                SmpPickerSlotOn: fZ === zZ
              }),
              onClick: () => {
                DZ(fZ)
              },
              children: (0, nQ.jsx)(Dy, {
                item: fZ,
                amount: QZ
              })
            }, fZ)
          })) : (0, nQ.jsx)("span", {
            className: "SmpMuted",
            children: KZ("smpShop:nothingToList")
          })
        }), ("list" === qZ || !zZ) && (0, nQ.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, nQ.jsx)(uQ.e, {
            className: "SmpSearchInput",
            placeholderText: KZ("list" === qZ ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: bZ,
            onValueChange: AZ,
            blurOnEnter: !0,
            onEnter: () => {
              wZ[0] && DZ(wZ[0].name)
            }
          }, WZ), wZ.length > 0 && (0, nQ.jsx)("div", {
            className: "SmpPicker",
            children: wZ.map((ZZ => {
              let {
                name: fZ
              } = ZZ;
              return (0, nQ.jsx)(Ty, {
                title: fZ,
                className: Aa()("SmpPickerSlot", {
                  SmpPickerSlotOn: fZ === zZ
                }),
                onClick: () => {
                  DZ(fZ)
                },
                children: (0, nQ.jsx)(Dy, {
                  item: fZ
                })
              }, fZ)
            }))
          })]
        }), zZ && (0, nQ.jsxs)(nQ.Fragment, {
          children: [(0, nQ.jsxs)("div", {
            className: "SmpPickedName",
            children: [xZ, lZ && (0, nQ.jsx)(wy, {})]
          }), (0, nQ.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, nQ.jsxs)("div", {
              className: "SmpField",
              children: [(0, nQ.jsxs)("span", {
                children: [KZ("smpShop:quantity"), "list" === qZ && tZ && (0, nQ.jsx)("small", {
                  children: KZ("smpShop:youHave", {
                    count: iZ
                  })
                })]
              }), (0, nQ.jsx)(jy, {
                value: oZ,
                onChange: nZ,
                max: HZ,
                label: KZ("smpShop:quantity")
              }), (0, nQ.jsx)(xy, {
                options: jZ,
                value: oZ,
                onChange: nZ,
                ariaLabel: KZ("smpShop:quantity")
              })]
            }), (0, nQ.jsxs)("div", {
              className: "SmpField",
              children: [(0, nQ.jsx)("span", {
                children: KZ("smpShop:pricePerItem")
              }), (0, nQ.jsx)(jy, {
                value: Math.max(1, JZ),
                onChange: VZ,
                max: 9999999,
                step: By,
                label: KZ("smpShop:pricePerItem")
              }), (0, nQ.jsx)(xy, {
                options: BZ,
                value: JZ,
                onChange: VZ,
                ariaLabel: KZ("smpShop:pricePerItem")
              })]
            })]
          }), "list" === qZ && (0, nQ.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, nQ.jsxs)("span", {
              children: [KZ("smpShop:youGet"), " ", (0, nQ.jsx)(Oy, {
                amount: Math.max(0, YZ - OZ),
                exact: !0
              })]
            }), (0, nQ.jsx)("small", {
              children: OZ > 0 ? KZ("smpShop:listingFee", {
                fee: OZ.toLocaleString("en-US")
              }) : KZ("smpShop:listingRules")
            })]
          }), (0, nQ.jsx)(CQ.o, {
            className: "SmpSubmit",
            disabled: !TZ && !RZ && !FZ,
            loading: FZ || lZ || tZ && ZZ.searching,
            onClick: mZ,
            children: "list" === qZ ? KZ("smpShop:listButton", {
              count: oZ,
              item: xZ
            }) : (0, nQ.jsxs)(nQ.Fragment, {
              children: [KZ("smpShop:orderButton", {
                count: oZ,
                item: xZ
              }), " ", JZ >= 1 && (0, nQ.jsx)(Oy, {
                amount: YZ
              })]
            })
          })]
        })]
      })
    }

    function ir() {
      var ZZ;
      const {
        t: fZ
      } = (0, NZ.J)(), QZ = zr(), sZ = null === (ZZ = QZ.shopInfo[QZ.categoryKey]) || void 0 === ZZ ? void 0 : ZZ.items, GZ = pr(sZ, "search"), pZ = pr(sZ, "creator"), yZ = Gr(sZ, "enchantedCreator"), rZ = Gr(sZ, "listing"), gZ = pr(sZ, "empty"), IZ = Jr(GZ, rZ.length > 0 || null !== gZ), {
        searched: CZ,
        shown: KZ,
        loading: vZ
      } = IZ, [uZ, qZ] = (0, aZ.useState)(!1), [zZ, hZ] = function() {
        const [ZZ, fZ] = (0, Lr.d)("smpMarketView", "list");
        return ["grid" === ZZ ? "grid" : "list", fZ]
      }(), oZ = "grid" === zZ, nZ = (0, aZ.useMemo)((() => rZ.filter((ZZ => {
        let {
          meta: fZ
        } = ZZ;
        return null !== fZ.seller && fZ.item === CZ
      })).map((ZZ => {
        let {
          meta: fZ
        } = ZZ;
        return fZ.pricePerItem
      })).sort(((ZZ, fZ) => ZZ - fZ))), [rZ, CZ]), JZ = (0, aZ.useMemo)((() => {
        const ZZ = new Set(IZ.catalogue.map((ZZ => {
          let {
            name: fZ
          } = ZZ;
          return fZ
        })));
        return function(ZZ) {
          for (const fZ in ZZ)
            if ("sell" === ZZ[fZ].smp) return Gr(ZZ[fZ].items, "sell").filter((ZZ => {
              let {
                item: fZ
              } = ZZ;
              return !fZ.enchant
            })).map((ZZ => {
              let {
                meta: fZ
              } = ZZ;
              return {
                item: fZ.item,
                quantity: fZ.quantity,
                sellPrice: fZ.pricePerItem
              }
            }));
          return []
        }(QZ.shopInfo).filter((fZ => {
          let {
            item: QZ
          } = fZ;
          return ZZ.has(QZ)
        }))
      }), [QZ.shopInfo, IZ.catalogue]);
      return (0, nQ.jsx)(Wr, {
        browser: IZ,
        className: "SmpMarketTab",
        recentLabel: fZ("smpShop:recentlyListed"),
        action: (0, nQ.jsx)(CQ.o, {
          className: "SmpSellButton",
          onClick: () => {
            qZ((ZZ => !ZZ))
          },
          children: fZ("smpShop:sell")
        }),
        above: uZ && (0, nQ.jsxs)(nQ.Fragment, {
          children: [(0, nQ.jsx)(tr, {
            mode: "list",
            creator: pZ,
            inventory: JZ,
            catalogue: IZ.catalogue,
            names: IZ.names,
            searching: vZ,
            prices: nZ,
            onPickItem: IZ.searchFor,
            onClose: () => {
              qZ(!1)
            }
          }), yZ.length > 0 && (0, nQ.jsx)(Hr, {
            entries: yZ
          })]
        }),
        listControls: (0, nQ.jsx)(Mr, {
          view: zZ,
          onChange: hZ
        }),
        summary: KZ && (rZ.length > 0 ? fZ(1 === rZ.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: rZ.length,
          price: ky(Sr(rZ, "min"))
        }) : fZ("smpShop:noOneSelling", {
          item: Kr(IZ.names, KZ)
        })),
        list: vZ ? (0, nQ.jsx)(Ry, {
          grid: oZ
        }) : rZ.length > 0 ? (0, nQ.jsx)(Xr, {
          entries: rZ,
          view: zZ
        }) : gZ ? (0, nQ.jsx)(ly, {
          entry: gZ
        }) : (0, nQ.jsx)(Ry, {
          count: 3,
          grid: oZ
        })
      })
    }

    function Hr(ZZ) {
      let {
        entries: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, NZ.J)(), sZ = zr(), [GZ, pZ] = (0, aZ.useState)({});
      return (0, nQ.jsx)("div", {
        className: "SmpList",
        children: fZ.map((ZZ => {
          var fZ, aZ, yZ;
          let {
            key: rZ,
            item: NZ,
            meta: gZ
          } = ZZ;
          const IZ = null !== (fZ = GZ[rZ]) && void 0 !== fZ ? fZ : 1;
          return (0, nQ.jsxs)(Fy, {
            className: "SmpRow",
            children: [(0, nQ.jsx)(Dy, {
              item: gZ.item,
              amount: gZ.quantity,
              tier: null !== (aZ = null === (yZ = NZ.enchant) || void 0 === yZ ? void 0 : yZ.tier) && void 0 !== aZ ? aZ : null
            }), (0, nQ.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, nQ.jsx)("b", {
                children: (0, nQ.jsx)(My.c, {
                  text: NZ.customTitle
                })
              }), (0, nQ.jsx)(Yy, {
                enchant: NZ.enchant
              })]
            }), (0, nQ.jsx)(jy, {
              value: IZ,
              onChange: ZZ => {
                pZ({
                  ...GZ,
                  [rZ]: ZZ
                })
              },
              max: 9999999,
              step: By,
              label: QZ("smpShop:pricePerItem")
            }), (0, nQ.jsxs)(CQ.o, {
              loading: sZ.isPending(rZ),
              onClick: () => {
                sZ.act(rZ, String(IZ))
              },
              children: [QZ("smpShop:list"), " ", (0, nQ.jsx)(Oy, {
                amount: IZ
              })]
            })]
          }, rZ)
        }))
      })
    }
    const Pr = (0, aZ.memo)((function(ZZ) {
      let {
        itemKey: fZ,
        item: QZ,
        quantity: aZ,
        pricePerItem: sZ,
        tier: GZ,
        selected: pZ,
        onSelect: yZ
      } = ZZ;
      return (0, nQ.jsxs)(Ty, {
        className: Aa()("SmpInventorySlot", {
          SmpInventorySlotOn: pZ
        }),
        title: QZ,
        onClick: () => {
          yZ(fZ)
        },
        children: [(0, nQ.jsx)(Dy, {
          item: QZ,
          amount: aZ,
          tier: GZ
        }), (0, nQ.jsx)(Oy, {
          amount: sZ
        })]
      })
    }));

    function Ur() {
      var ZZ;
      const {
        t: fZ
      } = (0, NZ.J)(), QZ = zr(), sZ = null === (ZZ = QZ.shopInfo[QZ.categoryKey]) || void 0 === ZZ ? void 0 : ZZ.items, GZ = Gr(sZ, "sell"), pZ = pr(sZ, "empty"), [yZ, rZ] = (0, aZ.useState)(null), [gZ, IZ] = (0, aZ.useState)({}), CZ = GZ.find((ZZ => {
        let {
          key: fZ
        } = ZZ;
        return fZ === yZ
      }));
      return 0 === GZ.length ? (0, nQ.jsx)("div", {
        className: "SmpScreen",
        children: (0, nQ.jsx)(my, {
          title: pZ ? (0, nQ.jsx)(My.c, {
            text: pZ.item.customTitle
          }) : fZ("smpShop:nothingToSell"),
          children: pZ && (0, nQ.jsx)(My.c, {
            text: pZ.item.description
          })
        })
      }) : (0, nQ.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, nQ.jsx)("div", {
          className: "SmpInventoryGrid",
          children: GZ.map((ZZ => {
            var fZ, QZ;
            let {
              key: aZ,
              item: sZ,
              meta: GZ
            } = ZZ;
            return (0, nQ.jsx)(Pr, {
              itemKey: aZ,
              item: GZ.item,
              quantity: GZ.quantity,
              pricePerItem: GZ.pricePerItem,
              tier: null !== (fZ = null === (QZ = sZ.enchant) || void 0 === QZ ? void 0 : QZ.tier) && void 0 !== fZ ? fZ : null,
              selected: aZ === yZ,
              onSelect: rZ
            }, aZ)
          }))
        }), (0, nQ.jsx)(Sa.d, {
          level: 3,
          surface: "panel",
          className: Aa()("SmpSellBar", {
            SmpSellBarIdle: !CZ
          }),
          children: CZ ? (0, nQ.jsx)(kr, {
            entry: CZ,
            choice: vr(CZ.item, gZ[CZ.key]),
            onChoose: ZZ => {
              IZ({
                ...gZ,
                [CZ.key]: ZZ
              })
            }
          }) : (0, nQ.jsx)("span", {
            className: "SmpMuted",
            children: fZ("smpShop:tapToSell")
          })
        })]
      })
    }

    function kr(ZZ) {
      var fZ, QZ, aZ, sZ;
      let {
        entry: GZ,
        choice: pZ,
        onChoose: yZ
      } = ZZ;
      const {
        t: rZ
      } = (0, NZ.J)(), gZ = zr(), {
        key: IZ,
        item: CZ,
        meta: KZ
      } = GZ, vZ = gr("dropdown" === (null === (fZ = CZ.userInput) || void 0 === fZ ? void 0 : fZ.type) ? CZ.userInput.dropdownOptions : []), uZ = null === pZ ? 0 : -(0, oy.b)(CZ, pZ);
      return (0, nQ.jsxs)(nQ.Fragment, {
        children: [(0, nQ.jsx)(Dy, {
          item: KZ.item,
          amount: KZ.quantity,
          tier: null !== (QZ = null === (aZ = CZ.enchant) || void 0 === aZ ? void 0 : aZ.tier) && void 0 !== QZ ? QZ : null
        }), (0, nQ.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, nQ.jsx)("b", {
            children: (0, nQ.jsx)(My.c, {
              text: null !== (sZ = CZ.customTitle) && void 0 !== sZ ? sZ : KZ.item
            })
          }), (0, nQ.jsx)(Yy, {
            enchant: CZ.enchant
          }), (0, nQ.jsx)("small", {
            children: rZ("smpShop:sellEach", {
              count: KZ.quantity
            })
          })]
        }), (0, nQ.jsx)(xy, {
          options: vZ.map((ZZ => {
            let {
              label: fZ,
              quantity: QZ,
              isAll: aZ
            } = ZZ;
            return {
              value: fZ,
              label: aZ ? rZ("smpShop:all", {
                count: QZ
              }) : String(QZ)
            }
          })),
          value: pZ,
          onChange: yZ,
          ariaLabel: rZ("smpShop:quantity")
        }), (0, nQ.jsxs)(CQ.o, {
          loading: gZ.isPending(IZ),
          disabled: null === pZ,
          onClick: () => {
            gZ.act(IZ, pZ)
          },
          children: [rZ("smpShop:sellButton"), " ", (0, nQ.jsx)(Oy, {
            amount: uZ
          })]
        })]
      })
    }
    var Vr = QZ(4019),
      Dr = QZ(2838),
      Yr = QZ(2731),
      Or = QZ(4015);

    function Fr(ZZ) {
      let {
        count: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, NZ.J)(), aZ = (0, GZ.d)().userContext.getPlayerRanks().includes(kQ.d.rank), sZ = (0, Yr.d)(), pZ = aZ ? Vr.m : Vr.g;
      return (0, nQ.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [QZ(fZ > pZ ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: fZ,
          limit: pZ
        }), !aZ && sZ && (0, nQ.jsxs)(Ty, {
          className: "SmpHyperLimit",
          onClick: () => {
            (0, Or.r)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, nQ.jsx)(Dr.e, {}), " ", QZ("smpShop:hyperRankUpTo", {
            count: Vr.m
          })]
        })]
      })
    }

    function Tr() {
      var ZZ;
      const {
        t: fZ
      } = (0, NZ.J)(), QZ = zr(), aZ = null === (ZZ = QZ.shopInfo[QZ.categoryKey]) || void 0 === ZZ ? void 0 : ZZ.items, sZ = Gr(aZ, "collect"), GZ = Gr(aZ, "myListing"), pZ = (ZZ, fZ) => QZ.isPending(ZZ) || !1 === fZ.canBuy;
      return (0, nQ.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, nQ.jsx)("h3", {
          className: "SmpSectionTitle",
          children: fZ("smpShop:readyToCollect")
        }), sZ.length > 0 ? (0, nQ.jsx)("div", {
          className: "SmpList",
          children: sZ.map((ZZ => {
            var aZ, sZ;
            let {
              key: GZ,
              item: yZ,
              meta: rZ
            } = ZZ;
            return (0, nQ.jsxs)(Fy, {
              className: "SmpRow",
              children: [(0, nQ.jsx)(Dy, {
                item: "sold" === rZ.type ? "Gold Coin" : rZ.item,
                amount: "sold" === rZ.type ? 0 : rZ.quantity,
                tier: null !== (aZ = null === (sZ = yZ.enchant) || void 0 === sZ ? void 0 : sZ.tier) && void 0 !== aZ ? aZ : null
              }), (0, nQ.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, nQ.jsx)("b", {
                  children: (0, nQ.jsx)(My.c, {
                    text: yZ.customTitle
                  })
                }), (0, nQ.jsx)(Yy, {
                  enchant: yZ.enchant
                }), (0, nQ.jsx)("small", {
                  children: (0, nQ.jsx)(My.c, {
                    text: yZ.description
                  })
                })]
              }), (0, nQ.jsx)(CQ.k, {
                loading: pZ(GZ, yZ),
                onClick: () => {
                  QZ.act(GZ)
                },
                children: fZ("smpShop:collect")
              })]
            }, GZ)
          }))
        }) : (0, nQ.jsx)(my, {
          title: fZ("smpShop:nothingToCollect"),
          children: fZ("smpShop:nothingToCollectHint")
        }), (0, nQ.jsx)(Fr, {
          count: GZ.length
        }), GZ.length > 0 ? (0, nQ.jsx)("div", {
          className: "SmpList",
          children: GZ.map((ZZ => {
            var aZ, sZ;
            let {
              key: GZ,
              item: yZ,
              meta: rZ
            } = ZZ;
            return (0, nQ.jsxs)(Fy, {
              className: "SmpRow",
              children: [(0, nQ.jsx)(Dy, {
                item: rZ.item,
                amount: rZ.quantity,
                tier: null !== (aZ = null === (sZ = yZ.enchant) || void 0 === sZ ? void 0 : sZ.tier) && void 0 !== aZ ? aZ : null
              }), (0, nQ.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, nQ.jsx)("b", {
                  children: (0, nQ.jsx)(My.c, {
                    text: yZ.customTitle
                  })
                }), (0, nQ.jsx)(Yy, {
                  enchant: yZ.enchant
                }), (0, nQ.jsx)("small", {
                  children: fZ("smpShop:timeLeft", {
                    time: Nr(rZ.expiresAt)
                  })
                })]
              }), (0, nQ.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, nQ.jsx)(Oy, {
                  amount: rZ.pricePerItem
                }), (0, nQ.jsx)("small", {
                  children: fZ("smpShop:each")
                })]
              }), (0, nQ.jsx)(CQ.M, {
                loading: pZ(GZ, yZ),
                onClick: () => {
                  QZ.act(GZ)
                },
                children: fZ("smpShop:cancel")
              })]
            }, GZ)
          }))
        }) : (0, nQ.jsx)(my, {
          title: fZ("smpShop:noActiveListings"),
          children: fZ("smpShop:noActiveListingsHint")
        })]
      })
    }

    function Rr(ZZ) {
      let {
        done: fZ,
        of: QZ
      } = ZZ;
      return (0, nQ.jsx)("span", {
        className: "SmpProgress",
        children: (0, nQ.jsx)("i", {
          style: {
            width: `${Math.min(100,fZ/Math.max(1,QZ)*100)}%`
          }
        })
      })
    }

    function mr(ZZ) {
      var fZ, QZ, aZ;
      let {
        entry: sZ,
        choice: GZ,
        onChoose: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, NZ.J)(), rZ = zr(), {
        key: gZ,
        item: IZ,
        meta: CZ
      } = sZ, KZ = "dropdown" === (null === (fZ = IZ.userInput) || void 0 === fZ ? void 0 : fZ.type) ? IZ.userInput.dropdownOptions : [], vZ = !0 === CZ.processing, uZ = null !== CZ.creator && (CZ.owned > 0 || vZ), qZ = uZ && CZ.owned > 0 ? gr(KZ) : [], zZ = null === GZ ? 0 : null !== (QZ = null === (aZ = qZ.find((ZZ => ZZ.label === GZ))) || void 0 === aZ ? void 0 : aZ.quantity) && void 0 !== QZ ? QZ : 0;
      return (0, nQ.jsxs)(Fy, {
        className: "SmpRow SmpOrderRow",
        children: [(0, nQ.jsx)(Dy, {
          item: CZ.item
        }), (0, nQ.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, nQ.jsx)("b", {
            children: (0, nQ.jsx)(My.c, {
              text: IZ.customTitle
            })
          }), (0, nQ.jsxs)("small", {
            children: [(0, nQ.jsx)(Oy, {
              amount: CZ.pricePerItem
            }), " ", yZ("smpShop:each"), " \xb7", " ", null === CZ.creator ? yZ("smpShop:you") : (0, nQ.jsx)(My.c, {
              text: [{
                entityName: CZ.creator
              }]
            })]
          }), (0, nQ.jsx)(Rr, {
            done: CZ.delivered,
            of: CZ.wanted
          })]
        }), uZ ? (0, nQ.jsxs)(nQ.Fragment, {
          children: [(0, nQ.jsx)(xy, {
            options: qZ.map((ZZ => {
              let {
                label: fZ,
                quantity: QZ,
                isAll: aZ
              } = ZZ;
              return {
                value: fZ,
                label: aZ ? yZ("smpShop:max", {
                  count: QZ
                }) : String(QZ)
              }
            })),
            value: GZ,
            onChange: pZ,
            ariaLabel: yZ("smpShop:quantity")
          }), (0, nQ.jsxs)(CQ.o, {
            loading: rZ.isPending(gZ) || vZ,
            disabled: null === GZ,
            onClick: () => {
              rZ.act(gZ, GZ)
            },
            children: [yZ("smpShop:deliver"), " ", (0, nQ.jsx)(Oy, {
              amount: zZ * CZ.pricePerItem
            })]
          })]
        }) : (0, nQ.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === CZ.creator ? yZ("smpShop:yourOrder") : yZ("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function lr() {
      var ZZ;
      const {
        t: fZ
      } = (0, NZ.J)(), QZ = zr(), sZ = null === (ZZ = QZ.shopInfo[QZ.categoryKey]) || void 0 === ZZ ? void 0 : ZZ.items, GZ = pr(sZ, "search"), pZ = pr(sZ, "creator"), yZ = Gr(sZ, "order"), rZ = pr(sZ, "empty"), gZ = Jr(GZ, yZ.length > 0 || null !== rZ), [IZ, CZ] = (0, aZ.useState)(!1), [KZ, vZ] = (0, aZ.useState)({});
      return (0, nQ.jsx)(Wr, {
        browser: gZ,
        recentLabel: fZ("smpShop:recentOrders"),
        action: (0, nQ.jsx)(CQ.o, {
          onClick: () => {
            CZ((ZZ => !ZZ))
          },
          children: fZ("smpShop:createOrder")
        }),
        above: IZ && (0, nQ.jsx)(tr, {
          mode: "order",
          creator: pZ,
          catalogue: gZ.catalogue,
          names: gZ.names,
          searching: gZ.loading,
          prices: [],
          onPickItem: gZ.searchFor,
          onClose: () => {
            CZ(!1)
          }
        }),
        onBack: () => {
          CZ(!1)
        },
        summary: yZ.length > 0 && fZ(1 === yZ.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: yZ.length,
          price: ky(Sr(yZ, "max"))
        }),
        list: gZ.loading ? (0, nQ.jsx)(Ry, {}) : yZ.length > 0 ? (0, nQ.jsx)(hr.e, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: yr,
          observerUpdateDeps: [yZ.length],
          children: yZ.map((ZZ => (0, nQ.jsx)(mr, {
            entry: ZZ,
            choice: vr(ZZ.item, KZ[ZZ.key]),
            onChoose: fZ => {
              vZ({
                ...KZ,
                [ZZ.key]: fZ
              })
            }
          }, ZZ.key)))
        }) : rZ ? (0, nQ.jsx)(ly, {
          entry: rZ
        }) : (0, nQ.jsx)(Ry, {
          count: 3
        })
      })
    }

    function xr() {
      var ZZ;
      const {
        t: fZ
      } = (0, NZ.J)(), QZ = zr(), aZ = Gr(null === (ZZ = QZ.shopInfo[QZ.categoryKey]) || void 0 === ZZ ? void 0 : ZZ.items, "myOrder");
      return 0 === aZ.length ? (0, nQ.jsx)("div", {
        className: "SmpScreen",
        children: (0, nQ.jsx)(my, {
          title: fZ("smpShop:noOrders"),
          children: fZ("smpShop:noOrdersHint")
        })
      }) : (0, nQ.jsx)("div", {
        className: "SmpScreen",
        children: (0, nQ.jsx)("div", {
          className: "SmpList",
          children: aZ.map((ZZ => {
            let {
              key: aZ,
              item: sZ,
              meta: GZ
            } = ZZ;
            const pZ = QZ.isPending(aZ) || !1 === sZ.canBuy;
            return (0, nQ.jsxs)(Fy, {
              className: "SmpRow",
              children: [(0, nQ.jsx)(Dy, {
                item: GZ.item,
                amount: GZ.collectable
              }), (0, nQ.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, nQ.jsx)("b", {
                  children: (0, nQ.jsx)(My.c, {
                    text: sZ.customTitle
                  })
                }), (0, nQ.jsxs)("small", {
                  children: [(0, nQ.jsx)(Oy, {
                    amount: GZ.pricePerItem
                  }), " ", fZ("smpShop:each"), GZ.collectable > 0 && ` \xb7 ${fZ("smpShop:readyCount",{count:GZ.collectable})}`]
                }), (0, nQ.jsx)(Rr, {
                  done: GZ.delivered,
                  of: GZ.wanted
                })]
              }), GZ.collectable > 0 ? (0, nQ.jsx)(CQ.k, {
                loading: pZ,
                onClick: () => {
                  QZ.act(aZ)
                },
                children: fZ("smpShop:collectCount", {
                  count: GZ.collectable
                })
              }) : (0, nQ.jsx)(CQ.M, {
                loading: pZ,
                onClick: () => {
                  QZ.act(aZ)
                },
                children: fZ("smpShop:cancel")
              })]
            }, aZ)
          }))
        })
      })
    }
    const wr = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      jr = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function Br(ZZ, fZ) {
      let QZ = !1;
      const aZ = {};
      for (const sZ in ZZ) fZ(sZ, ZZ[sZ]) ? aZ[sZ] = ZZ[sZ] : QZ = !0;
      return QZ ? aZ : ZZ
    }

    function ZN(ZZ) {
      var fZ, QZ, sZ, GZ;
      const {
        show: pZ,
        shopInfo: yZ,
        selectedCategoryKey: rZ
      } = ZZ, {
        t: gZ
      } = (0, NZ.J)(), IZ = null !== rZ && void 0 !== rZ ? rZ : "", CZ = sr(yZ, IZ), KZ = null === (fZ = yZ[IZ]) || void 0 === fZ ? void 0 : fZ.items, vZ = null !== CZ, [uZ, qZ] = (0, aZ.useState)({}), [zZ, hZ] = (0, aZ.useState)([]), [oZ, nZ] = (0, aZ.useState)(!1), [JZ, cZ] = (0, aZ.useState)(null), [, bZ] = (0, aZ.useState)(0), AZ = (0, aZ.useRef)(0), WZ = (0, aZ.useRef)({}), SZ = (0, aZ.useRef)({
        items: KZ,
        pending: uZ,
        shopInfo: yZ,
        active: vZ,
        show: pZ,
        canAfford: ZZ.canAfford,
        buy: ZZ.buy
      });
      SZ.current = {
        items: KZ,
        pending: uZ,
        shopInfo: yZ,
        active: vZ,
        show: pZ,
        canAfford: ZZ.canAfford,
        buy: ZZ.buy
      };
      const LZ = (0, aZ.useCallback)((ZZ => {
        AZ.current++;
        const fZ = AZ.current;
        hZ((QZ => [{
          id: fZ,
          text: ZZ
        }, ...QZ].slice(0, 8))), cZ(fZ)
      }), []);
      (0, aZ.useEffect)((() => {
        if (null === JZ) return;
        const ZZ = setTimeout((() => {
          cZ(null)
        }), Py.b);
        return () => {
          clearTimeout(ZZ)
        }
      }), [JZ]), (0, aZ.useEffect)((() => {
        const fZ = ZZ.message;
        if (!fZ) return;
        const {
          shopInfo: QZ,
          active: aZ,
          items: sZ
        } = SZ.current, GZ = null !== fZ.categoryKey ? null !== sr(QZ, fZ.categoryKey) : aZ;
        (GZ || aZ) && LZ(fZ.text), GZ && qZ((ZZ => Br(ZZ, (ZZ => {
          var fZ, QZ;
          return !wr.has(null === sZ || void 0 === sZ || null === (fZ = sZ[ZZ]) || void 0 === fZ || null === (QZ = fZ.smp) || void 0 === QZ ? void 0 : QZ.kind)
        }))))
      }), [ZZ.message, LZ]), (0, aZ.useEffect)((() => {
        qZ((ZZ => Br(ZZ, ((ZZ, fZ) => ur(null === KZ || void 0 === KZ ? void 0 : KZ[ZZ]) === fZ.snapshot))))
      }), [yZ, KZ]);
      const eZ = Object.keys(uZ).length > 0;
      (0, aZ.useEffect)((() => {
        if (!eZ) return;
        const ZZ = setInterval((() => {
          const {
            pending: ZZ,
            items: fZ,
            show: QZ
          } = SZ.current;
          if (!QZ) return;
          bZ((ZZ => ZZ + 1));
          const aZ = Date.now(),
            sZ = Object.keys(ZZ).filter((QZ => aZ - ZZ[QZ].at >= 12e3 && ur(null === fZ || void 0 === fZ ? void 0 : fZ[QZ]) === ZZ[QZ].snapshot));
          if (0 === sZ.length) return;
          const GZ = sZ.some((QZ => {
            var aZ, sZ;
            return "search" !== (null === fZ || void 0 === fZ || null === (aZ = fZ[QZ]) || void 0 === aZ || null === (sZ = aZ.smp) || void 0 === sZ ? void 0 : sZ.kind) || ZZ[QZ].resend
          }));
          for (const pZ of sZ) WZ.current[pZ] = aZ;
          qZ((ZZ => Br(ZZ, (ZZ => !sZ.includes(ZZ))))), GZ && LZ(gZ("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(ZZ)
        }
      }), [eZ]), (0, aZ.useEffect)((() => {
        qZ({})
      }), [IZ]), (0, aZ.useEffect)((() => {
        pZ || nZ(!1)
      }), [pZ]);
      const MZ = (0, aZ.useCallback)((function(ZZ, fZ) {
          let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: aZ,
            pending: sZ,
            canAfford: GZ,
            buy: pZ
          } = SZ.current, yZ = null === aZ || void 0 === aZ ? void 0 : aZ[ZZ];
          if (!yZ || ZZ in sZ || !1 === yZ.canBuy) return !1;
          if (!GZ(yZ, (0, oy.b)(yZ, fZ))) return !1;
          pZ(ZZ, yZ, fZ);
          const rZ = {
            snapshot: ur(yZ),
            at: Date.now(),
            resend: QZ
          };
          return SZ.current.pending = {
            ...SZ.current.pending,
            [ZZ]: rZ
          }, qZ((fZ => ({
            ...fZ,
            [ZZ]: rZ
          }))), !0
        }), []),
        XZ = (0, aZ.useMemo)((() => ({
          shopInfo: yZ,
          categoryKey: IZ,
          canAfford: ZZ.canAfford,
          isPending: ZZ => ZZ in uZ,
          gaveUpAt: ZZ => {
            var fZ;
            return null !== (fZ = WZ.current[ZZ]) && void 0 !== fZ ? fZ : 0
          },
          act: MZ,
          notify: LZ
        })), [yZ, IZ, ZZ.canAfford, uZ, MZ, LZ]),
        dZ = Math.min(...Object.values(uZ).map((ZZ => ZZ.at))),
        EZ = eZ && Date.now() - dZ > 1500,
        tZ = zZ.length > 1,
        iZ = null !== (QZ = null === (sZ = yZ[IZ]) || void 0 === sZ ? void 0 : sZ.customTitle) && void 0 !== QZ ? QZ : IZ,
        HZ = null === (GZ = yZ[IZ]) || void 0 === GZ ? void 0 : GZ.description;
      let PZ = null;
      return "market" === CZ ? PZ = (0, nQ.jsx)(ir, {}) : "sell" === CZ ? PZ = (0, nQ.jsx)(Ur, {}) : "collect" === CZ ? PZ = (0, nQ.jsx)(Tr, {}) : "orders" === CZ ? PZ = (0, nQ.jsx)(lr, {}) : "myOrders" === CZ && (PZ = (0, nQ.jsx)(xr, {})), (0, nQ.jsx)(qr.Provider, {
        value: XZ,
        children: (0, nQ.jsx)("div", {
          className: "SmpShopHost",
          hidden: !vZ,
          children: (0, nQ.jsxs)("div", {
            className: "SmpShop",
            children: [(0, nQ.jsx)("header", {
              className: "SmpHeader",
              children: (0, nQ.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, nQ.jsxs)("h2", {
                  children: [CZ && (0, nQ.jsx)(KQ.d, {
                    name: jr[CZ]
                  }), gZ(iZ)]
                }), HZ && (0, nQ.jsx)("p", {
                  children: (0, nQ.jsx)(My.c, {
                    text: HZ
                  })
                })]
              })
            }), (0, nQ.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: pZ && PZ
            }), (0, nQ.jsxs)("button", {
              type: "button",
              className: Aa()("SmpStatus", {
                SmpStatusWaiting: eZ,
                SmpStatusFresh: !eZ && null !== JZ,
                SmpStatusHasHistory: tZ
              }),
              "aria-live": "polite",
              "aria-expanded": tZ ? oZ : void 0,
              onClick: () => {
                tZ && nZ((ZZ => !ZZ))
              },
              children: [eZ ? (0, nQ.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, nQ.jsx)(wy, {}), gZ(EZ ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : zZ[0] ? (0, nQ.jsx)("span", {
                className: "SmpStatusText",
                children: (0, nQ.jsx)(My.c, {
                  text: zZ[0].text
                })
              }, zZ[0].id) : (0, nQ.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: gZ("smpShop:ready")
              }), tZ && (0, nQ.jsx)("small", {
                children: gZ("smpShop:recentMessages", {
                  count: zZ.length
                })
              })]
            }), oZ && tZ && (0, nQ.jsx)(Sa.d, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: zZ.map((ZZ => (0, nQ.jsx)("div", {
                children: (0, nQ.jsx)(My.c, {
                  text: ZZ.text
                })
              }, ZZ.id)))
            })]
          })
        })
      })
    }
    var fN = QZ(2671),
      QN = QZ(10385);
    const aN = "\x1floadout";

    function sN(ZZ) {
      const fZ = [];
      for (const QZ in ZZ) {
        const aZ = ZZ[QZ].loadout;
        aZ && fZ.push({
          categoryKey: QZ,
          config: aZ
        })
      }
      return fZ.sort(((ZZ, fZ) => GN(ZZ.config) - GN(fZ.config)))
    }

    function GN(ZZ) {
      return "gun" === ZZ.slot ? 0 : ZZ.tier
    }

    function pN(ZZ) {
      const fZ = [];
      for (const QZ of (0, Py.m)(ZZ)) ZZ[QZ].loadout ? fZ.includes(aN) || fZ.push(aN) : fZ.push(QZ);
      return fZ
    }

    function yN(ZZ, fZ) {
      const QZ = [];
      for (const aZ in ZZ) {
        const sZ = ZZ[aZ].loadout;
        (null === sZ || void 0 === sZ ? void 0 : sZ.kind) === fZ && QZ.push({
          key: aZ,
          item: ZZ[aZ],
          meta: sZ
        })
      }
      return QZ.sort(((ZZ, fZ) => {
        const QZ = NN(ZZ.meta) - NN(fZ.meta);
        return 0 !== QZ ? QZ : ZZ.meta.free !== fZ.meta.free ? ZZ.meta.free ? -1 : 1 : ZZ.key.localeCompare(fZ.key)
      }))
    }
    const rN = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function NN(ZZ) {
      return "gun" === ZZ.kind ? rN.indexOf(ZZ.gunClass) : 0
    }
    const gN = ["damage", "fireRate", "accuracy"];

    function IN(ZZ, fZ) {
      var QZ, aZ, sZ;
      const GZ = QN.d[ZZ];
      if (!GZ) return null;
      const pZ = {
        ...GZ,
        ...fZ
      };
      return {
        damage: pZ.damage * (null !== (QZ = pZ.shotPelletCount) && void 0 !== QZ ? QZ : 1),
        fireRate: CN(pZ.fireRate, null !== (aZ = pZ.burstCount) && void 0 !== aZ ? aZ : 1, null !== (sZ = pZ.burstDelay) && void 0 !== sZ ? sZ : 0),
        accuracy: -(pZ.altInaccuracyStanding + pZ.altInaccuracyFromShot),
        clipSize: pZ.clipSize
      }
    }

    function CN(ZZ, fZ, QZ) {
      return 6e4 * fZ / (6e4 / ZZ + (fZ - 1) * QZ)
    }

    function KN(ZZ, fZ, QZ, aZ) {
      if ("accuracy" !== ZZ) return QZ <= 0 ? 1 : fZ / QZ;
      const sZ = Math.sqrt(-aZ) - Math.sqrt(-QZ);
      return sZ <= 0 ? 1 : 1 - (Math.sqrt(-fZ) - Math.sqrt(-QZ)) / sZ * .94
    }

    function vN(ZZ) {
      let {
        iconName: fZ
      } = ZZ;
      return gZ.gameBridge.lookup("isItemName", fZ) ? (0, nQ.jsx)(by.d, {
        itemName: fZ,
        amount: 1
      }) : (0, nQ.jsx)(KQ.d, {
        name: fZ,
        className: "2x"
      })
    }

    function uN(ZZ) {
      let {
        currency: fZ,
        className: QZ,
        iconRef: aZ
      } = ZZ;
      return (0, nQ.jsx)("span", {
        ref: aZ,
        className: QZ,
        style: {
          color: fZ.iconColour
        },
        children: (0, nQ.jsx)(vN, {
          iconName: fZ.icon
        })
      })
    }
    const qN = {
      assaultRifle: "loadoutShop:classAssaultRifle",
      battleRifle: "loadoutShop:classBattleRifle",
      smg: "loadoutShop:classSmg",
      shotgun: "loadoutShop:classShotgun",
      marksman: "loadoutShop:classMarksman",
      sniper: "loadoutShop:classSniper",
      machineGun: "loadoutShop:classMachineGun",
      pistol: "loadoutShop:classPistol",
      machinePistol: "loadoutShop:classMachinePistol"
    };

    function zN(ZZ) {
      let {
        entry: fZ,
        stats: QZ,
        bars: aZ,
        compared: sZ,
        buy: GZ,
        canAfford: pZ,
        currency: yZ
      } = ZZ;
      const {
        t: rZ
      } = (0, NZ.J)(), {
        meta: gZ
      } = fZ;
      return (0, nQ.jsxs)("div", {
        className: Aa()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: gZ.equipped,
          LoadoutCardLocked: !gZ.unlocked
        }),
        children: [!gZ.unlocked && (0, nQ.jsx)(KQ.d, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, nQ.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, nQ.jsx)(by.d, {
            itemName: gZ.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, nQ.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, nQ.jsx)("b", {
            children: fZ.key
          }), (0, nQ.jsxs)("small", {
            children: [rZ(qN[gZ.gunClass]), QZ && (0, nQ.jsxs)(nQ.Fragment, {
              children: [" \xb7 ", rZ("loadoutShop:rounds", {
                count: QZ.clipSize
              })]
            })]
          })]
        }), QZ && aZ && (0, nQ.jsx)("div", {
          className: "LoadoutStats",
          children: gN.map((ZZ => {
            const fZ = sZ ? function(ZZ, fZ) {
              const QZ = Math.max(Math.abs(ZZ), Math.abs(fZ), 1);
              return Math.abs(ZZ - fZ) / QZ < .05 ? null : ZZ > fZ ? "better" : "worse"
            }(QZ[ZZ], sZ[ZZ]) : null;
            return (0, nQ.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, nQ.jsx)("span", {
                children: rZ(`loadoutShop:${ZZ}`)
              }), (0, nQ.jsx)("div", {
                className: "LoadoutBar",
                children: (0, nQ.jsx)("i", {
                  className: Aa()({
                    LoadoutBarBetter: "better" === fZ,
                    LoadoutBarWorse: "worse" === fZ
                  }),
                  style: {
                    width: 100 * aZ[ZZ] + "%"
                  }
                })
              })]
            }, ZZ)
          }))
        }), (0, nQ.jsx)(oN, {
          entry: fZ,
          buy: GZ,
          canAfford: pZ,
          currency: yZ
        })]
      })
    }

    function hN(ZZ) {
      let {
        entry: fZ,
        buy: QZ,
        canAfford: aZ,
        currency: sZ
      } = ZZ;
      const {
        meta: GZ
      } = fZ;
      return (0, nQ.jsxs)("div", {
        className: Aa()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: GZ.equipped,
          LoadoutCardLocked: !GZ.unlocked
        }),
        children: [!GZ.unlocked && (0, nQ.jsx)(KQ.d, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, nQ.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, nQ.jsx)(KQ.d, {
            name: GZ.icon
          })
        }), (0, nQ.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, nQ.jsx)("b", {
            children: fZ.key
          }), (0, nQ.jsx)("small", {
            children: GZ.description
          })]
        }), (0, nQ.jsx)(oN, {
          entry: fZ,
          buy: QZ,
          canAfford: aZ,
          currency: sZ
        })]
      })
    }

    function oN(ZZ) {
      let {
        entry: fZ,
        buy: QZ,
        canAfford: aZ,
        currency: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, NZ.J)(), {
        meta: pZ,
        item: yZ
      } = fZ, rZ = () => {
        QZ(fZ.key, yZ)
      };
      return (0, nQ.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [pZ.equipped && (0, nQ.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, nQ.jsx)(KQ.d, {
            name: "check"
          }), GZ("loadoutShop:equipped")]
        }), pZ.unlocked && !pZ.equipped && (0, nQ.jsxs)(nQ.Fragment, {
          children: [(0, nQ.jsx)("span", {
            className: "LoadoutCardState",
            children: pZ.free ? GZ("loadoutShop:free") : GZ("loadoutShop:owned")
          }), (0, nQ.jsx)(CQ.d, {
            className: "LoadoutCardButton",
            disabled: !aZ,
            onClick: rZ,
            children: GZ("loadoutShop:equip")
          })]
        }), !pZ.unlocked && (0, nQ.jsxs)(nQ.Fragment, {
          children: [(0, nQ.jsxs)("span", {
            className: Aa()("LoadoutPrice", {
              LoadoutPriceShort: !aZ
            }),
            children: [sZ && (0, nQ.jsx)(uN, {
              currency: sZ,
              className: "LoadoutPriceIcon"
            }), yZ.cost]
          }), (0, nQ.jsx)(CQ.k, {
            className: "LoadoutCardButton",
            disabled: !aZ,
            onClick: rZ,
            children: GZ("loadoutShop:unlock")
          })]
        })]
      })
    }

    function nN(ZZ) {
      let {
        shopInfo: fZ,
        selectedCategoryKey: QZ,
        selectCategory: sZ,
        buy: GZ,
        canAfford: pZ,
        currencyAmounts: yZ
      } = ZZ;
      const {
        t: rZ
      } = (0, NZ.J)(), gZ = sN(fZ), {
        loadout: IZ,
        items: CZ
      } = fZ[QZ], KZ = ZZ => pZ(ZZ, (0, oy.b)(ZZ, null)), vZ = {
        buy: (ZZ, fZ) => {
          KZ(fZ) && GZ(ZZ, fZ)
        },
        affordable: KZ,
        currencyAmounts: yZ
      };
      return (0, nQ.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, nQ.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, nQ.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, nQ.jsx)("h2", {
              children: rZ("loadoutShop:title")
            }), (0, nQ.jsx)("p", {
              children: rZ("loadoutShop:subtitle")
            })]
          }), (0, nQ.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: gZ.map((ZZ => {
              var GZ, pZ;
              const {
                config: rZ
              } = ZZ;
              return (0, nQ.jsxs)(aZ.Fragment, {
                children: ["perk" === rZ.slot && (0, nQ.jsx)(cN, {
                  points: rZ.points,
                  reached: (null !== (GZ = null === yZ || void 0 === yZ || null === (pZ = yZ[rZ.pointsCurrency]) || void 0 === pZ ? void 0 : pZ.amount) && void 0 !== GZ ? GZ : 0) >= rZ.points
                }), (0, nQ.jsx)(bN, {
                  slot: ZZ,
                  items: fZ[ZZ.categoryKey].items,
                  selected: ZZ.categoryKey === QZ,
                  onClick: () => {
                    sZ(ZZ.categoryKey)
                  }
                })]
              }, ZZ.categoryKey)
            }))
          }), (0, nQ.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            "data-pad-tab-panel": !0,
            children: ["gun" === (null === IZ || void 0 === IZ ? void 0 : IZ.slot) && (0, nQ.jsx)(WN, {
              items: CZ,
              ...vZ
            }), "perk" === (null === IZ || void 0 === IZ ? void 0 : IZ.slot) && (0, nQ.jsxs)(nQ.Fragment, {
              children: [(0, nQ.jsx)("p", {
                className: "LoadoutPickerNote",
                children: rZ("loadoutShop:tierPicker", {
                  tier: IZ.tier,
                  points: IZ.points
                })
              }), (0, nQ.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: yN(CZ, "perk").map((ZZ => (0, nQ.jsx)(hN, {
                  entry: ZZ,
                  buy: vZ.buy,
                  canAfford: KZ(ZZ.item),
                  currency: JN(yZ, ZZ.item)
                }, ZZ.key)))
              })]
            })]
          })]
        })
      })
    }

    function JN(ZZ, fZ) {
      return fZ.currency ? null === ZZ || void 0 === ZZ ? void 0 : ZZ[fZ.currency] : void 0
    }

    function cN(ZZ) {
      let {
        points: fZ,
        reached: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, NZ.J)();
      return (0, nQ.jsxs)("div", {
        className: Aa()("LoadoutStep", {
          LoadoutStepReached: QZ
        }),
        title: aZ("loadoutShop:pointsTooltip", {
          points: fZ
        }),
        children: [(0, nQ.jsx)(KQ.d, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, nQ.jsxs)("span", {
          children: [QZ && (0, nQ.jsx)(KQ.d, {
            name: "check"
          }), aZ("loadoutShop:points", {
            points: fZ
          })]
        })]
      })
    }

    function bN(ZZ) {
      let {
        slot: fZ,
        items: QZ,
        selected: aZ,
        onClick: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, NZ.J)(), {
        config: pZ
      } = fZ, yZ = "gun" === pZ.slot ? AN(yN(QZ, "gun")) : AN(yN(QZ, "perk")), rZ = "gun" === pZ.slot ? GZ("loadoutShop:gun") : GZ("loadoutShop:tier", {
        tier: pZ.tier
      });
      return (0, nQ.jsxs)("button", {
        type: "button",
        className: Aa()("LoadoutSlot", {
          LoadoutSlotSelected: aZ,
          LoadoutSlotEmpty: !yZ
        }),
        "data-pad-tab": !0,
        "data-pad-selected": aZ ? "true" : void 0,
        "aria-pressed": aZ,
        onClick: sZ,
        children: [(0, nQ.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === yZ || void 0 === yZ ? void 0 : yZ.meta.kind) && (0, nQ.jsx)(by.d, {
            itemName: yZ.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === yZ || void 0 === yZ ? void 0 : yZ.meta.kind) && (0, nQ.jsx)(KQ.d, {
            name: yZ.meta.icon
          }), !yZ && (0, nQ.jsx)(KQ.d, {
            name: "plus"
          })]
        }), (0, nQ.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, nQ.jsx)("small", {
            children: rZ
          }), (0, nQ.jsx)("b", {
            children: yZ ? yZ.key : GZ("gun" === pZ.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function AN(ZZ) {
      var fZ;
      return null !== (fZ = ZZ.find((ZZ => ZZ.meta.equipped))) && void 0 !== fZ ? fZ : null
    }

    function WN(ZZ) {
      let {
        items: fZ,
        buy: QZ,
        affordable: aZ,
        currencyAmounts: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, NZ.J)(), pZ = yN(fZ, "gun"), yZ = AN(pZ), rZ = {};
      for (const {
          meta: NZ
        }
        of pZ) {
        const ZZ = fN.c.get(`${NZ.gun}GunStats`),
          fZ = IN(NZ.gun, ZZ);
        fZ && (rZ[NZ.gun] = fZ)
      }
      const gZ = function(ZZ) {
          const fZ = {},
            QZ = {};
          for (const sZ of gN) {
            fZ[sZ] = -1 / 0, QZ[sZ] = 1 / 0;
            for (const aZ in ZZ) fZ[sZ] = Math.max(fZ[sZ], ZZ[aZ][sZ]), QZ[sZ] = Math.min(QZ[sZ], ZZ[aZ][sZ])
          }
          const aZ = {};
          for (const sZ in ZZ) {
            aZ[sZ] = {};
            for (const GZ of gN) aZ[sZ][GZ] = Math.max(.06, KN(GZ, ZZ[sZ][GZ], fZ[GZ], QZ[GZ]))
          }
          return aZ
        }(rZ),
        IZ = yZ ? rZ[yZ.meta.gun] : void 0,
        [CZ, KZ] = GZ("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, nQ.jsxs)(nQ.Fragment, {
        children: [yZ && (0, nQ.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [CZ, (0, nQ.jsx)("b", {
            className: "LoadoutGold",
            children: yZ.key
          }), KZ]
        }), (0, nQ.jsx)("div", {
          className: "LoadoutGunGrid",
          children: pZ.map((ZZ => (0, nQ.jsx)(zN, {
            entry: ZZ,
            stats: rZ[ZZ.meta.gun],
            bars: gZ[ZZ.meta.gun],
            compared: ZZ.meta.equipped ? void 0 : IZ,
            buy: QZ,
            canAfford: aZ(ZZ.item),
            currency: JN(sZ, ZZ.item)
          }, ZZ.key)))
        })]
      })
    }
    var SN = QZ(2333);
    const LN = (0, aZ.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var eN = QZ(6532),
      MN = QZ(39841);

    function XN(ZZ, fZ, QZ) {
      const aZ = ZZ.filter((ZZ => ZZ !== fZ));
      return aZ.splice(QZ, 0, fZ), aZ
    }

    function dN(ZZ, fZ) {
      return ZZ.length === fZ.length && ZZ.every(((ZZ, QZ) => ZZ === fZ[QZ]))
    }
    var EN = QZ(39851);

    function tN(ZZ) {
      let {
        count: fZ,
        max: QZ,
        canReset: sZ,
        onReset: GZ,
        onDone: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, NZ.J)(), [rZ, gZ] = (0, aZ.useState)(!1);
      return (0, aZ.useEffect)((() => {
        if (!rZ) return;
        const ZZ = window.setTimeout((() => {
          gZ(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(ZZ)
        }
      }), [rZ]), (0, nQ.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, nQ.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: yZ("bedwarsShop:editing")
        }), (0, nQ.jsxs)(Sa.d, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: Aa()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: fZ >= QZ
          }),
          title: yZ("bedwarsShop:pinnedCount", {
            pinned: fZ,
            max: QZ
          }),
          children: [(0, nQ.jsx)(KQ.d, {
            name: "thumbs-up"
          }), fZ, "/", QZ]
        }), (0, nQ.jsxs)(Sa.d, {
          level: 3,
          surface: "raised",
          interactive: sZ,
          as: "button",
          type: "button",
          className: Aa()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: rZ
          }),
          disabled: !sZ,
          "aria-label": yZ("bedwarsShop:resetQuickBuy"),
          title: yZ("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            rZ ? (gZ(!1), GZ()) : gZ(!0)
          },
          children: [(0, nQ.jsx)(KQ.d, {
            name: "rotate-left"
          }), rZ && yZ("bedwarsShop:resetConfirm")]
        }), (0, nQ.jsxs)(Sa.d, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: pZ,
          children: [(0, nQ.jsx)(KQ.d, {
            name: "check"
          }), yZ("bedwarsShop:done")]
        })]
      })
    }
    var iN = QZ(39856),
      HN = QZ(1935);

    function PN(ZZ) {
      let {
        item: fZ,
        state: QZ,
        currency: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, NZ.J)();
      if ((0, MN.A)(QZ)) {
        var GZ;
        const ZZ = null === (GZ = fZ.bedwars) || void 0 === GZ ? void 0 : GZ.tiers,
          aZ = void 0 !== ZZ && ZZ.owned >= ZZ.total;
        return (0, nQ.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, nQ.jsx)(KQ.d, {
            name: "done" === QZ ? "check" : "xmark"
          }), aZ && sZ("bedwarsShop:max"), !aZ && fZ.buyButtonText && (0, nQ.jsx)(My.c, {
            text: fZ.buyButtonText
          })]
        })
      }
      return (0, nQ.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [aZ && (0, nQ.jsx)(uN, {
          currency: aZ,
          className: "BedwarsTilePriceIcon"
        }), (0, nQ.jsx)("b", {
          children: (0, oy.b)(fZ, null)
        }), "short" === QZ && (0, nQ.jsx)(KQ.d, {
          name: "lock"
        })]
      })
    }

    function UN(ZZ) {
      let {
        paid: fZ,
        price: QZ
      } = ZZ;
      return (0, nQ.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, nQ.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * fZ / QZ + "%"
          }
        }), (0, nQ.jsxs)("b", {
          children: [fZ, "/", QZ]
        })]
      })
    }

    function kN(ZZ) {
      var fZ;
      let {
        item: QZ
      } = ZZ;
      return (0, nQ.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, nQ.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [QZ.image && (0, nQ.jsx)(Wy, {
            item: QZ
          }), (null !== (fZ = QZ.amount) && void 0 !== fZ ? fZ : 0) > 1 && (0, nQ.jsx)("b", {
            className: "BedwarsTileAmount",
            children: QZ.amount
          })]
        })
      })
    }

    function VN(ZZ) {
      var fZ, QZ, sZ, GZ, pZ, yZ;
      let {
        itemKey: rZ,
        keyCode: gZ,
        touch: IZ,
        item: CZ,
        state: KZ,
        currency: vZ,
        waiting: uZ,
        actions: qZ
      } = ZZ;
      const {
        t: zZ
      } = (0, NZ.J)(), hZ = (0, aZ.useRef)(null), oZ = (0, aZ.useRef)({
        itemKey: rZ,
        state: KZ,
        actions: qZ
      });
      oZ.current = {
        itemKey: rZ,
        state: KZ,
        actions: qZ
      };
      const nZ = (0, aZ.useRef)(null),
        JZ = (0, aZ.useRef)(0),
        cZ = (0, aZ.useRef)(0),
        bZ = (0, aZ.useRef)(null),
        AZ = (0, aZ.useRef)(!1),
        WZ = !0 === (null === (fZ = CZ.bedwars) || void 0 === fZ ? void 0 : fZ.stackable),
        SZ = null === (QZ = CZ.bedwars) || void 0 === QZ ? void 0 : QZ.board,
        LZ = () => {
          var ZZ, fZ;
          window.clearTimeout(JZ.current), window.clearInterval(cZ.current), null === (ZZ = bZ.current) || void 0 === ZZ || ZZ.abort(), bZ.current = null, nZ.current = null, null === (fZ = hZ.current) || void 0 === fZ || fZ.classList.remove("BedwarsTileHolding")
        };
      (0, aZ.useEffect)((() => LZ), []);
      const eZ = (0, MN.A)(KZ);
      return (0, nQ.jsxs)(Sa.d, {
        as: "button",
        level: 3,
        interactive: !eZ,
        ref: hZ,
        type: "button",
        className: Aa()("BedwarsTile", `BedwarsTile-${KZ}`),
        "data-key-code": null !== gZ && void 0 !== gZ ? gZ : void 0,
        "aria-disabled": eZ || void 0,
        "data-pad-repeat": null !== (sZ = (0, ty.d)(CZ)) && void 0 !== sZ ? sZ : void 0,
        "data-pad-repeat-wait": uZ || void 0,
        onPointerDown: ZZ => {
          if (ZZ.button > 0 || (0, Ey.n)(ZZ.nativeEvent)) return;
          LZ(), AZ.current = !1, nZ.current = {
            x: ZZ.clientX,
            y: ZZ.clientY
          };
          const fZ = "mouse" !== ZZ.pointerType;
          JZ.current = window.setTimeout((() => {
            (ZZ => {
              const fZ = hZ.current;
              if (!nZ.current || !fZ) return;
              const QZ = WZ && "buy" === oZ.current.state;
              if ((QZ || ZZ) && (AZ.current = !0, ZZ && oZ.current.actions.showTip(oZ.current.itemKey, fZ), QZ && oZ.current.actions.attempt(oZ.current.itemKey, fZ, !1))) {
                fZ.classList.add("BedwarsTileHolding");
                const ZZ = new AbortController;
                window.addEventListener("pointerdown", LZ, {
                  capture: !0,
                  signal: ZZ.signal
                }), window.addEventListener("blur", LZ, {
                  signal: ZZ.signal
                }), document.addEventListener("visibilitychange", LZ, {
                  signal: ZZ.signal
                }), bZ.current = ZZ;
                let QZ = 0;
                cZ.current = window.setInterval((() => {
                  (++QZ > 16 || !oZ.current.actions.attempt(oZ.current.itemKey, fZ, !0)) && LZ()
                }), 250)
              }
            })(fZ)
          }), 380)
        },
        onPointerMove: ZZ => {
          const fZ = nZ.current;
          !fZ || AZ.current || (0, HN.b)(fZ, ZZ) || window.clearTimeout(JZ.current)
        },
        onPointerUp: LZ,
        onPointerCancel: LZ,
        onPointerLeave: ZZ => {
          LZ(), "mouse" === ZZ.pointerType && qZ.showTip(null, null)
        },
        onPointerEnter: ZZ => {
          "mouse" === ZZ.pointerType && hZ.current && qZ.showTip(rZ, hZ.current)
        },
        onContextMenu: ZZ => {
          ZZ.preventDefault()
        },
        onClick: ZZ => {
          const fZ = AZ.current && ZZ.detail > 0;
          ZZ.detail > 0 && (AZ.current = !1), fZ || hZ.current && qZ.attempt(rZ, hZ.current, !1)
        },
        children: [(gZ || IZ || CZ.badge) && (0, nQ.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [gZ && (0, nQ.jsx)(yp.b, {
            keyCode: gZ,
            padHidesKey: !0
          }), IZ && (0, nQ.jsx)(Sa.d, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: ZZ => {
              ZZ.stopPropagation()
            },
            onClick: ZZ => {
              ZZ.stopPropagation(), qZ.showTip(rZ, hZ.current)
            },
            children: (0, nQ.jsx)(KQ.d, {
              name: "circle-info"
            })
          }), CZ.badge && (0, nQ.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, nQ.jsx)(My.c, {
              text: CZ.badge.text
            })
          })]
        }), (null === (GZ = CZ.bedwars) || void 0 === GZ ? void 0 : GZ.tiers) && (0, nQ.jsx)(iN.e, {
          owned: CZ.bedwars.tiers.owned,
          total: CZ.bedwars.tiers.total
        }), (0, nQ.jsx)(kN, {
          item: CZ
        }), (0, nQ.jsxs)("span", {
          className: "BedwarsTileName",
          children: [SZ && zZ(`bedwarsShop:${SZ}`), !SZ && (0, nQ.jsx)(My.c, {
            text: null !== (pZ = CZ.customTitle) && void 0 !== pZ ? pZ : rZ
          })]
        }), SZ && (0, nQ.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, nQ.jsx)(My.c, {
            text: CZ.description
          })
        }), (null === (yZ = CZ.bedwars) || void 0 === yZ ? void 0 : yZ.chipIn) && (0, nQ.jsx)(UN, {
          paid: CZ.bedwars.chipIn.paid,
          price: CZ.bedwars.chipIn.price
        }), (0, nQ.jsx)(PN, {
          item: CZ,
          state: KZ,
          currency: vZ
        })]
      })
    }

    function DN(ZZ) {
      ZZ.animate([{
        translate: "0"
      }, {
        translate: "-6px"
      }, {
        translate: "5px"
      }, {
        translate: "-4px"
      }, {
        translate: "3px"
      }, {
        translate: "0"
      }], {
        duration: 420
      })
    }

    function YN(ZZ) {
      var fZ, QZ;
      let {
        itemKey: aZ,
        item: sZ,
        className: GZ,
        corner: pZ,
        extra: yZ,
        bar: rZ,
        ...NZ
      } = ZZ;
      return (0, nQ.jsxs)(Sa.d, {
        as: "button",
        level: 3,
        type: "button",
        className: Aa()("BedwarsTile", "BedwarsEditTile", GZ),
        onContextMenu: ZZ => {
          ZZ.preventDefault()
        },
        ...NZ,
        children: [(0, nQ.jsx)("span", {
          className: "BedwarsTileCorner",
          children: pZ
        }), yZ, (null === (fZ = sZ.bedwars) || void 0 === fZ ? void 0 : fZ.tiers) && (0, nQ.jsx)(iN.e, {
          owned: sZ.bedwars.tiers.owned,
          total: sZ.bedwars.tiers.total
        }), (0, nQ.jsx)(kN, {
          item: sZ
        }), (0, nQ.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, nQ.jsx)(My.c, {
            text: null !== (QZ = sZ.customTitle) && void 0 !== QZ ? QZ : aZ
          })
        }), rZ]
      })
    }

    function ON(ZZ) {
      let {
        shopInfo: fZ,
        categoryKey: QZ,
        editable: sZ,
        draft: GZ,
        setDraft: pZ,
        touch: yZ,
        tileStateOf: rZ,
        currencyOf: gZ,
        keyCodes: IZ
      } = ZZ;
      const {
        t: CZ
      } = (0, NZ.J)(), KZ = sZ.maxPins, [vZ, uZ] = (0, aZ.useState)(null), qZ = null !== vZ && GZ.includes(vZ) ? vZ : null, zZ = function(ZZ) {
        const [fZ, QZ] = (0, aZ.useState)(null), sZ = (0, aZ.useRef)(null), GZ = (0, aZ.useRef)(null), pZ = (0, aZ.useRef)(!1), yZ = (0, aZ.useRef)(ZZ);
        return yZ.current = ZZ, (0, aZ.useEffect)((() => () => {
          var ZZ;
          null === (ZZ = GZ.current) || void 0 === ZZ || ZZ.abort()
        }), []), {
          dragging: fZ,
          ghostRef: sZ,
          onPointerDown: (ZZ, fZ) => {
            var aZ;
            if (pZ.current = !1, fZ.button > 0 || (0, Ey.n)(fZ.nativeEvent)) return;
            null === (aZ = GZ.current) || void 0 === aZ || aZ.abort();
            const rZ = new AbortController;
            GZ.current = rZ;
            const NZ = {
                x: fZ.clientX,
                y: fZ.clientY
              },
              gZ = fZ.pointerId;
            let IZ = !1;
            window.addEventListener("pointermove", (fZ => {
              if (fZ.pointerId !== gZ || !IZ && (0, HN.b)(NZ, fZ)) return;
              IZ || (IZ = !0, QZ({
                pin: ZZ,
                x: fZ.clientX,
                y: fZ.clientY
              }));
              const aZ = sZ.current;
              aZ && (aZ.style.left = `${fZ.clientX}px`, aZ.style.top = `${fZ.clientY}px`), yZ.current(ZZ, fZ.clientX, fZ.clientY)
            }), {
              signal: rZ.signal
            });
            const CZ = ZZ => {
              ZZ.pointerId === gZ && (rZ.abort(), IZ && (pZ.current = !0, QZ(null)))
            };
            window.addEventListener("pointerup", CZ, {
              signal: rZ.signal
            }), window.addEventListener("pointercancel", CZ, {
              signal: rZ.signal
            })
          },
          endsDrag: () => {
            const ZZ = pZ.current;
            return pZ.current = !1, ZZ
          }
        }
      }(((ZZ, fZ, QZ) => {
        var aZ;
        const sZ = null === (aZ = document.elementFromPoint(fZ, QZ)) || void 0 === aZ ? void 0 : aZ.closest("[data-qb-slot]"),
          yZ = sZ ? Math.min(Number(sZ.dataset.qbSlot), GZ.length - 1) : -1; - 1 !== yZ && GZ[yZ] !== ZZ && pZ(XN(GZ, ZZ, yZ))
      })), hZ = fZ[QZ].items;
      if (QZ !== sZ.categoryKey) return (0, nQ.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, MN.K)(hZ).map((ZZ => {
          var fZ;
          const QZ = hZ[ZZ],
            aZ = null === (fZ = QZ.bedwars) || void 0 === fZ ? void 0 : fZ.pin,
            sZ = void 0 !== aZ && GZ.includes(aZ);
          return (0, nQ.jsx)(YN, {
            itemKey: ZZ,
            item: QZ,
            className: Aa()({
              BedwarsEditTilePinned: sZ,
              BedwarsEditTileOff: void 0 === aZ || !sZ && GZ.length >= KZ
            }),
            "aria-disabled": void 0 === aZ || void 0,
            "aria-pressed": sZ,
            corner: null,
            bar: (0, nQ.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, nQ.jsx)(KQ.d, {
                name: sZ ? "check" : "plus"
              }), CZ(sZ ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: ZZ => {
              const fZ = void 0 === aZ ? null : function(ZZ, fZ, QZ) {
                return ZZ.includes(fZ) ? ZZ.filter((ZZ => ZZ !== fZ)) : ZZ.length < QZ ? [...ZZ, fZ] : null
              }(GZ, aZ, KZ);
              fZ ? pZ(fZ) : DN(ZZ.currentTarget)
            }
          }, ZZ)
        }))
      });
      const oZ = function(ZZ) {
          const fZ = new Map;
          for (const {
              categoryKey: aZ,
              tab: sZ
            }
            of(0, MN.j)(ZZ)) {
            if (null === sZ || "quickBuy" === sZ) continue;
            const GZ = ZZ[aZ].items;
            for (const ZZ in GZ) {
              var QZ;
              const sZ = null === (QZ = GZ[ZZ].bedwars) || void 0 === QZ ? void 0 : QZ.pin;
              void 0 === sZ || fZ.has(sZ) || fZ.set(sZ, {
                categoryKey: aZ,
                itemKey: ZZ
              })
            }
          }
          return fZ
        }(fZ),
        nZ = GZ.flatMap((ZZ => {
          const QZ = oZ.get(ZZ);
          return QZ ? [{
            pin: ZZ,
            ...QZ,
            item: fZ[QZ.categoryKey].items[QZ.itemKey]
          }] : []
        })),
        JZ = function(ZZ) {
          return (0, MN.K)(ZZ).filter((fZ => {
            var QZ;
            return void 0 === (null === (QZ = ZZ[fZ].bedwars) || void 0 === QZ ? void 0 : QZ.pin)
          }))
        }(hZ),
        cZ = Math.max(0, KZ - nZ.length),
        bZ = zZ.dragging && oZ.get(zZ.dragging.pin),
        AZ = ZZ => {
          null !== qZ && pZ(XN(GZ, qZ, Math.min(ZZ, GZ.length - 1))), uZ(null)
        };
      return (0, nQ.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [nZ.map(((ZZ, fZ) => {
          var QZ, aZ;
          let {
            pin: sZ,
            itemKey: NZ,
            item: KZ
          } = ZZ;
          const vZ = yZ ? null : null !== (QZ = IZ[fZ]) && void 0 !== QZ ? QZ : null;
          return (0, nQ.jsx)(YN, {
            itemKey: NZ,
            item: KZ,
            className: Aa()("BedwarsEditTileMovable", `BedwarsTile-${rZ(KZ)}`, {
              BedwarsEditTileSelected: qZ === sZ,
              BedwarsEditTileDragging: (null === (aZ = zZ.dragging) || void 0 === aZ ? void 0 : aZ.pin) === sZ
            }),
            "data-qb-slot": fZ,
            "data-pad-key": `quickBuy-${sZ}`,
            "aria-pressed": qZ === sZ,
            corner: (0, nQ.jsxs)(nQ.Fragment, {
              children: [vZ && (0, nQ.jsx)(yp.b, {
                keyCode: vZ,
                padHidesKey: !0
              }), yZ && (0, nQ.jsx)(KQ.d, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, nQ.jsx)(Sa.d, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "aria-label": CZ("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: ZZ => {
                ZZ.stopPropagation()
              },
              onClick: ZZ => {
                ZZ.stopPropagation(), uZ(null), pZ(GZ.filter((ZZ => ZZ !== sZ)))
              },
              children: (0, nQ.jsx)(KQ.d, {
                name: "xmark"
              })
            }),
            bar: (0, nQ.jsx)(PN, {
              item: KZ,
              state: rZ(KZ),
              currency: gZ(KZ)
            }),
            onPointerDown: ZZ => {
              zZ.onPointerDown(sZ, ZZ)
            },
            onClick: () => {
              zZ.endsDrag() || (null === qZ || qZ === sZ ? uZ(qZ === sZ ? null : sZ) : AZ(fZ))
            }
          }, sZ)
        })), JZ.map(((ZZ, fZ) => {
          var QZ;
          const aZ = hZ[ZZ],
            sZ = yZ ? null : null !== (QZ = IZ[nZ.length + fZ]) && void 0 !== QZ ? QZ : null;
          return (0, nQ.jsx)(YN, {
            itemKey: ZZ,
            item: aZ,
            className: Aa()("BedwarsEditTileLocked", `BedwarsTile-${rZ(aZ)}`),
            "data-qb-slot": nZ.length + fZ,
            title: CZ("bedwarsShop:luckyLocked"),
            corner: (0, nQ.jsxs)(nQ.Fragment, {
              children: [sZ && (0, nQ.jsx)(yp.b, {
                keyCode: sZ,
                padHidesKey: !0
              }), aZ.badge && (0, nQ.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, nQ.jsx)(My.c, {
                  text: aZ.badge.text
                })
              })]
            }),
            extra: (0, nQ.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, nQ.jsx)(KQ.d, {
                name: "lock"
              })
            }),
            bar: (0, nQ.jsx)(PN, {
              item: aZ,
              state: rZ(aZ),
              currency: gZ(aZ)
            }),
            onClick: ZZ => {
              null === qZ ? DN(ZZ.currentTarget) : AZ(GZ.length - 1)
            }
          }, ZZ)
        })), Array.from({
          length: cZ
        }, ((ZZ, fZ) => (0, nQ.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": nZ.length + JZ.length + fZ,
          children: (0, nQ.jsx)(KQ.d, {
            name: "plus"
          })
        }, fZ))), zZ.dragging && bZ && (0, nQ.jsx)("span", {
          ref: zZ.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: zZ.dragging.x,
            top: zZ.dragging.y
          },
          children: (0, nQ.jsx)(Wy, {
            item: fZ[bZ.categoryKey].items[bZ.itemKey]
          })
        })]
      })
    }
    var FN = QZ(2680);
    const TN = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up",
        luckyBlocks: "cube",
        recycle: "recycle"
      },
      RN = new Map([
        [FN.h, "shield-halved"],
        [FN.k, "gavel"],
        [FN.l, "hammer"]
      ]);

    function mN(ZZ) {
      let {
        tabs: fZ,
        labels: QZ,
        named: aZ,
        selectedCategoryKey: sZ,
        selectCategory: GZ,
        traderDot: pZ,
        disabled: yZ,
        editKey: rZ,
        manageLobby: gZ
      } = ZZ;
      const {
        t: IZ
      } = (0, NZ.J)();
      return (0, nQ.jsxs)("nav", {
        className: Aa()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: aZ
        }),
        "data-pad-tabs": "2",
        children: [fZ.map(((ZZ, fZ) => {
          var rZ;
          const {
            categoryKey: NZ,
            tab: gZ
          } = ZZ, IZ = NZ === sZ, CZ = QZ[fZ], KZ = yZ(ZZ);
          return (0, nQ.jsxs)(Sa.d, {
            level: 3,
            surface: "raised",
            interactive: !KZ,
            as: "button",
            type: "button",
            className: Aa()("BedwarsShopTab", {
              BedwarsShopTabSelected: IZ
            }),
            "aria-label": aZ ? void 0 : CZ,
            title: aZ ? void 0 : CZ,
            "aria-pressed": IZ,
            disabled: KZ,
            "data-pad-tab": !0,
            "data-pad-selected": IZ ? "true" : void 0,
            "data-pad-default-focus": IZ && (0, ty.g)(NZ) || void 0,
            onClick: () => {
              GZ(NZ)
            },
            children: [(0, nQ.jsx)(KQ.d, {
              name: null === gZ ? null !== (rZ = RN.get(NZ)) && void 0 !== rZ ? rZ : "list" : TN[gZ]
            }), aZ && (0, nQ.jsx)("span", {
              className: "BedwarsShopTabName",
              children: CZ
            }), (0, MN.B)(gZ) && !IZ && pZ && (0, nQ.jsx)(Ly.e, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, NZ)
        })), rZ && (0, nQ.jsx)(Sa.d, {
          level: 3,
          surface: "raised",
          interactive: !rZ.disabled,
          as: "button",
          type: "button",
          className: Aa()("BedwarsShopTab", {
            BedwarsShopTabSelected: rZ.editing
          }),
          "aria-label": IZ(rZ.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: IZ(rZ.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": rZ.editing,
          disabled: rZ.disabled,
          onClick: rZ.toggle,
          children: (0, nQ.jsx)(KQ.d, {
            name: rZ.editing ? "check" : "pen"
          })
        }), gZ && (0, nQ.jsx)(Sa.d, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": IZ("lobbyManageEntry:manageLobby"),
          title: IZ("lobbyManageEntry:manageLobby"),
          onClick: gZ,
          "data-pad-destructive": !0,
          children: (0, nQ.jsx)(KQ.d, {
            name: "users-gear"
          })
        })]
      })
    }

    function lN(ZZ) {
      var fZ;
      const QZ = function(ZZ) {
          var fZ;
          const QZ = (0, MN.j)(ZZ).find((ZZ => {
              let {
                tab: fZ
              } = ZZ;
              return "quickBuy" === fZ
            })),
            aZ = QZ && (null === (fZ = ZZ[QZ.categoryKey].bedwars) || void 0 === fZ ? void 0 : fZ.quickBuy);
          return QZ && aZ ? {
            categoryKey: QZ.categoryKey,
            ...aZ
          } : null
        }(ZZ),
        [sZ, GZ] = (0, aZ.useState)(null),
        pZ = (0, aZ.useRef)(sZ);
      pZ.current = sZ;
      const yZ = null === QZ || void 0 === QZ ? void 0 : QZ.pins,
        rZ = (0, aZ.useRef)(yZ);
      rZ.current = yZ;
      const [NZ, IZ] = (0, aZ.useState)(null), CZ = () => {
        var ZZ;
        const fZ = pZ.current;
        if (!fZ) return null;
        const QZ = null !== (ZZ = rZ.current) && void 0 !== ZZ ? ZZ : fZ.from;
        return dN(fZ.pins, fZ.from) || dN(fZ.pins, QZ) ? null : (gZ.gameBridge.send("saveBedwarsQuickBuy", {
          pins: fZ.pins
        }), QZ)
      }, KZ = () => {
        const ZZ = CZ();
        ZZ && IZ(ZZ), GZ(null)
      }, vZ = null !== QZ;
      (0, aZ.useEffect)((() => {
        !vZ && pZ.current && KZ()
      }), [vZ]), (0, aZ.useEffect)((() => () => {
        CZ()
      }), []);
      const uZ = null !== NZ && void 0 !== yZ && dN(yZ, NZ);
      return NZ && !uZ && IZ(null), {
        editable: QZ,
        saving: uZ,
        draft: null !== (fZ = null === sZ || void 0 === sZ ? void 0 : sZ.pins) && void 0 !== fZ ? fZ : null,
        setDraft: ZZ => {
          GZ((fZ => fZ && {
            from: fZ.from,
            pins: ZZ
          }))
        },
        start: () => {
          QZ && GZ({
            from: QZ.pins,
            pins: [...QZ.pins]
          })
        },
        finish: KZ
      }
    }

    function xN(ZZ) {
      let {
        scrollerRef: fZ
      } = ZZ;
      const QZ = (0, aZ.useRef)(null),
        sZ = (0, aZ.useRef)(null);
      (0, aZ.useEffect)((() => {
        const ZZ = fZ.current,
          aZ = QZ.current,
          GZ = sZ.current;
        if (!ZZ || !aZ || !GZ) return;
        const pZ = () => {
          const fZ = ZZ.clientHeight / Math.max(1, ZZ.scrollHeight);
          aZ.classList.toggle("BedwarsShopScrollbarIdle", ZZ.scrollHeight - ZZ.clientHeight <= 1);
          const QZ = Math.max(28, Math.round(aZ.clientHeight * Math.min(1, fZ))),
            sZ = Math.max(1, ZZ.scrollHeight - ZZ.clientHeight);
          GZ.style.height = `${QZ}px`, GZ.style.transform = `translateY(${Math.round((aZ.clientHeight-QZ)*ZZ.scrollTop/sZ)}px)`
        };
        pZ(), ZZ.addEventListener("scroll", pZ, {
          passive: !0
        });
        const yZ = new ResizeObserver(pZ);
        return yZ.observe(ZZ), ZZ.firstElementChild && yZ.observe(ZZ.firstElementChild), () => {
          ZZ.removeEventListener("scroll", pZ), yZ.disconnect()
        }
      }), [fZ]);
      return (0, nQ.jsx)("div", {
        ref: QZ,
        className: "BedwarsShopScrollbar",
        onPointerDown: ZZ => {
          const QZ = fZ.current,
            aZ = sZ.current;
          if (!QZ || !aZ || ZZ.target !== ZZ.currentTarget) return;
          const GZ = ZZ.clientY < aZ.getBoundingClientRect().top;
          QZ.scrollBy({
            top: (GZ ? -1 : 1) * QZ.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, nQ.jsx)(Sa.d, {
          level: 2,
          surface: "control",
          ref: sZ,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: ZZ => {
            const aZ = fZ.current,
              GZ = QZ.current,
              pZ = sZ.current;
            if (!aZ || !GZ || !pZ) return;
            ZZ.preventDefault(), ZZ.stopPropagation(), pZ.setPointerCapture(ZZ.pointerId);
            const yZ = ZZ.clientY,
              rZ = aZ.scrollTop,
              NZ = (aZ.scrollHeight - aZ.clientHeight) / Math.max(1, GZ.clientHeight - pZ.offsetHeight),
              gZ = ZZ => {
                aZ.scrollTop = rZ + (ZZ.clientY - yZ) * NZ
              },
              IZ = () => {
                pZ.removeEventListener("pointermove", gZ), pZ.removeEventListener("pointerup", IZ), pZ.removeEventListener("pointercancel", IZ)
              };
            pZ.addEventListener("pointermove", gZ), pZ.addEventListener("pointerup", IZ), pZ.addEventListener("pointercancel", IZ)
          }
        })
      })
    }
    var wN = QZ(10445),
      jN = QZ(5002),
      BN = QZ(39862);

    function Zg(ZZ) {
      let {
        currencyAmounts: fZ,
        fx: QZ,
        onFxEnd: aZ
      } = ZZ;
      return (0, nQ.jsx)("div", {
        className: "BedwarsShopWallet",
        children: fZ && fg(Object.keys(fZ)).map((ZZ => {
          const sZ = fZ[ZZ];
          return sZ.hidden ? null : (0, nQ.jsx)(Qg, {
            currency: ZZ,
            info: sZ,
            fx: QZ.filter((fZ => fZ.currency === ZZ)),
            onFxEnd: aZ
          }, ZZ)
        }))
      })
    }

    function fg(ZZ) {
      const fZ = ZZ => {
        const fZ = BN.c.indexOf(ZZ);
        return -1 === fZ ? BN.c.length : fZ
      };
      return [...ZZ].sort(((ZZ, QZ) => fZ(ZZ) - fZ(QZ)))
    }

    function Qg(ZZ) {
      var fZ;
      let {
        currency: QZ,
        info: sZ,
        fx: GZ,
        onFxEnd: pZ
      } = ZZ;
      const yZ = (0, aZ.useRef)(null),
        rZ = (0, aZ.useRef)(null);
      (0, jN.h)(QZ, rZ);
      const NZ = (0, jN.l)(QZ, sZ.amount),
        gZ = null === (fZ = GZ.findLast((ZZ => null === ZZ.amount))) || void 0 === fZ ? void 0 : fZ.id;
      return (0, aZ.useEffect)((() => {
        var ZZ;
        void 0 !== gZ && (null === (ZZ = yZ.current) || void 0 === ZZ || ZZ.animate([{
          scale: "1"
        }, {
          scale: "1.12"
        }, {
          scale: "1"
        }, {
          scale: "1.12"
        }, {
          scale: "1"
        }], {
          duration: 700
        }))
      }), [gZ]), (0, nQ.jsxs)(Sa.d, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: yZ,
        className: Aa()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === NZ
        }),
        title: QZ,
        children: [(0, nQ.jsx)(uN, {
          currency: sZ,
          className: "BedwarsShopChipIcon",
          iconRef: rZ
        }), (0, nQ.jsx)("b", {
          children: (0, wN.d)(NZ, 4)
        }), GZ.map((ZZ => (0, nQ.jsx)("i", {
          className: null === ZZ.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            pZ(ZZ.id)
          },
          children: null !== ZZ.amount && `-${ZZ.amount}`
        }, ZZ.id)))]
      })
    }
    const ag = ".BedwarsShopWallet, .BedwarsQuickBuyEditBar";
    const sg = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let Gg = !1;

    function pg() {
      return !Gg
    }
    const yg = ["upgrades", "luckyUpgrades"],
      rg = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function Ng(ZZ) {
      var fZ, QZ, sZ;
      const {
        shopInfo: GZ,
        selectedCategoryKey: pZ,
        selectCategory: yZ,
        canAfford: rZ,
        currencyAmounts: gZ,
        awaitingPurchase: IZ,
        message: CZ,
        renderCategoryRows: vZ,
        manageLobby: uZ
      } = ZZ, {
        t: qZ
      } = (0, NZ.J)(), {
        isTouchScreen: zZ
      } = (0, KZ.p)(["isTouchScreen"]), hZ = !0 === (null === (fZ = (0, EN.g)()) || void 0 === fZ ? void 0 : fZ.goldDot), oZ = (0, aZ.useContext)(LN), nZ = (0, GG.o)(MN.i), JZ = (0, MN.e)(GZ, nZ), cZ = (0, MN.F)(GZ, JZ), bZ = (0, MN.T)(GZ, JZ, nZ), AZ = (0, aZ.useRef)(null), WZ = (0, aZ.useRef)(null), SZ = (0, aZ.useRef)(null), LZ = (0, aZ.useRef)(0), [eZ, MZ] = (0, aZ.useState)(null), [XZ, dZ] = (0, aZ.useState)([]), [EZ, tZ] = (0, aZ.useState)([]), iZ = lN(GZ), HZ = iZ.draft, PZ = (0, MN.j)(GZ), UZ = (0, aZ.useRef)(null), kZ = PZ.map((ZZ => {
        var fZ;
        let {
          categoryKey: QZ,
          tab: aZ
        } = ZZ;
        return qZ(null === aZ ? null !== (fZ = GZ[QZ].customTitle) && void 0 !== fZ ? fZ : QZ : `bedwarsShop:${aZ}`)
      })), VZ = [...kZ, uZ && "manageLobby", iZ.editable && "editQuickBuy", HZ && "editing"].join(), DZ = function(ZZ, fZ) {
        const [QZ, sZ] = (0, aZ.useState)(""), [GZ, pZ] = (0, aZ.useState)("measureIcons"), yZ = (0, aZ.useRef)(0), [rZ, NZ] = (0, aZ.useState)(""), gZ = `${QZ}|${fZ}`, IZ = (0, aZ.useRef)(null);
        return (0, aZ.useLayoutEffect)((() => {
          const fZ = ZZ.current;
          if (!fZ) return;
          const QZ = new ResizeObserver((() => {
            var ZZ, QZ;
            const aZ = fZ.querySelector(ag);
            sZ(`${fZ.offsetWidth}:${null!==(ZZ=null===aZ||void 0===aZ?void 0:aZ.offsetWidth)&&void 0!==ZZ?ZZ:0}x${null!==(QZ=null===aZ||void 0===aZ?void 0:aZ.offsetHeight)&&void 0!==QZ?QZ:0}`)
          }));
          return QZ.observe(fZ), IZ.current = QZ, () => {
            QZ.disconnect(), IZ.current = null
          }
        }), [ZZ]), (0, aZ.useLayoutEffect)((() => {
          var fZ;
          const QZ = IZ.current,
            aZ = null === (fZ = ZZ.current) || void 0 === fZ ? void 0 : fZ.querySelector(ag);
          if (QZ && aZ) return QZ.observe(aZ), () => {
            QZ.unobserve(aZ)
          }
        }), [ZZ, fZ]), (0, aZ.useLayoutEffect)((() => {
          pZ("measureIcons")
        }), [QZ, fZ]), (0, aZ.useLayoutEffect)((() => {
          const fZ = ZZ.current;
          if (fZ && 0 !== fZ.offsetWidth)
            if ("measureIcons" === GZ) yZ.current = fZ.offsetHeight, pZ("measureNames");
            else if ("measureNames" === GZ) {
            NZ(gZ);
            const ZZ = fZ.querySelector(".BedwarsShopTabs"),
              QZ = fZ.getBoundingClientRect().right - parseFloat(getComputedStyle(fZ).paddingRight),
              aZ = fZ.scrollWidth > fZ.clientWidth + 1 || null !== ZZ && ZZ.getBoundingClientRect().right > QZ + 1;
            pZ(fZ.offsetHeight > yZ.current || aZ ? "icons" : "names")
          }
        }), [GZ, QZ, ZZ, gZ]), {
          named: "names" === GZ || "measureNames" === GZ,
          settled: ("names" === GZ || "icons" === GZ) && rZ === gZ
        }
      }(UZ, VZ), YZ = function(ZZ, fZ, QZ, sZ, GZ) {
        const [pZ, yZ] = (0, aZ.useState)(""), [rZ, NZ] = (0, aZ.useState)(!1);
        return (0, aZ.useLayoutEffect)((() => {
          const fZ = ZZ.current;
          if (!fZ) return;
          const QZ = new ResizeObserver((() => {
            yZ(`${fZ.offsetWidth}x${fZ.offsetHeight}`)
          }));
          return QZ.observe(fZ), () => {
            QZ.disconnect()
          }
        }), [ZZ]), (0, aZ.useLayoutEffect)((() => {
          NZ(!1)
        }), [pZ, sZ]), (0, aZ.useLayoutEffect)((() => {
          const ZZ = fZ.current,
            aZ = QZ.current;
          !rZ && GZ && ZZ && aZ && ZZ.offsetHeight > 0 && aZ.offsetHeight > ZZ.offsetHeight + 1 && NZ(!0)
        }), [fZ, QZ, rZ, GZ, pZ, sZ]), rZ
      }(AZ, WZ, SZ, `${bZ}|${VZ}`, DZ.settled), OZ = null === (QZ = PZ.find((ZZ => ZZ.categoryKey === pZ))) || void 0 === QZ ? void 0 : QZ.tab, FZ = (0, MN.w)(null !== OZ && void 0 !== OZ ? OZ : null), TZ = GZ[pZ].items, RZ = (0, MN.l)(TZ), mZ = (0, MN.K)(TZ), lZ = (0, MN.R)(GZ, pZ, nZ), xZ = ZZ => rZ(ZZ, (0, oy.b)(ZZ, null)), wZ = ZZ => ZZ.currency ? null === gZ || void 0 === gZ ? void 0 : gZ[ZZ.currency] : void 0, jZ = (0, aZ.useRef)({
        props: ZZ,
        items: TZ,
        selectedTab: OZ
      });
      jZ.current = {
        props: ZZ,
        items: TZ,
        selectedTab: OZ
      }, (0, aZ.useEffect)((() => {
        var ZZ;
        null === (ZZ = WZ.current) || void 0 === ZZ || ZZ.scrollTo({
          top: 0
        }), MZ(null)
      }), [pZ]), (0, eN.e)((ZZ => !zZ && rg.includes(ZZ.code) && !ZZ.ctrlKey && !ZZ.altKey && !ZZ.metaKey && !(0, SN.isTypingInInput)()), (ZZ => {
        var fZ, QZ;
        (ZZ.stopPropagation(), ZZ.repeat) || (null === (fZ = WZ.current) || void 0 === fZ || null === (QZ = fZ.querySelector(`.BedwarsTile[data-key-code="${ZZ.code}"]`)) || void 0 === QZ || QZ.click())
      }));
      const BZ = ZZ => {
          dZ((fZ => [...fZ, ZZ]))
        },
        Zf = {
          attempt: (ZZ, fZ, QZ) => {
            const {
              props: aZ,
              items: sZ,
              selectedTab: GZ
            } = jZ.current, pZ = sZ[ZZ];
            if (!pZ) return !1;
            if (QZ && aZ.awaitingPurchase) return !0;
            const yZ = (0, oy.b)(pZ, null),
              rZ = (0, MN.N)(pZ, aZ.canAfford(pZ, yZ));
            if ("buy" !== rZ) return fZ.animate([{
              translate: "0"
            }, {
              translate: "-6px"
            }, {
              translate: "5px"
            }, {
              translate: "-4px"
            }, {
              translate: "3px"
            }, {
              translate: "0"
            }], {
              duration: 420
            }), "short" === rZ && pZ.currency && BZ({
              id: LZ.current++,
              currency: pZ.currency,
              amount: null
            }), !1;
            aZ.buy(ZZ, pZ), fZ.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), pZ.currency && yZ > 0 && BZ({
              id: LZ.current++,
              currency: pZ.currency,
              amount: yZ
            });
            const NZ = fZ.querySelector(".BedwarsTileArtBox");
            if (NZ && GZ && !yg.includes(GZ)) {
              const ZZ = NZ.getBoundingClientRect(),
                fZ = {
                  id: LZ.current++,
                  item: pZ,
                  left: ZZ.left,
                  top: ZZ.top,
                  size: ZZ.width,
                  drop: window.innerHeight - ZZ.top
                };
              tZ((ZZ => [...ZZ, fZ]))
            }
            return !0
          },
          showTip: (ZZ, fZ) => {
            if (null === ZZ || null === fZ) return void MZ(null);
            const QZ = fZ.getBoundingClientRect();
            MZ({
              itemKey: ZZ,
              left: QZ.left + QZ.width / 2,
              top: QZ.top,
              bottom: QZ.bottom
            })
          }
        },
        ff = (ZZ, fZ, QZ) => {
          var aZ;
          const sZ = TZ[fZ];
          return (0, nQ.jsx)(VN, {
            itemKey: fZ,
            keyCode: null !== (aZ = rg[QZ]) && void 0 !== aZ ? aZ : null,
            touch: zZ,
            item: sZ,
            state: (0, MN.N)(sZ, xZ(sZ)),
            currency: wZ(sZ),
            waiting: IZ,
            actions: Zf
          }, ZZ)
        },
        Qf = iZ.editable,
        af = Qf && {
          editing: null !== HZ,
          disabled: iZ.saving,
          toggle: () => {
            null === HZ ? iZ.start() : iZ.finish(), yZ(Qf.categoryKey)
          }
        },
        sf = eZ ? TZ[eZ.itemKey] : void 0;
      ! function(ZZ, fZ) {
        const QZ = (0, aZ.useRef)(ZZ);
        QZ.current = ZZ, (0, aZ.useEffect)((() => {
          const ZZ = () => {
            Gg = QZ.current, fZ(null)
          };
          return window.addEventListener("pointerdown", ZZ, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", ZZ, {
              capture: !0
            }), Gg = !1
          }
        }), [fZ])
      }(void 0 !== sf, MZ);
      const Gf = {
        "--bwRows": cZ,
        "--bwCols": JZ.columns,
        "--bwTileMinW": `${JZ.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, nQ.jsxs)("div", {
        ref: AZ,
        className: Aa()("BedwarsShopHost", {
          BedwarsShopTouch: zZ,
          BedwarsShopScrolls: YZ,
          BedwarsShopFullTiles: JZ.fullTiles
        }),
        style: Gf,
        children: [(0, nQ.jsxs)(Sa.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: Aa()("BedwarsShop", {
            BedwarsShopEditing: HZ
          }),
          children: [(0, nQ.jsxs)("header", {
            ref: UZ,
            className: "BedwarsShopHead",
            children: [(0, nQ.jsx)(mN, {
              tabs: PZ,
              labels: kZ,
              named: DZ.named,
              selectedCategoryKey: pZ,
              selectCategory: yZ,
              traderDot: hZ,
              disabled: ZZ => {
                let {
                  categoryKey: fZ,
                  tab: QZ
                } = ZZ;
                return null !== HZ && ! function(ZZ, fZ) {
                  return "quickBuy" === ZZ || Object.values(fZ).some((ZZ => {
                    var fZ;
                    return void 0 !== (null === (fZ = ZZ.bedwars) || void 0 === fZ ? void 0 : fZ.pin)
                  }))
                }(QZ, GZ[fZ].items)
              },
              editKey: af,
              manageLobby: uZ
            }), HZ && Qf && af && (0, nQ.jsx)(tN, {
              count: HZ.length,
              max: Qf.maxPins,
              canReset: !dN(HZ, Qf.defaults),
              onReset: () => {
                iZ.setDraft([...Qf.defaults])
              },
              onDone: af.toggle
            }), !HZ && (0, nQ.jsx)(Zg, {
              currencyAmounts: gZ,
              fx: XZ,
              onFxEnd: ZZ => {
                dZ((fZ => fZ.filter((fZ => fZ.id !== ZZ))))
              }
            }), (0, nQ.jsx)("div", {
              ref: oZ,
              className: "BedwarsShopClose"
            })]
          }), (0, nQ.jsxs)(Sa.d, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            style: {
              "--bwWellH": bZ
            },
            children: [(0, nQ.jsx)("div", {
              ref: SZ,
              className: "BedwarsShopRuler",
              "aria-hidden": !0
            }), (0, nQ.jsx)("div", {
              ref: WZ,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              "data-pad-tab-panel": !0,
              onScroll: () => {
                MZ(null)
              },
              children: (0, nQ.jsxs)("div", {
                className: Aa()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, MN.r)(TZ)
                }),
                children: [FZ && (0, nQ.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: vZ()
                }), RZ.length > 0 && (0, nQ.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": RZ.length
                  },
                  children: RZ.map(((ZZ, fZ) => {
                    let {
                      stat: QZ,
                      itemKey: aZ
                    } = ZZ;
                    return ff(QZ, aZ, fZ)
                  }))
                }), HZ && Qf && !FZ && (0, nQ.jsx)(ON, {
                  shopInfo: GZ,
                  categoryKey: pZ,
                  editable: Qf,
                  draft: HZ,
                  setDraft: iZ.setDraft,
                  touch: zZ,
                  tileStateOf: ZZ => (0, MN.N)(ZZ, xZ(ZZ)),
                  currencyOf: wZ,
                  keyCodes: rg
                }, pZ), !HZ && !FZ && (0, nQ.jsx)("div", {
                  className: Aa()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== lZ
                  }),
                  style: null === lZ ? void 0 : {
                    "--bwGridRows": lZ
                  },
                  children: mZ.map(((ZZ, fZ) => ff(ZZ, ZZ, RZ.length + fZ)))
                })]
              })
            }), (0, nQ.jsx)(xN, {
              scrollerRef: WZ
            })]
          }), CZ]
        }), eZ && sf && (0, nQ.jsxs)(Sa.d, {
          level: 3,
          surface: "page",
          className: Aa()("BedwarsShopTip", {
            BedwarsShopTipBelow: eZ.top < 120
          }),
          style: {
            "--bwTipX": `${eZ.left}px`,
            top: eZ.top < 120 ? eZ.bottom : eZ.top
          },
          children: [(0, nQ.jsx)("b", {
            children: (0, nQ.jsx)(My.c, {
              text: null !== (sZ = sf.customTitle) && void 0 !== sZ ? sZ : eZ.itemKey
            })
          }), (0, nQ.jsx)(My.c, {
            text: sf.description
          })]
        }), EZ.map((ZZ => (0, nQ.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: ZZ.left,
            top: ZZ.top,
            width: ZZ.size,
            height: ZZ.size,
            "--bwDrop": `${ZZ.drop}px`
          },
          onAnimationEnd: () => {
            tZ((fZ => fZ.filter((fZ => fZ.id !== ZZ.id))))
          },
          children: ZZ.item.image && (0, nQ.jsx)(Wy, {
            item: ZZ.item
          })
        }, ZZ.id)))]
      })
    }

    function gg(ZZ) {
      let {
        currency: fZ,
        info: QZ,
        smaller: sZ,
        show: GZ
      } = ZZ;
      const pZ = (0, aZ.useRef)(null);
      (0, jN.h)(fZ, pZ, GZ);
      const yZ = (0, jN.l)(fZ, QZ.amount);
      return (0, nQ.jsxs)("div", {
        className: Aa()("ShopCurrencyDiv", {
          SmallText: sZ
        }),
        children: [(0, nQ.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, nQ.jsx)("div", {
            ref: pZ,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: QZ.iconColour
            },
            children: (0, nQ.jsx)(vN, {
              iconName: QZ.icon
            })
          }), "\xa0", (0, wN.d)(yZ, 6)]
        }), void 0 !== QZ.subtext && QZ.subtext.length > 0 && (0, nQ.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, nQ.jsx)(My.c, {
            text: QZ.subtext
          })
        })]
      })
    }
    class Ig {
      constructor(ZZ) {
        this.info = ZZ
      }
      static fromShopInfo(ZZ) {
        const fZ = {};
        for (const QZ in ZZ) {
          const aZ = !0 === ZZ[QZ].redDot && !0 !== ZZ[QZ].forceRemoveRedDot;
          fZ[QZ] = {
            redDot: aZ,
            items: {}
          };
          for (const sZ in ZZ[QZ].items) {
            const aZ = ZZ[QZ].items[sZ],
              GZ = !0 === aZ.redDot && !0 !== aZ.forceRemoveRedDot;
            fZ[QZ].items[sZ] = {
              redDot: GZ
            }
          }
        }
        return new Ig(fZ)
      }
      anyCategoryHasRedDots() {
        for (const ZZ in this.info)
          if (this.categoryHasRedDot(ZZ)) return !0;
        return !1
      }
      doesCategoryExist(ZZ) {
        return !(0, hZ.I)(this.info[ZZ])
      }
      categoryHasRedDot(ZZ) {
        return !0 === this.info[ZZ].redDot
      }
      updateCategoryRedDot(ZZ, fZ) {
        this.info[ZZ].redDot = fZ
      }
      doesItemExist(ZZ, fZ) {
        return this.doesCategoryExist(ZZ) && !(0, hZ.I)(this.info[ZZ].items[fZ])
      }
      itemHasRedDot(ZZ, fZ) {
        return !0 === this.info[ZZ].items[fZ].redDot
      }
      updateItemRedDot(ZZ, fZ, QZ) {
        this.info[ZZ].items[fZ].redDot = QZ
      }
      shallowCopy() {
        return new Ig(this.info)
      }
    }

    function Cg(ZZ, fZ) {
      return `${ZZ}\x1f${fZ}`
    }

    function Kg(ZZ, fZ, QZ) {
      const aZ = Ig.fromShopInfo(ZZ);
      for (const yZ in ZZ) {
        var sZ;
        if (QZ.doesCategoryExist(yZ)) {
          (null === (sZ = fZ[yZ]) || void 0 === sZ ? void 0 : sZ.redDot) === ZZ[yZ].redDot && aZ.updateCategoryRedDot(yZ, QZ.categoryHasRedDot(yZ));
          for (const sZ in ZZ[yZ].items) {
            var GZ, pZ;
            QZ.doesItemExist(yZ, sZ) && ((null === (GZ = fZ[yZ]) || void 0 === GZ || null === (pZ = GZ.items[sZ]) || void 0 === pZ ? void 0 : pZ.redDot) === ZZ[yZ].items[sZ].redDot && aZ.updateItemRedDot(yZ, sZ, QZ.itemHasRedDot(yZ, sZ)))
          }
        }
      }
      return aZ
    }

    function vg(ZZ, fZ, QZ, aZ, sZ) {
      if (null !== fZ && !aZ) return fZ;
      if (null === QZ || !ZZ[QZ] || sZ && !aZ) {
        const fZ = (0, MN.p)(ZZ);
        return fZ.length > 0 ? fZ[0] : null
      }
      return QZ
    }

    function ug(ZZ, fZ, QZ) {
      if ((0, hZ.I)(ZZ) || 0 === Object.keys(ZZ).length) return {
        shopInfo: {},
        redDotInfo: Ig.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: aZ,
        autoSelectCategory: sZ
      } = function(ZZ) {
        const fZ = oZ.siteUsedData[oZ.siteUsed].adConfig.showRewardedAds,
          QZ = {};
        let aZ = null;
        for (const sZ in ZZ) {
          const GZ = ZZ[sZ],
            pZ = {};
          let yZ = !1;
          for (const ZZ in GZ.items) {
            const QZ = GZ.items[ZZ];
            (0, oy.g)(QZ, fZ) && (pZ[ZZ] = QZ, yZ = !0)
          }
          yZ && (QZ[sZ] = {
            ...GZ,
            items: pZ
          }, !0 === GZ.autoSelectCategory && (aZ = sZ))
        }
        return {
          shopInfo: QZ,
          autoSelectCategory: aZ
        }
      }(ZZ);
      return {
        shopInfo: aZ,
        redDotInfo: Kg(aZ, fZ.shopInfo, fZ.redDotInfo),
        selectedCategoryKey: vg(aZ, sZ, fZ.selectedCategoryKey, QZ, (0, MN.s)(aZ) && !(0, MN.s)(fZ.shopInfo))
      }
    }

    function qg(ZZ, fZ, QZ, aZ, sZ) {
      const GZ = {},
        pZ = (ZZ, fZ, pZ, yZ) => {
          var rZ, NZ;
          const gZ = Cg(ZZ, fZ),
            IZ = null !== (rZ = QZ[gZ]) && void 0 !== rZ ? rZ : QZ[fZ];
          if (null !== (NZ = yZ.userInput) && void 0 !== NZ && NZ.type) switch (yZ.userInput.type) {
            case "dropdown": {
              var CZ;
              const ZZ = !IZ || !yZ.userInput.dropdownOptions.some((ZZ => (0, oy.d)(ZZ) === IZ)),
                fZ = yZ.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === pZ || void 0 === pZ || null === (CZ = pZ.userInput) || void 0 === CZ ? void 0 : CZ.type) || JSON.stringify(pZ.userInput.dropdownOptions) !== JSON.stringify(yZ.userInput.dropdownOptions)),
                QZ = yZ.userInput,
                aZ = !(0, hZ.I)(QZ.initialValue) && QZ.dropdownOptions.some((ZZ => (0, oy.d)(ZZ) === QZ.initialValue));
              var KZ;
              if (ZZ || fZ)
                if (aZ) GZ[gZ] = null !== (KZ = yZ.userInput.initialValue) && void 0 !== KZ ? KZ : null;
                else yZ.userInput.dropdownOptions.length > 0 ? GZ[gZ] = (0, oy.d)(yZ.userInput.dropdownOptions[0]) : GZ[gZ] = null;
              else GZ[gZ] = IZ;
              return
            }
            case "text":
            case "number":
              var vZ, uZ, qZ;
              if ((null === pZ || void 0 === pZ ? void 0 : pZ.userInput) !== yZ.userInput) GZ[gZ] = null !== (vZ = null !== (uZ = yZ.userInput.initialValue) && void 0 !== uZ ? uZ : IZ) && void 0 !== vZ ? vZ : "";
              else GZ[gZ] = null !== (qZ = null !== IZ && void 0 !== IZ ? IZ : yZ.userInput.initialValue) && void 0 !== qZ ? qZ : "";
              return;
            case "color":
              var zZ, oZ, nZ;
              if ((null === pZ || void 0 === pZ ? void 0 : pZ.userInput) !== yZ.userInput) GZ[gZ] = null !== (zZ = null !== (oZ = yZ.userInput.initialValue) && void 0 !== oZ ? oZ : IZ) && void 0 !== zZ ? zZ : "#000000";
              else GZ[gZ] = null !== (nZ = null !== IZ && void 0 !== IZ ? IZ : yZ.userInput.initialValue) && void 0 !== nZ ? nZ : "#000000";
              return;
            case "player": {
              const ZZ = (0, oy.f)(aZ, sZ, yZ.userInput);
              return void(IZ && ZZ.includes(IZ) ? GZ[gZ] = IZ : GZ[gZ] = ZZ.length > 0 ? ZZ[0] : null)
            }
          }
        };
      for (const rZ in ZZ)
        for (const QZ in ZZ[rZ].items) {
          var yZ;
          const aZ = ZZ[rZ].items[QZ];
          pZ(rZ, QZ, null === (yZ = fZ[rZ]) || void 0 === yZ ? void 0 : yZ.items[QZ], aZ)
        }
      return GZ
    }
    var zg = QZ(944);
    const hg = (0, aZ.memo)((function(ZZ) {
      let {
        show: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, NZ.J)(), sZ = (0, os.f)("players", cg), GZ = (0, os.f)("players", bg), pZ = (0, iy.d)(), [rZ, IZ] = (0, aZ.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: Ig.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), CZ = (0, aZ.useRef)(""), KZ = (0, aZ.useRef)(null), uZ = (0, aZ.useRef)(0), hZ = (0, aZ.useRef)(void 0), oZ = (0, aZ.useRef)(null), nZ = (0, aZ.useRef)(rZ), JZ = (0, aZ.useRef)(null), cZ = (0, aZ.useRef)(!1), bZ = rZ.redDotInfo.anyCategoryHasRedDots(), [AZ, WZ] = (0, aZ.useState)(null), SZ = (0, aZ.useRef)(!1);
      let LZ = !1,
        eZ = 0,
        MZ = 0;
      if (rZ.currencyAmounts) {
        for (const ZZ in rZ.currencyAmounts) {
          var XZ;
          const fZ = rZ.currencyAmounts[ZZ];
          fZ.hidden || (eZ++, (null === (XZ = fZ.subtext) || void 0 === XZ ? void 0 : XZ.length) > 0 && MZ++)
        }
        LZ = eZ + MZ > 4
      }(0, aZ.useEffect)((() => {
        QG.l.jI("showShopIconRedDot", bZ, !0)
      }), [bZ]), (0, aZ.useEffect)((() => {
        gZ.gameBridge.send("setShopOpen", fZ), fZ || (clearTimeout(hZ.current), IZ((ZZ => ZZ.awaitingPurchase ? {
          ...ZZ,
          awaitingPurchase: !1
        } : ZZ)))
      }), [fZ]), (0, aZ.useEffect)((() => () => {
        gZ.gameBridge.send("setShopOpen", !1), clearTimeout(hZ.current)
      }), []), (0, aZ.useEffect)((() => {
        var ZZ;
        nZ.current = rZ, (0, EN.c)((null !== (ZZ = JZ.current) && void 0 !== ZZ ? ZZ : rZ).shopInfo, rZ.currencyAmounts)
      }), [rZ]), (0, aZ.useEffect)((() => {
        if (null === AZ) return;
        return (0, Ey.d)("pointerdown", (ZZ => {
          const fZ = ZZ.target;
          null !== fZ && void 0 !== fZ && fZ.closest(".ShopItem") || WZ(null)
        }))
      }), [AZ]);
      const dZ = ZZ => {
          IZ((fZ => ({
            ...fZ,
            ...ZZ
          })))
        },
        EZ = ZZ => {
          var fZ;
          clearTimeout(null === (fZ = rZ.onBoughtInfo) || void 0 === fZ ? void 0 : fZ.timeout);
          const QZ = setTimeout((() => {
            dZ({
              onBoughtInfo: null
            })
          }), Py.b);
          CZ.current = ZZ, dZ({
            onBoughtInfo: {
              text: ZZ,
              timeout: QZ,
              categoryKey: KZ.current
            }
          })
        },
        tZ = ZZ => {
          const fZ = ug(ZZ, rZ, !0);
          return (0 === Object.keys(fZ.shopInfo).length || cZ.current && !(0, MN.s)(fZ.shopInfo)) && vZ.f.closePage(zZ.s.SHOP), {
            ...fZ,
            userInputsPerItem: qg(fZ.shopInfo, rZ.shopInfo, rZ.userInputsPerItem, sZ, GZ)
          }
        },
        iZ = () => {
          var ZZ;
          return null !== (ZZ = JZ.current) && void 0 !== ZZ ? ZZ : rZ
        },
        HZ = ZZ => {
          const fZ = iZ(),
            QZ = ug(ZZ, fZ, !1);
          JZ.current = QZ, UZ(), (0, EN.c)(QZ.shopInfo, nZ.current.currencyAmounts);
          const aZ = QZ.redDotInfo.anyCategoryHasRedDots();
          aZ !== fZ.redDotInfo.anyCategoryHasRedDots() && QG.l.jI("showShopIconRedDot", aZ, !0)
        },
        PZ = () => {
          const ZZ = JZ.current;
          null !== ZZ && (JZ.current = null, IZ((fZ => {
            const QZ = qg(ZZ.shopInfo, fZ.shopInfo, fZ.userInputsPerItem, sZ, GZ);
            return {
              ...fZ,
              ...ZZ,
              userInputsPerItem: QZ
            }
          })))
        },
        {
          schedulePremount: UZ,
          itemsToDraw: kZ
        } = function(ZZ, fZ) {
          const QZ = (0, aZ.useRef)(null),
            sZ = (0, aZ.useRef)(null),
            GZ = (0, os.f)("connectedGame", (ZZ => ZZ.gameNameWithVariation)),
            pZ = (0, aZ.useRef)(GZ),
            yZ = (0, aZ.useRef)(0),
            [rZ, NZ] = (0, aZ.useState)(null),
            gZ = (0, aZ.useRef)(null);
          var IZ;
          pZ.current !== GZ && (pZ.current = GZ, yZ.current++, QZ.current = null, null === (IZ = gZ.current) || void 0 === IZ || IZ.call(gZ), gZ.current = null);
          const CZ = rZ === yZ.current;
          return (0, aZ.useEffect)((() => () => {
            var ZZ;
            null === (ZZ = gZ.current) || void 0 === ZZ || ZZ.call(gZ)
          }), []), (0, aZ.useEffect)((() => {
            const fZ = sZ.current;
            if (ZZ || null === fZ) return;
            (0, zs.g)(fZ), document.activeElement instanceof HTMLElement && fZ.contains(document.activeElement) && document.activeElement.blur();
            const QZ = fZ.closest(".ShopItemsWrapper");
            null !== QZ && (QZ.scrollTop = 0)
          }), [ZZ]), (0, aZ.useLayoutEffect)((() => {
            CZ && fZ()
          }), [CZ]), {
            schedulePremount: () => {
              if (CZ || null !== gZ.current || !(0, zg.e)()) return;
              const ZZ = yZ.current;
              gZ.current = (0, zg.i)((() => {
                NZ(ZZ)
              }))
            },
            itemsToDraw: (fZ, GZ) => {
              if (null !== QZ.current && (!fZ || !ZZ)) return QZ.current;
              if (!ZZ && (!fZ || !CZ)) return null;
              const pZ = (0, aZ.cloneElement)(GZ(), {
                ref: sZ
              });
              return QZ.current = pZ, pZ
            }
          }
        }(fZ, PZ),
        VZ = (ZZ, fZ, QZ) => {
          const aZ = rZ.selectedCategoryKey,
            sZ = Cg(aZ, ZZ),
            GZ = null !== QZ && void 0 !== QZ ? QZ : rZ.userInputsPerItem[sZ],
            pZ = {
              categoryKey: aZ,
              itemKey: ZZ,
              userInput: GZ
            };
          if (KZ.current = aZ, fZ.isRewardedAd) {
            if (Date.now() - uZ.current < 5e3) return;
            (0, Zs.ab)((() => {
              var QZ, aZ, GZ;
              console.log("bought rewarded ad");
              const yZ = JZ.current,
                rZ = (null !== yZ && void 0 !== yZ ? yZ : nZ.current).shopInfo,
                NZ = pZ.categoryKey ? null === (QZ = rZ[pZ.categoryKey]) || void 0 === QZ ? void 0 : QZ.items[ZZ] : null;
              if (!NZ || !NZ.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (aZ = fZ.userInput) || void 0 === aZ ? void 0 : aZ.type) === (null === NZ || void 0 === NZ || null === (GZ = NZ.userInput) || void 0 === GZ ? void 0 : GZ.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: IZ,
                userInputsPerItem: CZ
              } = nZ.current, KZ = OZ.current;
              pZ.userInput = (null === yZ ? CZ : qg(yZ.shopInfo, IZ, CZ, KZ.playerIds, KZ.localPlayerId))[sZ], gZ.gameBridge.send("buyShopItem", pZ), fZ.onBoughtMessage && EZ(fZ.onBoughtMessage)
            })), uZ.current = Date.now()
          } else {
            gZ.gameBridge.send("buyShopItem", pZ), dZ({
              awaitingPurchase: !0
            }), clearTimeout(hZ.current), hZ.current = setTimeout((() => {
              oZ.current = null, dZ({
                awaitingPurchase: !1
              })
            }), 1e3);
            const ZZ = (0, oy.b)(fZ, GZ);
            if (oZ.current = null, !isNaN(ZZ) && (0, Py.i)(rZ.currencyAmounts, fZ.currency)) {
              0 !== ZZ && (oZ.current = {
                currency: fZ.currency,
                amountBefore: rZ.currencyAmounts[fZ.currency].amount
              });
              const QZ = {
                ...rZ.currencyAmounts
              };
              QZ[fZ.currency].amount -= ZZ, dZ({
                currencyAmounts: QZ
              })
            }
            fZ.onBoughtMessage && EZ(fZ.onBoughtMessage)
          }
        },
        DZ = (ZZ, fZ) => {
          if (null === fZ || !ZZ.shopInfo[fZ]) return ZZ;
          let QZ = ZZ.redDotInfo;
          return QZ.categoryHasRedDot(fZ) && (QZ.updateCategoryRedDot(fZ, !1), QZ = QZ.shallowCopy()), {
            ...ZZ,
            selectedCategoryKey: fZ,
            redDotInfo: QZ
          }
        },
        YZ = ZZ => {
          PZ(), IZ((fZ => DZ(fZ, ZZ)))
        };
      (0, qZ.i)(ty.m, (() => {
        PZ(), IZ((ZZ => {
          const fZ = (0, ty.p)((0, MN.p)(ZZ.shopInfo), ZZ.selectedCategoryKey, (fZ => (0, ty.i)(ZZ.shopInfo[fZ].items)));
          return fZ === ZZ.selectedCategoryKey ? ZZ : DZ(ZZ, fZ)
        }))
      })), (0, qZ.i)("showShopFromServer", (ZZ => {
        let {
          toggle: QZ,
          rf: aZ
        } = ZZ;
        const sZ = 0 !== Object.keys(iZ().shopInfo).length;
        aZ && YZ(aZ), !sZ || QZ && fZ ? vZ.f.closePage(zZ.s.SHOP) : vZ.f.openPage(zZ.s.SHOP)
      })), (0, qZ.i)(Py.j, (ZZ => {
        YZ(ZZ), vZ.f.openPage(zZ.s.SHOP)
      })), (0, qZ.i)("closeShopOnDamaged", (() => {
        fZ && vZ.f.close()
      })), (0, qZ.i)("overShopInfo", (ZZ => {
        EZ(ZZ)
      })), (0, yZ.g)("currencyAmounts", (ZZ => {
        var fZ;
        const QZ = oZ.current;
        QZ && (null === ZZ || void 0 === ZZ || null === (fZ = ZZ[QZ.currency]) || void 0 === fZ ? void 0 : fZ.amount) === QZ.amountBefore ? dZ({
          currencyAmounts: ZZ
        }) : (oZ.current = null, dZ({
          currencyAmounts: ZZ,
          awaitingPurchase: !1
        }))
      })), (0, yZ.g)("shopInfo", (ZZ => {
        fZ ? dZ({
          ...tZ(ZZ),
          awaitingPurchase: !1
        }) : HZ(ZZ)
      })), (0, aZ.useLayoutEffect)((() => {
        fZ && (cZ.current = (0, MN.s)(iZ().shopInfo), PZ())
      }), [fZ]);
      const OZ = (0, aZ.useRef)({
        playerIds: sZ,
        localPlayerId: GZ
      });
      (0, aZ.useEffect)((() => {
        OZ.current.playerIds === sZ && OZ.current.localPlayerId === GZ || (OZ.current = {
          playerIds: sZ,
          localPlayerId: GZ
        }, fZ ? IZ((ZZ => {
          const fZ = tZ(ZZ.shopInfo);
          return {
            ...ZZ,
            ...fZ
          }
        })) : HZ(iZ().shopInfo))
      }), [sZ, GZ]);
      const FZ = rZ.selectedCategoryKey,
        TZ = (0, Yr.d)(),
        RZ = (ZZ, fZ) => (0, Py.f)(rZ.currencyAmounts, ZZ, fZ),
        mZ = (ZZ, fZ) => {
          var QZ, aZ, sZ;
          const GZ = Cg(FZ, ZZ),
            pZ = rZ.shopInfo[FZ].items[ZZ],
            yZ = TZ ? pZ : function(ZZ) {
              var fZ, QZ, aZ, sZ, GZ;
              const pZ = ZZ.ifHyperRankUnsold;
              if (!pZ) return ZZ;
              return {
                ...ZZ,
                canBuy: null !== (fZ = pZ.canBuy) && void 0 !== fZ ? fZ : ZZ.canBuy,
                buyButtonText: null !== (QZ = pZ.buyButtonText) && void 0 !== QZ ? QZ : ZZ.buyButtonText,
                customTitle: null !== (aZ = pZ.customTitle) && void 0 !== aZ ? aZ : ZZ.customTitle,
                description: null !== (sZ = pZ.description) && void 0 !== sZ ? sZ : ZZ.description,
                hidden: null !== (GZ = pZ.hidden) && void 0 !== GZ ? GZ : ZZ.hidden
              }
            }(pZ);
          if (yZ.hidden) return null;
          const NZ = rZ.userInputsPerItem[GZ],
            gZ = (0, oy.b)(yZ, NZ),
            IZ = RZ(yZ, gZ),
            CZ = yZ.enchant,
            KZ = CZ ? (0, UQ.qb)(null !== (QZ = yZ.customTitle) && void 0 !== QZ ? QZ : ZZ, {
              colour: UQ.ib[CZ.tier]
            }) : null !== (aZ = yZ.customTitle) && void 0 !== aZ ? aZ : ZZ,
            vZ = fZ => {
              const QZ = null !== fZ && void 0 !== fZ ? fZ : NZ,
                aZ = void 0 !== fZ ? (0, oy.b)(yZ, fZ) : gZ;
              RZ(yZ, aZ) && null !== QZ && VZ(ZZ, yZ, fZ);
              let sZ = rZ.redDotInfo;
              sZ.itemHasRedDot(FZ, ZZ) && (sZ.updateItemRedDot(FZ, ZZ, !1), sZ = sZ.shallowCopy()), dZ({
                redDotInfo: sZ
              })
            };
          return yZ.hyperRankOffer && !yZ.userInput ? (0, nQ.jsx)(Xy.c, {
            title: KZ,
            buttonText: yZ.buyButtonText,
            onClick: () => {
              vZ()
            }
          }, GZ) : (0, nQ.jsxs)(Sa.d, {
            level: 3,
            size: "medium",
            interactive: !yZ.userInput && IZ,
            className: Aa()("ShopItem", {
              ShopItemNoInput: !yZ.userInput,
              ShopItemNoInputCanBuy: !yZ.userInput && IZ,
              ShopItemNoInputSelected: yZ.isSelected,
              ShopItemEnchant: !!CZ
            }),
            "data-pad-focusable": !yZ.userInput || void 0,
            "data-pad-unavailable": !yZ.userInput && !IZ || void 0,
            "data-pad-repeat": null !== (sZ = (0, ty.d)(yZ)) && void 0 !== sZ ? sZ : void 0,
            "data-pad-repeat-wait": rZ.awaitingPurchase || void 0,
            onClick: () => {
              if (CZ && SZ.current) {
                if (AZ !== GZ) return void WZ(GZ);
                WZ(null)
              }
              yZ.userInput || vZ()
            },
            onPointerDown: ZZ => {
              CZ && (SZ.current = (0, Jy.r)(ZZ))
            },
            onPointerEnter: ZZ => {
              CZ && !(0, Jy.r)(ZZ) && WZ(GZ)
            },
            onPointerLeave: ZZ => {
              CZ && !(0, Jy.r)(ZZ) && WZ((ZZ => ZZ === GZ ? null : ZZ))
            },
            style: {
              zIndex: Object.keys(rZ.shopInfo[FZ].items).length - fZ
            },
            children: [rZ.redDotInfo.itemHasRedDot(FZ, ZZ) && (0, nQ.jsx)(Ly.e, {
              top: "-6px",
              right: "-6px"
            }), yZ.badge && (0, nQ.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, nQ.jsx)("div", {
                className: Aa()("ShopBadgeMain", yZ.badge.type),
                children: (0, nQ.jsx)(My.c, {
                  text: yZ.badge.text
                })
              })
            }), (0, nQ.jsx)("div", {
              className: "ShopItemLeft",
              children: yZ.image && (0, nQ.jsx)(Wy, {
                item: yZ,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, nQ.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, nQ.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, nQ.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, nQ.jsx)(My.c, {
                    text: KZ
                  })
                }), (0, nQ.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, nQ.jsx)(My.c, {
                    text: yZ.description
                  })
                })]
              }), yZ.userInput && (0, nQ.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: ZZ => {
                  ZZ.stopPropagation()
                },
                children: [(0, nQ.jsx)(ng, {
                  item: yZ,
                  currInput: NZ,
                  updateInput: fZ => {
                    ((ZZ, fZ, QZ) => {
                      const aZ = Cg(ZZ, fZ),
                        sZ = {
                          ...rZ.userInputsPerItem
                        };
                      sZ[aZ] = QZ, dZ({
                        userInputsPerItem: sZ
                      })
                    })(FZ, ZZ, fZ)
                  },
                  onSubmit: ZZ => {
                    vZ(ZZ)
                  }
                }), ("dropdown" !== yZ.userInput.type || !yZ.userInput.autoSubmit) && (0, nQ.jsx)(CQ.d, {
                  className: "ItemCostButton",
                  disabled: !IZ && null !== NZ,
                  onClick: () => {
                    vZ()
                  },
                  children: (0, nQ.jsx)(og, {
                    item: yZ,
                    cost: gZ,
                    currencyAmounts: rZ.currencyAmounts
                  })
                })]
              })]
            }), !yZ.userInput && (0, nQ.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, nQ.jsx)(og, {
                item: yZ,
                cost: gZ,
                currencyAmounts: rZ.currencyAmounts
              })
            }), CZ && AZ === GZ && (0, nQ.jsxs)(Sa.d, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, nQ.jsx)(My.c, {
                text: KZ
              }), (0, nQ.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, nQ.jsx)(My.c, {
                  text: (0, ny.e)("", CZ.enchantments, CZ.enchantmentData)
                })
              })]
            })]
          }, GZ)
        },
        lZ = function(ZZ) {
          for (const fZ in ZZ)
            if (ZZ[fZ].smp) return !0;
          return !1
        }(rZ.shopInfo),
        xZ = sr(rZ.shopInfo, FZ),
        wZ = function(ZZ, fZ) {
          var QZ;
          return !!fZ && !(null === (QZ = ZZ[fZ]) || void 0 === QZ || !QZ.loadout)
        }(rZ.shopInfo, FZ),
        jZ = () => {
          (0, Hy.h)({
            page: (0, Hy.d)(),
            source: "shop"
          })
        },
        BZ = (0, MN.s)(rZ.shopInfo),
        Zf = BZ && fZ,
        ff = () => {
          var ZZ;
          return (0, nQ.jsxs)(nQ.Fragment, {
            children: [(null === (ZZ = rZ.shopInfo[FZ]) || void 0 === ZZ ? void 0 : ZZ.description) && (0, nQ.jsx)(Sa.d, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, nQ.jsx)(My.c, {
                text: rZ.shopInfo[FZ].description
              })
            }), kZ(null === JZ.current, (() => {
              var ZZ;
              return (0, nQ.jsx)("div", {
                className: "ShopItems",
                "data-pad-initial-area": !0,
                children: (0, Py.m)(null === (ZZ = rZ.shopInfo[FZ]) || void 0 === ZZ ? void 0 : ZZ.items).map(((ZZ, fZ) => mZ(ZZ, fZ)))
              })
            }))]
          })
        },
        Qf = (0, nQ.jsx)("div", {
          className: Aa()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== rZ.onBoughtInfo
          }),
          children: (0, nQ.jsx)(My.c, {
            text: CZ.current
          })
        });
      return (0, nQ.jsxs)(zy.e, {
        className: Aa()("Menu ShopBody", {
          ShopBodyBedwars: Zf
        }),
        show: fZ,
        children: [Zf && rZ.shopInfo[FZ] && (0, nQ.jsx)(Ng, {
          shopInfo: rZ.shopInfo,
          selectedCategoryKey: FZ,
          selectCategory: YZ,
          buy: VZ,
          canAfford: RZ,
          currencyAmounts: rZ.currencyAmounts,
          awaitingPurchase: rZ.awaitingPurchase,
          message: Qf,
          renderCategoryRows: ff,
          manageLobby: pZ ? jZ : null
        }), 0 !== Object.keys(rZ.shopInfo).length && !BZ && (0, nQ.jsxs)(nQ.Fragment, {
          children: [(0, nQ.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, nQ.jsx)(ey.b, {
              items: pN(rZ.shopInfo).map((ZZ => {
                var fZ;
                return ZZ === aN ? {
                  id: ZZ,
                  title: QZ("loadoutShop:title"),
                  redDot: !1
                } : {
                  id: ZZ,
                  title: QZ(null !== (fZ = rZ.shopInfo[ZZ].customTitle) && void 0 !== fZ ? fZ : ZZ),
                  redDot: rZ.redDotInfo.categoryHasRedDot(ZZ)
                }
              })),
              link: pZ ? {
                faIcon: "users-gear",
                title: QZ("lobbyManageEntry:manageLobby"),
                onClick: jZ
              } : void 0,
              selectedItemId: wZ ? aN : FZ,
              onClick: ZZ => {
                ZZ !== aN ? YZ(ZZ) : wZ || YZ(sN(rZ.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, ty.g)(FZ)
            }), (0, nQ.jsx)("div", {
              className: "MenuSideBarFooter",
              children: rZ.currencyAmounts && Object.keys(rZ.currencyAmounts).map((ZZ => {
                const QZ = rZ.currencyAmounts[ZZ];
                return QZ.hidden ? null : (0, nQ.jsx)(gg, {
                  currency: ZZ,
                  info: QZ,
                  smaller: LZ,
                  show: fZ
                }, ZZ)
              }))
            })]
          }), (0, nQ.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            "data-pad-tab-panel": !0,
            children: [lZ && (0, nQ.jsx)(ZN, {
              show: fZ,
              shopInfo: rZ.shopInfo,
              selectedCategoryKey: FZ,
              buy: (ZZ, fZ, QZ) => {
                VZ(ZZ, fZ, QZ)
              },
              canAfford: RZ,
              message: rZ.onBoughtInfo
            }), wZ && fZ && (0, nQ.jsxs)(nQ.Fragment, {
              children: [Qf, (0, nQ.jsx)(nN, {
                shopInfo: rZ.shopInfo,
                selectedCategoryKey: FZ,
                selectCategory: YZ,
                buy: VZ,
                canAfford: RZ,
                currencyAmounts: rZ.currencyAmounts
              })]
            }), null === xZ && !wZ && (0, nQ.jsxs)(nQ.Fragment, {
              children: [Qf, (0, nQ.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, nQ.jsx)("div", {
                  className: "ShopItemsInner",
                  children: ff()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function og(ZZ) {
      let {
        item: fZ,
        cost: QZ,
        currencyAmounts: aZ
      } = ZZ;
      const sZ = !isNaN(QZ) && 0 !== QZ && (0, Py.i)(aZ, fZ.currency);
      let GZ = null;
      return fZ.buyButtonText ? GZ = fZ.buyButtonText : sZ ? (GZ = QZ, fZ.sell && (GZ = -1 * QZ), GZ = GZ.toString()) : 0 === QZ ? GZ = "Free" : fZ.isRewardedAd && (GZ = "Watch ad"), (0, hZ.I)(GZ) || " " === GZ ? null : (0, nQ.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [sZ && (0, nQ.jsx)("div", {
          style: {
            color: aZ[fZ.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, nQ.jsx)(vN, {
            iconName: aZ[fZ.currency].icon
          })
        }), (0, nQ.jsx)("div", {
          className: "BuyItemCost",
          children: (0, nQ.jsx)(My.c, {
            text: GZ
          })
        })]
      })
    }

    function ng(ZZ) {
      let {
        item: fZ,
        currInput: QZ,
        updateInput: sZ,
        onSubmit: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, NZ.J)(), yZ = (0, aZ.useRef)(null);
      if ((0, aZ.useEffect)((() => {
          const ZZ = yZ.current;
          ZZ && ZZ.value !== QZ && document.activeElement !== ZZ && (ZZ.value = null !== QZ && void 0 !== QZ ? QZ : "")
        }), [QZ]), !fZ.userInput) return null;
      let gZ = fZ.userInput;
      if (rZ.featureFlags.sanitizeShopInput && "text" === fZ.userInput.type && (gZ = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === gZ.type || "number" === gZ.type) {
        var IZ, CZ;
        console.assert(void 0 !== QZ, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(fZ)}`);
        const ZZ = "text" === gZ.type && gZ.wordCharsOnly;
        return (0, nQ.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, nQ.jsx)(uQ.e, {
            className: "ShopItemUserInputText",
            placeholderText: pZ(gZ.placeholderText),
            defaultValue: QZ,
            domRef: yZ,
            onValueChange: (fZ, QZ) => {
              !0 === ZZ && (fZ = (0, Cf.bb)(fZ)), yZ.current.value = fZ, sZ(fZ)
            },
            onEnter: GZ,
            type: gZ.type
          }, (null !== (IZ = gZ.initialValue) && void 0 !== IZ ? IZ : "") + (null !== (CZ = gZ.placeholderText) && void 0 !== CZ ? CZ : ""))
        })
      }
      if ("dropdown" === gZ.type) {
        console.assert(void 0 !== QZ, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(fZ)}`);
        const ZZ = gZ.autoSubmit;
        return (0, nQ.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, nQ.jsx)(zs.c, {
            revealOnOpen: !0,
            options: gZ.dropdownOptions.map((ZZ => (0, oy.d)(ZZ))),
            value: QZ,
            onChange: fZ => {
              let {
                value: QZ
              } = fZ;
              sZ(QZ), ZZ && GZ(QZ)
            }
          })
        })
      }
      return "player" === gZ.type ? (0, nQ.jsx)(Jg, {
        userInput: gZ,
        currInput: QZ,
        updateInput: sZ
      }) : "color" === gZ.type ? (0, nQ.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, nQ.jsx)("input", {
          type: "color",
          value: QZ,
          onChange: ZZ => {
            sZ(ZZ.target.value)
          }
        })
      }) : null
    }

    function Jg(ZZ) {
      let {
        userInput: fZ,
        currInput: QZ,
        updateInput: aZ
      } = ZZ;
      const sZ = (0, os.i)("players"),
        GZ = (0, os.i)("hiddenPlayerNames"),
        pZ = (0, oy.f)(sZ.ids, sZ.localId, fZ);
      return (0, nQ.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, nQ.jsx)(zs.c, {
          revealOnOpen: !0,
          options: pZ.map((ZZ => {
            const {
              name: fZ
            } = sZ.byId[ZZ];
            return {
              value: ZZ,
              label: null === fZ ? "" : (0, dy.h)(fZ, GZ)
            }
          })),
          value: QZ,
          onChange: ZZ => {
            let {
              value: fZ
            } = ZZ;
            aZ(fZ)
          }
        })
      })
    }

    function cg(ZZ) {
      let {
        ids: fZ
      } = ZZ;
      return fZ
    }

    function bg(ZZ) {
      let {
        localId: fZ
      } = ZZ;
      return fZ
    }
    var Ag = QZ(39865),
      Wg = QZ(39628);
    const Sg = (0, aZ.lazy)((() => Promise.resolve().then((() => QZ(7661))).then((ZZ => ZZ.inGameUiLoaded().then((() => ({
        default: ZZ.Lobbyleaderboard
      }))))))),
      Lg = (0, aZ.lazy)((() => QZ.e(152).then((() => QZ(45140))).then((ZZ => ({
        default: ZZ.LobbyManageView
      })))));

    function eg(ZZ) {
      let {
        show: fZ
      } = ZZ;
      return fZ ? (0, nQ.jsx)(Mg, {}) : null
    }

    function Mg() {
      const {
        t: ZZ
      } = (0, NZ.J)(), fZ = (0, iy.d)(), QZ = (0, yZ.i)("lobbyTeamColumns"), [sZ, GZ] = (0, aZ.useState)(QZ ? "teams" : "lobby"), pZ = [{
        value: "lobby",
        icon: "trophy",
        label: ZZ(QZ ? "lobbyManage:allStats" : "general:lobby")
      }];
      return QZ && pZ.unshift({
        value: "teams",
        icon: "user-group",
        label: ZZ("lobbyManage:teams")
      }), (0, nQ.jsxs)(aZ.Suspense, {
        fallback: (0, nQ.jsx)("div", {
          className: "LobbyLeaderboardLoading",
          children: (0, nQ.jsx)(qQ.d, {})
        }),
        children: [fZ && (0, nQ.jsx)(Lg, {
          leaderboard: (0, nQ.jsx)(Sg, {})
        }), !fZ && (0, nQ.jsxs)(IQ.e, {
          bleed: !0,
          children: [(0, nQ.jsx)(Wg.d, {
            tabs: pZ,
            value: sZ,
            ariaLabel: ZZ("general:lobby"),
            onChange: GZ
          }), (0, nQ.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            "data-pad-tab-panel": !0,
            children: [(0, nQ.jsx)(Ag.d, {}), (0, nQ.jsx)(Sg, {
              fillsPage: !0,
              teamColumns: "teams" === sZ ? QZ : null
            })]
          })]
        })]
      })
    }
    var Xg = QZ(4783);
    const dg = (0, Xg.b)() ? {
      Label: (0, aZ.lazy)((() => Promise.all([QZ.e(316), QZ.e(310), QZ.e(314), QZ.e(318), QZ.e(349), QZ.e(350)]).then((() => QZ(45105))).then((ZZ => ({
        default: ZZ.AchievementsTabLabel
      }))))),
      Shown: (0, aZ.lazy)((() => Promise.all([QZ.e(316), QZ.e(310), QZ.e(314), QZ.e(318), QZ.e(349), QZ.e(350)]).then((() => QZ(45105))).then((ZZ => ({
        default: ZZ.AchievementsTabShown
      })))))
    } : null;
    const Eg = dg && {
      Label: function(ZZ) {
        let {
          nameClassName: fZ,
          short: QZ
        } = ZZ;
        const {
          Label: sZ
        } = dg;
        return (0, nQ.jsx)(aZ.Suspense, {
          fallback: null,
          children: (0, nQ.jsx)(sZ, {
            nameClassName: fZ,
            short: QZ
          })
        })
      },
      Shown: function(ZZ) {
        let {
          children: fZ
        } = ZZ;
        const {
          Shown: QZ
        } = dg;
        return (0, nQ.jsx)(aZ.Suspense, {
          fallback: fZ,
          children: (0, nQ.jsx)(QZ, {
            children: fZ
          })
        })
      }
    };
    var tg = QZ(6517),
      ig = QZ(39644),
      Hg = QZ(450),
      Pg = QZ(4830),
      Ug = QZ(4811),
      kg = QZ(4500),
      Vg = QZ(7620),
      Dg = QZ(1178),
      Yg = QZ(39868);
    const Og = {
      radius: 50,
      min: 36,
      max: 70
    };

    function Fg() {
      const {
        userContext: ZZ
      } = (0, GZ.d)(), fZ = (0, aZ.useRef)(null), QZ = (0, Dg.d)("(max-aspect-ratio: 2/3)"), [sZ, pZ] = (0, aZ.useState)(!1), yZ = (0, Vg.c)(), rZ = (0, aZ.useMemo)((() => {
        var fZ;
        return {
          name: ZZ === pf.NULL_USER_CONTEXT ? "" : ZZ.getPlayerName(),
          ranks: ZZ.getPlayerRanks(),
          nameColour: null !== (fZ = ZZ.getPlayerCosmetics().nameColour) && void 0 !== fZ ? fZ : Hg.e
        }
      }), [ZZ]), NZ = ZZ.getPlayerCosmetics(), gZ = JSON.stringify(NZ);
      (0, aZ.useEffect)((() => {
        var ZZ;
        null !== (ZZ = fZ.current) && void 0 !== ZZ && ZZ.isReady() && fZ.current.setAllCosmetics(NZ)
      }), [gZ]);
      const IZ = (0, nQ.jsx)("div", {
        className: "PauseMenuCharacterFallback",
        children: (0, nQ.jsx)(kg.d, {
          cosmetics: NZ
        })
      });
      if (sZ) return (0, nQ.jsx)("div", {
        className: "PauseMenuCharacter",
        children: IZ
      });
      const CZ = QZ ? void 0 : Og;
      return yZ ? (0, nQ.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, nQ.jsx)(Ug.b, {
          ref: fZ,
          owner: "pauseMenu",
          nametag: rZ,
          zoom: CZ,
          loadingOutfit: NZ,
          still: !(0, Yg.A)(NZ),
          onReady: () => {
            fZ.current.setAllCosmetics(NZ)
          },
          onSetupFailed: () => {
            pZ(!0)
          }
        })
      }) : (0, nQ.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, nQ.jsx)(py.d, {
          zoom: CZ,
          outfit: (0, Pg.v)(NZ, void 0)
        })
      })
    }
    var Tg = QZ(1387),
      Rg = QZ(4072),
      mg = QZ(1409);

    function lg() {
      const {
        t: ZZ
      } = (0, NZ.J)();
      return (0, oZ.isDiscordClient)() ? (0, nQ.jsx)(CQ.M, {
        onClick: () => {
          (0, Zs.q)()
        },
        children: (0, nQ.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, nQ.jsx)(KQ.d, {
            name: "right-from-bracket"
          }), ZZ("settingsMenu:exitGame")]
        })
      }) : null
    }

    function xg() {
      const {
        t: ZZ
      } = (0, NZ.J)(), {
        userContext: fZ,
        isUserContextUpdating: QZ
      } = (0, GZ.d)(), aZ = (0, tQ.h)({
        enabled: !QZ && !fZ.isLoggedIn()
      });
      return null === aZ || 0 === aZ.length ? null : (0, nQ.jsx)(CQ.d, {
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          vZ.f.openAccountSettings()
        },
        children: (0, nQ.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, nQ.jsx)(KQ.d, {
            name: "triangle-exclamation"
          }), ZZ("auth:login")]
        })
      })
    }

    function wg() {
      const {
        t: ZZ
      } = (0, NZ.J)(), {
        userContext: fZ,
        isUserContextUpdating: QZ
      } = (0, GZ.d)();
      if ((0, EQ.i)(), QZ) return null;
      const {
        onPointerDownCapture: aZ,
        onClick: sZ
      } = (0, EQ.f)(fZ, {
        holdsPress: !1
      });
      return (0, nQ.jsx)(CQ.d, {
        padKey: "pauseMenu-profile",
        onPointerDown: aZ,
        touchPressOn: "pointerup",
        onClick: sZ,
        children: (0, nQ.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, nQ.jsx)(KQ.d, {
            name: "user"
          }), (0, nQ.jsx)("span", {
            className: "PauseMenuIconName",
            children: ZZ("general:profile")
          })]
        })
      })
    }

    function jg() {
      const {
        userContext: ZZ
      } = (0, GZ.d)(), fZ = ZZ.getPlayerCosmetics().profileEffect, QZ = fZ ? Rg.g[fZ] : void 0;
      return (0, nQ.jsxs)("div", {
        className: "PauseMenuHubBackdrop",
        "aria-hidden": "true",
        children: [QZ && (0, nQ.jsx)(QZ, {
          simple: !0
        }), (0, mg.d)().motion && (0, nQ.jsx)(Tg.e, {
          className: "PauseMenuHubSnowfall"
        })]
      })
    }
    var Bg = QZ(4618),
      ZI = QZ(39875);

    function fI(ZZ) {
      let {
        canInvite: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, NZ.J)(), {
        shownLobbyName: aZ
      } = (0, os.i)("connectedGame"), sZ = (0, ZI.e)();
      return (0, nQ.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, nQ.jsx)(QI, {
          gameTitle: sZ,
          lobbyName: aZ
        }), fZ && (0, nQ.jsxs)(CQ.U, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: Bg.e,
          children: [(0, nQ.jsx)(KQ.d, {
            name: "user-plus"
          }), QZ("general:invite")]
        })]
      })
    }

    function QI(ZZ) {
      let {
        gameTitle: fZ,
        lobbyName: QZ
      } = ZZ;
      const sZ = (0, aZ.useRef)(null),
        [GZ, pZ] = (0, aZ.useState)("closed"),
        [yZ, rZ] = (0, aZ.useState)(!1);
      (0, aZ.useLayoutEffect)((() => {
        const ZZ = sZ.current,
          fZ = new ResizeObserver((() => {
            const fZ = Array.from(ZZ.children).some((ZZ => ZZ.scrollWidth > ZZ.clientWidth));
            rZ(fZ), fZ || pZ("closed")
          }));
        return fZ.observe(ZZ), () => {
          fZ.disconnect()
        }
      }), [fZ, QZ]);
      const NZ = "closed" !== GZ && yZ;
      return (0, nQ.jsxs)("div", {
        className: Aa()("PauseMenuGameNames", {
          Expandable: yZ
        }),
        ...yZ ? (0, CQ.db)() : {},
        "aria-expanded": yZ ? "open" === GZ : void 0,
        onClick: yZ ? () => {
          pZ("open" === GZ ? "closing" : "open")
        } : void 0,
        children: [(0, nQ.jsxs)("div", {
          ref: sZ,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === GZ || void 0,
          children: [(0, nQ.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === fZ && (0, nQ.jsx)(qQ.d, {}), fZ]
          }), QZ && (0, nQ.jsxs)(nQ.Fragment, {
            children: [(0, nQ.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, nQ.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: QZ
            })]
          })]
        }), NZ && (0, nQ.jsxs)("div", {
          className: Aa()("PauseMenuGameNamesFull", {
            Closing: "closing" === GZ
          }),
          onAnimationEnd: () => {
            "closing" === GZ && pZ("closed")
          },
          children: [(0, nQ.jsxs)("div", {
            children: [null === fZ && (0, nQ.jsx)(qQ.d, {}), fZ]
          }), QZ && (0, nQ.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: QZ
          })]
        })]
      })
    }

    function aI() {
      return (0, nQ.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }

    function sI() {
      const ZZ = (0, Ia.O)(),
        {
          view: fZ
        } = (0, Us.y)();
      return {
        shown: (0, Us.q)(fZ),
        badge: null !== ZZ && void 0 !== ZZ ? ZZ : "ready" === (null === fZ || void 0 === fZ ? void 0 : fZ.kind) ? "dot" : null
      }
    }

    function GI(ZZ) {
      let {
        badge: fZ
      } = ZZ;
      return (0, nQ.jsxs)(nQ.Fragment, {
        children: ["new" === fZ && (0, nQ.jsx)(aI, {}), "dot" === fZ && (0, nQ.jsx)("span", {
          className: "StoreMenuDot"
        })]
      })
    }
    var pI = QZ(4562),
      yI = QZ(4630),
      rI = QZ(4844),
      NI = QZ(8147);

    function gI(ZZ) {
      let {
        icon: fZ,
        name: QZ,
        shortName: aZ = QZ,
        padKey: sZ,
        className: GZ,
        analyticsClick: pZ,
        onClick: yZ,
        badges: rZ,
        children: NZ
      } = ZZ;
      return (0, nQ.jsx)(CQ.U, {
        className: Aa()("PauseMenuIconButton", GZ),
        title: QZ,
        analyticsClick: pZ,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: sZ,
        onClick: yZ,
        children: (0, nQ.jsxs)("span", {
          className: "PauseMenuIconFace",
          children: [(0, nQ.jsx)(KQ.d, {
            name: fZ
          }), aZ && (0, nQ.jsx)("span", {
            className: "PauseMenuIconName",
            children: (0, nQ.jsx)("span", {
              children: aZ
            })
          }), NZ, rZ && (0, nQ.jsx)("span", {
            className: "PauseMenuIconBadges",
            children: rZ
          })]
        })
      })
    }

    function II(ZZ) {
      let {
        labelled: fZ,
        open: QZ,
        children: sZ
      } = ZZ;
      const GZ = (0, aZ.useRef)(null);
      return (0, aZ.useLayoutEffect)((() => {
        if (fZ || !QZ) return;
        const ZZ = GZ.current;
        let aZ = 1;
        const sZ = new ResizeObserver((() => {
            const fZ = ZZ.querySelectorAll(".PauseMenuIconButton");
            if (0 === fZ.length || 0 === ZZ.clientWidth) return;
            const QZ = getComputedStyle(fZ[0]),
              sZ = parseFloat(QZ.fontSize),
              GZ = parseFloat(QZ.paddingLeft) + parseFloat(QZ.paddingRight),
              pZ = parseFloat(getComputedStyle(fZ[0].querySelector(".PauseMenuIconFace")).columnGap),
              yZ = [];
            for (const ZZ of fZ) {
              const fZ = ZZ.querySelector(".PauseMenuIconName");
              if (!fZ) continue;
              const QZ = ZZ.querySelector(".PauseMenuIconFace").firstElementChild.getBoundingClientRect().width;
              yZ.push({
                box: fZ,
                width: fZ.firstElementChild.getBoundingClientRect().width / aZ,
                room: ZZ.clientWidth - GZ - QZ - pZ - 1
              })
            }
            let rZ = Math.max(Math.min(1, NI.b.minText / sZ), Math.min(1, ...yZ.map((ZZ => ZZ.room / ZZ.width))));
            const NZ = (0, rI.b)() ? 1 : 4 / 3,
              gZ = yZ.every((ZZ => ZZ.room / ZZ.width * NZ >= rZ));
            ZZ.dataset.iconWords = gZ ? "shown" : "none", gZ || (rZ = 1), Math.abs(rZ - aZ) > .001 && (aZ = rZ, ZZ.style.setProperty("--pauseMenuIconWordScale", String(aZ)));
            for (const ZZ of yZ) {
              const fZ = ZZ.width * aZ - ZZ.room,
                QZ = gZ && fZ > .5;
              ZZ.box.toggleAttribute("data-scrolls", QZ), QZ && ZZ.box.style.setProperty("--pauseMenuIconWordShift", `${fZ}px`)
            }
          })),
          pZ = () => {
            sZ.disconnect(), sZ.observe(ZZ);
            for (const fZ of ZZ.querySelectorAll(".PauseMenuIconFace > :first-child")) sZ.observe(fZ)
          };
        pZ();
        const yZ = new MutationObserver(pZ);
        return yZ.observe(ZZ, {
          childList: !0,
          characterData: !0,
          subtree: !0
        }), document.fonts.addEventListener("loadingdone", pZ), () => {
          sZ.disconnect(), yZ.disconnect(), document.fonts.removeEventListener("loadingdone", pZ), delete ZZ.dataset.iconWords, ZZ.style.removeProperty("--pauseMenuIconWordScale")
        }
      }), [fZ, QZ]), (0, nQ.jsx)("div", {
        ref: GZ,
        className: Aa()("PauseMenuIconRow", {
          PauseMenuIconRowLabelled: fZ
        }),
        children: sZ
      })
    }

    function CI(ZZ) {
      let {
        action: fZ
      } = ZZ;
      const {
        isTouchScreen: QZ
      } = (0, KZ.p)(["isTouchScreen"]), aZ = (0, bZ.w)();
      return QZ && !aZ ? null : (0, nQ.jsx)(yp.b, {
        className: "PauseMenuKey",
        noaAction: fZ,
        padHidesKey: !0
      })
    }

    function KI(ZZ) {
      let {
        page: fZ,
        icon: QZ,
        Button: aZ = CQ.d,
        className: sZ,
        title: GZ,
        analyticsClick: pZ,
        padDefaultFocus: yZ,
        children: rZ
      } = ZZ;
      return (0, nQ.jsx)(aZ, {
        className: sZ,
        title: GZ,
        analyticsClick: pZ,
        padDefaultFocus: yZ,
        padKey: `pauseMenu-${fZ}`,
        touchPressOn: "pointerup",
        onClick: () => {
          vZ.f.openPage(fZ)
        },
        children: (0, nQ.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, nQ.jsx)(KQ.d, {
            name: QZ
          }), rZ]
        })
      })
    }

    function vI(ZZ) {
      let {
        page: fZ,
        labelled: QZ = !1,
        ...aZ
      } = ZZ;
      return QZ ? (0, nQ.jsxs)(KI, {
        page: fZ,
        icon: aZ.icon,
        className: aZ.className,
        title: aZ.name,
        analyticsClick: aZ.analyticsClick,
        children: [aZ.name && (0, nQ.jsx)("span", {
          className: "PauseMenuIconName",
          children: aZ.name
        }), aZ.children, aZ.badges]
      }) : (0, nQ.jsx)(gI, {
        ...aZ,
        padKey: `pauseMenu-${fZ}`,
        onClick: () => {
          vZ.f.openPage(fZ)
        }
      })
    }

    function uI() {
      const {
        t: ZZ
      } = (0, NZ.J)(), fZ = sI();
      return fZ.shown ? (0, nQ.jsxs)(KI, {
        page: zZ.s.COSMETIC_SHOP,
        icon: "store",
        Button: CQ.G,
        children: [ZZ("store:title"), (0, nQ.jsx)(GI, {
          badge: fZ.badge
        })]
      }) : null
    }

    function qI(ZZ) {
      let {
        inGame: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, NZ.J)();
      return (0, Iy.o)() ? (0, nQ.jsx)(vI, {
        page: zZ.s.SEASON_PASS,
        icon: "ticket-perforated",
        name: QZ("seasonPass:title"),
        shortName: QZ("seasonPass:titleShort"),
        className: Aa()({
          PauseMenuChristmasButton: !fZ && (0, mg.d)().theme
        }),
        labelled: !fZ
      }) : null
    }

    function zI() {
      const ZZ = (0, pI.s)().length > 0;
      return (0, nQ.jsx)(fI, {
        canInvite: ZZ
      })
    }

    function hI(ZZ) {
      let {
        inGame: fZ,
        keyBadge: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, NZ.J)(), sZ = !!(0, yZ.i)("canCustomiseChar");
      return fZ && !sZ ? null : (0, nQ.jsxs)(KI, {
        page: zZ.s.CUSTOMISATION,
        icon: "shirt",
        children: [aZ("general:customize"), QZ && (0, nQ.jsx)(CI, {
          action: "OpenCharacterCustomization"
        })]
      })
    }

    function oI() {
      const {
        t: ZZ
      } = (0, NZ.J)();
      return (0, yI.c)() ? (0, nQ.jsx)(gI, {
        icon: pI.l.icon,
        name: ZZ("general:lobby"),
        padKey: `pauseMenu-${zZ.s.LOBBY_LEADERBOARD}`,
        onClick: pI.l.open
      }) : null
    }

    function nI() {
      const {
        t: ZZ
      } = (0, NZ.J)(), fZ = (0, pI.u)();
      return null === fZ ? null : (0, nQ.jsx)(gI, {
        icon: pI.m.icon,
        name: ZZ("general:tasksAndLeaderboards"),
        shortName: ZZ("tasks" === fZ ? "general:tasks" : "general:leaderboardShort"),
        padKey: "pauseMenu-tasks",
        onClick: pI.m.open
      })
    }

    function JI() {
      const {
        t: ZZ
      } = (0, NZ.J)(), fZ = (0, pI.o)();
      return fZ ? (0, nQ.jsx)(gI, {
        icon: fZ.icon,
        name: ZZ("general:codeEditor"),
        padKey: "pauseMenu-codeEditor",
        onClick: fZ.open
      }) : null
    }
    var cI = QZ(4886),
      bI = QZ(39883);

    function AI(ZZ) {
      let {
        show: fZ,
        open: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, NZ.J)(), {
        gameState: sZ
      } = (0, KZ.p)(["gameState"]), GZ = "inGame" === sZ, pZ = Eg && (0, nQ.jsx)(vI, {
        page: zZ.D,
        icon: "trophy",
        labelled: !GZ,
        children: (0, nQ.jsx)(Eg.Label, {
          nameClassName: "PauseMenuIconName",
          short: GZ
        })
      }), yZ = QZ && pZ && Eg && (0, nQ.jsx)(Eg.Shown, {
        children: pZ
      });
      return (0, nQ.jsxs)("div", {
        className: Aa()("PauseMenuScroll", {
          PauseMenuHub: !GZ
        }),
        style: fZ ? void 0 : {
          display: "none"
        },
        children: [!GZ && (0, nQ.jsx)(jg, {}), (0, nQ.jsxs)("div", {
          className: "PauseMenu",
          children: [(0, nQ.jsxs)("div", {
            className: "PauseMenuMain",
            children: [(0, nQ.jsxs)("div", {
              className: "PauseMenuHeader",
              children: [(0, nQ.jsxs)("div", {
                className: "PauseMenuHeaderLogo",
                children: [(0, nQ.jsx)(qQ.d, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), GZ && QZ && (0, nQ.jsx)(zI, {})]
            }), GZ && (0, nQ.jsx)(CQ.k, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: () => {
                vZ.f.close(), (0, Af.r)(Af.c), QG.l.jI(tg.f)
              },
              children: (0, nQ.jsxs)("span", {
                className: "PauseMenuButtonLabel",
                children: [(0, nQ.jsx)(KQ.d, {
                  name: "play"
                }), aZ("general:resume")]
              })
            }), QZ && (0, nQ.jsx)(uI, {}), (0, nQ.jsxs)(KI, {
              page: zZ.s.SETTINGS,
              icon: "gear",
              className: "PauseMenuSettings",
              padDefaultFocus: !GZ,
              children: [aZ("general:settings"), QZ && (0, nQ.jsx)(CI, {
                action: "OpenSettingsPage"
              })]
            }), GZ && (0, nQ.jsx)(ig.e, {
              className: "PauseMenuLeave",
              labelClassName: "PauseMenuButtonLabel"
            }), !GZ && (0, nQ.jsx)(xg, {}), !GZ && (0, nQ.jsx)(lg, {}), (0, nQ.jsxs)(II, {
              labelled: !GZ,
              open: QZ,
              children: [!GZ && yZ, GZ && rZ.featureFlags.useSocialFeatures && (0, nQ.jsx)(vI, {
                page: zZ.s.SOCIAL,
                icon: "user-group",
                name: aZ("socialBar:social"),
                analyticsClick: {
                  id: "social.open_menu",
                  value: "menu_tab"
                },
                badges: QZ && (0, nQ.jsx)(cI.c, {})
              }), QZ && (0, nQ.jsx)(qI, {
                inGame: GZ
              }), GZ && yZ, !GZ && (0, nQ.jsx)(wg, {}), (0, nQ.jsx)(oI, {}), GZ && (0, nQ.jsx)(nI, {}), GZ && (0, nQ.jsx)(JI, {})]
            })]
          }), (0, nQ.jsxs)("div", {
            className: "PauseMenuPlayer",
            children: [fZ && (0, nQ.jsx)(Fg, {}), (0, nQ.jsx)(hI, {
              inGame: GZ,
              keyBadge: QZ
            })]
          })]
        })]
      })
    }
    const WI = (0, aZ.memo)((function(ZZ) {
      let {
        open: fZ,
        show: QZ
      } = ZZ;
      return (0, bI.b)(fZ, {
        idleOnly: !0
      }) ? (0, nQ.jsx)(AI, {
        show: QZ,
        open: fZ
      }) : null
    }));
    QZ(5030);
    var SI = QZ(5412),
      LI = QZ(2010),
      eI = QZ(4440),
      MI = QZ(5120),
      XI = QZ(5044),
      dI = QZ(1918),
      EI = QZ(5293),
      tI = QZ(5125),
      iI = QZ(5476),
      HI = QZ(3365),
      PI = QZ(5717),
      UI = QZ(3357),
      kI = QZ(3174),
      VI = QZ(7671),
      DI = QZ(5141);
    const YI = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function OI(ZZ, fZ) {
      const [sZ] = (0, aZ.useState)(kI.l), [GZ, pZ] = (0, aZ.useState)(!1);
      sZ && fZ && !GZ && pZ(!0),
        function(ZZ) {
          const fZ = (0, bZ.w)(),
            sZ = ZZ && !fZ;
          (0, aZ.useEffect)((() => {
            if (!sZ) return;
            let ZZ = null,
              fZ = null,
              aZ = null;
            const GZ = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, DI.getBillingClient)().purchaseUnderWay,
              pZ = () => {
                var QZ;
                null === (QZ = aZ) || void 0 === QZ || QZ(), aZ = null, null !== ZZ && (clearTimeout(ZZ), ZZ = null), null !== fZ && (clearTimeout(fZ), fZ = null)
              },
              yZ = () => {
                (0, VI.j)(!1), (0, VI.h)(!1), pZ(), ZZ = setTimeout((() => {
                  ZZ = null, aZ = (0, zg.i)((() => {
                    aZ = null, GZ() ? yZ() : ((0, VI.j)(!0), fZ = setTimeout((() => {
                      fZ = null, aZ = (0, zg.i)((() => {
                        aZ = null, GZ() ? yZ() : (0, VI.h)(!0)
                      }))
                    }), 3e3), Promise.resolve().then((() => QZ(7661))).then((ZZ => {
                      ZZ.startBackgroundGameSetup()
                    }), (ZZ => {
                      console.warn("Background game setup: its chunk failed to load", ZZ)
                    })))
                  }))
                }), 2e3)
              };
            for (const QZ of YI) window.addEventListener(QZ, yZ, {
              capture: !0,
              passive: !0
            });
            return yZ(), () => {
              for (const ZZ of YI) window.removeEventListener(ZZ, yZ, {
                capture: !0
              });
              pZ(), (0, VI.j)(!1), (0, VI.h)(!1)
            }
          }), [sZ])
        }(sZ && GZ && ZZ)
    }
    var FI = QZ(3289),
      TI = QZ(5670),
      RI = QZ(5689),
      mI = QZ(5706),
      lI = QZ(5712);

    function xI(ZZ) {
      let {
        giftRecipient: fZ,
        selfName: QZ,
        inputRef: aZ,
        pickerRef: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, NZ.J)(), pZ = (0, lI.j)(), {
        suggestions: yZ,
        loaded: rZ
      } = (0, lI.n)({
        selfName: QZ,
        max: pZ ? void 0 : 0
      }), {
        query: gZ,
        via: IZ,
        recipient: CZ,
        recipientCosmetics: KZ
      } = fZ, vZ = gZ.trim().toLowerCase(), uZ = "search" !== IZ && vZ ? yZ.find((ZZ => ZZ.name.toLowerCase() === vZ)) : void 0, qZ = "" !== vZ && !uZ, {
        showPicker: zZ,
        showChooseFriendLink: hZ,
        typeNameInstead: oZ,
        chooseFriendInstead: nZ
      } = (0, lI.g)({
        pickerOn: pZ,
        suggestions: yZ,
        loaded: rZ,
        typedName: qZ,
        friendChosen: void 0 !== uZ,
        inputRef: aZ
      }), JZ = (0, nQ.jsx)(RI.e, {
        className: "CosmeticShopGiftRecipientInput",
        placeholderText: GZ("socialBar:enterPlayerName"),
        giftRecipient: fZ,
        inputRef: aZ,
        text: gZ
      });
      return pZ ? zZ ? (0, nQ.jsx)(mI.e, {
        className: "CosmeticShopGiftPicker",
        handleRef: sZ,
        suggestions: yZ,
        loaded: rZ,
        chosenName: null !== (cZ = null === uZ || void 0 === uZ ? void 0 : uZ.name) && void 0 !== cZ ? cZ : null,
        chosenCosmetics: uZ ? KZ : null,
        pending: void 0 !== uZ && "pending" === CZ.status,
        onChoose: ZZ => {
          "gift" !== (0, HI.r)(gZ) && (0, iZ.reportAnalyticsClick)({
            id: "store.mode",
            value: "gift"
          }), fZ.choose(ZZ.name, ZZ.kind)
        },
        onTypeNameInstead: oZ
      }) : (0, nQ.jsxs)("div", {
        className: "CosmeticShopGiftNameColumn",
        children: [JZ, hZ && (0, nQ.jsx)(mI.b, {
          onClick: () => {
            nZ(), qZ && fZ.clear()
          }
        })]
      }) : JZ;
      var cZ
    }
    var wI = QZ(5633),
      jI = QZ(5414),
      BI = QZ(2021),
      ZC = QZ(6990),
      fC = QZ(6465),
      QC = QZ(6097);

    function aC(ZZ) {
      let {
        wearer: fZ
      } = ZZ;
      return (0, nQ.jsx)(QC.c, {
        className: "HyperRankShowcase",
        wearer: fZ,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var sC = QZ(5603),
      GC = QZ(3301);
    const pC = QZ.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function yC() {
      (0, GC.j)(pC, {
        lowPriority: !1
      })
    }

    function rC() {
      const {
        t: ZZ
      } = (0, NZ.J)(), [fZ, QZ] = (0, aZ.useState)("starting"), sZ = (0, aZ.useRef)(null), GZ = (0, fs.b)(), pZ = (0, aZ.useRef)(null), yZ = (0, aZ.useCallback)((() => {
        const ZZ = sZ.current;
        null !== ZZ.error && ZZ.load();
        const fZ = ZZ.play();
        pZ.current = fZ, fZ.catch((ZZ => {
          (0, ZC.e)("Failed to play Super Rank video", ZZ), GZ.current && pZ.current === fZ && QZ("failed")
        }))
      }), [GZ]);
      return (0, aZ.useEffect)((() => {
        const ZZ = sZ.current;
        let fZ;

        function QZ() {
          clearTimeout(fZ), fZ = setTimeout(yZ, 3e3)
        }
        return yZ(), ZZ.addEventListener("ended", QZ), () => {
          clearTimeout(fZ), ZZ.removeEventListener("ended", QZ)
        }
      }), [yZ]), (0, nQ.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, nQ.jsx)("video", {
          ref: sZ,
          src: `${Gf.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: pC,
          muted: !0,
          playsInline: !0,
          controls: "playing" === fZ,
          onPlaying: () => {
            QZ("playing")
          },
          onError: () => {
            QZ("failed")
          }
        }), ("failed" === fZ || "loading" === fZ) && (0, nQ.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, nQ.jsx)(CQ.d, {
            ariaLabel: ZZ("general:play"),
            loading: "loading" === fZ,
            onClick: () => {
              QZ("loading"), yZ()
            },
            touchPressOn: "pointerup",
            children: (0, nQ.jsx)(KQ.d, {
              name: "play"
            })
          })
        })]
      })
    }

    function NC(ZZ) {
      let {
        tierId: fZ,
        wearer: QZ,
        onBack: aZ,
        cta: sZ,
        recipient: GZ,
        afterCta: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, NZ.J)(), rZ = "hyper" === (0, VQ.l)(fZ).look;
      return (0, nQ.jsxs)("div", {
        className: Aa()("StoreSuperRankDetail", {
          StoreHyperRankDetail: rZ
        }),
        children: [(0, nQ.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, nQ.jsx)(CQ.b, {
            className: "StoreDetailBackButton",
            onClick: aZ,
            padBack: !0,
            showPress: !0,
            children: yZ("general:back")
          }), (0, nQ.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, nQ.jsx)(VQ.d, {
              tierId: fZ
            })
          }), GZ]
        }), (0, nQ.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [rZ && (0, nQ.jsx)(aC, {
            wearer: QZ
          }), !rZ && (0, nQ.jsx)(rC, {}), (0, nQ.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [rZ && (0, nQ.jsx)(sC.b, {}), !rZ && (0, nQ.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, nQ.jsx)(fC.c, {
                tierId: fZ
              })
            }), (0, nQ.jsxs)("div", {
              className: "StoreTileActions",
              children: [sZ, pZ]
            })]
          })]
        })]
      })
    }
    var gC = QZ(5763),
      IC = QZ(5426);

    function CC() {
      const {
        t: ZZ
      } = (0, NZ.J)();
      return (0, nQ.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, nQ.jsxs)("li", {
          children: [(0, nQ.jsx)(KQ.d, {
            name: "check"
          }), (0, nQ.jsx)(wI.d, {
            text: ZZ("store:colourfulNames")
          })]
        }), (0, nQ.jsxs)("li", {
          children: [(0, nQ.jsx)(KQ.d, {
            name: "check"
          }), ZZ("store:perkCapes")]
        }), (0, nQ.jsxs)("li", {
          children: [(0, nQ.jsx)(KQ.d, {
            name: "check"
          }), ZZ((0, mQ.c)().key)]
        }), (0, nQ.jsxs)("li", {
          children: [(0, nQ.jsx)(KQ.d, {
            name: "check"
          }), ZZ("store:perkFriends", {
            count: (0, OQ.b)(["super"])
          })]
        })]
      })
    }

    function KC(ZZ, fZ) {
      return 1 === fZ ? ZZ("store:oneDayLeft") : ZZ("store:daysLeft", {
        days: fZ
      })
    }

    function vC(ZZ) {
      let {
        daysLeft: fZ,
        totalDays: QZ,
        urgent: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, NZ.J)(), GZ = QZ > 0 ? Math.min(1, Math.max(.03, fZ / QZ)) : 1;
      return (0, nQ.jsxs)("div", {
        className: Aa()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: aZ
        }),
        children: [(0, nQ.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: KC(sZ, fZ)
        }), (0, nQ.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, nQ.jsx)("i", {
            style: {
              width: 100 * GZ + "%"
            }
          })
        })]
      })
    }

    function uC(ZZ) {
      var fZ;
      let {
        state: QZ,
        urgent: sZ,
        daysLeft: GZ,
        totalDays: pZ,
        recipientHasSuperRank: yZ,
        busy: rZ,
        highlight: gZ,
        onOpen: IZ,
        onAct: CZ,
        onNeedRecipient: KZ,
        wearer: vZ,
        live: uZ,
        portrait: qZ,
        half: zZ = !1
      } = ZZ;
      const {
        t: hZ
      } = (0, NZ.J)(), oZ = Date.now(), nZ = (0, VQ.t)(oZ), JZ = "hyper" === nZ.look, cZ = (0, Iy.d)(), bZ = JZ ? void 0 : yC, AZ = (0, wI.n)(QZ), WZ = (0, VQ.u)(oZ), {
        days: SZ
      } = WZ.product, LZ = hZ("store:recipientHasSuperRank", {
        giftDays: SZ
      }), eZ = null === (fZ = na("subscribed" === QZ)) || void 0 === fZ ? void 0 : fZ.text, MZ = JZ && !AZ && "subscribed" !== QZ && "pending" !== QZ && (0, Ka.subscriptionsSold)(), [XZ, dZ] = (0, aZ.useState)(!0), [EZ, tZ] = (0, aZ.useState)(!1), iZ = (0, aZ.useContext)(gC.c), HZ = (0, aZ.useRef)(null);
      return (0, IC.d)(HZ), (0, nQ.jsx)(Sa.d, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: Aa()("StoreTile StoreSuperRankTile", {
          StoreTileGift: AZ,
          BoxLiftByOffset: AZ,
          StoreSuperRankTileUrgent: sZ,
          StoreSuperRankTileWithChip: yZ,
          StoreSuperRankTileGiftReady: "gift" === QZ,
          StoreHyperRankTile: JZ,
          StoreHyperRankTileHalf: zZ,
          StoreHyperRankTileButtonsAside: zZ || null === cZ,
          StoreHyperRankTileInGameAds: zZ && (0, mQ.g)(),
          StoreHyperRankTileWeekly: MZ && EZ
        }),
        ...(0, wI.k)(hZ(nZ.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: bZ,
        onFocus: bZ,
        onClick: IZ,
        children: (0, nQ.jsxs)("div", {
          className: "StoreTileClip",
          children: [JZ && (0, nQ.jsx)(QC.c, {
            className: "StoreHyperRankTileStage",
            wearer: vZ,
            active: uZ && !iZ,
            turnable: !0
          }), !JZ && (0, nQ.jsx)("div", {
            className: "StoreSuperRankArt",
            style: {
              backgroundImage: `url(${nZ.artUrl})`
            }
          }), AZ && (0, nQ.jsx)("div", {
            className: "StoreGiftRibbon"
          }), (0, nQ.jsxs)("div", {
            className: "StoreTileContent",
            children: [yZ && (0, nQ.jsx)("span", {
              className: "StoreChip StoreChipGift",
              title: LZ,
              children: LZ
            }), (0, nQ.jsx)("div", {
              ref: HZ,
              className: "StoreTileTitle StoreSuperRankTitle",
              children: (0, nQ.jsx)(VQ.d, {
                tierId: (0, DQ.k)(oZ).id
              })
            }), AZ && (0, nQ.jsx)("div", {
              className: "StoreTilePitch",
              children: hZ("store:giftPitch", {
                days: SZ
              })
            }), "recharge" === QZ && (0, nQ.jsx)(vC, {
              daysLeft: GZ,
              totalDays: pZ,
              urgent: sZ
            }), eZ && (0, nQ.jsx)("div", {
              className: "StoreSuperRankMeterArea",
              children: (0, nQ.jsx)("span", {
                className: "StoreSuperRankDaysLeft",
                children: eZ
              })
            }), JZ && (0, nQ.jsx)(sC.f, {
              portrait: qZ,
              summary: zZ
            }), !JZ && (0, nQ.jsx)(CC, {}), (0, nQ.jsxs)("div", {
              className: "StoreTileActions",
              children: [MZ && (0, nQ.jsx)(ca.b, {
                onOfferedChange: dZ,
                onWeeklyShownChange: tZ,
                advertisesPass: !0
              }), (0, BI.f)(WZ.product.tierId, oZ) && (0, nQ.jsx)(wI.h, {
                state: QZ,
                item: "superRank",
                price: WZ.price,
                busy: rZ,
                highlight: gZ,
                quiet: MZ && XZ,
                onAct: CZ,
                onNeedRecipient: KZ
              }), "needsRecipient" === QZ && (0, nQ.jsx)("span", {
                className: "StoreTileNote StoreTileNoteGift",
                children: hZ("store:pickRecipientFirst")
              }), sZ && (0, nQ.jsx)("span", {
                className: "StoreTileNote StoreSuperRankEnding",
                children: 1 === GZ ? hZ((0, mQ.c)().endsInOneDayKey) : hZ((0, mQ.c)().endsInDaysKey, {
                  days: GZ
                })
              })]
            })]
          })]
        })
      })
    }
    var qC = QZ(2006),
      zC = QZ(1372),
      hC = QZ(5591),
      oC = QZ(1932),
      nC = QZ(2017),
      JC = QZ(39895);

    function cC(ZZ) {
      let {
        character: fZ,
        drawn: QZ,
        onDrawn: sZ
      } = ZZ;
      const GZ = (0, aZ.useRef)(null);
      if ((0, aZ.useContext)(gC.c)) return null;
      const pZ = (0, JC.e)(fZ);
      return (0, nQ.jsx)("div", {
        className: Aa()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: QZ
        }),
        children: (0, nQ.jsx)(Ug.b, {
          ref: GZ,
          framing: "store",
          turntableFromYaw: QZ ? pZ.yaw : null,
          loadingCover: QZ,
          onReady: () => {
            var ZZ, QZ;
            null === (ZZ = GZ.current) || void 0 === ZZ || ZZ.setOrbit(pZ), null === (QZ = GZ.current) || void 0 === QZ || QZ.setAllCosmetics(nC.e[fZ].cosmetics)
          },
          onDrawn: sZ
        })
      })
    }
    var bC = QZ(5378),
      AC = QZ(5381);
    const WC = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      SC = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function LC(ZZ) {
      var fZ;
      let {
        tile: QZ,
        seasonPass: sZ,
        canGoLive: GZ,
        live: pZ,
        busy: yZ,
        highlight: rZ,
        onLiveStart: gZ,
        onLiveEnd: IZ,
        onOpen: CZ,
        onAct: KZ,
        onNeedRecipient: vZ
      } = ZZ;
      const {
        t: uZ
      } = (0, NZ.J)(), {
        pack: qZ,
        state: zZ
      } = QZ, hZ = LI.e[qZ], oZ = (0, LI.f)(qZ), nZ = (0, FI.q)(qZ), JZ = EI.i[nZ], cZ = SC.has(nZ), {
        tier: bZ
      } = hZ, AZ = (0, AC.i)(qZ), WZ = "legendary" === bZ || "mythic" === bZ || "ultra" === bZ, SZ = (0, aZ.useRef)(null);
      (0, oC.e)(SZ, "epic" === bZ || WZ || cZ);
      const [LZ, eZ] = (0, aZ.useState)(!1);
      return !pZ && LZ && eZ(!1), (0, nQ.jsx)(Sa.d, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: SZ,
        className: Aa()("StoreCharacterCard", WC[bZ], {
          StoreCharacterCardOwned: "owned" === zZ || "recipientOwns" === zZ,
          StoreCharacterCardGift: (0, wI.n)(zZ),
          BoxLiftByOffset: (0, wI.n)(zZ),
          StoreCharacterCardItem: void 0 === oZ
        }),
        onPointerMove: ZZ => {
          "mouse" !== ZZ.pointerType || 0 === ZZ.movementX && 0 === ZZ.movementY || !GZ || pZ || void 0 === oZ || gZ()
        },
        onPointerLeave: IZ,
        children: (0, nQ.jsxs)("div", {
          className: "StoreCharacterCardClip",
          children: [(0, nQ.jsx)("div", {
            className: "StoreCharacterBackdrop",
            children: JZ && (0, nQ.jsx)(JZ, {
              simple: !0
            })
          }), WZ && (0, nQ.jsx)("div", {
            className: "StoreCharacterRays"
          }), (0, nQ.jsxs)(MQ.LinkPreserveSearch, {
            className: "StoreCharacterLink",
            to: (0, qC.g)({
              kind: "pack",
              pack: qZ
            }, Date.now()),
            "data-store-item": qZ,
            onClick: ZZ => {
              (0, zC.d)(ZZ) && (ZZ.preventDefault(), CZ())
            },
            children: [(0, nQ.jsxs)("div", {
              className: "StoreCharacterStage",
              children: [(0, nQ.jsx)("div", {
                className: "StoreCharacterHalo"
              }), (0, nQ.jsx)("div", {
                className: Aa()("StoreCharacterFigure", {
                  StoreCharacterFigureCovered: LZ
                }),
                style: {
                  backgroundImage: `url(${(0,FI.x)(qZ)})`
                }
              }), pZ && void 0 !== oZ && (0, nQ.jsx)(cC, {
                character: oZ,
                drawn: LZ,
                onDrawn: () => {
                  eZ(!0)
                }
              })]
            }), (0, nQ.jsx)("div", {
              className: "StoreCharacterName",
              children: null !== (fZ = hZ.displayName) && void 0 !== fZ ? fZ : qZ
            }), (0, nQ.jsxs)("div", {
              className: "StoreCharacterTierLine",
              children: [(0, nQ.jsx)(bC.c, {
                tier: bZ
              }), AZ.length > 0 && (0, nQ.jsx)("span", {
                className: Aa()("StoreCharacterAnimatedWords", {
                  StoreCharacterAnimatedWordsOwnLine: AZ.length > 1
                }),
                children: AZ.map((ZZ => {
                  let {
                    icon: fZ,
                    label: QZ
                  } = ZZ;
                  return (0, nQ.jsxs)("span", {
                    className: "StoreTierLabel StoreCharacterAnimated",
                    children: [(0, nQ.jsx)(KQ.d, {
                      name: fZ,
                      className: "StoreCharacterAnimatedIcon"
                    }), QZ]
                  }, fZ)
                }))
              }), null !== sZ && (0, hC.L)(sZ, qZ) && (0, nQ.jsx)("span", {
                className: "StoreTierLabel StoreCharacterInSeasonPass",
                children: uZ("store:inBlockPass", {
                  emoji: sZ.emoji
                })
              })]
            })]
          }), (0, nQ.jsx)("div", {
            className: "StoreCharacterScrim"
          }), cZ && (0, nQ.jsx)("span", {
            className: "StoreCharacterNew",
            children: (0, nQ.jsx)(aI, {})
          }), (0, nQ.jsx)(AC.d, {
            labels: AZ,
            iconOnly: !0,
            className: Aa()({
              PackAnimationBadgesBelowOwned: "owned" === zZ
            })
          }), "owned" === zZ && (0, nQ.jsx)("span", {
            className: "StoreCharacterOwned",
            title: uZ("general:owned"),
            "aria-label": uZ("general:owned"),
            children: (0, nQ.jsx)(KQ.d, {
              name: "check"
            })
          }), (0, nQ.jsx)("div", {
            className: "StoreCharacterPlate",
            children: (0, nQ.jsx)(wI.h, {
              state: zZ,
              item: qZ,
              price: (0, eI.e)(qZ),
              busy: yZ,
              highlight: rZ,
              onAct: KZ,
              onNeedRecipient: vZ
            })
          })]
        })
      })
    }

    function eC(ZZ) {
      let {
        tiles: fZ,
        busy: QZ,
        highlightItem: sZ,
        onOpen: GZ,
        onAct: pZ,
        onNeedRecipient: yZ,
        livePack: rZ,
        setLivePack: NZ
      } = ZZ;
      const [gZ] = (0, aZ.useState)(kI.l), IZ = (0, Iy.d)();
      return (0, nQ.jsx)("div", {
        className: "StoreCharacterGrid",
        children: fZ.map((ZZ => (0, nQ.jsx)(LC, {
          tile: ZZ,
          seasonPass: IZ,
          canGoLive: !gZ,
          live: rZ === ZZ.pack,
          busy: QZ,
          highlight: sZ === ZZ.pack,
          onLiveStart: () => {
            NZ(ZZ.pack)
          },
          onLiveEnd: () => {
            NZ((fZ => fZ === ZZ.pack ? null : fZ))
          },
          onOpen: () => {
            GZ(ZZ.pack)
          },
          onAct: () => {
            pZ(ZZ.pack)
          },
          onNeedRecipient: yZ
        }, ZZ.pack)))
      })
    }
    const MC = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      XC = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var dC = QZ(806);
    const EC = new URLSearchParams(window.location.search).has("storeFeatured"),
      tC = EC || "featured" === dC.c.store_featured_v1;
    var iC = QZ(39908),
      HC = QZ(10559),
      PC = QZ(10570),
      UC = QZ(10557),
      kC = QZ(4515);
    const VC = [
      [1],
      [2],
      [1, 2],
      [1, 2, 1],
      [2, 3],
      [1, 2, 3],
      [3, 4],
      [3, 2, 3],
      [2, 3, 4],
      [1, 2, 3, 4]
    ];

    function DC(ZZ) {
      let {
        count: fZ,
        lit: QZ = fZ
      } = ZZ;
      const aZ = VC[Math.min(fZ, 10) - 1];
      let sZ = 0;
      return (0, nQ.jsx)("div", {
        className: "MemberCoreCluster",
        style: {
          "--clusterRows": aZ.length,
          "--clusterWidest": Math.max(...aZ)
        },
        "aria-hidden": !0,
        children: aZ.map(((ZZ, fZ) => (0, nQ.jsx)("div", {
          className: "MemberCoreClusterRow",
          children: Array.from({
            length: ZZ
          }, (() => {
            const ZZ = sZ++;
            return (0, nQ.jsx)("img", {
              className: Aa()("MemberCoreClusterCore", {
                MemberCoreClusterCoreDim: ZZ >= QZ
              }),
              style: {
                "--coreIndex": ZZ
              },
              src: kC.d,
              alt: "",
              draggable: !1
            }, ZZ)
          }))
        }, fZ)))
      })
    }

    function YC() {
      return (0, nQ.jsx)("div", {
        className: "StoreMemberCoresBurst",
        style: {
          "--burstDuration": "1200ms"
        },
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((ZZ, fZ) => (0, nQ.jsx)("span", {
          className: "StoreMemberCoresShard",
          style: {
            "--shardAngle": 45 * fZ + 22.5 + "deg"
          }
        }, fZ)))
      })
    }
    var OC = QZ(10523);

    function FC(ZZ) {
      let {
        cluster: fZ,
        burstFrom: QZ = null,
        children: aZ
      } = ZZ;
      return (0, nQ.jsxs)("div", {
        className: "StoreMemberCoresArt",
        children: [(0, nQ.jsxs)("div", {
          className: "StoreMemberCoresStage",
          children: [(0, nQ.jsx)("div", {
            className: "StoreMemberCoresRays"
          }), null !== QZ && performance.now() - QZ < 1200 && (0, nQ.jsx)(YC, {}, QZ), (0, nQ.jsx)("div", {
            className: "StoreMemberCoresSparks",
            "aria-hidden": !0,
            children: Array.from({
              length: 8
            }, ((ZZ, fZ) => (0, nQ.jsx)("span", {
              className: "StoreMemberCoresSpark"
            }, fZ)))
          }), fZ]
        }), (0, nQ.jsx)("div", {
          className: "StoreMemberCoresCaption",
          children: aZ
        })]
      })
    }

    function TC(ZZ, fZ) {
      return QZ => {
        let {
          game: aZ,
          fewestCores: sZ
        } = QZ;
        return sZ <= ZZ && !fZ.some((ZZ => {
          let {
            schematicId: fZ
          } = ZZ;
          return fZ === aZ.schematicId
        }))
      }
    }

    function RC(ZZ) {
      let {
        games: fZ,
        joinable: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, NZ.J)();
      return 0 === fZ.length ? null : (0, nQ.jsxs)("div", {
        className: "StoreMemberCoresGames",
        children: [(0, nQ.jsx)("div", {
          className: "StoreMemberCoresGamesTitle",
          children: aZ("memberCores:storeGames")
        }), (0, nQ.jsx)(OC.d, {
          games: fZ,
          layout: "card",
          joinable: QZ,
          analyticsValue: "game",
          onClick: vZ.d
        })]
      })
    }

    function mC(ZZ) {
      var fZ, QZ;
      let {
        offer: {
          games: sZ,
          levels: GZ
        },
        active: pZ,
        waiting: yZ,
        onSubscribed: rZ,
        onNoneSold: gZ
      } = ZZ;
      const {
        t: IZ
      } = (0, NZ.J)(), {
        plans: CZ,
        loadFailed: KZ,
        retry: vZ,
        purchaseUnderWay: uZ,
        subscribeHeld: qZ,
        notice: zZ,
        subscribePlan: hZ
      } = (0, Ha.c)(SQ.e), [oZ, nZ] = (0, aZ.useState)(null), JZ = 0 === (null === CZ || void 0 === CZ ? void 0 : CZ.length) && null === zZ;
      (0, aZ.useEffect)((() => {
        JZ && gZ()
      }), [JZ, gZ]);
      const cZ = null !== (fZ = null === (QZ = (0, HC.l)(CZ, oZ)) || void 0 === QZ ? void 0 : QZ.cores) && void 0 !== fZ ? fZ : GZ[0];
      return (0, nQ.jsxs)(nQ.Fragment, {
        children: [(0, nQ.jsx)(FC, {
          cluster: (0, nQ.jsx)(DC, {
            count: cZ
          }, cZ),
          children: (0, pa.G)(cZ)
        }), (0, nQ.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [KZ && (0, nQ.jsx)(HC.h, {
            retry: vZ
          }), !KZ && (0, nQ.jsx)(HC.e, {
            plans: yZ ? null : CZ,
            loadingLevels: GZ,
            cv: {
              cores: oZ,
              set: nZ
            },
            actionLabel: ZZ => IZ("payments:subscribe", {
              price: ZZ
            }),
            busy: uZ,
            paymentPending: qZ,
            notice: zZ,
            analyticsClick: {
              id: "store.buy",
              value: "memberCores_card"
            },
            onChoose: ZZ => {
              hZ(ZZ, "memberCores").then((ZZ => {
                "completed" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.kind) && rZ()
              }))
            }
          })]
        }), (0, nQ.jsx)(RC, {
          games: sZ,
          joinable: TC(cZ, pZ)
        })]
      })
    }

    function lC(ZZ) {
      var fZ, QZ, sZ;
      let {
        games: GZ,
        mine: pZ,
        subscription: yZ,
        awaitingCores: rZ,
        arrivedAt: gZ,
        canJoin: IZ
      } = ZZ;
      const {
        t: CZ
      } = (0, NZ.J)(), KZ = (0, Ha.g)(yZ), [uZ, qZ] = (0, aZ.useState)(null), zZ = null !== (fZ = null === pZ || void 0 === pZ ? void 0 : pZ.ownedCores) && void 0 !== fZ ? fZ : 0, hZ = null !== (QZ = null === pZ || void 0 === pZ ? void 0 : pZ.freeCores) && void 0 !== QZ ? QZ : 0, oZ = zZ > 0 && null !== uZ && uZ > zZ && null !== KZ && void 0 !== KZ && KZ.levels.includes(uZ) ? uZ : null, nZ = null === oZ ? 0 : oZ - zZ, JZ = null !== (sZ = null === pZ || void 0 === pZ ? void 0 : pZ.active) && void 0 !== sZ ? sZ : [], cZ = (0, nQ.jsx)(RC, {
        games: GZ,
        joinable: TC(hZ + nZ, JZ)
      }, "games");
      return (0, nQ.jsxs)(nQ.Fragment, {
        children: [(0, nQ.jsxs)(FC, {
          burstFrom: gZ,
          cluster: (0, nQ.jsx)(DC, {
            count: null !== oZ && void 0 !== oZ ? oZ : Math.max(zZ, 1),
            lit: hZ + nZ
          }, `${zZ}/${hZ}/${oZ}`),
          children: [null !== oZ && (0, pa.G)(oZ), null === oZ && null !== pZ && zZ > 0 && (0, nQ.jsx)(UC.e, {
            mine: pZ,
            amountClassName: "StoreMemberCoresFree"
          }), 0 === zZ && rZ && CZ("creatorPurchase:awaitingCores")]
        }), IZ && cZ, (0, nQ.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [null !== KZ && (0, nQ.jsx)(PC.b, {
            upgrading: KZ,
            quiet: IZ,
            cv: {
              cores: uZ,
              set: qZ
            }
          }), (0, nQ.jsx)(CQ.g, {
            className: "StoreMemberCoresMine",
            to: Ua.h,
            analyticsClick: {
              id: "store.member_cores",
              value: "mine"
            },
            onClick: vZ.d,
            children: CZ("memberCores:title")
          })]
        }), !IZ && cZ]
      })
    }
    const xC = (0, aZ.memo)((function(ZZ) {
      var fZ, QZ, sZ, pZ;
      let {
        offer: yZ,
        onNoneSold: rZ
      } = ZZ;
      const {
        t: gZ
      } = (0, NZ.J)(), IZ = (0, aZ.useRef)(null);
      (0, oC.e)(IZ);
      const {
        data: CZ,
        failed: KZ
      } = (0, ta.e)(), vZ = function(ZZ) {
        const [fZ, QZ] = (0, aZ.useState)(null), sZ = (0, aZ.useRef)(null);
        return (0, aZ.useEffect)((() => {
          null === ZZ ? QZ(null) : null !== sZ.current && ZZ > sZ.current && QZ(performance.now()), sZ.current = ZZ
        }), [ZZ]), fZ
      }(null === CZ ? null : CZ.ownedCores), uZ = (0, ya.e)(ia.m, !0), {
        userContext: qZ
      } = (0, GZ.d)(), zZ = (0, aZ.useRef)(qZ.whamm);
      zZ.current = qZ.whamm;
      const [hZ, oZ] = (0, aZ.useState)(void 0), nZ = hZ === qZ.whamm;
      (0, iC.c)({
        waiting: nZ,
        store: ta.c,
        data: CZ,
        arrived: ZZ => {
          var fZ;
          return (null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.ownedCores) && void 0 !== fZ ? fZ : 0) > 0
        },
        onArrived: () => {
          oZ(void 0)
        },
        onGaveUp: () => {
          oZ(void 0)
        }
      });
      const JZ = (null !== (fZ = null === CZ || void 0 === CZ ? void 0 : CZ.ownedCores) && void 0 !== fZ ? fZ : 0) > 0 || null !== uZ.subscription || nZ,
        cZ = yZ.games.some(TC(null !== (QZ = null === CZ || void 0 === CZ ? void 0 : CZ.freeCores) && void 0 !== QZ ? QZ : 0, null !== (sZ = null === CZ || void 0 === CZ ? void 0 : CZ.active) && void 0 !== sZ ? sZ : []));
      return (0, nQ.jsxs)(Sa.d, {
        ref: IZ,
        level: 3,
        size: "medium",
        surface: "content",
        className: Aa()("StoreTile StoreMemberCoresTile", {
          StoreMemberCoresJoinFirst: cZ
        }),
        "data-store-item": "memberCores",
        children: [(0, nQ.jsxs)("ol", {
          className: "StoreMemberCoresSteps",
          children: [(0, nQ.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, nQ.jsx)(KQ.d, {
              name: "gamepad"
            }), gZ("memberCores:stepJoin")]
          }), (0, nQ.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, nQ.jsx)(KQ.d, {
              name: "star"
            }), gZ("memberCores:stepPerks")]
          })]
        }), !JZ && (0, nQ.jsx)(mC, {
          offer: yZ,
          active: null !== (pZ = null === CZ || void 0 === CZ ? void 0 : CZ.active) && void 0 !== pZ ? pZ : [],
          waiting: !uZ.loaded && !uZ.loadFailed || null === CZ && !KZ,
          onSubscribed: () => {
            oZ(zZ.current), uZ.reload()
          },
          onNoneSold: rZ
        }), JZ && (0, nQ.jsx)(lC, {
          games: yZ.games,
          mine: CZ,
          subscription: uZ,
          awaitingCores: nZ,
          arrivedAt: vZ,
          canJoin: cZ
        })]
      })
    }));
    var wC = QZ(39911),
      jC = QZ(4484),
      BC = QZ(39920),
      ZK = QZ(4451),
      fK = QZ(4467);

    function QK() {
      (0, fK.g)(), ma()
    }

    function aK() {
      const {
        t: ZZ
      } = (0, NZ.J)();
      return (0, nQ.jsxs)(Sa.d, {
        level: 3,
        className: "GiftCardStoreTile",
        children: [(0, nQ.jsxs)("div", {
          className: "GiftCardStoreTileCard",
          "aria-hidden": !0,
          children: [(0, nQ.jsx)("img", {
            className: "GiftCardStoreTileCardArt",
            src: BC.h,
            alt: "",
            draggable: !1
          }), (0, nQ.jsx)(KQ.d, {
            name: "gift",
            className: "GiftCardStoreTileBow"
          })]
        }), (0, nQ.jsx)("div", {
          className: "GiftCardStoreTileText",
          children: ZZ("giftCard:subline")
        }), (0, nQ.jsxs)("div", {
          className: "GiftCardStoreTileButtons",
          children: [(0, nQ.jsxs)(CQ.k, {
            className: "GiftCardStoreTileBuy",
            onClick: ZK.c,
            ariaLabel: ZZ("giftCard:storeTileBuyLabel"),
            children: [ZZ("general:buy"), " ", (0, nQ.jsx)(KQ.d, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, nQ.jsx)(CQ.U, {
            className: "GiftCardStoreTileRedeem",
            onClick: QK,
            children: ZZ("giftCardRedeem:redeem")
          })]
        })]
      })
    }
    var sK = QZ(3294);

    function GK() {
      const {
        t: ZZ
      } = (0, NZ.J)(), fZ = (0, Da.h)(), [QZ, sZ] = (0, aZ.useState)(!1), GZ = (0, aZ.useCallback)((() => {
        sZ(!0)
      }), []);
      return null === fZ || QZ ? null : (0, nQ.jsxs)(nQ.Fragment, {
        children: [(0, nQ.jsx)(wC.c, {
          title: ZZ("memberCores:planName")
        }), (0, nQ.jsx)(xC, {
          offer: fZ,
          onNoneSold: GZ
        })]
      })
    }

    function pK(ZZ) {
      let {
        mountAtOnce: fZ,
        children: QZ
      } = ZZ;
      const sZ = (0, aZ.useRef)(null),
        [GZ, pZ] = (0, aZ.useState)(fZ),
        yZ = (0, Vg.c)();
      return (0, aZ.useLayoutEffect)((() => {
        const ZZ = sZ.current;
        ZZ && ZZ.getBoundingClientRect().top < ZZ.parentElement.getBoundingClientRect().bottom && pZ(!0)
      }), []), GZ || yZ ? (0, nQ.jsx)(nQ.Fragment, {
        children: QZ
      }) : (0, nQ.jsx)("div", {
        ref: sZ
      })
    }

    function yK(ZZ) {
      const [fZ, QZ] = (0, aZ.useState)(null), [sZ, GZ] = (0, aZ.useState)(ZZ.hidden);
      sZ !== ZZ.hidden && (GZ(ZZ.hidden), ZZ.hidden || QZ(null));
      const pZ = (0, Vg.c)(),
        yZ = (0, aZ.useRef)(!1);
      return (pZ || ZZ.mountAtOnce || ZZ.hidden) && (yZ.current = !0), yZ.current ? (0, nQ.jsx)(gC.c.Provider, {
        value: ZZ.hidden,
        children: (0, nQ.jsx)(IK, {
          ...ZZ,
          livePack: fZ,
          setLivePack: QZ
        })
      }) : (0, nQ.jsx)(NK, {
        layout: ZZ.layout,
        portrait: ZZ.portrait,
        bundlesShown: null === ZZ.bundleGift || !(0, rZ.isMobileApp)(),
        dailyDrop: !!ZZ.dailyDropTile,
        dealBanner: ZZ.dealBanner ? ZZ.dealPackCount : 0
      })
    }

    function rK(ZZ) {
      let {
        count: fZ,
        className: QZ
      } = ZZ;
      return (0, nQ.jsx)(nQ.Fragment, {
        children: Array.from({
          length: fZ
        }, ((ZZ, fZ) => (0, nQ.jsx)("div", {
          className: Aa()("StoreSkeletonBlock", QZ)
        }, fZ)))
      })
    }

    function NK(ZZ) {
      let {
        layout: fZ,
        portrait: QZ,
        bundlesShown: aZ,
        dailyDrop: sZ,
        dealBanner: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, NZ.J)(), {
        packTiles: yZ,
        featuredTiles: rZ,
        otherCharacterTiles: gZ,
        featuredBand: IZ,
        rankHalf: CZ
      } = gK(fZ, QZ), KZ = aZ ? (0, sK.e)().length : 0, vZ = null !== fZ.superRank && (0, nQ.jsx)("div", {
        className: Aa()("StoreSkeletonBlock StoreSkeletonRank", {
          StoreSkeletonHyperRank: "hyper" === (0, VQ.t)(Date.now()).look,
          StoreSkeletonRankHalf: CZ,
          StoreSkeletonRankEnding: !CZ && fZ.superRank.urgent && (0, Ka.subscriptionsSold)()
        })
      }), uZ = (0, nQ.jsx)(rK, {
        count: GZ > 0 ? 1 : 0,
        className: Aa()("StoreSkeletonDeal", {
          StoreSkeletonDealTwo: GZ > 1
        })
      }), qZ = (0, nQ.jsx)(rK, {
        count: KZ,
        className: "StoreSkeletonBundle"
      });
      return (0, nQ.jsxs)(nQ.Fragment, {
        children: [(KZ > 0 || sZ || GZ > 0) && (0, nQ.jsxs)("div", {
          className: "PremiumCurrencyBundles StoreSuperGems",
          "aria-busy": "true",
          children: [!sZ && uZ, (KZ > 0 || sZ) && (0, nQ.jsxs)("div", {
            className: Aa()("PremiumCurrencyBundleGrid", {
              PremiumCurrencyBundleGridTileOnly: 0 === KZ
            }),
            children: [sZ && (0, nQ.jsx)(rK, {
              count: 1,
              className: "StoreSkeletonBundle"
            }), sZ && GZ > 0 && (0, nQ.jsx)("div", {
              className: "PremiumCurrencyBundleGridAfterTile",
              children: uZ
            }), KZ > 0 && (0, nQ.jsx)("div", {
              className: "PremiumCurrencyBundleGridBundles",
              children: qZ
            })]
          })]
        }), vZ && !CZ && (0, nQ.jsxs)(nQ.Fragment, {
          children: [(0, nQ.jsx)(wC.c, {
            title: pZ("store:rank")
          }), vZ]
        }), IZ && (0, nQ.jsxs)(nQ.Fragment, {
          children: [(0, nQ.jsx)(wC.c, {
            title: pZ("store:featured")
          }), (0, nQ.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, nQ.jsxs)("div", {
              className: Aa()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: CZ
              }),
              style: {
                "--featuredCount": rZ.length
              },
              children: [CZ && vZ, (0, nQ.jsx)("div", {
                className: "StoreCharacterGrid",
                children: (0, nQ.jsx)(rK, {
                  count: rZ.length,
                  className: "StoreSkeletonCard"
                })
              })]
            })
          })]
        }), yZ.length > 0 && (0, nQ.jsxs)(nQ.Fragment, {
          children: [(0, nQ.jsx)(wC.c, {
            title: pZ("store:bundles")
          }), (0, nQ.jsx)("div", {
            className: "StorePackGrid",
            children: (0, nQ.jsx)(rK, {
              count: yZ.length,
              className: "StoreSkeletonCard"
            })
          })]
        }), (0, nQ.jsx)(wC.c, {
          title: pZ("store:characters")
        }), (0, nQ.jsx)("div", {
          className: "StoreCharacterGrid",
          children: (0, nQ.jsx)(rK, {
            count: gZ.length,
            className: "StoreSkeletonCard"
          })
        })]
      })
    }

    function gK(ZZ, fZ) {
      const QZ = ZZ.packs.filter((ZZ => void 0 === (0, LI.f)(ZZ.pack) && !(0, LI.i)(ZZ.pack))),
        aZ = ZZ.packs.filter((ZZ => void 0 !== (0, LI.f)(ZZ.pack))),
        sZ = ZZ.packs.filter((ZZ => (0, LI.i)(ZZ.pack))),
        {
          featured: GZ,
          rest: pZ
        } = tC ? function(ZZ, fZ) {
          const QZ = new Map(ZZ.map((ZZ => [ZZ.pack, ZZ]))),
            aZ = ZZ => ZZ.flatMap((ZZ => {
              const fZ = QZ.get(ZZ);
              return fZ ? [fZ] : []
            })),
            sZ = aZ(MC),
            GZ = fZ ? sZ.slice(0, sZ.length - sZ.length % 2) : sZ,
            pZ = new Set([...MC, ...XC]),
            yZ = ZZ.filter((ZZ => !pZ.has(ZZ.pack)));
          return {
            featured: GZ,
            rest: [...sZ.slice(GZ.length), ...aZ(XC), ...yZ]
          }
        }(aZ, fZ) : {
          featured: [],
          rest: aZ
        },
        yZ = GZ.length > 0;
      return {
        packTiles: QZ,
        itemTiles: sZ,
        featuredTiles: GZ,
        otherCharacterTiles: pZ,
        featuredBand: yZ,
        rankHalf: yZ && null !== ZZ.superRank && "hyper" === (0, VQ.t)(Date.now()).look
      }
    }
    const IK = (0, aZ.memo)(CK, ((ZZ, fZ) => fZ.hidden));

    function CK(ZZ) {
      let {
        layout: fZ,
        livePack: QZ,
        setLivePack: sZ,
        mountAtOnce: GZ,
        bundleGift: pZ,
        superRankTotalDays: yZ,
        busy: rZ,
        highlightItem: gZ,
        onOpen: IZ,
        onAct: CZ,
        onNeedRecipient: KZ,
        dailyDropTile: vZ,
        dealBanner: uZ,
        rankWearer: qZ,
        portrait: zZ,
        memberCoresShown: hZ
      } = ZZ;
      const {
        t: oZ
      } = (0, NZ.J)(), nZ = (0, jC.q)(), {
        packTiles: JZ,
        itemTiles: cZ,
        featuredTiles: bZ,
        otherCharacterTiles: AZ,
        featuredBand: WZ,
        rankHalf: SZ
      } = gK(fZ, zZ);
      (0, aZ.useEffect)((() => {
        !EC && (0, dC.g)("store_featured_v1") && (0, dC.k)("store_featured_v1")
      }), []);
      const LZ = null === QZ,
        eZ = null !== fZ.superRank && (0, nQ.jsx)(uC, {
          state: fZ.superRank.state,
          urgent: fZ.superRank.urgent,
          daysLeft: fZ.superRankDaysLeft,
          totalDays: yZ,
          recipientHasSuperRank: fZ.recipientHasSuperRank,
          wearer: qZ,
          live: LZ,
          portrait: zZ,
          half: SZ,
          busy: rZ,
          highlight: "superRank" === gZ,
          onOpen: () => {
            IZ("superRank")
          },
          onAct: () => {
            CZ("superRank")
          },
          onNeedRecipient: KZ
        });
      return (0, nQ.jsxs)(nQ.Fragment, {
        children: [(0, nQ.jsx)(jI.b, {
          className: "StoreSuperGems",
          gift: pZ,
          highlightSku: gZ,
          leadingTile: vZ,
          afterLeadingTile: uZ
        }), eZ && !SZ && (0, nQ.jsxs)(nQ.Fragment, {
          children: [(0, nQ.jsx)(wC.c, {
            title: oZ("store:rank")
          }), eZ]
        }), WZ && (0, nQ.jsxs)(nQ.Fragment, {
          children: [(0, nQ.jsx)(wC.c, {
            title: oZ("store:featured")
          }), (0, nQ.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, nQ.jsxs)("div", {
              className: Aa()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: SZ
              }),
              style: {
                "--featuredCount": bZ.length
              },
              children: [SZ && eZ, (0, nQ.jsx)(eC, {
                tiles: bZ,
                busy: rZ,
                highlightItem: gZ,
                onOpen: IZ,
                onAct: CZ,
                onNeedRecipient: KZ,
                livePack: QZ,
                setLivePack: sZ
              })]
            })
          })]
        }), (0, nQ.jsxs)(pK, {
          mountAtOnce: GZ,
          children: [JZ.length > 0 && (0, nQ.jsxs)(nQ.Fragment, {
            children: [(0, nQ.jsx)(wC.c, {
              title: oZ("store:bundles")
            }), (0, nQ.jsx)("div", {
              className: "StorePackGrid",
              children: JZ.map((ZZ => (0, nQ.jsx)(wI.b, {
                pack: ZZ.pack,
                state: ZZ.state,
                busy: rZ,
                onOpen: () => {
                  IZ(ZZ.pack)
                },
                onAct: () => {
                  CZ(ZZ.pack)
                },
                onNeedRecipient: KZ
              }, ZZ.pack)))
            })]
          }), (0, nQ.jsxs)(pK, {
            mountAtOnce: GZ,
            children: [(0, nQ.jsx)(wC.c, {
              title: oZ("store:characters")
            }), (0, nQ.jsx)(eC, {
              tiles: AZ,
              busy: rZ,
              highlightItem: gZ,
              onOpen: IZ,
              onAct: CZ,
              onNeedRecipient: KZ,
              livePack: QZ,
              setLivePack: sZ
            }), cZ.length > 0 && (0, nQ.jsxs)(nQ.Fragment, {
              children: [(0, nQ.jsx)(wC.c, {
                title: oZ("store:premiumItems")
              }), (0, nQ.jsx)(eC, {
                tiles: cZ,
                busy: rZ,
                highlightItem: gZ,
                onOpen: IZ,
                onAct: CZ,
                onNeedRecipient: KZ,
                livePack: QZ,
                setLivePack: sZ
              })]
            }), nZ && (0, nQ.jsxs)(nQ.Fragment, {
              children: [(0, nQ.jsx)(wC.c, {
                title: oZ("giftCard:storeTileTitle")
              }), (0, nQ.jsx)(aK, {})]
            }), hZ && (0, nQ.jsx)(GK, {})]
          })]
        })]
      })
    }
    var KK = QZ(39471),
      vK = QZ(4459);

    function uK(ZZ) {
      let {
        giftName: fZ,
        onChooseRecipient: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, NZ.J)();
      return fZ ? (0, nQ.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: aZ("store:giftFor", {
          name: fZ
        }),
        children: [HI.d, " ", aZ("store:giftFor", {
          name: fZ
        })]
      }) : (0, nQ.jsxs)("div", {
        ...(0, CQ.db)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: QZ,
        children: [HI.d, " ", aZ("store:chooseRecipient")]
      })
    }

    function qK(ZZ) {
      return (0, DQ.e)(Date.now()) ? (0, nQ.jsx)(hK, {
        ...ZZ
      }) : (0, nQ.jsx)(zK, {
        ...ZZ
      })
    }

    function zK(ZZ) {
      let {
        state: fZ,
        wearer: QZ,
        mode: aZ,
        giftName: sZ,
        busy: GZ,
        highlight: pZ,
        purchaseError: yZ,
        onBack: rZ,
        onChooseRecipient: gZ,
        onAct: IZ
      } = ZZ;
      const {
        t: CZ
      } = (0, NZ.J)(), KZ = na("gift" !== aZ);
      return (0, nQ.jsx)(NC, {
        tierId: kQ.q.id,
        wearer: QZ,
        onBack: rZ,
        recipient: "gift" === aZ && (0, nQ.jsx)(uK, {
          giftName: sZ,
          onChooseRecipient: gZ
        }),
        cta: (0, nQ.jsx)(wI.h, {
          state: fZ,
          item: "superRank",
          price: (0, VQ.u)(Date.now()).price,
          busy: GZ,
          highlight: pZ,
          onAct: IZ,
          onNeedRecipient: gZ
        }),
        afterCta: (0, nQ.jsxs)(nQ.Fragment, {
          children: [KZ && (0, nQ.jsx)("span", {
            className: "StoreTileNote",
            children: KZ.text
          }), (null === KZ || void 0 === KZ ? void 0 : KZ.manageUrl) && (0, nQ.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: KZ.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: ZZ => {
              (0, vK.f)(ZZ, KZ.manageUrl)
            },
            children: CZ("payments:manageSubscription")
          }), yZ && (0, nQ.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: CZ(yZ)
          })]
        })
      })
    }

    function hK(ZZ) {
      let {
        state: fZ,
        daysLeft: QZ,
        wearer: sZ,
        mode: GZ,
        giftName: pZ,
        busy: yZ,
        highlight: rZ,
        purchaseError: gZ,
        onBack: IZ,
        onChooseRecipient: CZ,
        onAct: KZ
      } = ZZ;
      const {
        t: vZ
      } = (0, NZ.J)(), uZ = Date.now(), qZ = "gift" !== GZ, zZ = qZ && "subscribed" === fZ, hZ = qZ && !zZ && "pending" !== fZ && (0, Ka.subscriptionsSold)(), [oZ, nZ] = (0, aZ.useState)(!0);
      return (0, nQ.jsx)(NC, {
        tierId: kQ.d.id,
        wearer: sZ,
        onBack: IZ,
        recipient: !qZ && (0, nQ.jsx)(uK, {
          giftName: pZ,
          onChooseRecipient: CZ
        }),
        cta: (0, nQ.jsxs)(nQ.Fragment, {
          children: ["recharge" === fZ && QZ > 0 && (0, nQ.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: KC(vZ, QZ)
          }), hZ && (0, nQ.jsx)(ca.b, {
            onOfferedChange: nZ,
            prefetch: !0,
            advertisesPass: !0
          }), qZ && (0, nQ.jsx)(Na, {}), !zZ && (0, BI.f)(kQ.d.id, uZ) && (0, nQ.jsx)(wI.h, {
            state: fZ,
            item: "superRank",
            price: (0, VQ.u)(uZ).price,
            busy: yZ,
            highlight: rZ,
            quiet: hZ && oZ,
            onAct: KZ,
            onNeedRecipient: CZ
          })]
        }),
        afterCta: gZ && (0, nQ.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: vZ(gZ)
        })
      })
    }
    var oK = QZ(5313);
    var nK = QZ(4944);

    function JK(ZZ) {
      let {
        state: fZ,
        view: QZ,
        claiming: sZ,
        onOpen: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, NZ.J)(), yZ = (0, aZ.useRef)(null), rZ = "ready" === QZ.kind;
      return (0, oC.e)(yZ, rZ), (0, nQ.jsxs)(Sa.d, {
        level: 3,
        ref: yZ,
        className: Aa()("DailyDropTile", {
          DailyDropTileReady: rZ
        }),
        children: [rZ && (0, nQ.jsx)(Ly.e, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, nQ.jsx)("div", {
          className: "DailyDropTileTitle",
          children: pZ("dailyDrop:name")
        }), (0, nQ.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, nQ.jsx)(nK.c, {
            className: "DailyDropTileBlock"
          }), (0, nQ.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, nQ.jsx)("span", {
              children: pZ("dailyDrop:basicItems")
            }), " ", (0, nQ.jsx)("span", {
              children: pZ("dailyDrop:collected", {
                count: fZ.collected.length,
                total: fZ.total
              })
            })]
          })]
        }), "ready" === QZ.kind && (0, nQ.jsx)(CQ.k, {
          className: "DailyDropTileOpen",
          onClick: GZ,
          loading: sZ,
          children: pZ("dailyDrop:open")
        }), "waiting" === QZ.kind && (0, nQ.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: pZ("dailyDrop:nextIn", {
            count: QZ.hours
          })
        })]
      })
    }
    var cK = QZ(3348);
    const bK = Math.PI / 180;

    function AK(ZZ) {
      return ZZ / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function WK(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const aZ = (ZZ / (2 * Math.PI / QZ) % QZ + QZ) % QZ;
      let sZ = null,
        GZ = 1 / 0;
      for (let pZ = 0; pZ < QZ; pZ++) {
        if (!fZ[pZ]) continue;
        const ZZ = Math.abs(pZ - aZ),
          yZ = Math.min(ZZ, QZ - ZZ);
        yZ < GZ && (sZ = pZ, GZ = yZ)
      }
      return sZ
    }

    function SK(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const aZ = WK(ZZ, fZ, QZ);
      if (null === aZ) return ZZ;
      const sZ = AK(aZ, QZ) - ZZ;
      return ZZ + sZ - 2 * Math.PI * Math.round(sZ / (2 * Math.PI))
    }
    const LK = 32;

    function eK(ZZ) {
      if (0 === ZZ.width || 0 === ZZ.height) return !0;
      const fZ = document.createElement("canvas");
      fZ.width = LK, fZ.height = LK;
      const QZ = fZ.getContext("2d", {
        willReadFrequently: !0
      });
      if (!QZ) return !0;
      QZ.drawImage(ZZ, 0, 0, LK, LK);
      const {
        data: aZ
      } = QZ.getImageData(0, 0, LK, LK);
      for (let sZ = 3; sZ < aZ.length; sZ += 4)
        if (aZ[sZ] > 0) return !1;
      return !0
    }

    function MK(ZZ) {
      ZZ.width = 0, ZZ.height = 0
    }

    function XK() {
      return "hidden" === document.visibilityState
    }
    async function dK(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (XK() ? new Promise((ZZ => {
          const fZ = () => {
            XK() || (document.removeEventListener("visibilitychange", fZ), ZZ())
          };
          document.addEventListener("visibilitychange", fZ)
        })) : Promise.resolve());
        const QZ = Math.min(fZ(), 1e3);
        if (QZ <= 0) return null;
        const aZ = await ZZ.captureFrame(QZ);
        if (null !== aZ || !XK()) return null !== aZ && eK(aZ) ? (MK(aZ), null) : aZ
      }
    }
    async function EK(ZZ, fZ) {
      const QZ = performance.now();
      let aZ = 0,
        sZ = XK() ? QZ : null;
      const GZ = () => {
          XK() ? sZ ??= performance.now() : null !== sZ && (aZ += performance.now() - sZ, sZ = null)
        },
        pZ = () => {
          const ZZ = performance.now();
          return 3e3 - (ZZ - QZ - aZ - (null === sZ ? 0 : ZZ - sZ))
        };
      document.addEventListener("visibilitychange", GZ);
      try {
        let QZ = await dK(ZZ);
        for (; null === QZ && fZ() && pZ() > 0;) QZ = await dK(ZZ, pZ);
        return QZ
      } finally {
        document.removeEventListener("visibilitychange", GZ)
      }
    }

    function tK(ZZ) {
      let {
        cosmetics: fZ
      } = ZZ;
      return (0, nQ.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, nQ.jsx)(kg.d, {
          cosmetics: fZ
        })
      })
    }

    function iK(ZZ) {
      let {
        worn: fZ,
        JZ: QZ,
        cZ: sZ,
        prompting: GZ,
        className: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, NZ.J)(), rZ = (0, aZ.useRef)(null), [gZ, IZ] = (0, aZ.useState)(null), [CZ, KZ] = (0, aZ.useState)(!1), vZ = (0, aZ.useMemo)((() => ({
        ...fZ,
        [QZ]: sZ
      })), [fZ, QZ, sZ]), uZ = (0, aZ.useRef)([]), qZ = (0, aZ.useRef)(null), zZ = (0, aZ.useRef)(0), hZ = (0, aZ.useRef)(null), oZ = (0, aZ.useRef)(!0), nZ = (0, aZ.useCallback)((() => {
        const ZZ = qZ.current,
          fZ = uZ.current,
          QZ = WK(zZ.current, fZ),
          aZ = null === QZ ? null : fZ[QZ],
          sZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.getContext("2d");
        ZZ && aZ && sZ && (ZZ.width === aZ.width && ZZ.height === aZ.height || (ZZ.width = aZ.width, ZZ.height = aZ.height), sZ.clearRect(0, 0, ZZ.width, ZZ.height), sZ.drawImage(aZ, 0, 0))
      }), []);
      async function JZ(ZZ, fZ) {
        const QZ = performance.now(),
          aZ = () => rZ.current === ZZ;
        let sZ = 0;
        for (const GZ of function() {
            let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const fZ = [],
              QZ = new Set;
            for (let aZ = ZZ / 2; aZ >= 1 && Number.isInteger(aZ); aZ /= 2)
              for (let sZ = 0; sZ < ZZ; sZ += aZ) QZ.has(sZ) || (QZ.add(sZ), fZ.push(sZ));
            for (let aZ = 0; aZ < ZZ; aZ++) QZ.has(aZ) || fZ.push(aZ);
            return fZ
          }()) {
          if (!aZ()) break;
          ZZ.turnCamera(AK(GZ));
          const QZ = 0 === GZ ? await EK(fZ, aZ) : await dK(fZ);
          if (!aZ()) {
            null !== QZ && MK(QZ);
            break
          }
          if (null !== QZ) uZ.current[GZ] = QZ, sZ++, 0 === GZ && IZ("stills");
          else if (0 === GZ) break
        }
        sZ > 0 && console.info(`Lucky Skin Block's Before: ${sZ} stills in ${Math.round(performance.now()-QZ)} ms`)
      }

      function cZ(ZZ) {
        var fZ, QZ;
        (null === (fZ = hZ.current) || void 0 === fZ ? void 0 : fZ.pointerId) === ZZ.pointerId && (hZ.current = null, oZ.current || (zZ.current = SK(zZ.current, uZ.current), nZ(), null === (QZ = rZ.current) || void 0 === QZ || QZ.turnCamera(zZ.current)))
      }(0, aZ.useEffect)((() => {
        "stills" === gZ && nZ()
      }), [gZ, nZ]), (0, aZ.useEffect)((() => () => {
        for (const ZZ of uZ.current) ZZ && MK(ZZ);
        uZ.current = []
      }), []);
      const bZ = GZ,
        AZ = bZ ? {
          onPointerDown: ZZ => {
            null === hZ.current && (ZZ.currentTarget.setPointerCapture(ZZ.pointerId), hZ.current = {
              pointerId: ZZ.pointerId,
              startX: ZZ.clientX,
              startTurn: zZ.current
            })
          },
          onPointerMove: ZZ => {
            const fZ = hZ.current;
            var QZ;
            null !== fZ && fZ.pointerId === ZZ.pointerId && (zZ.current = fZ.startTurn - (ZZ.clientX - fZ.startX) * bK, nZ(), oZ.current || null === (QZ = rZ.current) || void 0 === QZ || QZ.turnCamera(zZ.current))
          },
          onPointerUp: cZ,
          onPointerCancel: cZ
        } : {};
      return (0, nQ.jsxs)("div", {
        className: Aa()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: bZ
        }, pZ),
        children: [(0, nQ.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, nQ.jsxs)(Sa.d, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...AZ,
            children: ["stills" === gZ && (0, nQ.jsx)("canvas", {
              ref: qZ,
              className: "DailyDropRevealBeforeStill"
            }), "head" === gZ && (0, nQ.jsx)(tK, {
              cosmetics: fZ
            }), null === gZ && (0, nQ.jsx)(py.h, {
              outfit: fZ
            })]
          }), (0, nQ.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: yZ("dailyDrop:before")
          })]
        }), (0, nQ.jsx)(KQ.d, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, nQ.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, nQ.jsxs)(Sa.d, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, nQ.jsx)("div", {
              className: Aa()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: CZ
              }),
              children: (0, nQ.jsx)(Ug.b, {
                ref: rZ,
                loadingCover: !1,
                onReady: () => {
                  var ZZ, QZ;
                  null === (ZZ = rZ.current) || void 0 === ZZ || ZZ.resetCamera(), null === (QZ = rZ.current) || void 0 === QZ || QZ.setAllCosmetics(fZ)
                },
                onDrawn: () => {
                  requestAnimationFrame((() => {
                    !async function() {
                      const ZZ = rZ.current;
                      if (!ZZ) return;
                      const fZ = ZZ.getDevTools();
                      try {
                        fZ && await JZ(ZZ, fZ)
                      } catch (GZ) {
                        console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", GZ)
                      } finally {
                        oZ.current = !1
                      }
                      if (rZ.current !== ZZ) return;
                      uZ.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, Us.t)("daily_drop.before_head", "no_front_still"), IZ("head")), null === hZ.current && (zZ.current = SK(zZ.current, uZ.current)), ZZ.turnCamera(zZ.current), nZ(), ZZ.updateCosmetic(QZ, sZ);
                      const aZ = new Promise((ZZ => {
                        setTimeout(ZZ, 1e4)
                      }));
                      await Promise.race([ZZ.ensureReadyForCapture(QZ), aZ]).catch((ZZ => {
                        console.error("Failed to draw the Lucky Skin Block's piece on the character preview", ZZ)
                      })), rZ.current === ZZ && KZ(!0)
                    }()
                  }))
                }
              })
            }), !CZ && (0, nQ.jsx)(py.h, {
              outfit: vZ
            }), (0, nQ.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...AZ
            })]
          }), (0, nQ.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: yZ("dailyDrop:after")
          })]
        })]
      })
    }
    const HK = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      PK = {
        opening: 900,
        shrinking: 700
      };

    function UK(ZZ) {
      let {
        drop: fZ,
        onClose: QZ
      } = ZZ;
      const {
        t: sZ
      } = (0, NZ.J)(), {
        userContext: pZ
      } = (0, GZ.d)(), {
        state: yZ,
        view: rZ
      } = (0, Us.y)(), [gZ, IZ] = (0, aZ.useState)("closed"), [CZ] = (0, aZ.useState)((() => ({
        ...pZ.getPlayerCosmetics()
      }))), [uZ] = (0, aZ.useState)((() => (0, Us.i)(fZ, CZ))), [qZ, hZ] = (0, aZ.useState)(!1), [oZ, nZ] = (0, aZ.useState)(!1), [JZ] = (0, aZ.useState)((() => null === yZ ? Promise.resolve(null) : Ys(yZ))), [cZ, bZ] = (0, aZ.useState)(null), WZ = (0, fs.b)(), {
        gameState: SZ
      } = (0, KZ.p)(["gameState"]);
      async function LZ() {
        const ZZ = await JZ;
        WZ.current && (null === ZZ ? (QZ(), async function(ZZ) {
          let fZ = null;
          try {
            const QZ = await Ds();
            null === ZZ || ZZ.remindersOn || null !== AZ.j.getItem(QZ) || (fZ = QZ)
          } catch (aZ) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", aZ)
          }
          if (null === fZ) return void await (0, ks.m)("dailyDrop");
          const QZ = fZ;
          await (0, ks.m)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              AZ.j.setItem(QZ, !0), Fs(null)
            }
          })
        }(yZ)) : ((0, ks.h)(), bZ(ZZ), IZ("remind")))
      }

      function eZ(ZZ) {
        null !== cZ && function(ZZ, fZ) {
          AZ.j.setItem(ZZ.askedKey, !0), (0, ts.j)(), (0, Us.t)("daily_drop.remind", fZ ? "yes" : "no"), fZ && Fs(ZZ.requester)
        }(cZ, ZZ), QZ()
      }(0, aZ.useEffect)((() => {
        (0, Us.t)("daily_drop.reveal_step", gZ)
      }), [gZ]), (0, aZ.useEffect)((() => {
        const ZZ = PK[gZ];
        if (void 0 === ZZ) return;
        const fZ = setTimeout((() => {
          IZ(HK[gZ])
        }), ZZ);
        return () => {
          clearTimeout(fZ)
        }
      }), [gZ]);
      const MZ = sZ(`dailyDrop:kind_${uZ.JZ}`),
        XZ = yZ && sZ("dailyDrop:collected", {
          count: yZ.collected.length,
          total: yZ.total
        }),
        dZ = "revealed" === gZ || "shrinking" === gZ,
        EZ = "equip" !== gZ && "remind" !== gZ;
      return (0, nQ.jsx)(qy.e, {
        className: "DailyDropRevealScreen",
        close: "remind" === gZ ? () => {
          eZ(!1)
        } : QZ,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, nQ.jsxs)(Sa.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: Aa()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === gZ,
            DailyDropRevealShrinking: "shrinking" === gZ,
            DailyDropRevealFiguresShown: "shrinking" === gZ || "equip" === gZ || "remind" === gZ
          }),
          children: [(0, nQ.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, nQ.jsx)(iK, {
              className: "DailyDropRevealStageFigures",
              worn: CZ,
              JZ: uZ.JZ,
              cZ: uZ.cZ,
              prompting: !EZ
            }), ("closed" === gZ || "opening" === gZ) && (0, nQ.jsx)(nK.c, {
              className: "DailyDropRevealBlock",
              open: "opening" === gZ
            }), dZ && (0, nQ.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, nQ.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,cK.i)(uZ.JZ,uZ.cZ).previewTex}.png`,
                alt: MZ,
                draggable: !1
              })
            })]
          }), EZ && (0, nQ.jsxs)(nQ.Fragment, {
            children: [(0, nQ.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, nQ.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: dZ ? MZ : sZ("dailyDrop:name")
              }), "closed" === gZ && (0, nQ.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: sZ("dailyDrop:tapToOpen")
              }), "revealed" === gZ && (0, nQ.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: sZ("dailyDrop:tapToContinue")
              })]
            }), (0, nQ.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": sZ("closed" === gZ ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                IZ(HK[gZ])
              }
            })]
          }), "equip" === gZ && (0, nQ.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, nQ.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: MZ
            }), (0, nQ.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: sZ("dailyDrop:equipQuestion")
            }), (0, nQ.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, nQ.jsx)(CQ.d, {
                className: "DailyDropRevealButton",
                disabled: qZ,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, Us.t)("daily_drop.not_now", fZ), LZ()
                },
                children: sZ("dailyDrop:notNow")
              }), (0, nQ.jsx)(CQ.d, {
                className: "DailyDropRevealButton",
                loading: qZ,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, Us.t)("daily_drop.equip", fZ), hZ(!0), nZ(!1);
                    try {
                      await (0, Us.h)(pZ, uZ.JZ, uZ.cZ)
                    } catch (ZZ) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", ZZ), hZ(!1), void nZ(!0)
                    }
                    await LZ()
                  }()
                },
                children: sZ("dailyDrop:equip")
              })]
            }), oZ && (0, nQ.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: sZ("dailyDrop:equipFailed")
            }), !(0, KZ.h)(SZ) && (0, nQ.jsxs)(Fa.b, {
              disabled: qZ,
              onClick: () => {
                var ZZ;
                (0, Us.t)("daily_drop.customise", fZ), ZZ = uZ.JZ, (0, gy.c)(), QG.l.jI(Ky, ZZ), vZ.f.openPage(zZ.s.CUSTOMISATION), QZ()
              },
              children: [sZ("dailyDrop:customise"), " ", (0, nQ.jsx)(KQ.d, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), XZ && (0, nQ.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [XZ, "waiting" === (null === rZ || void 0 === rZ ? void 0 : rZ.kind) && ` \xb7 ${sZ("dailyDrop:nextInInline",{count:rZ.hours})}`]
            })]
          }), "remind" === gZ && (0, nQ.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, nQ.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: sZ("dailyDrop:remindTitle")
            }), (0, nQ.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: sZ("dailyDrop:remindSubtitle")
            }), (0, nQ.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, nQ.jsx)(CQ.d, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  eZ(!1)
                },
                children: sZ("dailyDrop:remindNo")
              }), (0, nQ.jsx)(CQ.k, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  eZ(!0)
                },
                children: sZ("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function kK() {
      return (0, Za.b)(Ff.fb, null !== vf.appBridge.appHello && null === (0, Ka.appHelloStore)())
    }

    function VK() {
      const {
        t: ZZ
      } = (0, NZ.J)();
      return kK() ? (0, nQ.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: ZZ("dailyDrop:updateAppToBuy")
      }) : null
    }

    function DK(ZZ, fZ) {
      const {
        t: QZ
      } = (0, NZ.J)(), sZ = function(ZZ, fZ) {
        const {
          state: QZ,
          view: sZ
        } = (0, Us.y)(), [GZ, pZ] = (0, aZ.useState)(!1), [yZ, rZ] = (0, aZ.useState)(!1), [NZ, gZ] = (0, aZ.useState)(null), IZ = (0, aZ.useRef)(null), CZ = (0, aZ.useRef)(!1), KZ = fZ && "ready" === (null === sZ || void 0 === sZ ? void 0 : sZ.kind);
        (0, aZ.useEffect)((() => {
          ZZ ? KZ && !CZ.current && (CZ.current = !0, (0, Us.t)("daily_drop.shown", "tile")) : CZ.current = !1
        }), [ZZ, KZ]), (0, aZ.useEffect)((() => {
          ZZ || (oZ(), rZ(!1))
        }), [ZZ]);
        const uZ = ZZ && null === NZ && !(0, Us.q)(sZ);
        (0, aZ.useEffect)((() => {
          uZ && vZ.f.openPage(zZ.s.CUSTOMISATION)
        }), [uZ]);
        const qZ = (0, aZ.useRef)(!1),
          hZ = (0, aZ.useRef)(ZZ);

        function oZ() {
          null !== IZ.current && (IZ.current = null, gZ(null))
        }
        return hZ.current = ZZ, {
          state: QZ,
          view: sZ,
          claiming: GZ,
          claimFailed: yZ,
          reveal: NZ,
          open: async function() {
            if (!qZ.current) {
              qZ.current = !0, pZ(!0), rZ(!1);
              try {
                const {
                  state: ZZ,
                  drop: fZ
                } = await (0, Us.e)();
                if (null === ZZ || null === fZ) return;
                if (!hZ.current) return;
                (0, Us.t)("daily_drop.open", fZ), IZ.current = {
                  state: ZZ,
                  drop: fZ
                }, gZ(IZ.current)
              } catch (ZZ) {
                console.error("Failed to claim the Lucky Skin Block", ZZ), hZ.current && rZ(!0)
              } finally {
                qZ.current = !1, pZ(!1)
              }
            }
          },
          closeReveal: oZ
        }
      }(ZZ, fZ);
      return {
        shown: (0, Us.q)(sZ.view) || null !== sZ.reveal,
        tile: sZ.state && sZ.view && (0, nQ.jsx)(JK, {
          state: sZ.state,
          view: sZ.view,
          claiming: sZ.claiming,
          onOpen: sZ.open
        }),
        claimFailed: sZ.claimFailed && (0, nQ.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: QZ("dailyDrop:claimFailed")
        }),
        reveal: sZ.reveal && (0, nQ.jsx)(UK, {
          drop: sZ.reveal.drop,
          onClose: sZ.closeReveal
        })
      }
    }

    function YK(ZZ) {
      let {
        show: fZ
      } = ZZ;
      const QZ = DK(fZ, fZ);
      return (0, Ia.L)(fZ && QZ.shown, (0, Ia.N)(), (ZZ => {
        (0, Us.t)("daily_drop.store_only_open", ZZ)
      })), fZ && QZ.shown ? (0, nQ.jsx)(IQ.e, {
        className: "Store",
        children: (0, nQ.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [QZ.claimFailed, QZ.tile && (0, nQ.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [QZ.tile, (0, nQ.jsx)(VK, {})]
          }), QZ.reveal]
        })
      }) : null
    }
    var OK = QZ(2075),
      FK = QZ(5871),
      TK = QZ(7242),
      RK = QZ(1599);

    function mK(ZZ) {
      let {
        close: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, NZ.J)(), [sZ, GZ] = (0, aZ.useState)(!1), pZ = (yZ = window.location.origin, rZ = QZ("giftCard:heading"), {
        link: `${yZ}${OK.g}`,
        text: rZ
      });
      var yZ, rZ;
      return (0, nQ.jsxs)("div", {
        className: "GiftCardExitPrompt",
        children: [(0, nQ.jsx)(RK.d, {
          children: QZ("giftCardExitPrompt:title")
        }), (0, nQ.jsx)("div", {
          className: "GiftCardExitPromptText",
          children: QZ("giftCardExitPrompt:text")
        }), (0, nQ.jsxs)("div", {
          className: "GiftCardExitPromptActions",
          children: [(0, nQ.jsxs)(CQ.k, {
            className: "GiftCardExitPromptView",
            padDefaultFocus: !0,
            onClick: () => {
              (0, ZK.c)(), fZ()
            },
            children: [QZ("giftCardExitPrompt:view"), " ", (0, nQ.jsx)(KQ.d, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, nQ.jsx)(FK.c, {
            getLink: () => pZ.link,
            shareText: pZ.text,
            label: ZZ => ZZ ? (0, nQ.jsxs)(nQ.Fragment, {
              children: [(0, nQ.jsx)(KQ.d, {
                name: "up-from-bracket"
              }), " ", QZ("giftCardExitPrompt:share")]
            }) : (0, nQ.jsxs)(nQ.Fragment, {
              children: [(0, nQ.jsx)(KQ.d, {
                name: "copy"
              }), " ", QZ("giftCardExitPrompt:copyLink")]
            })
          })]
        }), (0, nQ.jsxs)("label", {
          className: "GiftCardExitPromptNever SmallTextLight",
          children: [(0, nQ.jsx)(TK.c, {
            checked: sZ,
            onChange: ZZ => {
              var fZ;
              fZ = ZZ.target.checked, GZ(fZ), (0, fK.n)(fZ)
            }
          }), QZ("giftCardExitPrompt:neverAgain")]
        }), (0, nQ.jsx)(CQ.M, {
          className: "GiftCardExitPromptCancel",
          onClick: fZ,
          children: QZ("general:cancel")
        })]
      })
    }

    function lK(ZZ) {
      const fZ = (0, jC.q)(),
        QZ = (0, aZ.useRef)(null);
      (0, aZ.useEffect)((() => {
        if (ZZ) return void(QZ.current = (0, fK.f)());
        const aZ = QZ.current;
        if (null === aZ) return;
        QZ.current = null;
        const sZ = () => {
            var ZZ, fZ;
            return "pause" === (null !== (ZZ = null === (fZ = (0, uZ.L)(KZ.e.get("menuStack"))) || void 0 === fZ ? void 0 : fZ.kind) && void 0 !== ZZ ? ZZ : "pause")
          },
          GZ = () => (0, KZ.h)(KZ.e.get("gameState")),
          pZ = (0, fK.v)(Date.now());
        (0, fK.b)({
          giftCardsInStore: fZ,
          menuClosed: sZ(),
          inGame: GZ(),
          idleVisit: (0, fK.y)(aZ) && "giftCardRedeem" !== (0, Ia.j)(),
          ...(0, fK.k)(),
          today: pZ
        }) && function(ZZ) {
          if (!(0, qC.k)(window.location.pathname)) return void ZZ();
          let fZ = 0;
          const QZ = () => {
            fZ++, (0, qC.k)(window.location.pathname) && fZ < 60 ? requestAnimationFrame(QZ) : ((0, qC.k)(window.location.pathname) && console.warn("Store: its URL stayed after it closed"), requestAnimationFrame(ZZ))
          };
          requestAnimationFrame(QZ)
        }((() => {
          sZ() && !GZ() && (0, fK.k)().lastShownDay !== pZ && ((0, fK.r)(pZ), TQ.NotificationProvider.showCustomPopup({
            body: ZZ => (0, nQ.jsx)(mK, {
              close: ZZ
            }),
            disableExitButton: !0,
            unlockPointerKey: "GiftCardExitPrompt"
          }))
        }))
      }), [ZZ])
    }
    var xK = QZ(4960),
      wK = QZ(5447),
      jK = QZ(39954),
      BK = QZ(39960);

    function Zv(ZZ) {
      let {
        view: fZ,
        highlight: QZ,
        scrollSignal: sZ,
        onScrolledIntoView: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, NZ.J)(), {
        purchaseUnderWay: yZ,
        notice: rZ,
        needsLogin: gZ,
        buyPack: IZ
      } = (0, BK.e)("banner");
      (0, xK.R)(fZ.arm, "banner");
      const CZ = (0, aZ.useRef)(null);
      return (0, aZ.useEffect)((() => {
        var ZZ;
        sZ > 0 && (null === (ZZ = CZ.current) || void 0 === ZZ || ZZ.scrollIntoView({
          block: "nearest"
        }), GZ())
      }), [sZ]), (0, nQ.jsxs)(Sa.d, {
        level: 3,
        size: "medium",
        ref: CZ,
        className: "NewPlayerDealBanner",
        children: [(0, nQ.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, nQ.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: pZ("newPlayerDeal:title")
          }), (0, nQ.jsx)(jK.c, {
            endsAt: fZ.endsAt
          })]
        }), (0, nQ.jsx)(jK.f, {
          view: fZ,
          needsLogin: gZ,
          busy: yZ,
          highlight: QZ,
          onBuy: ZZ => {
            IZ(fZ, ZZ)
          }
        }), (0, nQ.jsx)(wK.b, {
          notice: rZ,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
    QZ(39957);
    var fv = QZ(4966);

    function Qv(ZZ) {
      let {
        wallet: fZ,
        close: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, NZ.J)();
      return (0, nQ.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, nQ.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, nQ.jsx)("span", {
            children: aZ("newPlayerDeal:giftable")
          }), (0, nQ.jsx)(Va.f, {
            amount: (0, RQ.getGiftableBalance)(fZ)
          }), (0, nQ.jsx)("span", {
            children: aZ("newPlayerDeal:ungiftable")
          }), (0, nQ.jsx)(Va.f, {
            amount: fZ.ungiftable
          })]
        }), (0, nQ.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: aZ("newPlayerDeal:ungiftableWhy")
        }), (0, nQ.jsx)(CQ.k, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: QZ,
          children: aZ("general:ok")
        })]
      })
    }

    function av(ZZ) {
      TQ.NotificationProvider.showCustomPopup({
        body: fZ => (0, nQ.jsx)(Qv, {
          wallet: ZZ,
          close: fZ
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const sv = {
        kind: "board"
      },
      Gv = {
        display: "none"
      };
    let pv = !1;

    function yv(ZZ) {
      let {
        show: fZ,
        onHomepage: QZ,
        onPackPage: sZ
      } = ZZ;
      const {
        userContext: pZ
      } = (0, GZ.d)(), yZ = (0, vZ.j)();
      OI(fZ && yZ && QZ, sZ), (0, aZ.useEffect)((() => {
        yZ && (0, KK.prefetchStoreOffers)(QZ)
      }), [yZ, QZ]), (0, aZ.useEffect)((() => {
        yZ && !fZ && QZ && (0, FI.y)()
      }), [yZ, fZ, QZ]);
      const rZ = Date.now(),
        NZ = (0, HI.s)({
          superRankDaysLeft: (0, HI.t)(pZ.superRankInfo, (0, VQ.u)(rZ).product.tierId, rZ),
          openedThisSession: pv || fZ,
          seenNewItems: (0, Ia.m)()
        });
      return (0, aZ.useEffect)((() => {
        (0, Ia.F)(NZ)
      }), [NZ]), null
    }(0, Ia.B)(KK.prefetchStoreOffers);
    const rv = (0, aZ.memo)((function(ZZ) {
      var fZ, QZ;
      let {
        show: sZ
      } = ZZ;
      const {
        t: pZ
      } = (0, NZ.J)(), {
        userContext: yZ
      } = (0, GZ.d)(), rZ = (0, Ka.usePurchasesAllowed)(), gZ = yZ !== pf.NULL_USER_CONTEXT, IZ = (0, PI.n)(yZ, sZ), [CZ, vZ] = (0, SI.b)(), {
        pageTabs: uZ
      } = (0, aZ.useContext)(gQ.f), {
        page: qZ,
        urlMode: zZ,
        goTo: hZ
      } = (0, UI.e)(), oZ = function(ZZ) {
        return "superRank" === ZZ.kind ? "superRank" : "pack" === ZZ.kind ? ZZ.pack : null
      }(qZ), {
        gameState: nZ
      } = (0, KZ.p)(["gameState"]), JZ = "landingPage" === nZ;
      (0, sa.i)(sZ), lK(sZ);
      const cZ = (0, jC.q)(),
        [bZ, AZ] = (0, aZ.useState)(0),
        WZ = (0, aZ.useRef)(0),
        [SZ, LZ] = (0, aZ.useState)(null),
        [eZ, MZ] = (0, aZ.useState)(null),
        [XZ, dZ] = (0, aZ.useState)(null),
        [EZ, tZ] = (0, aZ.useState)(null),
        [HZ, PZ] = (0, aZ.useState)(0),
        UZ = (0, aZ.useRef)(null),
        kZ = (0, aZ.useRef)(null),
        [VZ, DZ] = (0, aZ.useState)(!1),
        YZ = (0, aZ.useRef)(null),
        OZ = (0, aZ.useRef)(null),
        FZ = (0, aZ.useRef)(null),
        TZ = (0, aZ.useRef)(null),
        RZ = (0, aZ.useRef)(!1),
        mZ = (0, aZ.useRef)(0);
      (0, aZ.useEffect)((() => () => {
        mZ.current++
      }), [sZ, qZ.kind]);
      const lZ = (0, Ia.N)(),
        xZ = (0, aZ.useRef)(0);

      function wZ() {
        AZ((ZZ => ZZ + 1))
      }(0, aZ.useEffect)((() => {
        if (sZ) {
          if (pv = !0, (0, Ia.q)(), lZ && lZ.seq !== xZ.current) {
            var ZZ;
            xZ.current = lZ.seq, "loginResume" !== lZ.source && (0, Ia.I)();
            const fZ = (0, Ia.d)(lZ);
            zZ || hZ(fZ), tZ(null !== (ZZ = lZ.highlight) && void 0 !== ZZ ? ZZ : null);
            const QZ = "newPlayerDeal" === lZ.source || "loginResume" === lZ.source && void 0 !== lZ.highlight && (0, xK.g)(yZ).includes(lZ.highlight);
            PZ((ZZ => QZ ? ZZ + 1 : 0)), MZ(null), "gift" === lZ.mode && lZ.giftRecipientName ? IZ.choose(lZ.giftRecipientName, "prefilled") : IZ.clear(), "gift" !== lZ.mode || lZ.giftRecipientName || wZ()
          }
        } else PZ(0)
      }), [sZ, lZ]), (0, Ia.L)(sZ, lZ, (ZZ => {
        (0, iZ.reportAnalyticsClick)({
          id: "store.open",
          value: ZZ
        })
      }));
      const jZ = (0, xK.O)(),
        BZ = null !== EZ && null === jZ && null === (0, xK.i)((0, xK.d)(yZ)) && (0, xK.g)(yZ).includes(EZ);
      (0, aZ.useEffect)((() => {
        if (!EZ) return;
        const ZZ = setTimeout((() => {
          tZ(null)
        }), BZ ? 15e3 : 4e3);
        return () => {
          clearTimeout(ZZ)
        }
      }), [EZ, BZ]), (0, aZ.useLayoutEffect)((() => {
        if (!sZ) return FZ.current = null, void(TZ.current = null);
        var ZZ, fZ;
        if (oZ) return FZ.current = oZ, void(null === (ZZ = kZ.current) || void 0 === ZZ || null === (fZ = ZZ.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === fZ || fZ.focus());
        const QZ = UZ.current;
        if (QZ && FZ.current) {
          const ZZ = TZ.current;
          null !== ZZ && (QZ.scrollTop = ZZ);
          const fZ = QZ.querySelector(`[data-store-item="${FZ.current}"]`);
          if (fZ) {
            const aZ = fZ.getBoundingClientRect(),
              sZ = QZ.getBoundingClientRect();
            fZ.focus({
              preventScroll: null !== ZZ && aZ.bottom > sZ.top && aZ.top < sZ.bottom
            })
          }
          FZ.current = null
        }
      }), [oZ, sZ]), (0, aZ.useEffect)((() => {
        MZ(null)
      }), [IZ.query, oZ]), (0, aZ.useEffect)((() => {
        if (!XZ) return;
        const ZZ = setTimeout((() => {
          dZ(null)
        }), 8e3);
        return () => {
          clearTimeout(ZZ)
        }
      }), [XZ]);
      const Zf = yZ.superRankInfo,
        ff = yZ.getOwnedCosmeticPacks(),
        Qf = (0, HI.r)(IZ.query),
        af = (0, HI.h)({
          mode: Qf,
          playerKnown: gZ,
          superRankInfo: Zf,
          soldTierId: (0, VQ.u)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: ff,
          packs: LI.r,
          recipient: IZ.recipient
        }),
        sf = yZ.isLoggedIn();
      (0, aZ.useEffect)((() => {
        if (!sf || !sZ) return;
        const ZZ = (0, xK.g)(yZ),
          fZ = (0, Ia.I)((fZ => !0 !== fZ.newPlayerDeal && !ZZ.includes(fZ.item))),
          QZ = fZ && (0, HI.n)(fZ, LI.r);
        fZ && QZ && ((0, iZ.reportAnalyticsClick)({
          id: "store.login_resume",
          value: fZ.item
        }), (0, Ia.t)(QZ))
      }), [sf, sZ]);
      const Gf = sZ && "gift" === Qf,
        yf = (0, aZ.useRef)(Gf);
      yf.current = Gf;
      const rf = "none" !== IZ.recipient.status,
        Nf = (0, aZ.useRef)(!1);
      (0, aZ.useEffect)((() => {
        Gf ? rf && !Nf.current && (Nf.current = !0, async function(ZZ) {
          var fZ;
          if ("gift" === (null === (fZ = (0, fv.g)()) || void 0 === fZ ? void 0 : fZ.show)) return void av(fv.c);
          const QZ = await (0, RQ.getPremiumCurrencyWallet)();
          null !== QZ && QZ.ungiftable > 0 && ZZ() && av(QZ)
        }((() => yf.current))) : Nf.current = !1
      }), [Gf, rf]);
      const gf = "self" === Qf,
        If = DK(sZ, sZ && gf && "board" === qZ.kind),
        Cf = (0, nQ.jsx)(yv, {
          show: sZ,
          onHomepage: JZ,
          onPackPage: "pack" === qZ.kind
        });
      if (!sZ || !rZ) return VZ && DZ(!1), (0, nQ.jsx)(nQ.Fragment, {
        children: Cf
      });
      const Kf = vZ > CZ,
        vf = Kf && CZ <= 700,
        uf = !vf && vZ <= 420,
        qf = "gift" === Qf ? (0, HI.j)(IZ.recipient) : null,
        zf = null !== SZ,
        hf = "gift" === Qf ? {
          name: qf,
          cosmetics: IZ.recipientCosmetics,
          gift: !0
        } : {
          name: gZ && yZ.getPlayerName() || null,
          cosmetics: yZ.getPlayerCosmetics(),
          gift: !1
        };

      function of(ZZ, fZ) {
        (0, iZ.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${fZ?"gift":"self"}:${ZZ}`
        }), fZ && (IZ.recordGift(fZ.name, ZZ), nf(fZ))
      }

      function nf(ZZ) {
        (0, PI.j)({
          name: ZZ.name,
          cosmetics: ZZ.cosmetics
        }), hZ(sv), dZ((fZ => {
          var QZ;
          return {
            name: ZZ.name,
            seq: (null !== (QZ = null === fZ || void 0 === fZ ? void 0 : fZ.seq) && void 0 !== QZ ? QZ : 0) + 1
          }
        }))
      }
      async function Jf(ZZ) {
        var fZ, QZ;
        if (RZ.current) return;
        MZ(null), tZ(null);
        const aZ = "gift" === Qf ? {
          name: (0, HI.j)(IZ.recipient),
          cosmetics: IZ.recipientCosmetics
        } : null;
        if (aZ && !aZ.name) return void wZ();
        const sZ = "superRank" === ZZ ? (0, VQ.u)(Date.now()).id : (0, eI.c)(ZZ),
          GZ = (0, Ia.j)();
        RZ.current = !0;
        const pZ = "superRank" !== ZZ || (0, XI.b)();
        if (!0 !== pZ) {
          LZ(ZZ);
          const fZ = mZ.current,
            QZ = await pZ;
          if (LZ(null), !QZ || mZ.current !== fZ) return void(RZ.current = !1)
        }
        const yZ = await (0, tI.f)(sZ, null !== (fZ = null === aZ || void 0 === aZ ? void 0 : aZ.name) && void 0 !== fZ ? fZ : null, SQ.i, GZ);
        if (RZ.current = !1, !yZ) return;
        LZ(ZZ);
        const rZ = await RQ.premiumCurrencyWalletStore.purchase(sZ, null !== (QZ = null === aZ || void 0 === aZ ? void 0 : aZ.name) && void 0 !== QZ ? QZ : null, yZ, GZ);
        if (LZ(null), rZ) return rZ === MI.d.rankTierNotSold && (0, sa.e)(sZ), void MZ(rZ);
        of(ZZ, aZ), aZ ? (0, iI.f)(yZ) : (0, oK.e)(sZ)
      }
      const bf = Aa()("Store", {
        StoreGift: "gift" === Qf,
        StorePortrait: vf,
        StoreCompact: uf
      });
      let Af = null;
      if ("pack" === qZ.kind) {
        const ZZ = qZ.pack,
          fZ = af.packs.find((fZ => fZ.pack === ZZ)),
          QZ = "error" === IZ.recipient.status ? IZ.recipient.error : null,
          aZ = null !== eZ && void 0 !== eZ ? eZ : QZ;
        Af = (0, nQ.jsx)(IQ.e, {
          ref: kZ,
          className: "CosmeticShopContainer",
          clearFoot: !0,
          children: (0, nQ.jsx)(EI.b, {
            pack: ZZ,
            onBack: () => {
              hZ(sv)
            },
            onPurchased: () => {
              of(ZZ, null)
            },
            giftCta: fZ && (0, nQ.jsx)(wI.h, {
              state: "gift" === Qf ? fZ.state : "needsRecipient",
              item: ZZ,
              price: (Wf = ZZ, "superRank" === Wf ? (0, VQ.u)(Date.now()).price : (0, eI.e)(Wf)),
              busy: zf,
              onAct: () => {
                Jf(ZZ)
              },
              onNeedRecipient: () => {
                YZ.current ? YZ.current.focus() : OZ.current ? OZ.current.open() : (hZ(sv), wZ())
              },
              highlight: EZ === ZZ
            }),
            giftNote: aZ && pZ(aZ),
            recipientInput: (0, nQ.jsx)(xI, {
              giftRecipient: IZ,
              selfName: gZ ? yZ.getPlayerName() : "",
              inputRef: YZ,
              pickerRef: OZ
            }),
            onBuyForYourself: IZ.clear,
            ownedPacks: ff,
            startAsGift: "gift" === Qf,
            highlightCta: EZ === ZZ
          }, ZZ)
        })
      }
      var Wf;
      "superRank" === qZ.kind && null !== af.superRank && (Af = (0, nQ.jsx)(IQ.e, {
        ref: kZ,
        className: Aa()(bf, "StoreDetailView"),
        clearFoot: !0,
        children: (0, nQ.jsx)(qK, {
          state: af.superRank.state,
          daysLeft: af.superRankDaysLeft,
          wearer: hf,
          mode: Qf,
          giftName: qf,
          busy: zf,
          highlight: "superRank" === EZ,
          purchaseError: eZ,
          onBack: () => {
            hZ(sv)
          },
          onChooseRecipient: () => {
            hZ(sv), wZ()
          },
          onAct: () => {
            Jf("superRank")
          }
        })
      }));
      const Sf = null === Af;
      if (Sf && !VZ && DZ(!0), !Sf && !VZ) return (0, nQ.jsxs)(nQ.Fragment, {
        children: [Cf, Af]
      });
      const Lf = (0, nQ.jsx)(TI.e, {
        selfName: gZ ? yZ.getPlayerName() : "",
        giftRecipient: IZ,
        suggestionsVersion: null !== (fZ = null === XZ || void 0 === XZ ? void 0 : XZ.seq) && void 0 !== fZ ? fZ : 0,
        pulseSignal: Sf ? bZ : 0,
        focusedSignalRef: WZ,
        disabled: zf || !gZ,
        self: cZ ? "menu" : "radio",
        onAskForName: wZ
      });
      return (0, nQ.jsxs)(nQ.Fragment, {
        children: [Cf, Af, (0, nQ.jsx)(IQ.e, {
          className: bf,
          style: Sf ? void 0 : Gv,
          children: (0, nQ.jsxs)("div", {
            ref: UZ,
            className: "StoreScroller",
            onScroll: ZZ => {
              Sf && (TZ.current = ZZ.currentTarget.scrollTop)
            },
            children: [(Kf || uZ) && Lf, !Kf && !uZ && Sf && (0, nQ.jsx)(gQ.e, {
              children: (0, nQ.jsx)("div", {
                className: Aa()("StoreBarControls", {
                  StoreCompact: uf
                }),
                children: Lf
              })
            }), XZ && (0, nQ.jsxs)(Sa.d, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              onClick: () => {
                dZ(null)
              },
              children: [(0, nQ.jsx)(dI.c, {
                showSignal: XZ.seq
              }), HI.d, " ", pZ("store:giftSent", {
                name: XZ.name
              })]
            }, XZ.seq), !XZ && eZ && (0, nQ.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: pZ(eZ)
            }), gf && If.claimFailed, (0, nQ.jsx)(yK, {
              layout: af,
              hidden: !Sf,
              mountAtOnce: null !== FZ.current,
              bundleGift: "gift" === Qf ? {
                recipientName: qf,
                lookingUp: "pending" === IZ.recipient.status,
                busy: zf,
                onNeedRecipient: wZ,
                onSent: ZZ => {
                  (0, iZ.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), nf({
                    name: ZZ,
                    cosmetics: IZ.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, HI.w)(Zf),
              busy: zf,
              highlightItem: EZ,
              onOpen: function(ZZ) {
                (0, iZ.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: ZZ
                }), hZ((0, Ia.f)(ZZ))
              },
              onAct: Jf,
              onNeedRecipient: wZ,
              dailyDropTile: gf && If.tile,
              rankWearer: hf,
              portrait: vf,
              memberCoresShown: "self" === Qf && JZ,
              dealPackCount: null !== (QZ = null === jZ || void 0 === jZ ? void 0 : jZ.packs.length) && void 0 !== QZ ? QZ : 0,
              dealBanner: "self" === Qf && null !== jZ && (0, nQ.jsx)(Zv, {
                view: jZ,
                highlight: EZ,
                scrollSignal: HZ,
                onScrolledIntoView: () => {
                  PZ(0)
                }
              })
            }), If.reveal]
          })
        })]
      })
    }));
    var Nv = QZ(13270),
      gv = QZ(6137),
      Iv = QZ(3153),
      Cv = QZ(5354),
      Kv = QZ(1794),
      vv = QZ(5816),
      uv = QZ(6073),
      qv = QZ(5978);

    function zv(ZZ) {
      let {
        children: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, NZ.J)();
      return (0, nQ.jsxs)(uv.e, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, nQ.jsx)(qv.i, {
          label: (0, nQ.jsxs)(nQ.Fragment, {
            children: [(0, nQ.jsx)(KQ.d, {
              name: "user-group"
            }), " ", QZ("socialBar:party")]
          })
        }), (0, nQ.jsx)(vv.e, {}), fZ]
      })
    }
    var hv = QZ(5966),
      ov = QZ(5824),
      nv = QZ(5999),
      Jv = QZ(6069),
      cv = QZ(6022),
      bv = QZ(5846),
      Av = QZ(4489),
      Wv = QZ(3108),
      Sv = QZ(3205),
      Lv = QZ(2707),
      ev = QZ(5954),
      Mv = QZ(5948),
      Xv = QZ(3268),
      dv = QZ(1276);

    function Ev(ZZ) {
      qa.e.removeFriendFromState(ZZ)
    }

    function tv(ZZ) {
      let {
        friends: fZ,
        loading: QZ,
        followsLeader: aZ,
        showHiddenLocationWarning: sZ
      } = ZZ;
      const {
        t: pZ
      } = (0, NZ.J)(), {
        userContext: yZ
      } = (0, GZ.d)();
      return (0, nQ.jsxs)(uv.e, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, nQ.jsx)(qv.i, {
          label: (0, nQ.jsxs)(nQ.Fragment, {
            children: [(0, nQ.jsx)(KQ.d, {
              name: Lv.b
            }), " ", pZ("socialBar:friends")]
          }),
          meta: (0, nQ.jsxs)(nQ.Fragment, {
            children: [(0, nQ.jsx)(qv.e, {
              count: fZ.length
            }), fZ.length >= (0, OQ.b)(yZ.getPlayerRanks()) && (0, nQ.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: pZ("socialBar:limitReached")
            })]
          })
        }), sZ && (0, nQ.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, nQ.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, nQ.jsx)(KQ.d, {
              name: "info-circle"
            })
          }), (0, nQ.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: pZ("socialBar:locationIsHidden")
          })]
        }), QZ && (0, nQ.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, nQ.jsx)(qQ.d, {})
        }), !QZ && 0 === fZ.length && (0, nQ.jsx)(Jv.c, {
          icon: "user-plus",
          children: pZ("socialBar:noFriends")
        }), !QZ && fZ.length > 0 && (0, nQ.jsx)("div", {
          className: "PlayerRows",
          children: (0, nQ.jsx)(hr.e, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [fZ],
            observerRoot: "SocialMenu",
            rootMargin: "300% 0px 300% 0px",
            settleScrolls: !0,
            widenAfterPaint: !0,
            children: fZ.map(((ZZ, QZ) => (0, nQ.jsx)(ov.e, {
              playerSocialPreview: ZZ,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: Ev,
              zIndex: fZ.length - QZ,
              children: (0, nQ.jsx)(ov.b, {
                friend: ZZ,
                followsLeader: aZ,
                analyticsSurface: "social_menu"
              })
            }, `${ZZ.name}_${ZZ.isError}`)))
          })
        })]
      })
    }
    var iv = QZ(5931);

    function Hv(ZZ) {
      let {
        show: fZ
      } = ZZ;
      return fZ ? (0, nQ.jsx)(Pv, {}) : null
    }

    function Pv() {
      const {
        t: ZZ
      } = (0, NZ.J)(), {
        followsLeader: fZ,
        partyInformation: QZ
      } = (0, Iv.p)(), {
        loading: sZ,
        friends: GZ,
        requests: pZ,
        invites: yZ,
        sameNetwork: rZ
      } = (0, qa.k)(), {
        hideSocialLocationFrom: gZ
      } = (0, KZ.p)(["hideSocialLocationFrom"]), IZ = dv.g && (0, OQ.l)(gZ), [CZ, vZ] = (0, aZ.useState)(Xv.k);
      (0, aZ.useEffect)((() => {
        (0, Xv.c)()
      }), []);
      const uZ = (0, Cv.c)(),
        qZ = pZ.map((ZZ => ZZ.name)),
        {
          state: zZ,
          recentRequesters: hZ
        } = (0, bv.k)(),
        oZ = new Map([...("loaded" === zZ.status ? zZ.recentPlayers : []).map((ZZ => [ZZ.preview.name, ZZ])), ...hZ.map((ZZ => [ZZ.name, ZZ]))]);
      return (0, nQ.jsx)(IQ.e, {
        children: (0, nQ.jsx)("div", {
          className: "SocialMenu",
          ref: uZ,
          children: (0, nQ.jsxs)("div", {
            className: "SocialMenuColumns",
            children: [(0, nQ.jsxs)("div", {
              className: "SocialMenuSide",
              children: [(0, nQ.jsx)(zv, {
                children: !(0, iv.e)() && (0, nQ.jsx)(hv.e, {
                  title: ZZ("socialBar:inviteFriendsToParty"),
                  players: (0, hv.l)(GZ, QZ),
                  areFriends: !0,
                  surface: "party_box",
                  shownBeforeMore: 3
                })
              }), (0, nQ.jsxs)(uv.e, {
                className: "SocialMenuBox SocialMenuAddFriend",
                children: [(0, nQ.jsx)(qv.i, {
                  label: (0, nQ.jsxs)(nQ.Fragment, {
                    children: [(0, nQ.jsx)(KQ.d, {
                      name: "user-plus"
                    }), " ", ZZ("socialBar:addFriend")]
                  })
                }), (0, nQ.jsx)(Mv.b, {
                  analyticsValue: "social_menu"
                }), (0, nQ.jsx)(ev.c, {
                  surface: "social_menu",
                  prefetchOnMount: !0
                })]
              }), yZ.length > 0 && (0, nQ.jsxs)(uv.e, {
                className: "SocialMenuBox SocialMenuInvites",
                children: [(0, nQ.jsx)(qv.i, {
                  label: (0, nQ.jsxs)(nQ.Fragment, {
                    children: [(0, nQ.jsx)(KQ.d, {
                      name: "bell"
                    }), " ", ZZ("socialBar:invites")]
                  }),
                  meta: (0, nQ.jsx)(qv.e, {
                    count: yZ.length
                  })
                }), yZ.map((fZ => (0, nQ.jsxs)("div", {
                  className: "SocialMenuInvite",
                  children: [(0, nQ.jsx)("div", {
                    className: "SocialMenuInviteIcon",
                    children: (0, nQ.jsx)(Av.e, {
                      invite: fZ
                    })
                  }), (0, nQ.jsx)("div", {
                    className: "SocialMenuInviteText",
                    children: (0, nQ.jsx)(Av.g, {
                      invite: fZ
                    })
                  }), (0, nQ.jsx)(CQ.k, {
                    className: "SocialMenuInviteJoin SmallTextLight",
                    onClick: () => {
                      (0, Wv.i)(fZ)
                    },
                    analyticsClick: (0, Wv.l)(fZ, !0, "social_menu"),
                    children: "playRequest" === fZ.destination.kind ? ZZ("general:accept") : ZZ("general:join")
                  }), (0, nQ.jsx)(Kv.h, {
                    tooltipInner: (0, nQ.jsx)(nQ.Fragment, {
                      children: ZZ("general:decline")
                    }),
                    delayShow: 0,
                    children: (0, nQ.jsx)(CQ.g, {
                      className: "SocialMenuInviteDecline",
                      padDefaultFocus: "invite" === (null === CZ || void 0 === CZ ? void 0 : CZ.kind) && CZ.inviteId === fZ.id,
                      onClick: () => {
                        qa.e.declineInvite(fZ.id)
                      },
                      analyticsClick: (0, Wv.l)(fZ, !1, "social_menu"),
                      children: (0, nQ.jsx)(KQ.d, {
                        name: "xmark"
                      })
                    })
                  })]
                }, fZ.id)))]
              }), (0, nQ.jsxs)(uv.e, {
                className: "SocialMenuBox SocialMenuRequests",
                children: [(0, nQ.jsx)(qv.i, {
                  label: (0, nQ.jsxs)(nQ.Fragment, {
                    children: [(0, nQ.jsx)(KQ.d, {
                      name: Lv.f
                    }), " ", ZZ("socialBar:requests")]
                  }),
                  meta: (0, nQ.jsxs)(nQ.Fragment, {
                    children: [(0, nQ.jsx)(qv.e, {
                      count: pZ.length
                    }), pZ.length === OQ.p && (0, nQ.jsx)("span", {
                      className: "SocialSectionTitleLimit",
                      children: ZZ("socialBar:limitReached")
                    })]
                  })
                }), sZ && (0, nQ.jsx)("div", {
                  className: "SocialMenuLoading",
                  children: (0, nQ.jsx)(qQ.d, {})
                }), !sZ && 0 === pZ.length && (0, nQ.jsx)(Jv.c, {
                  icon: "user-check",
                  children: ZZ("socialBar:noFriendRequests")
                }), !sZ && pZ.length > 0 && (0, nQ.jsx)("div", {
                  className: "PlayerRows",
                  children: (0, nQ.jsx)(hr.e, {
                    lazyLoadedClassName: "SocialMenuRequestsLazy",
                    observerRoot: "PlayerRows",
                    observerUpdateDeps: [pZ],
                    children: pZ.map(((fZ, QZ) => {
                      const aZ = oZ.get(fZ.name);
                      return (0, nQ.jsxs)(ov.e, {
                        playerSocialPreview: fZ,
                        zIndex: pZ.length - QZ,
                        padDefaultFocus: (0, Xv.g)(CZ, fZ.name, QZ),
                        status: aZ && (0, nQ.jsx)(cv.e, {
                          gameNameWithVariation: aZ.gameNameWithVariation,
                          isPrivateLobby: aZ.isPrivateLobby
                        }),
                        children: [(0, nQ.jsx)(Kv.h, {
                          tooltipInner: (0, nQ.jsx)(nQ.Fragment, {
                            children: ZZ("general:accept")
                          }),
                          delayShow: 0,
                          children: (0, nQ.jsx)(CQ.d, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              vZ((0, Xv.f)(qZ, QZ)), (0, Sv.f)(fZ.name, !0, {
                                source: "social_menu",
                                announceFriend: !1
                              })
                            },
                            analyticsClick: {
                              id: "social.accept_friend_request",
                              value: "social_menu"
                            },
                            children: (0, nQ.jsx)(KQ.d, {
                              name: "check"
                            })
                          })
                        }), (0, nQ.jsx)(Kv.h, {
                          tooltipInner: (0, nQ.jsx)(nQ.Fragment, {
                            children: ZZ("general:decline")
                          }),
                          delayShow: 0,
                          children: (0, nQ.jsx)(CQ.g, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              vZ((0, Xv.f)(qZ, QZ)), (0, Sv.f)(fZ.name, !1, {
                                source: "social_menu"
                              })
                            },
                            analyticsClick: {
                              id: "social.decline_friend_request",
                              value: "social_menu"
                            },
                            children: (0, nQ.jsx)(KQ.d, {
                              name: "xmark"
                            })
                          })
                        })]
                      }, `${fZ.name}_${fZ.isError}`)
                    }))
                  })
                })]
              }), (0, nQ.jsx)(cv.j, {}), dv.g && !sZ && rZ.length > 0 && (0, nQ.jsxs)(uv.e, {
                className: "SocialMenuBox SocialMenuSameNetwork",
                children: [(0, nQ.jsx)(qv.i, {
                  label: (0, nQ.jsxs)(nQ.Fragment, {
                    children: [(0, nQ.jsx)(KQ.d, {
                      name: "wifi"
                    }), " ", ZZ("socialBar:sameNetwork")]
                  }),
                  meta: (0, nQ.jsx)(qv.e, {
                    count: rZ.length
                  })
                }), (0, nQ.jsx)(nv.c, {
                  players: rZ,
                  friends: GZ,
                  followsLeader: fZ
                })]
              })]
            }), (0, nQ.jsx)("div", {
              className: "SocialMenuSide",
              children: (0, nQ.jsx)(tv, {
                friends: GZ,
                loading: sZ,
                followsLeader: fZ,
                showHiddenLocationWarning: IZ
              })
            })]
          })
        })
      })
    }
    var Uv = QZ(5091),
      kv = QZ(3275),
      Vv = QZ(5064),
      Dv = QZ(2023),
      Yv = QZ(5046);
    let Ov = null,
      Fv = 0;
    var Tv = QZ(39965),
      Rv = QZ(1203),
      mv = QZ(5594);

    function lv(ZZ) {
      let {
        count: fZ,
        claiming: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, NZ.J)();
      return 0 === fZ ? null : (0, nQ.jsx)(CQ.k, {
        className: "SeasonPassClaimAllButton",
        loading: QZ,
        onClick: () => {
          Iy.b.claimAll().catch((ZZ => {
            console.error("Failed to claim all season pass rewards", ZZ)
          }))
        },
        children: aZ("seasonPass:claimAll", {
          count: fZ
        })
      })
    }

    function xv(ZZ) {
      let {
        view: fZ,
        claiming: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, NZ.J)(), {
        userContext: sZ
      } = (0, GZ.d)(), {
        config: pZ,
        state: yZ,
        tier: rZ,
        xpIntoTier: gZ,
        xpForNextTier: IZ,
        placeholder: CZ
      } = fZ, KZ = Date.now(), vZ = (0, Vv.u)(fZ, KZ), uZ = rZ >= pZ.tierCount, qZ = !CZ && vZ && !uZ && IZ > 0, zZ = IZ > 0 && !uZ ? Math.min(100, gZ / IZ * 100) : 100, hZ = (0, Vv.l)(fZ, KZ);
      return (0, nQ.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, nQ.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, nQ.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, nQ.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: aZ("seasonPass:titleSeason", {
                season: (0, hC.F)(aZ, yZ.seasonId)
              })
            }), (0, nQ.jsx)(Kv.e, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, nQ.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, nQ.jsx)("li", {
                  children: aZ("seasonPass:infoEarnXp", {
                    xp: Tv.b
                  })
                }), (0, nQ.jsx)("li", {
                  children: aZ("seasonPass:infoTiers", {
                    xp: pZ.xpPerTier,
                    tiers: pZ.tierCount
                  })
                }), (0, nQ.jsx)("li", {
                  children: aZ("seasonPass:infoTracks")
                }), (0, nQ.jsx)("li", {
                  children: aZ("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, nQ.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, nQ.jsx)(KQ.d, {
              name: "hourglass"
            }), " ", vZ ? aZ("seasonPass:endsIn", {
              time: (0, mv.b)((fZ.endsAtMs - KZ) / 6e4)
            }) : (0, hC.b)(fZ.claimEndsAtMs, aZ, KZ)]
          })]
        }), (0, nQ.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, nQ.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, nQ.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: aZ("seasonPass:tier"),
              "aria-label": CZ ? void 0 : `${aZ("seasonPass:tier")} ${rZ}`,
              children: !CZ && rZ
            }), (0, nQ.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": CZ ? void 0 : Math.round(zZ),
              "aria-busy": CZ,
              children: [(0, nQ.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${zZ}%`
                }
              }), (0, nQ.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!CZ && uZ && aZ("seasonPass:passComplete"), qZ && aZ("seasonPass:xpProgress", {
                  xp: gZ,
                  xpForNextTier: IZ
                })]
              })]
            }), qZ && (0, nQ.jsxs)(nQ.Fragment, {
              children: [(0, nQ.jsx)(KQ.d, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, nQ.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: rZ + 1
              })]
            })]
          }), (0, nQ.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [vZ && !uZ && hZ && (0, nQ.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, nQ.jsx)(KQ.d, {
                name: "angles-up"
              }), " ", aZ("seasonPass:xpBoostActive", {
                multiplier: hZ.multiplier,
                time: (0, mv.b)(Math.ceil((hZ.endsAtMs - KZ) / 6e4))
              })]
            }), vZ && !uZ && !hZ && (0, nQ.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: aZ("seasonPass:playToEarn")
            }), sZ.type === Rv.e.ANONYMOUS && (0, nQ.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: aZ("seasonPass:logInToKeep")
            })]
          })]
        }), (0, nQ.jsx)(lv, {
          count: fZ.claimable.length,
          claiming: QZ
        })]
      })
    }
    var wv = QZ(5609),
      jv = QZ(5440),
      Bv = QZ(39969),
      Zu = QZ(39985),
      fu = QZ(39977);

    function Qu(ZZ) {
      let {
        view: fZ
      } = ZZ;
      const {
        t: QZ,
        selectedLanguage: sZ
      } = (0, NZ.J)(), {
        config: GZ,
        state: pZ
      } = fZ, yZ = GZ.tierCount, rZ = (0, Vv.u)(fZ) ? (0, Uv.l)(GZ, pZ.xp, yZ) : null, [gZ, IZ] = (0, aZ.useState)(null), CZ = (0, aZ.useRef)(!0);
      if ((0, aZ.useEffect)((() => (CZ.current = !0, () => {
          CZ.current = !1
        })), []), null === rZ && null === gZ) return null;
      return (0, nQ.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, nQ.jsx)(Kv.h, {
          tooltipInner: (0, nQ.jsx)("div", {
            className: "CircleInfoTooltip",
            children: QZ(pZ.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, nQ.jsx)(CQ.k, {
            loading: null !== gZ,
            onClick: () => {
              null !== rZ && null === gZ && (async ZZ => {
                const fZ = (0, Uv.h)(GZ, {
                  tier: yZ,
                  track: pZ.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, fu.c)(QZ, sZ.code, fZ, yZ, ZZ)) return;
                IZ(ZZ);
                const aZ = await (0, fu.f)(yZ, ZZ);
                CZ.current && IZ(null), null !== aZ && Vs.k.showMessage({
                  translationKey: aZ
                })
              })(rZ)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${yZ}:${rZ}`
            },
            children: (0, nQ.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [QZ("seasonPass:unlockAll"), (0, nQ.jsx)("span", {
                children: "\xb7"
              }), (0, nQ.jsx)(Va.f, {
                amount: null !== rZ && void 0 !== rZ ? rZ : gZ
              })]
            })
          })
        })
      })
    }
    var au = QZ(39988),
      su = QZ(5677),
      Gu = QZ(39635),
      pu = QZ(7593);
    const yu = {
      display: "none"
    };

    function ru(ZZ) {
      const [fZ, QZ] = (0, aZ.useState)({
        show: ZZ,
        key: 0,
        hiddenKeys: []
      });
      fZ.show !== ZZ && QZ(ZZ ? {
        ...fZ,
        show: ZZ
      } : {
        show: ZZ,
        key: fZ.key + 1,
        hiddenKeys: [...fZ.hiddenKeys, fZ.key]
      });
      const sZ = fZ.hiddenKeys.length > 0;
      return (0, aZ.useEffect)((() => {
        if (sZ) return (0, zg.i)((() => {
          QZ((ZZ => ({
            ...ZZ,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: 2e3
        })
      }), [sZ]), ZZ ? {
        keys: [...fZ.hiddenKeys, fZ.key],
        shownKey: fZ.key
      } : {
        keys: fZ.hiddenKeys,
        shownKey: null
      }
    }
    const Nu = {
        left: 1,
        right: 1
      },
      gu = {
        left: 0,
        right: 0
      };

    function Iu(ZZ) {
      var fZ, QZ;
      let {
        view: sZ,
        claimingKeys: pZ,
        hyperWaitingCount: yZ,
        onClaim: rZ,
        hidden: gZ = !1
      } = ZZ;
      const {
        t: IZ
      } = (0, NZ.J)(), CZ = (0, aZ.useRef)(null), KZ = (0, aZ.useRef)(null);
      (0, oC.e)(KZ);
      const {
        config: vZ,
        tier: uZ,
        xpIntoTier: qZ,
        xpForNextTier: zZ,
        state: hZ
      } = sZ, oZ = (0, GZ.d)().userContext.getOwnedCosmeticPacks(), nZ = (0, Vv.u)(sZ), JZ = (0, Zu.j)(hZ.hasHyperRank, nZ), cZ = (0, aZ.useRef)(!1);
      (0, aZ.useLayoutEffect)((() => {
        sZ.placeholder || (cZ.current = !1)
      }), [sZ.placeholder]);
      const bZ = null !== (fZ = null === (QZ = sZ.claimable[0]) || void 0 === QZ ? void 0 : QZ.tier) && void 0 !== fZ ? fZ : Math.min(uZ + 1, vZ.tierCount),
        {
          drawn: AZ,
          allDrawn: WZ,
          show: SZ,
          showAll: LZ
        } = (0, pu.j)(vZ.tierCount, Cu, gZ),
        eZ = (0, aZ.useRef)(null);
      (0, aZ.useLayoutEffect)((() => {
        const ZZ = CZ.current;
        if (!cZ.current) {
          const fZ = ZZ.querySelector(`[data-tier="${bZ}"]`).getBoundingClientRect(),
            QZ = ZZ.getBoundingClientRect();
          ZZ.scrollLeft += fZ.left - QZ.left - .3 * ZZ.clientWidth, ZZ.scrollTop += fZ.top - QZ.top - .3 * ZZ.clientHeight, eZ.current = {
            left: ZZ.scrollLeft,
            top: ZZ.scrollTop
          }
        }
        WZ || SZ((0, pu.c)(ZZ, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [bZ, sZ.placeholder]), (0, aZ.useLayoutEffect)((() => {
        if (WZ) return;
        const ZZ = CZ.current;
        return (0, pu.g)(ZZ, (() => {
          SZ((0, pu.c)(ZZ, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [WZ, SZ]), (0, Gu.d)(CZ, {
        onWheel: () => {
          cZ.current = !0
        }
      });
      const MZ = (0, su.c)(),
        XZ = zZ > 0 ? qZ / zZ : 1;
      return (0, nQ.jsxs)("div", {
        className: Aa()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !hZ.hasHyperRank
        }),
        style: gZ ? yu : void 0,
        children: [(0, nQ.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, nQ.jsxs)("div", {
            className: Aa()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !hZ.hasHyperRank || JZ
            }),
            ref: KZ,
            children: [(0, nQ.jsx)(jv.d, {
              track: "hyper",
              name: IZ("seasonPass:hyperTrack"),
              locked: !hZ.hasHyperRank
            }), (0, nQ.jsx)(Zu.c, {
              waitingCount: yZ,
              hasHyperRank: hZ.hasHyperRank,
              accruing: nZ
            })]
          }), (0, nQ.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, nQ.jsx)(jv.d, {
              track: "free",
              name: IZ("seasonPass:freeTrack")
            })
          })]
        }), (0, nQ.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: CZ,
          ...MZ,
          onPointerDown: ZZ => {
            cZ.current = !0, MZ.onPointerDown(ZZ)
          },
          onScroll: ZZ => {
            const fZ = eZ.current,
              {
                scrollLeft: QZ,
                scrollTop: aZ
              } = ZZ.currentTarget;
            WZ || (null === fZ || void 0 === fZ ? void 0 : fZ.left) === QZ && fZ.top === aZ || LZ()
          },
          children: (0, nQ.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [vZ.tiers.map((ZZ => {
              const fZ = ZZ.tier,
                QZ = function(ZZ, fZ, QZ) {
                  if (ZZ <= fZ) return "reached";
                  return QZ && ZZ === fZ + 1 ? "earning" : "locked"
                }(fZ, uZ, nZ),
                aZ = "earning" === QZ,
                GZ = fZ === vZ.tierCount,
                yZ = function(ZZ, fZ, QZ, aZ, sZ) {
                  const GZ = Math.max(0, Math.min(1, sZ));
                  if (ZZ < fZ) return Nu;
                  const pZ = aZ && fZ < QZ;
                  return ZZ === fZ ? pZ ? {
                    left: 1,
                    right: Math.min(1, 2 * GZ)
                  } : Nu : pZ && ZZ === fZ + 1 ? {
                    left: 0 === fZ ? GZ : Math.max(0, 2 * GZ - 1),
                    right: 0
                  } : gu
                }(fZ, uZ, vZ.tierCount, nZ, XZ);
              return (0, nQ.jsx)(Ku, {
                tierRewards: ZZ,
                final: GZ,
                drawTiles: GZ || fZ >= AZ.from && fZ <= AZ.to,
                nodeState: QZ,
                roadFillLeft: yZ.left,
                roadFillRight: yZ.right,
                progress: aZ ? XZ : 0,
                freeState: sZ.tileState({
                  tier: fZ,
                  track: "free"
                }),
                hyperState: sZ.tileState({
                  tier: fZ,
                  track: "hyper"
                }),
                freeClaiming: pZ.has((0, Vv.z)({
                  tier: fZ,
                  track: "free"
                })),
                hyperClaiming: pZ.has((0, Vv.z)({
                  tier: fZ,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, hC.g)(vZ, {
                  tier: fZ,
                  track: "free"
                }, oZ),
                hyperOwnedSuperGems: (0, hC.g)(vZ, {
                  tier: fZ,
                  track: "hyper"
                }, oZ),
                hasHyperRank: hZ.hasHyperRank,
                onClaim: rZ
              }, fZ)
            })), !sZ.placeholder && (0, nQ.jsx)(Qu, {
              view: sZ
            })]
          })
        })]
      })
    }
    const Cu = 2;
    const Ku = (0, aZ.memo)((function(ZZ) {
      let {
        tierRewards: fZ,
        final: QZ,
        drawTiles: aZ,
        nodeState: sZ,
        roadFillLeft: GZ,
        roadFillRight: pZ,
        progress: yZ,
        freeState: rZ,
        hyperState: NZ,
        freeClaiming: gZ,
        hyperClaiming: IZ,
        freeOwnedSuperGems: CZ,
        hyperOwnedSuperGems: KZ,
        hasHyperRank: vZ,
        onClaim: uZ
      } = ZZ;
      const {
        tier: qZ
      } = fZ;
      return (0, nQ.jsxs)("div", {
        className: Aa()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: QZ
        }),
        "data-tier": qZ,
        children: [(0, nQ.jsx)(qu, {
          tier: qZ,
          track: "hyper",
          reward: aZ ? fZ.hyper : null,
          tileState: NZ,
          claiming: IZ,
          ownedSuperGems: KZ,
          hyperMark: uu(vZ, NZ),
          final: QZ,
          onClaim: uZ
        }), (0, nQ.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, nQ.jsx)(vu, {
            side: "left",
            fill: GZ
          }), (0, nQ.jsx)(vu, {
            side: "right",
            fill: pZ
          }), (0, nQ.jsx)(au.c, {
            tier: qZ,
            state: sZ,
            progress: yZ
          })]
        }), (0, nQ.jsx)(qu, {
          tier: qZ,
          track: "free",
          reward: aZ ? fZ.free : null,
          tileState: rZ,
          claiming: gZ,
          ownedSuperGems: CZ,
          hyperMark: null,
          final: QZ,
          onClaim: uZ
        })]
      })
    }));

    function vu(ZZ) {
      let {
        side: fZ,
        fill: QZ
      } = ZZ;
      return (0, nQ.jsx)("span", {
        className: Aa()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === fZ,
          SeasonPassTrackRoadRight: "right" === fZ,
          SeasonPassTrackRoadFilled: QZ >= 1
        }),
        children: QZ > 0 && QZ < 1 && (0, nQ.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": QZ
          }
        })
      })
    }

    function uu(ZZ, fZ) {
      return ZZ ? null : "claimed" === fZ ? "bolt" : "padlock"
    }

    function qu(ZZ) {
      let {
        tier: fZ,
        track: QZ,
        reward: aZ,
        tileState: sZ,
        claiming: GZ,
        ownedSuperGems: pZ,
        hyperMark: yZ,
        final: rZ,
        onClaim: gZ
      } = ZZ;
      const {
        t: IZ
      } = (0, NZ.J)();
      return aZ ? (0, nQ.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${QZ}`,
        children: (0, nQ.jsx)(wv.h, {
          reward: aZ,
          tileState: sZ,
          track: QZ,
          size: "large",
          onClaim: () => {
            gZ({
              tier: fZ,
              track: QZ
            })
          },
          claiming: GZ,
          hyperMark: yZ,
          ownedSuperGems: pZ,
          onPreview: () => {
            (0, Bv.m)(aZ, {
              tier: fZ,
              track: QZ
            })
          },
          children: rZ && (0, nQ.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: IZ("seasonPass:finalReward")
          })
        })
      }) : (0, nQ.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${QZ}`
      })
    }
    var zu = QZ(5100),
      hu = (QZ(39993), QZ(7571)),
      ou = QZ(5396);

    function nu(ZZ, fZ) {
      return null === ZZ ? {
        name: fZ("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : Ju(ZZ)
    }

    function Ju(ZZ) {
      var fZ;
      return {
        name: null !== (fZ = LI.e[ZZ].displayName) && void 0 !== fZ ? fZ : ZZ,
        previewUrl: (0, ou.b)(ZZ)
      }
    }

    function cu(ZZ) {
      let {
        className: fZ,
        onBeforeOpen: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, NZ.J)();
      return (0, Ka.usePurchasesAllowed)() ? (0, nQ.jsxs)(CQ.k, {
        className: fZ,
        onClick: () => {
          null === QZ || void 0 === QZ || QZ(), (0, Ia.t)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, nQ.jsx)(KQ.d, {
          name: "gift"
        }), " ", aZ("store:sendGift")]
      }) : null
    }

    function bu(ZZ, fZ, QZ) {
      let aZ = null;
      return null !== QZ && (aZ = QZ.unlocked[fZ] ? 0 : ZZ.superGems - QZ.superGems), {
        pack: ZZ.pack,
        earnedBy: (0, nQ.jsx)(Va.f, {
          amount: ZZ.superGems
        }),
        toGo: aZ
      }
    }

    function Au(ZZ, fZ) {
      (0, Bv.i)((0, nQ.jsx)(Wu, {
        prize: ZZ,
        accruing: fZ
      }))
    }

    function Wu(ZZ) {
      let {
        prize: {
          pack: fZ,
          earnedBy: QZ,
          toGo: sZ,
          topPlaces: GZ
        },
        accruing: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, NZ.J)(), rZ = null !== (0, Iy.d)() && pZ, gZ = nu(fZ, yZ), IZ = (0, aZ.useMemo)((() => null === fZ ? null : (0, hC.k)(fZ)), [fZ]), CZ = function(ZZ, fZ, QZ) {
        if (null === fZ) return null;
        if (0 === fZ) return ZZ("seasonPass:giftingUnlocked");
        return QZ ? ZZ("seasonPass:giftingPreviewLocked", {
          superGems: fZ.toLocaleString()
        }) : ZZ("seasonPass:seasonOver")
      }(yZ, sZ, rZ);
      return (0, nQ.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, nQ.jsx)(RK.d, {
          children: gZ.name
        }), (0, nQ.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, nQ.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: QZ
          }), (0, nQ.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, nQ.jsx)(KQ.d, {
              name: "gift"
            }), yZ("seasonPass:giftingTab")]
          })]
        }), (0, nQ.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== IZ && (0, nQ.jsx)(Bv.c, {
            outfit: IZ
          }), null === IZ && (0, nQ.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, nQ.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== gZ.previewUrl && (0, nQ.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: gZ.previewUrl,
                alt: "",
                draggable: !1
              }), null === gZ.previewUrl && (0, nQ.jsx)(KQ.d, {
                name: "crown"
              })]
            })
          })]
        }), null === fZ && (0, nQ.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: yZ(rZ ? "seasonPass:giftingUltraCharacterText" : "seasonPass:giftingUltraCharacterOverText")
        }), null !== fZ && void 0 !== GZ && (0, nQ.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, nQ.jsx)(bC.c, {
            tier: LI.e[fZ].tier
          }), yZ(rZ ? "seasonPass:giftingTopPrizeText" : "seasonPass:giftingTopPrizeOverText", {
            places: GZ
          })]
        }), null !== CZ && (0, nQ.jsxs)("div", {
          className: Aa()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === sZ
          }),
          children: [(0, nQ.jsx)(KQ.d, {
            name: 0 === sZ ? "check" : "lock"
          }), CZ]
        }), 0 !== sZ && rZ && (0, nQ.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, nQ.jsx)(cu, {
            onBeforeOpen: Bv.e
          })
        })]
      })
    }
    var Su = QZ(5779);

    function Lu(ZZ) {
      let {
        config: fZ,
        own: QZ,
        accruing: aZ,
        endsAtMs: sZ
      } = ZZ;
      const {
        t: GZ,
        selectedLanguage: pZ
      } = (0, NZ.J)(), yZ = (0, Ka.usePurchasesAllowed)(), rZ = (0, Su.e)(aZ && yZ), gZ = sZ + 1743e5;
      let IZ = GZ("seasonPass:giftingExplainerText");
      if (!aZ && (0, Yv.x)() < gZ + 21e5) {
        const ZZ = (0, NZ.i)(pZ.code, "seasonPass:giftingOverResultsText", gZ, {
          day: "numeric",
          month: "short"
        });
        IZ = GZ("seasonPass:giftingOverResultsText", {
          date: ZZ
        })
      } else aZ || (IZ = GZ("seasonPass:giftingOverText"));
      return (0, nQ.jsxs)(Sa.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, nQ.jsxs)("div", {
          children: [(0, nQ.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, nQ.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: GZ("seasonPass:giftingExplainerTitle")
            }), (0, nQ.jsx)(Kv.e, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, nQ.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, nQ.jsx)("li", {
                  children: GZ(aZ ? "seasonPass:giftingUltraCharacterText" : "seasonPass:giftingUltraCharacterOverText")
                }), (0, nQ.jsx)("li", {
                  children: GZ("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, nQ.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: IZ
          })]
        }), (0, nQ.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [fZ.tiers.map(((ZZ, fZ) => (0, nQ.jsx)(eu, {
            prize: bu(ZZ, fZ, QZ),
            accruing: aZ
          }, ZZ.pack))), (0, nQ.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), fZ.topPacks.map(((ZZ, fZ) => {
            let {
              pack: sZ,
              places: pZ
            } = ZZ;
            return (0, nQ.jsx)(eu, {
              prize: {
                pack: sZ,
                earnedBy: GZ("seasonPass:giftingTopPlaces", {
                  places: pZ
                }),
                toGo: null !== QZ && void 0 !== QZ && QZ.topPacksOwned[fZ] ? 0 : null,
                topPlaces: pZ
              },
              accruing: aZ
            }, sZ)
          })), (0, nQ.jsx)(eu, {
            prize: {
              pack: null,
              earnedBy: GZ("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: aZ
          })]
        }), aZ && (0, nQ.jsx)(cu, {
          className: "SeasonGiftingExplainerCta"
        }), rZ && (0, nQ.jsx)(Su.c, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function eu(ZZ) {
      let {
        prize: fZ,
        accruing: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, NZ.J)(), sZ = nu(fZ.pack, aZ);
      return (0, nQ.jsxs)("button", {
        type: "button",
        className: Aa()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === fZ.pack
        }),
        onClick: () => {
          Au(fZ, QZ)
        },
        children: [(0, nQ.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== sZ.previewUrl && (0, nQ.jsx)("img", {
            src: sZ.previewUrl,
            alt: "",
            draggable: !1
          }), null === sZ.previewUrl && (0, nQ.jsx)(KQ.d, {
            name: "crown"
          })]
        }), (0, nQ.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: sZ.name
        }), (0, nQ.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: fZ.earnedBy
        })]
      })
    }
    QZ(39997);
    var Mu = QZ(4528),
      Xu = QZ(5089),
      du = QZ(5331);

    function Eu(ZZ) {
      var fZ, QZ;
      let {
        leaderboard: aZ,
        config: sZ,
        accruing: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, NZ.J)(), rZ = (0, hu.f)(aZ), gZ = (0, ou.b)((0, Mu.h)(sZ).pack), {
        userContext: IZ
      } = (0, GZ.d)(), CZ = (0, Mu.p)(sZ.tiers, aZ.own.superGems, IZ.playerHasRank("developer"), !0 === aZ.totalsForAll) ? aZ.own.superGems : null, KZ = sZ.tiers.length, vZ = void 0 !== aZ.around && aZ.around.length > 0 ? aZ.around : null, uZ = null !== vZ && vZ[0].rank > (null !== (fZ = null === (QZ = aZ.entries.at(-1)) || void 0 === QZ ? void 0 : QZ.rank) && void 0 !== fZ ? fZ : 0) + 1;
      return (0, nQ.jsxs)(Sa.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, nQ.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: yZ("seasonPass:giftingLeaderboard")
        }), 0 === aZ.entries.length && (0, nQ.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: yZ(pZ ? "seasonPass:giftingEmpty" : "seasonPass:seasonOver")
        }), aZ.entries.length > 0 && (0, nQ.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: aZ.entries.map((ZZ => (0, nQ.jsx)(tu, {
            entry: ZZ,
            totalsForAll: !0 === aZ.totalsForAll,
            config: sZ,
            accruing: pZ,
            topPackUrl: gZ,
            lastTier: KZ
          }, ZZ.player.name)))
        }), null !== vZ && (0, nQ.jsxs)("div", {
          className: Aa()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === aZ.totalsForAll
          }),
          children: [uZ && (0, nQ.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, nQ.jsx)(KQ.d, {
              name: "ellipsis"
            })
          }), (0, nQ.jsx)("ol", {
            className: Aa()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !uZ
            }),
            role: "list",
            children: vZ.map((ZZ => (0, nQ.jsx)(tu, {
              entry: ZZ,
              totalsForAll: !0 === aZ.totalsForAll,
              config: sZ,
              accruing: pZ,
              topPackUrl: gZ,
              lastTier: KZ
            }, ZZ.player.name)))
          })]
        }), null === vZ && null !== rZ && (0, nQ.jsxs)("div", {
          className: Aa()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === aZ.totalsForAll
          }),
          children: ["number" === typeof rZ && (0, nQ.jsxs)(nQ.Fragment, {
            children: [(0, nQ.jsx)("span", {
              className: "SeasonGiftingRank",
              children: rZ.toLocaleString()
            }), (0, nQ.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: yZ("seasonPass:giftingYou")
            })]
          }), "unnumbered" === rZ && (0, nQ.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: yZ("seasonPass:giftingYou")
          }), "unranked" === rZ && (0, nQ.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: yZ("seasonPass:giftingNotRanked", {
              places: Xu.c.toLocaleString()
            })
          }), (0, nQ.jsx)(Pu, {
            superGems: CZ,
            lastTier: KZ
          })]
        })]
      })
    }

    function tu(ZZ) {
      let {
        entry: fZ,
        totalsForAll: QZ,
        config: aZ,
        accruing: sZ,
        topPackUrl: GZ,
        lastTier: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, NZ.J)();
      return (0, nQ.jsxs)("li", {
        className: Aa()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: fZ.isOwn,
          SeasonGiftingRowTop: null !== fZ.topPlace
        }),
        children: [(0, nQ.jsx)("span", {
          className: "SeasonGiftingRank",
          children: fZ.rank.toLocaleString()
        }), (0, nQ.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, nQ.jsx)(du.h, {
            playerSocialPreview: {
              ...fZ.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), QZ && (0, nQ.jsx)(Hu, {
          topPlace: fZ.topPlace,
          config: aZ,
          accruing: sZ
        }), !QZ && (0, nQ.jsxs)(nQ.Fragment, {
          children: [1 === fZ.topPlace && (0, nQ.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: yZ("seasonPass:giftingWinsCharacter"),
            "aria-label": yZ("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, nQ.jsx)(KQ.d, {
              name: "crown"
            })
          }), null !== fZ.topPlace && null !== GZ && (0, nQ.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: GZ,
            alt: yZ("seasonPass:giftingWinsCape"),
            title: yZ("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, nQ.jsx)(Pu, {
          superGems: fZ.superGems,
          lastTier: pZ
        })]
      })
    }
    const iu = {
      seasonGifting1GiftBot: "robot"
    };

    function Hu(ZZ) {
      let {
        topPlace: fZ,
        config: QZ,
        accruing: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, NZ.J)(), pZ = (0, GZ.d)().userContext.getOwnedCosmeticPacks();
      if (null === fZ) return null;
      const yZ = [];
      1 === fZ && yZ.push({
        key: "ultra",
        name: sZ("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: sZ("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const rZ = [...QZ.topPacks].sort(((ZZ, fZ) => ZZ.places - fZ.places));
      for (const {
          pack: GZ,
          places: NZ
        }
        of rZ)
        if (fZ <= NZ) {
          var gZ;
          const ZZ = Ju(GZ);
          yZ.push({
            key: GZ,
            name: ZZ.name,
            previewUrl: ZZ.previewUrl,
            icon: null !== (gZ = iu[GZ]) && void 0 !== gZ ? gZ : null,
            prize: {
              pack: GZ,
              earnedBy: sZ("seasonPass:giftingTopPlaces", {
                places: NZ
              }),
              toGo: pZ.includes(GZ) ? 0 : null,
              topPlaces: NZ
            }
          })
        } return (0, nQ.jsx)(nQ.Fragment, {
        children: yZ.map((ZZ => {
          let {
            key: fZ,
            name: QZ,
            previewUrl: sZ,
            icon: GZ,
            prize: pZ
          } = ZZ;
          return (0, nQ.jsxs)("button", {
            type: "button",
            className: Aa()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === GZ
            }),
            title: QZ,
            "aria-label": QZ,
            onClick: () => {
              Au(pZ, aZ)
            },
            children: [null !== GZ && (0, nQ.jsx)(KQ.d, {
              name: GZ
            }), null === GZ && null !== sZ && (0, nQ.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: sZ,
              alt: "",
              draggable: !1
            })]
          }, fZ)
        }))
      })
    }

    function Pu(ZZ) {
      let {
        superGems: fZ,
        lastTier: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, NZ.J)();
      return null === fZ ? (0, nQ.jsx)(Kv.e, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: aZ("seasonPass:giftingTotalsHidden", {
          tier: QZ
        })
      }) : (0, nQ.jsx)(Va.f, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: fZ
      })
    }

    function Uu(ZZ) {
      var fZ, QZ;
      let {
        config: sZ,
        own: GZ,
        accruing: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, NZ.J)(), rZ = null !== (fZ = null === GZ || void 0 === GZ ? void 0 : GZ.superGems) && void 0 !== fZ ? fZ : 0, gZ = null !== (QZ = null === GZ || void 0 === GZ ? void 0 : GZ.unlocked) && void 0 !== QZ ? QZ : [], IZ = sZ.tiers[sZ.tiers.length - 1], CZ = null !== GZ && gZ.every(Boolean), KZ = Math.min((0, Mu.e)(sZ.tiers, rZ), sZ.tiers.length - 1);
      return (0, nQ.jsxs)(Sa.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, nQ.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, nQ.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: yZ("seasonPass:giftingYourGifts")
          }), CZ && pZ && (0, nQ.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: yZ("seasonPass:giftingAllUnlocked")
          }), !pZ && (0, nQ.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: yZ("seasonPass:seasonOver")
          })]
        }), null !== GZ && (0, nQ.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": yZ("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": IZ.superGems,
          "aria-valuenow": Math.min(rZ, IZ.superGems),
          "aria-valuetext": yZ("seasonPass:giftingTotalA11y", {
            superGems: rZ.toLocaleString()
          })
        }), (0, nQ.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: sZ.tiers.map(((ZZ, fZ) => {
            const QZ = Ju(ZZ.pack),
              NZ = (0, hu.c)(sZ.tiers, fZ, rZ);
            return (0, nQ.jsxs)(aZ.Fragment, {
              children: [(0, nQ.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, nQ.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * NZ + "%"
                  }
                }), null !== GZ && fZ === KZ && (0, nQ.jsx)(Sa.d, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": NZ
                  },
                  children: (0, nQ.jsx)(Va.f, {
                    amount: rZ
                  })
                })]
              }), (0, nQ.jsxs)("button", {
                type: "button",
                className: Aa()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: gZ[fZ]
                }),
                onClick: () => {
                  Au(bu(ZZ, fZ, GZ), pZ)
                },
                children: [(0, nQ.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, nQ.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: yZ("seasonPass:previewTier", {
                      tier: fZ + 1
                    })
                  }), null !== QZ.previewUrl && (0, nQ.jsx)("img", {
                    src: QZ.previewUrl,
                    alt: "",
                    draggable: !1
                  }), gZ[fZ] && (0, nQ.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: yZ("seasonPass:giftingUnlocked"),
                    children: (0, nQ.jsx)(KQ.d, {
                      name: "check"
                    })
                  })]
                }), (0, nQ.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: QZ.name
                }), (0, nQ.jsx)(Va.f, {
                  className: "SeasonGiftingRoadAmount",
                  amount: ZZ.superGems
                })]
              })]
            }, ZZ.pack)
          }))
        })]
      })
    }

    function ku(ZZ) {
      let {
        message: fZ,
        onRetry: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, NZ.J)();
      return (0, nQ.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, nQ.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: fZ
        }), (0, nQ.jsx)(CQ.d, {
          className: "SeasonPassScreenRetry",
          onClick: QZ,
          children: aZ("seasonPass:retry")
        })]
      })
    }
    var Vu = QZ(7574);

    function Du(ZZ) {
      let {
        seasonId: fZ,
        config: QZ,
        accruing: aZ,
        endsAtMs: sZ
      } = ZZ;
      const {
        t: pZ
      } = (0, NZ.J)(), {
        state: yZ,
        retry: rZ
      } = (0, Vu.c)(fZ, !0), gZ = (0, GZ.d)().userContext.getOwnedCosmeticPacks(), IZ = "loaded" === yZ.status ? {
        superGems: yZ.leaderboard.own.superGems,
        unlocked: (0, hu.g)(QZ.tiers, yZ.leaderboard.own.superGems, gZ),
        topPacksOwned: QZ.topPacks.map((ZZ => {
          let {
            pack: fZ
          } = ZZ;
          return gZ.includes(fZ)
        }))
      } : null;
      return (0, nQ.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, nQ.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === yZ.status && (0, nQ.jsxs)(nQ.Fragment, {
            children: [(0, nQ.jsx)(Uu, {
              config: QZ,
              own: null,
              accruing: aZ
            }), (0, nQ.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, nQ.jsx)(qQ.d, {})
            })]
          }), "error" === yZ.status && (0, nQ.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, nQ.jsx)(ku, {
              message: pZ("seasonPass:errorLoadGifting"),
              onRetry: rZ
            })
          }), "loaded" === yZ.status && null !== IZ && (0, nQ.jsxs)(nQ.Fragment, {
            children: [(0, nQ.jsx)(Uu, {
              config: QZ,
              own: IZ,
              accruing: aZ
            }), (0, nQ.jsx)(Eu, {
              leaderboard: yZ.leaderboard,
              config: QZ,
              accruing: aZ
            })]
          })]
        }), (0, nQ.jsx)(Lu, {
          config: QZ,
          own: IZ,
          accruing: aZ,
          endsAtMs: sZ
        })]
      })
    }
    var Yu = QZ(10958);

    function Ou(ZZ) {
      let {
        show: fZ
      } = ZZ;
      const {
        keys: QZ,
        shownKey: aZ
      } = ru(fZ);
      return (0, nQ.jsx)(nQ.Fragment, {
        children: QZ.map((ZZ => (0, nQ.jsx)(Fu, {
          show: ZZ === aZ
        }, ZZ)))
      })
    }

    function Fu(ZZ) {
      let {
        show: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, NZ.J)(), sZ = (0, Iy.k)();
      (0, aZ.useEffect)((() => fZ ? Bv.e : void 0), [fZ]);
      const [pZ, yZ] = (0, kv.f)(fZ, (ZZ => {
        (0, iZ.reportAnalyticsClick)({
          id: "season_pass.open",
          value: ZZ
        })
      })), {
        userContext: rZ
      } = (0, GZ.d)(), gZ = "loaded" === sZ.status ? sZ.view : "noSeason" === sZ.status ? null : function(ZZ) {
        var fZ;
        let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const aZ = (0, Yv.x)(QZ),
          sZ = (0, Dv.g)(aZ);
        if (null === sZ) return null;
        if ((null === (fZ = Ov) || void 0 === fZ ? void 0 : fZ.config) !== sZ || Ov.state.hasHyperRank !== ZZ || Fv !== (0, Yv.e)()) {
          Fv = (0, Yv.e)();
          const fZ = {
            seasonId: sZ.seasonId,
            seasonNumber: sZ.seasonNumber,
            xp: 0,
            endsInMs: sZ.endsAtMs - aZ,
            claimEndsInMs: sZ.endsAtMs + sZ.claimGraceMs - aZ,
            hasHyperRank: ZZ,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          Ov = {
            ...(0, Vv.g)(sZ, fZ, QZ),
            claimable: [],
            placeholder: !0
          }
        }
        return Ov
      }(rZ.getPlayerRanks().includes("hyper"));
      return (0, nQ.jsxs)(IQ.e, {
        className: "SeasonPassScreen",
        style: fZ ? void 0 : yu,
        bleed: !0,
        children: [null === gZ && "loading" === sZ.status && (0, nQ.jsx)(qQ.d, {}), null === gZ && "error" === sZ.status && (0, nQ.jsx)(Tu, {}), "noSeason" === sZ.status && (0, nQ.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, nQ.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, hC.d)(QZ)
          })
        }), null !== gZ && (0, nQ.jsx)(mu, {
          show: fZ,
          view: gZ,
          claimingKeys: "loaded" === sZ.status ? sZ.claimingKeys : Ru,
          loadFailed: "error" === sZ.status,
          tab: pZ,
          onTabChange: yZ
        })]
      })
    }

    function Tu() {
      const {
        t: ZZ
      } = (0, NZ.J)();
      return (0, nQ.jsx)(ku, {
        message: ZZ("seasonPass:errorLoad"),
        onRetry: () => {
          Iy.b.retry()
        }
      })
    }
    const Ru = new Set;

    function mu(ZZ) {
      let {
        show: fZ,
        view: QZ,
        claimingKeys: sZ,
        loadFailed: GZ,
        tab: pZ,
        onTabChange: yZ
      } = ZZ;
      const {
        t: rZ
      } = (0, NZ.J)(), gZ = QZ.config.gifting, IZ = null !== gZ && "gifting" === pZ, CZ = (0, Vv.j)(QZ), KZ = sZ.size > 0, vZ = (0, zu.z)(), uZ = (0, aZ.useRef)({
        view: QZ,
        itemsEnabled: vZ
      });
      uZ.current = {
        view: QZ,
        itemsEnabled: vZ
      };
      const qZ = (0, aZ.useCallback)((ZZ => {
          const {
            view: fZ,
            itemsEnabled: QZ
          } = uZ.current, aZ = (0, Uv.h)(fZ.config, ZZ);
          null !== aZ && (0, Vv.y)(aZ, fZ, QZ) ? (0, Bv.m)(aZ, ZZ) : function(ZZ) {
            Iy.b.claim(ZZ).catch((ZZ => {
              console.error("Failed to claim season pass reward", ZZ)
            }))
          }(ZZ)
        }), []),
        {
          body: zZ,
          pageTabs: hZ
        } = (0, aZ.useContext)(gQ.f);
      (0, Yu.h)(zZ, fZ && null !== gZ && hZ, (ZZ => {
        yZ(1 === ZZ ? "gifting" : "pass")
      }));
      const {
        keys: oZ,
        shownKey: nZ
      } = ru(!IZ && !GZ);
      return (0, nQ.jsxs)("div", {
        className: Aa()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: IZ,
          SeasonPassScreenPlaceholder: QZ.placeholder
        }),
        children: [(0, nQ.jsx)(xv, {
          view: QZ,
          claiming: KZ
        }), fZ && null !== gZ && !hZ && (0, nQ.jsx)(Wg.d, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: rZ("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: rZ("seasonPass:giftingTab")
          }],
          value: pZ,
          ariaLabel: rZ("seasonPass:title"),
          onChange: yZ,
          swipeable: !0
        }), IZ && (0, nQ.jsx)(Du, {
          seasonId: QZ.state.seasonId,
          config: gZ,
          accruing: (0, Vv.u)(QZ),
          endsAtMs: QZ.config.endsAtMs
        }, QZ.state.seasonId), !IZ && GZ && (0, nQ.jsx)(Tu, {}), oZ.map((ZZ => {
          const GZ = !fZ || ZZ !== nZ;
          return (0, nQ.jsxs)(aZ.Fragment, {
            children: [(0, nQ.jsx)(Iu, {
              view: QZ,
              claimingKeys: sZ,
              hyperWaitingCount: CZ,
              onClaim: qZ,
              hidden: GZ
            }), (0, nQ.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: GZ ? yu : void 0,
              children: [(0, nQ.jsx)(lv, {
                count: QZ.claimable.length,
                claiming: KZ
              }), (0, nQ.jsx)(Zu.c, {
                waitingCount: CZ,
                hasHyperRank: QZ.state.hasHyperRank,
                accruing: (0, Vv.u)(QZ)
              })]
            })]
          }, ZZ)
        }))]
      })
    }
    var lu = QZ(4980);

    function xu() {
      return (0, nQ.jsx)(lu.f, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }
    var wu = QZ(1588);

    function ju(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return QZ => (0, nQ.jsxs)(nQ.Fragment, {
        children: [(0, nQ.jsx)("span", {
          className: QZ,
          children: ZZ
        }), fZ]
      })
    }

    function Bu(ZZ) {
      return (0, uZ.s)((0, uZ.C)(ZZ))
    }

    function Zq() {
      const {
        t: ZZ
      } = (0, NZ.J)(), {
        gameState: fZ
      } = (0, KZ.p)(["gameState"]), QZ = (0, Iy.o)(), aZ = sI(), sZ = !!(0, yZ.i)("canCustomiseChar"), GZ = (0, yI.c)(), pZ = "inGame" === fZ, gZ = ZZ => () => {
        vZ.f.openPage(ZZ)
      }, IZ = [{
        key: Bu(zZ.s.SETTINGS),
        page: zZ.s.SETTINGS,
        seasonPassTab: null,
        icon: "gear",
        title: ZZ("general:settings"),
        name: ju(ZZ("general:settings")),
        open: gZ(zZ.s.SETTINGS),
        Shown: null
      }];
      if (pZ && !sZ || IZ.push({
          key: Bu(zZ.s.CUSTOMISATION),
          page: zZ.s.CUSTOMISATION,
          seasonPassTab: null,
          icon: "shirt",
          title: ZZ("general:customize"),
          name: ju(ZZ("general:customize")),
          open: gZ(zZ.s.CUSTOMISATION),
          Shown: null
        }), rZ.featureFlags.useSocialFeatures && IZ.push({
          key: Bu(zZ.s.SOCIAL),
          page: zZ.s.SOCIAL,
          seasonPassTab: null,
          icon: "user-group",
          title: ZZ("socialBar:social"),
          name: ju(ZZ("socialBar:social"), (0, nQ.jsx)(cI.c, {})),
          open: () => {
            (0, iZ.reportAnalyticsClick)({
              id: "social.open_menu",
              value: "menu_tab"
            }), vZ.f.openPage(zZ.s.SOCIAL)
          },
          Shown: null
        }), QZ) {
        const fZ = null !== QZ.gifting;
        IZ.push({
          key: Bu(zZ.s.SEASON_PASS),
          page: zZ.s.SEASON_PASS,
          seasonPassTab: fZ ? "pass" : null,
          icon: "ticket-perforated",
          title: ZZ("seasonPass:title"),
          name: ju(ZZ("seasonPass:title")),
          open: () => {
            (0, kv.b)("menuTab")
          },
          Shown: null
        }), fZ && IZ.push({
          key: `${Bu(zZ.s.SEASON_PASS)}_gifting`,
          page: zZ.s.SEASON_PASS,
          seasonPassTab: "gifting",
          icon: "gift",
          title: ZZ("seasonPass:giftingTab"),
          name: ju(ZZ("seasonPass:giftingTab")),
          open: () => {
            (0, kv.b)("menuTab", "gifting")
          },
          Shown: null
        })
      }
      if (Eg) {
        const {
          Label: ZZ,
          Shown: fZ
        } = Eg;
        IZ.push({
          key: Bu(zZ.D),
          page: zZ.D,
          seasonPassTab: null,
          icon: "trophy",
          title: null,
          name: fZ => (0, nQ.jsx)(ZZ, {
            nameClassName: fZ
          }),
          open: gZ(zZ.D),
          Shown: fZ
        })
      }
      return aZ.shown && IZ.push({
        key: Bu(zZ.s.COSMETIC_SHOP),
        page: zZ.s.COSMETIC_SHOP,
        seasonPassTab: null,
        icon: "store",
        title: ZZ("store:title"),
        name: ju(ZZ("store:title"), (0, nQ.jsx)(GI, {
          badge: aZ.badge
        })),
        open: gZ(zZ.s.COSMETIC_SHOP),
        Shown: null
      }), GZ && IZ.push({
        key: Bu(zZ.s.LOBBY_LEADERBOARD),
        page: zZ.s.LOBBY_LEADERBOARD,
        seasonPassTab: null,
        icon: pI.l.icon,
        title: ZZ("general:lobby"),
        name: ju(ZZ("general:lobby")),
        open: pI.l.open,
        Shown: null
      }), IZ
    }

    function fq(ZZ) {
      let {
        entry: fZ,
        children: QZ
      } = ZZ;
      const {
        Shown: aZ
      } = fZ;
      return null === aZ ? (0, nQ.jsx)(nQ.Fragment, {
        children: QZ
      }) : (0, nQ.jsx)(aZ, {
        children: QZ
      })
    }

    function Qq(ZZ, fZ, QZ) {
      return ZZ.page === fZ && (null === ZZ.seasonPassTab || ZZ.seasonPassTab === QZ)
    }
    var aq = QZ(1415);
    const sq = ["full", "named", "compact", "icons"];

    function Gq(ZZ) {
      var fZ;
      let {
        entry: QZ,
        open: aZ,
        joined: sZ,
        inGame: GZ
      } = ZZ;
      const pZ = {
          ...GZ ? {
            role: "button"
          } : (0, CQ.db)({
            focusOnClick: !1
          }),
          ...wu.e
        },
        yZ = (0, HN.f)((ZZ => {
          (0, CQ.$)(ZZ.currentTarget), aZ || QZ.open()
        }), "pointerup");
      return (0, nQ.jsxs)("div", {
        ...pZ,
        ...(0, iZ.getAnalyticsClickAttributes)({
          id: "menu.page_tab",
          value: QZ.key
        }, aZ),
        onPointerDown: ZZ => {
          pZ.onPointerDown(ZZ), yZ.onPointerDown(ZZ)
        },
        onPointerUp: ZZ => {
          pZ.onPointerUp(ZZ), yZ.onPointerUp(ZZ)
        },
        onClick: yZ.onClick,
        title: null !== (fZ = QZ.title) && void 0 !== fZ ? fZ : void 0,
        "aria-current": aZ ? "page" : void 0,
        "data-pad-tab": !0,
        "data-pad-selected": aZ ? "true" : void 0,
        className: Aa()("MenuPageTab", {
          MenuPageTabOpen: aZ,
          MenuPageTabJoined: sZ
        }),
        children: [(0, nQ.jsx)(KQ.d, {
          name: QZ.icon,
          fixedWidth: !0
        }), QZ.name("MenuPageTabName")]
      })
    }

    function pq(ZZ) {
      let {
        page: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, NZ.J)(), {
        gameState: sZ
      } = (0, KZ.p)(["gameState"]), GZ = Zq(), pZ = (0, kv.j)(), [yZ, rZ] = (0, aZ.useState)(null), [gZ, IZ] = (0, aZ.useState)(null);
      ! function(ZZ, fZ) {
        (0, aZ.useLayoutEffect)((() => {
          if (!ZZ || !fZ) return;
          const QZ = ZZ.parentElement,
            aZ = () => fZ.offsetWidth <= ZZ.clientWidth + 1,
            sZ = new ResizeObserver((() => {
              var ZZ;
              if ((0, aq.r)(window.innerWidth, window.innerHeight)) return void(QZ.dataset.pageTabs = "dropdown");
              let fZ = sq.indexOf(null !== (ZZ = QZ.dataset.pageTabs) && void 0 !== ZZ ? ZZ : "");
              if (-1 === fZ && (fZ = void 0 === QZ.dataset.pageTabs ? 0 : sq.length - 1, QZ.dataset.pageTabs = sq[fZ]), aZ()) {
                for (; fZ > 0; fZ--)
                  if (QZ.dataset.pageTabs = sq[fZ - 1], !aZ()) return void(QZ.dataset.pageTabs = sq[fZ])
              } else {
                for (fZ++; fZ < sq.length; fZ++)
                  if (QZ.dataset.pageTabs = sq[fZ], aZ()) return;
                QZ.dataset.pageTabs = "dropdown"
              }
            }));
          sZ.observe(QZ), sZ.observe(ZZ), sZ.observe(fZ);
          for (const fZ of QZ.children)
            if (fZ !== ZZ) {
              sZ.observe(fZ);
              for (const ZZ of fZ.children) sZ.observe(ZZ)
            } return () => {
            sZ.disconnect(), delete QZ.dataset.pageTabs
          }
        }), [ZZ, fZ])
      }(yZ, gZ);
      const CZ = "inGame" === sZ;
      return (0, nQ.jsx)("div", {
        ref: rZ,
        className: "MenuPageTabs",
        children: (0, nQ.jsx)("div", {
          ref: IZ,
          className: "MenuPageTabsRow",
          role: "group",
          "aria-label": QZ("settingsMenu:menuPages"),
          "data-pad-tabs": "1",
          children: GZ.map(((ZZ, QZ) => (0, nQ.jsx)(fq, {
            entry: ZZ,
            children: (0, nQ.jsx)(Gq, {
              entry: ZZ,
              open: Qq(ZZ, fZ, pZ),
              joined: QZ > 0 && GZ[QZ - 1].page === ZZ.page,
              inGame: CZ
            })
          }, ZZ.key)))
        })
      })
    }
    var yq = QZ(2126);

    function rq(ZZ) {
      let {
        entryKey: fZ,
        onCount: QZ
      } = ZZ;
      return (0, aZ.useEffect)((() => (QZ(fZ, 1), () => {
        QZ(fZ, -1)
      })), [fZ, QZ]), null
    }

    function Nq(ZZ) {
      let {
        entry: fZ,
        onTouchPick: QZ
      } = ZZ;
      const aZ = (0, HN.f)((() => {
        QZ(fZ)
      }), "pointerup");
      return (0, nQ.jsxs)("div", {
        ...wu.e,
        onPointerDown: ZZ => {
          wu.e.onPointerDown(ZZ), aZ.onPointerDown(ZZ)
        },
        onPointerUp: ZZ => {
          wu.e.onPointerUp(ZZ), aZ.onPointerUp(ZZ)
        },
        className: "MenuPageTabsDropdownRow",
        children: [(0, nQ.jsx)(KQ.d, {
          name: fZ.icon,
          fixedWidth: !0
        }), fZ.name("MenuPageTabsDropdownRowName")]
      })
    }

    function gq(ZZ) {
      var fZ, QZ;
      let {
        page: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, NZ.J)(), {
        gameState: pZ
      } = (0, KZ.p)(["gameState"]), yZ = Zq(), rZ = (0, kv.j)(), gZ = (0, aZ.useRef)(null), [IZ, CZ] = (0, aZ.useState)((() => new Map)), vZ = (0, aZ.useCallback)(((ZZ, fZ) => {
        CZ((QZ => {
          var aZ;
          return new Map(QZ).set(ZZ, (null !== (aZ = QZ.get(ZZ)) && void 0 !== aZ ? aZ : 0) + fZ)
        }))
      }), []);
      (0, aZ.useEffect)((() => {
        const ZZ = gZ.current;
        return (0, yq.c)((() => (0, yq.s)() && (0, zs.g)(ZZ)))
      }), []), (0, aZ.useEffect)((() => {
        const ZZ = gZ.current,
          fZ = new ResizeObserver((fZ => {
            let [QZ] = fZ;
            0 === QZ.contentRect.height && (0, zs.g)(ZZ)
          }));
        return fZ.observe(ZZ), () => {
          fZ.disconnect()
        }
      }), []);
      const uZ = yZ.filter((ZZ => null !== ZZ.Shown)),
        qZ = yZ.filter((ZZ => {
          var fZ;
          return null === ZZ.Shown || (null !== (fZ = IZ.get(ZZ.key)) && void 0 !== fZ ? fZ : 0) > 0
        })),
        zZ = yZ.find((ZZ => Qq(ZZ, sZ, rZ))),
        hZ = ZZ => {
          ZZ !== zZ && ((0, iZ.reportAnalyticsClick)({
            id: "menu.page_tab",
            value: ZZ.key
          }), ZZ.open())
        },
        oZ = ZZ => {
          (0, zs.g)(gZ.current), hZ(ZZ)
        };
      return (0, nQ.jsxs)("div", {
        ref: gZ,
        className: "MenuPageTabsDropdown",
        onPointerDownCapture: ZZ => {
          (0, CQ.$)(ZZ.currentTarget)
        },
        children: [uZ.map((ZZ => (0, nQ.jsx)(fq, {
          entry: ZZ,
          children: (0, nQ.jsx)(rq, {
            entryKey: ZZ.key,
            onCount: vZ
          })
        }, ZZ.key))), (0, nQ.jsx)(zs.c, {
          options: qZ.map((ZZ => ({
            value: ZZ.key,
            label: (0, nQ.jsx)(Nq, {
              entry: ZZ,
              onTouchPick: oZ
            })
          }))),
          value: null !== (fZ = null === zZ || void 0 === zZ ? void 0 : zZ.key) && void 0 !== fZ ? fZ : "",
          label: (0, nQ.jsxs)(nQ.Fragment, {
            children: [(0, nQ.jsx)(KQ.d, {
              name: null !== (QZ = null === zZ || void 0 === zZ ? void 0 : zZ.icon) && void 0 !== QZ ? QZ : "layer-group",
              fixedWidth: !0
            }), (0, nQ.jsxs)("span", {
              className: "MenuPageTabsDropdownCurrent",
              children: [null === zZ || void 0 === zZ ? void 0 : zZ.name("MenuPageTabsDropdownName"), void 0 === zZ && (0, nQ.jsx)("span", {
                className: "MenuPageTabsDropdownName",
                children: GZ("settingsMenu:menuPages")
              })]
            })]
          }),
          keyboard: "inGame" !== pZ,
          controlClassName: "MenuPageTabsDropdownControl",
          menuClassName: "MenuPageTabsDropdownMenu",
          onChange: ZZ => {
            const fZ = qZ.find((fZ => fZ.key === ZZ.value));
            hZ(fZ)
          }
        })]
      })
    }
    var Iq = QZ(40005),
      Cq = QZ(4414),
      Kq = QZ(40012),
      vq = QZ(40020),
      uq = QZ(6337),
      qq = QZ(40028),
      zq = QZ(1383);
    const hq = (0, aZ.lazy)((() => Promise.all([QZ.e(147), QZ.e(267), QZ.e(268), QZ.e(149)]).then((() => QZ(43019))).then((ZZ => ({
      default: ZZ.CodeEditor
    })))));

    function oq() {
      vZ.f.openPage(zZ.s.WORLD_CODE)
    }

    function nq() {
      null === vZ.f.topDialog() ? vZ.f.close() : vZ.f.closePage(zZ.s.WORLD_CODE)
    }
    const Jq = (0, aZ.memo)((function(ZZ) {
        let {
          show: fZ
        } = ZZ;
        const {
          gameState: QZ
        } = (0, KZ.p)(["gameState"]);
        return "inGame" === QZ && (0, nQ.jsx)(aZ.Suspense, {
          fallback: null,
          children: (0, nQ.jsx)(hq, {
            show: fZ,
            onOpen: oq,
            onClose: nq,
            isLobbyCode: !0
          })
        })
      })),
      cq = (0, Xg.b)() ? (0, aZ.lazy)((() => Promise.all([QZ.e(316), QZ.e(310), QZ.e(314), QZ.e(318), QZ.e(349), QZ.e(350)]).then((() => QZ(45105))))) : null,
      bq = (0, aZ.memo)((function() {
        const {
          t: ZZ
        } = (0, NZ.J)(), {
          gameState: fZ,
          crosshairGameView: QZ,
          everythingMenuOverLoadingScreen: pZ,
          worldPanelHud: yZ
        } = (0, KZ.p)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), gZ = (0, Iq.d)("legacyNavigationBar"), IZ = (0, vZ.p)(), CZ = (0, zq.d)(IZ), qZ = (0, uZ.y)(CZ), hZ = (0, uZ.p)(CZ), nZ = (0, uZ.o)(IZ), JZ = (0, uZ.h)(IZ), cZ = "inGame" === fZ, {
          userContext: bZ
        } = (0, GZ.d)(), AZ = (0, Ka.usePurchasesAllowed)(), [WZ, SZ] = (0, aZ.useState)(null), LZ = (0, aZ.useRef)(null), eZ = (0, uZ.m)(IZ, zZ.s.CUSTOMISATION);
        (0, aZ.useEffect)((() => {
          eZ && (0, iZ.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, Cq.d)()
          })
        }), [eZ]), (0, aZ.useEffect)((() => {
          !JZ && KZ.e.get("everythingMenuOverLoadingScreen") && KZ.e.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [JZ]);
        const MZ = qZ === zZ.s.SHOP,
          XZ = (0, aZ.useRef)(null),
          dZ = (0, aZ.useCallback)((() => null !== XZ.current && (0, Nv.f)(XZ.current)), []);
        (0, aZ.useEffect)((() => vZ.f.registerStepBack(dZ)), [dZ]);
        const EZ = JZ && !QZ && null === (0, uZ.I)(IZ),
          tZ = !(0, rZ.isMobileApp)() && (0, uq.i)() && (0, hy.e)(bZ.getPlayerRanks()),
          HZ = tZ && EZ && qZ !== zZ.s.COSMETIC_SHOP && qZ !== zZ.s.WORLD_CODE,
          PZ = !cZ,
          UZ = EZ && PZ;
        let kZ = PZ || qZ === zZ.D ? "1" : "0.85";
        null !== yZ && (kZ = "0"), (0, aZ.useLayoutEffect)((() => {
          if (UZ) return KZ.e.set({
            menuCoversPage: !0
          }), () => {
            KZ.e.set({
              menuCoversPage: !1
            })
          }
        }), [UZ]), (0, vq.b)("EverythingMenuShown", EZ), (0, vq.b)("EverythingMenuCoversPage", UZ);
        const VZ = (0, aZ.useRef)(null),
          DZ = EZ && cZ;
        (0, Kq.f)(VZ, DZ && hZ, ".PauseMenuLeave", "leave"), (0, Kq.f)(VZ, DZ, ".EverythingMenuBody", "menu");
        const YZ = null !== qZ && !MZ,
          OZ = YZ && qZ !== zZ.s.WORLD_CODE && gZ,
          [FZ, TZ] = (0, aZ.useState)(null),
          [RZ, mZ] = (0, aZ.useState)(null),
          lZ = (0, aZ.useMemo)((() => ({
            page: FZ,
            tabs: RZ,
            body: XZ,
            pageTabs: OZ
          })), [FZ, RZ, OZ]),
          [xZ, wZ] = (0, aZ.useState)(0),
          jZ = xZ > 0;
        (0, Kq.f)(VZ, DZ && YZ, jZ ? ".MenuPageLeaveOnTabs" : ".MenuPageLeaveInBar", "pageLeave");
        const BZ = (0, nQ.jsx)("div", {
            className: "EverythingMenuBarTabs",
            ref: mZ
          }),
          Zf = (0, nQ.jsx)("div", {
            className: Aa()("EverythingMenuCloseButtonClickZone", {
              EverythingMenuCloseButtonInSlot: null !== WZ,
              EverythingMenuCloseButtonInBar: YZ
            }),
            onClick: () => {
              vZ.f.closeTop()
            },
            children: (0, nQ.jsx)(CQ.h, {
              className: "EverythingMenuCloseButton",
              padBack: null === WZ
            })
          });
        return (0, nQ.jsx)(uy.b, {
          showing: JZ,
          globallyUniqueKey: Af.c,
          alwaysMountChildren: !0,
          keepsMovement: MZ,
          doGameplayStartStopOnShow: cZ && qZ !== zZ.s.WORLD_CODE,
          children: (0, nQ.jsx)(zy.e, {
            className: Aa()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: pZ,
              EverythingMenuWorldTouchControl: "touchControls" === yZ
            }),
            show: EZ,
            children: (0, nQ.jsx)(qy.e, {
              close: () => {
                vZ.f.back()
              },
              escDoesExit: qZ !== zZ.s.WORLD_CODE,
              togglePointerLock: !1,
              closeClassnameList: null !== WZ ? sg : void 0,
              closeOnPressBackground: pg,
              children: (0, nQ.jsxs)("div", {
                className: Aa()("EverythingMenu", {
                  EverythingMenuWithBar: YZ && !jZ,
                  EverythingMenuWithAd: HZ
                }),
                ref: VZ,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": kZ
                },
                children: [(null !== qZ && !YZ || hZ && !cZ) && null === WZ && Zf, null !== qZ && null !== WZ && (0, sZ.createPortal)(Zf, WZ), (0, nQ.jsx)("div", {
                  ref: XZ,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  "data-pad-tab-panel": !0,
                  children: (0, nQ.jsx)(gQ.f.Provider, {
                    value: lZ,
                    children: (0, nQ.jsxs)(gQ.d.Provider, {
                      value: wZ,
                      children: [(nZ || cZ) && (0, nQ.jsx)(WI, {
                        open: nZ,
                        show: hZ
                      }), (0, nQ.jsx)(Gy, {
                        show: qZ === zZ.s.SETTINGS
                      }), (0, nQ.jsx)(vy, {
                        show: qZ === zZ.s.CUSTOMISATION
                      }), (0, nQ.jsx)(LN.Provider, {
                        value: SZ,
                        children: (0, nQ.jsx)(aZ.Suspense, {
                          fallback: null,
                          children: (0, nQ.jsx)(hg, {
                            show: MZ
                          })
                        })
                      }), (0, nQ.jsx)(eg, {
                        show: qZ === zZ.s.LOBBY_LEADERBOARD
                      }), AZ && (0, nQ.jsx)(rv, {
                        show: qZ === zZ.s.COSMETIC_SHOP
                      }), !AZ && (0, nQ.jsx)(YK, {
                        show: qZ === zZ.s.COSMETIC_SHOP
                      }), (0, nQ.jsx)(Hv, {
                        show: qZ === zZ.s.SOCIAL
                      }), (0, nQ.jsx)(Ou, {
                        show: qZ === zZ.s.SEASON_PASS
                      }), (0, nQ.jsx)(Jq, {
                        show: qZ === zZ.s.WORLD_CODE
                      }), cq && qZ === zZ.D && (0, nQ.jsx)(aZ.Suspense, {
                        fallback: null,
                        children: (0, nQ.jsx)(cq, {})
                      })]
                    })
                  })
                }), YZ && (0, nQ.jsxs)("div", {
                  className: Aa()("EverythingMenuBar", {
                    EverythingMenuBarCornerOnly: jZ,
                    EverythingMenuBarWithPageTabs: OZ
                  }),
                  "data-taps-while-playing": "touchControls" === yZ ? "" : void 0,
                  children: [(0, nQ.jsxs)("div", {
                    className: "EverythingMenuBarStart",
                    children: [!jZ && (0, nQ.jsx)(ig.f, {
                      place: "bar"
                    }), OZ && (0, nQ.jsx)(gq, {
                      page: qZ
                    }), OZ && BZ, (0, nQ.jsx)("div", {
                      className: "EverythingMenuBarPage",
                      ref: TZ
                    })]
                  }), !OZ && BZ, OZ && (0, nQ.jsx)(pq, {
                    page: qZ
                  }), (0, nQ.jsxs)("div", {
                    className: "EverythingMenuBarControls",
                    children: [!cZ && (0, oZ.isDiscordClient)() && (0, nQ.jsx)(CQ.M, {
                      className: "EverythingMenuDiscordExit",
                      onClick: () => {
                        (0, Zs.q)()
                      },
                      children: ZZ("settingsMenu:exitGame")
                    }), AZ && (0, nQ.jsx)(xu, {}), null === WZ && Zf]
                  })]
                }), (0, nQ.jsx)(aZ.Suspense, {
                  fallback: null,
                  children: (0, nQ.jsx)(qq.d, {})
                }), tZ && (0, nQ.jsx)(zy.e, {
                  ref: LZ,
                  className: Aa()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: MZ
                  }),
                  show: HZ,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, nQ.jsx)(gv.d, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: LZ
                    },
                    showing: HZ,
                    verticalAlign: "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  39920: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => NZ,
      h: () => gZ
    });
    const aZ = QZ.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      sZ = QZ.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      GZ = QZ.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      pZ = QZ.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      yZ = QZ.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      rZ = new Map([
        [2100, aZ],
        [5250, GZ],
        [11e3, pZ],
        [22e3, yZ]
      ]);

    function NZ(ZZ) {
      return rZ.get(ZZ)
    }
    const gZ = sZ
  },
  39954: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => uZ,
      f: () => zZ
    });
    QZ(39957);
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(1509),
      yZ = QZ(1581),
      rZ = QZ(1909),
      NZ = QZ(4977),
      gZ = QZ(1829),
      IZ = QZ(4513),
      CZ = QZ(5414),
      KZ = QZ(3289),
      vZ = QZ(1395);

    function uZ(ZZ) {
      let {
        endsAt: fZ,
        className: QZ,
        children: aZ
      } = ZZ;
      return (0, vZ.jsxs)(yZ.d, {
        level: 2,
        as: "span",
        className: GZ()("NewPlayerDealClock", QZ),
        children: [(0, vZ.jsx)(gZ.d, {
          name: "hourglass"
        }), (0, vZ.jsx)(NZ.e, {
          toTime: fZ
        }), aZ]
      })
    }

    function qZ(ZZ) {
      let {
        offered: fZ,
        needsLogin: QZ,
        busy: aZ,
        highlight: sZ,
        lit: NZ,
        onBuy: gZ
      } = ZZ;
      const {
        t: uZ
      } = (0, pZ.J)(), {
        pack: qZ
      } = fZ, zZ = (0, CZ.e)(fZ.package), hZ = uZ("newPlayerDeal:split", {
        usual: qZ.usualGems.toLocaleString(),
        bonus: (qZ.gems - qZ.usualGems).toLocaleString()
      });
      return (0, vZ.jsxs)(yZ.d, {
        level: 2,
        className: GZ()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: sZ
        }),
        children: [(0, vZ.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [NZ && (0, vZ.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, vZ.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, vZ.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, vZ.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, vZ.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, vZ.jsx)("img", {
            src: KZ.e[fZ.tier],
            alt: "",
            draggable: !1
          }), (0, vZ.jsx)(yZ.d, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: uZ("newPlayerDeal:tag")
          })]
        }), (0, vZ.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, vZ.jsx)(IZ.f, {
            className: "NewPlayerDealPackAmount",
            amount: qZ.gems
          }), NZ && (0, vZ.jsx)(yZ.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: hZ
          }), !NZ && (0, vZ.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: hZ
          })]
        }), (0, vZ.jsx)(rZ.k, {
          className: "NewPlayerDealBuy",
          loading: aZ,
          onClick: gZ,
          ariaLabel: uZ("newPlayerDeal:buyLabel", {
            amount: qZ.gems.toLocaleString(),
            price: zZ
          }),
          children: uZ(QZ ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: zZ
          })
        })]
      })
    }

    function zZ(ZZ) {
      let {
        view: fZ,
        needsLogin: QZ,
        busy: sZ,
        highlight: rZ,
        lit: NZ = !1,
        limitBelow: gZ = !0,
        onBuy: IZ
      } = ZZ;
      const {
        t: CZ
      } = (0, pZ.J)();
      return (0, vZ.jsxs)("div", {
        className: GZ()("NewPlayerDealPacks", fZ.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [fZ.packs.map(((ZZ, fZ) => (0, vZ.jsxs)(aZ.Fragment, {
          children: [fZ > 0 && (0, vZ.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, vZ.jsx)("i", {})
          }), (0, vZ.jsx)(qZ, {
            offered: ZZ,
            needsLogin: QZ,
            busy: sZ,
            highlight: rZ === ZZ.pack.packageId,
            lit: NZ,
            onBuy: () => {
              IZ(ZZ)
            }
          })]
        }, ZZ.pack.packageId))), gZ && (0, vZ.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, vZ.jsx)(yZ.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: CZ("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39960: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => LZ,
      e: () => MZ,
      f: () => SZ
    });
    QZ(39957);
    var aZ = QZ(5120),
      sZ = QZ(1937),
      GZ = QZ(5105),
      pZ = QZ(5176),
      yZ = QZ(5261),
      rZ = QZ(5240),
      NZ = QZ(5141),
      gZ = QZ(1509),
      IZ = QZ(1782),
      CZ = QZ(1422),
      KZ = QZ(1909),
      vZ = QZ(1829),
      uZ = QZ(4513),
      qZ = QZ(4988),
      zZ = QZ(5191),
      hZ = QZ(4960),
      oZ = QZ(4966),
      nZ = QZ(4969),
      JZ = QZ(1395);
    const cZ = new yZ.c(NZ.getBillingClient, NZ.addPurchaseRecordListener);

    function bZ(ZZ, fZ) {
      return (null === ZZ || !(0, hZ.t)(ZZ)) && ((0, sZ.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${fZ.pack.packageId}`
      }), null !== ZZ && (0, hZ.z)(ZZ), (0, zZ.n)() || LZ(fZ.pack.gems), !0)
    }
    const AZ = "newPlayerDeal";

    function WZ(ZZ, fZ) {
      const QZ = ZZ.packs[fZ];
      return void 0 === QZ ? null : {
        pkg: QZ.package,
        hostInput: (0, rZ.b)(AZ, null)
      }
    }

    function SZ(ZZ, fZ) {
      const QZ = null === (0, oZ.g)() && !fZ;
      (0, rZ.i)(QZ ? WZ(ZZ, 0) : null), (0, rZ.i)(QZ ? WZ(ZZ, 1) : null)
    }

    function LZ(ZZ) {
      IZ.NotificationProvider.showCustomPopup({
        body: fZ => (0, JZ.jsx)(eZ, {
          gems: ZZ,
          close: fZ
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function eZ(ZZ) {
      let {
        gems: fZ,
        close: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, gZ.J)();
      return (0, JZ.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, JZ.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, JZ.jsx)(vZ.d, {
            name: "circle-check"
          }), (0, JZ.jsx)(uZ.f, {
            amount: fZ
          }), (0, JZ.jsx)("span", {
            children: aZ("newPlayerDeal:added")
          })]
        }), (0, JZ.jsx)(KZ.k, {
          className: "NewPlayerDealAddedOk",
          onClick: QZ,
          children: aZ("general:ok")
        })]
      })
    }

    function MZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: QZ
      } = (0, CZ.d)(), sZ = (ZZ, QZ) => {
        fZ(), (0, GZ.d)(ZZ, QZ, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: yZ,
        notice: rZ,
        buy: gZ
      } = (0, pZ.e)(sZ), IZ = (0, NZ.usePageBillingEligible)(QZ), KZ = (0, oZ.g)(), vZ = null === KZ ? !IZ : KZ.guest && !QZ.isLoggedIn();
      return {
        purchaseUnderWay: yZ,
        notice: rZ,
        needsLogin: vZ,
        buyPack: function(fZ, GZ) {
          (0, hZ.E)("new_player_deal.buy", (0, nZ.d)(fZ.arm, ZZ, GZ.pack.packageId)), null === KZ ? gZ(function(ZZ) {
            return {
              sku: ZZ.pack.packageId,
              tier: ZZ.tier,
              amount: ZZ.pack.gems,
              bonusPercent: 0,
              package: ZZ.package
            }
          }(GZ), null, AZ, {
            followPending: !1
          }).then((ZZ => {
            ! function(ZZ, fZ, QZ) {
              const sZ = (0, hZ.d)(fZ);
              switch (ZZ.kind) {
                case "completed":
                  bZ(sZ, QZ);
                  break;
                case "pending":
                case "blocked":
                  cZ.followForPage(ZZ.intentId, (() => {
                    qZ.premiumCurrencyWalletStore.refresh(), bZ(sZ, QZ)
                  }));
                  break;
                case "unknownPackage":
                  (0, hZ.J)(fZ, null);
                  break;
                case "failed":
                  ZZ.errorKey === aZ.d.newPlayerDealUnavailable && (0, hZ.J)(fZ, null)
              }
            }(ZZ, QZ, GZ)
          })) : vZ ? sZ(GZ.pack.packageId, null) : bZ((0, hZ.d)(QZ), GZ) && (0, zZ.n)() && (0, zZ.v)({
            amount: GZ.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: GZ.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  40028: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => cZ,
      h: () => AZ,
      i: () => bZ
    });
    var aZ = QZ(74),
      sZ = QZ(481),
      GZ = QZ(4573),
      pZ = QZ(1581),
      yZ = QZ(1909),
      rZ = QZ(1829),
      NZ = QZ(1509),
      gZ = QZ(20),
      IZ = QZ(1381),
      CZ = QZ(40033),
      KZ = QZ(10643),
      vZ = QZ(40040);
    const uZ = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function qZ(ZZ, fZ) {
      const QZ = 0 === ZZ.kills ? null : fZ(1 === ZZ.kills && ZZ.finalKill ? "postMatch:potgFinalKill" : uZ[Math.min(ZZ.kills, uZ.length - 1)]);
      if (0 === ZZ.beds) return null !== QZ && void 0 !== QZ ? QZ : "";
      if (null === QZ) return 1 === ZZ.beds ? fZ("postMatch:potgBedBreak") : fZ("postMatch:potgBedBreaks", {
        count: String(ZZ.beds)
      });
      const aZ = 1 === ZZ.beds ? fZ("postMatch:potgBedBreakJoined") : fZ("postMatch:potgBedBreaks", {
        count: String(ZZ.beds)
      });
      return fZ("postMatch:potgKillsAndBeds", {
        kills: QZ,
        beds: aZ
      })
    }
    var zZ = QZ(40045),
      hZ = QZ(1395);
    let oZ = null;
    const nZ = new Set;

    function JZ() {
      const ZZ = bZ(),
        fZ = function() {
          const [ZZ, fZ] = (0, aZ.useState)(oZ);
          return (0, aZ.useEffect)((() => {
            const ZZ = () => {
              fZ(oZ)
            };
            return nZ.add(ZZ), ZZ(), () => {
              nZ.delete(ZZ)
            }
          }), []), ZZ
        }(),
        QZ = (0, zZ.l)(),
        sZ = (0, CZ.e)(),
        {
          isUiHidden: GZ
        } = (0, gZ.p)(["isUiHidden"]);
      return null === ZZ || fZ === ZZ.key || QZ || sZ || GZ ? null : ZZ
    }

    function cZ() {
      const ZZ = JZ(),
        fZ = function() {
          const {
            isTouchScreen: ZZ,
            menuStack: fZ
          } = (0, gZ.p)(["isTouchScreen", "menuStack"]);
          return !ZZ && (0, IZ.h)(fZ) && !(0, IZ.m)(fZ, sZ.s.SHOP) && !(0, IZ.m)(fZ, sZ.s.WORLD_CODE)
        }(),
        {
          crosshairGameView: QZ
        } = (0, gZ.p)(["crosshairGameView"]);
      return null === ZZ || !fZ || QZ ? null : (0, hZ.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, hZ.jsx)(AZ, {
          offer: ZZ,
          close: () => {
            ! function(ZZ) {
              oZ = ZZ;
              for (const fZ of nZ) fZ()
            }(ZZ.key)
          }
        })
      })
    }

    function bZ() {
      const ZZ = (0, GZ.i)("matchReplay");
      return null !== ZZ && (0, KZ.f)(ZZ.key) ? null : ZZ
    }

    function AZ(ZZ) {
      let {
        offer: fZ,
        close: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, NZ.J)();
      return (0, hZ.jsxs)(pZ.d, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== fZ.play && (0, hZ.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, hZ.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: aZ("postMatch:playOfTheGame", {
              name: fZ.play.name
            })
          }), (0, hZ.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: qZ(fZ.play, aZ)
          })]
        }), (0, hZ.jsxs)(yZ.g, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var ZZ, QZ;
            (0, KZ.m)(fZ.key, null !== (ZZ = null === (QZ = fZ.play) || void 0 === QZ ? void 0 : QZ.playerEntityId) && void 0 !== ZZ ? ZZ : null).catch(vZ.g)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, hZ.jsx)(rZ.d, {
            name: "play"
          }), " ", null !== fZ.play ? aZ("postMatch:watch") : aZ("postMatch:watchMatch")]
        }), void 0 !== QZ && (0, hZ.jsx)(yZ.h, {
          className: "MatchReplayCardClose",
          onClick: QZ,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  39498: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => KZ
    });
    var aZ = QZ(74),
      sZ = QZ(1573),
      GZ = QZ(1509),
      pZ = QZ(116),
      yZ = QZ(39506),
      rZ = QZ(1422),
      NZ = QZ(1909),
      gZ = QZ(2253),
      IZ = QZ(1829),
      CZ = QZ(1395);

    function KZ(ZZ) {
      var fZ;
      let {
        onRenamed: QZ,
        passEscape: KZ = !1,
        autoFocus: vZ = !1
      } = ZZ;
      const {
        t: uZ
      } = (0, GZ.J)(), {
        userContext: qZ
      } = (0, rZ.d)(), [zZ, hZ] = (0, aZ.useState)(null !== (fZ = qZ.getPlayerName()) && void 0 !== fZ ? fZ : ""), [oZ, nZ] = (0, aZ.useState)(null), [JZ, cZ] = (0, aZ.useState)(!1), bZ = (0, aZ.useRef)(null), AZ = (0, aZ.useRef)(QZ);
      AZ.current = QZ;
      const WZ = (0, aZ.useRef)(!0);

      function SZ(ZZ) {
        ZZ !== zZ && ((0, sZ.q)(ZZ) ? (ZZ = (0, sZ.u)(ZZ), nZ(uZ("homePage:nameCharacters"))) : nZ(null), bZ.current && (bZ.current.value = ZZ), hZ(ZZ))
      }
      return (0, aZ.useEffect)((() => (WZ.current = !0, () => {
        WZ.current = !1
      })), []), (0, aZ.useEffect)((() => {
        var ZZ;
        hZ(null !== (ZZ = qZ.getPlayerName()) && void 0 !== ZZ ? ZZ : "")
      }), [qZ]), (0, aZ.useEffect)((() => {
        const ZZ = bZ.current;
        vZ && ZZ && (ZZ.focus(), ZZ.setSelectionRange(ZZ.value.length, ZZ.value.length))
      }), []), (0, CZ.jsxs)(CZ.Fragment, {
        children: [(0, CZ.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, CZ.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [pZ.featureFlags.canChangeName && (0, CZ.jsx)(gZ.e, {
              className: "EnterName",
              placeholderText: uZ("homePage:enterName"),
              maxLength: sZ.k,
              defaultValue: zZ,
              onValueChange: ZZ => {
                SZ(ZZ)
              },
              forcedText: JZ || !pZ.featureFlags.canChangeName ? zZ : null,
              blurOnEnter: !0,
              passEscape: KZ,
              domRef: bZ
            }), (0, CZ.jsx)(NZ.d, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                SZ((0, sZ.i)())
              },
              children: (0, CZ.jsx)(IZ.d, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !pZ.featureFlags.canChangeName && (0, CZ.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, sZ.e)(zZ, !pZ.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, CZ.jsx)(NZ.d, {
            className: "ChooseNameButton",
            disabled: JZ || zZ === qZ.getPlayerName(),
            onClick: () => {
              zZ.length < sZ.m ? nZ(uZ("homePage:changeNameMinLengthError", {
                length: sZ.m
              })) : zZ.length > sZ.k ? nZ(uZ("homePage:changeNameMaxLengthError", {
                length: sZ.k
              })) : (cZ(!0), nZ(null), (0, yZ.e)(qZ, zZ).then((ZZ => {
                var fZ;
                "changed" === ZZ.outcome && (null === (fZ = AZ.current) || void 0 === fZ || fZ.call(AZ, ZZ.name));
                WZ.current && (cZ(!1), "taken" === ZZ.outcome ? nZ(uZ("homePage:nameTaken")) : "refused" === ZZ.outcome ? nZ(ZZ.message) : "failed" === ZZ.outcome && nZ(uZ((0, yZ.c)(ZZ.failure))))
              })))
            },
            children: uZ("general:choose")
          })]
        }), oZ && (0, CZ.jsx)("div", {
          className: "ChooseAccNameError",
          children: oZ
        })]
      })
    }
  },
  39825: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => CZ
    });
    var aZ = QZ(1581),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(1937),
      yZ = QZ(1935),
      rZ = QZ(2838),
      NZ = QZ(2593),
      gZ = QZ(1395);

    function IZ(ZZ) {
      return Array.isArray(ZZ) ? ZZ.map((ZZ => "object" === typeof ZZ && "style" in ZZ && ZZ.style ? {
        ...ZZ,
        style: {
          ...ZZ.style,
          colour: void 0,
          color: void 0
        }
      } : ZZ)) : ZZ
    }

    function CZ(ZZ) {
      var fZ, QZ;
      let {
        title: sZ,
        buttonText: CZ,
        onClick: KZ,
        analyticsClick: vZ,
        touchPressOn: uZ,
        compact: qZ = !1
      } = ZZ;
      return (0, gZ.jsxs)(aZ.d, {
        level: 2,
        className: GZ()("ShopHyperOffer", {
          Compact: qZ
        }),
        "data-pad-focusable": !0,
        ...(0, pZ.getAnalyticsClickAttributes)(vZ),
        ...uZ ? (0, yZ.f)(KZ, uZ) : {
          onClick: KZ
        },
        children: [(0, gZ.jsx)(rZ.e, {
          className: "ShopHyperOfferLogo"
        }), (0, gZ.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, gZ.jsx)(NZ.c, {
            text: null !== (fZ = IZ(sZ)) && void 0 !== fZ ? fZ : ""
          })
        }), !qZ && void 0 !== CZ && (0, gZ.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, gZ.jsx)(NZ.c, {
            text: null !== (QZ = IZ(CZ)) && void 0 !== QZ ? QZ : ""
          })
        })]
      })
    }
  },
  39513: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => IZ,
      g: () => gZ
    });
    var aZ = QZ(1509),
      sZ = QZ(116),
      GZ = QZ(7652),
      pZ = QZ(1422),
      yZ = QZ(1909),
      rZ = QZ(1829),
      NZ = QZ(1395);

    function gZ(ZZ) {
      return sZ.featureFlags.useLogin && (null !== ZZ.loggedInInfo || ZZ.isLoggedIn())
    }

    function IZ(ZZ) {
      let {
        className: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, aZ.J)(), {
        userContext: sZ
      } = (0, pZ.d)();
      return gZ(sZ) ? (0, NZ.jsxs)(yZ.M, {
        onClick: () => {
          (0, GZ.g)(sZ.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: sZ.type
        },
        className: fZ,
        children: [(0, NZ.jsx)(rZ.d, {
          name: "right-from-bracket"
        }), QZ("auth:signOut")]
      }) : null
    }
  },
  39516: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => zZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(7544),
      pZ = QZ(1509),
      yZ = QZ(1829),
      rZ = QZ(1909),
      NZ = QZ(1957),
      gZ = QZ(1782),
      IZ = QZ(4748),
      CZ = QZ(1581),
      KZ = QZ(1395);
    const vZ = {
      youtube: {
        icon: "youtube",
        color: "#FF0033",
        name: "YouTube"
      },
      tiktok: {
        icon: "tiktok",
        color: "#0F0F0F",
        name: "TikTok"
      },
      instagram: {
        icon: "instagram",
        color: "#E1306C",
        name: "Instagram"
      },
      twitter: {
        icon: "x-twitter",
        color: "#0F0F0F",
        name: "X"
      },
      twitch: {
        icon: "twitch",
        color: "#9146FF",
        name: "Twitch"
      }
    };

    function uZ(ZZ) {
      let {
        platform: fZ
      } = ZZ;
      const QZ = "youtube" === fZ;
      return (0, KZ.jsxs)("span", {
        className: sZ()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: QZ
        }),
        children: [QZ && (0, KZ.jsx)(IZ.c, {
          variant: "white"
        }), !QZ && (0, KZ.jsx)(yZ.d, {
          name: vZ[fZ].icon,
          kit: "brands"
        })]
      })
    }

    function qZ(ZZ) {
      let {
        platform: fZ,
        link: QZ,
        editable: aZ,
        userContext: sZ,
        onLinksUpdated: IZ
      } = ZZ;
      const {
        t: qZ
      } = (0, pZ.J)(), zZ = vZ[fZ];
      if (!QZ && !aZ) return null;

      function hZ() {
        var ZZ;
        if (!sZ || !IZ) return;
        gZ.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: zZ.name
            }
          },
          prefixText: GZ.s[fZ],
          placeholderText: "playBloxd",
          initialValue: null !== (ZZ = null === QZ || void 0 === QZ ? void 0 : QZ.handle) && void 0 !== ZZ ? ZZ : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: QZ ? "general:remove" : void 0
        }).getResult().then((async ZZ => {
          if ("notificationTornDown" !== ZZ && null !== ZZ) try {
            "submit" === ZZ.type ? await NZ.c.setSocialLink(sZ, fZ, ZZ.value) : await NZ.c.clearSocialLink(sZ, fZ), IZ()
          } catch (QZ) {
            console.error("Failed to update social link", QZ), gZ.NotificationProvider.showAlertPopup({
              title: QZ.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (QZ) {
        const ZZ = `@${QZ.handle}`;
        return (0, KZ.jsxs)(CZ.d, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": zZ.color
          },
          href: QZ.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, KZ.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, KZ.jsx)(uZ, {
              platform: fZ
            }), (0, KZ.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, KZ.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: ZZ
              })
            })]
          }), aZ && (0, KZ.jsx)(CZ.d, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, rZ.db)({
              stopPropagation: !0
            }),
            onClick: ZZ => {
              ZZ.stopPropagation(), ZZ.preventDefault(), hZ()
            },
            children: (0, KZ.jsx)(yZ.d, {
              name: "pen-to-square"
            })
          }), !aZ && (0, KZ.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, KZ.jsx)(yZ.d, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, KZ.jsxs)(CZ.d, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": zZ.color
        },
        ...(0, rZ.db)(),
        onClick: () => {
          hZ()
        },
        children: [(0, KZ.jsx)(uZ, {
          platform: fZ
        }), (0, KZ.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, KZ.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: zZ.name
          }), (0, KZ.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: qZ("homePage:profileSocialLinkAdd")
          })]
        }), (0, KZ.jsx)(CZ.d, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, KZ.jsx)(yZ.d, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function zZ(ZZ) {
      let {
        socialLinks: fZ,
        editable: QZ = !1,
        userContext: aZ,
        onLinksUpdated: sZ
      } = ZZ;
      if (!QZ && 0 === fZ.length) return null;
      const pZ = new Map(fZ.map((ZZ => [ZZ.platform, ZZ]))),
        yZ = QZ ? GZ.o : fZ.map((ZZ => ZZ.platform));
      return (0, KZ.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, KZ.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: yZ.map((ZZ => (0, KZ.jsx)(qZ, {
            platform: ZZ,
            link: pZ.get(ZZ),
            editable: QZ,
            userContext: aZ,
            onLinksUpdated: sZ
          }, ZZ)))
        })
      })
    }
  },
  39911: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ
    });
    var aZ = QZ(1395);

    function sZ(ZZ) {
      let {
        title: fZ
      } = ZZ;
      return (0, aZ.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, aZ.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: fZ
        })
      })
    }
  },
  39471: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      prefetchStoreOffers: () => yZ
    });
    var aZ = QZ(20),
      sZ = QZ(5137),
      GZ = QZ(2346),
      pZ = QZ(10536);

    function yZ(ZZ) {
      let fZ = !1;
      (0, GZ.f)((() => {
        (0, sZ.i)();
        (fZ || void 0 === ZZ ? "landingPage" === aZ.e.get("gameState") : ZZ) && (0, pZ.c)()
      })), fZ = !0
    }
  },
  39856: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(1395);

    function pZ(ZZ) {
      let {
        owned: fZ,
        total: QZ
      } = ZZ;
      return QZ <= 1 ? null : (0, GZ.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: QZ
        }, ((ZZ, QZ) => (0, GZ.jsx)("span", {
          className: sZ()("TierPip", {
            Filled: QZ < fZ
          })
        }, QZ)))
      })
    }
  },
  39792: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => IZ,
      d: () => uZ,
      h: () => qZ
    });
    var aZ = QZ(74),
      sZ = QZ(481),
      GZ = QZ(20),
      pZ = QZ(1381),
      yZ = QZ(4910),
      rZ = QZ(4913),
      NZ = QZ(23);
    let gZ = null;

    function IZ() {
      gZ = null
    }

    function CZ(ZZ) {
      const fZ = ZZ.getOwnedCosmeticPacks(),
        QZ = (0, rZ.b)(ZZ.dailyDrop, fZ);
      return (ZZ, aZ) => (0, yZ.t)(ZZ, aZ, fZ) || (0, rZ.d)(QZ, ZZ, aZ)
    }

    function KZ(ZZ, fZ) {
      const QZ = {};
      for (const aZ of Object.keys(ZZ)) {
        const sZ = ZZ[aZ];
        void 0 !== sZ && fZ(aZ, sZ) && (QZ[aZ] = sZ)
      }
      return QZ
    }

    function vZ(ZZ, fZ) {
      return null === gZ || (0, pZ.y)(ZZ) !== sZ.s.CUSTOMISATION || gZ.account !== fZ ? null : gZ
    }

    function uZ(ZZ) {
      (0, aZ.useEffect)((() => {
        IZ()
      }), []);
      const [fZ] = (0, aZ.useState)((() => {
        const fZ = vZ(GZ.e.get("menuStack"), ZZ.whamm);
        if (null === fZ) return null;
        const QZ = function(ZZ, fZ, QZ, aZ, sZ) {
          const GZ = {},
            pZ = {};
          let yZ = !1,
            rZ = !1;
          for (const gZ of Object.keys(ZZ)) {
            const NZ = ZZ[gZ];
            if (void 0 === NZ || QZ[gZ] !== aZ[gZ]) continue;
            const IZ = sZ(gZ, NZ);
            fZ[gZ] !== NZ || IZ ? (GZ[gZ] = NZ, pZ[gZ] = IZ, yZ ||= IZ) : rZ = !0
          }
          if (!yZ) return {};
          if (!rZ) return GZ;
          const NZ = {};
          for (const gZ of Object.keys(GZ)) pZ[gZ] && (NZ[gZ] = GZ[gZ]);
          return NZ
        }(fZ.triedOn, fZ.lockedThen, fZ.worn, ZZ.getPlayerCosmetics(), CZ(ZZ));
        return {
          ...fZ,
          triedOn: QZ
        }
      }));
      return fZ
    }

    function qZ(ZZ, fZ, QZ) {
      const yZ = (0, aZ.useRef)({
        userContext: ZZ,
        state: fZ,
        scrollTop: QZ
      });
      yZ.current = {
        userContext: ZZ,
        state: fZ,
        scrollTop: QZ
      }, (0, aZ.useEffect)((() => () => {
        const ZZ = yZ.current;
        ! function(ZZ, fZ) {
          const QZ = (0, pZ.m)(ZZ, sZ.s.CUSTOMISATION) && (0, pZ.y)(ZZ) !== sZ.s.CUSTOMISATION;
          gZ = QZ ? fZ : null
        }(GZ.e.get("menuStack"), function(ZZ, fZ, QZ, aZ) {
          return {
            ...fZ,
            account: ZZ.whamm,
            scrollTop: QZ,
            worn: {
              ...ZZ.getPlayerCosmetics()
            },
            lockedThen: KZ(fZ.triedOn, aZ)
          }
        }(ZZ.userContext, ZZ.state, ZZ.scrollTop(), CZ(ZZ.userContext)))
      }), [])
    }
    NZ.l.subscribe("appManagerUpdated|menuStack", (ZZ => {
      ! function(ZZ) {
        null === gZ || (0, pZ.m)(ZZ, sZ.s.CUSTOMISATION) || (gZ = null)
      }(ZZ)
    }))
  },
  39872: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => NZ,
      f: () => rZ,
      i: () => yZ
    });
    var aZ = QZ(155);
    const sZ = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let GZ = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      pZ = sZ;
    new Map, new Map, new Map;

    function yZ(ZZ) {
      var fZ;
      return null !== (fZ = (0, aZ.e)(GZ, ZZ)) && void 0 !== fZ ? fZ : null
    }

    function rZ(ZZ) {
      var fZ;
      return null !== (fZ = (0, aZ.e)(pZ, ZZ)) && void 0 !== fZ ? fZ : null
    }

    function NZ(ZZ, fZ) {
      const QZ = ZZ[fZ];
      return void 0 === QZ || null === ("pet" === fZ ? yZ(QZ) : rZ(QZ)) ? null : QZ
    }
  },
  39784: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ,
      c: () => pZ,
      f: () => rZ,
      g: () => NZ,
      h: () => yZ
    });
    var aZ = QZ(116),
      sZ = QZ(2341);
    const GZ = ".bloxdreplay",
      pZ = "application/octet-stream";

    function yZ() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${GZ}`
    }

    function rZ() {
      return !(0, aZ.isMobileApp)()
    }

    function NZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yZ();
      return (0, sZ.c)(new Blob([ZZ], {
        type: pZ
      }), fZ), fZ
    }
  },
  10671: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => pZ,
      d: () => GZ
    });
    var aZ = QZ(10648);
    let sZ = {
      open: async () => {
        throw new Error(aZ.e.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function GZ(ZZ) {
      sZ = ZZ
    }

    function pZ() {
      return sZ
    }
  },
  10648: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      i: () => NZ,
      l: () => gZ,
      n: () => rZ
    });
    var aZ = QZ(23);
    const sZ = 1500,
      GZ = 1e3,
      pZ = {
        recordingStarted: {
          text: "Started recording",
          type: "Success"
        },
        recordingStopped: {
          text: "Stopped recording",
          type: "Success"
        },
        recordingSaved: {
          text: "Recording saved",
          type: "Success"
        },
        clipSaved: {
          text: "Clip saved",
          type: "Success"
        },
        limitReached: {
          text: "Your recording reached its size limit, so it was saved.",
          type: "Warning"
        },
        recordingDiscarded: {
          text: "Your recording stopped and couldn't be saved.",
          type: "Error"
        },
        recordingTurnedOff: {
          text: "This game turned off recording, so your recording was discarded",
          type: "Error",
          timeoutMs: 3e3
        },
        recordingFailed: {
          text: "Your recording couldn't be saved, so try again.",
          type: "Error"
        },
        clipFailed: {
          text: "Your clip couldn't be saved, so try again.",
          type: "Error"
        },
        clipEmpty: {
          text: "Clip buffer is empty",
          type: "Error"
        },
        clippingNotOn: {
          text: "Clipping is not enabled",
          type: "Error"
        },
        disallowed: {
          text: "Recording is turned off in this game",
          type: "Error"
        },
        closeViewerFirst: {
          text: "Close Replay Mode to start recording",
          type: "Error"
        },
        appCantSave: {
          text: "Saving replays and videos isn't in the app yet, so use bloxd.io in a browser.",
          type: "Error",
          timeoutMs: 3e3
        },
        saveBusy: {
          text: "Wait for the last save to finish, then try again.",
          type: "Error"
        },
        saveClosed: {
          text: "The replay closed or changed before it was saved, so save it again.",
          type: "Error"
        },
        cantOpen: {
          text: "This replay can't be opened, so try a different file.",
          type: "Error"
        },
        replayTooOld: {
          text: "This replay was made with an older version of Bloxd and can't be opened.",
          type: "Error"
        },
        replayNotKept: {
          text: "Bloxd updated as your replay opened, so open it again.",
          type: "Error"
        },
        matchDownloading: {
          text: "Loading the match's replay",
          type: "Success",
          timeoutMs: 12e4
        },
        matchNotKept: {
          text: "This match's replay is no longer kept.",
          type: "Error"
        },
        matchDownloadFailed: {
          text: "The match's replay didn't load, so try again shortly.",
          type: "Error"
        },
        cropFailed: {
          text: "The crop didn't work, so try again.",
          type: "Error"
        },
        cropBusy: {
          text: "Wait for the crop to finish, then try again.",
          type: "Error"
        },
        viewerLoadFailed: {
          text: "The replay viewer didn't load, so try again.",
          type: "Error"
        },
        coreStopped: {
          text: "Reload the page to watch another replay.",
          type: "Error"
        }
      },
      yZ = new Set(Object.values(pZ).filter((ZZ => "Error" === ZZ.type)).map((ZZ => ZZ.text)));

    function rZ(ZZ) {
      return ZZ instanceof Error && yZ.has(ZZ.message) ? ZZ.message : void 0
    }

    function NZ(ZZ) {
      aZ.l.jI("hideBottomMessage", ZZ.text)
    }

    function gZ(ZZ) {
      var fZ;
      const QZ = null !== (fZ = ZZ.timeoutMs) && void 0 !== fZ ? fZ : "Error" === ZZ.type ? sZ : GZ;
      aZ.l.jI("showBottomMessage", {
        message: ZZ.text,
        timeoutLength: QZ,
        type: ZZ.type
      })
    }
  },
  39747: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => GZ,
      f: () => sZ
    });
    var aZ = QZ(20);

    function sZ(ZZ, fZ) {
      return ZZ && !fZ
    }

    function GZ() {
      return sZ(aZ.e.get("isTouchScreen"), aZ.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  39865: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ
    });
    const aZ = (0, QZ(1857).g)((ZZ => ZZ.PadLobbyShortcuts))
  },
  39862: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      C: () => oZ,
      D: () => KZ,
      G: () => CZ,
      K: () => rZ,
      O: () => gZ,
      S: () => hZ,
      c: () => GZ,
      f: () => sZ,
      i: () => yZ,
      j: () => IZ,
      m: () => NZ,
      q: () => pZ,
      u: () => uZ,
      y: () => qZ
    });
    var aZ = QZ(167);
    const sZ = "bedwarsHud:",
      GZ = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function pZ(ZZ) {
      if ("" !== ZZ) return {
        "--team": (0, aZ.N)(ZZ),
        "--teamText": (0, aZ.P)(ZZ)
      }
    }

    function yZ(ZZ) {
      return `${(0,aZ.J)(ZZ)} Bed`
    }

    function rZ(ZZ) {
      const fZ = /^_?(\w+) Bed$/.exec(ZZ);
      return fZ ? (0, aZ.A)(fZ[1]) : null
    }

    function NZ(ZZ, fZ) {
      return ZZ(`${sZ}team_${fZ}`)
    }

    function gZ(ZZ, fZ) {
      return [...ZZ.filter((ZZ => {
        let [QZ] = ZZ;
        return QZ === fZ
      })), ...ZZ.filter((ZZ => {
        let [QZ] = ZZ;
        return QZ !== fZ
      }))]
    }

    function IZ(ZZ, fZ) {
      return ZZ(`${sZ}phase_${fZ}`)
    }

    function CZ(ZZ) {
      switch (ZZ) {
        case "moonstone2":
        case "moonstone3":
          return "Moonstone";
        case "diamond2":
        case "diamond3":
          return "Diamond";
        case "centreGensRare":
          return "Rare Lucky Block";
        case "outerGensSuper":
          return "Super Lucky Block";
        case "bedsGone":
          return "Red Bed";
        case "unfortifyBeds":
        case "slowerRespawns":
          return null
      }
    }

    function KZ(ZZ) {
      return "slowerRespawns" === ZZ ? "hourglass" : "shield-halved"
    }
    const vZ = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function uZ(ZZ, fZ, QZ) {
      return vZ.has(fZ) ? ZZ(`${sZ}upgrade_${fZ}`, {
        level: (0, aZ.E)(QZ)
      }) : ZZ("alarm" === fZ && QZ >= 2 ? `${sZ}upgrade_recallAlarm` : `${sZ}upgrade_${fZ}`)
    }

    function qZ(ZZ) {
      return ZZ.chest ? null : GZ.map((fZ => {
        let QZ = 0;
        for (const sZ of ZZ.player) {
          var aZ;
          if ((null === sZ || void 0 === sZ ? void 0 : sZ.name) === fZ) QZ += null !== (aZ = sZ.amount) && void 0 !== aZ ? aZ : 1
        }
        return QZ
      })).join(",")
    }

    function zZ(ZZ) {
      return ZZ.split(",").map(Number)
    }

    function hZ(ZZ, fZ) {
      const QZ = null === fZ ? void 0 : zZ(fZ);
      return Object.fromEntries(GZ.map(((fZ, aZ) => {
        var sZ;
        const GZ = ZZ[fZ],
          pZ = null !== (sZ = null === GZ || void 0 === GZ ? void 0 : GZ.amount) && void 0 !== sZ ? sZ : 0,
          yZ = null === GZ || void 0 === GZ ? void 0 : GZ.inventoryAmount;
        return [fZ, QZ && void 0 !== yZ ? Math.max(0, pZ + QZ[aZ] - yZ) : pZ]
      })))
    }

    function oZ(ZZ, fZ) {
      const QZ = zZ(fZ);
      return GZ.every(((fZ, aZ) => {
        var sZ;
        return (null === (sZ = ZZ[fZ]) || void 0 === sZ ? void 0 : sZ.inventoryAmount) === QZ[aZ]
      }))
    }
  },
  8598: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ.h,
      h: () => sZ,
      k: () => aZ.q
    });
    var aZ = QZ(8604);
    const sZ = [!1, !0].flatMap((ZZ => ["terrain", "liquid", "model", "sky"].map((fZ => ({
      strict: ZZ,
      program: fZ
    })))))
  },
  10897: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ,
      c: () => GZ
    });
    var aZ = QZ(34);
    const sZ = "shaderPack";
    async function GZ() {
      var ZZ;
      let fZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (ZZ = await aZ.g.getItem(sZ, fZ)) && void 0 !== ZZ ? ZZ : null
    }
  },
  39506: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => hZ,
      c: () => NZ,
      e: () => uZ,
      f: () => vZ
    });
    var aZ = QZ(459),
      sZ = QZ(1573),
      GZ = QZ(1514),
      pZ = QZ(1428),
      yZ = QZ(2325);
    const rZ = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function NZ(ZZ) {
      return rZ[ZZ]
    }

    function gZ(ZZ) {
      return (0, yZ.d)(ZZ) ? "outdated" : ZZ instanceof aZ.e ? 429 === ZZ.httpCode ? "busy" : "server" : "offline"
    }

    function IZ(ZZ, fZ, QZ) {
      return (0, pZ.postJsonWithMetricsCookiesAndJsonResponse)(`${GZ.clientSideServerUrls.indexUrl}${fZ}`, QZ, {
        retries: 3
      }, ZZ.getMetricsCookies()).catch((ZZ => (console.error("Bad response from the server when trying to change name:", fZ, ZZ), {
        outcome: "failed",
        failure: gZ(ZZ)
      })))
    }

    function CZ(ZZ) {
      return "outcome" in ZZ && "failed" === ZZ.outcome
    }

    function KZ(ZZ) {
      return console.error("Error when trying to get with new name from DB", ZZ), {
        outcome: "refused",
        message: ZZ
      }
    }
    async function vZ(ZZ) {
      const fZ = await IZ(ZZ, "/index/name/random", {});
      return CZ(fZ) ? fZ : "err" in fZ ? KZ(fZ.err) : (ZZ.setPlayerName(fZ.name), {
        outcome: "changed",
        name: fZ.name
      })
    }
    async function uZ(ZZ, fZ) {
      const QZ = await IZ(ZZ, "/index/name/update", {
        name: fZ
      });
      return CZ(QZ) ? QZ : "err" in QZ ? KZ(QZ.err) : QZ.nameExists ? {
        outcome: "taken"
      } : (ZZ.setPlayerName(fZ), {
        outcome: "changed",
        name: fZ
      })
    }

    function qZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const aZ = 1 === fZ ? 1 : 10 ** (fZ - 1),
        GZ = String(aZ + Math.floor(QZ() * (10 ** fZ - aZ)));
      return `${ZZ.slice(0,sZ.k-fZ)}${GZ}`
    }
    const zZ = [1, 2, 3, 4];
    async function hZ(ZZ, fZ) {
      const QZ = await uZ(ZZ, fZ);
      if ("taken" !== QZ.outcome) return QZ;
      for (const aZ of zZ) {
        const QZ = qZ(fZ, aZ),
          sZ = await uZ(ZZ, QZ);
        if ("taken" !== sZ.outcome) return sZ
      }
      return {
        outcome: "taken"
      }
    }
  },
  39738: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ,
      g: () => GZ,
      k: () => pZ
    });
    var aZ = QZ(39603);
    let sZ = null;

    function GZ(ZZ) {
      sZ = null === ZZ ? null : {
        ...ZZ
      }
    }

    function pZ(ZZ) {
      return null === sZ ? ZZ : {
        horizontal: Math.min(ZZ.horizontal, sZ.horizontal),
        vertical: Math.min(ZZ.vertical, sZ.vertical)
      }
    }

    function yZ(ZZ) {
      const [fZ, QZ] = (0, aZ.d)(ZZ);
      return null === sZ ? [fZ, QZ] : [Math.max(ZZ[0], Math.min(fZ, sZ.horizontal)), Math.max(ZZ[1], Math.min(QZ, sZ.vertical))]
    }
  },
  39735: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => yZ,
      c: () => rZ
    });
    var aZ = QZ(20);
    const sZ = 24,
      GZ = "farNametags",
      pZ = 1e5;

    function yZ() {
      var ZZ;
      return null === (ZZ = aZ.e.get("showDistantNametags")) || void 0 === ZZ || ZZ
    }

    function rZ() {
      var ZZ;
      return null !== (ZZ = function() {
        const ZZ = new URLSearchParams(window.location.search).get(GZ),
          fZ = null === ZZ || "" === ZZ ? NaN : Number(ZZ);
        return Number.isFinite(fZ) && fZ >= 0 ? Math.min(fZ, pZ) : null
      }()) && void 0 !== ZZ ? ZZ : yZ() ? 0 : sZ
    }
  },
  10258: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      let fZ = GZ[ZZ];
      const QZ = ZZ.split(" ");
      if (QZ.splice(QZ.length - 2, 2), QZ.length > 0) {
        const ZZ = QZ.join(" "),
          aZ = sZ[ZZ];
        aZ && (fZ = aZ)
      }
      return fZ
    }
    QZ.d(fZ, {
      e: () => GZ,
      i: () => aZ
    });
    const sZ = {
        Black: [29, 29, 33],
        Red: [176, 46, 38],
        Green: [94, 124, 22],
        Brown: [131, 84, 50],
        Blue: [60, 68, 170],
        Purple: [137, 50, 184],
        Cyan: [22, 156, 156],
        "Light Gray": [157, 157, 151],
        Gray: [71, 79, 82],
        Pink: [243, 139, 170],
        Lime: [128, 199, 31],
        Yellow: [254, 216, 61],
        "Light Blue": [58, 179, 218],
        Magenta: [199, 78, 189],
        Orange: [249, 128, 29],
        White: [249, 255, 254]
      },
      GZ = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10393: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ
    });
    const aZ = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  10445: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ,
      h: () => pZ
    });
    const aZ = [{
      threshold: 10n ** 180n,
      suffix: "NoQig"
    }, {
      threshold: 10n ** 177n,
      suffix: "OcQig"
    }, {
      threshold: 10n ** 174n,
      suffix: "SpQig"
    }, {
      threshold: 10n ** 171n,
      suffix: "SQig"
    }, {
      threshold: 10n ** 168n,
      suffix: "QiQig"
    }, {
      threshold: 10n ** 165n,
      suffix: "QaQig"
    }, {
      threshold: 10n ** 162n,
      suffix: "TQig"
    }, {
      threshold: 10n ** 159n,
      suffix: "DQig"
    }, {
      threshold: 10n ** 156n,
      suffix: "UQig"
    }, {
      threshold: 10n ** 153n,
      suffix: "Qig"
    }, {
      threshold: 10n ** 150n,
      suffix: "NoQag"
    }, {
      threshold: 10n ** 147n,
      suffix: "OcQag"
    }, {
      threshold: 10n ** 144n,
      suffix: "SpQag"
    }, {
      threshold: 10n ** 141n,
      suffix: "SQag"
    }, {
      threshold: 10n ** 138n,
      suffix: "QiQag"
    }, {
      threshold: 10n ** 135n,
      suffix: "QaQag"
    }, {
      threshold: 10n ** 132n,
      suffix: "TQag"
    }, {
      threshold: 10n ** 129n,
      suffix: "DQag"
    }, {
      threshold: 10n ** 126n,
      suffix: "UQag"
    }, {
      threshold: 10n ** 123n,
      suffix: "Qag"
    }, {
      threshold: 10n ** 120n,
      suffix: "NoTg"
    }, {
      threshold: 10n ** 117n,
      suffix: "OcTg"
    }, {
      threshold: 10n ** 114n,
      suffix: "SpTg"
    }, {
      threshold: 10n ** 111n,
      suffix: "STg"
    }, {
      threshold: 10n ** 108n,
      suffix: "QiTg"
    }, {
      threshold: 10n ** 105n,
      suffix: "QaTg"
    }, {
      threshold: 10n ** 102n,
      suffix: "TTg"
    }, {
      threshold: 10n ** 99n,
      suffix: "DTg"
    }, {
      threshold: 10n ** 96n,
      suffix: "UTg"
    }, {
      threshold: 10n ** 93n,
      suffix: "Tg"
    }, {
      threshold: 10n ** 90n,
      suffix: "NoVg"
    }, {
      threshold: 10n ** 87n,
      suffix: "OcVg"
    }, {
      threshold: 10n ** 84n,
      suffix: "SpVg"
    }, {
      threshold: 10n ** 81n,
      suffix: "SVg"
    }, {
      threshold: 10n ** 78n,
      suffix: "QiVg"
    }, {
      threshold: 10n ** 75n,
      suffix: "QaVg"
    }, {
      threshold: 10n ** 72n,
      suffix: "TVg"
    }, {
      threshold: 10n ** 69n,
      suffix: "DVg"
    }, {
      threshold: 10n ** 66n,
      suffix: "UVg"
    }, {
      threshold: 10n ** 63n,
      suffix: "Vg"
    }, {
      threshold: 10n ** 60n,
      suffix: "NoD"
    }, {
      threshold: 10n ** 57n,
      suffix: "OcD"
    }, {
      threshold: 10n ** 54n,
      suffix: "SpD"
    }, {
      threshold: 10n ** 51n,
      suffix: "SD"
    }, {
      threshold: 10n ** 48n,
      suffix: "QiD"
    }, {
      threshold: 10n ** 45n,
      suffix: "QaD"
    }, {
      threshold: 10n ** 42n,
      suffix: "TD"
    }, {
      threshold: 10n ** 39n,
      suffix: "DD"
    }, {
      threshold: 10n ** 36n,
      suffix: "UD"
    }, {
      threshold: 10n ** 33n,
      suffix: "D"
    }, {
      threshold: 10n ** 30n,
      suffix: "No"
    }, {
      threshold: 10n ** 27n,
      suffix: "Oc"
    }, {
      threshold: 10n ** 24n,
      suffix: "Sep"
    }, {
      threshold: 10n ** 21n,
      suffix: "S"
    }, {
      threshold: 10n ** 18n,
      suffix: "Qi"
    }, {
      threshold: 10n ** 15n,
      suffix: "Qa"
    }, {
      threshold: 10n ** 12n,
      suffix: "T"
    }, {
      threshold: 10n ** 9n,
      suffix: "B"
    }, {
      threshold: 10n ** 6n,
      suffix: "M"
    }, {
      threshold: 1000n,
      suffix: "K"
    }];

    function sZ(ZZ) {
      let fZ, QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ZZ) {
        if (!Number.isFinite(ZZ)) return "0";
        if (Math.abs(ZZ) < 100) {
          const fZ = ZZ < 0 ? "-" : "",
            QZ = Math.abs(ZZ);
          return QZ >= 10 ? `${fZ}${QZ.toFixed(1).replace(/\.0$/,"")}` : `${fZ}${QZ.toFixed(2).replace(/\.?0+$/,"")}`
        }
        fZ = BigInt(Math.floor(ZZ))
      } else fZ = ZZ;
      const sZ = fZ < 0n ? -fZ : fZ,
        GZ = fZ < 0n ? "-" : "",
        pZ = sZ.toString();
      if (pZ.length <= QZ) return `${GZ}${pZ}`;
      const yZ = 3 * Math.floor((pZ.length - 1) / 3);
      if (yZ < 3) return `${GZ}${pZ}`;
      if (yZ > 3 * aZ.length) {
        const ZZ = pZ[0],
          fZ = pZ.slice(1, 3).replace(/0+$/, "");
        return `${GZ}${fZ?`${ZZ}.${fZ}`:ZZ}e${pZ.length-1}`
      }
      const {
        threshold: rZ,
        suffix: NZ
      } = aZ[aZ.length - yZ / 3], gZ = sZ / rZ, IZ = Number(1000n * (sZ % rZ) / rZ), CZ = Number(gZ) + IZ / 1e3;
      let KZ;
      return KZ = CZ >= 100 ? Math.floor(CZ).toString() : CZ >= 10 ? CZ.toFixed(1).replace(/\.0$/, "") : CZ.toFixed(2).replace(/\.?0+$/, ""), `${GZ}${KZ}${NZ}`
    }
    const GZ = aZ.map((ZZ => {
      let {
        threshold: fZ,
        suffix: QZ
      } = ZZ;
      return {
        threshold: Number(fZ),
        suffix: QZ
      }
    })).filter((ZZ => {
      let {
        threshold: fZ
      } = ZZ;
      return Number.isFinite(fZ)
    }));

    function pZ(ZZ) {
      const fZ = Math.abs(ZZ),
        QZ = ZZ < 0 ? "-" : "";
      for (const {
          threshold: aZ,
          suffix: sZ
        }
        of GZ)
        if (fZ >= aZ) {
          const ZZ = fZ / aZ;
          if (ZZ >= 1e3) return `${QZ}${fZ.toExponential(2).replace("e+","e")}`;
          let GZ;
          return GZ = ZZ >= 100 ? Math.floor(ZZ).toString() : ZZ >= 10 ? ZZ.toFixed(1).replace(/\.0$/, "") : ZZ.toFixed(2).replace(/\.?0+$/, ""), `${QZ}${GZ}${sZ}`
        } return `${QZ}${fZ}`
    }
  },
  39603: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ
    });
    var aZ = QZ(913);

    function sZ(ZZ) {
      return [Math.max(aZ.h.maxChunkHorizAddDistance, ZZ[0]), Math.max(aZ.h.maxChunkVertAddDistance, ZZ[1])]
    }
  },
  10249: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => qZ,
      i: () => zZ,
      l: () => vZ,
      m: () => IZ,
      q: () => CZ
    });
    var aZ = QZ(10251),
      sZ = QZ(10260),
      GZ = QZ(10258),
      pZ = QZ(155);
    const yZ = new Set(["Air", "Unloaded", "temp"]),
      rZ = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      NZ = new Set(aZ.h);

    function gZ(ZZ) {
      var fZ;
      return !yZ.has(ZZ) && !rZ.test(ZZ) && (null === (fZ = (0, pZ.e)(sZ.e, ZZ)) || void 0 === fZ ? void 0 : fZ.name) === ZZ
    }

    function IZ(ZZ) {
      return NZ.has(ZZ)
    }

    function CZ(ZZ) {
      return gZ(ZZ) || IZ(ZZ)
    }
    const KZ = ["SuperGem", "MemberCore"];

    function vZ(ZZ) {
      return KZ.includes(ZZ)
    }
    let uZ = null;

    function qZ() {
      return null === uZ && (sZ.d.finish(), uZ = Object.keys(sZ.e).filter(gZ).sort(((ZZ, fZ) => Number(void 0 === sZ.e[ZZ].type) - Number(void 0 === sZ.e[fZ].type)))), uZ
    }

    function zZ(ZZ) {
      var fZ, QZ;
      return ("GrayscaleArmour" === (null === (fZ = (0, pZ.e)(sZ.e, ZZ)) || void 0 === fZ ? void 0 : fZ.type) || Object.hasOwn(GZ.e, ZZ)) && null !== (QZ = (0, GZ.i)(ZZ)) && void 0 !== QZ ? QZ : null
    }
  },
  39803: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => IZ,
      g: () => pZ,
      h: () => NZ,
      l: () => rZ
    });
    var aZ = QZ(167);
    const sZ = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      GZ = {
        Damage: {
          translationKey: "enchantments:damageDescription"
        },
        "Attack Speed": {
          translationKey: "enchantments:attackSpeedDescription"
        },
        "Critical Damage": {
          translationKey: "enchantments:criticalDamageDescription"
        },
        Protection: {
          translationKey: "enchantments:protectionDescription"
        },
        Health: {
          translationKey: "enchantments:healthDescription"
        },
        "Health Regen": {
          translationKey: "enchantments:healthRegenDescription"
        },
        "Stomp Damage": {
          translationKey: "enchantments:stompDamageDescription"
        },
        "Knockback Resist": {
          translationKey: "enchantments:knockbackResistDescription"
        },
        "Arrow Speed": {
          translationKey: "enchantments:arrowSpeedDescription"
        },
        "Arrow Damage": {
          translationKey: "enchantments:arrowDamageDescription"
        },
        "Quick Charge": {
          translationKey: "enchantments:quickChargeDescription"
        },
        "Break Speed": {
          translationKey: "enchantments:breakSpeedDescription"
        },
        Momentum: {
          translationKey: "enchantments:momentumDescription"
        },
        "Mining Yield": {
          translationKey: "enchantments:miningYieldDescription"
        },
        "Farming Yield": {
          translationKey: "enchantments:farmingYieldDescription"
        },
        "Mining Aura": {
          translationKey: "enchantments:miningAuraDescription"
        },
        "Digging Aura": {
          translationKey: "enchantments:diggingAuraDescription"
        },
        "Lumber Aura": {
          translationKey: "enchantments:lumberAuraDescription"
        },
        "Farming Aura": {
          translationKey: "enchantments:farmingAuraDescription"
        },
        "Horizontal Knockback": {
          translationKey: "enchantments:horizontalKnockbackDescription"
        },
        "Vertical Knockback": {
          translationKey: "enchantments:verticalKnockbackDescription"
        },
        "Firecracker Cooldown": {
          translationKey: "enchantments:firecrackerCooldownDescription"
        },
        "Firecracker Boost": {
          translationKey: "enchantments:firecrackerBoostDescription"
        },
        "Gliding Speed": {
          translationKey: "enchantments:glidingSpeedDescription"
        }
      };

    function pZ(ZZ) {
      var fZ;
      return null !== (fZ = GZ[ZZ]) && void 0 !== fZ ? fZ : {
        translationKey: ""
      }
    }
    const yZ = {
      "Wood Enchanting Table": [{
        min: 1,
        max: 2
      }, {
        min: 3,
        max: 4
      }, {
        min: 5,
        max: 6
      }],
      "Stone Enchanting Table": [{
        min: 2,
        max: 4
      }, {
        min: 5,
        max: 10
      }, {
        min: 11,
        max: 15
      }],
      "Iron Enchanting Table": [{
        min: 5,
        max: 10
      }, {
        min: 11,
        max: 20
      }, {
        min: 21,
        max: 30
      }],
      "Gold Enchanting Table": [{
        min: 20,
        max: 30
      }, {
        min: 31,
        max: 40
      }, {
        min: 41,
        max: 50
      }],
      "Diamond Enchanting Table": [{
        min: 40,
        max: 50
      }, {
        min: 50,
        max: 70
      }, {
        min: 71,
        max: 80
      }]
    };

    function rZ(ZZ) {
      return sZ.includes(ZZ)
    }

    function NZ(ZZ) {
      var fZ;
      return !0 === (null === ZZ || void 0 === ZZ || null === (fZ = ZZ.customAttributes) || void 0 === fZ ? void 0 : fZ.cannotEnchant)
    }

    function gZ(ZZ) {
      const fZ = Math.sin(ZZ / 80),
        QZ = ZZ => {
          if (ZZ <= 0) return 0;
          if (ZZ > 1) return 1;
          let fZ = 0;
          const QZ = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let aZ = 0; aZ < QZ.length; aZ++) {
            fZ += (aZ % 2 === 0 ? 1 : -1) * QZ[aZ] * Math.pow(ZZ, 2 + aZ) / (2 + aZ)
          }
          return 72 * fZ
        },
        aZ = .3 - .78 * fZ,
        sZ = .5 - .78 * fZ,
        GZ = .6 - .7 * fZ,
        pZ = .8 - .6 * fZ;
      let yZ = QZ(aZ),
        rZ = QZ(sZ) - yZ,
        NZ = QZ(GZ) - rZ - yZ,
        gZ = QZ(pZ) - NZ - rZ - yZ;
      aZ < .041 && (rZ /= 1 - yZ, NZ /= 1 - yZ, gZ /= 1 - yZ, yZ = 0), sZ < .041 && (yZ /= 1 - rZ, NZ /= 1 - rZ, gZ /= 1 - rZ, rZ = 0), GZ < .041 && (yZ /= 1 - NZ, rZ /= 1 - NZ, gZ /= 1 - NZ, NZ = 0), pZ < .041 && (yZ /= 1 - gZ, rZ /= 1 - gZ, NZ /= 1 - gZ, gZ = 0);
      return {
        commonProb: yZ,
        uncommonProb: rZ,
        rareProb: NZ,
        epicProb: gZ,
        legendaryProb: 1 - (gZ + NZ + rZ + yZ)
      }
    }

    function IZ(ZZ, fZ) {
      const {
        min: QZ,
        max: sZ
      } = yZ[ZZ][fZ], GZ = aZ.d.sampleUniformIntDistribution(QZ, sZ, "includeMax");
      return {
        ...gZ(GZ),
        level: GZ
      }
    }
  },
  10251: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ,
      h: () => sZ
    });
    const aZ = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      sZ = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  10380: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ,
      g: () => GZ
    });
    var aZ = QZ(10310);
    const sZ = "Air",
      GZ = Object.freeze(new aZ.f(sZ, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  39965: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ
    });
    const aZ = 10
  },
  39613: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ,
      g: () => sZ,
      h: () => yZ,
      i: () => GZ,
      j: () => pZ
    });
    const aZ = 4194304,
      sZ = 16777216,
      GZ = 25,
      pZ = 4096,
      yZ = 8192
  },
  39610: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ,
      g: () => rZ,
      h: () => sZ,
      i: () => yZ,
      k: () => pZ,
      m: () => gZ,
      n: () => NZ,
      r: () => IZ
    });
    var aZ = QZ(39613);
    const sZ = "/v1/part",
      GZ = "/v1/finish",
      pZ = "/v1/release",
      yZ = "/v1/relay",
      rZ = aZ.d,
      NZ = 6e4,
      gZ = 15e3;

    function IZ(ZZ) {
      return Math.ceil(ZZ / 16384 * 1e3)
    }
  },
  39957: () => {},
  8604: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ,
      e: () => pZ,
      h: () => aZ,
      l: () => uZ,
      m: () => IZ,
      q: () => sZ,
      s: () => GZ,
      v: () => NZ,
      y: () => gZ,
      z: () => CZ
    });
    const aZ = 5;

    function sZ(ZZ) {
      return ZZ === aZ
    }

    function GZ(ZZ) {
      return [...ZZ.features]
    }
    const pZ = 262144,
      yZ = 256,
      rZ = 256;

    function NZ(ZZ) {
      if ("object" !== typeof ZZ || null === ZZ || Array.isArray(ZZ)) return "The pack has no files.";
      const fZ = [];
      for (const [QZ, aZ] of Object.entries(ZZ)) {
        if ("string" !== typeof aZ) return `${QZ} isn't text.`;
        fZ.push({
          path: QZ,
          source: aZ
        })
      }
      return fZ.sort(((ZZ, fZ) => IZ(ZZ.path, fZ.path))),
        function(ZZ) {
          if (0 === ZZ.length) return "The pack has no .wgsl files.";
          if (ZZ.length > yZ) return `The pack has more than ${yZ} .wgsl files.`;
          const fZ = new Set;
          for (const {
              path: QZ
            }
            of ZZ) {
            const ZZ = KZ(QZ);
            if (null !== ZZ) return ZZ;
            if (fZ.has(QZ)) return `The pack has two files at ${QZ}.`;
            fZ.add(QZ)
          }
          return CZ(ZZ) > pZ ? `The pack's .wgsl files are over ${pZ/1024} KB in total.` : null
        }(fZ) ?? fZ
    }

    function gZ(ZZ) {
      const fZ = {};
      for (const QZ of ZZ) fZ[QZ.path] = QZ.source;
      return fZ
    }

    function IZ(ZZ, fZ) {
      return ZZ < fZ ? -1 : ZZ > fZ ? 1 : 0
    }

    function CZ(ZZ) {
      const fZ = new TextEncoder;
      let QZ = 0;
      for (const {
          source: aZ
        }
        of ZZ) QZ += fZ.encode(aZ).byteLength;
      return QZ
    }

    function KZ(ZZ) {
      if (!ZZ.toLowerCase().endsWith(".wgsl")) return `${ZZ} isn't a .wgsl file.`;
      if (ZZ.length > rZ) return `A file path is over ${rZ} characters.`;
      if (ZZ.includes("\\") || /[\u0000-\u001f]/.test(ZZ)) return `${ZZ} isn't a valid file path.`;
      return ZZ.split("/").some((ZZ => "" === ZZ || "." === ZZ || ".." === ZZ)) ? `${ZZ} isn't a valid file path.` : null
    }
    const vZ = /^(.*)\[rot\[([1-4])$/;

    function uZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const aZ = new Map;
      fZ.forEach(((ZZ, fZ) => {
        let {
          numAnimStates: QZ,
          animStartIdx: sZ
        } = ZZ;
        for (let GZ = 1; GZ < QZ; GZ++) aZ.set(sZ + GZ - 1, fZ)
      }));
      const sZ = Object.entries(ZZ),
        GZ = new Map;
      for (const [uZ, qZ] of sZ) {
        const ZZ = vZ.exec(uZ);
        "1" === ZZ?.[2] && GZ.set(ZZ[1], qZ + 1)
      }
      const pZ = ZZ => {
          const fZ = vZ.exec(ZZ);
          return fZ && GZ.has(fZ[1]) ? {
            root: fZ[1],
            rotation: Number(fZ[2]) - 1
          } : null
        },
        yZ = new Set(sZ.map((ZZ => {
          let [fZ] = ZZ;
          return pZ(fZ)?.root ?? fZ
        }))),
        rZ = (ZZ, QZ) => {
          const aZ = ZZ.replace(/_?0$/, "");
          return (fZ[QZ]?.numAnimStates ?? 0) > 1 && !yZ.has(aZ) ? aZ : ZZ
        },
        NZ = new Map;
      for (const [vZ, uZ] of sZ) NZ.set(uZ, rZ(pZ(vZ)?.root ?? vZ, uZ));
      const gZ = sZ.reduce(((ZZ, fZ) => {
          let [, QZ] = fZ;
          return Math.max(ZZ, QZ + 1)
        }), 0),
        IZ = Array.from({
          length: gZ
        }, ((ZZ, fZ) => ({
          id: fZ + 1,
          rotation: 0
        }))),
        CZ = new Map,
        KZ = new Map;
      for (const [vZ, uZ] of sZ) {
        const ZZ = pZ(vZ),
          fZ = aZ.get(uZ);
        if (void 0 !== fZ) {
          const QZ = NZ.get(fZ);
          KZ.set(vZ, {
            name: vZ,
            texture: QZ,
            kind: "frame"
          }), ZZ && !KZ.has(ZZ.root) && KZ.set(ZZ.root, {
            name: ZZ.root,
            texture: QZ,
            kind: "frame"
          });
          continue
        }
        const QZ = NZ.get(uZ),
          sZ = ZZ?.root ?? vZ;
        if (QZ !== sZ && KZ.set(sZ, {
            name: sZ,
            texture: QZ,
            kind: "frame"
          }), ZZ) {
          const fZ = GZ.get(ZZ.root);
          IZ[uZ] = {
            id: fZ,
            rotation: ZZ.rotation
          }, CZ.set(QZ, fZ), KZ.set(vZ, {
            name: vZ,
            texture: QZ,
            kind: "rotation"
          })
        } else CZ.set(QZ, uZ + 1)
      }
      for (const vZ of CZ.keys()) KZ.delete(vZ);
      for (const [vZ, uZ] of QZ) {
        const ZZ = CZ.get(uZ);
        void 0 === ZZ || CZ.has(vZ) || (CZ.set(vZ, ZZ), KZ.delete(vZ))
      }
      return {
        named: [...CZ].sort(((ZZ, fZ) => {
          let [QZ] = ZZ, [aZ] = fZ;
          return QZ < aZ ? -1 : QZ > aZ ? 1 : 0
        })).map((ZZ => {
          let [fZ, QZ] = ZZ;
          return {
            name: fZ,
            id: QZ
          }
        })),
        aliases: [...KZ.values()],
        layers: IZ
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);