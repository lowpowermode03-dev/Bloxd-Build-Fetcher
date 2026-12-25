export const id = 163;
export const ids = [163, 293];
export const modules = {
  39438: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => gt
    });
    var kt = Bt(69);
    const St = 2e3,
      Nt = 10;

    function gt(tt) {
      let {
        waiting: rt,
        store: Bt,
        data: gt,
        arrived: Lt,
        onArrived: Yt,
        onGaveUp: Dt
      } = tt;
      const dt = (0, kt.useRef)({
        arrived: Lt,
        onArrived: Yt,
        onGaveUp: Dt
      });
      dt.current = {
        arrived: Lt,
        onArrived: Yt,
        onGaveUp: Dt
      }, (0, kt.useEffect)((() => {
        rt && dt.current.arrived(gt) && dt.current.onArrived()
      }), [rt, gt]), (0, kt.useEffect)((() => {
        if (!rt) return;
        let tt, kt = !1,
          gt = 0;
        const Lt = () => {
            tt = setTimeout((() => {
              Yt()
            }), St)
          },
          Yt = async () => {
            gt++, await Bt.refresh(), kt || dt.current.arrived(Bt.getState().data) || (gt >= Nt ? dt.current.onGaveUp() : Lt())
          };
        return Lt(), () => {
          kt = !0, clearTimeout(tt)
        }
      }), [rt, Bt])
    }
  },
  39126: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      EverythingMenu: () => wW
    });
    var kt = Bt(69),
      St = Bt(91),
      Nt = Bt(1366),
      gt = Bt(1149),
      Lt = Bt(4414),
      Yt = Bt(112),
      Dt = Bt(1452),
      dt = Bt(2571),
      xt = Bt(7063),
      nt = Bt(1839),
      Ut = Bt(13),
      Mt = Bt(1316),
      it = Bt(1326),
      Wt = Bt(1895),
      ft = Bt(471),
      Kt = Bt(467),
      Zt = Bt(855),
      Xt = Bt(39134),
      Qt = Bt(2525),
      wt = Bt(5298),
      ht = Bt(1825),
      Ot = Bt(31),
      jt = Bt(6925);
    const Pt = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function ct(tt) {
      return Pt.has(tt) ? dt.gameBridge.lookup("eZ", null) : null
    }

    function bt(tt) {
      if (!(0, Kt.D)(Ut.e.get("clientEscMenuOptions")[tt])) return Ut.e.get("clientEscMenuOptions")[tt];
      const rt = ct(tt);
      return null !== rt ? rt[Pt.get(tt)] : Ot.i.getItem(tt)
    }

    function mt(tt, rt, Bt) {
      return null !== Bt && tt >= rt && Bt > tt
    }

    function yt(tt) {
      let rt, Bt = null;
      const kt = {
        own(kt) {
          const St = function(tt, rt) {
            if ((0, Kt.D)(Ot.i.getItem(tt))) return null;
            const Bt = "vertical" === Pt.get(tt) ? 1 : 0;
            return (0, Qt.e)((0, xt.g)()[Bt], rt[Bt], (0, Xt.c)(rt)[Bt])
          }(tt, kt);
          return void 0 !== rt && St === rt || (Bt = St), Bt
        },
        toSave(tt, Bt, St) {
          const Nt = kt.own(St);
          return rt = mt(tt, Bt, Nt) ? Nt : tt, rt
        }
      };
      return kt
    }

    function Ft(tt, rt, Bt) {
      return kt => {
        const St = rt.own(Bt);
        return mt(kt, tt, St) ? `\u2066${`${St}\xa0\u2192\xa0${kt}`}\u2069` : String(kt)
      }
    }

    function pt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rt;
      if ("useTouchControls" === tt) return void(0, jt.b)(rt);
      tt in Ut.e.get("clientEscMenuOptions") && Ut.e.setClientEscMenuOptions({
        [tt]: rt
      });
      const kt = ct(tt);
      null !== kt && dt.gameBridge.send("setChunkAddDistance", {
        ...kt,
        [Pt.get(tt)]: rt
      }), Ot.i.setItem(tt, Bt)
    }
    var st = Bt(928),
      Ct = Bt(1938);
    const Vt = /party\s*voice/i;
    let Tt = !1;

    function ut(tt) {
      return Object.keys(tt).some((tt => tt.startsWith("__reactFiber$")))
    }
    const Jt = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function At(tt) {
      var rt;
      return (null !== (rt = tt.textContent) && void 0 !== rt ? rt : "").replace(/\s+/g, " ").trim()
    }

    function qt(tt) {
      for (const rt of function(tt) {
          const rt = new Set;
          for (const Bt of tt.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) rt.add(Bt);
          for (const Bt of [tt, ...tt.querySelectorAll(Jt)])
            for (const tt of Bt.children) rt.add(tt);
          return [...rt]
        }(tt))
        if (!ut(rt) || !rt.matches(Jt) && Vt.test(At(rt))) return rt;
      return null
    }

    function zt(tt) {
      return tt.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const lt = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function ot(tt) {
      const rt = document.createTreeWalker(tt, NodeFilter.SHOW_TEXT, {
        acceptNode: tt => {
          var rt, Bt;
          return lt.has(null !== (rt = null === (Bt = tt.parentElement) || void 0 === Bt ? void 0 : Bt.tagName.toUpperCase()) && void 0 !== rt ? rt : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let Nt = rt.nextNode(); null !== Nt; Nt = rt.nextNode()) {
        var Bt;
        const tt = (null !== (Bt = Nt.textContent) && void 0 !== Bt ? Bt : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== tt) {
          var kt, St;
          return (null !== (kt = null === (St = tt.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === St ? void 0 : St[0]) && void 0 !== kt ? kt : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function et(tt, rt) {
      const Bt = zt(rt).slice(0, 40) || "blank";
      return `${(zt(tt.toLowerCase())||"none").slice(0,Math.max(23,st.ob-1-Bt.length))}:${Bt}`.slice(0, st.ob)
    }
    const Ht = ["bug", "feedback"],
      vt = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      It = ["idea", "balance", "like", "dislike", "other"],
      Gt = {
        bug: vt,
        feedback: It
      },
      Rt = ["minor", "moderate", "urgent"];
    const Et = ["image/png", "image/jpeg", "image/webp"],
      tr = [...Et, "video/mp4", "video/webm"];
    const rr = {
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
      Br = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var kr = Bt(39136),
      Sr = Bt(459),
      Nr = Bt(1487),
      gr = Bt(1465),
      Lr = Bt(1375);
    const Yr = 1024 * Number.parseInt("32KB", 10),
      Dr = ["recentErrors", "deviceLines"];

    function dr(tt) {
      var rt;
      return (new TextEncoder).encode(null !== (rt = JSON.stringify(tt)) && void 0 !== rt ? rt : "").length
    }

    function xr(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var tt, rt;
          const Bt = null !== (tt = null === (rt = Lr.userContextManager.peekCurrentUserContext()) || void 0 === rt ? void 0 : rt.getMetricsCookies()) && void 0 !== tt ? tt : null;
          return Yr - (null === Bt ? 4096 : dr(Bt) + 512)
        }(),
        Bt = tt;
      for (const kt of Dr) {
        if (dr(Bt) <= rt) break;
        const tt = {
          ...Bt.context
        };
        delete tt[kt], Bt = {
          ...Bt,
          context: tt
        }
      }
      return Bt
    }
    var nr = Bt(469),
      Ur = Bt(778),
      Mr = Bt(1947),
      ir = Bt(2256),
      Wr = Bt(7460),
      fr = Bt(2421),
      Kr = Bt(1759),
      Zr = Bt(1203),
      Xr = Bt(1503);
    async function Qr(tt, rt) {
      let Bt;
      const kt = new Promise((tt => {
        Bt = setTimeout((() => {
          tt(!1)
        }), rt)
      }));
      try {
        return await Promise.race([tt.then((() => !0)), kt])
      } finally {
        clearTimeout(Bt)
      }
    }
    var wr = Bt(1187),
      hr = Bt(9997),
      Or = Bt(1582),
      jr = Bt(8095),
      Pr = Bt(4381),
      cr = Bt(1761);
    const br = [
      [Pr.r.Keyboard, "typing"],
      [Pr.r.KeysDisabled, "keys off"],
      [Pr.r.LookFrozen, "look frozen"],
      [Pr.r.ClicksSuppressed, "clicks swallowed"],
      [Pr.r.Qte, "qte"],
      [Pr.r.TouchControls, "touch controls"],
      [Pr.r.Menu, "menu"],
      [Pr.r.InventoryOpen, "inventory"],
      [Pr.r.ScreenshotMode, "screenshot mode"]
    ];

    function mr(tt) {
      return `${Math.max(0,Math.round(tt/1e3))}s`
    }

    function yr(tt) {
      try {
        return (0, hr.h)(tt).slice(0, 60)
      } catch {
        return `block ${tt}`
      }
    }

    function Fr(tt, rt) {
      switch (tt[rt + jr.m.Rule]) {
        case jr.L.Default:
          return "game default";
        case jr.L.Cell:
          return "block rule";
        case jr.L.Type:
          return "block type rule";
        case jr.L.Area: {
          const Bt = rt + jr.m.Area,
            [kt, St, Nt] = [tt[Bt], tt[Bt + 1], tt[Bt + 2]];
          return St >= 1e4 ? `area rule ${kt}x${Nt} full height` : `area rule ${kt}x${St}x${Nt}`
        }
        default:
          return `rule ${tt[rt+jr.m.Rule]}`
      }
    }

    function pr(tt) {
      const rt = tt[jr.m.Block];
      return 0 === rt ? "target none" : `target ${yr(rt)}, ${1===tt[jr.m.CanChange]?"can":"can't"} change it (${Fr(tt,0)})`
    }

    function ar() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
      const {
        words: rt,
        IU: Bt,
        refusedAtMs: kt
      } = (0, cr.y)();
      if (null === rt || rt.length < jr.m.Words) return;
      const St = [pr(rt)];
      if (null === Bt) St.push("pointer never locked");
      else {
        const rt = mr(tt - Bt.atMs),
          kt = null === Bt.GK ? "" : ` after ${mr(Bt.GK)} on`;
        St.push(Bt.locked ? `pointer lock on ${rt}` : `pointer lock off ${rt}${kt}`)
      }
      St.push(null === kt ? "no refusal" : `last refusal ${mr(tt-kt)} ago${function(tt){const rt=tt[jr.m.Refused+jr.m.Block],Bt=1===tt[jr.m.Refused+jr.m.CanChange]?", can change it now":"";return 0===rt?"":` on ${yr(rt)} (${Fr(tt,jr.m.Refused)}${Bt})`}(rt)}`);
      const Nt = rt[jr.m.Undos];
      St.push(0 === Nt ? "no server undo" : `server undos ${Nt} in a minute, last ${mr(rt[jr.m.UndoAgeMs])} ago`);
      const gt = rt[jr.m.Capture],
        Lt = br.filter((tt => {
          let [rt] = tt;
          return 0 !== (gt & rt)
        })).map((tt => {
          let [, rt] = tt;
          return rt
        }));
      St.push(`capture ${0===Lt.length?"none":Lt.join("+")}`);
      const Yt = (0, Or.v)();
      return St.push(`open menus ${0===Yt.length?"none":Yt.join("+")}`), St.join("; ").slice(0, rr.breakStateLength)
    }
    var sr = Bt(1879);

    function Cr(tt, rt) {
      const Bt = 10 ** rt;
      return Math.round(tt * Bt) / Bt
    }

    function Vr(tt, rt) {
      return `${Cr(tt,1)}x${Cr(rt,1)}`
    }

    function Tr(tt, rt, Bt, kt) {
      return `${Vr(tt,rt)}+${Cr(Bt,1)}+${Cr(kt,1)}`
    }

    function ur() {
      var tt, rt;
      const Bt = [`inner ${Vr(window.innerWidth,window.innerHeight)}`, `screen ${Vr(window.screen.width,window.screen.height)}`],
        kt = window.visualViewport;
      kt && Bt.push(`visual ${Tr(kt.width,kt.height,kt.offsetLeft,kt.offsetTop)}@${Cr(kt.scale,2)}`), Bt.push(`dpr ${Cr(window.devicePixelRatio,2)}`, "fullscreen " + ((0, sr.q)() ? "yes" : "no"));
      const St = null === (tt = window.screen.orientation) || void 0 === tt ? void 0 : tt.type;
      St && Bt.push(`orientation ${St}`);
      const Nt = null !== (rt = document.getElementById("wasm-game-canvas")) && void 0 !== rt ? rt : document.getElementById("noa-canvas");
      if (Nt) {
        const tt = Nt.getBoundingClientRect(),
          rt = "hidden" === getComputedStyle(Nt).visibility ? " hidden" : "";
        Bt.push(`canvas ${Tr(tt.width,tt.height,tt.left,tt.top)}${rt}`)
      } else Bt.push("canvas none");
      return Bt.join(" ")
    }
    let Jr = null;
    var Ar = Bt(2382);
    async function qr(tt) {
      const rt = rr,
        kt = (0, Zr.f)(),
        St = {
          build: "" === kt ? String(nr.d) : `${nr.d}+${kt}`,
          client: fr.m.client,
          site: Zt.siteUsed,
          userAgent: navigator.userAgent.slice(0, rt.userAgentLength),
          language: Xr.d.get().getCurrentLanguageCode()
        },
        Nt = (0, wr.peekVisitSessionId)();
      null !== Nt && (St.visitSessionId = Nt);
      const gt = (0, Mr.d)().route.slice(0, rt.routeLength);
      "" !== gt && (St.route = gt), St.viewport = function() {
        var tt;
        return null !== (tt = Jr) && void 0 !== tt ? tt : ur()
      }().slice(0, rt.stringLength);
      const Lt = (0, Wr.i)();
      null !== Lt && (St.replayRecordingId = Lt);
      const Yt = ir.appBridge.appHello;
      if (Yt) {
        St.app = {
          platform: Yt.platform
        };
        const tt = [Yt.appVersion, "" === Yt.build ? "" : `(${Yt.build})`].filter(Boolean).join(" ");
        "" !== tt && (St.app.version = tt.slice(0, rt.stringLength))
      }
      const Dt = (0, cr.A)();
      null !== Dt.renderBackend && (St.renderBackend = Dt.renderBackend.slice(0, rt.stringLength));
      const dt = (0, Kr.b)();
      if (null !== dt.gameNameWithVariation) {
        St.game = dt.gameNameWithVariation, null !== dt.lobbyName && (St.lobby = (0, Ur.A)(dt.lobbyName) ? String(dt.lobbyName) : "private");
        const tt = function(tt) {
          if (null !== tt) try {
            return new URL(tt).host || void 0
          } catch {
            return
          }
        }(dt.websocketUrl);
        void 0 !== tt && (St.serverId = tt.slice(0, rt.stringLength)), null !== Dt.fps && (St.fps = Math.round(10 * Dt.fps) / 10), null !== Dt.pingMs && (St.pingMs = Math.round(Dt.pingMs));
        const Bt = ar();
        void 0 !== Bt && (St.breakState = Bt)
      } else void 0 !== tt && "" !== tt && (St.game = tt.slice(0, rt.stringLength));
      const xt = function() {
        const tt = rr.recentErrorFieldLength;
        return (0, Ar.m)().slice(-rr.recentErrors).map((rt => {
          let {
            atMs: Bt,
            kind: kt,
            code: St,
            message: Nt,
            fingerprint: gt
          } = rt;
          const Lt = {
            atMs: Math.round(Bt),
            kind: kt.slice(0, tt),
            code: St.slice(0, tt),
            message: Nt
          };
          return null !== gt && (Lt.fingerprint = gt), Lt
        }))
      }();
      xt.length > 0 && (St.recentErrors = xt);
      const nt = await async function() {
        let tt;
        return await Qr((async () => {
          const rt = await Bt.e(38).then((() => Bt(10725)));
          await Qr(rt.clientHintsRead, 300), tt = rt.debugDeviceLines().slice(0, rr.deviceLines).map((tt => tt.slice(0, rr.deviceLineLength)))
        })().catch((tt => {
          console.warn("The player report's device lines didn't load", tt)
        })), 1500), tt
      }();
      return void 0 !== nt && (St.deviceLines = nt), St
    }
    var zr = Bt(1739),
      lr = Bt(1704);
    let or = null,
      er = null,
      Hr = !1,
      vr = null,
      Ir = 0;
    const Gr = new Set;

    function Rr() {
      var tt;
      return !0 === (null !== (tt = or) && void 0 !== tt ? tt : er) && !Hr
    }

    function Er() {
      for (const rt of [...Gr]) try {
        rt()
      } catch (tt) {
        console.warn("A player report listener threw", tt)
      }
    }

    function tB() {
      return null !== vr || null !== or || performance.now() < Ir || (vr = (0, lr.l)(zr.O).catch((tt => (console.warn("The player reports flag couldn't be read", tt), null))).then((tt => {
        vr = null;
        const rt = Rr();
        var Bt;
        null === tt || tt.Vx ? (Ir = performance.now() + 6e4, er = null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.on) && void 0 !== Bt ? Bt : null) : or = tt.on, Rr() !== rt && Er()
      }))), Rr()
    }

    function rB(tt) {
      const {
        maxAttachments: rt,
        contentTypes: Bt
      } = function(tt) {
        return tt ? {
          maxAttachments: 2,
          contentTypes: Et
        } : {
          maxAttachments: 5,
          contentTypes: tr
        }
      }(tt);
      return {
        maxFiles: rt,
        contentTypes: Bt,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function BB() {
      return rB(function() {
        var tt;
        const rt = null === (tt = Lr.userContextManager.peekCurrentUserContext()) || void 0 === tt ? void 0 : tt.signedInAccountId();
        return void 0 === rt || null === rt
      }())
    }

    function kB(tt, rt) {
      let {
        kind: Bt,
        category: kt,
        severity: St,
        text: Nt,
        files: gt
      } = tt;
      if (!(Bt in Gt)) return "invalid";
      if (!Gt[Bt].includes(kt)) return "badCategory";
      if (! function(tt, rt) {
          return void 0 === rt || null === rt ? "bug" !== tt : Rt.includes(rt)
        }(Bt, St)) return "badSeverity";
      if (Nt.length < rt.minTextLength) return "textTooShort";
      if (Nt.length > rt.maxTextLength) return "textTooLong";
      if (gt.length > rt.maxFiles) return "tooManyAttachments";
      for (const Lt of gt) {
        if (!rt.contentTypes.includes(Lt.type)) return "attachmentTypeNotAllowed";
        if (Lt.size < 1) return "invalid";
        if (Lt.size > rt.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function SB(tt, rt) {
      const Bt = new Set,
        kt = new Set;
      return await Promise.all(tt.map((async tt => {
        const St = rt[tt.index];
        void 0 === St || kt.has(tt.index) || (kt.add(tt.index), await async function(tt, rt) {
          try {
            const Bt = await fetch(tt.uploadUrl, {
                method: "PUT",
                headers: tt.headers,
                body: rt,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, Nr.t)(kr.p + (0, kr.t)(rt.size))
              }),
              kt = Bt.ok || 412 === Bt.status;
            return kt || console.warn(`A player report attachment's upload was answered ${Bt.status}`), kt
          } catch (Bt) {
            return console.warn("A player report attachment didn't upload", Bt instanceof Error ? Bt.name : ""), !1
          }
        }(tt, St) && Bt.add(tt.index))
      }))), rt.flatMap(((tt, rt) => Bt.has(rt) ? [] : [rt]))
    }

    function NB(tt) {
      if (!(tt instanceof Sr.c)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === tt.httpCode) {
        const rt = tt.responseBody,
          Bt = function(tt) {
            return "string" === typeof tt && Br.includes(tt)
          }(null === rt || void 0 === rt ? void 0 : rt.reason) ? rt.reason : "invalid";
        return "disabled" === Bt ? (function() {
          const tt = Rr();
          Hr = !0, tt && Er()
        }(), {
          ok: !1,
          reason: Bt
        }) : "rateLimited" === Bt ? {
          ok: !1,
          reason: Bt
        } : {
          ok: !1,
          reason: "refused",
          refusal: Bt
        }
      }
      return 429 === tt.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === tt.httpCode || 400 === tt.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function gB(tt) {
      return (0, Lr.postJsonWithMetricsCookiesAndJsonResponse)(`${gr.clientSideServerUrls.indexUrl}/index/player-report/submit`, tt, {
        retries: 0
      })
    }
    async function LB(tt) {
      try {
        if (!1 === or || Hr) return {
          ok: !1,
          reason: "disabled"
        };
        const Bt = {
            ...tt,
            text: tt.text.trim(),
            files: [...tt.files]
          },
          kt = kB(Bt, BB());
        if (null !== kt) return {
          ok: !1,
          reason: "refused",
          refusal: kt
        };
        const St = Bt.files.map((tt => ({
            contentType: tt.type,
            byteLength: tt.size
          }))),
          Nt = await qr(Bt.game).catch((tt => (console.warn("A player report's context couldn't be read", tt), {}))),
          gt = {
            kind: Bt.kind,
            category: Bt.category,
            text: Bt.text,
            attachments: St,
            context: Nt
          };
        let Lt;
        void 0 !== Bt.severity && (gt.severity = Bt.severity);
        try {
          Lt = await async function(tt) {
            const rt = xr(tt);
            try {
              return await gB(rt)
            } catch (Bt) {
              const kt = xr(tt, 0);
              if (!(Bt instanceof Sr.c) || 413 !== Bt.httpCode || JSON.stringify(kt) === JSON.stringify(rt)) throw Bt;
              return await gB(kt)
            }
          }(gt)
        } catch (rt) {
          return NB(rt)
        }
        const Yt = !0 === Lt.attachmentsRefused,
          Dt = Yt ? [] : await SB(Array.isArray(Lt.uploads) ? Lt.uploads : [], Bt.files);
        return {
          ok: !0,
          reportId: String(Lt.reportId),
          attachmentsFailed: Dt.length,
          attachmentsRefused: Yt
        }
      } catch (Bt) {
        return console.warn("A player report couldn't be sent", Bt instanceof Error ? Bt.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }

    function YB() {
      const [tt, rt] = (0, kt.useState)(tB);
      return (0, kt.useEffect)((() => {
        const tt = () => {
          rt(tB())
        };
        return tt(), Bt = tt, Gr.add(Bt), () => {
          Gr.delete(Bt)
        };
        var Bt
      }), []), tt
    }
    var DB = Bt(39149),
      dB = Bt(39155),
      xB = Bt(1902),
      nB = Bt(1815),
      UB = Bt(1912),
      MB = Bt(2241),
      iB = Bt(10678),
      WB = Bt(39191),
      fB = Bt(4641),
      KB = Bt(1338);

    function ZB(tt) {
      let {
        setApplySettingsCallback: rt
      } = tt;
      const {
        clientEscMenuOptions: Bt
      } = (0, Ut.j)(["clientEscMenuOptions"]), [St, Nt] = (0, kt.useState)(!1), [gt, Lt] = (0, kt.useState)(!1), [Yt, Dt] = (0, kt.useState)(6400), [dt, xt] = (0, kt.useState)(3600), [nt, Mt] = (0, kt.useState)(!1), [it, Wt] = (0, kt.useState)(!1);

      function ft(tt) {
        const rt = "screenshot" === tt ? Lt : Nt;
        rt(!0);
        const Bt = nt ? "normals" : it ? "depth" : null;
        WB.devTools.downloadScene(tt, {
          width: Yt,
          height: dt,
          colouring: Bt
        }).catch((tt => {
          console.error("Couldn't download the scene", tt)
        })).finally((() => {
          rt(!1)
        }))
      }
      return (0, KB.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, KB.jsxs)("div", {
          className: "SettingBox",
          children: [(0, KB.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, KB.jsx)(xB.g, {
            onClick: fB.g,
            children: "Open Console"
          })]
        }), (0, KB.jsx)(iB.c, {
          label: "Disable Ambient Occlusion",
          checked: Bt.disableAmbientOcclusion,
          onClick: tt => {
            Ut.e.setClientEscMenuOptions({
              disableAmbientOcclusion: tt
            }), rt(iB.m)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), WB.devTools.supports("ambientLight") && (0, KB.jsx)(iB.i, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: Bt.ambientLightIntensity,
          onChange: tt => {
            WB.devTools.setAmbientLightIntensity(tt).then((() => {
              Ut.e.setClientEscMenuOptions({
                ambientLightIntensity: tt
              })
            })).catch((tt => {
              console.error("Couldn't set the ambient light", tt)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), WB.devTools.supports("weaponRaycasts") && (0, KB.jsx)(iB.c, {
          label: "Show Weapon Raycasts",
          checked: Bt.showWeaponRaycasts,
          onClick: tt => {
            Ut.e.setClientEscMenuOptions({
              showWeaponRaycasts: tt
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, KB.jsx)(iB.c, {
          label: "Hide Nametags",
          checked: Bt.hideNametags,
          onClick: tt => {
            Ut.e.setClientEscMenuOptions({
              hideNametags: tt
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), WB.devTools.supports("sceneDownload") && (0, KB.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, KB.jsx)(iB.c, {
            label: "Apply normal-based coloring",
            checked: nt,
            onClick: tt => {
              Mt(tt), tt && Wt(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, KB.jsx)(iB.c, {
            label: "Apply depth-based coloring",
            checked: it,
            onClick: tt => {
              Wt(tt), tt && Mt(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, KB.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, KB.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, KB.jsx)(MB.e, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (tt, rt) => {
                const Bt = parseInt(tt) || 6400;
                Dt(Bt)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: Yt.toString()
            }), (0, KB.jsx)("span", {
              children: "X"
            }), (0, KB.jsx)(MB.e, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (tt, rt) => {
                const Bt = parseInt(tt) || 3600;
                xt(Bt)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: dt.toString()
            }), (0, KB.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, KB.jsxs)(xB.g, {
                onClick: () => {
                  ft("screenshot")
                },
                disabled: gt,
                children: [gt && (0, KB.jsx)(UB.c, {}), "Download Screenshot"]
              }), (0, KB.jsxs)(xB.g, {
                onClick: () => {
                  ft("glb")
                },
                disabled: St,
                children: [St && (0, KB.jsx)(UB.c, {}), "Download GLB"]
              })]
            })]
          }), (0, KB.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var XB = Bt(3871),
      QB = Bt(5902),
      wB = Bt(39040),
      hB = Bt(5047),
      OB = Bt(5057),
      jB = Bt(1525),
      PB = Bt(790),
      cB = Bt(1977),
      bB = Bt(4726);

    function mB() {
      const {
        t: tt
      } = (0, Dt.B)(), {
        userContext: rt
      } = (0, Nt.e)(), Bt = (0, cB.useNavigatePreserveSearch)();
      return (0, KB.jsxs)("div", {
        className: "AccountSettingsInGameNameRow",
        children: [(0, KB.jsx)("div", {
          className: "AccountSettingsInGameName",
          children: (0, jB.c)(rt.getPlayerName(), !Yt.featureFlags.canSeeRealPlayerNames)
        }), (0, KB.jsxs)(xB.X, {
          className: "AccountSettingsEditName",
          title: tt("playerProfile:changeName"),
          onClick: () => {
            (0, bB.i)(), Bt((0, PB.h)({
              name: rt.getPlayerName()
            }), {
              state: bB.c
            })
          },
          children: [(0, KB.jsx)(nB.b, {
            name: "pen"
          }), " ", tt("general:edit")]
        })]
      })
    }
    var yB = Bt(4662),
      FB = Bt(2802),
      pB = Bt(2923),
      aB = Bt(39019),
      sB = Bt(1960),
      CB = Bt(155),
      VB = Bt(446),
      TB = Bt(4285),
      uB = Bt(2728),
      JB = Bt(6880),
      AB = Bt(1491),
      qB = Bt(4884),
      zB = Bt(1781),
      lB = Bt(4825),
      oB = Bt(5286);

    function eB(tt) {
      let {
        preview: rt
      } = tt;
      const {
        t: Bt
      } = (0, Dt.B)(), kt = (0, oB.h)(rt, "store:retiredRankRefundText"), St = rt.premiumCurrency.toLocaleString();
      return (0, KB.jsx)(KB.Fragment, {
        children: Bt("store:retiredRankRefundText", {
          time: kt,
          amount: St,
          superFriendLimit: (0, AB.e)([VB.p.rank]),
          friendLimit: (0, AB.e)([])
        })
      })
    }

    function HB(tt, rt) {
      zB.NotificationProvider.showAlertPopup({
        title: tt,
        textOpts: rt,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function vB(tt, rt, Bt) {
      const kt = rt instanceof Sr.c ? rt.errorMessageForUser : null;
      null === kt && console.error(`Retired rank refund: ${tt} failed:`, rt), HB(null !== kt && void 0 !== kt ? kt : Bt)
    }

    function IB(tt) {
      let {
        className: rt
      } = tt;
      const {
        t: Bt
      } = (0, Dt.B)(), [St, Nt] = (0, kt.useState)(!1);
      return (0, KB.jsx)(xB.j, {
        className: rt,
        loading: St,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          Nt(!0), async function() {
            let tt;
            try {
              tt = await (0, qB.h)()
            } catch (rt) {
              return void vB("loading the preview", rt, "store:rankCheckFailed")
            }
            if (!0 === await zB.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, KB.jsx)(eB, {
                  preview: tt
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const tt = await (0, qB.n)();
              (await Lr.userContextManager.getCurrentUserContext()).setRanks(tt.ranks), lB.premiumCurrencyWalletStore.refresh(), HB("store:retiredRankRefunded", {
                title: {
                  amount: tt.premiumCurrency.toLocaleString()
                }
              })
            } catch (rt) {
              vB("refunding", rt, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            Nt(!1)
          }))
        },
        children: Bt("store:retiredRankRefund")
      })
    }
    var GB = Bt(4901),
      RB = Bt(6876),
      EB = Bt(6878);
    var tk = Bt(6741),
      rk = Bt(5051),
      Bk = Bt(4964),
      kk = Bt(2706),
      Sk = Bt(10287);
    var Nk = Bt(5279);

    function gk(tt) {
      var rt;
      let {
        className: Bt
      } = tt;
      const {
        t: kt
      } = (0, Dt.B)(), St = function() {
        const {
          userContext: tt
        } = (0, Nt.e)(), {
          superRankInfo: rt
        } = tt, Bt = (0, CB.kc)(rt) ? rt.tier : null, kt = null === Bt ? null : (0, VB.e)(Bt), St = null === kt ? null : {
          entitlementId: kt,
          placementId: (0, TB.q)(VB.c.id).placementId,
          renewalPlacementIdOf: tt => (0, Bk.b)({
            productId: tt
          }) ? kk.s : null
        }, gt = (0, Sk.f)(St, null !== Bt || tt.ranksMayChange);
        return {
          ...gt,
          tierId: null === gt.subscription ? null : Bt
        }
      }(), gt = null === St.tierId ? "" : kt((0, TB.q)(St.tierId).nameKey), Lt = null === (rt = St.subscription) || void 0 === rt ? void 0 : rt.info, Yt = void 0 !== Lt && (0, Bk.b)({
        productId: (0, Sk.e)(Lt)
      });
      return (0, KB.jsx)(Nk.h, {
        management: St,
        name: gt,
        weeklyName: Yt ? kt("store:weeklyPlan", {
          rank: gt
        }) : null,
        className: Bt
      })
    }
    var Lk = Bt(5261),
      Yk = Bt(3180),
      Dk = Bt(4860),
      dk = Bt(2662),
      xk = Bt(4930),
      nk = Bt(4833),
      Uk = Bt(2139),
      Mk = Bt(4974),
      ik = Bt(5265),
      Wk = Bt(5246);

    function fk(tt) {
      const {
        t: rt,
        selectedLanguage: Bt
      } = (0, Dt.B)(), {
        userContext: St
      } = (0, Nt.e)(), {
        superRankInfo: gt
      } = St, Lt = (0, dk.usePurchasesAllowed)(), Yt = tt && ((0, CB.kc)(gt) || St.ranksMayChange) && Lt, {
        accountId: dt,
        data: xt
      } = (0, nk.i)(Mk.d, Yt);
      if ((0, kt.useEffect)((() => {
          if (Yt) return Mk.d.watchAccount(), Mk.d.refreshOnPush(Uk.d, "billing")
        }), [Yt]), !Yt || !(0, CB.kc)(gt) || null === xt || dt !== St.whamm) return null;
      const nt = (0, VB.e)(gt.tier),
        Ut = null === nt ? null : (0, Wk.d)(xt, nt, Date.now());
      if (null === Ut) return null;
      const Mt = Ut.renews ? "store:renewsOn" : "store:endsOn",
        it = (0, Dt.e)(Bt.code, Mt, Ut.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        Wt = (0, dk.getBillingStore)(),
        ft = null !== Wt && (0, xk.h)(Wt) ? (0, ik.l)(xt, Wt) : null;
      return {
        text: rt(Mt, {
          date: it
        }),
        manageUrl: ft
      }
    }
    var Kk = Bt(5419),
      Zk = Bt(5498),
      Xk = Bt(1313),
      Qk = Bt.n(Xk);

    function wk(tt) {
      let {
        subscribable: rt,
        days: Bt,
        price: St,
        buying: Nt,
        onBuyDays: gt
      } = tt;
      const {
        t: Lt
      } = (0, Dt.B)(), [Yt, dt] = (0, kt.useState)(dk.subscriptionsSold), xt = (0, Kk.g)(rt && Yt), nt = rt && Yt && !xt;
      return (0, KB.jsxs)(KB.Fragment, {
        children: [rt && (0, KB.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, KB.jsx)(Zk.c, {
            onOfferedChange: dt,
            source: "accountSettings"
          })
        }), nt && (0, KB.jsx)(Kk.c, {
          days: Bt,
          price: St,
          disabled: Nt,
          onClick: gt
        }), !nt && (0, KB.jsxs)(xB.l, {
          className: Qk()("AccountSettingsHyperRankProlong", {
            GemSalientB: xt
          }),
          loading: Nt,
          onClick: gt,
          children: [(0, KB.jsx)(TB.j, {}), Lt("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: Bt,
            price: St
          })]
        })]
      })
    }
    var hk = Bt(1540),
      Ok = Bt(39045),
      jk = Bt(5819),
      Pk = Bt(4348);

    function ck() {
      const {
        t: tt
      } = (0, Dt.B)(), {
        data: rt,
        failed: Bt
      } = (0, nk.i)(jk.i, !0);
      return 0 === (null === rt || void 0 === rt ? void 0 : rt.length) || null === rt && !Bt ? null : (0, KB.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, KB.jsx)("div", {
          className: "AccountSettingsLabel",
          children: tt("paymentHistory:title")
        }), null === rt && Bt && (0, KB.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: tt("paymentHistory:loadFailed")
        }), null !== rt && (0, KB.jsx)("ul", {
          className: "PaymentHistoryList",
          children: rt.map((rt => (0, KB.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, KB.jsx)(Pk.b, {
              entry: rt
            }), (0, KB.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, KB.jsx)("div", {
                children: (0, Pk.f)(tt, rt)
              }), (0, KB.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(rt.at).toLocaleDateString(), "number" === typeof rt.orderId && ` \xb7 ${tt("paymentHistory:order",{orderId:rt.orderId})}`]
              })]
            })]
          }, (0, jk.e)(rt))))
        })]
      })
    }
    var bk = Bt(2698),
      mk = Bt(5237),
      yk = Bt(10262),
      Fk = Bt(10264),
      pk = Bt(10280),
      ak = Bt(10315),
      sk = Bt(3140),
      Ck = Bt(10291),
      Vk = Bt(4354),
      Tk = Bt(10308);

    function uk() {
      return bk.j ? (0, KB.jsx)(Jk, {}) : null
    }

    function Jk() {
      var tt, rt;
      const {
        t: Bt
      } = (0, Dt.B)(), {
        data: kt,
        failed: St
      } = (0, yk.h)(), Nt = (0, Sk.f)(Fk.l, !0), gt = null !== (tt = null === kt || void 0 === kt ? void 0 : kt.active) && void 0 !== tt ? tt : [], Lt = (0, pk.g)(Nt), Yt = (0, Fk.j)(Nt.subscription, null !== (rt = null === Lt || void 0 === Lt ? void 0 : Lt.movingTo) && void 0 !== rt ? rt : null, gt), dt = null !== kt && (kt.ownedCores > 0 || gt.length > 0) || null !== Nt.subscription && (null !== kt || St), xt = null !== kt && Nt.loaded && !dt, nt = (0, Tk.j)(xt);
      return dt || null !== nt ? (0, KB.jsxs)("div", {
        className: "SettingBox AccountSettingsMemberCores",
        children: [(0, KB.jsxs)("div", {
          className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
          children: [(0, KB.jsx)(Vk.f, {}), Bt("memberCores:planName"), null !== kt && kt.ownedCores > 0 && (0, KB.jsxs)("div", {
            className: "AccountSettingsMemberCoresFree",
            children: ["(", Bt("memberCores:freeCount", {
              free: String(kt.freeCores),
              owned: String(kt.ownedCores)
            }), ")"]
          })]
        }), null !== nt && (0, KB.jsxs)(KB.Fragment, {
          children: [(0, KB.jsx)("div", {
            className: "SettingNote",
            children: Bt("memberCores:getNote")
          }), (0, KB.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, KB.jsxs)(xB.l, {
              className: "AccountSettingsMemberCoresAction",
              to: sk.f,
              analyticsClick: {
                id: "settings.member_cores",
                value: "get"
              },
              onClick: Mt.d,
              children: [(0, KB.jsx)(Vk.f, {}), Bt("memberCores:fromPrice", {
                price: (0, mk.f)(Bt, nt.smallestPlan, "long")
              })]
            })
          })]
        }), dt && (0, KB.jsxs)(KB.Fragment, {
          children: [(0, KB.jsx)(Ck.e, {
            management: Nt,
            backsMemberships: null === kt || gt.length > 0
          }), null === kt && (0, KB.jsx)("div", {
            className: "SettingNote",
            children: Bt("memberCores:loadFailed")
          }), gt.length > 0 && (0, KB.jsxs)("div", {
            className: "AccountSettingsMemberCoresList",
            children: [(0, yk.e)(kt, Nt) && (0, KB.jsx)("div", {
              className: "SettingNote",
              children: Bt("memberCores:coresEnded")
            }), gt.map((tt => {
              var rt;
              return (0, KB.jsx)(ak.b, {
                delegation: tt,
                endsAt: null !== (rt = Yt.get(tt.delegationId)) && void 0 !== rt ? rt : null,
                compact: !0
              }, tt.delegationId)
            }))]
          }), (0, KB.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, KB.jsx)(xB.j, {
              className: "AccountSettingsMemberCoresAction",
              to: sk.f,
              analyticsClick: {
                id: "settings.member_cores",
                value: "mine"
              },
              onClick: Mt.d,
              children: Bt("memberCores:title")
            })
          })]
        })]
      }) : null
    }
    var Ak = Bt(2939),
      qk = Bt(39202),
      zk = Bt(39206);

    function lk() {
      zB.NotificationProvider.showCustomPopup({
        body: tt => (0, KB.jsx)(zk.c, {
          initialCode: null,
          onSpend: () => {
            tt(), (0, Yk.m)({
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

    function ek() {
      const {
        t: tt
      } = (0, Dt.B)();
      return (0, qk.g)() ? (0, KB.jsxs)("div", {
        className: "SettingBox",
        children: [(0, KB.jsx)("div", {
          className: "AccountSettingsLabel",
          children: tt("giftCardRedeem:settingsLabel")
        }), (0, KB.jsx)(Ak.e, {
          onClick: lk,
          children: tt("giftCardRedeem:link")
        })]
      }) : null
    }
    var Hk = Bt(5509),
      vk = Bt(1501),
      Ik = Bt(7387),
      Gk = Bt(1110),
      Rk = Bt(1745),
      Ek = Bt(2976),
      tS = Bt(4585);
    const rS = {
      appStore: {
        name: ik.q.appStore,
        ...ft.Bc.appStore
      },
      googlePlay: {
        name: ik.q.googlePlay,
        ...ft.Bc.googlePlay
      },
      discord: {
        name: ik.q.discord,
        ...ft.Bc.discord
      }
    };

    function BS(tt) {
      let {
        warnings: rt,
        subscriptions: Bt
      } = tt;
      const {
        t: kt
      } = (0, Dt.B)();
      return (0, KB.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [rt.map((tt => (0, KB.jsx)("div", {
          className: "DeleteAccountSubtitleWarning",
          children: kt(tt)
        }, tt))), null === Bt && (0, KB.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: kt("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== Bt && Bt.length > 0 && (0, KB.jsxs)(KB.Fragment, {
          children: [(0, KB.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: kt("auth:deleteAccountStoreSubscriptions")
          }), (0, KB.jsx)(tS.d, {
            className: "DeleteAccountSubtitleLinks",
            links: Bt.map((tt => {
              let {
                store: rt,
                managementUrl: Bt
              } = tt;
              return {
                ...rS[rt],
                url: Bt
              }
            }))
          })]
        })]
      })
    }

    function kS(tt) {
      let {
        deletion: rt
      } = tt;
      const {
        t: Bt,
        selectedLanguage: kt
      } = (0, Dt.B)(), St = tt => null === tt ? "" : (0, Dt.e)(kt.code, rt.message, tt, {
        dateStyle: "medium"
      });
      return (0, KB.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [Bt(rt.message, {
          date: St(rt.erasesAt),
          until: St(rt.keptUntil),
          reviewDate: St(rt.reviewAt)
        }), (0, KB.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: Bt("auth:accountDeletionFooter")
        })]
      })
    }
    var SS = Bt(7419);

    function NS() {
      const {
        userContext: tt,
        isUserContextUpdating: rt
      } = (0, Nt.e)(), {
        t: Bt
      } = (0, Dt.B)(), [St, gt] = (0, kt.useState)(!1), [Lt, dt] = (0, kt.useState)(null), [xt, nt] = (0, kt.useState)(null), Mt = (0, Ek.d)(), it = rt || St, Wt = St || rt && (null === xt || void 0 === xt ? void 0 : xt.account) === tt.whamm;
      return (0, KB.jsxs)("div", {
        className: "AccountSettingsDeleteAccount",
        children: [(0, KB.jsxs)(Ak.e, {
          onClick: async function() {
            if (!St) {
              gt(!0);
              try {
                const rt = await async function() {
                  const [rt, kt] = await Promise.all([(0, ik.c)(), LS(tt)]);
                  if (!Mt.current) return vk.b.ok();
                  const St = (0, jB.c)(tt.getPlayerName(), !Yt.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await zB.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: St
                        }
                      },
                      subtitle: (0, KB.jsx)(BS, {
                        warnings: gS(tt.hasLogin(), kt),
                        subscriptions: rt
                      }),
                      confirmText: "auth:deleteAccount",
                      tone: "destructive",
                      typedConfirm: kt ? Bt("auth:deleteAccountTypedConfirm", {
                        playerName: St
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return vk.b.ok();
                  const Nt = await (0, Lr.postJsonWithMetricsCookiesAndJsonResponse)(`${gr.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: Ut.e.get("gameState")
                  }, {
                    retries: 3
                  }, tt.getMetricsCookies());
                  if (Nt.error) return vk.b.error(Nt.error);
                  const {
                    deletion: gt
                  } = Nt;
                  return await zB.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, KB.jsx)(kS, {
                      deletion: gt
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, Zt.isDiscordClient)() && (0, Rk.x)("User deleted their account"), SS.d.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), nt({
                    account: tt.whamm
                  }), (0, Ik.f)(tt.whamm, {
                    keepStoredGuest: !0
                  }), vk.b.ok()
                }(), kt = rt.isError() ? rt.asError().message : null;
                dt(kt)
              } catch (rt) {
                console.error("Failed to delete account:", rt), dt(Bt("auth:genericDeleteAccountError"))
              }
              gt(!1)
            }
          },
          className: "AccountSettingsDeleteAccountLink",
          disabled: it,
          children: [Bt("auth:deleteAccount"), Wt ? (0, KB.jsx)("span", {
            className: "DeletingAccountLoader",
            children: (0, KB.jsx)(UB.c, {})
          }) : (0, KB.jsx)(nB.b, {
            name: "arrow-up-right-from-square"
          })]
        }), Lt && (0, KB.jsx)("div", {
          className: "DeleteAccountError",
          children: Lt
        })]
      })
    }

    function gS(tt, rt) {
      const Bt = tt ? ["auth:deleteAccountPromptWarning"] : [rt ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"];
      return (0, Zt.isDiscordClient)() ? [...Bt, "auth:discordActivityKickWarning"] : Bt
    }
    async function LS(tt) {
      try {
        const {
          accountCreatedAt: rt
        } = await (0, Gk.i)(sB.e.getPlayerProfile(tt, {
          lowerCaseName: tt.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== rt && Date.now() - rt >= 7 * CB.d
      } catch (rt) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", rt), !0
      }
    }
    var YS = Bt(5588),
      DS = Bt(6695),
      dS = Bt(6693);

    function xS() {
      const {
        t: tt
      } = (0, Dt.B)(), {
        blockNonFriends: rt
      } = (0, Ut.j)(["blockNonFriends"]), {
        userContext: Bt
      } = (0, Nt.e)(), [St, gt] = (0, kt.useState)(!1), [Lt, Yt] = (0, kt.useState)(!1);
      return (0, KB.jsx)(iB.c, {
        label: tt("settingsMenu:blockNonFriends"),
        circleInfoText: tt("settingsMenu:blockNonFriendsInfo"),
        note: Lt ? tt("settingsMenu:blockNonFriendsFailed") : void 0,
        checked: rt,
        disabled: St,
        onClick: tt => {
          (0, Ct.reportAnalyticsClick)({
            id: "social.block_non_friends",
            value: tt ? "on" : "off"
          }), gt(!0), Yt(!1), sB.e.setBlockNonFriends(Bt, tt).then((() => {
            Ut.e.set({
              blockNonFriends: tt
            })
          })).catch((tt => {
            console.error("[BlockNonFriendsCheckbox] Failed to change blocking non-friends", tt), Yt(!0)
          })).finally((() => {
            gt(!1)
          }))
        }
      })
    }

    function nS() {
      const {
        t: tt
      } = (0, Dt.B)(), {
        data: rt,
        failed: Bt
      } = (0, nk.i)(YS.e, !0), kt = null === rt ? null : (0, YS.f)(rt);
      return (0, KB.jsxs)(KB.Fragment, {
        children: [(0, KB.jsx)(xS, {}), (0, KB.jsxs)("div", {
          className: "SettingBox BlockedAndIgnoredPlayers",
          children: [(0, KB.jsx)("div", {
            className: "AccountSettingsLabel",
            children: tt("settingsMenu:blockedAndIgnoredPlayers")
          }), null === kt && !Bt && (0, KB.jsx)(UB.c, {}), null === kt && Bt && (0, KB.jsxs)("div", {
            className: "BlockedAndIgnoredPlayersError",
            children: [tt("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, KB.jsx)(xB.g, {
              className: "SmallTextLight",
              onClick: () => {
                YS.e.refresh()
              },
              children: tt("general:tryAgain")
            })]
          }), 0 === (null === kt || void 0 === kt ? void 0 : kt.length) && (0, KB.jsx)("div", {
            className: "BlockedAndIgnoredPlayersEmpty",
            children: tt("settingsMenu:noBlockedOrIgnoredPlayers")
          }), null !== kt && kt.length > 0 && (0, KB.jsx)("ul", {
            className: "BlockedAndIgnoredPlayersList",
            children: kt.map((rt => {
              let {
                name: Bt,
                exclusion: kt
              } = rt;
              const St = dS.e[kt];
              return (0, KB.jsxs)("li", {
                className: "BlockedAndIgnoredPlayer",
                children: [(0, KB.jsx)("div", {
                  className: "BlockedAndIgnoredPlayerName",
                  children: Bt
                }), (0, KB.jsx)(xB.j, {
                  className: "SmallTextLight",
                  onClick: () => {
                    (0, DS.f)(St, Bt, {
                      chatMessage: null
                    })
                  },
                  children: tt(dS.h[St].text)
                })]
              }, Bt)
            }))
          })]
        })]
      })
    }
    const US = (0, kt.memo)((function(tt) {
      var rt;
      let {
        inGame: Bt
      } = tt;
      const {
        t: St,
        selectedLanguage: gt
      } = (0, Dt.B)(), {
        hideSocialLocationFrom: Lt
      } = (0, Ut.j)(["hideSocialLocationFrom"]), dt = (0, dk.usePurchasesAllowed)(), xt = (0, Hk.j)();
      (0, rk.h)();
      const nt = (0, XB.e)(),
        {
          userContext: Mt,
          isUserContextUpdating: it
        } = (0, Nt.e)();
      (0, yB.h)();
      const Wt = (0, CB.Wb)((0, Dt.m)(gt.code, "general:timeLeft"), Mt.superRankInfo),
        ft = null === (rt = fk(!0)) || void 0 === rt ? void 0 : rt.text,
        Kt = Date.now(),
        Zt = (0, uB.i)(Kt),
        Xt = (0, TB.w)(Kt),
        Qt = (0, uB.f)(Kt),
        wt = (0, TB.q)(Zt.id),
        {
          purchasing: ht,
          error: Ot,
          purchase: jt
        } = (0, hB.b)(OB.c),
        Pt = Qt && (0, KB.jsxs)(xB.l, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, Dk.b)({
              productId: Xt.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, KB.jsx)(TB.j, {}), St(wt.giftKey)]
        }),
        ct = (0, TB.m)(Mt.getPlayerRanks(), Kt),
        bt = (0, TB.s)(Mt.superRankInfo, Kt),
        mt = function() {
          var tt;
          return (0, GB.d)(zr.db, (null !== (tt = (0, EB.d)()) && void 0 !== tt ? tt : RB.j).settingsLine)
        }(),
        yt = (0, tk.c)(null !== bt && void 0 !== bt ? bt : Kt, "superRankEnds:settingsLine"),
        Ft = Zt.id !== VB.p.id || (0, CB.kc)(Mt.superRankInfo),
        pt = Ft && !ct && (0, CB.kc)(Mt.superRankInfo) ? Mt.superRankInfo : null,
        st = Wt ? St("general:timeLeft", {
          time: Wt
        }) : !(Ft && dt) && ft,
        [Vt, Tt] = (0, kt.useState)(!1),
        ut = (0, kt.useRef)(null);
      (0, QB.b)(ut, Bt);
      const Jt = (0, FB.g)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        At = Mt !== Lr.NULL_USER_CONTEXT && !Mt.isLoggedIn() && 0 !== (null === Jt || void 0 === Jt ? void 0 : Jt.length),
        [qt, zt] = (0, kt.useState)([]),
        [lt, ot] = (0, kt.useState)(!1),
        et = Mt.playerHasRank("youtuber"),
        Ht = (0, kt.useCallback)((() => sB.e.getPlayerProfile(Mt, {
          lowerCaseName: Mt.getPlayerName().toLowerCase()
        }).then((tt => {
          zt(tt.socialLinks)
        })).catch((tt => {
          console.error("Failed to refresh social links", tt)
        }))), [Mt]);
      (0, kt.useEffect)((() => {
        const tt = setInterval(nt, 1e3);
        return () => {
          clearInterval(tt)
        }
      }), [nt]), (0, kt.useEffect)((() => {
        if (!et || it) return;
        let tt = !1;
        return ot(!0), zt([]), sB.e.getPlayerProfile(Mt, {
          lowerCaseName: Mt.getPlayerName().toLowerCase()
        }).then((rt => {
          tt || zt(rt.socialLinks)
        })).catch((tt => {
          console.error("Failed to load social links", tt)
        })).finally((() => {
          tt || ot(!1)
        })), () => {
          tt = !0
        }
      }), [et, it, Mt]);
      const vt = (0, KB.jsxs)("div", {
        className: "AccountSettingsLabel AccountSettingsNameLabel",
        children: [St("homePage:discordNamePopupTitle"), (0, KB.jsxs)(cB.LinkPreserveSearch, {
          className: "AccountSettingsViewProfile",
          to: (0, PB.h)({
            name: Mt.getPlayerName()
          }),
          showPress: !0,
          ...(0, yB.f)(Mt, {
            closeMenus: !Bt,
            plainClicksOnly: !0
          }),
          children: [(0, KB.jsx)(nB.b, {
            name: "arrow-up-right-from-square"
          }), " ", St(Bt ? "profileCard:viewProfileLeavesGame" : "profileCard:viewProfile")]
        })]
      });
      return (0, KB.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [Bt && (0, KB.jsx)(hk.d, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: St("settingsMenu:accountSettingsInGameWarning")
        }), Bt && (0, KB.jsxs)("div", {
          className: "SettingBox AccountSettingsInGameProfile SmallTextLight",
          children: [vt, (0, KB.jsx)(mB, {})]
        }), (0, KB.jsxs)("div", {
          ref: ut,
          className: Qk()("AccountSettingsLockable", {
            AccountSettingsLocked: Bt
          }),
          "data-pad-ignore": Bt || void 0,
          children: [!Bt && (0, KB.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [vt, (0, KB.jsx)(aB.b, {})]
          }), (0, KB.jsx)(iB.c, {
            label: (() => {
              if ((0, AB.q)(Lt)) {
                const tt = (0, Dt.m)(gt.code, "general:timeLeft"),
                  rt = (0, CB.O)(tt, Date.now(), Lt + AB.p);
                return `${St("settingsMenu:hideSocialLocation")} (${St("general:timeLeft",{time:rt})})`
              }
              return St("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const tt = !(0, AB.q)(Lt);
              (0, Ct.reportAnalyticsClick)({
                id: "social.hide_location",
                value: tt ? "on" : "off"
              }), Tt(!0), sB.e.setHideSocialLocation(Mt, tt).then((() => {
                Ut.e.set({
                  hideSocialLocationFrom: tt ? Date.now() : null
                })
              })).finally((() => {
                Tt(!1)
              }))
            },
            checked: (0, AB.q)(Lt),
            disabled: Vt
          }), et && (0, KB.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, KB.jsx)("div", {
              className: "AccountSettingsLabel",
              children: St("settingsMenu:socialLinks")
            }), lt && (0, KB.jsx)(UB.c, {}), !lt && (0, KB.jsx)(Ok.e, {
              socialLinks: qt,
              editable: !0,
              userContext: Mt,
              onLinksUpdated: Ht
            })]
          }), !Bt && (0, KB.jsxs)("div", {
            className: "SettingBox",
            children: [(0, KB.jsx)("div", {
              className: "AccountSettingsLabel",
              children: St(At ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, KB.jsx)(pB.e, {
              showProgressUpdateMessage: !0,
              withLostAccountLink: !0
            }), (0, wB.f)(Mt) && (0, KB.jsxs)(KB.Fragment, {
              children: [(0, KB.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, KB.jsx)(wB.b, {
                className: "AccountSettingsSignedInButton"
              })]
            }), (0, KB.jsx)(NS, {})]
          }), Bt && (0, KB.jsx)(NS, {}), null !== pt && (0, KB.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, KB.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, KB.jsx)(TB.i, {
                tierId: pt.tier
              })
            }), (0, KB.jsx)(gk, {})]
          }), !ct && dt && (0, KB.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, KB.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, KB.jsx)(TB.i, {
                tierId: Zt.id
              })
            }), null !== bt && (0, KB.jsx)(JB.b, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: bt,
              timeLeft: mt ? yt : void 0
            }), (0, KB.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, KB.jsxs)(xB.l, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, Yk.m)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, KB.jsx)(TB.j, {}), St(null !== bt ? "store:upgradeToHyperRank" : wt.getKey)]
              }), null !== bt && (0, KB.jsx)(IB, {
                className: "AccountSettingsHyperRankProlong"
              }), Pt]
            }), (0, KB.jsx)(Hk.e, {
              ...xt
            })]
          }), ct && (0, KB.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, KB.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, KB.jsx)(TB.i, {
                tierId: Zt.id
              }), st && (0, KB.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", st, ")"]
              })]
            }), Ft && (0, KB.jsx)(gk, {}), dt && Qt && (0, KB.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, CB.kc)(Mt.superRankInfo) && (0, KB.jsx)(wk, {
                subscribable: Zt.id === VB.c.id,
                days: Xt.product.days,
                price: Xt.price,
                buying: ht,
                onBuyDays: () => {
                  jt(Xt.id, "accountSettings")
                }
              }), Pt]
            }), Ot && (0, KB.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: St(Ot)
            }), (0, KB.jsx)(Hk.e, {
              ...xt
            })]
          }), (0, KB.jsx)(Lk.d, {
            className: "SettingBox",
            labelClassName: "AccountSettingsLabel"
          }), (0, KB.jsx)(uk, {}), (0, KB.jsx)(ek, {}), (0, KB.jsx)(ck, {}), Yt.featureFlags.useSocialFeatures && (0, KB.jsx)(nS, {})]
        })]
      })
    }));
    var MS = Bt(39230),
      iS = Bt(5453),
      WS = Bt(39244),
      fS = Bt(2625),
      KS = Bt(13336),
      ZS = Bt(39250);

    function XS() {
      const {
        t: tt
      } = (0, Dt.B)();
      return (0, fS.h)("localPlayerAlive") ? (0, KB.jsx)(KS.c, {
        icon: "camera-alt",
        title: tt("screenshotMode:title"),
        sub: tt("screenshotMode:entrySub"),
        onClick: ZS.f
      }) : null
    }
    var QS = Bt(39263),
      wS = Bt(39265);
    const hS = [.8, .9, 1, 1.1, 1.25];

    function OS(tt, rt) {
      if (null !== tt && "site" !== tt) return rt("disableChat" === tt ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
    }
    const jS = (0, kt.memo)((function(tt) {
      let {
        inGame: rt
      } = tt;
      const {
        t: Bt,
        selectedLanguage: kt
      } = (0, Dt.B)(), {
        clientEscMenuOptions: St,
        showDebugOverlay: Nt,
        isTouchScreen: gt
      } = (0, Ut.j)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), dt = (0, Lt.n)("hideCoordinates"), xt = (0, WS.k)(), nt = (0, wS.e)(St, gt);
      let Mt = "settingsMenu:showCoordinates",
        it = "settingsMenu:showChunkCoordinates";

      function Wt(tt) {
        const rt = new Intl.DisplayNames([tt], {
          type: "language"
        }).of(tt);
        return rt.charAt(0).toUpperCase() + rt.slice(1)
      }
      return dt && (Mt = "settingsMenu:showCoordinatesHidden", it = "settingsMenu:showChunkCoordinatesHidden"), (0, KB.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [rt && Yt.featureFlags.canUseInviteLinks && (0, KB.jsxs)("div", {
          className: "SettingBox",
          children: [(0, KB.jsx)("div", {
            className: "SettingsMenuInviteHeader",
            children: Bt("settingsMenu:inviteLink")
          }), (0, KB.jsx)(MS.h, {})]
        }), (0, KB.jsxs)("div", {
          className: "SettingBox",
          children: [(0, KB.jsx)("div", {
            className: "SliderText SettingsMenuLanguageLabel",
            children: Bt("settingsMenu:language")
          }), (0, KB.jsx)(iS.e, {
            options: Object.entries(Dt.i).map((tt => {
              let [rt, Bt] = tt;
              return {
                label: (0, KB.jsxs)("div", {
                  className: "SettingsMenuLanguageOption",
                  children: [(0, KB.jsx)("img", {
                    src: Bt.flagImg,
                    alt: "flag"
                  }), (0, KB.jsxs)("span", {
                    children: [Wt(rt), " ", (0, KB.jsxs)("span", {
                      className: "SettingsMenuLanguageOptionCode",
                      children: ["(", rt, ")"]
                    })]
                  })]
                }),
                value: rt
              }
            })),
            value: kt.code,
            onChange: tt => {
              Xr.d.get().setCurrentLanguage(tt.value)
            }
          })]
        }), (0, KB.jsx)(iB.e, {
          label: Bt("settingsMenu:uiSize"),
          options: hS.map((tt => ({
            value: String(tt),
            label: `${Math.round(100*tt)}%`
          }))),
          value: String(St.uiSize),
          onChange: tt => {
            Ut.e.setClientEscMenuOptions({
              uiSize: Number(tt)
            })
          },
          circleInfoText: Bt("settingsMenu:uiSizeInfo")
        }), rt && gt && (0, QS.d)() && (0, KB.jsx)(XS, {}), !(0, Yt.isMobileApp)() && (0, sr.j)() && Yt.featureFlags.useForceRotateForceFullscreenOverlay && (0, KB.jsx)(iB.c, {
          label: Bt("settingsMenu:disableFullscreenMode"),
          checked: St.disableFullscreen,
          onClick: tt => {
            Ut.e.setClientEscMenuOptions({
              disableFullscreen: tt
            })
          }
        }), (0, KB.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, KB.jsx)(iB.c, {
            label: Bt(Mt),
            checked: St.showCoordinates,
            onClick: tt => {
              Ut.e.setClientEscMenuOptions({
                showCoordinates: tt
              })
            },
            disabled: dt
          }), (0, KB.jsx)(iB.c, {
            label: Bt(it),
            checked: St.showChunkCoordinates,
            onClick: tt => {
              Ut.e.setClientEscMenuOptions({
                showChunkCoordinates: tt
              })
            },
            disabled: dt
          }), (0, KB.jsx)(iB.c, {
            label: Bt("settingsMenu:showFps"),
            checked: St.showFPS,
            onClick: tt => {
              Ut.e.setClientEscMenuOptions({
                showFPS: tt
              })
            }
          }), St.experimentalNewHud && (0, KB.jsx)(iB.e, {
            label: Bt("hudInfo:position"),
            options: ft.Qb.filter((tt => (0, wS.c)(tt, gt))).map((tt => ({
              value: tt,
              label: Bt(`hudInfo:${tt}`)
            }))),
            value: nt,
            onChange: tt => {
              !async function(tt) {
                if ("topRight" === tt) {
                  const tt = zB.NotificationProvider.showPromptPopup({
                    title: "hudInfo:topRightPopupTitle",
                    subtitle: "hudInfo:topRightNote",
                    confirmText: "hudInfo:topRightPopupConfirm",
                    confirmTooltip: "",
                    cancelText: "general:cancel",
                    cancelTooltip: "",
                    unlockPointerKey: "hudInfoTopRightPopup"
                  });
                  if (!0 !== await tt.getResult()) return
                }
                Ut.e.setClientEscMenuOptions({
                  hudInfoPosition: tt
                })
              }(tt)
            },
            circleInfoText: Bt("hudInfo:positionInfo"),
            note: "topRight" === nt ? Bt("hudInfo:topRightNote") : void 0
          }), "site" !== xt && (0, KB.jsx)(iB.c, {
            label: Bt("settingsMenu:showChat"),
            checked: null === xt && St.showChat,
            onClick: tt => {
              Ut.e.setClientEscMenuOptions({
                showChat: tt
              })
            },
            disabled: null !== xt,
            note: OS(xt, Bt)
          }), (0, KB.jsx)(iB.c, {
            label: Bt("settingsMenu:showDebugOverlay"),
            checked: Nt,
            onClick: tt => {
              Ut.e.set({
                showDebugOverlay: tt
              })
            }
          }), (0, KB.jsx)(iB.c, {
            label: Bt("settingsMenu:showNewItemIndicator"),
            checked: St.showNewItemIndicator,
            onClick: tt => {
              Ut.e.setClientEscMenuOptions({
                showNewItemIndicator: tt
              })
            }
          }), (0, KB.jsx)(iB.c, {
            label: Bt("settingsMenu:showTeamSymbols"),
            checked: St.showTeamSymbols,
            onClick: tt => {
              Ut.e.setClientEscMenuOptions({
                showTeamSymbols: tt
              })
            },
            circleInfoText: Bt("settingsMenu:showTeamSymbolsInfo")
          })]
        }), (0, KB.jsx)(iB.c, {
          label: Bt("settingsMenu:legacyNavigationBar"),
          checked: St.legacyNavigationBar,
          onClick: tt => {
            Ut.e.setClientEscMenuOptions({
              legacyNavigationBar: tt
            })
          },
          circleInfoText: Bt("settingsMenu:legacyNavigationBarInfo")
        }), (0, KB.jsx)(iB.c, {
          label: Bt("newHud:setting"),
          checked: St.experimentalNewHud,
          onClick: tt => {
            Ut.e.setClientEscMenuOptions({
              experimentalNewHud: tt
            }), (0, Ct.reportAnalyticsClick)({
              id: "settings.new_hud",
              value: tt ? "on" : "off"
            })
          },
          circleInfoText: Bt("newHud:settingInfo")
        })]
      })
    }));

    function PS(tt) {
      return `${Math.round(100*tt)}%`
    }
    const cS = (0, kt.memo)((function() {
      const {
        t: tt
      } = (0, Dt.B)(), {
        soundVolume: rt,
        musicVolume: Bt,
        clientEscMenuOptions: kt
      } = (0, Ut.j)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, KB.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, KB.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, KB.jsx)(iB.i, {
            name: tt("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Bt,
            onChange: tt => {
              Ut.e.set({
                musicVolume: Math.round(100 * tt) / 100
              })
            },
            format: PS
          }), (0, KB.jsx)(iB.i, {
            name: tt("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: rt,
            onChange: tt => {
              Ut.e.set({
                soundVolume: Math.round(100 * tt) / 100
              })
            },
            format: PS
          })]
        }), (0, KB.jsx)(iB.c, {
          label: tt("settingsMenu:showSoundDirections"),
          checked: kt.showSoundDirections,
          onClick: tt => {
            Ut.e.setClientEscMenuOptions({
              showSoundDirections: tt
            })
          },
          circleInfoText: tt("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var bS = Bt(1085),
      mS = Bt(3157),
      yS = Bt(3146);
    const FS = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function pS() {
      const {
        t: tt
      } = (0, Dt.B)(), rt = (0, Ek.d)(), {
        mobilePushNotificationsCanAsk: Bt
      } = (0, Ut.j)(["mobilePushNotificationsCanAsk"]), [St, Nt] = (0, kt.useState)(null), [gt, Lt] = (0, kt.useState)(!1), [Yt, dt] = (0, kt.useState)(null), [xt, nt] = (0, kt.useState)(!1), Mt = (0, kt.useCallback)((() => {
        (0, mS.b)().then((tt => {
          rt.current && (Nt(tt), Lt(!1))
        })).catch((tt => {
          console.error("Failed to load push notification targets:", tt), rt.current && Lt(!0)
        }))
      }), [rt]), it = (0, kt.useCallback)((() => {
        (0, yS.f)().then((tt => {
          rt.current && dt((() => tt))
        }))
      }), [rt]);
      (0, kt.useEffect)((() => {
        Mt()
      }), [Mt]), (0, kt.useEffect)((() => {
        it()
      }), [it, Bt]), (0, Wt.e)(mS.g, Mt);
      const ft = null === St ? [] : Object.keys(FS).filter((tt => St[tt] > 0));
      return (0, KB.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, KB.jsx)("div", {
          className: "SliderText",
          children: tt("notificationSettings:pushNotifications")
        }), null === St && gt && (0, KB.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: tt("notificationSettings:pushTargetsLoadFailed")
        }), null !== St && 0 === ft.length && (0, KB.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: tt("notificationSettings:pushTargetsNone")
        }), ft.length > 0 && (0, KB.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: ft.map((rt => {
            var Bt;
            return (0, KB.jsx)("li", {
              children: tt(FS[rt], {
                count: null !== (Bt = null === St || void 0 === St ? void 0 : St[rt]) && void 0 !== Bt ? Bt : 0
              })
            }, rt)
          }))
        }), null !== Yt && (0, KB.jsx)(xB.g, {
          className: "PushNotificationSettingsButton",
          loading: xt,
          onClick: () => {
            nt(!0), Yt().catch((tt => {
              console.error("Failed to turn on push notifications:", tt)
            })).finally((() => {
              rt.current && (nt(!1), it())
            }))
          },
          children: tt("notificationSettings:pushTurnOn")
        })]
      })
    }
    var aS = Bt(4739),
      sS = Bt(3120),
      CS = Bt(2153);
    async function VS() {
      return "dailyDropReminderAsked_" + (await Lr.userContextManager.getCurrentUserContext()).whamm
    }

    function TS(tt) {
      return async function(tt) {
        if (tt.remindersOn || (0, Ut.g)(Ut.e.get("gameState"))) return null;
        const rt = await VS();
        if (null !== Ot.i.getItem(rt)) return null;
        const [Bt, kt] = await Promise.all([(0, yS.f)().catch((tt => (console.error("Couldn't tell whether this device can take push notifications:", tt), null))), uS()]);
        if (null === Bt && !kt) return null;
        if (null !== Bt && ((0, sS.b)() || (0, yS.h)())) return null;
        return {
          askedKey: rt,
          requester: Bt
        }
      }(tt).catch((tt => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", tt), null)))
    }

    function uS() {
      return (0, mS.b)().then((tt => tt.app + tt.browser + tt.msnPlay > 0), (tt => (console.error("Couldn't tell where push notifications reach this account:", tt), !0)))
    }
    async function JS(tt) {
      const rt = (0, aS.r)({
          remindersOn: !0
        }),
        Bt = null === tt ? Promise.resolve() : tt(),
        [kt, St] = await Promise.allSettled([rt, Bt]);
      "rejected" === kt.status && console.error("Failed to turn on Lucky Skin Block reminders:", kt.reason), "rejected" === St.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", St.reason), "rejected" !== kt.status && "rejected" !== St.status || CS.m.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const AS = {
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
      qS = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function zS(tt) {
      let {
        setting: rt,
        value: Bt
      } = tt;
      const {
        t: St
      } = (0, Dt.B)(), Nt = (0, Ek.d)(), [gt, Lt] = (0, kt.useState)(null), [Yt, dt] = (0, kt.useState)(!1), [xt, nt] = (0, kt.useState)(null);
      return (0, kt.useEffect)((() => {
        "remindersOn" === rt && (0, yS.f)().then((tt => {
          Nt.current && nt((() => tt))
        }), (tt => {
          console.error("Couldn't tell whether this device can take push notifications:", tt)
        }))
      }), [rt, Nt]), (0, KB.jsx)(iB.c, {
        className: Qk()({
          DailyDropSettingFailed: Yt
        }),
        label: St(qS[rt].label),
        checked: null !== gt && void 0 !== gt ? gt : Bt,
        note: Yt ? St("dailyDrop:settingFailed") : void 0,
        onClick: tt => {
          null === gt && (Lt(tt), dt(!1), tt && null !== xt && xt().catch((tt => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", tt)
          })), (0, aS.q)("daily_drop.setting", `${qS[rt].reportAs}_${tt?"on":"off"}`), "remindersOn" === rt && VS().then((tt => {
            Ot.i.setItem(tt, !0)
          }), (tt => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", tt)
          })), (0, aS.r)("hidden" === rt ? {
            hidden: tt
          } : {
            remindersOn: tt
          }).catch((tt => {
            console.error(`Failed to save the Lucky Skin Block's ${rt} setting:`, tt), Nt.current && dt(!0)
          })).finally((() => {
            Nt.current && Lt(null)
          })))
        }
      })
    }
    const lS = (0, kt.memo)((function() {
      const {
        t: tt
      } = (0, Dt.B)(), {
        clientEscMenuOptions: rt
      } = (0, Ut.j)(["clientEscMenuOptions"]), {
        userContext: Bt
      } = (0, Nt.e)(), kt = Bt.dailyDrop;
      return (0, KB.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Yt.featureFlags.useSocialFeatures && (0, KB.jsx)(iB.e, {
          label: tt("notificationSettings:friendRequests"),
          options: bS.b.map((rt => ({
            value: rt,
            label: tt(AS[rt].label)
          }))),
          value: rt.friendRequestNotifications,
          onChange: tt => {
            Ut.e.setClientEscMenuOptions({
              friendRequestNotifications: tt
            })
          },
          circleInfoText: (0, KB.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: bS.b.map((rt => (0, KB.jsxs)("div", {
              children: [(0, KB.jsx)("b", {
                children: tt(AS[rt].label)
              }), ": ", tt(AS[rt].info)]
            }, rt)))
          })
        }), Yt.featureFlags.useSocialFeatures && (0, KB.jsx)(iB.c, {
          label: tt("settingsMenu:showFriendOnlineToasts"),
          checked: rt.showFriendOnlineToasts,
          onClick: tt => {
            Ut.e.setClientEscMenuOptions({
              showFriendOnlineToasts: tt
            })
          }
        }), null !== kt && (0, KB.jsxs)(KB.Fragment, {
          children: [(0, KB.jsx)(zS, {
            setting: "remindersOn",
            value: kt.remindersOn
          }), (0, KB.jsx)(zS, {
            setting: "hidden",
            value: kt.hidden
          })]
        }), (0, KB.jsx)(pS, {})]
      })
    }));
    var oS = Bt(931),
      eS = Bt(1003),
      HS = Bt(1045),
      vS = Bt(10657),
      IS = Bt(6002),
      GS = Bt(19),
      RS = Bt(1115),
      ES = Bt(1135),
      tN = Bt(1117);

    function rN() {
      const {
        t: tt
      } = (0, Dt.B)(), {
        clientEscMenuOptions: rt
      } = (0, Ut.j)(["clientEscMenuOptions"]), Bt = (0, tN.n)(RS.l), St = (0, kt.useRef)({
        landscape: !1,
        portrait: !1
      });
      St.current.landscape ||= (0, ES.d)(), St.current.portrait ||= (0, ES.e)();
      const Nt = function(tt, rt, Bt) {
        return tt ? rt ? ["portrait", "landscape"] : ["portrait"] : Bt ? ["landscape", "portrait"] : ["landscape"]
      }(Bt, St.current.landscape, St.current.portrait);
      return (0, KB.jsx)(KB.Fragment, {
        children: Nt.map((Bt => {
          const kt = function(tt) {
              return "portrait" === tt ? "cameraFOVPortrait" : "cameraFOV"
            }(Bt),
            St = "portrait" === Bt || Nt.length > 1,
            gt = tt("portrait" === Bt ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, KB.jsx)(iB.i, {
            name: St ? `${tt("settingsMenu:fieldOfView")} (${gt})` : tt("settingsMenu:fieldOfView"),
            min: RS.g,
            max: RS.f,
            step: 1,
            initValue: rt[kt],
            onChange: tt => {
              Ut.e.setClientEscMenuOptions("cameraFOVPortrait" === kt ? {
                cameraFOVPortrait: tt
              } : {
                cameraFOV: tt
              })
            }
          }, Bt)
        }))
      })
    }
    var BN = Bt(7067),
      kN = Bt(39267);

    function SN() {
      var tt;
      const {
        t: rt
      } = (0, Dt.B)(), {
        clientEscMenuOptions: Bt
      } = (0, Ut.j)(["clientEscMenuOptions"]), [St, Nt] = (0, kt.useState)(!1), [gt, Lt] = (0, kt.useState)(!1), Yt = () => {
        Nt((0, kN.F)()), Lt((0, BN.e)("pixelScale"))
      };
      (0, kt.useEffect)((() => (Yt(), (0, kN.N)(Yt))), []), (0, Wt.e)("appManagerUpdated|clientEscMenuOptions", Yt);
      const dt = Bt.pixelSmoothing && (gt || St) ? (0, KB.jsx)(NN, {
        on: !gt
      }) : null;
      return (0, KB.jsx)(iB.i, {
        name: rt("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (tt = Bt.pixelScale) && void 0 !== tt ? tt : 1,
        onChange: tt => {
          const rt = tt !== Ut.e.get("clientEscMenuOptions").pixelScale || (0, kN.D)();
          rt && (0, BN.i)("pixelScale"), Ut.e.setClientEscMenuOptions({
            pixelScale: tt
          }), rt && (0, kN.h)()
        },
        circleInfoText: rt("settingsMenu:pixelScaleInfo"),
        note: St ? rt("settingsMenu:pixelScaleLowered") : void 0,
        format: tt => `${tt}x`,
        labelAction: dt
      })
    }

    function NN(tt) {
      let {
        on: rt
      } = tt;
      const {
        t: Bt
      } = (0, Dt.B)();
      return (0, KB.jsx)(xB.X, {
        ariaLabel: Bt("settingsMenu:pixelScaleAutoLabel"),
        active: rt,
        pressed: rt,
        onClick: () => {
          rt ? (0, BN.i)("pixelScale") : ((0, BN.d)("pixelScale"), Ut.e.setClientEscMenuOptions({
            pixelScale: (0, Yt.getDeviceDefaultPixelScale)()
          })), (0, kN.h)()
        },
        children: Bt("settingsMenu:pixelScaleAuto")
      })
    }
    var gN = Bt(39288),
      LN = Bt(39296),
      YN = Bt(39298);

    function DN(tt) {
      var rt, St, Nt;
      let {
        minChunkAddDist: gt,
        getValue: dt,
        onChange: xt,
        setApplySettingsCallback: nt
      } = tt;
      const {
        t: Mt
      } = (0, Dt.B)(), {
        clientEscMenuOptions: it
      } = (0, Ut.j)(["clientEscMenuOptions", "showDistantNametags"]), [, Zt] = (0, kt.useReducer)((tt => tt + 1), 0);
      (0, Wt.e)("updatedChunkLoadDist", Zt);
      const Qt = (0, kt.useRef)(it.antiAliasing),
        wt = (0, kt.useRef)(it.useWebGpu),
        [ht, jt] = (0, kt.useState)(null),
        [Pt, ct] = (0, kt.useState)(!1),
        [bt, mt] = (0, kt.useState)((() => (0, IS.i)(Yt.featureFlags.settings.canUseShaderPacks))),
        [pt] = (0, kt.useState)((() => Ut.e.isWebGpuDefaultOff())),
        [st] = (0, kt.useState)(eS.l),
        [Ct] = (0, kt.useState)(HS.g),
        [Vt] = (0, kt.useState)((() => !0 === Ot.i.getItem(ft.Vc)));
      (0, kt.useEffect)((() => {
        let tt = !1;
        return (0, Yt.hasUsableWebGpuAdapter)().then((async rt => {
          const Bt = !rt && await (0, YN.d)();
          tt || (jt(rt || Bt), ct(Bt))
        })), (0, IS.o)(Yt.featureFlags.settings.canUseShaderPacks) && (0, vS.g)().then((async rt => {
          const kt = null !== rt && await async function(tt) {
            const [{
              isShaderPackActive: rt
            }, {
              loadPageShaderPackCompiler: kt
            }] = await Promise.all([Bt.e(205).then((() => Bt(10652))), Promise.all([Bt.e(105), Bt.e(201), Bt.e(204)]).then((() => Bt(10617)))]);
            return rt(tt, await kt())
          }(rt);
          tt || mt(kt)
        })), () => {
          tt = !0
        }
      }), []);
      const Tt = (!(bt && !Vt) || !Pt) && ht,
        ut = function(tt, rt, Bt, kt, St, Nt) {
          return Nt ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : function(tt, rt) {
            return tt && !rt
          }(Bt, kt) && !0 === rt ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== rt ? "settingsMenu:newWebGpu" : St ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: tt && !1 !== rt,
            disabled: !0 !== rt
          }
        }(it.useWebGpu, Tt, bt, pt, st, Ct),
        Jt = (0, Lt.n)("lightingOverride"),
        At = !(0, Kt.D)(Jt);
      let qt = "settingsMenu:enableLighting";
      At && (qt = Jt ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const zt = tt => {
          var rt, Bt;
          const kt = null !== (rt = tt.antiAliasing) && void 0 !== rt ? rt : it.antiAliasing,
            St = null !== (Bt = tt.useWebGpu) && void 0 !== Bt ? Bt : it.useWebGpu,
            Nt = kt !== Qt.current || St !== wt.current;
          nt(Nt ? iB.m : null)
        },
        lt = (0, Lt.n)("fogChunkDistanceOverride"),
        ot = (0, Lt.n)("fogBlockDistanceOverride"),
        et = !(0, Kt.D)(lt) || !(0, Kt.D)(ot),
        Ht = et ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [vt, It] = (0, Xt.c)(gt),
        [Gt, Rt] = (0, LN.b)(gt),
        Et = Mt("settingsMenu:chunkLoadDistanceDeviceLimit"),
        tr = Math.min(null !== (rt = dt("chunkHorizAddDist")) && void 0 !== rt ? rt : gt[0], Gt),
        [rr] = (0, kt.useState)((() => yt("chunkHorizAddDist"))),
        [Br] = (0, kt.useState)((() => yt("chunkVertAddDist"))),
        kr = !et && function(tt, rt) {
          return !0 === tt.showFog && tt.fogChunkDistance > rt
        }(it, tr);
      return (0, KB.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, KB.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, KB.jsx)(iB.i, {
            name: Mt("settingsMenu:horizontalChunkLoadDistance"),
            min: gt[0],
            max: vt,
            selectableMax: Gt,
            cappedNote: Et,
            cappedNoteOnPush: !0,
            formatLabel: Ft(Gt, rr, gt),
            step: 1,
            initValue: tr,
            onChange: tt => {
              !0 === dt("showFog") && tt < dt("fogChunkDistance") && xt("fogChunkDistance", tt), xt("chunkHorizAddDist", tt, rr.toSave(tt, Gt, gt)), GS.g.Fx("updatedChunkLoadDist")
            },
            circleInfoText: Mt("settingsMenu:chunkLoadDistanceInfo")
          }), (0, KB.jsx)(iB.i, {
            name: Mt("settingsMenu:verticalChunkLoadDistance"),
            min: gt[1],
            max: It,
            selectableMax: Rt,
            cappedNote: Et,
            cappedNoteOnPush: !0,
            formatLabel: Ft(Rt, Br, gt),
            step: 1,
            initValue: Math.min(null !== (St = dt("chunkVertAddDist")) && void 0 !== St ? St : gt[1], Rt),
            onChange: tt => {
              xt("chunkVertAddDist", tt, Br.toSave(tt, Rt, gt)), GS.g.Fx("updatedChunkLoadDist")
            },
            circleInfoText: Mt("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, KB.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, KB.jsx)(iB.c, {
            label: Mt(Ht),
            checked: it.showFog,
            onClick: tt => {
              Ut.e.setClientEscMenuOptions({
                showFog: tt
              })
            },
            disabled: et,
            className: Qk()({
              SettingBoxWarning: kr
            })
          }), (0, KB.jsx)(iB.i, {
            name: Mt("settingsMenu:fogChunkDistance"),
            min: gt[0],
            max: oS.h.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (Nt = it.fogChunkDistance) && void 0 !== Nt ? Nt : gt[0],
            onChange: tt => {
              Ut.e.setClientEscMenuOptions({
                fogChunkDistance: tt
              }), GS.g.Fx("fogChunkDistanceChanged", tt)
            },
            circleInfoText: Mt("settingsMenu:fogChunkDistanceInfo"),
            disabled: et || !1 === dt("showFog"),
            className: Qk()({
              SettingBoxWarning: kr
            })
          }), kr && (0, KB.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: Mt("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, KB.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, KB.jsx)(rN, {}), (0, KB.jsx)(SN, {})]
        }), (0, KB.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, KB.jsx)(iB.c, {
            label: Mt("settingsMenu:chunkFadeIn"),
            checked: it.chunkFadeIn,
            onClick: tt => {
              Ut.e.setClientEscMenuOptions({
                chunkFadeIn: tt
              })
            },
            circleInfoText: Mt("settingsMenu:chunkFadeInInfo")
          }), WB.devTools.supports("chunkBorders") && (0, KB.jsx)(iB.c, {
            label: Mt("settingsMenu:showChunkBorders"),
            checked: it.showChunkBorders,
            onClick: tt => {
              Ut.e.setClientEscMenuOptions({
                showChunkBorders: tt
              })
            },
            circleInfoText: Mt("settingsMenu:showChunkBordersInfo")
          }), (0, KB.jsx)(iB.c, {
            label: Mt(qt),
            checked: it.enableLighting,
            onClick: tt => {
              Ut.e.setClientEscMenuOptions({
                enableLighting: tt
              })
            },
            disabled: At
          }), (0, KB.jsx)(iB.c, {
            label: Mt("settingsMenu:disableViewBobbing"),
            checked: it.disableBobbing,
            onClick: tt => {
              Ut.e.setClientEscMenuOptions({
                disableBobbing: tt
              })
            },
            circleInfoText: Mt("settingsMenu:disableViewBobbingInfo")
          }), (0, KB.jsx)(iB.c, {
            label: Mt("settingsMenu:antiAliasing"),
            checked: it.antiAliasing,
            onClick: tt => {
              zt({
                antiAliasing: tt
              }), (0, BN.i)("antiAliasing"), Ut.e.setClientEscMenuOptions({
                antiAliasing: tt
              })
            },
            circleInfoText: Mt("settingsMenu:antiAliasingInfo")
          }), (0, KB.jsx)(iB.c, {
            label: Mt("settingsMenu:pixelSmoothing"),
            checked: it.pixelSmoothing,
            onClick: tt => {
              Ut.e.setClientEscMenuOptions({
                pixelSmoothing: tt
              })
            },
            circleInfoText: Mt("settingsMenu:pixelSmoothingInfo")
          }), (0, KB.jsx)(iB.c, {
            label: Mt("settingsMenu:distantNametags"),
            checked: (0, gN.b)(),
            onClick: tt => {
              Ut.e.set({
                showDistantNametags: tt
              })
            },
            circleInfoText: Mt("settingsMenu:distantNametagsInfo")
          }), (0, KB.jsx)(iB.c, {
            label: Mt(ut.translationKey),
            checked: ut.checked,
            onClick: tt => {
              zt({
                useWebGpu: tt
              }), Ut.e.setWebGpuSettingByToggle(tt)
            },
            circleInfoText: Mt("settingsMenu:newWebGpuInfo"),
            disabled: ut.disabled
          })]
        })]
      })
    }
    var dN = Bt(13303),
      xN = Bt(39300),
      nN = Bt(13313),
      UN = Bt(13340),
      MN = Bt(39304);
    const iN = {
        color: 16777215,
        name: "white"
      },
      WN = {
        color: 0,
        name: "black"
      },
      fN = [iN, {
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
      }, WN],
      KN = [WN, iN];

    function ZN(tt) {
      return `${tt} px`
    }

    function XN(tt) {
      return `${tt}%`
    }

    function QN(tt) {
      let {
        settings: rt,
        onChange: Bt
      } = tt;
      const {
        t: kt
      } = (0, Dt.B)(), St = (tt, kt) => {
        Bt((0, MN.q)(rt, tt, kt))
      }, Nt = function(tt, Bt) {
        let kt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ZN;
        const {
          min: Nt,
          max: gt,
          step: Lt
        } = MN.c[tt];
        return (0, KB.jsx)(iB.i, {
          name: Bt,
          min: Nt,
          max: gt,
          step: Lt,
          initValue: rt[tt],
          format: kt,
          onChange: rt => {
            St(tt, rt)
          }
        }, tt)
      }, gt = (tt, Bt, Nt) => (0, KB.jsx)(UN.d, {
        label: tt,
        value: (0, MN.i)(rt[Bt]),
        swatches: Nt.map((tt => {
          let {
            color: rt,
            name: Bt
          } = tt;
          return {
            colour: (0, MN.i)(rt),
            label: kt(`crosshairSettings:color_${Bt}`)
          }
        })),
        customLabel: kt("crosshairSettings:customColor"),
        onChange: tt => {
          const rt = (0, MN.l)(tt);
          null !== rt && St(Bt, rt)
        }
      }), Lt = ["lines", "dot", "circle"].filter((tt => rt[tt])), Yt = (tt, Bt, kt) => (0, KB.jsx)(iB.c, {
        label: Bt,
        checked: rt[tt],
        disabled: 1 === Lt.length && Lt[0] === tt,
        circleInfoText: kt,
        onClick: rt => {
          St(tt, rt)
        }
      }, tt), dt = "shapes" === rt.style;
      return (0, KB.jsxs)(KB.Fragment, {
        children: [(0, KB.jsx)(iB.e, {
          label: kt("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: kt("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: kt("crosshairSettings:styleShapes")
          }],
          value: rt.style,
          onChange: tt => {
            St("style", tt)
          }
        }), gt(kt("crosshairSettings:color"), "color", fN), Nt("opacity", kt("crosshairSettings:opacity"), XN), !dt && Nt("size", kt("crosshairSettings:size"), XN), dt && (0, KB.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Yt("lines", kt("crosshairSettings:lines")), rt.lines && Nt("lineLength", kt("crosshairSettings:lineLength")), rt.lines && Nt("lineThickness", kt("crosshairSettings:lineThickness")), rt.lines && Nt("gap", kt("crosshairSettings:gap")), rt.lines && Yt("tStyle", kt("crosshairSettings:tStyle"))]
        }), dt && (0, KB.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Yt("dot", kt("crosshairSettings:dot")), rt.dot && Nt("dotSize", kt("crosshairSettings:dotSize"))]
        }), dt && (0, KB.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Yt("circle", kt("crosshairSettings:circle")), rt.circle && Nt("circleRadius", kt("crosshairSettings:circleRadius")), rt.circle && Nt("circleThickness", kt("crosshairSettings:circleThickness"))]
        }), (0, KB.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Nt("outline", kt("crosshairSettings:outline"), (tt => tt > 0 ? ZN(tt) : kt("crosshairSettings:off"))), rt.outline > 0 && gt(kt("crosshairSettings:outlineColor"), "outlineColor", KN)]
        }), Yt("growOnClick", kt("crosshairSettings:growOnClick")), dt && Yt("forGuns", kt("crosshairSettings:forGuns"), kt("crosshairSettings:forGunsInfo"))]
      })
    }
    var wN = Bt(1559),
      hN = Bt(7543),
      ON = Bt(7674),
      jN = Bt(7706),
      PN = Bt(7716);
    const cN = ["sky", "grass", "stone", "sand", "snow", "night"],
      bN = "4rem";

    function mN(tt) {
      return {
        backgroundImage: `url(${tt})`,
        backgroundSize: `${bN} ${bN}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function yN(tt) {
      return {
        ...(() => {
          switch (tt) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return mN(hN);
            case "stone":
              return mN(ON);
            case "sand":
              return mN(jN);
            case "snow":
              return mN(PN);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function FN(tt) {
      return Object.freeze({
        ...MN.f,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...tt
      })
    }
    const pN = [{
        id: "default",
        settings: MN.f
      }, {
        id: "cross",
        settings: FN({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: FN({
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
        settings: FN({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: FN({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: FN({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: FN({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: FN({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      aN = ["growOnClick", "forGuns"];
    var sN = Bt(39306);

    function CN(tt) {
      let {
        label: rt,
        selected: Bt,
        onClick: kt,
        className: St,
        style: Nt,
        children: gt
      } = tt;
      return (0, KB.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": Bt,
        title: rt,
        "aria-label": rt,
        "data-pad-focusable": !0,
        className: Qk()("CrosshairBackdropSwatch", St, {
          Selected: Bt
        }),
        style: Nt,
        onClick: kt,
        children: gt
      })
    }

    function VN(tt) {
      let {
        backdrop: rt,
        onChange: Bt,
        game: kt
      } = tt;
      const {
        t: St
      } = (0, Dt.B)();
      return (0, KB.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": St("crosshairSettings:background"),
        children: [kt && (0, KB.jsx)(CN, {
          label: St("crosshairSettings:bg_game"),
          selected: kt.selected,
          onClick: kt.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, KB.jsx)(nB.b, {
            name: "cube"
          })
        }), cN.map((tt => (0, KB.jsx)(CN, {
          label: St(`crosshairSettings:bg_${tt}`),
          selected: !(null !== kt && void 0 !== kt && kt.selected) && tt === rt,
          style: yN(tt),
          onClick: () => {
            Bt(tt)
          }
        }, tt)))]
      })
    }

    function TN(tt) {
      let {
        settings: rt,
        touch: Bt,
        backdrop: kt,
        onChange: St
      } = tt;
      const {
        t: Nt
      } = (0, Dt.B)(), gt = function(tt) {
        var rt;
        return null !== (rt = pN.find((rt => (0, MN.o)(rt.settings, tt, aN)))) && void 0 !== rt ? rt : null
      }(rt);
      return (0, KB.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": Nt("crosshairSettings:presets"),
        children: pN.map((tt => {
          const Lt = (null === gt || void 0 === gt ? void 0 : gt.id) === tt.id;
          return (0, KB.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": Lt,
            "data-pad-focusable": !0,
            className: Qk()("CrosshairPreset", {
              Selected: Lt
            }),
            onClick: () => {
              St(function(tt, rt) {
                return {
                  ...rt.settings,
                  growOnClick: tt.growOnClick,
                  forGuns: tt.forGuns
                }
              }(rt, tt))
            },
            children: [(0, KB.jsx)("div", {
              className: "CrosshairPresetStage",
              style: yN(kt),
              children: (0, KB.jsx)(sN.c, {
                settings: tt.settings,
                touch: Bt,
                inPreview: !0
              })
            }), (0, KB.jsx)("div", {
              className: "CrosshairPresetName",
              children: Nt(`crosshairSettings:preset_${tt.id}`)
            })]
          }, tt.id)
        }))
      })
    }
    var uN = Bt(2233);

    function JN(tt, rt) {
      const [Bt, St] = (0, kt.useState)(!1), Nt = () => {
        St(!1)
      }, [gt, Lt] = (0, kt.useState)(!1), Yt = (0, kt.useRef)({
        growOnClick: tt.growOnClick,
        forGuns: tt.forGuns
      });
      (0, kt.useEffect)((() => {
        const rt = Yt.current;
        Yt.current = {
          growOnClick: tt.growOnClick,
          forGuns: tt.forGuns
        }, (tt.growOnClick && !rt.growOnClick || tt.forGuns && !rt.forGuns) && Lt(!0)
      }), [tt.growOnClick, tt.forGuns]), (0, kt.useEffect)((() => {
        if (!gt) return;
        const tt = setTimeout((() => {
          Lt(!1)
        }), 600);
        return () => {
          clearTimeout(tt)
        }
      }), [gt]);
      const Dt = Bt || gt;
      return {
        view: {
          pressed: Dt,
          spread: Dt && tt.forGuns && !tt.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: tt => {
            !tt.target.closest(rt) && (0, uN.c)(tt.currentTarget, tt.pointerId) && St(!0)
          },
          onPointerUp: Nt,
          onPointerCancel: Nt,
          onLostPointerCapture: Nt
        }
      }
    }

    function AN(tt) {
      let {
        settings: rt,
        touch: Bt,
        backdrop: kt,
        className: St,
        children: Nt,
        label: gt
      } = tt;
      const Lt = JN(rt, ".CrosshairStageControls");
      return (0, KB.jsxs)(hk.d, {
        level: 2,
        className: Qk()("CrosshairStage", St),
        style: yN(kt),
        ...Lt.handlers,
        children: [(0, KB.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": gt,
          children: (0, KB.jsx)(sN.c, {
            settings: rt,
            touch: Bt,
            inPreview: !0,
            ...Lt.view
          })
        }), Nt]
      })
    }
    const qN = "crosshairFullScreen";

    function zN(tt) {
      let {
        settings: rt,
        touch: Bt,
        backdrop: Nt,
        onBackdrop: gt,
        inGame: Lt,
        onChange: Yt,
        onClose: dt
      } = tt;
      const {
        t: xt
      } = (0, Dt.B)(), nt = (0, kt.useRef)(null);
      (0, wN.z)("popup", nt, dt),
      function(tt) {
        const rt = (0, kt.useRef)(tt);
        rt.current = tt, (0, kt.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [qN]: !0
          }, "");
          let tt = !1;
          const Bt = () => {
            tt = !0, rt.current()
          };
          return window.addEventListener("popstate", Bt), () => {
            var rt;
            window.removeEventListener("popstate", Bt), !tt && null !== (rt = window.history.state) && void 0 !== rt && rt[qN] && window.history.back()
          }
        }), [])
      }(dt);
      const Mt = (0, kt.useRef)(dt);
      Mt.current = dt, (0, kt.useEffect)((() => {
        function tt(tt) {
          "Escape" === tt.key && (tt.stopPropagation(), Mt.current())
        }
        return window.addEventListener("keydown", tt, !0), () => {
          window.removeEventListener("keydown", tt, !0)
        }
      }), []);
      const it = JN(rt, ".CrosshairFullScreenPanel"),
        [Wt, ft] = (0, kt.useState)(!0),
        Kt = Wt && Lt;
      (0, kt.useEffect)((() => {
        if (Kt) return Ut.e.set({
          crosshairGameView: !0
        }), () => {
          Ut.e.set({
            crosshairGameView: !1
          })
        }
      }), [Kt]);
      const [Zt, Xt] = (0, kt.useState)(!0);
      return (0, St.createPortal)((0, KB.jsxs)("div", {
        ref: nt,
        className: "CrosshairFullScreen",
        style: Kt ? void 0 : yN(Nt),
        ...it.handlers,
        children: [(0, KB.jsx)(sN.c, {
          settings: rt,
          touch: Bt,
          inEditor: !0,
          ...it.view
        }), (0, KB.jsxs)(hk.d, {
          level: 2,
          className: Qk()("CrosshairFullScreenPanel", {
            Collapsed: !Zt
          }),
          children: [(0, KB.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, KB.jsx)(VN, {
              backdrop: Nt,
              onChange: tt => {
                ft(!1), gt(tt)
              },
              game: Lt ? {
                selected: Kt,
                onSelect: () => {
                  ft(!0)
                }
              } : void 0
            }), (0, KB.jsx)(xB.X, {
              className: "CrosshairPanelToggle",
              ariaLabel: xt(Zt ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                Xt(!Zt)
              },
              children: (0, KB.jsx)(nB.b, {
                name: Zt ? "caret-up" : "pen"
              })
            }), (0, KB.jsx)(xB.g, {
              className: "CrosshairFullScreenDone",
              onClick: dt,
              padDefaultFocus: !0,
              children: xt("crosshairSettings:done")
            })]
          }), Zt && (0, KB.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, KB.jsx)(TN, {
              settings: rt,
              touch: Bt,
              backdrop: Nt,
              onChange: Yt
            }), (0, KB.jsx)(QN, {
              settings: rt,
              onChange: Yt
            })]
          })]
        })]
      }), document.body)
    }
    var lN = Bt(5620),
      oN = Bt(39311);

    function eN(tt) {
      let {
        settings: rt,
        onChange: Bt
      } = tt;
      const {
        t: St
      } = (0, Dt.B)(), Nt = (0, oN.f)(rt), [gt, Lt] = (0, lN.l)(), [Yt, dt] = (0, kt.useState)(!1), xt = (0, kt.useRef)(null), [nt, Ut] = (0, lN.l)(), [Mt, it] = (0, kt.useState)(!1);
      return (0, KB.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, KB.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, KB.jsxs)(xB.X, {
            className: Qk()("CrosshairCopy", {
              ActiveSecondaryButton: gt
            }),
            onClick: () => {
              (0, lN.h)(Nt, {
                useShareSheet: !1,
                onOutcome: tt => {
                  dt("failed" === tt), "copied" === tt && Lt()
                }
              })
            },
            children: [(0, KB.jsx)(nB.b, {
              name: gt ? "check" : "copy"
            }), " ", St(gt ? "general:copied" : "crosshairSettings:copy")]
          }), (0, KB.jsx)(MB.e, {
            className: "CrosshairPaste",
            domRef: xt,
            ariaLabel: St("crosshairSettings:paste"),
            placeholderText: St("crosshairSettings:paste"),
            onValueChange: tt => {
              const rt = (0, oN.d)(tt);
              it(!rt && tt.trim().length >= oN.c), rt && (Bt(rt), xt.current.value = "", Ut())
            }
          })]
        }), Yt && (0, KB.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: Nt,
          "aria-label": St("crosshairSettings:copy"),
          onFocus: tt => {
            tt.currentTarget.select()
          }
        }), (0, KB.jsxs)("div", {
          "aria-live": "polite",
          children: [Mt && (0, KB.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: St("crosshairSettings:pasteInvalid")
          }), nt && !Mt && (0, KB.jsx)("div", {
            className: "CrosshairShareNote",
            children: St("crosshairSettings:applied")
          })]
        })]
      })
    }
    var HN = Bt(39313);
    let vN = "sky";

    function IN() {
      const {
        t: tt
      } = (0, Dt.B)(), {
        isTouchScreen: rt,
        gameState: Bt,
        clientEscMenuOptions: St
      } = (0, Ut.j)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), Nt = (0, HN.i)(), [gt, Lt] = (0, kt.useState)(vN), Yt = tt => {
        vN = tt, Lt(tt)
      }, [dt, xt] = (0, kt.useState)(!1);
      return (0, KB.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, KB.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, KB.jsx)(AN, {
            className: "CrosshairPreviewStage",
            settings: Nt,
            touch: rt,
            backdrop: gt,
            label: tt("crosshairSettings:preview"),
            children: (0, KB.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, KB.jsx)(VN, {
                backdrop: gt,
                onChange: Yt
              }), (0, KB.jsxs)(xB.X, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  xt(!0)
                },
                children: [(0, KB.jsx)(nB.b, {
                  name: "expand"
                }), " ", tt("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, KB.jsx)("div", {
          className: "SettingBox",
          children: (0, KB.jsx)(TN, {
            settings: Nt,
            touch: rt,
            backdrop: gt,
            onChange: HN.f
          })
        }), (0, KB.jsx)(eN, {
          settings: Nt,
          onChange: HN.f
        }), rt && (0, KB.jsx)(nN.e, {
          note: (0, xN.f)(rt, St.touchActionButtons) ? tt("crosshairSettings:touchNote") : void 0
        }), (0, KB.jsx)(QN, {
          settings: Nt,
          onChange: HN.f
        }), dt && (0, KB.jsx)(zN, {
          settings: Nt,
          touch: rt,
          backdrop: gt,
          onBackdrop: Yt,
          inGame: "inGame" === Bt,
          onChange: HN.f,
          onClose: () => {
            xt(!1)
          }
        })]
      })
    }
    var GN = Bt(13310),
      RN = Bt(8304),
      EN = Bt(39320),
      tg = Bt(6732),
      rg = Bt(2534),
      Bg = Bt(39328),
      kg = Bt(10429),
      Sg = Bt(1094);
    const Ng = (0, kt.memo)((function() {
      const {
        clientEscMenuOptions: tt
      } = (0, Ut.j)(["clientEscMenuOptions"]), {
        recording: rt,
        clipping: Bt,
        hasClipBuffer: St
      } = (0, fS.h)("replayRecorder"), Nt = (0, fS.e)("connectedGame", (tt => tt.replay)), gt = (0, tg.j)(), Yt = !1 === (0, Lt.n)("canRecordReplays"), Dt = !(0, Bg.g)();
      (0, kt.useEffect)((() => {
        dt.gameBridge.send("setRecorderPrefs", {
          clipping: tt.enableClipping,
          clipSeconds: tt.clipDurationSeconds
        })
      }), [tt.enableClipping, tt.clipDurationSeconds]);
      const xt = gt || Nt,
        nt = !xt && !Yt && !Dt,
        it = rt || nt,
        Wt = nt,
        ft = Wt && Bt && !rt;

      function Kt() {
        it && dt.gameBridge.send("toggleRecording", null)
      }
      return (0, KB.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, KB.jsxs)("div", {
          className: "SettingBox",
          children: [(0, KB.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: rt ? (0, KB.jsxs)(KB.Fragment, {
              children: [(0, KB.jsxs)(xB.R, {
                className: "ReplayViewerCategoryButton",
                onClick: Kt,
                disabled: !it,
                children: [(0, KB.jsx)("span", {
                  children: "Stop Recording"
                }), (0, KB.jsx)(rg.c, {
                  noaAction: "recordGame"
                })]
              }), (0, KB.jsx)(EN.d, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, KB.jsxs)(xB.g, {
              className: "ReplayViewerCategoryButton",
              onClick: Kt,
              disabled: !it,
              children: [(0, KB.jsx)("span", {
                children: "Start Recording"
              }), (0, KB.jsx)(rg.c, {
                noaAction: "recordGame"
              })]
            })
          }), Dt && (0, KB.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: kg.c.appCantSave.text
          }), Yt && !Dt && (0, KB.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), xt && !rt && !Dt && (0, KB.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, KB.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, KB.jsx)(iB.c, {
            label: "Enable clipping",
            checked: tt.enableClipping,
            disabled: !Wt,
            onClick: function(tt) {
              Wt && Ut.e.setClientEscMenuOptions({
                enableClipping: tt
              })
            },
            className: Qk()({
              SettingBoxDisabled: !Wt
            })
          }), (0, KB.jsx)(iB.i, {
            name: "Clip duration (seconds)",
            min: Sg.l,
            max: Sg.i,
            step: Sg.c,
            initValue: tt.clipDurationSeconds,
            onChange: function(tt) {
              Ut.e.setClientEscMenuOptions({
                clipDurationSeconds: tt
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !Wt || !tt.enableClipping
          })]
        }), (0, KB.jsxs)("div", {
          className: "SettingBox",
          children: [(0, KB.jsxs)(xB.g, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              ft && dt.gameBridge.send("saveClip", null)
            },
            disabled: !ft,
            children: [(0, KB.jsx)("span", {
              children: "Record clip"
            }), (0, KB.jsx)(rg.c, {
              noaAction: "recordClip"
            })]
          }), tt.enableClipping && !St && Wt && !rt && (0, KB.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), rt && (0, KB.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, KB.jsxs)("div", {
          className: "SettingBox",
          children: [(0, KB.jsxs)(xB.g, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, tg.h)(!0), Mt.g.close()
            },
            disabled: gt,
            children: [(0, KB.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, KB.jsx)(rg.c, {
              noaAction: "replayViewerOpen"
            })]
          }), gt && (0, KB.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, KB.jsxs)("div", {
          className: "SettingBox",
          children: [(0, KB.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, KB.jsx)("iframe", {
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
    var gg = Bt(5200);
    const Lg = {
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
    let Yg = Lg,
      Dg = null,
      dg = 0;

    function xg() {
      var tt;
      const rt = Lr.userContextManager.peekCurrentUserContextOwner();
      return null === rt ? null : null !== (tt = rt.signedInAccountId()) && void 0 !== tt ? tt : "guest"
    }

    function ng(tt, rt) {
      return tt.kind === rt.kind && tt.categories.bug === rt.categories.bug && tt.categories.feedback === rt.categories.feedback && tt.severities.bug === rt.severities.bug && tt.severities.feedback === rt.severities.feedback && tt.text === rt.text && tt.game === rt.game
    }

    function Ug() {
      const tt = xg();
      return null !== tt && null !== Dg && tt !== Dg && ig(), {
        opened: Yg,
        owner: null !== tt && void 0 !== tt ? tt : Dg,
        confirmedSends: dg
      }
    }

    function Mg(tt, rt) {
      Yg = function(tt) {
        let {
          categories: rt,
          text: Bt,
          game: kt
        } = tt;
        return null === rt.bug && null === rt.feedback && "" === Bt && "" === kt
      }(tt) ? Lg : tt, Dg = null !== rt && void 0 !== rt ? rt : xg()
    }

    function ig() {
      Yg = Lg, Dg = null
    }
    const Wg = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      fg = {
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
      Kg = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      Zg = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      Xg = {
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
      Qg = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      wg = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      hg = 1048576;

    function Og(tt) {
      return tt.contentTypes.some((tt => tt.startsWith("video/")))
    }

    function jg(tt) {
      return {
        min: String(tt.minTextLength),
        max: String(tt.maxFiles),
        size: String(Math.floor(tt.maxFileBytes / hg))
      }
    }
    const Pg = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function cg(tt, rt) {
      return "attachmentTypeNotAllowed" !== tt || Og(rt) ? Pg[tt] : "feedback:fileTypeImages"
    }
    var bg = Bt(6236);
    const mg = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function yg(tt) {
      var rt;
      const Bt = null === (rt = /\.([a-z0-9]+)$/i.exec(tt.name)) || void 0 === rt ? void 0 : rt[1].toLowerCase(),
        kt = "" === tt.type && void 0 !== Bt ? mg[Bt] : void 0;
      return void 0 === kt ? tt : new File([tt], tt.name, {
        type: kt,
        lastModified: tt.lastModified
      })
    }

    function Fg(tt, rt) {
      return tt.contentTypes.some((tt => tt === rt))
    }

    function pg(tt) {
      let {
        files: rt,
        onChange: Bt,
        limits: St,
        disabled: Nt
      } = tt;
      const {
        t: gt
      } = (0, Dt.B)(), Lt = (0, kt.useRef)(null), [Yt, dt] = (0, kt.useState)(null), xt = jg(St);
      return (0, KB.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, KB.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, KB.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [Og(St) && gt("feedback:attachHintClips", xt), !Og(St) && gt("feedback:attachHintImages", xt)]
          }), (0, KB.jsx)("input", {
            ref: Lt,
            type: "file",
            accept: St.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: tt => {
              var kt;
              const Nt = Array.from(null !== (kt = tt.target.files) && void 0 !== kt ? kt : []);
              tt.target.value = "";
              const gt = function(tt, rt, Bt) {
                const kt = [...tt];
                let St = null;
                for (const Nt of rt.map(yg)) {
                  let tt = null;
                  Fg(Bt, Nt.type) ? 0 === Nt.size ? tt = "invalid" : Nt.size > Bt.maxFileBytes ? tt = "attachmentTooLarge" : kt.length >= Bt.maxFiles && (tt = "tooManyAttachments") : tt = "attachmentTypeNotAllowed", null === tt ? kt.push(Nt) : St ??= tt
                }
                return {
                  files: kt,
                  refusal: St
                }
              }(rt, Nt, St);
              dt(gt.refusal), Bt(gt.files)
            }
          }), (0, KB.jsx)(xB.g, {
            className: "PlayerFeedbackAttachButton",
            disabled: Nt || rt.length >= St.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, bg.e)(Lt.current)
            },
            children: gt("feedback:attach")
          })]
        }), rt.length > 0 && (0, KB.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: rt.map(((tt, kt) => {
            return (0, KB.jsxs)(hk.d, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, KB.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: tt.name
              }), (0, KB.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (St = tt.size, St >= hg ? `${(St/hg).toFixed(1)} MB` : `${Math.max(1,Math.round(St/1024))} KB`)
              }), (0, KB.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": gt("feedback:removeFile", {
                  name: tt.name
                }),
                onClick: () => {
                  dt(null), Bt(rt.filter(((tt, rt) => rt !== kt)))
                },
                children: (0, KB.jsx)(nB.b, {
                  name: "xmark"
                })
              })]
            }, `${kt}:${tt.name}`);
            var St
          }))
        }), null !== Yt && (0, KB.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: gt(cg(Yt, St), xt)
        })]
      })
    }

    function ag(tt, rt, Bt) {
      return tt.attachmentsRefused && rt > 0 ? "feedback:sentWithoutAttachments" : tt.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : wg[Bt]
    }

    function sg(tt) {
      let {
        onSent: rt
      } = tt;
      const {
        t: Bt
      } = (0, Dt.B)(), {
        gameState: St
      } = (0, Ut.j)(["gameState"]), Nt = BB(), [gt] = (0, kt.useState)(Ug), {
        opened: Lt
      } = gt, [dt, xt] = (0, kt.useState)(Lt.kind), [nt, it] = (0, kt.useState)(Lt.categories), [Wt, Kt] = (0, kt.useState)(Lt.severities), [Zt, Xt] = (0, kt.useState)(Lt.text), [Qt, wt] = (0, kt.useState)(Lt.game), [ht, Ot] = (0, kt.useState)([]), [jt, Pt] = (0, kt.useState)(!1), [ct, bt] = (0, kt.useState)(null), [mt, yt] = (0, kt.useState)(0), Ft = (0, kt.useRef)(!0), pt = (0, kt.useRef)(!1), st = (0, kt.useRef)(Lt);
      st.current = {
        kind: dt,
        categories: nt,
        severities: Wt,
        text: Zt,
        game: Qt
      }, (0, kt.useEffect)((() => () => {
        Ft.current = !1, pt.current || function(tt, rt) {
          rt.confirmedSends !== dg && ng(tt, rt.opened) || Mg(tt, rt.owner)
        }(st.current, gt)
      }), [gt]);
      const Ct = "bug" === dt,
        Vt = nt[dt],
        Tt = Wt[dt],
        ut = Zt.trim(),
        Jt = ut.length >= Nt.minTextLength,
        At = null !== Vt && Jt && !jt,
        qt = "inGame" !== St,
        zt = !(0, Yt.isMobileApp)(),
        lt = jg(Nt),
        ot = async () => {
          if (null === Vt || !At) return;
          Pt(!0), bt(null);
          const tt = Qt.trim(),
            Bt = {
              kind: dt,
              category: Vt,
              ...null === Tt ? {} : {
                severity: Tt
              },
              text: ut,
              files: ht,
              ...qt && "" !== tt ? {
                game: tt
              } : {}
            },
            kt = st.current;
          let St;
          pt.current = !0, Mg(kt, gt.owner);
          try {
            St = await LB(Bt)
          } catch (Yt) {
            console.warn("The feedback form's report threw", Yt), St = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === St.ok) return dg++, ng(Yg, kt) && ig(), CS.m.showMessage({
            translationKey: ag(St, ht.length, dt)
          }), void rt();
          if (!Ft.current) {
            const tt = "disabled" === St.reason ? "feedback:disabled" : function(tt) {
              const rt = xg();
              return ng(Yg, tt) && (null === rt || null === Dg || rt === Dg)
            }(kt) ? "feedback:failedKept" : "feedback:failed";
            return void CS.m.showMessage({
              translationKey: tt
            })
          }
          const Lt = function(tt, rt) {
            switch (tt.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return cg(tt.refusal, rt);
              default:
                return "feedback:failed"
            }
          }(St, Nt);
          pt.current = !1, Pt(!1), bt(Lt)
        }, et = Ct ? vt.map((tt => ({
          value: tt,
          label: Bt(fg[tt])
        }))) : It.map((tt => ({
          value: tt,
          label: Bt(Kg[tt])
        })));
      return (0, KB.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, KB.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: jt,
          children: (0, KB.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, KB.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, KB.jsx)(gg.c, {
                className: "PlayerFeedbackKind",
                ariaLabel: Bt("feedback:title"),
                options: Ht.map((tt => ({
                  value: tt,
                  label: Bt(Wg[tt])
                }))),
                value: dt,
                onChange: xt
              })
            }), (0, KB.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, KB.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Bt("feedback:type")
              }), (0, KB.jsx)(iS.e, {
                options: et,
                value: null !== Vt && void 0 !== Vt ? Vt : "",
                placeholder: Bt("feedback:chooseType"),
                disabled: jt,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: tt => {
                  if (Ct && "social" === tt.value) return yt(mt + 1), void
                  function(tt) {
                    "inGame" === tt ? (Mt.g.openPage(ft.j.LOBBY_LEADERBOARD), CS.m.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : Yt.featureFlags.useSocialFeatures ? (Mt.g.openPage(ft.j.SOCIAL), CS.m.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : CS.m.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(St);
                  it(Ct ? {
                    ...nt,
                    bug: tt.value
                  } : {
                    ...nt,
                    feedback: tt.value
                  })
                }
              }, `${dt}-${mt}`)]
            }), (0, KB.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, KB.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Bt(Zg[dt])
              }), (0, KB.jsx)(gg.c, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: Bt(Zg[dt]),
                options: Rt.map((tt => ({
                  value: tt,
                  label: Bt(Xg[dt][tt])
                }))),
                value: Tt,
                onChange: tt => {
                  Kt({
                    ...Wt,
                    [dt]: tt
                  })
                }
              })]
            }), qt && (0, KB.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, KB.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Bt("general:game")
              }), (0, KB.jsx)(MB.e, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: Lt.game,
                placeholderText: Bt("feedback:gamePlaceholder"),
                ariaLabel: Bt("feedback:gamePlaceholder"),
                onValueChange: wt
              })]
            }), (0, KB.jsx)(MB.e, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: Nt.maxTextLength,
              defaultValue: Lt.text,
              placeholderText: Bt(Qg[dt]),
              ariaLabel: Bt(Qg[dt]),
              onValueChange: Xt
            }), (0, KB.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, KB.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!Jt && Bt("feedback:tooShort", lt), Jt && null === Vt && Bt("feedback:chooseTypeToSend")]
              }), (0, KB.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${Zt.length} / ${Nt.maxTextLength}`
              })]
            }), zt && (0, KB.jsx)(pg, {
              files: ht,
              onChange: Ot,
              limits: Nt,
              disabled: jt
            }), Ct && (0, KB.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: Bt("feedback:playerReportNote")
            })]
          })
        }), null !== ct && (0, KB.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: Bt(ct, lt)
        }), (0, KB.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, KB.jsx)(xB.g, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              ot()
            },
            disabled: !At,
            loading: jt,
            children: Bt("feedback:send")
          })
        })]
      })
    }

    function Cg() {
      const [tt, rt] = (0, kt.useState)(0);
      return (0, kt.useEffect)((() => {
        ! function() {
          try {
            Jr = ur()
          } catch (tt) {
            Jr = null, console.warn("The player report's viewport wasn't read", tt)
          }
        }()
      }), []), (0, KB.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, KB.jsx)(sg, {
          onSent: () => {
            rt((tt => tt + 1))
          }
        }, tt)
      })
    }
    var Vg = Bt(4276),
      Tg = Bt(4272);

    function ug() {
      Mt.g.close()
    }

    function Jg() {
      const [tt, rt] = (0, kt.useState)([]);
      return (0, kt.useEffect)((() => {
        let tt = !1;
        return (0, Vg.b)().then((Bt => {
          tt || rt(Bt)
        })).catch((tt => {
          console.warn("Failed to load the update logs", tt)
        })), () => {
          tt = !0
        }
      }), []), (0, KB.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, KB.jsx)("div", {
          className: "UpdateLogsContainer",
          children: tt.map(((tt, rt) => (0, KB.jsx)(Tg.d, {
            updateLog: tt,
            index: rt,
            close: ug
          }, rt)))
        })
      })
    }

    function Ag() {
      return Promise.all([Bt.e(105), Bt.e(200), Bt.e(201), Bt.e(142)]).then((() => Bt(44579))).then((tt => ({
        default: tt.ShaderPackCategory
      })), (tt => (console.error("Failed to load the shader pack settings", tt), {
        default: qg
      })))
    }

    function qg() {
      const {
        t: tt
      } = (0, Dt.B)();
      return (0, KB.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: tt("shaderPack:tabLoadFailed")
      })
    }
    const zg = (0, kt.lazy)((() => Bt.e(352).then((() => Bt(44566))).then((tt => ({
        default: tt.BloxdInformation
      }))))),
      lg = (0, kt.lazy)(Ag);

    function og() {
      const tt = new Date,
        rt = 6 * (tt.getMonth() + tt.getDate()) % ft.B.length;
      return [...ft.B, ...ft.B].slice(rt, rt + 6)
    }

    function eg() {
      const {
        t: tt
      } = (0, Dt.B)(), [rt] = (0, kt.useState)(og);
      return (0, KB.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, KB.jsxs)("div", {
          className: "SettingBox",
          children: [(0, KB.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: tt("settingsMenu:unblockedDomainsDescription")
          }), (0, KB.jsx)("div", {
            className: "AlternativeDomainsList",
            children: rt.map((tt => (0, KB.jsxs)(xB.g, {
              onClick: () => {
                window.open(`https://${tt}`)
              },
              children: [(0, KB.jsx)(nB.b, {
                name: "arrow-up-right-from-square"
              }), " ", tt]
            }, tt)))
          })]
        })
      })
    }
    const Hg = (0, kt.memo)((function(tt) {
      let {
        tab: rt,
        inGame: Bt,
        minChunkAddDist: St,
        setApplySettingsCallback: Nt
      } = tt;
      switch (rt) {
        case "account":
          return (0, KB.jsx)(US, {
            inGame: Bt
          });
        case "general":
          return (0, KB.jsx)(jS, {
            inGame: Bt
          });
        case "audio":
          return (0, KB.jsx)(cS, {});
        case "notifications":
          return (0, KB.jsx)(lS, {});
        case "graphics":
          return (0, KB.jsx)(DN, {
            minChunkAddDist: St,
            getValue: bt,
            onChange: pt,
            setApplySettingsCallback: Nt
          });
        case "texturePack":
          return (0, KB.jsx)(RN.b, {});
        case "jU":
          return (0, KB.jsx)(kt.Suspense, {
            fallback: (0, KB.jsx)(UB.c, {}),
            children: (0, KB.jsx)(lg, {
              setApplySettingsCallback: Nt
            })
          });
        case "controls":
          return (0, KB.jsx)(dN.e, {});
        case "crosshair":
          return (0, KB.jsx)(IN, {});
        case "controller":
          return (0, KB.jsx)(GN.d, {});
        case "updateLog":
          return (0, KB.jsx)(Jg, {});
        case "information":
          return (0, KB.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, KB.jsx)("div", {
              className: "SettingBox",
              children: (0, KB.jsx)(kt.Suspense, {
                fallback: null,
                children: (0, KB.jsx)(zg, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, KB.jsx)(eg, {});
        case "replayViewer":
          return (0, KB.jsx)(Ng, {});
        case "developerTools":
          return (0, KB.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, KB.jsx)(ZB, {
              setApplySettingsCallback: Nt
            })
          });
        case "feedback":
          return (0, KB.jsx)(Cg, {})
      }
    }));

    function vg(tt) {
      return tt ? "general" : "account"
    }
    const Ig = new Map,
      Gg = [2, 2],
      Rg = (0, kt.memo)((function(tt) {
        let {
          show: rt
        } = tt;
        const {
          gameState: Bt,
          openSettingsCategory: St
        } = (0, Ut.j)(["gameState", "openSettingsCategory"]), {
          userContext: Ot
        } = (0, Nt.e)(), {
          t: jt
        } = (0, Dt.B)(), Pt = YB(), ct = (0, kt.useContext)(DB.k).tabs, [mt, yt] = (0, kt.useState)(null), Ft = (0, kt.useRef)(null), st = (0, Lt.n)("minChunkAddDist"), Vt = "inGame" === Bt, [ut, Jt] = (0, kt.useState)({
          tab: vg(Vt),
          seq: 0
        }), At = (0, kt.useRef)(0), [zt, lt] = (0, kt.useState)(null), Ht = (0, kt.useRef)(zt);
        Ht.current = zt;
        const [vt, It] = (0, kt.useState)(!1), Gt = (0, kt.useRef)(null), Rt = (0, Wt.g)(nt.j, (0, nt.e)()), Et = (tt, rt, Bt) => {
          switch (tt) {
            case "replayViewer":
              return Vt;
            case "developerTools":
              return (0, gt.f)(Ot);
            case "texturePack":
              return Yt.featureFlags.settings.canChangeTexturePack;
            case "jU":
              return Yt.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return Yt.featureFlags.useSocialFeatures || null !== Ot.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== Zt.siteUsed;
            case "controller":
              return Yt.featureFlags.useControllerSupport && (Rt || "controller" === rt);
            case "feedback":
              return Bt;
            default:
              return !0
          }
        }, tr = ut.tab, rr = Object.keys(wt.b).filter((tt => Et(tt, tr, Pt || vt))), Br = rr.includes(tr) ? tr : vg(Vt), [kr, Sr] = (0, kt.useState)(!1), Nr = (0, kt.useRef)(null);
        if (kr !== rt)
          if (Sr(rt), At.current++, rt) {
            var gr;
            const tt = Ut.e.get("openSettingsCategory");
            Gt.current = tt, It(Pt);
            const rt = (0, ht.j)() ? Ig.get(Vt) : void 0,
              Bt = Nr.current,
              kt = Bt && Mt.g.stack().includes(Bt.screen) ? Bt.tab : null,
              St = null !== (gr = null !== tt && void 0 !== tt ? tt : kt) && void 0 !== gr ? gr : rt;
            Nr.current = null, Jt({
              tab: void 0 !== St && Et(St, St, Pt) ? St : vg(Vt),
              seq: ut.seq + 1
            }), lt(null)
          } else {
            const tt = Mt.g.stack().find((tt => "page" === tt.kind && tt.page === ft.j.SETTINGS));
            Nr.current = tt ? {
              tab: Br,
              screen: tt
            } : null
          }(0, Wt.e)("toggleFullCoordinateOverlay", (() => {
            const tt = bt("showCoordinates") && bt("showChunkCoordinates") && bt("showFPS");
            pt("showCoordinates", !tt), pt("showChunkCoordinates", !tt), pt("showFPS", !tt)
          }));
        const Lr = null !== mt && void 0 !== mt ? mt : ct;
        (0, kt.useEffect)((() => {
          if (rt && null !== Lr) return function(tt) {
            if (Tt) return () => {};
            let rt = null,
              Bt = null;
            const kt = () => {
                var tt;
                null !== Bt && (clearTimeout(Bt), Bt = null), null === (tt = rt) || void 0 === tt || tt.disconnect(), rt = null
              },
              St = () => {
                const rt = qt(tt);
                null !== rt && (Tt = !0, kt(), (0, Ct.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: et(window.location.hostname, ot(rt))
                }))
              };
            return Bt = setTimeout((() => {
              Bt = null, St(), Tt || (rt = new MutationObserver(St), rt.observe(tt, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), kt
          }(Lr)
        }), [rt, Lr]), (0, kt.useLayoutEffect)((() => {
          null !== Ft.current && (Ft.current.scrollTop = 0)
        }), [ut.seq]), (0, kt.useEffect)((() => {
          if ((0, Kt.D)(st)) return;
          const [tt, rt] = (0, xt.g)(), [Bt, kt] = (0, Xt.c)(st), St = (0, Qt.e)(st[0], tt, Bt), Nt = (0, Qt.e)(st[1], rt, kt);
          dt.gameBridge.send("setChunkAddDistance", {
            horizontal: St,
            vertical: Nt
          })
        }), [st]);
        const Yr = (0, kt.useCallback)((tt => {
            lt((() => tt))
          }), []),
          Dr = (0, kt.useRef)(!1),
          dr = (0, kt.useRef)(null),
          xr = (0, kt.useCallback)((async () => {
            const tt = Ht.current;
            if (null !== tt) {
              Ht.current = null, lt(null), Dr.current = !0;
              try {
                await tt()
              } finally {
                Dr.current = !1;
                const tt = dr.current;
                dr.current = null, tt && (0, it.D)(Mt.g.stack()) === ft.j.SETTINGS && tt()
              }
            }
          }), []),
          nr = (0, kt.useCallback)((async tt => {
            Ig.set(Vt, tt);
            const rt = ++At.current;
            tt !== Br && await xr(), rt === At.current && Jt((rt => ({
              tab: tt,
              seq: rt.seq + 1
            })))
          }), [Vt, Br, xr]);
        return (0, kt.useEffect)((() => {
          if (null !== St) {
            if (Ut.e.set({
                openSettingsCategory: null
              }), Gt.current === St) return Gt.current = null, void Ig.set(Vt, St);
            nr(St)
          }
        }), [St, Vt, nr]), (0, kt.useEffect)((() => {
          if (!rt) return;
          const tt = Mt.g.registerHold((tt => Dr.current ? (dr.current = tt, !0) : null !== Ht.current && (dr.current = tt, xr(), !0)));
          return () => {
            tt(), dr.current = null, xr()
          }
        }), [rt, xr]), rt ? (0, KB.jsx)(dB.d, {
          tabs: rr.map((tt => ({
            value: tt,
            icon: wt.b[tt].icon,
            label: jt(wt.b[tt].displayName)
          }))),
          value: Br,
          ariaLabel: jt("general:settings"),
          swipeable: !0,
          tabsRef: yt,
          tallTabs: !0,
          onChange: tt => {
            nr(tt)
          },
          children: (0, KB.jsx)("div", {
            ref: Ft,
            className: "SettingsMenu",
            children: (0, KB.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, KB.jsx)(Hg, {
                tab: Br,
                inGame: Vt,
                minChunkAddDist: null !== st && void 0 !== st ? st : Gg,
                setApplySettingsCallback: Yr
              }, Br), null !== zt && (0, KB.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, KB.jsx)(xB.g, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    xr()
                  },
                  children: jt("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var Eg = Bt(4673);

    function tL() {
      const {
        userContext: tt
      } = (0, Nt.e)();
      return (0, KB.jsxs)("div", {
        className: "CharacterCustomisationLoading",
        children: [(0, KB.jsx)("div", {
          className: "CharacterCustomisationLoadingItems"
        }), (0, KB.jsx)("div", {
          className: "CharacterCustomisationLoadingFigure",
          children: (0, KB.jsx)(Eg.c, {
            outfit: tt.getPlayerCosmetics()
          })
        })]
      })
    }
    var rL = Bt(4692),
      BL = Bt(3236),
      kL = Bt(39334),
      SL = Bt(5359);
    const NL = (0, kt.lazy)((() => (0, rL.e)((tt => tt.loadCharacterCustomisationUI()), (tt => tt.CharacterCustomisationUI)))),
      gL = "openCustomisationTab";

    function LL(tt) {
      var rt, Bt, St;
      let {
        show: gt
      } = tt;
      const {
        t: Lt
      } = (0, Dt.B)(), {
        userContext: Yt
      } = (0, Nt.e)(), dt = (0, dk.usePurchasesAllowed)(), xt = (0, kt.useRef)(null);
      var nt, Ut;
      Yt !== Lr.NULL_USER_CONTEXT && (null === (rt = xt.current) || void 0 === rt ? void 0 : rt.whamm) !== Yt.whamm && (xt.current = {
        whamm: Yt.whamm,
        mountKey: (null !== (nt = null === (Ut = xt.current) || void 0 === Ut ? void 0 : Ut.mountKey) && void 0 !== nt ? nt : -1) + 1
      });
      const [Mt, it] = (0, kt.useState)("characters"), [Kt, Zt] = (0, kt.useState)({
        tab: "characters",
        seq: 0
      }), Xt = tt => {
        Zt((rt => ({
          tab: tt,
          seq: rt.seq + 1
        })))
      };
      (0, Wt.e)(gL, Xt);
      const Qt = null !== (0, SL.m)(),
        wt = Yt.getOwnedCosmeticPacks(),
        ht = ft.sc.filter((tt => "pet" === tt || "aura" === tt || "hands" === tt || "walk" === tt ? Qt || (0, BL.r)(tt).some((rt => rt !== `${tt}_none` && (0, BL.K)(tt, rt, wt))) : "cape" !== tt && "nameColour" !== tt || ((0, VB.b)(Yt.getPlayerRanks()) || dt || "cape" === tt && (0, BL.r)(tt).some((rt => !(0, BL.y)(tt, rt) && (0, BL.K)(tt, rt, wt)))))).join(),
        Ot = (0, kt.useMemo)((() => ht.split(",")), [ht]);
      return gt ? (0, KB.jsx)(dB.d, {
        tabs: Ot.map((tt => ({
          value: tt,
          icon: ft.K[tt],
          label: Lt(ft.M[tt])
        }))),
        value: Mt,
        ariaLabel: Lt("general:customize"),
        reselectable: !0,
        onChange: Xt,
        children: (0, KB.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, KB.jsx)("div", {
            className: "CharCustomisationMain",
            children: (0, KB.jsx)(kt.Suspense, {
              fallback: (0, KB.jsx)(tL, {}),
              children: (0, KB.jsx)(NL, {
                sections: Ot,
                jump: Kt,
                onSectionShown: it
              }, null !== (Bt = null === (St = xt.current) || void 0 === St ? void 0 : St.mountKey) && void 0 !== Bt ? Bt : 0)
            })
          })
        })
      }) : null
    }
    var YL = Bt(39339),
      DL = Bt(7135),
      dL = Bt(6551),
      xL = Bt(6602),
      nL = Bt(13146),
      UL = Bt(39343),
      ML = Bt(39354),
      iL = Bt(9982),
      WL = Bt(2755),
      fL = Bt(8199);

    function KL(tt) {
      let {
        item: rt,
        size: Bt
      } = tt;
      const {
        image: kt,
        schematicId: St,
        imageColour: Nt
      } = rt;
      if (St) return (0, KB.jsx)("div", {
        className: "ShopSchematic",
        style: Bt && {
          width: `${Bt.width}rem`,
          height: `${Bt.height}rem`
        },
        children: (0, KB.jsx)(fL.d, {
          game: {
            schematicId: St
          }
        })
      });
      if ((0, iL.g)(kt)) {
        const tt = Bt && `${Bt.height}rem`;
        return (0, KB.jsx)("img", {
          src: Vk.l[kt],
          style: Bt && {
            width: tt,
            height: tt
          },
          alt: kt,
          draggable: !1
        })
      }
      var gt, Lt, Yt;
      if ((0, WL.g)(kt)) return Bt ? (0, KB.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${Bt.width}rem`,
          height: "0",
          minHeight: `${Bt.height}rem`
        },
        children: (0, KB.jsx)(WL.e, {
          itemName: kt,
          amount: null !== (gt = rt.amount) && void 0 !== gt ? gt : 0,
          amountFontSize: Bt.height / 4 + "rem",
          enchantmentTier: null === (Lt = rt.enchant) || void 0 === Lt ? void 0 : Lt.tier
        })
      }) : (0, KB.jsx)(WL.e, {
        itemName: kt,
        amount: 0,
        enchantmentTier: null === (Yt = rt.enchant) || void 0 === Yt ? void 0 : Yt.tier
      });
      const Dt = kt.slice(-4);
      return ".jpg" === Dt || ".png" === Dt ? (0, KB.jsx)(ZL, {
        image: kt,
        width: null === Bt || void 0 === Bt ? void 0 : Bt.width
      }) : (0, KB.jsx)(nB.b, {
        name: kt,
        className: "SelectedItemImage",
        style: {
          color: Nt
        }
      })
    }

    function ZL(tt) {
      let {
        image: rt,
        width: Bt
      } = tt;
      const {
        gameNameWithVariation: kt
      } = (0, fS.h)("connectedGame"), St = rt.endsWith(".jpg");
      return (0, KB.jsx)("img", {
        className: Qk()({
          ShopPixelImage: !St
        }),
        style: void 0 === Bt ? void 0 : {
          width: `${St?1.6*Bt:Bt}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,CB.Ab)(kt)}/${rt}`,
        alt: rt,
        draggable: !1
      })
    }
    var XL = Bt(2841),
      QL = Bt(39187),
      wL = Bt(2532),
      hL = Bt(39364),
      OL = Bt(1518),
      jL = Bt(2231),
      PL = Bt(13281),
      cL = Bt(4432),
      bL = Bt(4437),
      mL = Bt(39367);
    const yL = [{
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

    function FL(tt) {
      for (const {
          threshold: rt,
          suffix: Bt
        }
        of yL)
        if (tt >= rt) {
          const kt = tt / rt;
          return kt >= 100 ? `${Math.floor(kt)}${Bt}` : kt >= 10 ? `${kt.toFixed(1).replace(/\.0$/,"")}${Bt}` : `${kt.toFixed(2).replace(/\.?0+$/,"")}${Bt}`
        } return String(tt)
    }
    const pL = {
        normal: "0.8em",
        big: "1em"
      },
      aL = (0, kt.memo)((function(tt) {
        let {
          item: rt,
          amount: Bt = 0,
          size: kt = "normal",
          tier: St = null
        } = tt;
        return (0, KB.jsx)("div", {
          className: Qk()("SmpSlot", `SmpSlot-${kt}`),
          children: rt && (0, KB.jsx)(WL.e, {
            itemName: rt,
            amount: Bt > 1 ? Bt : 0,
            amountFontSize: pL[kt],
            enchantmentTier: St
          })
        })
      }));

    function sL(tt) {
      let {
        enchant: rt
      } = tt;
      const Bt = rt ? (0, UL.i)(rt.enchantments) : [];
      return 0 === Bt.length ? null : (0, KB.jsx)("small", {
        className: "SmpEnchantments",
        children: Bt.map((tt => {
          let [Bt, kt] = tt;
          return (0, KB.jsxs)("span", {
            children: [(0, KB.jsx)(wL.c, {
              text: [{
                icon: (0, UL.e)(Bt, null === rt || void 0 === rt ? void 0 : rt.enchantmentData)
              }]
            }), (0, UL.h)(Bt, kt)]
          }, Bt)
        }))
      })
    }

    function CL(tt) {
      let {
        amount: rt,
        exact: Bt = !1,
        className: kt
      } = tt;
      return (0, KB.jsxs)("span", {
        className: Qk()("SmpGold", kt),
        children: [(0, KB.jsx)("span", {
          className: "SmpCoin",
          children: (0, KB.jsx)(WL.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), Bt ? rt.toLocaleString("en-US") : FL(rt)]
      })
    }

    function VL(tt) {
      let {
        className: rt,
        children: Bt
      } = tt;
      return (0, KB.jsx)(hk.d, {
        level: 3,
        size: "medium",
        surface: "raised",
        className: rt,
        children: Bt
      })
    }

    function TL(tt) {
      let {
        className: rt,
        children: Bt,
        ...kt
      } = tt;
      return (0, KB.jsx)(hk.d, {
        ...kt,
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: rt,
        children: Bt
      })
    }

    function uL(tt) {
      let {
        count: rt = 5,
        grid: Bt = !1
      } = tt;
      return (0, KB.jsx)("div", {
        className: Bt ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: rt
        }, ((tt, rt) => (0, KB.jsxs)(VL, {
          className: Qk()(Bt ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, KB.jsx)("div", {
            className: Qk()("SmpSlot", Bt ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, KB.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, KB.jsx)("b", {}), (0, KB.jsx)("small", {})]
          }), (0, KB.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, rt)))
      })
    }

    function JL(tt) {
      let {
        title: rt,
        children: Bt
      } = tt;
      return (0, KB.jsxs)(hk.d, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, KB.jsx)("b", {
          children: rt
        }), Bt && (0, KB.jsx)("small", {
          children: Bt
        })]
      })
    }

    function AL(tt) {
      let {
        entry: rt
      } = tt;
      return (0, KB.jsx)(JL, {
        title: (0, KB.jsx)(wL.c, {
          text: rt.item.customTitle
        }),
        children: (0, KB.jsx)(wL.c, {
          text: rt.item.description
        })
      })
    }

    function qL(tt) {
      return 0 === tt.options.length ? null : (0, KB.jsx)(gg.c, {
        ...tt,
        className: Qk()("SmpChoice", tt.className),
        reselectable: !0
      })
    }

    function zL() {
      return (0, KB.jsx)("span", {
        className: "SmpLoader",
        children: (0, KB.jsx)(UB.c, {})
      })
    }

    function lL(tt) {
      let {
        value: rt,
        onChange: Bt,
        min: St = 1,
        max: Nt,
        step: gt = 1,
        label: Lt
      } = tt;
      const Yt = (0, kt.useRef)(null),
        Dt = (0, kt.useRef)(rt);
      Dt.current = rt;
      const [dt, xt] = (0, kt.useState)(null), nt = tt => Math.max(St, Math.min(Nt, Math.floor(tt))), Ut = tt => {
        const rt = Dt.current,
          kt = "function" === typeof gt ? gt(rt, tt) : gt,
          St = nt(rt + kt * tt);
        Dt.current = St, Bt(St)
      };
      (0, kt.useEffect)((() => {
        if (null === dt) return;
        let tt;
        const rt = () => {
            xt(null)
          },
          Bt = setTimeout((() => {
            tt = setInterval((() => {
              Ut(dt);
              const tt = Dt.current;
              (dt > 0 ? tt >= Nt : tt <= St) && rt()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", rt), window.addEventListener("pointercancel", rt), window.addEventListener("blur", rt), () => {
          clearTimeout(Bt), clearInterval(tt), window.removeEventListener("pointerup", rt), window.removeEventListener("pointercancel", rt), window.removeEventListener("blur", rt)
        }
      }), [dt]), (0, kt.useEffect)((() => {
        const tt = Yt.current;
        tt && document.activeElement !== tt && tt.value !== String(rt) && (tt.value = String(rt))
      }), [rt]), (0, kt.useEffect)((() => {
        const tt = Yt.current;
        if (!tt) return;
        const rt = () => {
          tt.value = String(Dt.current)
        };
        return tt.addEventListener("blur", rt), () => {
          tt.removeEventListener("blur", rt)
        }
      }), []);
      const Mt = tt => (0, KB.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${tt>0?"More":"Less"} ${Lt}`,
        disabled: tt > 0 ? rt >= Nt : rt <= St,
        onPointerDown: rt => {
          0 === rt.button && (Ut(tt), xt(tt))
        },
        onKeyDown: rt => {
          "Enter" !== rt.key && " " !== rt.key || Ut(tt)
        },
        onContextMenu: tt => {
          tt.preventDefault()
        },
        children: tt > 0 ? "+" : "\u2212"
      });
      return (0, KB.jsxs)("div", {
        className: "SmpStepper",
        children: [Mt(-1), (0, KB.jsx)(MB.e, {
          className: "SmpStepperInput",
          domRef: Yt,
          defaultValue: String(rt),
          ariaLabel: Lt,
          type: "text",
          blurOnEnter: !0,
          onValueChange: tt => {
            const rt = tt.replace(/[^\d]/g, "");
            Yt.current && rt !== tt && (Yt.current.value = rt), "" !== rt && Bt(nt(Number(rt)))
          }
        }), Mt(1)]
      })
    }

    function oL(tt) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, tt))) - 1))
    }
    var eL = Bt(39372),
      HL = Bt(799);
    const vL = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    HL.w, CB.sc.length;
    new Map;
    var IL = Bt(6439);

    function GL(tt, rt) {
      var Bt;
      return rt && (null === (Bt = tt[rt]) || void 0 === Bt ? void 0 : Bt.smp) || null
    }

    function RL(tt, rt) {
      const Bt = [];
      for (const St of (0, mL.j)(tt)) {
        var kt;
        const Nt = tt[St];
        (null === (kt = Nt.smp) || void 0 === kt ? void 0 : kt.kind) === rt && Bt.push({
          key: St,
          item: Nt,
          meta: Nt.smp
        })
      }
      return Bt
    }

    function EL(tt, rt) {
      var Bt;
      return null !== (Bt = RL(tt, rt)[0]) && void 0 !== Bt ? Bt : null
    }
    const tY = "50% 0% 50% 0%",
      rY = [{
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

    function BY(tt) {
      const rt = tt - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: Bt,
          suffix: kt
        }
        of rY)
        if (rt >= Bt) return `${Math.floor(rt/Bt)}${kt}`;
      return "<1s"
    }

    function kY(tt) {
      const rt = tt.map(nL.f),
        Bt = [];
      return rt.forEach(((tt, kt) => {
        const St = function(tt) {
            const rt = tt.match(/\d+/);
            return rt ? Number(rt[0]) : 0
          }(tt),
          Nt = kt === rt.length - 1;
        (Nt || 1 === St || 10 === St || 100 === St) && Bt.push({
          label: tt,
          quantity: St,
          isAll: Nt
        })
      })), Bt
    }
    let SY = null;

    function NY(tt, rt) {
      const Bt = rt.trim().toLowerCase();
      if (!Bt) return [];
      const kt = tt => {
          if (tt === Bt) return 0;
          if (tt.startsWith(Bt)) return 1;
          const rt = tt.indexOf(Bt);
          return -1 === rt ? -1 : 2 + rt
        },
        St = [];
      for (const Lt of tt) {
        const tt = [kt(Lt.lowerLabel), kt(Lt.lowerName)].filter((tt => -1 !== tt));
        tt.length && St.push({
          item: Lt,
          rank: Math.min(...tt)
        })
      }
      if (St.length > 0) return St.sort(((tt, rt) => tt.rank - rt.rank)).map((tt => tt.item));
      const Nt = [...Bt],
        gt = tt => {
          let rt = 0;
          for (const Bt of Nt) {
            if (rt = tt.indexOf(Bt, rt), -1 === rt) return !1;
            rt++
          }
          return !0
        };
      return tt.filter((tt => gt(tt.lowerLabel) || gt(tt.lowerName)))
    }

    function gY(tt, rt) {
      var Bt;
      return null !== (Bt = null === tt || void 0 === tt ? void 0 : tt[rt]) && void 0 !== Bt ? Bt : rt
    }

    function LY(tt, rt) {
      const Bt = tt.userInput;
      return void 0 !== rt && "dropdown" === (null === Bt || void 0 === Bt ? void 0 : Bt.type) && Bt.dropdownOptions.map(nL.f).includes(rt) ? rt : function(tt) {
        const rt = tt.userInput;
        if ("dropdown" !== (null === rt || void 0 === rt ? void 0 : rt.type) || 0 === rt.dropdownOptions.length) return null;
        const Bt = rt.dropdownOptions.map(nL.f);
        return rt.initialValue && Bt.includes(rt.initialValue) ? rt.initialValue : Bt[Bt.length - 1]
      }(tt)
    }

    function YY(tt) {
      return void 0 === tt ? "" : JSON.stringify(tt)
    }
    const DY = (0, kt.createContext)(null);

    function dY() {
      return (0, kt.useContext)(DY)
    }
    var xY = Bt(5718);
    const nY = (0, kt.memo)((function(tt) {
        let {
          name: rt,
          label: Bt,
          onPick: kt
        } = tt;
        return (0, KB.jsxs)(TL, {
          className: "SmpCatalogueTile",
          title: Bt,
          onClick: () => {
            kt(rt)
          },
          children: [(0, KB.jsx)(aL, {
            item: rt,
            size: "big"
          }), (0, KB.jsx)("span", {
            children: Bt
          })]
        })
      })),
      UY = (0, kt.memo)((function(tt) {
        let {
          items: rt,
          query: Bt,
          onPick: St
        } = tt;
        const {
          t: Nt
        } = (0, Dt.B)(), [gt, Lt] = (0, kt.useState)(new Set), Yt = (0, kt.useMemo)((() => function(tt) {
          const rt = new Map;
          for (const Bt of tt) {
            let tt = rt.get(Bt.category);
            tt || (tt = [], rt.set(Bt.category, tt)), tt.push(Bt)
          }
          return [...vL, "other"].filter((tt => rt.has(tt))).map((tt => ({
            category: tt,
            items: rt.get(tt)
          })))
        }(rt)), [rt]), dt = (0, kt.useMemo)((() => NY(rt, Bt).slice(0, 60)), [rt, Bt]);
        return Bt.trim() ? 0 === dt.length ? (0, KB.jsx)(JL, {
          title: Nt("smpShop:noItemsFound", {
            query: Bt.trim()
          }),
          children: Nt("smpShop:tryShorterName")
        }) : (0, KB.jsx)(xY.d, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: tY,
          observerUpdateDeps: [Bt],
          children: dt.map((tt => (0, KB.jsx)(nY, {
            name: tt.name,
            label: tt.label,
            onPick: St
          }, tt.name)))
        }) : (0, KB.jsx)(KB.Fragment, {
          children: Yt.map((tt => {
            let {
              category: rt,
              items: Bt
            } = tt;
            const kt = gt.has(rt) || Bt.length <= 48,
              Yt = kt ? Bt : Bt.slice(0, 48);
            return (0, KB.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, KB.jsxs)("h4", {
                children: [Nt("other" === rt ? "smpShop:otherItems" : `creativeInventory:${rt}`), !kt && (0, KB.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    Lt(new Set([...gt, rt]))
                  },
                  children: Nt("smpShop:showAll", {
                    count: Bt.length
                  })
                })]
              }), (0, KB.jsx)(xY.d, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: tY,
                observerUpdateDeps: [kt],
                children: Yt.map((tt => (0, KB.jsx)(nY, {
                  name: tt.name,
                  label: tt.label,
                  onPick: St
                }, tt.name)))
              })]
            }, rt)
          }))
        })
      }));

    function MY(tt, rt) {
      const {
        searched: Bt,
        shown: St,
        searchFor: Nt,
        loading: gt
      } = function(tt, rt) {
        var Bt;
        const St = dY(),
          [Nt, gt] = (0, kt.useState)(void 0),
          Lt = (0, kt.useRef)(void 0),
          Yt = (0, kt.useRef)(0),
          Dt = (0, kt.useRef)(void 0),
          dt = null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.meta.item) && void 0 !== Bt ? Bt : null,
          xt = !!tt && St.isPending(tt.key);
        (0, kt.useEffect)((() => {
          if (!tt || xt || !rt || void 0 === Nt || Nt === dt) return;
          const Bt = Nt === Lt.current && St.gaveUpAt(tt.key) > Yt.current && Dt.current !== Nt;
          (Nt !== Lt.current || Bt) && St.act(tt.key, null !== Nt && void 0 !== Nt ? Nt : "*", Bt) && (Bt && (Dt.current = Nt), Lt.current = Nt, Yt.current = Date.now())
        }), [tt, xt, rt, Nt, dt, St]);
        const nt = (0, kt.useCallback)((tt => {
            Lt.current = void 0, Dt.current = void 0, gt(tt)
          }), []),
          Ut = void 0 !== Nt && Nt !== dt && (xt || Lt.current !== Nt);
        return {
          searched: dt,
          shown: Ut ? Nt : dt,
          searchFor: nt,
          loading: Ut || xt || null !== dt && !rt
        }
      }(tt, rt), Lt = (0, kt.useMemo)((() => function() {
        var tt;
        let rt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          kt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const St = `${(0,IL.e)()}\x1f${rt.join("\x1e")}\x1f${Bt.join("\x1e")}\x1f${JSON.stringify(kt)}`;
        if ((null === (tt = SY) || void 0 === tt ? void 0 : tt.key) === St) return SY.items;
        const Nt = new Set(Bt),
          gt = new Set,
          Lt = [],
          Yt = (tt, rt) => {
            var Bt;
            if (!tt || gt.has(tt) || Nt.has(tt)) return;
            gt.add(tt);
            const St = null !== (Bt = kt[tt]) && void 0 !== Bt ? Bt : tt;
            Lt.push({
              name: tt,
              label: St,
              lowerLabel: St.toLowerCase(),
              lowerName: tt.toLowerCase(),
              category: rt
            })
          };
        for (const dt of (0, eL.creativeItemIds)()) {
          var Dt;
          (0, eL.itemIsDisabled)(dt, !0, !0, !1) || (0, eL.showOnlyInCreativeSearch)(dt) || Yt((0, IL.d)(dt), null !== (Dt = (0, eL.creativeCategoryOf)(dt)) && void 0 !== Dt ? Dt : "other")
        }
        for (const dt of rt) Yt(dt, "other");
        return SY = {
          key: St,
          items: Lt
        }, Lt
      }(null === tt || void 0 === tt ? void 0 : tt.meta.extra, null === tt || void 0 === tt ? void 0 : tt.meta.excluded, null === tt || void 0 === tt ? void 0 : tt.meta.names)), [null === tt || void 0 === tt ? void 0 : tt.meta.extra, null === tt || void 0 === tt ? void 0 : tt.meta.excluded, null === tt || void 0 === tt ? void 0 : tt.meta.names]), [Yt, Dt] = (0, kt.useState)(""), [dt, xt] = (0, kt.useState)(0), [nt, Ut] = (0, kt.useState)("recent"), Mt = (0, kt.useCallback)((tt => {
        Dt(""), xt((tt => tt + 1)), Nt(tt)
      }), [Nt]), it = "browse" === nt || "" !== Yt.trim();
      return {
        searched: Bt,
        shown: St,
        searchFor: Nt,
        loading: gt,
        catalogue: Lt,
        names: null === tt || void 0 === tt ? void 0 : tt.meta.names,
        query: Yt,
        setQuery: Dt,
        searchBoxKey: dt,
        pickItem: Mt,
        setView: Ut,
        browsing: it
      }
    }

    function iY(tt) {
      let {
        browser: rt,
        children: Bt
      } = tt;
      const {
        t: kt
      } = (0, Dt.B)(), St = dY();
      return (0, KB.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, KB.jsx)("div", {
          className: "SmpSearch",
          children: (0, KB.jsx)(MB.e, {
            className: "SmpSearchInput",
            placeholderText: kt("smpShop:searchPlaceholder"),
            defaultValue: rt.query,
            onValueChange: tt => {
              rt.setQuery(tt), rt.searched && tt.trim() && rt.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const tt = NY(rt.catalogue, rt.query)[0];
              tt ? rt.pickItem(tt.name) : rt.query.trim() && St.notify(kt("smpShop:noItemsFound", {
                query: rt.query.trim()
              }))
            }
          }, rt.searchBoxKey)
        }), Bt]
      })
    }

    function WY(tt) {
      let {
        browser: rt,
        recentLabel: Bt,
        children: kt
      } = tt;
      const {
        t: St
      } = (0, Dt.B)();
      return (0, KB.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, KB.jsx)(qL, {
          options: [{
            value: "recent",
            label: Bt
          }, {
            value: "browse",
            label: St("smpShop:browseItems")
          }],
          value: rt.browsing ? "browse" : "recent",
          onChange: rt.setView,
          ariaLabel: St("smpShop:show")
        }), !rt.browsing && kt]
      })
    }

    function fY(tt) {
      let {
        item: rt,
        names: Bt,
        summary: kt,
        onBack: St,
        children: Nt
      } = tt;
      const {
        t: gt
      } = (0, Dt.B)();
      return (0, KB.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, KB.jsx)(xB.e, {
          className: "SmpBackButton",
          onClick: St,
          children: gt("general:back")
        }), (0, KB.jsx)(aL, {
          item: rt,
          size: "big"
        }), (0, KB.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, KB.jsx)("b", {
            children: gY(Bt, rt)
          }), kt && (0, KB.jsx)("small", {
            children: kt
          })]
        }), Nt]
      })
    }

    function KY(tt) {
      let {
        browser: rt,
        className: Bt,
        action: kt,
        above: St,
        list: Nt,
        summary: gt,
        recentLabel: Lt,
        listControls: Yt,
        onBack: Dt
      } = tt;
      return (0, KB.jsxs)("div", {
        className: Qk()("SmpScreen", Bt),
        children: [(0, KB.jsx)(iY, {
          browser: rt,
          children: kt
        }), rt.shown && (0, KB.jsx)(fY, {
          item: rt.shown,
          names: rt.names,
          summary: !rt.loading && gt,
          onBack: () => {
            null === Dt || void 0 === Dt || Dt(), rt.searchFor(null)
          },
          children: Yt
        }), St, rt.shown ? Nt : (0, KB.jsxs)(KB.Fragment, {
          children: [(0, KB.jsx)(WY, {
            browser: rt,
            recentLabel: Lt,
            children: Yt
          }), rt.browsing ? (0, KB.jsx)(UY, {
            items: rt.catalogue,
            query: rt.query,
            onPick: rt.pickItem
          }) : Nt]
        })]
      })
    }

    function ZY(tt, rt) {
      const Bt = tt.map((tt => {
        let {
          meta: rt
        } = tt;
        return rt.pricePerItem
      }));
      return "min" === rt ? Math.min(...Bt) : Math.max(...Bt)
    }
    var XY = Bt(10572);
    const QY = (0, kt.memo)((function(tt) {
      var rt, Bt, kt;
      const {
        t: St
      } = (0, Dt.B)(), Nt = null === tt.seller, gt = tt.quantity * tt.pricePerItem;
      return (0, KB.jsxs)(VL, {
        className: tt.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, KB.jsx)(aL, {
          item: tt.item,
          amount: tt.quantity,
          size: tt.grid ? "big" : "normal",
          tier: null !== (rt = null === (Bt = tt.enchant) || void 0 === Bt ? void 0 : Bt.tier) && void 0 !== rt ? rt : null
        }), (0, KB.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, KB.jsx)("b", {
            children: (0, KB.jsx)(wL.c, {
              text: null !== (kt = tt.title) && void 0 !== kt ? kt : `${tt.quantity}x ${tt.item}`
            })
          }), (0, KB.jsx)(sL, {
            enchant: tt.enchant
          }), (0, KB.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, KB.jsx)("span", {
              children: Nt ? St("smpShop:you") : (0, KB.jsx)(wL.c, {
                text: [{
                  entityName: tt.seller
                }]
              })
            }), (0, KB.jsx)("span", {
              children: St("smpShop:timeLeft", {
                time: BY(tt.expiresAt)
              })
            })]
          })]
        }), (0, KB.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, KB.jsx)(CL, {
            amount: tt.pricePerItem
          }), (0, KB.jsx)("small", {
            children: St("smpShop:each")
          })]
        }), (0, KB.jsx)(xB.g, {
          className: "SmpBuyButton",
          disabled: Nt || !tt.canAfford && !tt.busy,
          loading: tt.busy,
          onClick: () => {
            tt.onBuy(tt.itemKey)
          },
          children: Nt ? St("smpShop:yours") : (0, KB.jsx)(CL, {
            amount: gt
          })
        })]
      })
    }));

    function wY(tt) {
      let {
        view: rt,
        onChange: Bt
      } = tt;
      const {
        t: kt
      } = (0, Dt.B)();
      return (0, KB.jsx)(gg.c, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: kt("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, KB.jsx)(nB.b, {
            name: "list"
          }),
          ariaLabel: kt("smpShop:listView")
        }, {
          value: "grid",
          label: (0, KB.jsx)(nB.b, {
            name: "grid-2"
          }),
          ariaLabel: kt("smpShop:gridView")
        }],
        value: rt,
        onChange: Bt
      })
    }

    function hY(tt) {
      let {
        entries: rt,
        view: Bt
      } = tt;
      const {
        t: kt
      } = (0, Dt.B)(), St = dY(), Nt = "grid" === Bt;
      return (0, KB.jsxs)(KB.Fragment, {
        children: [!Nt && (0, KB.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, KB.jsx)("span", {}), (0, KB.jsx)("span", {
            children: kt("smpShop:columnItem")
          }), (0, KB.jsx)("span", {
            children: kt("smpShop:columnPriceEach")
          }), (0, KB.jsx)("span", {
            children: kt("smpShop:columnTotal")
          })]
        }), (0, KB.jsx)(xY.d, {
          lazyLoadedClassName: Nt ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: tY,
          observerUpdateDeps: [rt.length],
          children: rt.map((tt => {
            let {
              key: rt,
              item: Bt,
              meta: kt
            } = tt;
            const gt = kt.quantity * kt.pricePerItem;
            return (0, KB.jsx)(QY, {
              itemKey: rt,
              item: kt.item,
              title: Bt.customTitle,
              quantity: kt.quantity,
              pricePerItem: kt.pricePerItem,
              seller: kt.seller,
              expiresAt: kt.expiresAt,
              enchant: Bt.enchant,
              busy: St.isPending(rt) || null !== kt.seller && !1 === Bt.canBuy,
              canAfford: St.canAfford(Bt, gt),
              grid: Nt,
              onBuy: St.act
            }, rt)
          }))
        }, Bt)]
      })
    }
    const OY = [1, 10, 100],
      jY = [1, 10, 100, 999];

    function PY(tt) {
      var rt, Bt, St, Nt, gt, Lt, Yt, dt, xt, nt;
      const {
        t: Ut
      } = (0, Dt.B)(), Mt = dY(), {
        creator: it,
        mode: Wt
      } = tt, [ft, Kt] = (0, kt.useState)(null !== (rt = null === it || void 0 === it ? void 0 : it.meta.item) && void 0 !== rt ? rt : null), [Zt, Xt] = (0, kt.useState)(1), [Qt, wt] = (0, kt.useState)(0), [ht, Ot] = (0, kt.useState)(""), [jt, Pt] = (0, kt.useState)(0), ct = (0, kt.useRef)(ft), bt = (0, kt.useRef)(!1), [mt, yt] = (0, kt.useState)(!1), Ft = null !== (Bt = null === it || void 0 === it ? void 0 : it.meta.item) && void 0 !== Bt ? Bt : null, pt = null !== (St = null === it || void 0 === it ? void 0 : it.meta.owned) && void 0 !== St ? St : 0;
      (0, kt.useEffect)((() => {
        tt.searching || null === Ft || Ft === ct.current || (ct.current = Ft, bt.current = !1, Kt(Ft), wt(0), Xt("list" === Wt ? Math.max(1, pt) : 1))
      }), [Ft, tt.searching]);
      const st = !!it && !!ft && it.meta.item === ft,
        Ct = st ? it.meta.owned : null !== (Nt = null === (gt = tt.inventory) || void 0 === gt || null === (Lt = gt.find((tt => tt.item === ft))) || void 0 === Lt ? void 0 : Lt.quantity) && void 0 !== Nt ? Nt : 0,
        Vt = "list" === Wt ? Math.max(1, Ct) : 45954,
        Tt = null !== (Yt = tt.prices[0]) && void 0 !== Yt ? Yt : null,
        ut = tt.prices.length ? Math.round(tt.prices.reduce(((tt, rt) => tt + rt), 0) / tt.prices.length) : null,
        Jt = null === (dt = tt.inventory) || void 0 === dt || null === (xt = dt.find((tt => tt.item === ft))) || void 0 === xt ? void 0 : xt.sellPrice;
      (0, kt.useEffect)((() => {
        var tt;
        st && (Xt((tt => "list" === Wt ? Math.min(Math.max(1, tt), Math.max(1, Ct)) : tt)), bt.current || wt(null !== (tt = null !== Tt && void 0 !== Tt ? Tt : ut) && void 0 !== tt ? tt : Math.max(1, null !== Jt && void 0 !== Jt ? Jt : 1)))
      }), [st, Ct, ft, Tt, ut]);
      const At = tt => {
          bt.current = !0, wt(tt)
        },
        qt = rt => {
          var Bt, kt, St;
          ct.current = rt, bt.current = !1, yt(!1), Ot(""), Pt((tt => tt + 1)), Kt(rt), wt(0), Xt("list" === Wt && null !== (Bt = null === (kt = tt.inventory) || void 0 === kt || null === (St = kt.find((tt => tt.item === rt))) || void 0 === St ? void 0 : St.quantity) && void 0 !== Bt ? Bt : 1), (null === it || void 0 === it ? void 0 : it.meta.item) !== rt && tt.onPickItem(rt)
        },
        zt = Zt * Qt,
        lt = "list" === Wt && null !== it && void 0 !== it && it.meta.fee ? function(tt, rt) {
          const Bt = Math.max(0, rt - tt.taxFreeAllowance);
          return Math.ceil(Math.round(Bt * tt.rate * 1e6) / 1e6)
        }(it.meta.fee, zt) : 0,
        ot = !!it && Mt.isPending(it.key),
        et = st && !tt.searching && Zt >= 1 && Qt >= 1 && ("order" === Wt || Ct >= Zt) && !ot,
        Ht = !!ft && !st && !tt.searching && Zt >= 1 && Qt >= 1,
        vt = () => {
          et ? Mt.act(it.key, `${Zt}|${Qt}`) : Ht && (tt.onPickItem(ft), yt(!0))
        };
      (0, kt.useEffect)((() => {
        mt && st && !tt.searching && (yt(!1), vt())
      }), [mt, st, tt.searching]);
      const It = !!ft && !st && (tt.searching || mt),
        Gt = ft ? gY(tt.names, ft) : "",
        Rt = (0, kt.useMemo)((() => NY(tt.catalogue, ht).slice(0, 8)), [tt.catalogue, ht]),
        Et = ("list" === Wt ? OY.filter((tt => tt < Ct)) : jY).map((tt => ({
          value: tt,
          label: String(tt)
        })));
      "list" === Wt && Ct > 0 && Et.push({
        value: Ct,
        label: Ut("smpShop:all", {
          count: Ct
        })
      });
      const tr = [];
      return null !== Tt && (Tt > 1 && tr.push({
        value: Tt - 1,
        label: Ut("smpShop:undercut", {
          price: FL(Tt - 1)
        })
      }), tr.push({
        value: Tt,
        label: Ut("smpShop:lowest", {
          price: FL(Tt)
        })
      })), null !== ut && ut !== Tt && tr.push({
        value: ut,
        label: Ut("smpShop:average", {
          price: FL(ut)
        })
      }), (0, KB.jsxs)(hk.d, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, KB.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, KB.jsx)("b", {
            children: Ut("list" === Wt ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, KB.jsx)(TL, {
            className: "SmpIconButton",
            "aria-label": Ut("smpShop:close"),
            onClick: tt.onClose,
            children: (0, KB.jsx)(nB.b, {
              name: "xmark"
            })
          })]
        }), "list" === Wt && (0, KB.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (nt = tt.inventory) && void 0 !== nt && nt.length ? tt.inventory.map((tt => {
            let {
              item: rt,
              quantity: Bt
            } = tt;
            return (0, KB.jsx)(TL, {
              title: rt,
              className: Qk()("SmpPickerSlot", {
                SmpPickerSlotOn: rt === ft
              }),
              onClick: () => {
                qt(rt)
              },
              children: (0, KB.jsx)(aL, {
                item: rt,
                amount: Bt
              })
            }, rt)
          })) : (0, KB.jsx)("span", {
            className: "SmpMuted",
            children: Ut("smpShop:nothingToList")
          })
        }), ("list" === Wt || !ft) && (0, KB.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, KB.jsx)(MB.e, {
            className: "SmpSearchInput",
            placeholderText: Ut("list" === Wt ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: ht,
            onValueChange: Ot,
            blurOnEnter: !0,
            onEnter: () => {
              Rt[0] && qt(Rt[0].name)
            }
          }, jt), Rt.length > 0 && (0, KB.jsx)("div", {
            className: "SmpPicker",
            children: Rt.map((tt => {
              let {
                name: rt
              } = tt;
              return (0, KB.jsx)(TL, {
                title: rt,
                className: Qk()("SmpPickerSlot", {
                  SmpPickerSlotOn: rt === ft
                }),
                onClick: () => {
                  qt(rt)
                },
                children: (0, KB.jsx)(aL, {
                  item: rt
                })
              }, rt)
            }))
          })]
        }), ft && (0, KB.jsxs)(KB.Fragment, {
          children: [(0, KB.jsxs)("div", {
            className: "SmpPickedName",
            children: [Gt, It && (0, KB.jsx)(zL, {})]
          }), (0, KB.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, KB.jsxs)("div", {
              className: "SmpField",
              children: [(0, KB.jsxs)("span", {
                children: [Ut("smpShop:quantity"), "list" === Wt && st && (0, KB.jsx)("small", {
                  children: Ut("smpShop:youHave", {
                    count: Ct
                  })
                })]
              }), (0, KB.jsx)(lL, {
                value: Zt,
                onChange: Xt,
                max: Vt,
                label: Ut("smpShop:quantity")
              }), (0, KB.jsx)(qL, {
                options: Et,
                value: Zt,
                onChange: Xt,
                ariaLabel: Ut("smpShop:quantity")
              })]
            }), (0, KB.jsxs)("div", {
              className: "SmpField",
              children: [(0, KB.jsx)("span", {
                children: Ut("smpShop:pricePerItem")
              }), (0, KB.jsx)(lL, {
                value: Math.max(1, Qt),
                onChange: At,
                max: 9999999,
                step: oL,
                label: Ut("smpShop:pricePerItem")
              }), (0, KB.jsx)(qL, {
                options: tr,
                value: Qt,
                onChange: At,
                ariaLabel: Ut("smpShop:pricePerItem")
              })]
            })]
          }), "list" === Wt && (0, KB.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, KB.jsxs)("span", {
              children: [Ut("smpShop:youGet"), " ", (0, KB.jsx)(CL, {
                amount: Math.max(0, zt - lt),
                exact: !0
              })]
            }), (0, KB.jsx)("small", {
              children: lt > 0 ? Ut("smpShop:listingFee", {
                fee: lt.toLocaleString("en-US")
              }) : Ut("smpShop:listingRules")
            })]
          }), (0, KB.jsx)(xB.n, {
            className: "SmpSubmit",
            disabled: !et && !Ht && !ot,
            loading: ot || It || st && tt.searching,
            onClick: vt,
            children: "list" === Wt ? Ut("smpShop:listButton", {
              count: Zt,
              item: Gt
            }) : (0, KB.jsxs)(KB.Fragment, {
              children: [Ut("smpShop:orderButton", {
                count: Zt,
                item: Gt
              }), " ", Qt >= 1 && (0, KB.jsx)(CL, {
                amount: zt
              })]
            })
          })]
        })]
      })
    }

    function cY() {
      var tt;
      const {
        t: rt
      } = (0, Dt.B)(), Bt = dY(), St = null === (tt = Bt.shopInfo[Bt.categoryKey]) || void 0 === tt ? void 0 : tt.items, Nt = EL(St, "search"), gt = EL(St, "creator"), Lt = RL(St, "enchantedCreator"), Yt = RL(St, "listing"), dt = EL(St, "empty"), xt = MY(Nt, Yt.length > 0 || null !== dt), {
        searched: nt,
        shown: Ut,
        loading: Mt
      } = xt, [it, Wt] = (0, kt.useState)(!1), [ft, Kt] = function() {
        const [tt, rt] = (0, XY.e)("smpMarketView", "list");
        return ["grid" === tt ? "grid" : "list", rt]
      }(), Zt = "grid" === ft, Xt = (0, kt.useMemo)((() => Yt.filter((tt => {
        let {
          meta: rt
        } = tt;
        return null !== rt.seller && rt.item === nt
      })).map((tt => {
        let {
          meta: rt
        } = tt;
        return rt.pricePerItem
      })).sort(((tt, rt) => tt - rt))), [Yt, nt]), Qt = (0, kt.useMemo)((() => {
        const tt = new Set(xt.catalogue.map((tt => {
          let {
            name: rt
          } = tt;
          return rt
        })));
        return function(tt) {
          for (const rt in tt)
            if ("sell" === tt[rt].smp) return RL(tt[rt].items, "sell").filter((tt => {
              let {
                item: rt
              } = tt;
              return !rt.enchant
            })).map((tt => {
              let {
                meta: rt
              } = tt;
              return {
                item: rt.item,
                quantity: rt.quantity,
                sellPrice: rt.pricePerItem
              }
            }));
          return []
        }(Bt.shopInfo).filter((rt => {
          let {
            item: Bt
          } = rt;
          return tt.has(Bt)
        }))
      }), [Bt.shopInfo, xt.catalogue]);
      return (0, KB.jsx)(KY, {
        browser: xt,
        className: "SmpMarketTab",
        recentLabel: rt("smpShop:recentlyListed"),
        action: (0, KB.jsx)(xB.n, {
          className: "SmpSellButton",
          onClick: () => {
            Wt((tt => !tt))
          },
          children: rt("smpShop:sell")
        }),
        above: it && (0, KB.jsxs)(KB.Fragment, {
          children: [(0, KB.jsx)(PY, {
            mode: "list",
            creator: gt,
            inventory: Qt,
            catalogue: xt.catalogue,
            names: xt.names,
            searching: Mt,
            prices: Xt,
            onPickItem: xt.searchFor,
            onClose: () => {
              Wt(!1)
            }
          }), Lt.length > 0 && (0, KB.jsx)(bY, {
            entries: Lt
          })]
        }),
        listControls: (0, KB.jsx)(wY, {
          view: ft,
          onChange: Kt
        }),
        summary: Ut && (Yt.length > 0 ? rt(1 === Yt.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: Yt.length,
          price: FL(ZY(Yt, "min"))
        }) : rt("smpShop:noOneSelling", {
          item: gY(xt.names, Ut)
        })),
        list: Mt ? (0, KB.jsx)(uL, {
          grid: Zt
        }) : Yt.length > 0 ? (0, KB.jsx)(hY, {
          entries: Yt,
          view: ft
        }) : dt ? (0, KB.jsx)(AL, {
          entry: dt
        }) : (0, KB.jsx)(uL, {
          count: 3,
          grid: Zt
        })
      })
    }

    function bY(tt) {
      let {
        entries: rt
      } = tt;
      const {
        t: Bt
      } = (0, Dt.B)(), St = dY(), [Nt, gt] = (0, kt.useState)({});
      return (0, KB.jsx)("div", {
        className: "SmpList",
        children: rt.map((tt => {
          var rt, kt, Lt;
          let {
            key: Yt,
            item: Dt,
            meta: dt
          } = tt;
          const xt = null !== (rt = Nt[Yt]) && void 0 !== rt ? rt : 1;
          return (0, KB.jsxs)(VL, {
            className: "SmpRow",
            children: [(0, KB.jsx)(aL, {
              item: dt.item,
              amount: dt.quantity,
              tier: null !== (kt = null === (Lt = Dt.enchant) || void 0 === Lt ? void 0 : Lt.tier) && void 0 !== kt ? kt : null
            }), (0, KB.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, KB.jsx)("b", {
                children: (0, KB.jsx)(wL.c, {
                  text: Dt.customTitle
                })
              }), (0, KB.jsx)(sL, {
                enchant: Dt.enchant
              })]
            }), (0, KB.jsx)(lL, {
              value: xt,
              onChange: tt => {
                gt({
                  ...Nt,
                  [Yt]: tt
                })
              },
              max: 9999999,
              step: oL,
              label: Bt("smpShop:pricePerItem")
            }), (0, KB.jsxs)(xB.n, {
              loading: St.isPending(Yt),
              onClick: () => {
                St.act(Yt, String(xt))
              },
              children: [Bt("smpShop:list"), " ", (0, KB.jsx)(CL, {
                amount: xt
              })]
            })]
          }, Yt)
        }))
      })
    }
    const mY = (0, kt.memo)((function(tt) {
      let {
        itemKey: rt,
        item: Bt,
        quantity: kt,
        pricePerItem: St,
        tier: Nt,
        selected: gt,
        onSelect: Lt
      } = tt;
      return (0, KB.jsxs)(TL, {
        className: Qk()("SmpInventorySlot", {
          SmpInventorySlotOn: gt
        }),
        title: Bt,
        onClick: () => {
          Lt(rt)
        },
        children: [(0, KB.jsx)(aL, {
          item: Bt,
          amount: kt,
          tier: Nt
        }), (0, KB.jsx)(CL, {
          amount: St
        })]
      })
    }));

    function yY() {
      var tt;
      const {
        t: rt
      } = (0, Dt.B)(), Bt = dY(), St = null === (tt = Bt.shopInfo[Bt.categoryKey]) || void 0 === tt ? void 0 : tt.items, Nt = RL(St, "sell"), gt = EL(St, "empty"), [Lt, Yt] = (0, kt.useState)(null), [dt, xt] = (0, kt.useState)({}), nt = Nt.find((tt => {
        let {
          key: rt
        } = tt;
        return rt === Lt
      }));
      return 0 === Nt.length ? (0, KB.jsx)("div", {
        className: "SmpScreen",
        children: (0, KB.jsx)(JL, {
          title: gt ? (0, KB.jsx)(wL.c, {
            text: gt.item.customTitle
          }) : rt("smpShop:nothingToSell"),
          children: gt && (0, KB.jsx)(wL.c, {
            text: gt.item.description
          })
        })
      }) : (0, KB.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, KB.jsx)("div", {
          className: "SmpInventoryGrid",
          children: Nt.map((tt => {
            var rt, Bt;
            let {
              key: kt,
              item: St,
              meta: Nt
            } = tt;
            return (0, KB.jsx)(mY, {
              itemKey: kt,
              item: Nt.item,
              quantity: Nt.quantity,
              pricePerItem: Nt.pricePerItem,
              tier: null !== (rt = null === (Bt = St.enchant) || void 0 === Bt ? void 0 : Bt.tier) && void 0 !== rt ? rt : null,
              selected: kt === Lt,
              onSelect: Yt
            }, kt)
          }))
        }), (0, KB.jsx)(hk.d, {
          level: 3,
          surface: "panel",
          className: Qk()("SmpSellBar", {
            SmpSellBarIdle: !nt
          }),
          children: nt ? (0, KB.jsx)(FY, {
            entry: nt,
            choice: LY(nt.item, dt[nt.key]),
            onChoose: tt => {
              xt({
                ...dt,
                [nt.key]: tt
              })
            }
          }) : (0, KB.jsx)("span", {
            className: "SmpMuted",
            children: rt("smpShop:tapToSell")
          })
        })]
      })
    }

    function FY(tt) {
      var rt, Bt, kt, St;
      let {
        entry: Nt,
        choice: gt,
        onChoose: Lt
      } = tt;
      const {
        t: Yt
      } = (0, Dt.B)(), dt = dY(), {
        key: xt,
        item: nt,
        meta: Ut
      } = Nt, Mt = kY("dropdown" === (null === (rt = nt.userInput) || void 0 === rt ? void 0 : rt.type) ? nt.userInput.dropdownOptions : []), it = null === gt ? 0 : -(0, nL.b)(nt, gt);
      return (0, KB.jsxs)(KB.Fragment, {
        children: [(0, KB.jsx)(aL, {
          item: Ut.item,
          amount: Ut.quantity,
          tier: null !== (Bt = null === (kt = nt.enchant) || void 0 === kt ? void 0 : kt.tier) && void 0 !== Bt ? Bt : null
        }), (0, KB.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, KB.jsx)("b", {
            children: (0, KB.jsx)(wL.c, {
              text: null !== (St = nt.customTitle) && void 0 !== St ? St : Ut.item
            })
          }), (0, KB.jsx)(sL, {
            enchant: nt.enchant
          }), (0, KB.jsx)("small", {
            children: Yt("smpShop:sellEach", {
              count: Ut.quantity
            })
          })]
        }), (0, KB.jsx)(qL, {
          options: Mt.map((tt => {
            let {
              label: rt,
              quantity: Bt,
              isAll: kt
            } = tt;
            return {
              value: rt,
              label: kt ? Yt("smpShop:all", {
                count: Bt
              }) : String(Bt)
            }
          })),
          value: gt,
          onChange: Lt,
          ariaLabel: Yt("smpShop:quantity")
        }), (0, KB.jsxs)(xB.n, {
          loading: dt.isPending(xt),
          disabled: null === gt,
          onClick: () => {
            dt.act(xt, gt)
          },
          children: [Yt("smpShop:sellButton"), " ", (0, KB.jsx)(CL, {
            amount: it
          })]
        })]
      })
    }
    var pY = Bt(3879),
      aY = Bt(2779),
      sY = Bt(2654),
      CY = Bt(3873);

    function VY(tt) {
      let {
        count: rt
      } = tt;
      const {
        t: Bt
      } = (0, Dt.B)(), kt = (0, Nt.e)().userContext.getPlayerRanks().includes(VB.c.rank), St = (0, sY.e)(), gt = kt ? pY.h : pY.f;
      return (0, KB.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [Bt(rt > gt ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: rt,
          limit: gt
        }), !kt && St && (0, KB.jsxs)(TL, {
          className: "SmpHyperLimit",
          onClick: () => {
            (0, CY.t)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, KB.jsx)(aY.e, {}), " ", Bt("smpShop:hyperRankUpTo", {
            count: pY.h
          })]
        })]
      })
    }

    function TY() {
      var tt;
      const {
        t: rt
      } = (0, Dt.B)(), Bt = dY(), kt = null === (tt = Bt.shopInfo[Bt.categoryKey]) || void 0 === tt ? void 0 : tt.items, St = RL(kt, "collect"), Nt = RL(kt, "myListing"), gt = (tt, rt) => Bt.isPending(tt) || !1 === rt.canBuy;
      return (0, KB.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, KB.jsx)("h3", {
          className: "SmpSectionTitle",
          children: rt("smpShop:readyToCollect")
        }), St.length > 0 ? (0, KB.jsx)("div", {
          className: "SmpList",
          children: St.map((tt => {
            var kt, St;
            let {
              key: Nt,
              item: Lt,
              meta: Yt
            } = tt;
            return (0, KB.jsxs)(VL, {
              className: "SmpRow",
              children: [(0, KB.jsx)(aL, {
                item: "sold" === Yt.type ? "Gold Coin" : Yt.item,
                amount: "sold" === Yt.type ? 0 : Yt.quantity,
                tier: null !== (kt = null === (St = Lt.enchant) || void 0 === St ? void 0 : St.tier) && void 0 !== kt ? kt : null
              }), (0, KB.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, KB.jsx)("b", {
                  children: (0, KB.jsx)(wL.c, {
                    text: Lt.customTitle
                  })
                }), (0, KB.jsx)(sL, {
                  enchant: Lt.enchant
                }), (0, KB.jsx)("small", {
                  children: (0, KB.jsx)(wL.c, {
                    text: Lt.description
                  })
                })]
              }), (0, KB.jsx)(xB.l, {
                loading: gt(Nt, Lt),
                onClick: () => {
                  Bt.act(Nt)
                },
                children: rt("smpShop:collect")
              })]
            }, Nt)
          }))
        }) : (0, KB.jsx)(JL, {
          title: rt("smpShop:nothingToCollect"),
          children: rt("smpShop:nothingToCollectHint")
        }), (0, KB.jsx)(VY, {
          count: Nt.length
        }), Nt.length > 0 ? (0, KB.jsx)("div", {
          className: "SmpList",
          children: Nt.map((tt => {
            var kt, St;
            let {
              key: Nt,
              item: Lt,
              meta: Yt
            } = tt;
            return (0, KB.jsxs)(VL, {
              className: "SmpRow",
              children: [(0, KB.jsx)(aL, {
                item: Yt.item,
                amount: Yt.quantity,
                tier: null !== (kt = null === (St = Lt.enchant) || void 0 === St ? void 0 : St.tier) && void 0 !== kt ? kt : null
              }), (0, KB.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, KB.jsx)("b", {
                  children: (0, KB.jsx)(wL.c, {
                    text: Lt.customTitle
                  })
                }), (0, KB.jsx)(sL, {
                  enchant: Lt.enchant
                }), (0, KB.jsx)("small", {
                  children: rt("smpShop:timeLeft", {
                    time: BY(Yt.expiresAt)
                  })
                })]
              }), (0, KB.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, KB.jsx)(CL, {
                  amount: Yt.pricePerItem
                }), (0, KB.jsx)("small", {
                  children: rt("smpShop:each")
                })]
              }), (0, KB.jsx)(xB.R, {
                loading: gt(Nt, Lt),
                onClick: () => {
                  Bt.act(Nt)
                },
                children: rt("smpShop:cancel")
              })]
            }, Nt)
          }))
        }) : (0, KB.jsx)(JL, {
          title: rt("smpShop:noActiveListings"),
          children: rt("smpShop:noActiveListingsHint")
        })]
      })
    }

    function uY(tt) {
      let {
        done: rt,
        of: Bt
      } = tt;
      return (0, KB.jsx)("span", {
        className: "SmpProgress",
        children: (0, KB.jsx)("i", {
          style: {
            width: `${Math.min(100,rt/Math.max(1,Bt)*100)}%`
          }
        })
      })
    }

    function JY(tt) {
      var rt, Bt, kt;
      let {
        entry: St,
        choice: Nt,
        onChoose: gt
      } = tt;
      const {
        t: Lt
      } = (0, Dt.B)(), Yt = dY(), {
        key: dt,
        item: xt,
        meta: nt
      } = St, Ut = "dropdown" === (null === (rt = xt.userInput) || void 0 === rt ? void 0 : rt.type) ? xt.userInput.dropdownOptions : [], Mt = !0 === nt.processing, it = null !== nt.creator && (nt.owned > 0 || Mt), Wt = it && nt.owned > 0 ? kY(Ut) : [], ft = null === Nt ? 0 : null !== (Bt = null === (kt = Wt.find((tt => tt.label === Nt))) || void 0 === kt ? void 0 : kt.quantity) && void 0 !== Bt ? Bt : 0;
      return (0, KB.jsxs)(VL, {
        className: "SmpRow SmpOrderRow",
        children: [(0, KB.jsx)(aL, {
          item: nt.item
        }), (0, KB.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, KB.jsx)("b", {
            children: (0, KB.jsx)(wL.c, {
              text: xt.customTitle
            })
          }), (0, KB.jsxs)("small", {
            children: [(0, KB.jsx)(CL, {
              amount: nt.pricePerItem
            }), " ", Lt("smpShop:each"), " \xb7", " ", null === nt.creator ? Lt("smpShop:you") : (0, KB.jsx)(wL.c, {
              text: [{
                entityName: nt.creator
              }]
            })]
          }), (0, KB.jsx)(uY, {
            done: nt.delivered,
            of: nt.wanted
          })]
        }), it ? (0, KB.jsxs)(KB.Fragment, {
          children: [(0, KB.jsx)(qL, {
            options: Wt.map((tt => {
              let {
                label: rt,
                quantity: Bt,
                isAll: kt
              } = tt;
              return {
                value: rt,
                label: kt ? Lt("smpShop:max", {
                  count: Bt
                }) : String(Bt)
              }
            })),
            value: Nt,
            onChange: gt,
            ariaLabel: Lt("smpShop:quantity")
          }), (0, KB.jsxs)(xB.n, {
            loading: Yt.isPending(dt) || Mt,
            disabled: null === Nt,
            onClick: () => {
              Yt.act(dt, Nt)
            },
            children: [Lt("smpShop:deliver"), " ", (0, KB.jsx)(CL, {
              amount: ft * nt.pricePerItem
            })]
          })]
        }) : (0, KB.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === nt.creator ? Lt("smpShop:yourOrder") : Lt("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function AY() {
      var tt;
      const {
        t: rt
      } = (0, Dt.B)(), Bt = dY(), St = null === (tt = Bt.shopInfo[Bt.categoryKey]) || void 0 === tt ? void 0 : tt.items, Nt = EL(St, "search"), gt = EL(St, "creator"), Lt = RL(St, "order"), Yt = EL(St, "empty"), dt = MY(Nt, Lt.length > 0 || null !== Yt), [xt, nt] = (0, kt.useState)(!1), [Ut, Mt] = (0, kt.useState)({});
      return (0, KB.jsx)(KY, {
        browser: dt,
        recentLabel: rt("smpShop:recentOrders"),
        action: (0, KB.jsx)(xB.n, {
          onClick: () => {
            nt((tt => !tt))
          },
          children: rt("smpShop:createOrder")
        }),
        above: xt && (0, KB.jsx)(PY, {
          mode: "order",
          creator: gt,
          catalogue: dt.catalogue,
          names: dt.names,
          searching: dt.loading,
          prices: [],
          onPickItem: dt.searchFor,
          onClose: () => {
            nt(!1)
          }
        }),
        onBack: () => {
          nt(!1)
        },
        summary: Lt.length > 0 && rt(1 === Lt.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: Lt.length,
          price: FL(ZY(Lt, "max"))
        }),
        list: dt.loading ? (0, KB.jsx)(uL, {}) : Lt.length > 0 ? (0, KB.jsx)(xY.d, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: tY,
          observerUpdateDeps: [Lt.length],
          children: Lt.map((tt => (0, KB.jsx)(JY, {
            entry: tt,
            choice: LY(tt.item, Ut[tt.key]),
            onChoose: rt => {
              Mt({
                ...Ut,
                [tt.key]: rt
              })
            }
          }, tt.key)))
        }) : Yt ? (0, KB.jsx)(AL, {
          entry: Yt
        }) : (0, KB.jsx)(uL, {
          count: 3
        })
      })
    }

    function qY() {
      var tt;
      const {
        t: rt
      } = (0, Dt.B)(), Bt = dY(), kt = RL(null === (tt = Bt.shopInfo[Bt.categoryKey]) || void 0 === tt ? void 0 : tt.items, "myOrder");
      return 0 === kt.length ? (0, KB.jsx)("div", {
        className: "SmpScreen",
        children: (0, KB.jsx)(JL, {
          title: rt("smpShop:noOrders"),
          children: rt("smpShop:noOrdersHint")
        })
      }) : (0, KB.jsx)("div", {
        className: "SmpScreen",
        children: (0, KB.jsx)("div", {
          className: "SmpList",
          children: kt.map((tt => {
            let {
              key: kt,
              item: St,
              meta: Nt
            } = tt;
            const gt = Bt.isPending(kt) || !1 === St.canBuy;
            return (0, KB.jsxs)(VL, {
              className: "SmpRow",
              children: [(0, KB.jsx)(aL, {
                item: Nt.item,
                amount: Nt.collectable
              }), (0, KB.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, KB.jsx)("b", {
                  children: (0, KB.jsx)(wL.c, {
                    text: St.customTitle
                  })
                }), (0, KB.jsxs)("small", {
                  children: [(0, KB.jsx)(CL, {
                    amount: Nt.pricePerItem
                  }), " ", rt("smpShop:each"), Nt.collectable > 0 && ` \xb7 ${rt("smpShop:readyCount",{count:Nt.collectable})}`]
                }), (0, KB.jsx)(uY, {
                  done: Nt.delivered,
                  of: Nt.wanted
                })]
              }), Nt.collectable > 0 ? (0, KB.jsx)(xB.l, {
                loading: gt,
                onClick: () => {
                  Bt.act(kt)
                },
                children: rt("smpShop:collectCount", {
                  count: Nt.collectable
                })
              }) : (0, KB.jsx)(xB.R, {
                loading: gt,
                onClick: () => {
                  Bt.act(kt)
                },
                children: rt("smpShop:cancel")
              })]
            }, kt)
          }))
        })
      })
    }
    const zY = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      lY = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function oY(tt, rt) {
      let Bt = !1;
      const kt = {};
      for (const St in tt) rt(St, tt[St]) ? kt[St] = tt[St] : Bt = !0;
      return Bt ? kt : tt
    }

    function eY(tt) {
      var rt, Bt, St, Nt;
      const {
        show: gt,
        shopInfo: Lt,
        selectedCategoryKey: Yt
      } = tt, {
        t: dt
      } = (0, Dt.B)(), xt = null !== Yt && void 0 !== Yt ? Yt : "", nt = GL(Lt, xt), Ut = null === (rt = Lt[xt]) || void 0 === rt ? void 0 : rt.items, Mt = null !== nt, [it, Wt] = (0, kt.useState)({}), [ft, Kt] = (0, kt.useState)([]), [Zt, Xt] = (0, kt.useState)(!1), [Qt, wt] = (0, kt.useState)(null), [, ht] = (0, kt.useState)(0), Ot = (0, kt.useRef)(0), jt = (0, kt.useRef)({}), Pt = (0, kt.useRef)({
        items: Ut,
        pending: it,
        shopInfo: Lt,
        active: Mt,
        show: gt,
        canAfford: tt.canAfford,
        buy: tt.buy
      });
      Pt.current = {
        items: Ut,
        pending: it,
        shopInfo: Lt,
        active: Mt,
        show: gt,
        canAfford: tt.canAfford,
        buy: tt.buy
      };
      const ct = (0, kt.useCallback)((tt => {
        Ot.current++;
        const rt = Ot.current;
        Kt((Bt => [{
          id: rt,
          text: tt
        }, ...Bt].slice(0, 8))), wt(rt)
      }), []);
      (0, kt.useEffect)((() => {
        if (null === Qt) return;
        const tt = setTimeout((() => {
          wt(null)
        }), mL.b);
        return () => {
          clearTimeout(tt)
        }
      }), [Qt]), (0, kt.useEffect)((() => {
        const rt = tt.message;
        if (!rt) return;
        const {
          shopInfo: Bt,
          active: kt,
          items: St
        } = Pt.current, Nt = null !== rt.categoryKey ? null !== GL(Bt, rt.categoryKey) : kt;
        (Nt || kt) && ct(rt.text), Nt && Wt((tt => oY(tt, (tt => {
          var rt, Bt;
          return !zY.has(null === St || void 0 === St || null === (rt = St[tt]) || void 0 === rt || null === (Bt = rt.smp) || void 0 === Bt ? void 0 : Bt.kind)
        }))))
      }), [tt.message, ct]), (0, kt.useEffect)((() => {
        Wt((tt => oY(tt, ((tt, rt) => YY(null === Ut || void 0 === Ut ? void 0 : Ut[tt]) === rt.snapshot))))
      }), [Lt, Ut]);
      const bt = Object.keys(it).length > 0;
      (0, kt.useEffect)((() => {
        if (!bt) return;
        const tt = setInterval((() => {
          const {
            pending: tt,
            items: rt,
            show: Bt
          } = Pt.current;
          if (!Bt) return;
          ht((tt => tt + 1));
          const kt = Date.now(),
            St = Object.keys(tt).filter((Bt => kt - tt[Bt].at >= 12e3 && YY(null === rt || void 0 === rt ? void 0 : rt[Bt]) === tt[Bt].snapshot));
          if (0 === St.length) return;
          const Nt = St.some((Bt => {
            var kt, St;
            return "search" !== (null === rt || void 0 === rt || null === (kt = rt[Bt]) || void 0 === kt || null === (St = kt.smp) || void 0 === St ? void 0 : St.kind) || tt[Bt].resend
          }));
          for (const gt of St) jt.current[gt] = kt;
          Wt((tt => oY(tt, (tt => !St.includes(tt))))), Nt && ct(dt("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(tt)
        }
      }), [bt]), (0, kt.useEffect)((() => {
        Wt({})
      }), [xt]), (0, kt.useEffect)((() => {
        gt || Xt(!1)
      }), [gt]);
      const mt = (0, kt.useCallback)((function(tt, rt) {
          let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: kt,
            pending: St,
            canAfford: Nt,
            buy: gt
          } = Pt.current, Lt = null === kt || void 0 === kt ? void 0 : kt[tt];
          if (!Lt || tt in St || !1 === Lt.canBuy) return !1;
          if (!Nt(Lt, (0, nL.b)(Lt, rt))) return !1;
          gt(tt, Lt, rt);
          const Yt = {
            snapshot: YY(Lt),
            at: Date.now(),
            resend: Bt
          };
          return Pt.current.pending = {
            ...Pt.current.pending,
            [tt]: Yt
          }, Wt((rt => ({
            ...rt,
            [tt]: Yt
          }))), !0
        }), []),
        yt = (0, kt.useMemo)((() => ({
          shopInfo: Lt,
          categoryKey: xt,
          canAfford: tt.canAfford,
          isPending: tt => tt in it,
          gaveUpAt: tt => {
            var rt;
            return null !== (rt = jt.current[tt]) && void 0 !== rt ? rt : 0
          },
          act: mt,
          notify: ct
        })), [Lt, xt, tt.canAfford, it, mt, ct]),
        Ft = Math.min(...Object.values(it).map((tt => tt.at))),
        pt = bt && Date.now() - Ft > 1500,
        st = ft.length > 1,
        Ct = null !== (Bt = null === (St = Lt[xt]) || void 0 === St ? void 0 : St.customTitle) && void 0 !== Bt ? Bt : xt,
        Vt = null === (Nt = Lt[xt]) || void 0 === Nt ? void 0 : Nt.description;
      let Tt = null;
      return "market" === nt ? Tt = (0, KB.jsx)(cY, {}) : "sell" === nt ? Tt = (0, KB.jsx)(yY, {}) : "collect" === nt ? Tt = (0, KB.jsx)(TY, {}) : "orders" === nt ? Tt = (0, KB.jsx)(AY, {}) : "myOrders" === nt && (Tt = (0, KB.jsx)(qY, {})), (0, KB.jsx)(DY.Provider, {
        value: yt,
        children: (0, KB.jsx)("div", {
          className: "SmpShopHost",
          hidden: !Mt,
          children: (0, KB.jsxs)("div", {
            className: "SmpShop",
            children: [(0, KB.jsx)("header", {
              className: "SmpHeader",
              children: (0, KB.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, KB.jsxs)("h2", {
                  children: [nt && (0, KB.jsx)(nB.b, {
                    name: lY[nt]
                  }), dt(Ct)]
                }), Vt && (0, KB.jsx)("p", {
                  children: (0, KB.jsx)(wL.c, {
                    text: Vt
                  })
                })]
              })
            }), (0, KB.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: gt && Tt
            }), (0, KB.jsxs)("button", {
              type: "button",
              className: Qk()("SmpStatus", {
                SmpStatusWaiting: bt,
                SmpStatusFresh: !bt && null !== Qt,
                SmpStatusHasHistory: st
              }),
              "aria-live": "polite",
              "aria-expanded": st ? Zt : void 0,
              onClick: () => {
                st && Xt((tt => !tt))
              },
              children: [bt ? (0, KB.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, KB.jsx)(zL, {}), dt(pt ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : ft[0] ? (0, KB.jsx)("span", {
                className: "SmpStatusText",
                children: (0, KB.jsx)(wL.c, {
                  text: ft[0].text
                })
              }, ft[0].id) : (0, KB.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: dt("smpShop:ready")
              }), st && (0, KB.jsx)("small", {
                children: dt("smpShop:recentMessages", {
                  count: ft.length
                })
              })]
            }), Zt && st && (0, KB.jsx)(hk.d, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: ft.map((tt => (0, KB.jsx)("div", {
                children: (0, KB.jsx)(wL.c, {
                  text: tt.text
                })
              }, tt.id)))
            })]
          })
        })
      })
    }
    var HY = Bt(2600),
      vY = Bt(10123);
    const IY = "\x1floadout";

    function GY(tt) {
      const rt = [];
      for (const Bt in tt) {
        const kt = tt[Bt].loadout;
        kt && rt.push({
          categoryKey: Bt,
          config: kt
        })
      }
      return rt.sort(((tt, rt) => RY(tt.config) - RY(rt.config)))
    }

    function RY(tt) {
      return "gun" === tt.slot ? 0 : tt.tier
    }

    function EY(tt) {
      const rt = [];
      for (const Bt of (0, mL.j)(tt)) tt[Bt].loadout ? rt.includes(IY) || rt.push(IY) : rt.push(Bt);
      return rt
    }

    function tD(tt, rt) {
      const Bt = [];
      for (const kt in tt) {
        const St = tt[kt].loadout;
        (null === St || void 0 === St ? void 0 : St.kind) === rt && Bt.push({
          key: kt,
          item: tt[kt],
          meta: St
        })
      }
      return Bt.sort(((tt, rt) => {
        const Bt = BD(tt.meta) - BD(rt.meta);
        return 0 !== Bt ? Bt : tt.meta.free !== rt.meta.free ? tt.meta.free ? -1 : 1 : tt.key.localeCompare(rt.key)
      }))
    }
    const rD = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function BD(tt) {
      return "gun" === tt.kind ? rD.indexOf(tt.gunClass) : 0
    }
    const kD = ["damage", "fireRate", "accuracy"];

    function SD(tt, rt) {
      var Bt, kt, St;
      const Nt = vY.e[tt];
      if (!Nt) return null;
      const gt = {
        ...Nt,
        ...rt
      };
      return {
        damage: gt.damage * (null !== (Bt = gt.shotPelletCount) && void 0 !== Bt ? Bt : 1),
        fireRate: ND(gt.fireRate, null !== (kt = gt.burstCount) && void 0 !== kt ? kt : 1, null !== (St = gt.burstDelay) && void 0 !== St ? St : 0),
        accuracy: -(gt.altInaccuracyStanding + gt.altInaccuracyFromShot),
        clipSize: gt.clipSize
      }
    }

    function ND(tt, rt, Bt) {
      return 6e4 * rt / (6e4 / tt + (rt - 1) * Bt)
    }

    function gD(tt, rt, Bt, kt) {
      if ("accuracy" !== tt) return Bt <= 0 ? 1 : rt / Bt;
      const St = Math.sqrt(-kt) - Math.sqrt(-Bt);
      return St <= 0 ? 1 : 1 - (Math.sqrt(-rt) - Math.sqrt(-Bt)) / St * .94
    }

    function LD(tt) {
      let {
        iconName: rt
      } = tt;
      return dt.gameBridge.lookup("isItemName", rt) ? (0, KB.jsx)(WL.e, {
        itemName: rt,
        amount: 1
      }) : (0, KB.jsx)(nB.b, {
        name: rt,
        className: "2x"
      })
    }

    function YD(tt) {
      let {
        currency: rt,
        className: Bt,
        iconRef: kt
      } = tt;
      return (0, KB.jsx)("span", {
        ref: kt,
        className: Bt,
        style: {
          color: rt.iconColour
        },
        children: (0, KB.jsx)(LD, {
          iconName: rt.icon
        })
      })
    }
    const DD = {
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

    function dD(tt) {
      let {
        entry: rt,
        stats: Bt,
        bars: kt,
        compared: St,
        buy: Nt,
        canAfford: gt,
        currency: Lt
      } = tt;
      const {
        t: Yt
      } = (0, Dt.B)(), {
        meta: dt
      } = rt;
      return (0, KB.jsxs)("div", {
        className: Qk()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: dt.equipped,
          LoadoutCardLocked: !dt.unlocked
        }),
        children: [!dt.unlocked && (0, KB.jsx)(nB.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, KB.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, KB.jsx)(WL.e, {
            itemName: dt.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, KB.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, KB.jsx)("b", {
            children: rt.key
          }), (0, KB.jsxs)("small", {
            children: [Yt(DD[dt.gunClass]), Bt && (0, KB.jsxs)(KB.Fragment, {
              children: [" \xb7 ", Yt("loadoutShop:rounds", {
                count: Bt.clipSize
              })]
            })]
          })]
        }), Bt && kt && (0, KB.jsx)("div", {
          className: "LoadoutStats",
          children: kD.map((tt => {
            const rt = St ? function(tt, rt) {
              const Bt = Math.max(Math.abs(tt), Math.abs(rt), 1);
              return Math.abs(tt - rt) / Bt < .05 ? null : tt > rt ? "better" : "worse"
            }(Bt[tt], St[tt]) : null;
            return (0, KB.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, KB.jsx)("span", {
                children: Yt(`loadoutShop:${tt}`)
              }), (0, KB.jsx)("div", {
                className: "LoadoutBar",
                children: (0, KB.jsx)("i", {
                  className: Qk()({
                    LoadoutBarBetter: "better" === rt,
                    LoadoutBarWorse: "worse" === rt
                  }),
                  style: {
                    width: 100 * kt[tt] + "%"
                  }
                })
              })]
            }, tt)
          }))
        }), (0, KB.jsx)(nD, {
          entry: rt,
          buy: Nt,
          canAfford: gt,
          currency: Lt
        })]
      })
    }

    function xD(tt) {
      let {
        entry: rt,
        buy: Bt,
        canAfford: kt,
        currency: St
      } = tt;
      const {
        meta: Nt
      } = rt;
      return (0, KB.jsxs)("div", {
        className: Qk()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: Nt.equipped,
          LoadoutCardLocked: !Nt.unlocked
        }),
        children: [!Nt.unlocked && (0, KB.jsx)(nB.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, KB.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, KB.jsx)(nB.b, {
            name: Nt.icon
          })
        }), (0, KB.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, KB.jsx)("b", {
            children: rt.key
          }), (0, KB.jsx)("small", {
            children: Nt.description
          })]
        }), (0, KB.jsx)(nD, {
          entry: rt,
          buy: Bt,
          canAfford: kt,
          currency: St
        })]
      })
    }

    function nD(tt) {
      let {
        entry: rt,
        buy: Bt,
        canAfford: kt,
        currency: St
      } = tt;
      const {
        t: Nt
      } = (0, Dt.B)(), {
        meta: gt,
        item: Lt
      } = rt, Yt = () => {
        Bt(rt.key, Lt)
      };
      return (0, KB.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [gt.equipped && (0, KB.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, KB.jsx)(nB.b, {
            name: "check"
          }), Nt("loadoutShop:equipped")]
        }), gt.unlocked && !gt.equipped && (0, KB.jsxs)(KB.Fragment, {
          children: [(0, KB.jsx)("span", {
            className: "LoadoutCardState",
            children: gt.free ? Nt("loadoutShop:free") : Nt("loadoutShop:owned")
          }), (0, KB.jsx)(xB.g, {
            className: "LoadoutCardButton",
            disabled: !kt,
            onClick: Yt,
            children: Nt("loadoutShop:equip")
          })]
        }), !gt.unlocked && (0, KB.jsxs)(KB.Fragment, {
          children: [(0, KB.jsxs)("span", {
            className: Qk()("LoadoutPrice", {
              LoadoutPriceShort: !kt
            }),
            children: [St && (0, KB.jsx)(YD, {
              currency: St,
              className: "LoadoutPriceIcon"
            }), Lt.cost]
          }), (0, KB.jsx)(xB.l, {
            className: "LoadoutCardButton",
            disabled: !kt,
            onClick: Yt,
            children: Nt("loadoutShop:unlock")
          })]
        })]
      })
    }

    function UD(tt) {
      let {
        shopInfo: rt,
        selectedCategoryKey: Bt,
        selectCategory: St,
        buy: Nt,
        canAfford: gt,
        currencyAmounts: Lt
      } = tt;
      const {
        t: Yt
      } = (0, Dt.B)(), dt = GY(rt), {
        loadout: xt,
        items: nt
      } = rt[Bt], Ut = tt => gt(tt, (0, nL.b)(tt, null)), Mt = {
        buy: (tt, rt) => {
          Ut(rt) && Nt(tt, rt)
        },
        affordable: Ut,
        currencyAmounts: Lt
      };
      return (0, KB.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, KB.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, KB.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, KB.jsx)("h2", {
              children: Yt("loadoutShop:title")
            }), (0, KB.jsx)("p", {
              children: Yt("loadoutShop:subtitle")
            })]
          }), (0, KB.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: dt.map((tt => {
              var Nt, gt;
              const {
                config: Yt
              } = tt;
              return (0, KB.jsxs)(kt.Fragment, {
                children: ["perk" === Yt.slot && (0, KB.jsx)(iD, {
                  points: Yt.points,
                  reached: (null !== (Nt = null === Lt || void 0 === Lt || null === (gt = Lt[Yt.pointsCurrency]) || void 0 === gt ? void 0 : gt.amount) && void 0 !== Nt ? Nt : 0) >= Yt.points
                }), (0, KB.jsx)(WD, {
                  slot: tt,
                  items: rt[tt.categoryKey].items,
                  selected: tt.categoryKey === Bt,
                  onClick: () => {
                    St(tt.categoryKey)
                  }
                })]
              }, tt.categoryKey)
            }))
          }), (0, KB.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            "data-pad-tab-panel": !0,
            children: ["gun" === (null === xt || void 0 === xt ? void 0 : xt.slot) && (0, KB.jsx)(KD, {
              items: nt,
              ...Mt
            }), "perk" === (null === xt || void 0 === xt ? void 0 : xt.slot) && (0, KB.jsxs)(KB.Fragment, {
              children: [(0, KB.jsx)("p", {
                className: "LoadoutPickerNote",
                children: Yt("loadoutShop:tierPicker", {
                  tier: xt.tier,
                  points: xt.points
                })
              }), (0, KB.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: tD(nt, "perk").map((tt => (0, KB.jsx)(xD, {
                  entry: tt,
                  buy: Mt.buy,
                  canAfford: Ut(tt.item),
                  currency: MD(Lt, tt.item)
                }, tt.key)))
              })]
            })]
          })]
        })
      })
    }

    function MD(tt, rt) {
      return rt.currency ? null === tt || void 0 === tt ? void 0 : tt[rt.currency] : void 0
    }

    function iD(tt) {
      let {
        points: rt,
        reached: Bt
      } = tt;
      const {
        t: kt
      } = (0, Dt.B)();
      return (0, KB.jsxs)("div", {
        className: Qk()("LoadoutStep", {
          LoadoutStepReached: Bt
        }),
        title: kt("loadoutShop:pointsTooltip", {
          points: rt
        }),
        children: [(0, KB.jsx)(nB.b, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, KB.jsxs)("span", {
          children: [Bt && (0, KB.jsx)(nB.b, {
            name: "check"
          }), kt("loadoutShop:points", {
            points: rt
          })]
        })]
      })
    }

    function WD(tt) {
      let {
        slot: rt,
        items: Bt,
        selected: kt,
        onClick: St
      } = tt;
      const {
        t: Nt
      } = (0, Dt.B)(), {
        config: gt
      } = rt, Lt = "gun" === gt.slot ? fD(tD(Bt, "gun")) : fD(tD(Bt, "perk")), Yt = "gun" === gt.slot ? Nt("loadoutShop:gun") : Nt("loadoutShop:tier", {
        tier: gt.tier
      });
      return (0, KB.jsxs)("button", {
        type: "button",
        className: Qk()("LoadoutSlot", {
          LoadoutSlotSelected: kt,
          LoadoutSlotEmpty: !Lt
        }),
        "data-pad-tab": !0,
        "data-pad-selected": kt ? "true" : void 0,
        "aria-pressed": kt,
        onClick: St,
        children: [(0, KB.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === Lt || void 0 === Lt ? void 0 : Lt.meta.kind) && (0, KB.jsx)(WL.e, {
            itemName: Lt.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === Lt || void 0 === Lt ? void 0 : Lt.meta.kind) && (0, KB.jsx)(nB.b, {
            name: Lt.meta.icon
          }), !Lt && (0, KB.jsx)(nB.b, {
            name: "plus"
          })]
        }), (0, KB.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, KB.jsx)("small", {
            children: Yt
          }), (0, KB.jsx)("b", {
            children: Lt ? Lt.key : Nt("gun" === gt.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function fD(tt) {
      var rt;
      return null !== (rt = tt.find((tt => tt.meta.equipped))) && void 0 !== rt ? rt : null
    }

    function KD(tt) {
      let {
        items: rt,
        buy: Bt,
        affordable: kt,
        currencyAmounts: St
      } = tt;
      const {
        t: Nt
      } = (0, Dt.B)(), gt = tD(rt, "gun"), Lt = fD(gt), Yt = {};
      for (const {
          meta: Dt
        }
        of gt) {
        const tt = HY.c.get(`${Dt.gun}GunStats`),
          rt = SD(Dt.gun, tt);
        rt && (Yt[Dt.gun] = rt)
      }
      const dt = function(tt) {
          const rt = {},
            Bt = {};
          for (const St of kD) {
            rt[St] = -1 / 0, Bt[St] = 1 / 0;
            for (const kt in tt) rt[St] = Math.max(rt[St], tt[kt][St]), Bt[St] = Math.min(Bt[St], tt[kt][St])
          }
          const kt = {};
          for (const St in tt) {
            kt[St] = {};
            for (const Nt of kD) kt[St][Nt] = Math.max(.06, gD(Nt, tt[St][Nt], rt[Nt], Bt[Nt]))
          }
          return kt
        }(Yt),
        xt = Lt ? Yt[Lt.meta.gun] : void 0,
        [nt, Ut] = Nt("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, KB.jsxs)(KB.Fragment, {
        children: [Lt && (0, KB.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [nt, (0, KB.jsx)("b", {
            className: "LoadoutGold",
            children: Lt.key
          }), Ut]
        }), (0, KB.jsx)("div", {
          className: "LoadoutGunGrid",
          children: gt.map((tt => (0, KB.jsx)(dD, {
            entry: tt,
            stats: Yt[tt.meta.gun],
            bars: dt[tt.meta.gun],
            compared: tt.meta.equipped ? void 0 : xt,
            buy: Bt,
            canAfford: kt(tt.item),
            currency: MD(St, tt.item)
          }, tt.key)))
        })]
      })
    }
    var ZD = Bt(2320);
    const XD = (0, kt.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var QD = Bt(6274),
      wD = Bt(39377);

    function hD(tt, rt, Bt) {
      const kt = tt.filter((tt => tt !== rt));
      return kt.splice(Bt, 0, rt), kt
    }

    function OD(tt, rt) {
      return tt.length === rt.length && tt.every(((tt, Bt) => tt === rt[Bt]))
    }
    var jD = Bt(39388);

    function PD(tt) {
      let {
        count: rt,
        max: Bt,
        canReset: St,
        onReset: Nt,
        onDone: gt
      } = tt;
      const {
        t: Lt
      } = (0, Dt.B)(), [Yt, dt] = (0, kt.useState)(!1);
      return (0, kt.useEffect)((() => {
        if (!Yt) return;
        const tt = window.setTimeout((() => {
          dt(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(tt)
        }
      }), [Yt]), (0, KB.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, KB.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: Lt("bedwarsShop:editing")
        }), (0, KB.jsxs)(hk.d, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: Qk()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: rt >= Bt
          }),
          title: Lt("bedwarsShop:pinnedCount", {
            pinned: rt,
            max: Bt
          }),
          children: [(0, KB.jsx)(nB.b, {
            name: "thumbs-up"
          }), rt, "/", Bt]
        }), (0, KB.jsxs)(hk.d, {
          level: 3,
          surface: "raised",
          interactive: St,
          as: "button",
          type: "button",
          className: Qk()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: Yt
          }),
          disabled: !St,
          "aria-label": Lt("bedwarsShop:resetQuickBuy"),
          title: Lt("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            Yt ? (dt(!1), Nt()) : dt(!0)
          },
          children: [(0, KB.jsx)(nB.b, {
            name: "rotate-left"
          }), Yt && Lt("bedwarsShop:resetConfirm")]
        }), (0, KB.jsxs)(hk.d, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: gt,
          children: [(0, KB.jsx)(nB.b, {
            name: "check"
          }), Lt("bedwarsShop:done")]
        })]
      })
    }
    var cD = Bt(39394),
      bD = Bt(1929);

    function mD(tt) {
      let {
        item: rt,
        state: Bt,
        currency: kt
      } = tt;
      const {
        t: St
      } = (0, Dt.B)();
      if ((0, wD.B)(Bt)) {
        var Nt;
        const tt = null === (Nt = rt.bedwars) || void 0 === Nt ? void 0 : Nt.tiers,
          kt = void 0 !== tt && tt.owned >= tt.total;
        return (0, KB.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, KB.jsx)(nB.b, {
            name: "done" === Bt ? "check" : "xmark"
          }), kt && St("bedwarsShop:max"), !kt && rt.buyButtonText && (0, KB.jsx)(wL.c, {
            text: rt.buyButtonText
          })]
        })
      }
      return (0, KB.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [kt && (0, KB.jsx)(YD, {
          currency: kt,
          className: "BedwarsTilePriceIcon"
        }), (0, KB.jsx)("b", {
          children: (0, nL.b)(rt, null)
        }), "short" === Bt && (0, KB.jsx)(nB.b, {
          name: "lock"
        })]
      })
    }

    function yD(tt) {
      let {
        paid: rt,
        price: Bt
      } = tt;
      return (0, KB.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, KB.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * rt / Bt + "%"
          }
        }), (0, KB.jsxs)("b", {
          children: [rt, "/", Bt]
        })]
      })
    }

    function FD(tt) {
      var rt;
      let {
        item: Bt
      } = tt;
      return (0, KB.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, KB.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [Bt.image && (0, KB.jsx)(KL, {
            item: Bt
          }), (null !== (rt = Bt.amount) && void 0 !== rt ? rt : 0) > 1 && (0, KB.jsx)("b", {
            className: "BedwarsTileAmount",
            children: Bt.amount
          })]
        })
      })
    }

    function pD(tt) {
      var rt, Bt, St, Nt, gt, Lt;
      let {
        itemKey: Yt,
        keyCode: dt,
        touch: xt,
        item: nt,
        state: Ut,
        currency: Mt,
        waiting: it,
        actions: Wt
      } = tt;
      const {
        t: ft
      } = (0, Dt.B)(), Kt = (0, kt.useRef)(null), Zt = (0, kt.useRef)({
        itemKey: Yt,
        state: Ut,
        actions: Wt
      });
      Zt.current = {
        itemKey: Yt,
        state: Ut,
        actions: Wt
      };
      const Xt = (0, kt.useRef)(null),
        Qt = (0, kt.useRef)(0),
        wt = (0, kt.useRef)(0),
        ht = (0, kt.useRef)(null),
        Ot = (0, kt.useRef)(!1),
        jt = !0 === (null === (rt = nt.bedwars) || void 0 === rt ? void 0 : rt.stackable),
        Pt = null === (Bt = nt.bedwars) || void 0 === Bt ? void 0 : Bt.board,
        ct = () => {
          var tt, rt;
          window.clearTimeout(Qt.current), window.clearInterval(wt.current), null === (tt = ht.current) || void 0 === tt || tt.abort(), ht.current = null, Xt.current = null, null === (rt = Kt.current) || void 0 === rt || rt.classList.remove("BedwarsTileHolding")
        };
      (0, kt.useEffect)((() => ct), []);
      const bt = (0, wD.B)(Ut);
      return (0, KB.jsxs)(hk.d, {
        as: "button",
        level: 3,
        interactive: !bt,
        ref: Kt,
        type: "button",
        className: Qk()("BedwarsTile", `BedwarsTile-${Ut}`),
        "data-key-code": null !== dt && void 0 !== dt ? dt : void 0,
        "aria-disabled": bt || void 0,
        "data-pad-repeat": null !== (St = (0, PL.d)(nt)) && void 0 !== St ? St : void 0,
        "data-pad-repeat-wait": it || void 0,
        onPointerDown: tt => {
          if (tt.button > 0 || (0, jL.k)(tt.nativeEvent)) return;
          ct(), Ot.current = !1, Xt.current = {
            x: tt.clientX,
            y: tt.clientY
          };
          const rt = "mouse" !== tt.pointerType;
          Qt.current = window.setTimeout((() => {
            (tt => {
              const rt = Kt.current;
              if (!Xt.current || !rt) return;
              const Bt = jt && "buy" === Zt.current.state;
              if ((Bt || tt) && (Ot.current = !0, tt && Zt.current.actions.showTip(Zt.current.itemKey, rt), Bt && Zt.current.actions.attempt(Zt.current.itemKey, rt, !1))) {
                rt.classList.add("BedwarsTileHolding");
                const tt = new AbortController;
                window.addEventListener("pointerdown", ct, {
                  capture: !0,
                  signal: tt.signal
                }), window.addEventListener("blur", ct, {
                  signal: tt.signal
                }), document.addEventListener("visibilitychange", ct, {
                  signal: tt.signal
                }), ht.current = tt;
                let Bt = 0;
                wt.current = window.setInterval((() => {
                  (++Bt > 16 || !Zt.current.actions.attempt(Zt.current.itemKey, rt, !0)) && ct()
                }), 250)
              }
            })(rt)
          }), 380)
        },
        onPointerMove: tt => {
          const rt = Xt.current;
          !rt || Ot.current || (0, bD.d)(rt, tt) || window.clearTimeout(Qt.current)
        },
        onPointerUp: ct,
        onPointerCancel: ct,
        onPointerLeave: tt => {
          ct(), "mouse" === tt.pointerType && Wt.showTip(null, null)
        },
        onPointerEnter: tt => {
          "mouse" === tt.pointerType && Kt.current && Wt.showTip(Yt, Kt.current)
        },
        onContextMenu: tt => {
          tt.preventDefault()
        },
        onClick: tt => {
          const rt = Ot.current && tt.detail > 0;
          tt.detail > 0 && (Ot.current = !1), rt || Kt.current && Wt.attempt(Yt, Kt.current, !1)
        },
        children: [(dt || xt || nt.badge) && (0, KB.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [dt && (0, KB.jsx)(rg.c, {
            keyCode: dt,
            padHidesKey: !0
          }), xt && (0, KB.jsx)(hk.d, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: tt => {
              tt.stopPropagation()
            },
            onClick: tt => {
              tt.stopPropagation(), Wt.showTip(Yt, Kt.current)
            },
            children: (0, KB.jsx)(nB.b, {
              name: "circle-info"
            })
          }), nt.badge && (0, KB.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, KB.jsx)(wL.c, {
              text: nt.badge.text
            })
          })]
        }), (null === (Nt = nt.bedwars) || void 0 === Nt ? void 0 : Nt.tiers) && (0, KB.jsx)(cD.e, {
          owned: nt.bedwars.tiers.owned,
          total: nt.bedwars.tiers.total
        }), (0, KB.jsx)(FD, {
          item: nt
        }), (0, KB.jsxs)("span", {
          className: "BedwarsTileName",
          children: [Pt && ft(`bedwarsShop:${Pt}`), !Pt && (0, KB.jsx)(wL.c, {
            text: null !== (gt = nt.customTitle) && void 0 !== gt ? gt : Yt
          })]
        }), Pt && (0, KB.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, KB.jsx)(wL.c, {
            text: nt.description
          })
        }), (null === (Lt = nt.bedwars) || void 0 === Lt ? void 0 : Lt.chipIn) && (0, KB.jsx)(yD, {
          paid: nt.bedwars.chipIn.paid,
          price: nt.bedwars.chipIn.price
        }), (0, KB.jsx)(mD, {
          item: nt,
          state: Ut,
          currency: Mt
        })]
      })
    }

    function aD(tt) {
      tt.animate([{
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

    function sD(tt) {
      var rt, Bt;
      let {
        itemKey: kt,
        item: St,
        className: Nt,
        corner: gt,
        extra: Lt,
        bar: Yt,
        ...Dt
      } = tt;
      return (0, KB.jsxs)(hk.d, {
        as: "button",
        level: 3,
        type: "button",
        className: Qk()("BedwarsTile", "BedwarsEditTile", Nt),
        onContextMenu: tt => {
          tt.preventDefault()
        },
        ...Dt,
        children: [(0, KB.jsx)("span", {
          className: "BedwarsTileCorner",
          children: gt
        }), Lt, (null === (rt = St.bedwars) || void 0 === rt ? void 0 : rt.tiers) && (0, KB.jsx)(cD.e, {
          owned: St.bedwars.tiers.owned,
          total: St.bedwars.tiers.total
        }), (0, KB.jsx)(FD, {
          item: St
        }), (0, KB.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, KB.jsx)(wL.c, {
            text: null !== (Bt = St.customTitle) && void 0 !== Bt ? Bt : kt
          })
        }), Yt]
      })
    }

    function CD(tt) {
      let {
        shopInfo: rt,
        categoryKey: Bt,
        editable: St,
        draft: Nt,
        setDraft: gt,
        touch: Lt,
        tileStateOf: Yt,
        currencyOf: dt,
        keyCodes: xt
      } = tt;
      const {
        t: nt
      } = (0, Dt.B)(), Ut = St.maxPins, [Mt, it] = (0, kt.useState)(null), Wt = null !== Mt && Nt.includes(Mt) ? Mt : null, ft = function(tt) {
        const [rt, Bt] = (0, kt.useState)(null), St = (0, kt.useRef)(null), Nt = (0, kt.useRef)(null), gt = (0, kt.useRef)(!1), Lt = (0, kt.useRef)(tt);
        return Lt.current = tt, (0, kt.useEffect)((() => () => {
          var tt;
          null === (tt = Nt.current) || void 0 === tt || tt.abort()
        }), []), {
          dragging: rt,
          ghostRef: St,
          onPointerDown: (tt, rt) => {
            var kt;
            if (gt.current = !1, rt.button > 0 || (0, jL.k)(rt.nativeEvent)) return;
            null === (kt = Nt.current) || void 0 === kt || kt.abort();
            const Yt = new AbortController;
            Nt.current = Yt;
            const Dt = {
                x: rt.clientX,
                y: rt.clientY
              },
              dt = rt.pointerId;
            let xt = !1;
            window.addEventListener("pointermove", (rt => {
              if (rt.pointerId !== dt || !xt && (0, bD.d)(Dt, rt)) return;
              xt || (xt = !0, Bt({
                pin: tt,
                x: rt.clientX,
                y: rt.clientY
              }));
              const kt = St.current;
              kt && (kt.style.left = `${rt.clientX}px`, kt.style.top = `${rt.clientY}px`), Lt.current(tt, rt.clientX, rt.clientY)
            }), {
              signal: Yt.signal
            });
            const nt = tt => {
              tt.pointerId === dt && (Yt.abort(), xt && (gt.current = !0, Bt(null)))
            };
            window.addEventListener("pointerup", nt, {
              signal: Yt.signal
            }), window.addEventListener("pointercancel", nt, {
              signal: Yt.signal
            })
          },
          endsDrag: () => {
            const tt = gt.current;
            return gt.current = !1, tt
          }
        }
      }(((tt, rt, Bt) => {
        var kt;
        const St = null === (kt = document.elementFromPoint(rt, Bt)) || void 0 === kt ? void 0 : kt.closest("[data-qb-slot]"),
          Lt = St ? Math.min(Number(St.dataset.qbSlot), Nt.length - 1) : -1; - 1 !== Lt && Nt[Lt] !== tt && gt(hD(Nt, tt, Lt))
      })), Kt = rt[Bt].items;
      if (Bt !== St.categoryKey) return (0, KB.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, wD.K)(Kt).map((tt => {
          var rt;
          const Bt = Kt[tt],
            kt = null === (rt = Bt.bedwars) || void 0 === rt ? void 0 : rt.pin,
            St = void 0 !== kt && Nt.includes(kt);
          return (0, KB.jsx)(sD, {
            itemKey: tt,
            item: Bt,
            className: Qk()({
              BedwarsEditTilePinned: St,
              BedwarsEditTileOff: void 0 === kt || !St && Nt.length >= Ut
            }),
            "aria-disabled": void 0 === kt || void 0,
            "aria-pressed": St,
            corner: null,
            bar: (0, KB.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, KB.jsx)(nB.b, {
                name: St ? "check" : "plus"
              }), nt(St ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: tt => {
              const rt = void 0 === kt ? null : function(tt, rt, Bt) {
                return tt.includes(rt) ? tt.filter((tt => tt !== rt)) : tt.length < Bt ? [...tt, rt] : null
              }(Nt, kt, Ut);
              rt ? gt(rt) : aD(tt.currentTarget)
            }
          }, tt)
        }))
      });
      const Zt = function(tt) {
          const rt = new Map;
          for (const {
              categoryKey: kt,
              tab: St
            }
            of(0, wD.k)(tt)) {
            if (null === St || "quickBuy" === St) continue;
            const Nt = tt[kt].items;
            for (const tt in Nt) {
              var Bt;
              const St = null === (Bt = Nt[tt].bedwars) || void 0 === Bt ? void 0 : Bt.pin;
              void 0 === St || rt.has(St) || rt.set(St, {
                categoryKey: kt,
                itemKey: tt
              })
            }
          }
          return rt
        }(rt),
        Xt = Nt.flatMap((tt => {
          const Bt = Zt.get(tt);
          return Bt ? [{
            pin: tt,
            ...Bt,
            item: rt[Bt.categoryKey].items[Bt.itemKey]
          }] : []
        })),
        Qt = function(tt) {
          return (0, wD.K)(tt).filter((rt => {
            var Bt;
            return void 0 === (null === (Bt = tt[rt].bedwars) || void 0 === Bt ? void 0 : Bt.pin)
          }))
        }(Kt),
        wt = Math.max(0, Ut - Xt.length),
        ht = ft.dragging && Zt.get(ft.dragging.pin),
        Ot = tt => {
          null !== Wt && gt(hD(Nt, Wt, Math.min(tt, Nt.length - 1))), it(null)
        };
      return (0, KB.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [Xt.map(((tt, rt) => {
          var Bt, kt;
          let {
            pin: St,
            itemKey: Dt,
            item: Ut
          } = tt;
          const Mt = Lt ? null : null !== (Bt = xt[rt]) && void 0 !== Bt ? Bt : null;
          return (0, KB.jsx)(sD, {
            itemKey: Dt,
            item: Ut,
            className: Qk()("BedwarsEditTileMovable", `BedwarsTile-${Yt(Ut)}`, {
              BedwarsEditTileSelected: Wt === St,
              BedwarsEditTileDragging: (null === (kt = ft.dragging) || void 0 === kt ? void 0 : kt.pin) === St
            }),
            "data-qb-slot": rt,
            "data-pad-key": `quickBuy-${St}`,
            "aria-pressed": Wt === St,
            corner: (0, KB.jsxs)(KB.Fragment, {
              children: [Mt && (0, KB.jsx)(rg.c, {
                keyCode: Mt,
                padHidesKey: !0
              }), Lt && (0, KB.jsx)(nB.b, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, KB.jsx)(hk.d, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "aria-label": nt("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: tt => {
                tt.stopPropagation()
              },
              onClick: tt => {
                tt.stopPropagation(), it(null), gt(Nt.filter((tt => tt !== St)))
              },
              children: (0, KB.jsx)(nB.b, {
                name: "xmark"
              })
            }),
            bar: (0, KB.jsx)(mD, {
              item: Ut,
              state: Yt(Ut),
              currency: dt(Ut)
            }),
            onPointerDown: tt => {
              ft.onPointerDown(St, tt)
            },
            onClick: () => {
              ft.endsDrag() || (null === Wt || Wt === St ? it(Wt === St ? null : St) : Ot(rt))
            }
          }, St)
        })), Qt.map(((tt, rt) => {
          var Bt;
          const kt = Kt[tt],
            St = Lt ? null : null !== (Bt = xt[Xt.length + rt]) && void 0 !== Bt ? Bt : null;
          return (0, KB.jsx)(sD, {
            itemKey: tt,
            item: kt,
            className: Qk()("BedwarsEditTileLocked", `BedwarsTile-${Yt(kt)}`),
            "data-qb-slot": Xt.length + rt,
            title: nt("bedwarsShop:luckyLocked"),
            corner: (0, KB.jsxs)(KB.Fragment, {
              children: [St && (0, KB.jsx)(rg.c, {
                keyCode: St,
                padHidesKey: !0
              }), kt.badge && (0, KB.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, KB.jsx)(wL.c, {
                  text: kt.badge.text
                })
              })]
            }),
            extra: (0, KB.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, KB.jsx)(nB.b, {
                name: "lock"
              })
            }),
            bar: (0, KB.jsx)(mD, {
              item: kt,
              state: Yt(kt),
              currency: dt(kt)
            }),
            onClick: tt => {
              null === Wt ? aD(tt.currentTarget) : Ot(Nt.length - 1)
            }
          }, tt)
        })), Array.from({
          length: wt
        }, ((tt, rt) => (0, KB.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": Xt.length + Qt.length + rt,
          children: (0, KB.jsx)(nB.b, {
            name: "plus"
          })
        }, rt))), ft.dragging && ht && (0, KB.jsx)("span", {
          ref: ft.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: ft.dragging.x,
            top: ft.dragging.y
          },
          children: (0, KB.jsx)(KL, {
            item: rt[ht.categoryKey].items[ht.itemKey]
          })
        })]
      })
    }
    var VD = Bt(2605);
    const TD = {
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
      uD = new Map([
        [VD.e, "shield-halved"],
        [VD.f, "gavel"],
        [VD.h, "hammer"]
      ]);

    function JD(tt) {
      let {
        tabs: rt,
        labels: Bt,
        named: kt,
        selectedCategoryKey: St,
        selectCategory: Nt,
        traderDot: gt,
        disabled: Lt,
        editKey: Yt,
        manageLobby: dt
      } = tt;
      const {
        t: xt
      } = (0, Dt.B)();
      return (0, KB.jsxs)("nav", {
        className: Qk()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: kt
        }),
        "data-pad-tabs": "2",
        children: [rt.map(((tt, rt) => {
          var Yt;
          const {
            categoryKey: Dt,
            tab: dt
          } = tt, xt = Dt === St, nt = Bt[rt], Ut = Lt(tt);
          return (0, KB.jsxs)(hk.d, {
            level: 3,
            surface: "raised",
            interactive: !Ut,
            as: "button",
            type: "button",
            className: Qk()("BedwarsShopTab", {
              BedwarsShopTabSelected: xt
            }),
            "aria-label": kt ? void 0 : nt,
            title: kt ? void 0 : nt,
            "aria-pressed": xt,
            disabled: Ut,
            "data-pad-tab": !0,
            "data-pad-selected": xt ? "true" : void 0,
            "data-pad-default-focus": xt && (0, PL.f)(Dt) || void 0,
            onClick: () => {
              Nt(Dt)
            },
            children: [(0, KB.jsx)(nB.b, {
              name: null === dt ? null !== (Yt = uD.get(Dt)) && void 0 !== Yt ? Yt : "list" : TD[dt]
            }), kt && (0, KB.jsx)("span", {
              className: "BedwarsShopTabName",
              children: nt
            }), (0, wD.E)(dt) && !xt && gt && (0, KB.jsx)(XL.d, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, Dt)
        })), Yt && (0, KB.jsx)(hk.d, {
          level: 3,
          surface: "raised",
          interactive: !Yt.disabled,
          as: "button",
          type: "button",
          className: Qk()("BedwarsShopTab", {
            BedwarsShopTabSelected: Yt.editing
          }),
          "aria-label": xt(Yt.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: xt(Yt.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": Yt.editing,
          disabled: Yt.disabled,
          onClick: Yt.toggle,
          children: (0, KB.jsx)(nB.b, {
            name: Yt.editing ? "check" : "pen"
          })
        }), dt && (0, KB.jsx)(hk.d, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": xt("lobbyManageEntry:manageLobby"),
          title: xt("lobbyManageEntry:manageLobby"),
          onClick: dt,
          "data-pad-destructive": !0,
          children: (0, KB.jsx)(nB.b, {
            name: "users-gear"
          })
        })]
      })
    }

    function AD(tt) {
      var rt;
      const Bt = function(tt) {
          var rt;
          const Bt = (0, wD.k)(tt).find((tt => {
              let {
                tab: rt
              } = tt;
              return "quickBuy" === rt
            })),
            kt = Bt && (null === (rt = tt[Bt.categoryKey].bedwars) || void 0 === rt ? void 0 : rt.quickBuy);
          return Bt && kt ? {
            categoryKey: Bt.categoryKey,
            ...kt
          } : null
        }(tt),
        [St, Nt] = (0, kt.useState)(null),
        gt = (0, kt.useRef)(St);
      gt.current = St;
      const Lt = null === Bt || void 0 === Bt ? void 0 : Bt.pins,
        Yt = (0, kt.useRef)(Lt);
      Yt.current = Lt;
      const [Dt, xt] = (0, kt.useState)(null), nt = () => {
        var tt;
        const rt = gt.current;
        if (!rt) return null;
        const Bt = null !== (tt = Yt.current) && void 0 !== tt ? tt : rt.from;
        return OD(rt.pins, rt.from) || OD(rt.pins, Bt) ? null : (dt.gameBridge.send("saveBedwarsQuickBuy", {
          pins: rt.pins
        }), Bt)
      }, Ut = () => {
        const tt = nt();
        tt && xt(tt), Nt(null)
      }, Mt = null !== Bt;
      (0, kt.useEffect)((() => {
        !Mt && gt.current && Ut()
      }), [Mt]), (0, kt.useEffect)((() => () => {
        nt()
      }), []);
      const it = null !== Dt && void 0 !== Lt && OD(Lt, Dt);
      return Dt && !it && xt(null), {
        editable: Bt,
        saving: it,
        draft: null !== (rt = null === St || void 0 === St ? void 0 : St.pins) && void 0 !== rt ? rt : null,
        setDraft: tt => {
          Nt((rt => rt && {
            from: rt.from,
            pins: tt
          }))
        },
        start: () => {
          Bt && Nt({
            from: Bt.pins,
            pins: [...Bt.pins]
          })
        },
        finish: Ut
      }
    }

    function qD(tt) {
      let {
        scrollerRef: rt
      } = tt;
      const Bt = (0, kt.useRef)(null),
        St = (0, kt.useRef)(null);
      (0, kt.useEffect)((() => {
        const tt = rt.current,
          kt = Bt.current,
          Nt = St.current;
        if (!tt || !kt || !Nt) return;
        const gt = () => {
          const rt = tt.clientHeight / Math.max(1, tt.scrollHeight);
          kt.classList.toggle("BedwarsShopScrollbarIdle", tt.scrollHeight - tt.clientHeight <= 1);
          const Bt = Math.max(28, Math.round(kt.clientHeight * Math.min(1, rt))),
            St = Math.max(1, tt.scrollHeight - tt.clientHeight);
          Nt.style.height = `${Bt}px`, Nt.style.transform = `translateY(${Math.round((kt.clientHeight-Bt)*tt.scrollTop/St)}px)`
        };
        gt(), tt.addEventListener("scroll", gt, {
          passive: !0
        });
        const Lt = new ResizeObserver(gt);
        return Lt.observe(tt), tt.firstElementChild && Lt.observe(tt.firstElementChild), () => {
          tt.removeEventListener("scroll", gt), Lt.disconnect()
        }
      }), [rt]);
      return (0, KB.jsx)("div", {
        ref: Bt,
        className: "BedwarsShopScrollbar",
        onPointerDown: tt => {
          const Bt = rt.current,
            kt = St.current;
          if (!Bt || !kt || tt.target !== tt.currentTarget) return;
          const Nt = tt.clientY < kt.getBoundingClientRect().top;
          Bt.scrollBy({
            top: (Nt ? -1 : 1) * Bt.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, KB.jsx)(hk.d, {
          level: 2,
          surface: "control",
          ref: St,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: tt => {
            const kt = rt.current,
              Nt = Bt.current,
              gt = St.current;
            if (!kt || !Nt || !gt) return;
            tt.preventDefault(), tt.stopPropagation(), gt.setPointerCapture(tt.pointerId);
            const Lt = tt.clientY,
              Yt = kt.scrollTop,
              Dt = (kt.scrollHeight - kt.clientHeight) / Math.max(1, Nt.clientHeight - gt.offsetHeight),
              dt = tt => {
                kt.scrollTop = Yt + (tt.clientY - Lt) * Dt
              },
              xt = () => {
                gt.removeEventListener("pointermove", dt), gt.removeEventListener("pointerup", xt), gt.removeEventListener("pointercancel", xt)
              };
            gt.addEventListener("pointermove", dt), gt.addEventListener("pointerup", xt), gt.addEventListener("pointercancel", xt)
          }
        })
      })
    }
    var zD = Bt(10212),
      lD = Bt(4839),
      oD = Bt(39397);

    function eD(tt) {
      let {
        currencyAmounts: rt,
        fx: Bt,
        onFxEnd: kt
      } = tt;
      return (0, KB.jsx)("div", {
        className: "BedwarsShopWallet",
        children: rt && HD(Object.keys(rt)).map((tt => {
          const St = rt[tt];
          return St.hidden ? null : (0, KB.jsx)(vD, {
            currency: tt,
            info: St,
            fx: Bt.filter((rt => rt.currency === tt)),
            onFxEnd: kt
          }, tt)
        }))
      })
    }

    function HD(tt) {
      const rt = tt => {
        const rt = oD.e.indexOf(tt);
        return -1 === rt ? oD.e.length : rt
      };
      return [...tt].sort(((tt, Bt) => rt(tt) - rt(Bt)))
    }

    function vD(tt) {
      var rt;
      let {
        currency: Bt,
        info: St,
        fx: Nt,
        onFxEnd: gt
      } = tt;
      const Lt = (0, kt.useRef)(null),
        Yt = (0, kt.useRef)(null);
      (0, lD.e)(Bt, Yt);
      const Dt = (0, lD.f)(Bt, St.amount),
        dt = null === (rt = Nt.findLast((tt => null === tt.amount))) || void 0 === rt ? void 0 : rt.id;
      return (0, kt.useEffect)((() => {
        var tt;
        void 0 !== dt && (null === (tt = Lt.current) || void 0 === tt || tt.animate([{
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
      }), [dt]), (0, KB.jsxs)(hk.d, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: Lt,
        className: Qk()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === Dt
        }),
        title: Bt,
        children: [(0, KB.jsx)(YD, {
          currency: St,
          className: "BedwarsShopChipIcon",
          iconRef: Yt
        }), (0, KB.jsx)("b", {
          children: (0, zD.c)(Dt, 4)
        }), Nt.map((tt => (0, KB.jsx)("i", {
          className: null === tt.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            gt(tt.id)
          },
          children: null !== tt.amount && `-${tt.amount}`
        }, tt.id)))]
      })
    }
    const ID = ".BedwarsShopWallet, .BedwarsQuickBuyEditBar";
    const GD = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let RD = !1;

    function ED() {
      return !RD
    }
    const td = ["upgrades", "luckyUpgrades"],
      rd = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function Bd(tt) {
      var rt, Bt, St;
      const {
        shopInfo: Nt,
        selectedCategoryKey: gt,
        selectCategory: Lt,
        canAfford: Yt,
        currencyAmounts: dt,
        awaitingPurchase: xt,
        message: nt,
        renderCategoryRows: Mt,
        manageLobby: it
      } = tt, {
        t: Wt
      } = (0, Dt.B)(), {
        isTouchScreen: ft
      } = (0, Ut.j)(["isTouchScreen"]), Kt = !0 === (null === (rt = (0, jD.d)()) || void 0 === rt ? void 0 : rt.goldDot), Zt = (0, kt.useContext)(XD), Xt = (0, tN.n)(wD.g), Qt = (0, wD.d)(Nt, Xt), wt = (0, wD.G)(Nt, Qt), ht = (0, wD.R)(Nt, Qt, Xt), Ot = (0, kt.useRef)(null), jt = (0, kt.useRef)(null), Pt = (0, kt.useRef)(null), ct = (0, kt.useRef)(0), [bt, mt] = (0, kt.useState)(null), [yt, Ft] = (0, kt.useState)([]), [pt, st] = (0, kt.useState)([]), Ct = AD(Nt), Vt = Ct.draft, Tt = (0, wD.k)(Nt), ut = (0, kt.useRef)(null), Jt = Tt.map((tt => {
        var rt;
        let {
          categoryKey: Bt,
          tab: kt
        } = tt;
        return Wt(null === kt ? null !== (rt = Nt[Bt].customTitle) && void 0 !== rt ? rt : Bt : `bedwarsShop:${kt}`)
      })), At = [...Jt, it && "manageLobby", Ct.editable && "editQuickBuy", Vt && "editing"].join(), qt = function(tt, rt) {
        const [Bt, St] = (0, kt.useState)(""), [Nt, gt] = (0, kt.useState)("measureIcons"), Lt = (0, kt.useRef)(0), [Yt, Dt] = (0, kt.useState)(""), dt = `${Bt}|${rt}`, xt = (0, kt.useRef)(null);
        return (0, kt.useLayoutEffect)((() => {
          const rt = tt.current;
          if (!rt) return;
          const Bt = new ResizeObserver((() => {
            var tt, Bt;
            const kt = rt.querySelector(ID);
            St(`${rt.offsetWidth}:${null!==(tt=null===kt||void 0===kt?void 0:kt.offsetWidth)&&void 0!==tt?tt:0}x${null!==(Bt=null===kt||void 0===kt?void 0:kt.offsetHeight)&&void 0!==Bt?Bt:0}`)
          }));
          return Bt.observe(rt), xt.current = Bt, () => {
            Bt.disconnect(), xt.current = null
          }
        }), [tt]), (0, kt.useLayoutEffect)((() => {
          var rt;
          const Bt = xt.current,
            kt = null === (rt = tt.current) || void 0 === rt ? void 0 : rt.querySelector(ID);
          if (Bt && kt) return Bt.observe(kt), () => {
            Bt.unobserve(kt)
          }
        }), [tt, rt]), (0, kt.useLayoutEffect)((() => {
          gt("measureIcons")
        }), [Bt, rt]), (0, kt.useLayoutEffect)((() => {
          const rt = tt.current;
          if (rt && 0 !== rt.offsetWidth)
            if ("measureIcons" === Nt) Lt.current = rt.offsetHeight, gt("measureNames");
            else if ("measureNames" === Nt) {
            Dt(dt);
            const tt = rt.querySelector(".BedwarsShopTabs"),
              Bt = rt.getBoundingClientRect().right - parseFloat(getComputedStyle(rt).paddingRight),
              kt = rt.scrollWidth > rt.clientWidth + 1 || null !== tt && tt.getBoundingClientRect().right > Bt + 1;
            gt(rt.offsetHeight > Lt.current || kt ? "icons" : "names")
          }
        }), [Nt, Bt, tt, dt]), {
          named: "names" === Nt || "measureNames" === Nt,
          settled: ("names" === Nt || "icons" === Nt) && Yt === dt
        }
      }(ut, At), zt = function(tt, rt, Bt, St, Nt) {
        const [gt, Lt] = (0, kt.useState)(""), [Yt, Dt] = (0, kt.useState)(!1);
        return (0, kt.useLayoutEffect)((() => {
          const rt = tt.current;
          if (!rt) return;
          const Bt = new ResizeObserver((() => {
            Lt(`${rt.offsetWidth}x${rt.offsetHeight}`)
          }));
          return Bt.observe(rt), () => {
            Bt.disconnect()
          }
        }), [tt]), (0, kt.useLayoutEffect)((() => {
          Dt(!1)
        }), [gt, St]), (0, kt.useLayoutEffect)((() => {
          const tt = rt.current,
            kt = Bt.current;
          !Yt && Nt && tt && kt && tt.offsetHeight > 0 && kt.offsetHeight > tt.offsetHeight + 1 && Dt(!0)
        }), [rt, Bt, Yt, Nt, gt, St]), Yt
      }(Ot, jt, Pt, `${ht}|${At}`, qt.settled), lt = null === (Bt = Tt.find((tt => tt.categoryKey === gt))) || void 0 === Bt ? void 0 : Bt.tab, ot = (0, wD.y)(null !== lt && void 0 !== lt ? lt : null), et = Nt[gt].items, Ht = (0, wD.o)(et), vt = (0, wD.K)(et), It = (0, wD.P)(Nt, gt, Xt), Gt = tt => Yt(tt, (0, nL.b)(tt, null)), Rt = tt => tt.currency ? null === dt || void 0 === dt ? void 0 : dt[tt.currency] : void 0, Et = (0, kt.useRef)({
        props: tt,
        items: et,
        selectedTab: lt
      });
      Et.current = {
        props: tt,
        items: et,
        selectedTab: lt
      }, (0, kt.useEffect)((() => {
        var tt;
        null === (tt = jt.current) || void 0 === tt || tt.scrollTo({
          top: 0
        }), mt(null)
      }), [gt]), (0, QD.b)((tt => !ft && rd.includes(tt.code) && !tt.ctrlKey && !tt.altKey && !tt.metaKey && !(0, ZD.isTypingInInput)()), (tt => {
        var rt, Bt;
        (tt.stopPropagation(), tt.repeat) || (null === (rt = jt.current) || void 0 === rt || null === (Bt = rt.querySelector(`.BedwarsTile[data-key-code="${tt.code}"]`)) || void 0 === Bt || Bt.click())
      }));
      const tr = tt => {
          Ft((rt => [...rt, tt]))
        },
        rr = {
          attempt: (tt, rt, Bt) => {
            const {
              props: kt,
              items: St,
              selectedTab: Nt
            } = Et.current, gt = St[tt];
            if (!gt) return !1;
            if (Bt && kt.awaitingPurchase) return !0;
            const Lt = (0, nL.b)(gt, null),
              Yt = (0, wD.O)(gt, kt.canAfford(gt, Lt));
            if ("buy" !== Yt) return rt.animate([{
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
            }), "short" === Yt && gt.currency && tr({
              id: ct.current++,
              currency: gt.currency,
              amount: null
            }), !1;
            kt.buy(tt, gt), rt.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), gt.currency && Lt > 0 && tr({
              id: ct.current++,
              currency: gt.currency,
              amount: Lt
            });
            const Dt = rt.querySelector(".BedwarsTileArtBox");
            if (Dt && Nt && !td.includes(Nt)) {
              const tt = Dt.getBoundingClientRect(),
                rt = {
                  id: ct.current++,
                  item: gt,
                  left: tt.left,
                  top: tt.top,
                  size: tt.width,
                  drop: window.innerHeight - tt.top
                };
              st((tt => [...tt, rt]))
            }
            return !0
          },
          showTip: (tt, rt) => {
            if (null === tt || null === rt) return void mt(null);
            const Bt = rt.getBoundingClientRect();
            mt({
              itemKey: tt,
              left: Bt.left + Bt.width / 2,
              top: Bt.top,
              bottom: Bt.bottom
            })
          }
        },
        Br = (tt, rt, Bt) => {
          var kt;
          const St = et[rt];
          return (0, KB.jsx)(pD, {
            itemKey: rt,
            keyCode: null !== (kt = rd[Bt]) && void 0 !== kt ? kt : null,
            touch: ft,
            item: St,
            state: (0, wD.O)(St, Gt(St)),
            currency: Rt(St),
            waiting: xt,
            actions: rr
          }, tt)
        },
        kr = Ct.editable,
        Sr = kr && {
          editing: null !== Vt,
          disabled: Ct.saving,
          toggle: () => {
            null === Vt ? Ct.start() : Ct.finish(), Lt(kr.categoryKey)
          }
        },
        Nr = bt ? et[bt.itemKey] : void 0;
      ! function(tt, rt) {
        const Bt = (0, kt.useRef)(tt);
        Bt.current = tt, (0, kt.useEffect)((() => {
          const tt = () => {
            RD = Bt.current, rt(null)
          };
          return window.addEventListener("pointerdown", tt, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", tt, {
              capture: !0
            }), RD = !1
          }
        }), [rt])
      }(void 0 !== Nr, mt);
      const gr = {
        "--bwRows": wt,
        "--bwCols": Qt.columns,
        "--bwTileMinW": `${Qt.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, KB.jsxs)("div", {
        ref: Ot,
        className: Qk()("BedwarsShopHost", {
          BedwarsShopTouch: ft,
          BedwarsShopScrolls: zt,
          BedwarsShopFullTiles: Qt.fullTiles
        }),
        style: gr,
        children: [(0, KB.jsxs)(hk.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: Qk()("BedwarsShop", {
            BedwarsShopEditing: Vt
          }),
          children: [(0, KB.jsxs)("header", {
            ref: ut,
            className: "BedwarsShopHead",
            children: [(0, KB.jsx)(JD, {
              tabs: Tt,
              labels: Jt,
              named: qt.named,
              selectedCategoryKey: gt,
              selectCategory: Lt,
              traderDot: Kt,
              disabled: tt => {
                let {
                  categoryKey: rt,
                  tab: Bt
                } = tt;
                return null !== Vt && ! function(tt, rt) {
                  return "quickBuy" === tt || Object.values(rt).some((tt => {
                    var rt;
                    return void 0 !== (null === (rt = tt.bedwars) || void 0 === rt ? void 0 : rt.pin)
                  }))
                }(Bt, Nt[rt].items)
              },
              editKey: Sr,
              manageLobby: it
            }), Vt && kr && Sr && (0, KB.jsx)(PD, {
              count: Vt.length,
              max: kr.maxPins,
              canReset: !OD(Vt, kr.defaults),
              onReset: () => {
                Ct.setDraft([...kr.defaults])
              },
              onDone: Sr.toggle
            }), !Vt && (0, KB.jsx)(eD, {
              currencyAmounts: dt,
              fx: yt,
              onFxEnd: tt => {
                Ft((rt => rt.filter((rt => rt.id !== tt))))
              }
            }), (0, KB.jsx)("div", {
              ref: Zt,
              className: "BedwarsShopClose"
            })]
          }), (0, KB.jsxs)(hk.d, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            style: {
              "--bwWellH": ht
            },
            children: [(0, KB.jsx)("div", {
              ref: Pt,
              className: "BedwarsShopRuler",
              "aria-hidden": !0
            }), (0, KB.jsx)("div", {
              ref: jt,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              "data-pad-tab-panel": !0,
              onScroll: () => {
                mt(null)
              },
              children: (0, KB.jsxs)("div", {
                className: Qk()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, wD.q)(et)
                }),
                children: [ot && (0, KB.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: Mt()
                }), Ht.length > 0 && (0, KB.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": Ht.length
                  },
                  children: Ht.map(((tt, rt) => {
                    let {
                      stat: Bt,
                      itemKey: kt
                    } = tt;
                    return Br(Bt, kt, rt)
                  }))
                }), Vt && kr && !ot && (0, KB.jsx)(CD, {
                  shopInfo: Nt,
                  categoryKey: gt,
                  editable: kr,
                  draft: Vt,
                  setDraft: Ct.setDraft,
                  touch: ft,
                  tileStateOf: tt => (0, wD.O)(tt, Gt(tt)),
                  currencyOf: Rt,
                  keyCodes: rd
                }, gt), !Vt && !ot && (0, KB.jsx)("div", {
                  className: Qk()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== It
                  }),
                  style: null === It ? void 0 : {
                    "--bwGridRows": It
                  },
                  children: vt.map(((tt, rt) => Br(tt, tt, Ht.length + rt)))
                })]
              })
            }), (0, KB.jsx)(qD, {
              scrollerRef: jt
            })]
          }), nt]
        }), bt && Nr && (0, KB.jsxs)(hk.d, {
          level: 3,
          surface: "page",
          className: Qk()("BedwarsShopTip", {
            BedwarsShopTipBelow: bt.top < 120
          }),
          style: {
            "--bwTipX": `${bt.left}px`,
            top: bt.top < 120 ? bt.bottom : bt.top
          },
          children: [(0, KB.jsx)("b", {
            children: (0, KB.jsx)(wL.c, {
              text: null !== (St = Nr.customTitle) && void 0 !== St ? St : bt.itemKey
            })
          }), (0, KB.jsx)(wL.c, {
            text: Nr.description
          })]
        }), pt.map((tt => (0, KB.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: tt.left,
            top: tt.top,
            width: tt.size,
            height: tt.size,
            "--bwDrop": `${tt.drop}px`
          },
          onAnimationEnd: () => {
            st((rt => rt.filter((rt => rt.id !== tt.id))))
          },
          children: tt.item.image && (0, KB.jsx)(KL, {
            item: tt.item
          })
        }, tt.id)))]
      })
    }

    function kd(tt) {
      let {
        currency: rt,
        info: Bt,
        smaller: St,
        show: Nt
      } = tt;
      const gt = (0, kt.useRef)(null);
      (0, lD.e)(rt, gt, Nt);
      const Lt = (0, lD.f)(rt, Bt.amount);
      return (0, KB.jsxs)("div", {
        className: Qk()("ShopCurrencyDiv", {
          SmallText: St
        }),
        children: [(0, KB.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, KB.jsx)("div", {
            ref: gt,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: Bt.iconColour
            },
            children: (0, KB.jsx)(LD, {
              iconName: Bt.icon
            })
          }), "\xa0", (0, zD.c)(Lt, 6)]
        }), void 0 !== Bt.subtext && Bt.subtext.length > 0 && (0, KB.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, KB.jsx)(wL.c, {
            text: Bt.subtext
          })
        })]
      })
    }
    class Sd {
      constructor(tt) {
        this.info = tt
      }
      static fromShopInfo(tt) {
        const rt = {};
        for (const Bt in tt) {
          const kt = !0 === tt[Bt].redDot && !0 !== tt[Bt].forceRemoveRedDot;
          rt[Bt] = {
            redDot: kt,
            items: {}
          };
          for (const St in tt[Bt].items) {
            const kt = tt[Bt].items[St],
              Nt = !0 === kt.redDot && !0 !== kt.forceRemoveRedDot;
            rt[Bt].items[St] = {
              redDot: Nt
            }
          }
        }
        return new Sd(rt)
      }
      anyCategoryHasRedDots() {
        for (const tt in this.info)
          if (this.categoryHasRedDot(tt)) return !0;
        return !1
      }
      doesCategoryExist(tt) {
        return !(0, Kt.D)(this.info[tt])
      }
      categoryHasRedDot(tt) {
        return !0 === this.info[tt].redDot
      }
      updateCategoryRedDot(tt, rt) {
        this.info[tt].redDot = rt
      }
      doesItemExist(tt, rt) {
        return this.doesCategoryExist(tt) && !(0, Kt.D)(this.info[tt].items[rt])
      }
      itemHasRedDot(tt, rt) {
        return !0 === this.info[tt].items[rt].redDot
      }
      updateItemRedDot(tt, rt, Bt) {
        this.info[tt].items[rt].redDot = Bt
      }
      shallowCopy() {
        return new Sd(this.info)
      }
    }

    function Nd(tt, rt) {
      return `${tt}\x1f${rt}`
    }

    function gd(tt, rt, Bt) {
      const kt = Sd.fromShopInfo(tt);
      for (const Lt in tt) {
        var St;
        if (Bt.doesCategoryExist(Lt)) {
          (null === (St = rt[Lt]) || void 0 === St ? void 0 : St.redDot) === tt[Lt].redDot && kt.updateCategoryRedDot(Lt, Bt.categoryHasRedDot(Lt));
          for (const St in tt[Lt].items) {
            var Nt, gt;
            Bt.doesItemExist(Lt, St) && ((null === (Nt = rt[Lt]) || void 0 === Nt || null === (gt = Nt.items[St]) || void 0 === gt ? void 0 : gt.redDot) === tt[Lt].items[St].redDot && kt.updateItemRedDot(Lt, St, Bt.itemHasRedDot(Lt, St)))
          }
        }
      }
      return kt
    }

    function Ld(tt, rt, Bt, kt, St) {
      if (null !== rt && !kt) return rt;
      if (null === Bt || !tt[Bt] || St && !kt) {
        const rt = (0, wD.p)(tt);
        return rt.length > 0 ? rt[0] : null
      }
      return Bt
    }

    function Yd(tt, rt, Bt) {
      if ((0, Kt.D)(tt) || 0 === Object.keys(tt).length) return {
        shopInfo: {},
        redDotInfo: Sd.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: kt,
        autoSelectCategory: St
      } = function(tt) {
        const rt = Zt.siteUsedData[Zt.siteUsed].adConfig.showRewardedAds,
          Bt = {};
        let kt = null;
        for (const St in tt) {
          const Nt = tt[St],
            gt = {};
          let Lt = !1;
          for (const tt in Nt.items) {
            const Bt = Nt.items[tt];
            (0, nL.j)(Bt, rt) && (gt[tt] = Bt, Lt = !0)
          }
          Lt && (Bt[St] = {
            ...Nt,
            items: gt
          }, !0 === Nt.autoSelectCategory && (kt = St))
        }
        return {
          shopInfo: Bt,
          autoSelectCategory: kt
        }
      }(tt);
      return {
        shopInfo: kt,
        redDotInfo: gd(kt, rt.shopInfo, rt.redDotInfo),
        selectedCategoryKey: Ld(kt, St, rt.selectedCategoryKey, Bt, (0, wD.u)(kt) && !(0, wD.u)(rt.shopInfo))
      }
    }

    function Dd(tt, rt, Bt, kt, St) {
      const Nt = {},
        gt = (tt, rt, gt, Lt) => {
          var Yt, Dt;
          const dt = Nd(tt, rt),
            xt = null !== (Yt = Bt[dt]) && void 0 !== Yt ? Yt : Bt[rt];
          if (null !== (Dt = Lt.userInput) && void 0 !== Dt && Dt.type) switch (Lt.userInput.type) {
            case "dropdown": {
              var nt;
              const tt = !xt || !Lt.userInput.dropdownOptions.some((tt => (0, nL.f)(tt) === xt)),
                rt = Lt.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === gt || void 0 === gt || null === (nt = gt.userInput) || void 0 === nt ? void 0 : nt.type) || JSON.stringify(gt.userInput.dropdownOptions) !== JSON.stringify(Lt.userInput.dropdownOptions)),
                Bt = Lt.userInput,
                kt = !(0, Kt.D)(Bt.initialValue) && Bt.dropdownOptions.some((tt => (0, nL.f)(tt) === Bt.initialValue));
              var Ut;
              if (tt || rt)
                if (kt) Nt[dt] = null !== (Ut = Lt.userInput.initialValue) && void 0 !== Ut ? Ut : null;
                else Lt.userInput.dropdownOptions.length > 0 ? Nt[dt] = (0, nL.f)(Lt.userInput.dropdownOptions[0]) : Nt[dt] = null;
              else Nt[dt] = xt;
              return
            }
            case "text":
            case "number":
              var Mt, it, Wt;
              if ((null === gt || void 0 === gt ? void 0 : gt.userInput) !== Lt.userInput) Nt[dt] = null !== (Mt = null !== (it = Lt.userInput.initialValue) && void 0 !== it ? it : xt) && void 0 !== Mt ? Mt : "";
              else Nt[dt] = null !== (Wt = null !== xt && void 0 !== xt ? xt : Lt.userInput.initialValue) && void 0 !== Wt ? Wt : "";
              return;
            case "color":
              var ft, Zt, Xt;
              if ((null === gt || void 0 === gt ? void 0 : gt.userInput) !== Lt.userInput) Nt[dt] = null !== (ft = null !== (Zt = Lt.userInput.initialValue) && void 0 !== Zt ? Zt : xt) && void 0 !== ft ? ft : "#000000";
              else Nt[dt] = null !== (Xt = null !== xt && void 0 !== xt ? xt : Lt.userInput.initialValue) && void 0 !== Xt ? Xt : "#000000";
              return;
            case "player": {
              const tt = (0, nL.i)(kt, St, Lt.userInput);
              return void(xt && tt.includes(xt) ? Nt[dt] = xt : Nt[dt] = tt.length > 0 ? tt[0] : null)
            }
          }
        };
      for (const Yt in tt)
        for (const Bt in tt[Yt].items) {
          var Lt;
          const kt = tt[Yt].items[Bt];
          gt(Yt, Bt, null === (Lt = rt[Yt]) || void 0 === Lt ? void 0 : Lt.items[Bt], kt)
        }
      return Nt
    }
    var dd = Bt(956);
    const xd = (0, kt.memo)((function(tt) {
      let {
        show: rt
      } = tt;
      const {
        t: Bt
      } = (0, Dt.B)(), St = (0, fS.e)("players", Wd), Nt = (0, fS.e)("players", fd), gt = (0, cL.b)(), [Yt, xt] = (0, kt.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: Sd.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), nt = (0, kt.useRef)(""), Ut = (0, kt.useRef)(null), it = (0, kt.useRef)(0), Kt = (0, kt.useRef)(void 0), Zt = (0, kt.useRef)(null), Xt = (0, kt.useRef)(Yt), Qt = (0, kt.useRef)(null), wt = (0, kt.useRef)(!1), ht = Yt.redDotInfo.anyCategoryHasRedDots(), [Ot, jt] = (0, kt.useState)(null), Pt = (0, kt.useRef)(!1);
      let ct = !1,
        bt = 0,
        mt = 0;
      if (Yt.currencyAmounts) {
        for (const tt in Yt.currencyAmounts) {
          var yt;
          const rt = Yt.currencyAmounts[tt];
          rt.hidden || (bt++, (null === (yt = rt.subtext) || void 0 === yt ? void 0 : yt.length) > 0 && mt++)
        }
        ct = bt + mt > 4
      }(0, kt.useEffect)((() => {
        GS.g.Fx("showShopIconRedDot", ht, !0)
      }), [ht]), (0, kt.useEffect)((() => {
        dt.gameBridge.send("setShopOpen", rt), rt || (clearTimeout(Kt.current), xt((tt => tt.awaitingPurchase ? {
          ...tt,
          awaitingPurchase: !1
        } : tt)))
      }), [rt]), (0, kt.useEffect)((() => () => {
        dt.gameBridge.send("setShopOpen", !1), clearTimeout(Kt.current)
      }), []), (0, kt.useEffect)((() => {
        var tt;
        Xt.current = Yt, (0, jD.b)((null !== (tt = Qt.current) && void 0 !== tt ? tt : Yt).shopInfo, Yt.currencyAmounts)
      }), [Yt]), (0, kt.useEffect)((() => {
        if (null === Ot) return;
        return (0, jL.b)("pointerdown", (tt => {
          const rt = tt.target;
          null !== rt && void 0 !== rt && rt.closest(".ShopItem") || jt(null)
        }))
      }), [Ot]);
      const Ft = tt => {
          xt((rt => ({
            ...rt,
            ...tt
          })))
        },
        pt = tt => {
          var rt;
          clearTimeout(null === (rt = Yt.onBoughtInfo) || void 0 === rt ? void 0 : rt.timeout);
          const Bt = setTimeout((() => {
            Ft({
              onBoughtInfo: null
            })
          }), mL.b);
          nt.current = tt, Ft({
            onBoughtInfo: {
              text: tt,
              timeout: Bt,
              categoryKey: Ut.current
            }
          })
        },
        st = tt => {
          const rt = Yd(tt, Yt, !0);
          return (0 === Object.keys(rt.shopInfo).length || wt.current && !(0, wD.u)(rt.shopInfo)) && Mt.g.closePage(ft.j.SHOP), {
            ...rt,
            userInputsPerItem: Dd(rt.shopInfo, Yt.shopInfo, Yt.userInputsPerItem, St, Nt)
          }
        },
        Ct = () => {
          var tt;
          return null !== (tt = Qt.current) && void 0 !== tt ? tt : Yt
        },
        Vt = tt => {
          const rt = Ct(),
            Bt = Yd(tt, rt, !1);
          Qt.current = Bt, ut(), (0, jD.b)(Bt.shopInfo, Xt.current.currencyAmounts);
          const kt = Bt.redDotInfo.anyCategoryHasRedDots();
          kt !== rt.redDotInfo.anyCategoryHasRedDots() && GS.g.Fx("showShopIconRedDot", kt, !0)
        },
        Tt = () => {
          const tt = Qt.current;
          null !== tt && (Qt.current = null, xt((rt => {
            const Bt = Dd(tt.shopInfo, rt.shopInfo, rt.userInputsPerItem, St, Nt);
            return {
              ...rt,
              ...tt,
              userInputsPerItem: Bt
            }
          })))
        },
        {
          schedulePremount: ut,
          itemsToDraw: Jt
        } = function(tt, rt) {
          const Bt = (0, kt.useRef)(null),
            St = (0, kt.useRef)(null),
            Nt = (0, fS.e)("connectedGame", (tt => tt.gameNameWithVariation)),
            gt = (0, kt.useRef)(Nt),
            Lt = (0, kt.useRef)(0),
            [Yt, Dt] = (0, kt.useState)(null),
            dt = (0, kt.useRef)(null);
          var xt;
          gt.current !== Nt && (gt.current = Nt, Lt.current++, Bt.current = null, null === (xt = dt.current) || void 0 === xt || xt.call(dt), dt.current = null);
          const nt = Yt === Lt.current;
          return (0, kt.useEffect)((() => () => {
            var tt;
            null === (tt = dt.current) || void 0 === tt || tt.call(dt)
          }), []), (0, kt.useEffect)((() => {
            const rt = St.current;
            if (tt || null === rt) return;
            (0, iS.h)(rt), document.activeElement instanceof HTMLElement && rt.contains(document.activeElement) && document.activeElement.blur();
            const Bt = rt.closest(".ShopItemsWrapper");
            null !== Bt && (Bt.scrollTop = 0)
          }), [tt]), (0, kt.useLayoutEffect)((() => {
            nt && rt()
          }), [nt]), {
            schedulePremount: () => {
              if (nt || null !== dt.current || !(0, dd.b)()) return;
              const tt = Lt.current;
              dt.current = (0, dd.c)((() => {
                Dt(tt)
              }))
            },
            itemsToDraw: (rt, Nt) => {
              if (null !== Bt.current && (!rt || !tt)) return Bt.current;
              if (!tt && (!rt || !nt)) return null;
              const gt = (0, kt.cloneElement)(Nt(), {
                ref: St
              });
              return Bt.current = gt, gt
            }
          }
        }(rt, Tt),
        At = (tt, rt, Bt) => {
          const kt = Yt.selectedCategoryKey,
            St = Nd(kt, tt),
            Nt = null !== Bt && void 0 !== Bt ? Bt : Yt.userInputsPerItem[St],
            gt = {
              categoryKey: kt,
              itemKey: tt,
              userInput: Nt
            };
          if (Ut.current = kt, rt.isRewardedAd) {
            if (Date.now() - it.current < 5e3) return;
            (0, Rk.kb)((() => {
              var Bt, kt, Nt;
              console.log("bought rewarded ad");
              const Lt = Qt.current,
                Yt = (null !== Lt && void 0 !== Lt ? Lt : Xt.current).shopInfo,
                Dt = gt.categoryKey ? null === (Bt = Yt[gt.categoryKey]) || void 0 === Bt ? void 0 : Bt.items[tt] : null;
              if (!Dt || !Dt.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (kt = rt.userInput) || void 0 === kt ? void 0 : kt.type) === (null === Dt || void 0 === Dt || null === (Nt = Dt.userInput) || void 0 === Nt ? void 0 : Nt.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: xt,
                userInputsPerItem: nt
              } = Xt.current, Ut = lt.current;
              gt.userInput = (null === Lt ? nt : Dd(Lt.shopInfo, xt, nt, Ut.playerIds, Ut.localPlayerId))[St], dt.gameBridge.send("buyShopItem", gt), rt.onBoughtMessage && pt(rt.onBoughtMessage)
            })), it.current = Date.now()
          } else {
            dt.gameBridge.send("buyShopItem", gt), Ft({
              awaitingPurchase: !0
            }), clearTimeout(Kt.current), Kt.current = setTimeout((() => {
              Zt.current = null, Ft({
                awaitingPurchase: !1
              })
            }), 1e3);
            const tt = (0, nL.b)(rt, Nt);
            if (Zt.current = null, !isNaN(tt) && (0, mL.d)(Yt.currencyAmounts, rt.currency)) {
              0 !== tt && (Zt.current = {
                currency: rt.currency,
                amountBefore: Yt.currencyAmounts[rt.currency].amount
              });
              const Bt = {
                ...Yt.currencyAmounts
              };
              Bt[rt.currency].amount -= tt, Ft({
                currencyAmounts: Bt
              })
            }
            rt.onBoughtMessage && pt(rt.onBoughtMessage)
          }
        },
        qt = (tt, rt) => {
          if (null === rt || !tt.shopInfo[rt]) return tt;
          let Bt = tt.redDotInfo;
          return Bt.categoryHasRedDot(rt) && (Bt.updateCategoryRedDot(rt, !1), Bt = Bt.shallowCopy()), {
            ...tt,
            selectedCategoryKey: rt,
            redDotInfo: Bt
          }
        },
        zt = tt => {
          Tt(), xt((rt => qt(rt, tt)))
        };
      (0, Wt.e)(PL.l, (() => {
        Tt(), xt((tt => {
          const rt = (0, PL.p)((0, wD.p)(tt.shopInfo), tt.selectedCategoryKey, (rt => (0, PL.j)(tt.shopInfo[rt].items)));
          return rt === tt.selectedCategoryKey ? tt : qt(tt, rt)
        }))
      })), (0, Wt.e)("showShopFromServer", (tt => {
        let {
          toggle: Bt,
          CN: kt
        } = tt;
        const St = 0 !== Object.keys(Ct().shopInfo).length;
        kt && zt(kt), !St || Bt && rt ? Mt.g.closePage(ft.j.SHOP) : Mt.g.openPage(ft.j.SHOP)
      })), (0, Wt.e)(mL.f, (tt => {
        zt(tt), Mt.g.openPage(ft.j.SHOP)
      })), (0, Wt.e)("closeShopOnDamaged", (() => {
        rt && Mt.g.close()
      })), (0, Wt.e)("overShopInfo", (tt => {
        pt(tt)
      })), (0, Lt.l)("currencyAmounts", (tt => {
        var rt;
        const Bt = Zt.current;
        Bt && (null === tt || void 0 === tt || null === (rt = tt[Bt.currency]) || void 0 === rt ? void 0 : rt.amount) === Bt.amountBefore ? Ft({
          currencyAmounts: tt
        }) : (Zt.current = null, Ft({
          currencyAmounts: tt,
          awaitingPurchase: !1
        }))
      })), (0, Lt.l)("shopInfo", (tt => {
        rt ? Ft({
          ...st(tt),
          awaitingPurchase: !1
        }) : Vt(tt)
      })), (0, kt.useLayoutEffect)((() => {
        rt && (wt.current = (0, wD.u)(Ct().shopInfo), Tt())
      }), [rt]);
      const lt = (0, kt.useRef)({
        playerIds: St,
        localPlayerId: Nt
      });
      (0, kt.useEffect)((() => {
        lt.current.playerIds === St && lt.current.localPlayerId === Nt || (lt.current = {
          playerIds: St,
          localPlayerId: Nt
        }, rt ? xt((tt => {
          const rt = st(tt.shopInfo);
          return {
            ...tt,
            ...rt
          }
        })) : Vt(Ct().shopInfo))
      }), [St, Nt]);
      const ot = Yt.selectedCategoryKey,
        et = (0, sY.e)(),
        Ht = (tt, rt) => (0, mL.c)(Yt.currencyAmounts, tt, rt),
        vt = (tt, rt) => {
          var Bt, kt, St;
          const Nt = Nd(ot, tt),
            gt = Yt.shopInfo[ot].items[tt],
            Lt = et ? gt : function(tt) {
              var rt, Bt, kt, St, Nt;
              const gt = tt.ifHyperRankUnsold;
              if (!gt) return tt;
              return {
                ...tt,
                canBuy: null !== (rt = gt.canBuy) && void 0 !== rt ? rt : tt.canBuy,
                buyButtonText: null !== (Bt = gt.buyButtonText) && void 0 !== Bt ? Bt : tt.buyButtonText,
                customTitle: null !== (kt = gt.customTitle) && void 0 !== kt ? kt : tt.customTitle,
                description: null !== (St = gt.description) && void 0 !== St ? St : tt.description,
                hidden: null !== (Nt = gt.hidden) && void 0 !== Nt ? Nt : tt.hidden
              }
            }(gt);
          if (Lt.hidden) return null;
          const Dt = Yt.userInputsPerItem[Nt],
            dt = (0, nL.b)(Lt, Dt),
            xt = Ht(Lt, dt),
            nt = Lt.enchant,
            Ut = nt ? (0, CB.hb)(null !== (Bt = Lt.customTitle) && void 0 !== Bt ? Bt : tt, {
              colour: CB.Z[nt.tier]
            }) : null !== (kt = Lt.customTitle) && void 0 !== kt ? kt : tt,
            Mt = rt => {
              const Bt = null !== rt && void 0 !== rt ? rt : Dt,
                kt = void 0 !== rt ? (0, nL.b)(Lt, rt) : dt;
              Ht(Lt, kt) && null !== Bt && At(tt, Lt, rt);
              let St = Yt.redDotInfo;
              St.itemHasRedDot(ot, tt) && (St.updateItemRedDot(ot, tt, !1), St = St.shallowCopy()), Ft({
                redDotInfo: St
              })
            };
          return Lt.hyperRankOffer && !Lt.userInput ? (0, KB.jsx)(hL.c, {
            title: Ut,
            buttonText: Lt.buyButtonText,
            onClick: () => {
              Mt()
            }
          }, Nt) : (0, KB.jsxs)(hk.d, {
            level: 3,
            size: "medium",
            interactive: !Lt.userInput && xt,
            className: Qk()("ShopItem", {
              ShopItemNoInput: !Lt.userInput,
              ShopItemNoInputCanBuy: !Lt.userInput && xt,
              ShopItemNoInputSelected: Lt.isSelected,
              ShopItemEnchant: !!nt
            }),
            "data-pad-focusable": !Lt.userInput || void 0,
            "data-pad-unavailable": !Lt.userInput && !xt || void 0,
            "data-pad-repeat": null !== (St = (0, PL.d)(Lt)) && void 0 !== St ? St : void 0,
            "data-pad-repeat-wait": Yt.awaitingPurchase || void 0,
            onClick: () => {
              if (nt && Pt.current) {
                if (Ot !== Nt) return void jt(Nt);
                jt(null)
              }
              Lt.userInput || Mt()
            },
            onPointerDown: tt => {
              nt && (Pt.current = (0, ML.w)(tt))
            },
            onPointerEnter: tt => {
              nt && !(0, ML.w)(tt) && jt(Nt)
            },
            onPointerLeave: tt => {
              nt && !(0, ML.w)(tt) && jt((tt => tt === Nt ? null : tt))
            },
            style: {
              zIndex: Object.keys(Yt.shopInfo[ot].items).length - rt
            },
            children: [Yt.redDotInfo.itemHasRedDot(ot, tt) && (0, KB.jsx)(XL.d, {
              top: "-6px",
              right: "-6px"
            }), Lt.badge && (0, KB.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, KB.jsx)("div", {
                className: Qk()("ShopBadgeMain", Lt.badge.type),
                children: (0, KB.jsx)(wL.c, {
                  text: Lt.badge.text
                })
              })
            }), (0, KB.jsx)("div", {
              className: "ShopItemLeft",
              children: Lt.image && (0, KB.jsx)(KL, {
                item: Lt,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, KB.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, KB.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, KB.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, KB.jsx)(wL.c, {
                    text: Ut
                  })
                }), (0, KB.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, KB.jsx)(wL.c, {
                    text: Lt.description
                  })
                })]
              }), Lt.userInput && (0, KB.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: tt => {
                  tt.stopPropagation()
                },
                children: [(0, KB.jsx)(Ud, {
                  item: Lt,
                  currInput: Dt,
                  updateInput: rt => {
                    ((tt, rt, Bt) => {
                      const kt = Nd(tt, rt),
                        St = {
                          ...Yt.userInputsPerItem
                        };
                      St[kt] = Bt, Ft({
                        userInputsPerItem: St
                      })
                    })(ot, tt, rt)
                  },
                  onSubmit: tt => {
                    Mt(tt)
                  }
                }), ("dropdown" !== Lt.userInput.type || !Lt.userInput.autoSubmit) && (0, KB.jsx)(xB.g, {
                  className: "ItemCostButton",
                  disabled: !xt && null !== Dt,
                  onClick: () => {
                    Mt()
                  },
                  children: (0, KB.jsx)(nd, {
                    item: Lt,
                    cost: dt,
                    currencyAmounts: Yt.currencyAmounts
                  })
                })]
              })]
            }), !Lt.userInput && (0, KB.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, KB.jsx)(nd, {
                item: Lt,
                cost: dt,
                currencyAmounts: Yt.currencyAmounts
              })
            }), nt && Ot === Nt && (0, KB.jsxs)(hk.d, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, KB.jsx)(wL.c, {
                text: Ut
              }), (0, KB.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, KB.jsx)(wL.c, {
                  text: (0, UL.b)("", nt.enchantments, nt.enchantmentData)
                })
              })]
            })]
          }, Nt)
        },
        It = function(tt) {
          for (const rt in tt)
            if (tt[rt].smp) return !0;
          return !1
        }(Yt.shopInfo),
        Gt = GL(Yt.shopInfo, ot),
        Rt = function(tt, rt) {
          var Bt;
          return !!rt && !(null === (Bt = tt[rt]) || void 0 === Bt || !Bt.loadout)
        }(Yt.shopInfo, ot),
        Et = () => {
          (0, bL.f)({
            page: (0, bL.d)(),
            source: "shop"
          })
        },
        tr = (0, wD.u)(Yt.shopInfo),
        rr = tr && rt,
        Br = () => {
          var tt;
          return (0, KB.jsxs)(KB.Fragment, {
            children: [(null === (tt = Yt.shopInfo[ot]) || void 0 === tt ? void 0 : tt.description) && (0, KB.jsx)(hk.d, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, KB.jsx)(wL.c, {
                text: Yt.shopInfo[ot].description
              })
            }), Jt(null === Qt.current, (() => {
              var tt;
              return (0, KB.jsx)("div", {
                className: "ShopItems",
                "data-pad-initial-area": !0,
                children: (0, mL.j)(null === (tt = Yt.shopInfo[ot]) || void 0 === tt ? void 0 : tt.items).map(((tt, rt) => vt(tt, rt)))
              })
            }))]
          })
        },
        kr = (0, KB.jsx)("div", {
          className: Qk()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== Yt.onBoughtInfo
          }),
          children: (0, KB.jsx)(wL.c, {
            text: nt.current
          })
        });
      return (0, KB.jsxs)(dL.d, {
        className: Qk()("Menu ShopBody", {
          ShopBodyBedwars: rr
        }),
        show: rt,
        children: [rr && Yt.shopInfo[ot] && (0, KB.jsx)(Bd, {
          shopInfo: Yt.shopInfo,
          selectedCategoryKey: ot,
          selectCategory: zt,
          buy: At,
          canAfford: Ht,
          currencyAmounts: Yt.currencyAmounts,
          awaitingPurchase: Yt.awaitingPurchase,
          message: kr,
          renderCategoryRows: Br,
          manageLobby: gt ? Et : null
        }), 0 !== Object.keys(Yt.shopInfo).length && !tr && (0, KB.jsxs)(KB.Fragment, {
          children: [(0, KB.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, KB.jsx)(QL.d, {
              items: EY(Yt.shopInfo).map((tt => {
                var rt;
                return tt === IY ? {
                  id: tt,
                  title: Bt("loadoutShop:title"),
                  redDot: !1
                } : {
                  id: tt,
                  title: Bt(null !== (rt = Yt.shopInfo[tt].customTitle) && void 0 !== rt ? rt : tt),
                  redDot: Yt.redDotInfo.categoryHasRedDot(tt)
                }
              })),
              link: gt ? {
                faIcon: "users-gear",
                title: Bt("lobbyManageEntry:manageLobby"),
                onClick: Et
              } : void 0,
              selectedItemId: Rt ? IY : ot,
              onClick: tt => {
                tt !== IY ? zt(tt) : Rt || zt(GY(Yt.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, PL.f)(ot)
            }), (0, KB.jsx)("div", {
              className: "MenuSideBarFooter",
              children: Yt.currencyAmounts && Object.keys(Yt.currencyAmounts).map((tt => {
                const Bt = Yt.currencyAmounts[tt];
                return Bt.hidden ? null : (0, KB.jsx)(kd, {
                  currency: tt,
                  info: Bt,
                  smaller: ct,
                  show: rt
                }, tt)
              }))
            })]
          }), (0, KB.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            "data-pad-tab-panel": !0,
            children: [It && (0, KB.jsx)(eY, {
              show: rt,
              shopInfo: Yt.shopInfo,
              selectedCategoryKey: ot,
              buy: (tt, rt, Bt) => {
                At(tt, rt, Bt)
              },
              canAfford: Ht,
              message: Yt.onBoughtInfo
            }), Rt && rt && (0, KB.jsxs)(KB.Fragment, {
              children: [kr, (0, KB.jsx)(UD, {
                shopInfo: Yt.shopInfo,
                selectedCategoryKey: ot,
                selectCategory: zt,
                buy: At,
                canAfford: Ht,
                currencyAmounts: Yt.currencyAmounts
              })]
            }), null === Gt && !Rt && (0, KB.jsxs)(KB.Fragment, {
              children: [kr, (0, KB.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, KB.jsx)("div", {
                  className: "ShopItemsInner",
                  children: Br()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function nd(tt) {
      let {
        item: rt,
        cost: Bt,
        currencyAmounts: kt
      } = tt;
      const St = !isNaN(Bt) && 0 !== Bt && (0, mL.d)(kt, rt.currency);
      let Nt = null;
      return rt.buyButtonText ? Nt = rt.buyButtonText : St ? (Nt = Bt, rt.sell && (Nt = -1 * Bt), Nt = Nt.toString()) : 0 === Bt ? Nt = "Free" : rt.isRewardedAd && (Nt = "Watch ad"), (0, Kt.D)(Nt) || " " === Nt ? null : (0, KB.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [St && (0, KB.jsx)("div", {
          style: {
            color: kt[rt.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, KB.jsx)(LD, {
            iconName: kt[rt.currency].icon
          })
        }), (0, KB.jsx)("div", {
          className: "BuyItemCost",
          children: (0, KB.jsx)(wL.c, {
            text: Nt
          })
        })]
      })
    }

    function Ud(tt) {
      let {
        item: rt,
        currInput: Bt,
        updateInput: St,
        onSubmit: Nt
      } = tt;
      const {
        t: gt
      } = (0, Dt.B)(), Lt = (0, kt.useRef)(null);
      if ((0, kt.useEffect)((() => {
          const tt = Lt.current;
          tt && tt.value !== Bt && document.activeElement !== tt && (tt.value = null !== Bt && void 0 !== Bt ? Bt : "")
        }), [Bt]), !rt.userInput) return null;
      let dt = rt.userInput;
      if (Yt.featureFlags.sanitizeShopInput && "text" === rt.userInput.type && (dt = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === dt.type || "number" === dt.type) {
        var xt, nt;
        console.assert(void 0 !== Bt, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(rt)}`);
        const tt = "text" === dt.type && dt.wordCharsOnly;
        return (0, KB.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, KB.jsx)(MB.e, {
            className: "ShopItemUserInputText",
            placeholderText: gt(dt.placeholderText),
            defaultValue: Bt,
            domRef: Lt,
            onValueChange: (rt, Bt) => {
              !0 === tt && (rt = (0, Ur.eb)(rt)), Lt.current.value = rt, St(rt)
            },
            onEnter: Nt,
            type: dt.type
          }, (null !== (xt = dt.initialValue) && void 0 !== xt ? xt : "") + (null !== (nt = dt.placeholderText) && void 0 !== nt ? nt : ""))
        })
      }
      if ("dropdown" === dt.type) {
        console.assert(void 0 !== Bt, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(rt)}`);
        const tt = dt.autoSubmit;
        return (0, KB.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, KB.jsx)(iS.e, {
            revealOnOpen: !0,
            options: dt.dropdownOptions.map((tt => (0, nL.f)(tt))),
            value: Bt,
            onChange: rt => {
              let {
                value: Bt
              } = rt;
              St(Bt), tt && Nt(Bt)
            }
          })
        })
      }
      return "player" === dt.type ? (0, KB.jsx)(Md, {
        userInput: dt,
        currInput: Bt,
        updateInput: St
      }) : "color" === dt.type ? (0, KB.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, KB.jsx)("input", {
          type: "color",
          value: Bt,
          onChange: tt => {
            St(tt.target.value)
          }
        })
      }) : null
    }

    function Md(tt) {
      let {
        userInput: rt,
        currInput: Bt,
        updateInput: kt
      } = tt;
      const St = (0, fS.h)("players"),
        Nt = (0, fS.h)("hiddenPlayerNames"),
        gt = (0, nL.i)(St.ids, St.localId, rt);
      return (0, KB.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, KB.jsx)(iS.e, {
          revealOnOpen: !0,
          options: gt.map((tt => {
            const {
              name: rt
            } = St.byId[tt];
            return {
              value: tt,
              label: null === rt ? "" : (0, OL.e)(rt, Nt)
            }
          })),
          value: Bt,
          onChange: tt => {
            let {
              value: rt
            } = tt;
            kt(rt)
          }
        })
      })
    }

    function Wd(tt) {
      let {
        ids: rt
      } = tt;
      return rt
    }

    function fd(tt) {
      let {
        localId: rt
      } = tt;
      return rt
    }
    var Kd = Bt(39400),
      Zd = Bt(39160);
    const Xd = (0, kt.lazy)((() => Promise.resolve().then((() => Bt(7393))).then((tt => tt.inGameUiLoaded().then((() => ({
        default: tt.Lobbyleaderboard
      }))))))),
      Qd = (0, kt.lazy)((() => Bt.e(326).then((() => Bt(44586))).then((tt => ({
        default: tt.LobbyManageView
      })))));

    function wd(tt) {
      let {
        show: rt
      } = tt;
      return rt ? (0, KB.jsx)(hd, {}) : null
    }

    function hd() {
      const {
        t: tt
      } = (0, Dt.B)(), rt = (0, cL.b)(), Bt = (0, Lt.n)("lobbyTeamColumns"), [St, Nt] = (0, kt.useState)(Bt ? "teams" : "lobby"), gt = [{
        value: "lobby",
        icon: "trophy",
        label: tt(Bt ? "lobbyManage:allStats" : "general:lobby")
      }];
      return Bt && gt.unshift({
        value: "teams",
        icon: "user-group",
        label: tt("lobbyManage:teams")
      }), (0, KB.jsxs)(kt.Suspense, {
        fallback: (0, KB.jsx)("div", {
          className: "LobbyLeaderboardLoading",
          children: (0, KB.jsx)(UB.c, {})
        }),
        children: [rt && (0, KB.jsx)(Qd, {
          leaderboard: (0, KB.jsx)(Xd, {})
        }), !rt && (0, KB.jsxs)(dB.b, {
          bleed: !0,
          children: [(0, KB.jsx)(Zd.d, {
            tabs: gt,
            value: St,
            ariaLabel: tt("general:lobby"),
            onChange: Nt
          }), (0, KB.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            "data-pad-tab-panel": !0,
            children: [(0, KB.jsx)(Kd.c, {}), (0, KB.jsx)(Xd, {
              fillsPage: !0,
              teamColumns: "teams" === St ? Bt : null
            })]
          })]
        })]
      })
    }
    var Od = Bt(4617);
    const jd = (0, Od.b)() ? {
      Label: (0, kt.lazy)((() => Promise.all([Bt.e(315), Bt.e(309), Bt.e(313), Bt.e(317), Bt.e(350), Bt.e(351)]).then((() => Bt(44553))).then((tt => ({
        default: tt.AchievementsTabLabel
      }))))),
      Shown: (0, kt.lazy)((() => Promise.all([Bt.e(315), Bt.e(309), Bt.e(313), Bt.e(317), Bt.e(350), Bt.e(351)]).then((() => Bt(44553))).then((tt => ({
        default: tt.AchievementsTabShown
      })))))
    } : null;
    const Pd = jd && {
      Label: function(tt) {
        let {
          nameClassName: rt,
          short: Bt
        } = tt;
        const {
          Label: St
        } = jd;
        return (0, KB.jsx)(kt.Suspense, {
          fallback: null,
          children: (0, KB.jsx)(St, {
            nameClassName: rt,
            short: Bt
          })
        })
      },
      Shown: function(tt) {
        let {
          children: rt
        } = tt;
        const {
          Shown: Bt
        } = jd;
        return (0, KB.jsx)(kt.Suspense, {
          fallback: rt,
          children: (0, KB.jsx)(Bt, {
            children: rt
          })
        })
      }
    };
    var cd = Bt(6261),
      bd = Bt(39185),
      md = Bt(455),
      yd = Bt(4678),
      Fd = Bt(4670),
      pd = Bt(5845),
      sd = Bt(4343),
      Cd = Bt(7350),
      Vd = Bt(1128),
      Td = Bt(39402);
    const ud = {
      radius: 50,
      min: 36,
      max: 70
    };

    function Jd() {
      const {
        userContext: tt
      } = (0, Nt.e)(), rt = (0, kt.useRef)(null), Bt = (0, pd.h)("pauseMenu"), St = (0, Vd.c)("(max-aspect-ratio: 2/3)"), [gt, Lt] = (0, kt.useState)(!1), Yt = (0, Cd.b)(), Dt = (0, kt.useMemo)((() => {
        var rt;
        return {
          name: tt === Lr.NULL_USER_CONTEXT ? "" : tt.getPlayerName(),
          ranks: tt.getPlayerRanks(),
          nameColour: null !== (rt = tt.getPlayerCosmetics().nameColour) && void 0 !== rt ? rt : md.c
        }
      }), [tt]), dt = tt.getPlayerCosmetics(), xt = JSON.stringify(dt);
      (0, kt.useEffect)((() => {
        var tt;
        null !== (tt = rt.current) && void 0 !== tt && tt.isReady() && rt.current.setAllCosmetics(dt)
      }), [xt]);
      const nt = (0, KB.jsx)("div", {
        className: "PauseMenuCharacterFallback",
        children: (0, KB.jsx)(sd.c, {
          cosmetics: dt
        })
      });
      if (Bt || gt) return (0, KB.jsx)("div", {
        className: "PauseMenuCharacter",
        children: nt
      });
      const Ut = St ? void 0 : ud;
      return Yt ? (0, KB.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, KB.jsx)(Fd.e, {
          ref: rt,
          owner: "pauseMenu",
          nametag: Dt,
          zoom: Ut,
          loadingOutfit: dt,
          still: !(0, Td.y)(dt),
          onReady: () => {
            rt.current.setAllCosmetics(dt)
          },
          onSetupFailed: () => {
            Lt(!0)
          }
        })
      }) : (0, KB.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, KB.jsx)(Eg.c, {
          zoom: Ut,
          outfit: (0, yd.u)(dt, void 0)
        })
      })
    }
    var Ad = Bt(1336),
      qd = Bt(3932),
      zd = Bt(1348);

    function ld() {
      const {
        t: tt
      } = (0, Dt.B)();
      return (0, Zt.isDiscordClient)() ? (0, KB.jsx)(xB.R, {
        onClick: () => {
          (0, Rk.x)()
        },
        children: (0, KB.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, KB.jsx)(nB.b, {
            name: "right-from-bracket"
          }), tt("settingsMenu:exitGame")]
        })
      }) : null
    }

    function od() {
      const {
        t: tt
      } = (0, Dt.B)(), {
        userContext: rt,
        isUserContextUpdating: Bt
      } = (0, Nt.e)(), kt = (0, FB.i)({
        enabled: !Bt && !rt.isLoggedIn()
      });
      return null === kt || 0 === kt.length ? null : (0, KB.jsx)(xB.g, {
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          Mt.g.openAccountSettings()
        },
        children: (0, KB.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, KB.jsx)(nB.b, {
            name: "triangle-exclamation"
          }), tt("auth:login")]
        })
      })
    }

    function ed() {
      const {
        t: tt
      } = (0, Dt.B)(), {
        userContext: rt,
        isUserContextUpdating: Bt
      } = (0, Nt.e)();
      if ((0, yB.h)(), Bt) return null;
      const {
        onPointerDownCapture: kt,
        onClick: St
      } = (0, yB.f)(rt, {
        holdsPress: !1
      });
      return (0, KB.jsx)(xB.g, {
        padKey: "pauseMenu-profile",
        onPointerDown: kt,
        touchPressOn: "pointerup",
        onClick: St,
        children: (0, KB.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, KB.jsx)(nB.b, {
            name: "user"
          }), (0, KB.jsx)("span", {
            className: "PauseMenuIconName",
            children: tt("general:profile")
          })]
        })
      })
    }

    function Hd() {
      const {
        userContext: tt
      } = (0, Nt.e)(), rt = tt.getPlayerCosmetics().profileEffect, Bt = rt ? qd.c[rt] : void 0;
      return (0, KB.jsxs)("div", {
        className: "PauseMenuHubBackdrop",
        "aria-hidden": "true",
        children: [Bt && (0, KB.jsx)(Bt, {
          simple: !0
        }), (0, zd.b)().motion && (0, KB.jsx)(Ad.d, {
          className: "PauseMenuHubSnowfall"
        })]
      })
    }
    var vd = Bt(4468),
      Id = Bt(39414);

    function Gd(tt) {
      let {
        canInvite: rt
      } = tt;
      const {
        t: Bt
      } = (0, Dt.B)(), {
        shownLobbyName: kt
      } = (0, fS.h)("connectedGame"), St = (0, Id.d)();
      return (0, KB.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, KB.jsx)(Rd, {
          gameTitle: St,
          lobbyName: kt
        }), rt && (0, KB.jsxs)(xB.X, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: vd.i,
          children: [(0, KB.jsx)(nB.b, {
            name: "user-plus"
          }), Bt("general:invite")]
        })]
      })
    }

    function Rd(tt) {
      let {
        gameTitle: rt,
        lobbyName: Bt
      } = tt;
      const St = (0, kt.useRef)(null),
        [Nt, gt] = (0, kt.useState)("closed"),
        [Lt, Yt] = (0, kt.useState)(!1);
      (0, kt.useLayoutEffect)((() => {
        const tt = St.current,
          rt = new ResizeObserver((() => {
            const rt = Array.from(tt.children).some((tt => tt.scrollWidth > tt.clientWidth));
            Yt(rt), rt || gt("closed")
          }));
        return rt.observe(tt), () => {
          rt.disconnect()
        }
      }), [rt, Bt]);
      const Dt = "closed" !== Nt && Lt;
      return (0, KB.jsxs)("div", {
        className: Qk()("PauseMenuGameNames", {
          Expandable: Lt
        }),
        ...Lt ? (0, xB.jb)() : {},
        "aria-expanded": Lt ? "open" === Nt : void 0,
        onClick: Lt ? () => {
          gt("open" === Nt ? "closing" : "open")
        } : void 0,
        children: [(0, KB.jsxs)("div", {
          ref: St,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === Nt || void 0,
          children: [(0, KB.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === rt && (0, KB.jsx)(UB.c, {}), rt]
          }), Bt && (0, KB.jsxs)(KB.Fragment, {
            children: [(0, KB.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, KB.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: Bt
            })]
          })]
        }), Dt && (0, KB.jsxs)("div", {
          className: Qk()("PauseMenuGameNamesFull", {
            Closing: "closing" === Nt
          }),
          onAnimationEnd: () => {
            "closing" === Nt && gt("closed")
          },
          children: [(0, KB.jsxs)("div", {
            children: [null === rt && (0, KB.jsx)(UB.c, {}), rt]
          }), Bt && (0, KB.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: Bt
          })]
        })]
      })
    }

    function Ed() {
      return (0, KB.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }

    function tx() {
      const tt = (0, Yk.I)(),
        {
          view: rt
        } = (0, aS.v)();
      return {
        shown: (0, aS.o)(rt),
        badge: null !== tt && void 0 !== tt ? tt : "ready" === (null === rt || void 0 === rt ? void 0 : rt.kind) ? "dot" : null
      }
    }

    function rx(tt) {
      let {
        badge: rt
      } = tt;
      return (0, KB.jsxs)(KB.Fragment, {
        children: ["new" === rt && (0, KB.jsx)(Ed, {}), "dot" === rt && (0, KB.jsx)("span", {
          className: "StoreMenuDot"
        })]
      })
    }
    var Bx = Bt(4395),
      kx = Bt(4477),
      Sx = Bt(4688),
      Nx = Bt(7846);

    function gx(tt) {
      let {
        icon: rt,
        name: Bt,
        shortName: kt = Bt,
        padKey: St,
        className: Nt,
        analyticsClick: gt,
        onClick: Lt,
        badges: Yt,
        children: Dt
      } = tt;
      return (0, KB.jsx)(xB.X, {
        className: Qk()("PauseMenuIconButton", Nt),
        title: Bt,
        analyticsClick: gt,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: St,
        onClick: Lt,
        children: (0, KB.jsxs)("span", {
          className: "PauseMenuIconFace",
          children: [(0, KB.jsx)(nB.b, {
            name: rt
          }), kt && (0, KB.jsx)("span", {
            className: "PauseMenuIconName",
            children: (0, KB.jsx)("span", {
              children: kt
            })
          }), Dt, Yt && (0, KB.jsx)("span", {
            className: "PauseMenuIconBadges",
            children: Yt
          })]
        })
      })
    }

    function Lx(tt) {
      let {
        labelled: rt,
        open: Bt,
        children: St
      } = tt;
      const Nt = (0, kt.useRef)(null);
      return (0, kt.useLayoutEffect)((() => {
        if (rt || !Bt) return;
        const tt = Nt.current;
        let kt = 1;
        const St = new ResizeObserver((() => {
            const rt = tt.querySelectorAll(".PauseMenuIconButton");
            if (0 === rt.length || 0 === tt.clientWidth) return;
            const Bt = getComputedStyle(rt[0]),
              St = parseFloat(Bt.fontSize),
              Nt = parseFloat(Bt.paddingLeft) + parseFloat(Bt.paddingRight),
              gt = parseFloat(getComputedStyle(rt[0].querySelector(".PauseMenuIconFace")).columnGap),
              Lt = [];
            for (const tt of rt) {
              const rt = tt.querySelector(".PauseMenuIconName");
              if (!rt) continue;
              const Bt = tt.querySelector(".PauseMenuIconFace").firstElementChild.getBoundingClientRect().width;
              Lt.push({
                box: rt,
                width: rt.firstElementChild.getBoundingClientRect().width / kt,
                room: tt.clientWidth - Nt - Bt - gt - 1
              })
            }
            let Yt = Math.max(Math.min(1, Nx.c.minText / St), Math.min(1, ...Lt.map((tt => tt.room / tt.width))));
            const Dt = (0, Sx.d)() ? 1 : 4 / 3,
              dt = Lt.every((tt => tt.room / tt.width * Dt >= Yt));
            tt.dataset.iconWords = dt ? "shown" : "none", dt || (Yt = 1), Math.abs(Yt - kt) > .001 && (kt = Yt, tt.style.setProperty("--pauseMenuIconWordScale", String(kt)));
            for (const tt of Lt) {
              const rt = tt.width * kt - tt.room,
                Bt = dt && rt > .5;
              tt.box.toggleAttribute("data-scrolls", Bt), Bt && tt.box.style.setProperty("--pauseMenuIconWordShift", `${rt}px`)
            }
          })),
          gt = () => {
            St.disconnect(), St.observe(tt);
            for (const rt of tt.querySelectorAll(".PauseMenuIconFace > :first-child")) St.observe(rt)
          };
        gt();
        const Lt = new MutationObserver(gt);
        return Lt.observe(tt, {
          childList: !0,
          characterData: !0,
          subtree: !0
        }), document.fonts.addEventListener("loadingdone", gt), () => {
          St.disconnect(), Lt.disconnect(), document.fonts.removeEventListener("loadingdone", gt), delete tt.dataset.iconWords, tt.style.removeProperty("--pauseMenuIconWordScale")
        }
      }), [rt, Bt]), (0, KB.jsx)("div", {
        ref: Nt,
        className: Qk()("PauseMenuIconRow", {
          PauseMenuIconRowLabelled: rt
        }),
        children: St
      })
    }

    function Yx(tt) {
      let {
        action: rt
      } = tt;
      const {
        isTouchScreen: Bt
      } = (0, Ut.j)(["isTouchScreen"]), kt = (0, ht.x)();
      return Bt && !kt ? null : (0, KB.jsx)(rg.c, {
        className: "PauseMenuKey",
        noaAction: rt,
        padHidesKey: !0
      })
    }

    function Dx(tt) {
      let {
        page: rt,
        icon: Bt,
        Button: kt = xB.g,
        className: St,
        title: Nt,
        analyticsClick: gt,
        padDefaultFocus: Lt,
        children: Yt
      } = tt;
      return (0, KB.jsx)(kt, {
        className: St,
        title: Nt,
        analyticsClick: gt,
        padDefaultFocus: Lt,
        padKey: `pauseMenu-${rt}`,
        touchPressOn: "pointerup",
        onClick: () => {
          Mt.g.openPage(rt)
        },
        children: (0, KB.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, KB.jsx)(nB.b, {
            name: Bt
          }), Yt]
        })
      })
    }

    function dx(tt) {
      let {
        page: rt,
        labelled: Bt = !1,
        ...kt
      } = tt;
      return Bt ? (0, KB.jsxs)(Dx, {
        page: rt,
        icon: kt.icon,
        className: kt.className,
        title: kt.name,
        analyticsClick: kt.analyticsClick,
        children: [kt.name && (0, KB.jsx)("span", {
          className: "PauseMenuIconName",
          children: kt.name
        }), kt.children, kt.badges]
      }) : (0, KB.jsx)(gx, {
        ...kt,
        padKey: `pauseMenu-${rt}`,
        onClick: () => {
          Mt.g.openPage(rt)
        }
      })
    }

    function xx() {
      const {
        t: tt
      } = (0, Dt.B)(), rt = tx();
      return rt.shown ? (0, KB.jsxs)(Dx, {
        page: ft.j.COSMETIC_SHOP,
        icon: "store",
        Button: xB.H,
        children: [tt("store:title"), (0, KB.jsx)(rx, {
          badge: rt.badge
        })]
      }) : null
    }

    function nx(tt) {
      let {
        inGame: rt
      } = tt;
      const {
        t: Bt
      } = (0, Dt.B)();
      return (0, SL.m)() ? (0, KB.jsx)(dx, {
        page: ft.j.SEASON_PASS,
        icon: "ticket-perforated",
        name: Bt("seasonPass:title"),
        shortName: Bt("seasonPass:titleShort"),
        className: Qk()({
          PauseMenuChristmasButton: !rt && (0, zd.b)().theme
        }),
        labelled: !rt
      }) : null
    }

    function Ux() {
      const tt = (0, Bx.s)().length > 0;
      return (0, KB.jsx)(Gd, {
        canInvite: tt
      })
    }

    function Mx(tt) {
      let {
        inGame: rt,
        keyBadge: Bt
      } = tt;
      const {
        t: kt
      } = (0, Dt.B)(), St = !!(0, Lt.n)("canCustomiseChar");
      return rt && !St ? null : (0, KB.jsxs)(Dx, {
        page: ft.j.CUSTOMISATION,
        icon: "shirt",
        children: [kt("general:customize"), Bt && (0, KB.jsx)(Yx, {
          action: "OpenCharacterCustomization"
        })]
      })
    }

    function ix() {
      const {
        t: tt
      } = (0, Dt.B)();
      return (0, kx.d)() ? (0, KB.jsx)(gx, {
        icon: Bx.k.icon,
        name: tt("general:lobby"),
        padKey: `pauseMenu-${ft.j.LOBBY_LEADERBOARD}`,
        onClick: Bx.k.open
      }) : null
    }

    function Wx() {
      const {
        t: tt
      } = (0, Dt.B)(), rt = (0, Bx.t)();
      return null === rt ? null : (0, KB.jsx)(gx, {
        icon: Bx.l.icon,
        name: tt("general:tasksAndLeaderboards"),
        shortName: tt("tasks" === rt ? "general:tasks" : "general:leaderboardShort"),
        padKey: "pauseMenu-tasks",
        onClick: Bx.l.open
      })
    }

    function fx() {
      const {
        t: tt
      } = (0, Dt.B)(), rt = (0, Bx.p)();
      return rt ? (0, KB.jsx)(gx, {
        icon: rt.icon,
        name: tt("general:codeEditor"),
        padKey: "pauseMenu-codeEditor",
        onClick: rt.open
      }) : null
    }
    var Kx = Bt(4729),
      Zx = Bt(39419);

    function Xx(tt) {
      let {
        show: rt,
        open: Bt
      } = tt;
      const {
        t: kt
      } = (0, Dt.B)(), {
        gameState: St
      } = (0, Ut.j)(["gameState"]), Nt = "inGame" === St, gt = Pd && (0, KB.jsx)(dx, {
        page: ft.x,
        icon: "trophy",
        labelled: !Nt,
        children: (0, KB.jsx)(Pd.Label, {
          nameClassName: "PauseMenuIconName",
          short: Nt
        })
      }), Lt = Bt && gt && Pd && (0, KB.jsx)(Pd.Shown, {
        children: gt
      });
      return (0, KB.jsxs)("div", {
        className: Qk()("PauseMenuScroll", {
          PauseMenuHub: !Nt
        }),
        style: rt ? void 0 : {
          display: "none"
        },
        children: [!Nt && (0, KB.jsx)(Hd, {}), (0, KB.jsxs)("div", {
          className: "PauseMenu",
          children: [(0, KB.jsxs)("div", {
            className: "PauseMenuMain",
            children: [(0, KB.jsxs)("div", {
              className: "PauseMenuHeader",
              children: [(0, KB.jsxs)("div", {
                className: "PauseMenuHeaderLogo",
                children: [(0, KB.jsx)(UB.c, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), Nt && Bt && (0, KB.jsx)(Ux, {})]
            }), Nt && (0, KB.jsx)(xB.l, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: () => {
                Mt.g.close(), (0, Or.z)(Or.d), GS.g.Fx(cd.d)
              },
              children: (0, KB.jsxs)("span", {
                className: "PauseMenuButtonLabel",
                children: [(0, KB.jsx)(nB.b, {
                  name: "play"
                }), kt("general:resume")]
              })
            }), Bt && (0, KB.jsx)(xx, {}), (0, KB.jsxs)(Dx, {
              page: ft.j.SETTINGS,
              icon: "gear",
              className: "PauseMenuSettings",
              padDefaultFocus: !Nt,
              children: [kt("general:settings"), Bt && (0, KB.jsx)(Yx, {
                action: "OpenSettingsPage"
              })]
            }), Nt && (0, KB.jsx)(bd.b, {
              className: "PauseMenuLeave",
              labelClassName: "PauseMenuButtonLabel"
            }), !Nt && (0, KB.jsx)(od, {}), !Nt && (0, KB.jsx)(ld, {}), (0, KB.jsxs)(Lx, {
              labelled: !Nt,
              open: Bt,
              children: [!Nt && Lt, Nt && Yt.featureFlags.useSocialFeatures && (0, KB.jsx)(dx, {
                page: ft.j.SOCIAL,
                icon: "user-group",
                name: kt("socialBar:social"),
                analyticsClick: {
                  id: "social.open_menu",
                  value: "menu_tab"
                },
                badges: Bt && (0, KB.jsx)(Kx.c, {})
              }), Bt && (0, KB.jsx)(nx, {
                inGame: Nt
              }), Nt && Lt, !Nt && (0, KB.jsx)(ed, {}), (0, KB.jsx)(ix, {}), Nt && (0, KB.jsx)(Wx, {}), Nt && (0, KB.jsx)(fx, {})]
            })]
          }), (0, KB.jsxs)("div", {
            className: "PauseMenuPlayer",
            children: [rt && (0, KB.jsx)(Jd, {}), (0, KB.jsx)(Mx, {
              inGame: Nt,
              keyBadge: Bt
            })]
          })]
        })]
      })
    }
    const Qx = (0, kt.memo)((function(tt) {
      let {
        open: rt,
        show: Bt
      } = tt;
      return (0, Zx.c)(rt, {
        idleOnly: !0
      }) ? (0, KB.jsx)(Xx, {
        show: Bt,
        open: rt
      }) : null
    }));
    Bt(4862);
    var wx = Bt(5153),
      hx = Bt(2016),
      Ox = Bt(4292),
      jx = Bt(4891),
      Px = Bt(1908),
      cx = Bt(5045),
      bx = Bt(4893),
      mx = Bt(5208),
      yx = Bt(3256),
      Fx = Bt(5480),
      px = Bt(3250),
      ax = Bt(3094),
      sx = Bt(7402),
      Cx = Bt(4913);
    const Vx = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function Tx(tt, rt) {
      const [St] = (0, kt.useState)(ax.k), [Nt, gt] = (0, kt.useState)(!1);
      St && rt && !Nt && gt(!0),
        function(tt) {
          const rt = (0, ht.x)(),
            St = tt && !rt;
          (0, kt.useEffect)((() => {
            if (!St) return;
            let tt = null,
              rt = null,
              kt = null;
            const Nt = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, Cx.getBillingClient)().purchaseUnderWay,
              gt = () => {
                var Bt;
                null === (Bt = kt) || void 0 === Bt || Bt(), kt = null, null !== tt && (clearTimeout(tt), tt = null), null !== rt && (clearTimeout(rt), rt = null)
              },
              Lt = () => {
                (0, sx.q)(!1), (0, sx.m)(!1), gt(), tt = setTimeout((() => {
                  tt = null, kt = (0, dd.c)((() => {
                    kt = null, Nt() ? Lt() : ((0, sx.q)(!0), rt = setTimeout((() => {
                      rt = null, kt = (0, dd.c)((() => {
                        kt = null, Nt() ? Lt() : (0, sx.m)(!0)
                      }))
                    }), 3e3), Promise.resolve().then((() => Bt(7393))).then((tt => {
                      tt.startBackgroundGameSetup()
                    }), (tt => {
                      console.warn("Background game setup: its chunk failed to load", tt)
                    })))
                  }))
                }), 2e3)
              };
            for (const Bt of Vx) window.addEventListener(Bt, Lt, {
              capture: !0,
              passive: !0
            });
            return Lt(), () => {
              for (const tt of Vx) window.removeEventListener(tt, Lt, {
                capture: !0
              });
              gt(), (0, sx.q)(!1), (0, sx.m)(!1)
            }
          }), [St])
        }(St && Nt && tt)
    }
    var ux = Bt(3188),
      Jx = Bt(5431),
      Ax = Bt(5448),
      qx = Bt(5471),
      zx = Bt(5475);

    function lx(tt) {
      let {
        giftRecipient: rt,
        selfName: Bt,
        inputRef: kt,
        pickerRef: St
      } = tt;
      const {
        t: Nt
      } = (0, Dt.B)(), gt = (0, zx.h)(), {
        suggestions: Lt,
        loaded: Yt
      } = (0, zx.i)({
        selfName: Bt,
        max: gt ? void 0 : 0
      }), {
        query: dt,
        via: xt,
        recipient: nt,
        recipientCosmetics: Ut
      } = rt, Mt = dt.trim().toLowerCase(), it = "search" !== xt && Mt ? Lt.find((tt => tt.name.toLowerCase() === Mt)) : void 0, Wt = "" !== Mt && !it, {
        showPicker: ft,
        showChooseFriendLink: Kt,
        typeNameInstead: Zt,
        chooseFriendInstead: Xt
      } = (0, zx.f)({
        pickerOn: gt,
        suggestions: Lt,
        loaded: Yt,
        typedName: Wt,
        friendChosen: void 0 !== it,
        inputRef: kt
      }), Qt = (0, KB.jsx)(Ax.b, {
        className: "CosmeticShopGiftRecipientInput",
        placeholderText: Nt("socialBar:enterPlayerName"),
        giftRecipient: rt,
        inputRef: kt,
        text: dt
      });
      return gt ? ft ? (0, KB.jsx)(qx.e, {
        className: "CosmeticShopGiftPicker",
        handleRef: St,
        suggestions: Lt,
        loaded: Yt,
        chosenName: null !== (wt = null === it || void 0 === it ? void 0 : it.name) && void 0 !== wt ? wt : null,
        chosenCosmetics: it ? Ut : null,
        pending: void 0 !== it && "pending" === nt.status,
        onChoose: tt => {
          "gift" !== (0, yx.p)(dt) && (0, Ct.reportAnalyticsClick)({
            id: "store.mode",
            value: "gift"
          }), rt.choose(tt.name, tt.kind)
        },
        onTypeNameInstead: Zt
      }) : (0, KB.jsxs)("div", {
        className: "CosmeticShopGiftNameColumn",
        children: [Qt, Kt && (0, KB.jsx)(qx.c, {
          onClick: () => {
            Xt(), Wt && rt.clear()
          }
        })]
      }) : Qt;
      var wt
    }
    var ox = Bt(5412),
      ex = Bt(5162),
      Hx = Bt(2020),
      vx = Bt(6677),
      Ix = Bt(6208),
      Gx = Bt(5828);

    function Rx(tt) {
      let {
        wearer: rt
      } = tt;
      return (0, KB.jsx)(Gx.e, {
        className: "HyperRankShowcase",
        wearer: rt,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var Ex = Bt(5391),
      tn = Bt(3199);
    const rn = Bt.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function Bn() {
      (0, tn.i)(rn, {
        lowPriority: !1
      })
    }

    function kn() {
      const {
        t: tt
      } = (0, Dt.B)(), [rt, Bt] = (0, kt.useState)("starting"), St = (0, kt.useRef)(null), Nt = (0, Ek.d)(), gt = (0, kt.useRef)(null), Lt = (0, kt.useCallback)((() => {
        const tt = St.current;
        null !== tt.error && tt.load();
        const rt = tt.play();
        gt.current = rt, rt.catch((tt => {
          (0, vx.c)("Failed to play Super Rank video", tt), Nt.current && gt.current === rt && Bt("failed")
        }))
      }), [Nt]);
      return (0, kt.useEffect)((() => {
        const tt = St.current;
        let rt;

        function Bt() {
          clearTimeout(rt), rt = setTimeout(Lt, 3e3)
        }
        return Lt(), tt.addEventListener("ended", Bt), () => {
          clearTimeout(rt), tt.removeEventListener("ended", Bt)
        }
      }), [Lt]), (0, KB.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, KB.jsx)("video", {
          ref: St,
          src: `${gr.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: rn,
          muted: !0,
          playsInline: !0,
          controls: "playing" === rt,
          onPlaying: () => {
            Bt("playing")
          },
          onError: () => {
            Bt("failed")
          }
        }), ("failed" === rt || "loading" === rt) && (0, KB.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, KB.jsx)(xB.g, {
            ariaLabel: tt("general:play"),
            loading: "loading" === rt,
            onClick: () => {
              Bt("loading"), Lt()
            },
            touchPressOn: "pointerup",
            children: (0, KB.jsx)(nB.b, {
              name: "play"
            })
          })
        })]
      })
    }

    function Sn(tt) {
      let {
        tierId: rt,
        wearer: Bt,
        onBack: kt,
        cta: St,
        recipient: Nt,
        afterCta: gt
      } = tt;
      const {
        t: Lt
      } = (0, Dt.B)(), Yt = "hyper" === (0, TB.q)(rt).look;
      return (0, KB.jsxs)("div", {
        className: Qk()("StoreSuperRankDetail", {
          StoreHyperRankDetail: Yt
        }),
        children: [(0, KB.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, KB.jsx)(xB.e, {
            className: "StoreDetailBackButton",
            onClick: kt,
            padBack: !0,
            showPress: !0,
            children: Lt("general:back")
          }), (0, KB.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, KB.jsx)(TB.i, {
              tierId: rt
            })
          }), Nt]
        }), (0, KB.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [Yt && (0, KB.jsx)(Rx, {
            wearer: Bt
          }), !Yt && (0, KB.jsx)(kn, {}), (0, KB.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [Yt && (0, KB.jsx)(Ex.e, {}), !Yt && (0, KB.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, KB.jsx)(Ix.d, {
                tierId: rt
              })
            }), (0, KB.jsxs)("div", {
              className: "StoreTileActions",
              children: [St, gt]
            })]
          })]
        })]
      })
    }
    const Nn = (0, kt.createContext)(!1);
    var gn = Bt(5170);

    function Ln() {
      const {
        t: tt
      } = (0, Dt.B)();
      return (0, KB.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, KB.jsxs)("li", {
          children: [(0, KB.jsx)(nB.b, {
            name: "check"
          }), (0, KB.jsx)(ox.c, {
            text: tt("store:colourfulNames")
          })]
        }), (0, KB.jsxs)("li", {
          children: [(0, KB.jsx)(nB.b, {
            name: "check"
          }), tt("store:perkCapes")]
        }), (0, KB.jsxs)("li", {
          children: [(0, KB.jsx)(nB.b, {
            name: "check"
          }), tt("store:perkNoAdverts")]
        }), (0, KB.jsxs)("li", {
          children: [(0, KB.jsx)(nB.b, {
            name: "check"
          }), tt("store:perkFriends", {
            count: (0, AB.e)(["super"])
          })]
        })]
      })
    }

    function Yn(tt, rt) {
      return 1 === rt ? tt("store:oneDayLeft") : tt("store:daysLeft", {
        days: rt
      })
    }

    function Dn(tt) {
      let {
        daysLeft: rt,
        totalDays: Bt,
        urgent: kt
      } = tt;
      const {
        t: St
      } = (0, Dt.B)(), Nt = Bt > 0 ? Math.min(1, Math.max(.03, rt / Bt)) : 1;
      return (0, KB.jsxs)("div", {
        className: Qk()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: kt
        }),
        children: [(0, KB.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: Yn(St, rt)
        }), (0, KB.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, KB.jsx)("i", {
            style: {
              width: 100 * Nt + "%"
            }
          })
        })]
      })
    }

    function dn(tt) {
      var rt;
      let {
        state: Bt,
        urgent: St,
        daysLeft: Nt,
        totalDays: gt,
        recipientHasSuperRank: Lt,
        busy: Yt,
        highlight: dt,
        onOpen: xt,
        onAct: nt,
        onNeedRecipient: Ut,
        wearer: Mt,
        live: it,
        portrait: Wt,
        half: ft = !1
      } = tt;
      const {
        t: Kt
      } = (0, Dt.B)(), Zt = Date.now(), Xt = (0, TB.u)(Zt), Qt = "hyper" === Xt.look, wt = Qt ? void 0 : Bn, ht = (0, ox.l)(Bt), Ot = (0, TB.w)(Zt), {
        days: jt
      } = Ot.product, Pt = Kt("store:recipientHasSuperRank", {
        giftDays: jt
      }), ct = null === (rt = fk("subscribed" === Bt)) || void 0 === rt ? void 0 : rt.text, bt = Qt && !ht && "subscribed" !== Bt && "pending" !== Bt && (0, dk.subscriptionsSold)(), [mt, yt] = (0, kt.useState)(!0), [Ft, pt] = (0, kt.useState)(!1), st = (0, kt.useContext)(Nn), Ct = (0, kt.useRef)(null);
      return (0, gn.b)(Ct), (0, KB.jsx)(hk.d, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: Qk()("StoreTile StoreSuperRankTile", {
          StoreTileGift: ht,
          BoxLiftByOffset: ht,
          StoreSuperRankTileUrgent: "recharge" === Bt && St,
          StoreSuperRankTileWithChip: Lt,
          StoreSuperRankTileGiftReady: "gift" === Bt,
          StoreHyperRankTile: Qt,
          StoreHyperRankTileHalf: ft,
          StoreHyperRankTileWeekly: bt && Ft
        }),
        ...(0, ox.j)(Kt(Xt.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: wt,
        onFocus: wt,
        onClick: xt,
        children: (0, KB.jsxs)("div", {
          className: "StoreTileClip",
          children: [Qt && (0, KB.jsx)(Gx.e, {
            className: "StoreHyperRankTileStage",
            wearer: Mt,
            active: it && !st,
            turnable: !0
          }), !Qt && (0, KB.jsx)("div", {
            className: "StoreSuperRankArt",
            style: {
              backgroundImage: `url(${Xt.artUrl})`
            }
          }), ht && (0, KB.jsx)("div", {
            className: "StoreGiftRibbon"
          }), (0, KB.jsxs)("div", {
            className: "StoreTileContent",
            children: [Lt && (0, KB.jsx)("span", {
              className: "StoreChip StoreChipGift",
              title: Pt,
              children: Pt
            }), (0, KB.jsx)("div", {
              ref: Ct,
              className: "StoreTileTitle StoreSuperRankTitle",
              children: (0, KB.jsx)(TB.i, {
                tierId: (0, uB.i)(Zt).id
              })
            }), ht && (0, KB.jsx)("div", {
              className: "StoreTilePitch",
              children: Kt("store:giftPitch", {
                days: jt
              })
            }), "recharge" === Bt && (0, KB.jsx)(Dn, {
              daysLeft: Nt,
              totalDays: gt,
              urgent: St
            }), ct && (0, KB.jsx)("div", {
              className: "StoreSuperRankMeterArea",
              children: (0, KB.jsx)("span", {
                className: "StoreSuperRankDaysLeft",
                children: ct
              })
            }), Qt && (0, KB.jsx)(Ex.f, {
              portrait: Wt,
              summary: ft
            }), !Qt && (0, KB.jsx)(Ln, {}), (0, KB.jsxs)("div", {
              className: "StoreTileActions",
              children: [bt && (0, KB.jsx)(Zk.c, {
                onOfferedChange: yt,
                onWeeklyShownChange: pt
              }), (0, Hx.g)(Ot.product.tierId, Zt) && (0, KB.jsx)(ox.g, {
                state: Bt,
                item: "superRank",
                price: Ot.price,
                busy: Yt,
                highlight: dt,
                quiet: bt && mt,
                onAct: nt,
                onNeedRecipient: Ut
              }), "needsRecipient" === Bt && (0, KB.jsx)("span", {
                className: "StoreTileNote StoreTileNoteGift",
                children: Kt("store:pickRecipientFirst")
              }), "recharge" === Bt && St && (0, KB.jsx)("span", {
                className: "StoreTileNote StoreSuperRankEnding",
                children: 1 === Nt ? Kt("store:endsInOneDay") : Kt("store:endsInDays", {
                  days: Nt
                })
              })]
            })]
          })]
        })
      })
    }
    var xn = Bt(2014),
      nn = Bt(1324),
      Un = Bt(5304),
      Mn = Bt(1921),
      Wn = Bt(2018),
      fn = Bt(39432);

    function Kn(tt) {
      let {
        character: rt,
        drawn: Bt,
        onDrawn: St
      } = tt;
      const Nt = (0, kt.useRef)(null);
      if ((0, kt.useContext)(Nn)) return null;
      const gt = (0, fn.d)(rt);
      return (0, KB.jsx)("div", {
        className: Qk()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: Bt
        }),
        children: (0, KB.jsx)(Fd.e, {
          ref: Nt,
          framing: "store",
          turntableFromYaw: Bt ? gt.yaw : null,
          loadingCover: Bt,
          onReady: () => {
            var tt, Bt;
            null === (tt = Nt.current) || void 0 === tt || tt.setOrbit(gt), null === (Bt = Nt.current) || void 0 === Bt || Bt.setAllCosmetics(Wn.c[rt].cosmetics)
          },
          onDrawn: St
        })
      })
    }
    var Zn = Bt(5128),
      Xn = Bt(5130);
    const Qn = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      wn = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function hn(tt) {
      var rt;
      let {
        tile: Bt,
        seasonPass: St,
        canGoLive: Nt,
        live: gt,
        busy: Lt,
        highlight: Yt,
        onLiveStart: dt,
        onLiveEnd: xt,
        onOpen: nt,
        onAct: Ut,
        onNeedRecipient: Mt
      } = tt;
      const {
        t: it
      } = (0, Dt.B)(), {
        pack: Wt,
        state: ft
      } = Bt, Kt = hx.c[Wt], Zt = (0, hx.f)(Wt), Xt = (0, ux.j)(Wt), Qt = cx.g[Xt], wt = wn.has(Xt), {
        tier: ht
      } = Kt, Ot = (0, Xn.g)(Wt), jt = "legendary" === ht || "mythic" === ht || "ultra" === ht, Pt = (0, kt.useRef)(null);
      (0, Mn.e)(Pt, "epic" === ht || jt || wt);
      const [ct, bt] = (0, kt.useState)(!1);
      return !gt && ct && bt(!1), (0, KB.jsx)(hk.d, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: Pt,
        className: Qk()("StoreCharacterCard", Qn[ht], {
          StoreCharacterCardOwned: "owned" === ft || "recipientOwns" === ft,
          StoreCharacterCardGift: (0, ox.l)(ft),
          BoxLiftByOffset: (0, ox.l)(ft),
          StoreCharacterCardItem: void 0 === Zt
        }),
        onPointerMove: tt => {
          "mouse" !== tt.pointerType || 0 === tt.movementX && 0 === tt.movementY || !Nt || gt || void 0 === Zt || dt()
        },
        onPointerLeave: xt,
        children: (0, KB.jsxs)("div", {
          className: "StoreCharacterCardClip",
          children: [(0, KB.jsx)("div", {
            className: "StoreCharacterBackdrop",
            children: Qt && (0, KB.jsx)(Qt, {
              simple: !0
            })
          }), jt && (0, KB.jsx)("div", {
            className: "StoreCharacterRays"
          }), (0, KB.jsxs)(cB.LinkPreserveSearch, {
            className: "StoreCharacterLink",
            to: (0, xn.h)({
              kind: "pack",
              pack: Wt
            }, Date.now()),
            "data-store-item": Wt,
            onClick: tt => {
              (0, nn.c)(tt) && (tt.preventDefault(), nt())
            },
            children: [(0, KB.jsxs)("div", {
              className: "StoreCharacterStage",
              children: [(0, KB.jsx)("div", {
                className: "StoreCharacterHalo"
              }), (0, KB.jsx)("div", {
                className: Qk()("StoreCharacterFigure", {
                  StoreCharacterFigureCovered: ct
                }),
                style: {
                  backgroundImage: `url(${(0,ux.r)(Wt)})`
                }
              }), gt && void 0 !== Zt && (0, KB.jsx)(Kn, {
                character: Zt,
                drawn: ct,
                onDrawn: () => {
                  bt(!0)
                }
              })]
            }), (0, KB.jsx)("div", {
              className: "StoreCharacterName",
              children: null !== (rt = Kt.displayName) && void 0 !== rt ? rt : Wt
            }), (0, KB.jsxs)("div", {
              className: "StoreCharacterTierLine",
              children: [(0, KB.jsx)(Zn.e, {
                tier: ht
              }), Ot.length > 0 && (0, KB.jsx)("span", {
                className: Qk()("StoreCharacterAnimatedWords", {
                  StoreCharacterAnimatedWordsOwnLine: Ot.length > 1
                }),
                children: Ot.map((tt => {
                  let {
                    icon: rt,
                    label: Bt
                  } = tt;
                  return (0, KB.jsxs)("span", {
                    className: "StoreTierLabel StoreCharacterAnimated",
                    children: [(0, KB.jsx)(nB.b, {
                      name: rt,
                      className: "StoreCharacterAnimatedIcon"
                    }), Bt]
                  }, rt)
                }))
              }), null !== St && (0, Un.P)(St, Wt) && (0, KB.jsx)("span", {
                className: "StoreTierLabel StoreCharacterInSeasonPass",
                children: it("store:inBlockPass", {
                  emoji: St.emoji
                })
              })]
            })]
          }), (0, KB.jsx)("div", {
            className: "StoreCharacterScrim"
          }), wt && (0, KB.jsx)("span", {
            className: "StoreCharacterNew",
            children: (0, KB.jsx)(Ed, {})
          }), (0, KB.jsx)(Xn.b, {
            labels: Ot,
            iconOnly: !0,
            className: Qk()({
              PackAnimationBadgesBelowOwned: "owned" === ft
            })
          }), "owned" === ft && (0, KB.jsx)("span", {
            className: "StoreCharacterOwned",
            title: it("general:owned"),
            "aria-label": it("general:owned"),
            children: (0, KB.jsx)(nB.b, {
              name: "check"
            })
          }), (0, KB.jsx)("div", {
            className: "StoreCharacterPlate",
            children: (0, KB.jsx)(ox.g, {
              state: ft,
              item: Wt,
              price: (0, Ox.c)(Wt),
              busy: Lt,
              highlight: Yt,
              onAct: Ut,
              onNeedRecipient: Mt
            })
          })]
        })
      })
    }

    function On(tt) {
      let {
        tiles: rt,
        busy: Bt,
        highlightItem: St,
        onOpen: Nt,
        onAct: gt,
        onNeedRecipient: Lt,
        livePack: Yt,
        setLivePack: Dt
      } = tt;
      const [dt] = (0, kt.useState)(ax.k), xt = (0, SL.g)();
      return (0, KB.jsx)("div", {
        className: "StoreCharacterGrid",
        children: rt.map((tt => (0, KB.jsx)(hn, {
          tile: tt,
          seasonPass: xt,
          canGoLive: !dt,
          live: Yt === tt.pack,
          busy: Bt,
          highlight: St === tt.pack,
          onLiveStart: () => {
            Dt(tt.pack)
          },
          onLiveEnd: () => {
            Dt((rt => rt === tt.pack ? null : rt))
          },
          onOpen: () => {
            Nt(tt.pack)
          },
          onAct: () => {
            gt(tt.pack)
          },
          onNeedRecipient: Lt
        }, tt.pack)))
      })
    }
    const jn = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      Pn = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var cn = Bt(831);
    const bn = new URLSearchParams(window.location.search).has("storeFeatured"),
      mn = bn || "featured" === cn.d.store_featured_v1;
    var yn = Bt(39438),
      Fn = Bt(10338),
      pn = Bt(10344),
      an = Bt(10330),
      sn = Bt(4359);
    const Cn = [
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

    function Vn(tt) {
      let {
        count: rt,
        lit: Bt = rt
      } = tt;
      const kt = Cn[Math.min(rt, 10) - 1];
      let St = 0;
      return (0, KB.jsx)("div", {
        className: "MemberCoreCluster",
        style: {
          "--clusterRows": kt.length,
          "--clusterWidest": Math.max(...kt)
        },
        "aria-hidden": !0,
        children: kt.map(((tt, rt) => (0, KB.jsx)("div", {
          className: "MemberCoreClusterRow",
          children: Array.from({
            length: tt
          }, (() => {
            const tt = St++;
            return (0, KB.jsx)("img", {
              className: Qk()("MemberCoreClusterCore", {
                MemberCoreClusterCoreDim: tt >= Bt
              }),
              style: {
                "--coreIndex": tt
              },
              src: sn.e,
              alt: "",
              draggable: !1
            }, tt)
          }))
        }, rt)))
      })
    }

    function Tn() {
      return (0, KB.jsx)("div", {
        className: "StoreMemberCoresBurst",
        style: {
          "--burstDuration": "1200ms"
        },
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((tt, rt) => (0, KB.jsx)("span", {
          className: "StoreMemberCoresShard",
          style: {
            "--shardAngle": 45 * rt + 22.5 + "deg"
          }
        }, rt)))
      })
    }
    var un = Bt(10294);

    function Jn(tt) {
      let {
        cluster: rt,
        burstFrom: Bt = null,
        children: kt
      } = tt;
      return (0, KB.jsxs)("div", {
        className: "StoreMemberCoresArt",
        children: [(0, KB.jsxs)("div", {
          className: "StoreMemberCoresStage",
          children: [(0, KB.jsx)("div", {
            className: "StoreMemberCoresRays"
          }), null !== Bt && performance.now() - Bt < 1200 && (0, KB.jsx)(Tn, {}, Bt), (0, KB.jsx)("div", {
            className: "StoreMemberCoresSparks",
            "aria-hidden": !0,
            children: Array.from({
              length: 8
            }, ((tt, rt) => (0, KB.jsx)("span", {
              className: "StoreMemberCoresSpark"
            }, rt)))
          }), rt]
        }), (0, KB.jsx)("div", {
          className: "StoreMemberCoresCaption",
          children: kt
        })]
      })
    }

    function An(tt, rt) {
      return Bt => {
        let {
          game: kt,
          fewestCores: St
        } = Bt;
        return St <= tt && !rt.some((tt => {
          let {
            schematicId: rt
          } = tt;
          return rt === kt.schematicId
        }))
      }
    }

    function qn(tt) {
      let {
        games: rt,
        joinable: Bt
      } = tt;
      const {
        t: kt
      } = (0, Dt.B)();
      return 0 === rt.length ? null : (0, KB.jsxs)("div", {
        className: "StoreMemberCoresGames",
        children: [(0, KB.jsx)("div", {
          className: "StoreMemberCoresGamesTitle",
          children: kt("memberCores:storeGames")
        }), (0, KB.jsx)(un.b, {
          games: rt,
          layout: "card",
          joinable: Bt,
          analyticsValue: "game",
          onClick: Mt.d
        })]
      })
    }

    function zn(tt) {
      var rt, Bt;
      let {
        offer: {
          games: St,
          levels: Nt
        },
        active: gt,
        waiting: Lt,
        onSubscribed: Yt,
        onNoneSold: dt
      } = tt;
      const {
        t: xt
      } = (0, Dt.B)(), {
        plans: nt,
        loadFailed: Ut,
        retry: Mt,
        purchaseUnderWay: it,
        subscribeHeld: Wt,
        notice: ft,
        subscribePlan: Kt
      } = (0, pk.d)(OB.c), [Zt, Xt] = (0, kt.useState)(null), Qt = 0 === (null === nt || void 0 === nt ? void 0 : nt.length) && null === ft;
      (0, kt.useEffect)((() => {
        Qt && dt()
      }), [Qt, dt]);
      const wt = null !== (rt = null === (Bt = (0, Fn.k)(nt, Zt)) || void 0 === Bt ? void 0 : Bt.cores) && void 0 !== rt ? rt : Nt[0];
      return (0, KB.jsxs)(KB.Fragment, {
        children: [(0, KB.jsx)(Jn, {
          cluster: (0, KB.jsx)(Vn, {
            count: wt
          }, wt),
          children: (0, kk.K)(wt)
        }), (0, KB.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [Ut && (0, KB.jsx)(Fn.g, {
            retry: Mt
          }), !Ut && (0, KB.jsx)(Fn.c, {
            plans: Lt ? null : nt,
            loadingLevels: Nt,
            iM: {
              cores: Zt,
              set: Xt
            },
            actionLabel: tt => xt("payments:subscribe", {
              price: tt
            }),
            busy: it,
            paymentPending: Wt,
            notice: ft,
            analyticsClick: {
              id: "store.buy",
              value: "memberCores_card"
            },
            onChoose: tt => {
              Kt(tt, "memberCores").then((tt => {
                "completed" === (null === tt || void 0 === tt ? void 0 : tt.kind) && Yt()
              }))
            }
          })]
        }), (0, KB.jsx)(qn, {
          games: St,
          joinable: An(wt, gt)
        })]
      })
    }

    function en(tt) {
      var rt, Bt, St;
      let {
        games: Nt,
        mine: gt,
        subscription: Lt,
        awaitingCores: Yt,
        arrivedAt: dt,
        canJoin: xt
      } = tt;
      const {
        t: nt
      } = (0, Dt.B)(), Ut = (0, pk.h)(Lt), [it, Wt] = (0, kt.useState)(null), ft = null !== (rt = null === gt || void 0 === gt ? void 0 : gt.ownedCores) && void 0 !== rt ? rt : 0, Kt = null !== (Bt = null === gt || void 0 === gt ? void 0 : gt.freeCores) && void 0 !== Bt ? Bt : 0, Zt = ft > 0 && null !== it && it > ft && null !== Ut && void 0 !== Ut && Ut.levels.includes(it) ? it : null, Xt = null === Zt ? 0 : Zt - ft, Qt = null !== (St = null === gt || void 0 === gt ? void 0 : gt.active) && void 0 !== St ? St : [], wt = (0, KB.jsx)(qn, {
        games: Nt,
        joinable: An(Kt + Xt, Qt)
      }, "games");
      return (0, KB.jsxs)(KB.Fragment, {
        children: [(0, KB.jsxs)(Jn, {
          burstFrom: dt,
          cluster: (0, KB.jsx)(Vn, {
            count: null !== Zt && void 0 !== Zt ? Zt : Math.max(ft, 1),
            lit: Kt + Xt
          }, `${ft}/${Kt}/${Zt}`),
          children: [null !== Zt && (0, kk.K)(Zt), null === Zt && null !== gt && ft > 0 && (0, KB.jsx)(an.c, {
            mine: gt,
            amountClassName: "StoreMemberCoresFree"
          }), 0 === ft && Yt && nt("creatorPurchase:awaitingCores")]
        }), xt && wt, (0, KB.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [null !== Ut && (0, KB.jsx)(pn.b, {
            upgrading: Ut,
            quiet: xt,
            iM: {
              cores: it,
              set: Wt
            }
          }), (0, KB.jsx)(xB.j, {
            className: "StoreMemberCoresMine",
            to: sk.f,
            analyticsClick: {
              id: "store.member_cores",
              value: "mine"
            },
            onClick: Mt.d,
            children: nt("memberCores:title")
          })]
        }), !xt && wt]
      })
    }
    const Hn = (0, kt.memo)((function(tt) {
      var rt, Bt, St, gt;
      let {
        offer: Lt,
        onNoneSold: Yt
      } = tt;
      const {
        t: dt
      } = (0, Dt.B)(), xt = (0, kt.useRef)(null);
      (0, Mn.e)(xt);
      const {
        data: nt,
        failed: Ut
      } = (0, yk.h)(), Mt = function(tt) {
        const [rt, Bt] = (0, kt.useState)(null), St = (0, kt.useRef)(null);
        return (0, kt.useEffect)((() => {
          null === tt ? Bt(null) : null !== St.current && tt > St.current && Bt(performance.now()), St.current = tt
        }), [tt]), rt
      }(null === nt ? null : nt.ownedCores), it = (0, Sk.f)(Fk.l, !0), {
        userContext: Wt
      } = (0, Nt.e)(), ft = (0, kt.useRef)(Wt.whamm);
      ft.current = Wt.whamm;
      const [Kt, Zt] = (0, kt.useState)(void 0), Xt = Kt === Wt.whamm;
      (0, yn.b)({
        waiting: Xt,
        store: yk.b,
        data: nt,
        arrived: tt => {
          var rt;
          return (null !== (rt = null === tt || void 0 === tt ? void 0 : tt.ownedCores) && void 0 !== rt ? rt : 0) > 0
        },
        onArrived: () => {
          Zt(void 0)
        },
        onGaveUp: () => {
          Zt(void 0)
        }
      });
      const Qt = (null !== (rt = null === nt || void 0 === nt ? void 0 : nt.ownedCores) && void 0 !== rt ? rt : 0) > 0 || null !== it.subscription || Xt,
        wt = Lt.games.some(An(null !== (Bt = null === nt || void 0 === nt ? void 0 : nt.freeCores) && void 0 !== Bt ? Bt : 0, null !== (St = null === nt || void 0 === nt ? void 0 : nt.active) && void 0 !== St ? St : []));
      return (0, KB.jsxs)(hk.d, {
        ref: xt,
        level: 3,
        size: "medium",
        surface: "content",
        className: Qk()("StoreTile StoreMemberCoresTile", {
          StoreMemberCoresJoinFirst: wt
        }),
        "data-store-item": "memberCores",
        children: [(0, KB.jsxs)("ol", {
          className: "StoreMemberCoresSteps",
          children: [(0, KB.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, KB.jsx)(nB.b, {
              name: "gamepad"
            }), dt("memberCores:stepJoin")]
          }), (0, KB.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, KB.jsx)(nB.b, {
              name: "star"
            }), dt("memberCores:stepPerks")]
          })]
        }), !Qt && (0, KB.jsx)(zn, {
          offer: Lt,
          active: null !== (gt = null === nt || void 0 === nt ? void 0 : nt.active) && void 0 !== gt ? gt : [],
          waiting: !it.loaded && !it.loadFailed || null === nt && !Ut,
          onSubscribed: () => {
            Zt(ft.current), it.reload()
          },
          onNoneSold: Yt
        }), Qt && (0, KB.jsx)(en, {
          games: Lt.games,
          mine: nt,
          subscription: it,
          awaitingCores: Xt,
          arrivedAt: Mt,
          canJoin: wt
        })]
      })
    }));
    var vn = Bt(39443),
      In = Bt(4325),
      Gn = Bt(39447),
      Rn = Bt(4302),
      En = Bt(4318);

    function tU() {
      (0, En.h)(), lk()
    }

    function rU() {
      const {
        t: tt
      } = (0, Dt.B)();
      return (0, KB.jsxs)(hk.d, {
        level: 3,
        className: "GiftCardStoreTile",
        children: [(0, KB.jsxs)("div", {
          className: "GiftCardStoreTileCard",
          "aria-hidden": !0,
          children: [(0, KB.jsx)("img", {
            className: "GiftCardStoreTileCardArt",
            src: Gn.f,
            alt: "",
            draggable: !1
          }), (0, KB.jsx)(nB.b, {
            name: "gift",
            className: "GiftCardStoreTileBow"
          })]
        }), (0, KB.jsx)("div", {
          className: "GiftCardStoreTileText",
          children: tt("giftCard:subline")
        }), (0, KB.jsxs)("div", {
          className: "GiftCardStoreTileButtons",
          children: [(0, KB.jsxs)(xB.l, {
            className: "GiftCardStoreTileBuy",
            onClick: Rn.d,
            ariaLabel: tt("giftCard:storeTileBuyLabel"),
            children: [tt("general:buy"), " ", (0, KB.jsx)(nB.b, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, KB.jsx)(xB.X, {
            className: "GiftCardStoreTileRedeem",
            onClick: tU,
            children: tt("giftCardRedeem:redeem")
          })]
        })]
      })
    }
    var BU = Bt(3190);

    function kU() {
      const {
        t: tt
      } = (0, Dt.B)(), rt = (0, Tk.j)(), [Bt, St] = (0, kt.useState)(!1), Nt = (0, kt.useCallback)((() => {
        St(!0)
      }), []);
      return null === rt || Bt ? null : (0, KB.jsxs)(KB.Fragment, {
        children: [(0, KB.jsx)(vn.e, {
          title: tt("memberCores:planName")
        }), (0, KB.jsx)(Hn, {
          offer: rt,
          onNoneSold: Nt
        })]
      })
    }

    function SU(tt) {
      let {
        mountAtOnce: rt,
        children: Bt
      } = tt;
      const St = (0, kt.useRef)(null),
        [Nt, gt] = (0, kt.useState)(rt),
        Lt = (0, Cd.b)();
      return (0, kt.useLayoutEffect)((() => {
        const tt = St.current;
        tt && tt.getBoundingClientRect().top < tt.parentElement.getBoundingClientRect().bottom && gt(!0)
      }), []), Nt || Lt ? (0, KB.jsx)(KB.Fragment, {
        children: Bt
      }) : (0, KB.jsx)("div", {
        ref: St
      })
    }

    function NU(tt) {
      const [rt, Bt] = (0, kt.useState)(null), [St, Nt] = (0, kt.useState)(tt.hidden);
      St !== tt.hidden && (Nt(tt.hidden), tt.hidden || Bt(null));
      const gt = (0, Cd.b)(),
        Lt = (0, kt.useRef)(!1);
      return (gt || tt.mountAtOnce || tt.hidden) && (Lt.current = !0), Lt.current ? (0, KB.jsx)(Nn.Provider, {
        value: tt.hidden,
        children: (0, KB.jsx)(DU, {
          ...tt,
          livePack: rt,
          setLivePack: Bt
        })
      }) : (0, KB.jsx)(LU, {
        layout: tt.layout,
        portrait: tt.portrait,
        bundlesShown: null === tt.bundleGift || !(0, Yt.isMobileApp)(),
        dailyDrop: !!tt.dailyDropTile,
        dealBanner: tt.dealBanner ? tt.dealPackCount : 0
      })
    }

    function gU(tt) {
      let {
        count: rt,
        className: Bt
      } = tt;
      return (0, KB.jsx)(KB.Fragment, {
        children: Array.from({
          length: rt
        }, ((tt, rt) => (0, KB.jsx)("div", {
          className: Qk()("StoreSkeletonBlock", Bt)
        }, rt)))
      })
    }

    function LU(tt) {
      let {
        layout: rt,
        portrait: Bt,
        bundlesShown: kt,
        dailyDrop: St,
        dealBanner: Nt
      } = tt;
      const {
        t: gt
      } = (0, Dt.B)(), {
        packTiles: Lt,
        featuredTiles: Yt,
        otherCharacterTiles: dt,
        featuredBand: xt,
        rankHalf: nt
      } = YU(rt, Bt), Ut = kt ? (0, BU.b)().length : 0, Mt = null !== rt.superRank && (0, KB.jsx)("div", {
        className: Qk()("StoreSkeletonBlock StoreSkeletonRank", {
          StoreSkeletonHyperRank: "hyper" === (0, TB.u)(Date.now()).look,
          StoreSkeletonRankHalf: nt
        })
      }), it = (0, KB.jsx)(gU, {
        count: Nt > 0 ? 1 : 0,
        className: Qk()("StoreSkeletonDeal", {
          StoreSkeletonDealTwo: Nt > 1
        })
      }), Wt = (0, KB.jsx)(gU, {
        count: Ut,
        className: "StoreSkeletonBundle"
      });
      return (0, KB.jsxs)(KB.Fragment, {
        children: [(Ut > 0 || St || Nt > 0) && (0, KB.jsxs)("div", {
          className: "PremiumCurrencyBundles StoreSuperGems",
          "aria-busy": "true",
          children: [!St && it, (Ut > 0 || St) && (0, KB.jsxs)("div", {
            className: Qk()("PremiumCurrencyBundleGrid", {
              PremiumCurrencyBundleGridTileOnly: 0 === Ut
            }),
            children: [St && (0, KB.jsx)(gU, {
              count: 1,
              className: "StoreSkeletonBundle"
            }), St && Nt > 0 && (0, KB.jsx)("div", {
              className: "PremiumCurrencyBundleGridAfterTile",
              children: it
            }), Ut > 0 && (0, KB.jsx)("div", {
              className: "PremiumCurrencyBundleGridBundles",
              children: Wt
            })]
          })]
        }), Mt && !nt && (0, KB.jsxs)(KB.Fragment, {
          children: [(0, KB.jsx)(vn.e, {
            title: gt("store:rank")
          }), Mt]
        }), xt && (0, KB.jsxs)(KB.Fragment, {
          children: [(0, KB.jsx)(vn.e, {
            title: gt("store:featured")
          }), (0, KB.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, KB.jsxs)("div", {
              className: Qk()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: nt
              }),
              style: {
                "--featuredCount": Yt.length
              },
              children: [nt && Mt, (0, KB.jsx)("div", {
                className: "StoreCharacterGrid",
                children: (0, KB.jsx)(gU, {
                  count: Yt.length,
                  className: "StoreSkeletonCard"
                })
              })]
            })
          })]
        }), Lt.length > 0 && (0, KB.jsxs)(KB.Fragment, {
          children: [(0, KB.jsx)(vn.e, {
            title: gt("store:bundles")
          }), (0, KB.jsx)("div", {
            className: "StorePackGrid",
            children: (0, KB.jsx)(gU, {
              count: Lt.length,
              className: "StoreSkeletonCard"
            })
          })]
        }), (0, KB.jsx)(vn.e, {
          title: gt("store:characters")
        }), (0, KB.jsx)("div", {
          className: "StoreCharacterGrid",
          children: (0, KB.jsx)(gU, {
            count: dt.length,
            className: "StoreSkeletonCard"
          })
        })]
      })
    }

    function YU(tt, rt) {
      const Bt = tt.packs.filter((tt => void 0 === (0, hx.f)(tt.pack) && !(0, hx.j)(tt.pack))),
        kt = tt.packs.filter((tt => void 0 !== (0, hx.f)(tt.pack))),
        St = tt.packs.filter((tt => (0, hx.j)(tt.pack))),
        {
          featured: Nt,
          rest: gt
        } = mn ? function(tt, rt) {
          const Bt = new Map(tt.map((tt => [tt.pack, tt]))),
            kt = tt => tt.flatMap((tt => {
              const rt = Bt.get(tt);
              return rt ? [rt] : []
            })),
            St = kt(jn),
            Nt = rt ? St.slice(0, St.length - St.length % 2) : St,
            gt = new Set([...jn, ...Pn]),
            Lt = tt.filter((tt => !gt.has(tt.pack)));
          return {
            featured: Nt,
            rest: [...St.slice(Nt.length), ...kt(Pn), ...Lt]
          }
        }(kt, rt) : {
          featured: [],
          rest: kt
        },
        Lt = Nt.length > 0;
      return {
        packTiles: Bt,
        itemTiles: St,
        featuredTiles: Nt,
        otherCharacterTiles: gt,
        featuredBand: Lt,
        rankHalf: Lt && null !== tt.superRank && "hyper" === (0, TB.u)(Date.now()).look
      }
    }
    const DU = (0, kt.memo)(dU, ((tt, rt) => rt.hidden));

    function dU(tt) {
      let {
        layout: rt,
        livePack: Bt,
        setLivePack: St,
        mountAtOnce: Nt,
        bundleGift: gt,
        superRankTotalDays: Lt,
        busy: Yt,
        highlightItem: dt,
        onOpen: xt,
        onAct: nt,
        onNeedRecipient: Ut,
        dailyDropTile: Mt,
        dealBanner: it,
        rankWearer: Wt,
        portrait: ft,
        memberCoresShown: Kt
      } = tt;
      const {
        t: Zt
      } = (0, Dt.B)(), Xt = (0, In.m)(), {
        packTiles: Qt,
        itemTiles: wt,
        featuredTiles: ht,
        otherCharacterTiles: Ot,
        featuredBand: jt,
        rankHalf: Pt
      } = YU(rt, ft);
      (0, kt.useEffect)((() => {
        !bn && (0, cn.k)("store_featured_v1") && (0, cn.l)("store_featured_v1")
      }), []);
      const ct = null === Bt,
        bt = null !== rt.superRank && (0, KB.jsx)(dn, {
          state: rt.superRank.state,
          urgent: rt.superRank.urgent,
          daysLeft: rt.superRankDaysLeft,
          totalDays: Lt,
          recipientHasSuperRank: rt.recipientHasSuperRank,
          wearer: Wt,
          live: ct,
          portrait: ft,
          half: Pt,
          busy: Yt,
          highlight: "superRank" === dt,
          onOpen: () => {
            xt("superRank")
          },
          onAct: () => {
            nt("superRank")
          },
          onNeedRecipient: Ut
        });
      return (0, KB.jsxs)(KB.Fragment, {
        children: [(0, KB.jsx)(ex.e, {
          className: "StoreSuperGems",
          gift: gt,
          highlightSku: dt,
          leadingTile: Mt,
          afterLeadingTile: it
        }), bt && !Pt && (0, KB.jsxs)(KB.Fragment, {
          children: [(0, KB.jsx)(vn.e, {
            title: Zt("store:rank")
          }), bt]
        }), jt && (0, KB.jsxs)(KB.Fragment, {
          children: [(0, KB.jsx)(vn.e, {
            title: Zt("store:featured")
          }), (0, KB.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, KB.jsxs)("div", {
              className: Qk()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: Pt
              }),
              style: {
                "--featuredCount": ht.length
              },
              children: [Pt && bt, (0, KB.jsx)(On, {
                tiles: ht,
                busy: Yt,
                highlightItem: dt,
                onOpen: xt,
                onAct: nt,
                onNeedRecipient: Ut,
                livePack: Bt,
                setLivePack: St
              })]
            })
          })]
        }), (0, KB.jsxs)(SU, {
          mountAtOnce: Nt,
          children: [Qt.length > 0 && (0, KB.jsxs)(KB.Fragment, {
            children: [(0, KB.jsx)(vn.e, {
              title: Zt("store:bundles")
            }), (0, KB.jsx)("div", {
              className: "StorePackGrid",
              children: Qt.map((tt => (0, KB.jsx)(ox.b, {
                pack: tt.pack,
                state: tt.state,
                busy: Yt,
                onOpen: () => {
                  xt(tt.pack)
                },
                onAct: () => {
                  nt(tt.pack)
                },
                onNeedRecipient: Ut
              }, tt.pack)))
            })]
          }), (0, KB.jsxs)(SU, {
            mountAtOnce: Nt,
            children: [(0, KB.jsx)(vn.e, {
              title: Zt("store:characters")
            }), (0, KB.jsx)(On, {
              tiles: Ot,
              busy: Yt,
              highlightItem: dt,
              onOpen: xt,
              onAct: nt,
              onNeedRecipient: Ut,
              livePack: Bt,
              setLivePack: St
            }), wt.length > 0 && (0, KB.jsxs)(KB.Fragment, {
              children: [(0, KB.jsx)(vn.e, {
                title: Zt("store:premiumItems")
              }), (0, KB.jsx)(On, {
                tiles: wt,
                busy: Yt,
                highlightItem: dt,
                onOpen: xt,
                onAct: nt,
                onNeedRecipient: Ut,
                livePack: Bt,
                setLivePack: St
              })]
            }), Xt && (0, KB.jsxs)(KB.Fragment, {
              children: [(0, KB.jsx)(vn.e, {
                title: Zt("giftCard:storeTileTitle")
              }), (0, KB.jsx)(rU, {})]
            }), Kt && (0, KB.jsx)(kU, {})]
          })]
        })]
      })
    }
    var xU = Bt(38977),
      nU = Bt(4310);

    function UU(tt) {
      let {
        giftName: rt,
        onChooseRecipient: Bt
      } = tt;
      const {
        t: kt
      } = (0, Dt.B)();
      return rt ? (0, KB.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: kt("store:giftFor", {
          name: rt
        }),
        children: [yx.c, " ", kt("store:giftFor", {
          name: rt
        })]
      }) : (0, KB.jsxs)("div", {
        ...(0, xB.jb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: Bt,
        children: [yx.c, " ", kt("store:chooseRecipient")]
      })
    }

    function MU(tt) {
      return (0, uB.c)(Date.now()) ? (0, KB.jsx)(WU, {
        ...tt
      }) : (0, KB.jsx)(iU, {
        ...tt
      })
    }

    function iU(tt) {
      let {
        state: rt,
        wearer: Bt,
        mode: kt,
        giftName: St,
        busy: Nt,
        highlight: gt,
        purchaseError: Lt,
        onBack: Yt,
        onChooseRecipient: dt,
        onAct: xt
      } = tt;
      const {
        t: nt
      } = (0, Dt.B)(), Ut = fk("gift" !== kt);
      return (0, KB.jsx)(Sn, {
        tierId: VB.p.id,
        wearer: Bt,
        onBack: Yt,
        recipient: "gift" === kt && (0, KB.jsx)(UU, {
          giftName: St,
          onChooseRecipient: dt
        }),
        cta: (0, KB.jsx)(ox.g, {
          state: rt,
          item: "superRank",
          price: (0, TB.w)(Date.now()).price,
          busy: Nt,
          highlight: gt,
          onAct: xt,
          onNeedRecipient: dt
        }),
        afterCta: (0, KB.jsxs)(KB.Fragment, {
          children: [Ut && (0, KB.jsx)("span", {
            className: "StoreTileNote",
            children: Ut.text
          }), (null === Ut || void 0 === Ut ? void 0 : Ut.manageUrl) && (0, KB.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: Ut.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: tt => {
              (0, nU.e)(tt, Ut.manageUrl)
            },
            children: nt("payments:manageSubscription")
          }), Lt && (0, KB.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: nt(Lt)
          })]
        })
      })
    }

    function WU(tt) {
      let {
        state: rt,
        daysLeft: Bt,
        wearer: St,
        mode: Nt,
        giftName: gt,
        busy: Lt,
        highlight: Yt,
        purchaseError: dt,
        onBack: xt,
        onChooseRecipient: nt,
        onAct: Ut
      } = tt;
      const {
        t: Mt
      } = (0, Dt.B)(), it = Date.now(), Wt = "gift" !== Nt, ft = Wt && "subscribed" === rt, Kt = Wt && !ft && "pending" !== rt && (0, dk.subscriptionsSold)(), [Zt, Xt] = (0, kt.useState)(!0);
      return (0, KB.jsx)(Sn, {
        tierId: VB.c.id,
        wearer: St,
        onBack: xt,
        recipient: !Wt && (0, KB.jsx)(UU, {
          giftName: gt,
          onChooseRecipient: nt
        }),
        cta: (0, KB.jsxs)(KB.Fragment, {
          children: ["recharge" === rt && Bt > 0 && (0, KB.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: Yn(Mt, Bt)
          }), Kt && (0, KB.jsx)(Zk.c, {
            onOfferedChange: Xt,
            prefetch: !0
          }), Wt && (0, KB.jsx)(gk, {}), !ft && (0, Hx.g)(VB.c.id, it) && (0, KB.jsx)(ox.g, {
            state: rt,
            item: "superRank",
            price: (0, TB.w)(it).price,
            busy: Lt,
            highlight: Yt,
            quiet: Kt && Zt,
            onAct: Ut,
            onNeedRecipient: nt
          })]
        }),
        afterCta: dt && (0, KB.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: Mt(dt)
        })
      })
    }
    var fU = Bt(5055);
    var KU = Bt(4778);

    function ZU(tt) {
      let {
        state: rt,
        view: Bt,
        claiming: St,
        onOpen: Nt
      } = tt;
      const {
        t: gt
      } = (0, Dt.B)(), Lt = (0, kt.useRef)(null), Yt = "ready" === Bt.kind;
      return (0, Mn.e)(Lt, Yt), (0, KB.jsxs)(hk.d, {
        level: 3,
        ref: Lt,
        className: Qk()("DailyDropTile", {
          DailyDropTileReady: Yt
        }),
        children: [Yt && (0, KB.jsx)(XL.d, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, KB.jsx)("div", {
          className: "DailyDropTileTitle",
          children: gt("dailyDrop:name")
        }), (0, KB.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, KB.jsx)(KU.b, {
            className: "DailyDropTileBlock"
          }), (0, KB.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, KB.jsx)("span", {
              children: gt("dailyDrop:basicItems")
            }), " ", (0, KB.jsx)("span", {
              children: gt("dailyDrop:collected", {
                count: rt.collected.length,
                total: rt.total
              })
            })]
          })]
        }), "ready" === Bt.kind && (0, KB.jsx)(xB.l, {
          className: "DailyDropTileOpen",
          onClick: Nt,
          loading: St,
          children: gt("dailyDrop:open")
        }), "waiting" === Bt.kind && (0, KB.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: gt("dailyDrop:nextIn", {
            count: Bt.hours
          })
        })]
      })
    }
    var XU = Bt(3240);
    const QU = Math.PI / 180;

    function wU(tt) {
      return tt / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function hU(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const kt = (tt / (2 * Math.PI / Bt) % Bt + Bt) % Bt;
      let St = null,
        Nt = 1 / 0;
      for (let gt = 0; gt < Bt; gt++) {
        if (!rt[gt]) continue;
        const tt = Math.abs(gt - kt),
          Lt = Math.min(tt, Bt - tt);
        Lt < Nt && (St = gt, Nt = Lt)
      }
      return St
    }

    function OU(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const kt = hU(tt, rt, Bt);
      if (null === kt) return tt;
      const St = wU(kt, Bt) - tt;
      return tt + St - 2 * Math.PI * Math.round(St / (2 * Math.PI))
    }
    const jU = 32;

    function PU(tt) {
      if (0 === tt.width || 0 === tt.height) return !0;
      const rt = document.createElement("canvas");
      rt.width = jU, rt.height = jU;
      const Bt = rt.getContext("2d", {
        willReadFrequently: !0
      });
      if (!Bt) return !0;
      Bt.drawImage(tt, 0, 0, jU, jU);
      const {
        data: kt
      } = Bt.getImageData(0, 0, jU, jU);
      for (let St = 3; St < kt.length; St += 4)
        if (kt[St] > 0) return !1;
      return !0
    }

    function cU(tt) {
      tt.width = 0, tt.height = 0
    }

    function bU() {
      return "hidden" === document.visibilityState
    }
    async function mU(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (bU() ? new Promise((tt => {
          const rt = () => {
            bU() || (document.removeEventListener("visibilitychange", rt), tt())
          };
          document.addEventListener("visibilitychange", rt)
        })) : Promise.resolve());
        const Bt = Math.min(rt(), 1e3);
        if (Bt <= 0) return null;
        const kt = await tt.captureFrame(Bt);
        if (null !== kt || !bU()) return null !== kt && PU(kt) ? (cU(kt), null) : kt
      }
    }
    async function yU(tt, rt) {
      const Bt = performance.now();
      let kt = 0,
        St = bU() ? Bt : null;
      const Nt = () => {
          bU() ? St ??= performance.now() : null !== St && (kt += performance.now() - St, St = null)
        },
        gt = () => {
          const tt = performance.now();
          return 3e3 - (tt - Bt - kt - (null === St ? 0 : tt - St))
        };
      document.addEventListener("visibilitychange", Nt);
      try {
        let Bt = await mU(tt);
        for (; null === Bt && rt() && gt() > 0;) Bt = await mU(tt, gt);
        return Bt
      } finally {
        document.removeEventListener("visibilitychange", Nt)
      }
    }

    function FU(tt) {
      let {
        cosmetics: rt
      } = tt;
      return (0, KB.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, KB.jsx)(sd.c, {
          cosmetics: rt
        })
      })
    }

    function pU(tt) {
      let {
        worn: rt,
        UB: Bt,
        iB: St,
        prompting: Nt,
        className: gt
      } = tt;
      const {
        t: Lt
      } = (0, Dt.B)(), Yt = (0, kt.useRef)(null), [dt, xt] = (0, kt.useState)(null), [nt, Ut] = (0, kt.useState)(!1), Mt = (0, kt.useMemo)((() => ({
        ...rt,
        [Bt]: St
      })), [rt, Bt, St]), it = (0, kt.useRef)([]), Wt = (0, kt.useRef)(null), ft = (0, kt.useRef)(0), Kt = (0, kt.useRef)(null), Zt = (0, kt.useRef)(!0), Xt = (0, kt.useCallback)((() => {
        const tt = Wt.current,
          rt = it.current,
          Bt = hU(ft.current, rt),
          kt = null === Bt ? null : rt[Bt],
          St = null === tt || void 0 === tt ? void 0 : tt.getContext("2d");
        tt && kt && St && (tt.width === kt.width && tt.height === kt.height || (tt.width = kt.width, tt.height = kt.height), St.clearRect(0, 0, tt.width, tt.height), St.drawImage(kt, 0, 0))
      }), []);
      async function Qt(tt, rt) {
        const Bt = performance.now(),
          kt = () => Yt.current === tt;
        let St = 0;
        for (const Nt of function() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const rt = [],
              Bt = new Set;
            for (let kt = tt / 2; kt >= 1 && Number.isInteger(kt); kt /= 2)
              for (let St = 0; St < tt; St += kt) Bt.has(St) || (Bt.add(St), rt.push(St));
            for (let kt = 0; kt < tt; kt++) Bt.has(kt) || rt.push(kt);
            return rt
          }()) {
          if (!kt()) break;
          tt.turnCamera(wU(Nt));
          const Bt = 0 === Nt ? await yU(rt, kt) : await mU(rt);
          if (!kt()) {
            null !== Bt && cU(Bt);
            break
          }
          if (null !== Bt) it.current[Nt] = Bt, St++, 0 === Nt && xt("stills");
          else if (0 === Nt) break
        }
        St > 0 && console.info(`Lucky Skin Block's Before: ${St} stills in ${Math.round(performance.now()-Bt)} ms`)
      }

      function wt(tt) {
        var rt, Bt;
        (null === (rt = Kt.current) || void 0 === rt ? void 0 : rt.pointerId) === tt.pointerId && (Kt.current = null, Zt.current || (ft.current = OU(ft.current, it.current), Xt(), null === (Bt = Yt.current) || void 0 === Bt || Bt.turnCamera(ft.current)))
      }(0, kt.useEffect)((() => {
        "stills" === dt && Xt()
      }), [dt, Xt]), (0, kt.useEffect)((() => () => {
        for (const tt of it.current) tt && cU(tt);
        it.current = []
      }), []);
      const ht = Nt,
        Ot = ht ? {
          onPointerDown: tt => {
            null === Kt.current && (tt.currentTarget.setPointerCapture(tt.pointerId), Kt.current = {
              pointerId: tt.pointerId,
              startX: tt.clientX,
              startTurn: ft.current
            })
          },
          onPointerMove: tt => {
            const rt = Kt.current;
            var Bt;
            null !== rt && rt.pointerId === tt.pointerId && (ft.current = rt.startTurn - (tt.clientX - rt.startX) * QU, Xt(), Zt.current || null === (Bt = Yt.current) || void 0 === Bt || Bt.turnCamera(ft.current))
          },
          onPointerUp: wt,
          onPointerCancel: wt
        } : {};
      return (0, KB.jsxs)("div", {
        className: Qk()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: ht
        }, gt),
        children: [(0, KB.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, KB.jsxs)(hk.d, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...Ot,
            children: ["stills" === dt && (0, KB.jsx)("canvas", {
              ref: Wt,
              className: "DailyDropRevealBeforeStill"
            }), "head" === dt && (0, KB.jsx)(FU, {
              cosmetics: rt
            }), null === dt && (0, KB.jsx)(Eg.e, {
              outfit: rt
            })]
          }), (0, KB.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Lt("dailyDrop:before")
          })]
        }), (0, KB.jsx)(nB.b, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, KB.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, KB.jsxs)(hk.d, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, KB.jsx)("div", {
              className: Qk()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: nt
              }),
              children: (0, KB.jsx)(Fd.e, {
                ref: Yt,
                loadingCover: !1,
                onReady: () => {
                  var tt, Bt;
                  null === (tt = Yt.current) || void 0 === tt || tt.resetCamera(), null === (Bt = Yt.current) || void 0 === Bt || Bt.setAllCosmetics(rt)
                },
                onDrawn: () => {
                  requestAnimationFrame((() => {
                    !async function() {
                      const tt = Yt.current;
                      if (!tt) return;
                      const rt = tt.getDevTools();
                      try {
                        rt && await Qt(tt, rt)
                      } catch (Nt) {
                        console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", Nt)
                      } finally {
                        Zt.current = !1
                      }
                      if (Yt.current !== tt) return;
                      it.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, aS.q)("daily_drop.before_head", "no_front_still"), xt("head")), null === Kt.current && (ft.current = OU(ft.current, it.current)), tt.turnCamera(ft.current), Xt(), tt.updateCosmetic(Bt, St);
                      const kt = new Promise((tt => {
                        setTimeout(tt, 1e4)
                      }));
                      await Promise.race([tt.ensureReadyForCapture(Bt), kt]).catch((tt => {
                        console.error("Failed to draw the Lucky Skin Block's piece on the character preview", tt)
                      })), Yt.current === tt && Ut(!0)
                    }()
                  }))
                }
              })
            }), !nt && (0, KB.jsx)(Eg.e, {
              outfit: Mt
            }), (0, KB.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...Ot
            })]
          }), (0, KB.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Lt("dailyDrop:after")
          })]
        })]
      })
    }
    const aU = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      sU = {
        opening: 900,
        shrinking: 700
      };

    function CU(tt) {
      let {
        drop: rt,
        onClose: Bt
      } = tt;
      const {
        t: St
      } = (0, Dt.B)(), {
        userContext: gt
      } = (0, Nt.e)(), {
        state: Lt,
        view: Yt
      } = (0, aS.v)(), [dt, xt] = (0, kt.useState)("closed"), [nt] = (0, kt.useState)((() => ({
        ...gt.getPlayerCosmetics()
      }))), [it] = (0, kt.useState)((() => (0, aS.e)(rt, nt))), [Wt, Kt] = (0, kt.useState)(!1), [Zt, Xt] = (0, kt.useState)(!1), [Qt] = (0, kt.useState)((() => null === Lt ? Promise.resolve(null) : TS(Lt))), [wt, ht] = (0, kt.useState)(null), jt = (0, Ek.d)(), {
        gameState: Pt
      } = (0, Ut.j)(["gameState"]);
      async function ct() {
        const tt = await Qt;
        jt.current && (null === tt ? (Bt(), async function(tt) {
          let rt = null;
          try {
            const Bt = await VS();
            null === tt || tt.remindersOn || null !== Ot.i.getItem(Bt) || (rt = Bt)
          } catch (kt) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", kt)
          }
          if (null === rt) return void await (0, sS.i)("dailyDrop");
          const Bt = rt;
          await (0, sS.i)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              Ot.i.setItem(Bt, !0), JS(null)
            }
          })
        }(Lt)) : ((0, sS.e)(), ht(tt), xt("remind")))
      }

      function bt(tt) {
        null !== wt && function(tt, rt) {
          Ot.i.setItem(tt.askedKey, !0), (0, yS.k)(), (0, aS.q)("daily_drop.remind", rt ? "yes" : "no"), rt && JS(tt.requester)
        }(wt, tt), Bt()
      }(0, kt.useEffect)((() => {
        (0, aS.q)("daily_drop.reveal_step", dt)
      }), [dt]), (0, kt.useEffect)((() => {
        const tt = sU[dt];
        if (void 0 === tt) return;
        const rt = setTimeout((() => {
          xt(aU[dt])
        }), tt);
        return () => {
          clearTimeout(rt)
        }
      }), [dt]);
      const mt = St(`dailyDrop:kind_${it.UB}`),
        yt = Lt && St("dailyDrop:collected", {
          count: Lt.collected.length,
          total: Lt.total
        }),
        Ft = "revealed" === dt || "shrinking" === dt,
        pt = "equip" !== dt && "remind" !== dt;
      return (0, KB.jsx)(DL.d, {
        className: "DailyDropRevealScreen",
        close: "remind" === dt ? () => {
          bt(!1)
        } : Bt,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, KB.jsxs)(hk.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: Qk()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === dt,
            DailyDropRevealShrinking: "shrinking" === dt,
            DailyDropRevealFiguresShown: "shrinking" === dt || "equip" === dt || "remind" === dt
          }),
          children: [(0, KB.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, KB.jsx)(pU, {
              className: "DailyDropRevealStageFigures",
              worn: nt,
              UB: it.UB,
              iB: it.iB,
              prompting: !pt
            }), ("closed" === dt || "opening" === dt) && (0, KB.jsx)(KU.b, {
              className: "DailyDropRevealBlock",
              open: "opening" === dt
            }), Ft && (0, KB.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, KB.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,XU.j)(it.UB,it.iB).previewTex}.png`,
                alt: mt,
                draggable: !1
              })
            })]
          }), pt && (0, KB.jsxs)(KB.Fragment, {
            children: [(0, KB.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, KB.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: Ft ? mt : St("dailyDrop:name")
              }), "closed" === dt && (0, KB.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: St("dailyDrop:tapToOpen")
              }), "revealed" === dt && (0, KB.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: St("dailyDrop:tapToContinue")
              })]
            }), (0, KB.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": St("closed" === dt ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                xt(aU[dt])
              }
            })]
          }), "equip" === dt && (0, KB.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, KB.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: mt
            }), (0, KB.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: St("dailyDrop:equipQuestion")
            }), (0, KB.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, KB.jsx)(xB.g, {
                className: "DailyDropRevealButton",
                disabled: Wt,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, aS.q)("daily_drop.not_now", rt), ct()
                },
                children: St("dailyDrop:notNow")
              }), (0, KB.jsx)(xB.g, {
                className: "DailyDropRevealButton",
                loading: Wt,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, aS.q)("daily_drop.equip", rt), Kt(!0), Xt(!1);
                    try {
                      await (0, aS.c)(gt, it.UB, it.iB)
                    } catch (tt) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", tt), Kt(!1), void Xt(!0)
                    }
                    await ct()
                  }()
                },
                children: St("dailyDrop:equip")
              })]
            }), Zt && (0, KB.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: St("dailyDrop:equipFailed")
            }), !(0, Ut.g)(Pt) && (0, KB.jsxs)(Ak.e, {
              disabled: Wt,
              onClick: () => {
                var tt;
                (0, aS.q)("daily_drop.customise", rt), tt = it.UB, (0, kL.d)(), GS.g.Fx(gL, tt), Mt.g.openPage(ft.j.CUSTOMISATION), Bt()
              },
              children: [St("dailyDrop:customise"), " ", (0, KB.jsx)(nB.b, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), yt && (0, KB.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [yt, "waiting" === (null === Yt || void 0 === Yt ? void 0 : Yt.kind) && ` \xb7 ${St("dailyDrop:nextInInline",{count:Yt.hours})}`]
            })]
          }), "remind" === dt && (0, KB.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, KB.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: St("dailyDrop:remindTitle")
            }), (0, KB.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: St("dailyDrop:remindSubtitle")
            }), (0, KB.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, KB.jsx)(xB.g, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  bt(!1)
                },
                children: St("dailyDrop:remindNo")
              }), (0, KB.jsx)(xB.l, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  bt(!0)
                },
                children: St("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function VU() {
      return (0, GB.d)(zr.Y, null !== ir.appBridge.appHello && null === (0, dk.appHelloStore)())
    }

    function TU() {
      const {
        t: tt
      } = (0, Dt.B)();
      return VU() ? (0, KB.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: tt("dailyDrop:updateAppToBuy")
      }) : null
    }

    function uU(tt, rt) {
      const {
        t: Bt
      } = (0, Dt.B)(), St = function(tt, rt) {
        const {
          state: Bt,
          view: St
        } = (0, aS.v)(), [Nt, gt] = (0, kt.useState)(!1), [Lt, Yt] = (0, kt.useState)(!1), [Dt, dt] = (0, kt.useState)(null), xt = (0, kt.useRef)(null), nt = (0, kt.useRef)(!1), Ut = rt && "ready" === (null === St || void 0 === St ? void 0 : St.kind);
        (0, kt.useEffect)((() => {
          tt ? Ut && !nt.current && (nt.current = !0, (0, aS.q)("daily_drop.shown", "tile")) : nt.current = !1
        }), [tt, Ut]), (0, kt.useEffect)((() => {
          tt || (Zt(), Yt(!1))
        }), [tt]);
        const it = tt && null === Dt && !(0, aS.o)(St);
        (0, kt.useEffect)((() => {
          it && Mt.g.openPage(ft.j.CUSTOMISATION)
        }), [it]);
        const Wt = (0, kt.useRef)(!1),
          Kt = (0, kt.useRef)(tt);

        function Zt() {
          null !== xt.current && (xt.current = null, dt(null))
        }
        return Kt.current = tt, {
          state: Bt,
          view: St,
          claiming: Nt,
          claimFailed: Lt,
          reveal: Dt,
          open: async function() {
            if (!Wt.current) {
              Wt.current = !0, gt(!0), Yt(!1);
              try {
                const {
                  state: tt,
                  drop: rt
                } = await (0, aS.b)();
                if (null === tt || null === rt) return;
                if (!Kt.current) return;
                (0, aS.q)("daily_drop.open", rt), xt.current = {
                  state: tt,
                  drop: rt
                }, dt(xt.current)
              } catch (tt) {
                console.error("Failed to claim the Lucky Skin Block", tt), Kt.current && Yt(!0)
              } finally {
                Wt.current = !1, gt(!1)
              }
            }
          },
          closeReveal: Zt
        }
      }(tt, rt);
      return {
        shown: (0, aS.o)(St.view) || null !== St.reveal,
        tile: St.state && St.view && (0, KB.jsx)(ZU, {
          state: St.state,
          view: St.view,
          claiming: St.claiming,
          onOpen: St.open
        }),
        claimFailed: St.claimFailed && (0, KB.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: Bt("dailyDrop:claimFailed")
        }),
        reveal: St.reveal && (0, KB.jsx)(CU, {
          drop: St.reveal.drop,
          onClose: St.closeReveal
        })
      }
    }

    function JU(tt) {
      let {
        show: rt
      } = tt;
      const Bt = uU(rt, rt);
      return (0, Yk.D)(rt && Bt.shown, (0, Yk.F)(), (tt => {
        (0, aS.q)("daily_drop.store_only_open", tt)
      })), rt && Bt.shown ? (0, KB.jsx)(dB.b, {
        className: "Store",
        children: (0, KB.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [Bt.claimFailed, Bt.tile && (0, KB.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [Bt.tile, (0, KB.jsx)(TU, {})]
          }), Bt.reveal]
        })
      }) : null
    }
    var AU = Bt(2066),
      qU = Bt(5615),
      zU = Bt(6920),
      lU = Bt(1577);

    function oU(tt) {
      let {
        close: rt
      } = tt;
      const {
        t: Bt
      } = (0, Dt.B)(), [St, Nt] = (0, kt.useState)(!1), gt = (Lt = window.location.origin, Yt = Bt("giftCard:heading"), {
        link: `${Lt}${AU.f}`,
        text: Yt
      });
      var Lt, Yt;
      return (0, KB.jsxs)("div", {
        className: "GiftCardExitPrompt",
        children: [(0, KB.jsx)(lU.e, {
          children: Bt("giftCardExitPrompt:title")
        }), (0, KB.jsx)("div", {
          className: "GiftCardExitPromptText",
          children: Bt("giftCardExitPrompt:text")
        }), (0, KB.jsxs)("div", {
          className: "GiftCardExitPromptActions",
          children: [(0, KB.jsxs)(xB.l, {
            className: "GiftCardExitPromptView",
            padDefaultFocus: !0,
            onClick: () => {
              (0, Rn.d)(), rt()
            },
            children: [Bt("giftCardExitPrompt:view"), " ", (0, KB.jsx)(nB.b, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, KB.jsx)(qU.b, {
            getLink: () => gt.link,
            shareText: gt.text,
            label: tt => tt ? (0, KB.jsxs)(KB.Fragment, {
              children: [(0, KB.jsx)(nB.b, {
                name: "up-from-bracket"
              }), " ", Bt("giftCardExitPrompt:share")]
            }) : (0, KB.jsxs)(KB.Fragment, {
              children: [(0, KB.jsx)(nB.b, {
                name: "copy"
              }), " ", Bt("giftCardExitPrompt:copyLink")]
            })
          })]
        }), (0, KB.jsxs)("label", {
          className: "GiftCardExitPromptNever SmallTextLight",
          children: [(0, KB.jsx)(zU.e, {
            checked: St,
            onChange: tt => {
              var rt;
              rt = tt.target.checked, Nt(rt), (0, En.l)(rt)
            }
          }), Bt("giftCardExitPrompt:neverAgain")]
        }), (0, KB.jsx)(xB.R, {
          className: "GiftCardExitPromptCancel",
          onClick: rt,
          children: Bt("general:cancel")
        })]
      })
    }

    function eU(tt) {
      const rt = (0, In.m)(),
        Bt = (0, kt.useRef)(null);
      (0, kt.useEffect)((() => {
        if (tt) return void(Bt.current = (0, En.e)());
        const kt = Bt.current;
        if (null === kt) return;
        Bt.current = null;
        const St = () => {
            var tt, rt;
            return "pause" === (null !== (tt = null === (rt = (0, it.P)(Ut.e.get("menuStack"))) || void 0 === rt ? void 0 : rt.kind) && void 0 !== tt ? tt : "pause")
          },
          Nt = () => (0, Ut.g)(Ut.e.get("gameState")),
          gt = (0, En.o)(Date.now());
        (0, En.b)({
          giftCardsInStore: rt,
          menuClosed: St(),
          inGame: Nt(),
          idleVisit: (0, En.p)(kt) && "giftCardRedeem" !== (0, Yk.g)(),
          ...(0, En.i)(),
          today: gt
        }) && function(tt) {
          if (!(0, xn.j)(window.location.pathname)) return void tt();
          let rt = 0;
          const Bt = () => {
            rt++, (0, xn.j)(window.location.pathname) && rt < 60 ? requestAnimationFrame(Bt) : ((0, xn.j)(window.location.pathname) && console.warn("Store: its URL stayed after it closed"), requestAnimationFrame(tt))
          };
          requestAnimationFrame(Bt)
        }((() => {
          St() && !Nt() && (0, En.i)().lastShownDay !== gt && ((0, En.m)(gt), zB.NotificationProvider.showCustomPopup({
            body: tt => (0, KB.jsx)(oU, {
              close: tt
            }),
            disableExitButton: !0,
            unlockPointerKey: "GiftCardExitPrompt"
          }))
        }))
      }), [tt])
    }
    var HU = Bt(4794),
      vU = Bt(5187),
      IU = Bt(39478),
      GU = Bt(39488);

    function RU(tt) {
      let {
        view: rt,
        highlight: Bt,
        scrollSignal: St,
        onScrolledIntoView: Nt
      } = tt;
      const {
        t: gt
      } = (0, Dt.B)(), {
        purchaseUnderWay: Lt,
        notice: Yt,
        needsLogin: dt,
        buyPack: xt
      } = (0, GU.f)("banner");
      (0, HU.S)(rt.arm, "banner");
      const nt = (0, kt.useRef)(null);
      return (0, kt.useEffect)((() => {
        var tt;
        St > 0 && (null === (tt = nt.current) || void 0 === tt || tt.scrollIntoView({
          block: "nearest"
        }), Nt())
      }), [St]), (0, KB.jsxs)(hk.d, {
        level: 3,
        size: "medium",
        ref: nt,
        className: "NewPlayerDealBanner",
        children: [(0, KB.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, KB.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: gt("newPlayerDeal:title")
          }), (0, KB.jsx)(IU.d, {
            endsAt: rt.endsAt
          })]
        }), (0, KB.jsx)(IU.h, {
          view: rt,
          needsLogin: dt,
          busy: Lt,
          highlight: Bt,
          onBuy: tt => {
            xt(rt, tt)
          }
        }), (0, KB.jsx)(vU.d, {
          notice: Yt,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
    Bt(39485);
    var EU = Bt(4796);

    function tM(tt) {
      let {
        wallet: rt,
        close: Bt
      } = tt;
      const {
        t: kt
      } = (0, Dt.B)();
      return (0, KB.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, KB.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, KB.jsx)("span", {
            children: kt("newPlayerDeal:giftable")
          }), (0, KB.jsx)(Vk.h, {
            amount: (0, lB.getGiftableBalance)(rt)
          }), (0, KB.jsx)("span", {
            children: kt("newPlayerDeal:ungiftable")
          }), (0, KB.jsx)(Vk.h, {
            amount: rt.ungiftable
          })]
        }), (0, KB.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: kt("newPlayerDeal:ungiftableWhy")
        }), (0, KB.jsx)(xB.l, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: Bt,
          children: kt("general:ok")
        })]
      })
    }

    function rM(tt) {
      zB.NotificationProvider.showCustomPopup({
        body: rt => (0, KB.jsx)(tM, {
          wallet: tt,
          close: rt
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const BM = {
        kind: "board"
      },
      kM = {
        display: "none"
      };
    let SM = !1;
    (0, Yk.v)(xU.prefetchStoreOffers);
    const NM = (0, kt.memo)((function(tt) {
      var rt, Bt;
      let {
        show: St
      } = tt;
      const {
        t: gt
      } = (0, Dt.B)(), {
        userContext: Lt
      } = (0, Nt.e)(), Yt = (0, dk.usePurchasesAllowed)(), dt = Lt !== Lr.NULL_USER_CONTEXT, xt = (0, Fx.l)(Lt, St), [nt, it] = (0, wx.b)(), {
        pageTabs: Wt
      } = (0, kt.useContext)(DB.k), {
        page: ft,
        urlMode: Kt,
        goTo: Zt
      } = (0, px.c)(), Xt = function(tt) {
        return "superRank" === tt.kind ? "superRank" : "pack" === tt.kind ? tt.pack : null
      }(ft), {
        gameState: Qt
      } = (0, Ut.j)(["gameState"]), wt = (0, Mt.j)(), ht = "landingPage" === Qt;
      Tx(St && wt && ht, "pack" === ft.kind), (0, rk.h)(St), eU(St);
      const Ot = (0, In.m)();
      (0, kt.useEffect)((() => {
        wt && (0, xU.prefetchStoreOffers)(ht)
      }), [wt, ht]), (0, kt.useEffect)((() => {
        wt && !St && ht && (0, ux.u)()
      }), [wt, St, ht]);
      const [jt, Pt] = (0, kt.useState)(0), ct = (0, kt.useRef)(0), [bt, mt] = (0, kt.useState)(null), [yt, Ft] = (0, kt.useState)(null), [pt, st] = (0, kt.useState)(null), [Vt, Tt] = (0, kt.useState)(null), [ut, Jt] = (0, kt.useState)(0), At = (0, kt.useRef)(null), qt = (0, kt.useRef)(null), [zt, lt] = (0, kt.useState)(!1), ot = (0, kt.useRef)(null), et = (0, kt.useRef)(null), Ht = (0, kt.useRef)(null), vt = (0, kt.useRef)(null), It = (0, kt.useRef)(!1), Gt = (0, Yk.F)(), Rt = (0, kt.useRef)(0);

      function Et() {
        Pt((tt => tt + 1))
      }(0, kt.useEffect)((() => {
        if (St) {
          if (SM = !0, (0, Yk.k)(), Gt && Gt.seq !== Rt.current) {
            var tt;
            Rt.current = Gt.seq, "loginResume" !== Gt.source && (0, Yk.C)();
            const rt = (0, Yk.b)(Gt);
            Kt || Zt(rt), Tt(null !== (tt = Gt.highlight) && void 0 !== tt ? tt : null);
            const Bt = "newPlayerDeal" === Gt.source || "loginResume" === Gt.source && void 0 !== Gt.highlight && (0, HU.f)(Lt).includes(Gt.highlight);
            Jt((tt => Bt ? tt + 1 : 0)), Ft(null), "gift" === Gt.mode && Gt.giftRecipientName ? xt.choose(Gt.giftRecipientName, "prefilled") : xt.clear(), "gift" !== Gt.mode || Gt.giftRecipientName || Et()
          }
        } else Jt(0)
      }), [St, Gt]), (0, Yk.D)(St, Gt, (tt => {
        (0, Ct.reportAnalyticsClick)({
          id: "store.open",
          value: tt
        })
      }));
      const tr = (0, HU.O)(),
        rr = null !== Vt && null === tr && null === (0, HU.j)((0, HU.e)(Lt)) && (0, HU.f)(Lt).includes(Vt);
      (0, kt.useEffect)((() => {
        if (!Vt) return;
        const tt = setTimeout((() => {
          Tt(null)
        }), rr ? 15e3 : 4e3);
        return () => {
          clearTimeout(tt)
        }
      }), [Vt, rr]), (0, kt.useLayoutEffect)((() => {
        if (!St) return Ht.current = null, void(vt.current = null);
        var tt, rt;
        if (Xt) return Ht.current = Xt, void(null === (tt = qt.current) || void 0 === tt || null === (rt = tt.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === rt || rt.focus());
        const Bt = At.current;
        if (Bt && Ht.current) {
          const tt = vt.current;
          null !== tt && (Bt.scrollTop = tt);
          const rt = Bt.querySelector(`[data-store-item="${Ht.current}"]`);
          if (rt) {
            const kt = rt.getBoundingClientRect(),
              St = Bt.getBoundingClientRect();
            rt.focus({
              preventScroll: null !== tt && kt.bottom > St.top && kt.top < St.bottom
            })
          }
          Ht.current = null
        }
      }), [Xt, St]), (0, kt.useEffect)((() => {
        Ft(null)
      }), [xt.query, Xt]), (0, kt.useEffect)((() => {
        if (!pt) return;
        const tt = setTimeout((() => {
          st(null)
        }), 8e3);
        return () => {
          clearTimeout(tt)
        }
      }), [pt]);
      const Br = Lt.superRankInfo,
        kr = Lt.getOwnedCosmeticPacks(),
        Sr = (0, yx.p)(xt.query),
        Nr = (0, yx.f)({
          mode: Sr,
          playerKnown: dt,
          superRankInfo: Br,
          soldTierId: (0, TB.w)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: kr,
          packs: hx.r,
          recipient: xt.recipient
        }),
        gr = Lt.isLoggedIn();
      (0, kt.useEffect)((() => {
        if (!gr || !St) return;
        const tt = (0, HU.f)(Lt),
          rt = (0, Yk.C)((rt => !0 !== rt.newPlayerDeal && !tt.includes(rt.item))),
          Bt = rt && (0, yx.l)(rt, hx.r);
        rt && Bt && ((0, Ct.reportAnalyticsClick)({
          id: "store.login_resume",
          value: rt.item
        }), (0, Yk.m)(Bt))
      }), [gr, St]);
      const Yr = St && "gift" === Sr,
        Dr = (0, kt.useRef)(Yr);
      Dr.current = Yr;
      const dr = "none" !== xt.recipient.status,
        xr = (0, kt.useRef)(!1);
      (0, kt.useEffect)((() => {
        Yr ? dr && !xr.current && (xr.current = !0, async function(tt) {
          var rt;
          if ("gift" === (null === (rt = (0, EU.m)()) || void 0 === rt ? void 0 : rt.show)) return void rM(EU.c);
          const Bt = await (0, lB.getPremiumCurrencyWallet)();
          null !== Bt && Bt.ungiftable > 0 && tt() && rM(Bt)
        }((() => Dr.current))) : xr.current = !1
      }), [Yr, dr]);
      const nr = (0, yx.q)({
        superRankDaysLeft: Nr.superRankDaysLeft,
        openedThisSession: SM || St,
        seenNewItems: (0, Yk.j)()
      });
      (0, kt.useEffect)((() => {
        (0, Yk.y)(nr)
      }), [nr]);
      const Ur = "self" === Sr,
        Mr = uU(St, St && Ur && "board" === ft.kind);
      if (!St || !Yt) return zt && lt(!1), null;
      const ir = it > nt,
        Wr = ir && nt <= 700,
        fr = !Wr && it <= 420,
        Kr = "gift" === Sr ? (0, yx.k)(xt.recipient) : null,
        Zr = null !== bt,
        Xr = "gift" === Sr ? {
          name: Kr,
          cosmetics: xt.recipientCosmetics,
          gift: !0
        } : {
          name: dt && Lt.getPlayerName() || null,
          cosmetics: Lt.getPlayerCosmetics(),
          gift: !1
        };

      function Qr(tt, rt) {
        (0, Ct.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${rt?"gift":"self"}:${tt}`
        }), rt && (xt.recordGift(rt.name, tt), wr(rt))
      }

      function wr(tt) {
        (0, Fx.i)({
          name: tt.name,
          cosmetics: tt.cosmetics
        }), Zt(BM), st((rt => {
          var Bt;
          return {
            name: tt.name,
            seq: (null !== (Bt = null === rt || void 0 === rt ? void 0 : rt.seq) && void 0 !== Bt ? Bt : 0) + 1
          }
        }))
      }
      async function hr(tt) {
        var rt, Bt;
        if (It.current) return;
        Ft(null), Tt(null);
        const kt = "gift" === Sr ? {
          name: (0, yx.k)(xt.recipient),
          cosmetics: xt.recipientCosmetics
        } : null;
        if (kt && !kt.name) return void Et();
        const St = "superRank" === tt ? (0, TB.w)(Date.now()).id : (0, Ox.b)(tt),
          Nt = (0, Yk.g)();
        It.current = !0;
        const gt = await (0, bx.l)(St, null !== (rt = null === kt || void 0 === kt ? void 0 : kt.name) && void 0 !== rt ? rt : null, OB.e, Nt);
        if (It.current = !1, !gt) return;
        mt(tt);
        const Lt = await lB.premiumCurrencyWalletStore.purchase(St, null !== (Bt = null === kt || void 0 === kt ? void 0 : kt.name) && void 0 !== Bt ? Bt : null, gt, Nt);
        if (mt(null), Lt) return Lt === jx.h.rankTierNotSold && (0, rk.c)(St), void Ft(Lt);
        Qr(tt, kt), kt ? (0, mx.h)(gt) : (0, fU.b)(St)
      }
      const Or = Qk()("Store", {
        StoreGift: "gift" === Sr,
        StorePortrait: Wr,
        StoreCompact: fr
      });
      let jr = null;
      if ("pack" === ft.kind) {
        const tt = ft.pack,
          rt = Nr.packs.find((rt => rt.pack === tt)),
          Bt = "error" === xt.recipient.status ? xt.recipient.error : null,
          kt = null !== yt && void 0 !== yt ? yt : Bt;
        jr = (0, KB.jsx)(dB.b, {
          ref: qt,
          className: "CosmeticShopContainer",
          clearFoot: !0,
          children: (0, KB.jsx)(cx.d, {
            pack: tt,
            onBack: () => {
              Zt(BM)
            },
            onPurchased: () => {
              Qr(tt, null)
            },
            giftCta: rt && (0, KB.jsx)(ox.g, {
              state: "gift" === Sr ? rt.state : "needsRecipient",
              item: tt,
              price: (Pr = tt, "superRank" === Pr ? (0, TB.w)(Date.now()).price : (0, Ox.c)(Pr)),
              busy: Zr,
              onAct: () => {
                hr(tt)
              },
              onNeedRecipient: () => {
                ot.current ? ot.current.focus() : et.current ? et.current.open() : (Zt(BM), Et())
              },
              highlight: Vt === tt
            }),
            giftNote: kt && gt(kt),
            recipientInput: (0, KB.jsx)(lx, {
              giftRecipient: xt,
              selfName: dt ? Lt.getPlayerName() : "",
              inputRef: ot,
              pickerRef: et
            }),
            onBuyForYourself: xt.clear,
            ownedPacks: kr,
            startAsGift: "gift" === Sr,
            highlightCta: Vt === tt
          }, tt)
        })
      }
      var Pr;
      "superRank" === ft.kind && null !== Nr.superRank && (jr = (0, KB.jsx)(dB.b, {
        ref: qt,
        className: Qk()(Or, "StoreDetailView"),
        clearFoot: !0,
        children: (0, KB.jsx)(MU, {
          state: Nr.superRank.state,
          daysLeft: Nr.superRankDaysLeft,
          wearer: Xr,
          mode: Sr,
          giftName: Kr,
          busy: Zr,
          highlight: "superRank" === Vt,
          purchaseError: yt,
          onBack: () => {
            Zt(BM)
          },
          onChooseRecipient: () => {
            Zt(BM), Et()
          },
          onAct: () => {
            hr("superRank")
          }
        })
      }));
      const cr = null === jr;
      if (cr && !zt && lt(!0), !cr && !zt) return jr;
      const br = (0, KB.jsx)(Jx.d, {
        selfName: dt ? Lt.getPlayerName() : "",
        giftRecipient: xt,
        suggestionsVersion: null !== (rt = null === pt || void 0 === pt ? void 0 : pt.seq) && void 0 !== rt ? rt : 0,
        pulseSignal: cr ? jt : 0,
        focusedSignalRef: ct,
        disabled: Zr || !dt,
        self: Ot ? "menu" : "radio",
        onAskForName: Et
      });
      return (0, KB.jsxs)(KB.Fragment, {
        children: [jr, (0, KB.jsx)(dB.b, {
          className: Or,
          style: cr ? void 0 : kM,
          children: (0, KB.jsxs)("div", {
            ref: At,
            className: "StoreScroller",
            onScroll: tt => {
              cr && (vt.current = tt.currentTarget.scrollTop)
            },
            children: [(ir || Wt) && br, !ir && !Wt && cr && (0, KB.jsx)(DB.h, {
              children: (0, KB.jsx)("div", {
                className: Qk()("StoreBarControls", {
                  StoreCompact: fr
                }),
                children: br
              })
            }), pt && (0, KB.jsxs)(hk.d, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              onClick: () => {
                st(null)
              },
              children: [(0, KB.jsx)(Px.e, {
                showSignal: pt.seq
              }), yx.c, " ", gt("store:giftSent", {
                name: pt.name
              })]
            }, pt.seq), !pt && yt && (0, KB.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: gt(yt)
            }), Ur && Mr.claimFailed, (0, KB.jsx)(NU, {
              layout: Nr,
              hidden: !cr,
              mountAtOnce: null !== Ht.current,
              bundleGift: "gift" === Sr ? {
                recipientName: Kr,
                lookingUp: "pending" === xt.recipient.status,
                busy: Zr,
                onNeedRecipient: Et,
                onSent: tt => {
                  (0, Ct.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), wr({
                    name: tt,
                    cosmetics: xt.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, yx.u)(Br),
              busy: Zr,
              highlightItem: Vt,
              onOpen: function(tt) {
                (0, Ct.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: tt
                }), Zt((0, Yk.d)(tt))
              },
              onAct: hr,
              onNeedRecipient: Et,
              dailyDropTile: Ur && Mr.tile,
              rankWearer: Xr,
              portrait: Wr,
              memberCoresShown: "self" === Sr && ht,
              dealPackCount: null !== (Bt = null === tr || void 0 === tr ? void 0 : tr.packs.length) && void 0 !== Bt ? Bt : 0,
              dealBanner: "self" === Sr && null !== tr && (0, KB.jsx)(RU, {
                view: tr,
                highlight: Vt,
                scrollSignal: ut,
                onScrolledIntoView: () => {
                  Jt(0)
                }
              })
            }), Mr.reveal]
          })
        })]
      })
    }));
    var gM = Bt(13003),
      LM = Bt(5889),
      YM = Bt(3085),
      DM = Bt(5106),
      dM = Bt(1787),
      xM = Bt(5567),
      nM = Bt(5812),
      UM = Bt(5726);

    function MM(tt) {
      let {
        children: rt
      } = tt;
      const {
        t: Bt
      } = (0, Dt.B)();
      return (0, KB.jsxs)(nM.d, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, KB.jsx)(UM.f, {
          label: (0, KB.jsxs)(KB.Fragment, {
            children: [(0, KB.jsx)(nB.b, {
              name: "user-group"
            }), " ", Bt("socialBar:party")]
          })
        }), (0, KB.jsx)(xM.d, {}), rt]
      })
    }
    var iM = Bt(5714),
      WM = Bt(5572),
      fM = Bt(5739),
      KM = Bt(5810),
      ZM = Bt(5763),
      XM = Bt(5591),
      QM = Bt(4330),
      wM = Bt(3039),
      hM = Bt(3111),
      OM = Bt(2634),
      jM = Bt(5705),
      PM = Bt(5701),
      cM = Bt(3170),
      bM = Bt(1239);

    function mM(tt) {
      Uk.d.removeFriendFromState(tt)
    }

    function yM(tt) {
      let {
        friends: rt,
        loading: Bt,
        followsLeader: kt,
        showHiddenLocationWarning: St
      } = tt;
      const {
        t: gt
      } = (0, Dt.B)(), {
        userContext: Lt
      } = (0, Nt.e)();
      return (0, KB.jsxs)(nM.d, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, KB.jsx)(UM.f, {
          label: (0, KB.jsxs)(KB.Fragment, {
            children: [(0, KB.jsx)(nB.b, {
              name: OM.e
            }), " ", gt("socialBar:friends")]
          }),
          meta: (0, KB.jsxs)(KB.Fragment, {
            children: [(0, KB.jsx)(UM.b, {
              count: rt.length
            }), rt.length >= (0, AB.e)(Lt.getPlayerRanks()) && (0, KB.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: gt("socialBar:limitReached")
            })]
          })
        }), St && (0, KB.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, KB.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, KB.jsx)(nB.b, {
              name: "info-circle"
            })
          }), (0, KB.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: gt("socialBar:locationIsHidden")
          })]
        }), Bt && (0, KB.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, KB.jsx)(UB.c, {})
        }), !Bt && 0 === rt.length && (0, KB.jsx)(KM.c, {
          icon: "user-plus",
          children: gt("socialBar:noFriends")
        }), !Bt && rt.length > 0 && (0, KB.jsx)("div", {
          className: "PlayerRows",
          children: (0, KB.jsx)(xY.d, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [rt],
            observerRoot: "SocialMenu",
            rootMargin: "300% 0px 300% 0px",
            settleScrolls: !0,
            widenAfterPaint: !0,
            children: rt.map(((tt, Bt) => (0, KB.jsx)(WM.d, {
              playerSocialPreview: tt,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: mM,
              zIndex: rt.length - Bt,
              children: (0, KB.jsx)(WM.c, {
                friend: tt,
                followsLeader: kt,
                analyticsSurface: "social_menu"
              })
            }, `${tt.name}_${tt.isError}`)))
          })
        })]
      })
    }
    var FM = Bt(5681);

    function pM(tt) {
      let {
        show: rt
      } = tt;
      return rt ? (0, KB.jsx)(aM, {}) : null
    }

    function aM() {
      const {
        t: tt
      } = (0, Dt.B)(), {
        followsLeader: rt,
        partyInformation: Bt
      } = (0, YM.m)(), {
        loading: St,
        friends: Nt,
        requests: gt,
        invites: Lt,
        sameNetwork: Yt
      } = (0, Uk.p)(), {
        hideSocialLocationFrom: dt
      } = (0, Ut.j)(["hideSocialLocationFrom"]), xt = bM.h && (0, AB.q)(dt), [nt, Mt] = (0, kt.useState)(cM.i);
      (0, kt.useEffect)((() => {
        (0, cM.d)()
      }), []);
      const it = (0, DM.c)(),
        Wt = gt.map((tt => tt.name)),
        {
          state: ft,
          recentRequesters: Kt
        } = (0, XM.l)(),
        Zt = new Map([...("loaded" === ft.status ? ft.recentPlayers : []).map((tt => [tt.preview.name, tt])), ...Kt.map((tt => [tt.name, tt]))]);
      return (0, KB.jsx)(dB.b, {
        children: (0, KB.jsx)("div", {
          className: "SocialMenu",
          ref: it,
          children: (0, KB.jsxs)("div", {
            className: "SocialMenuColumns",
            children: [(0, KB.jsxs)("div", {
              className: "SocialMenuSide",
              children: [(0, KB.jsx)(MM, {
                children: !(0, FM.d)() && (0, KB.jsx)(iM.b, {
                  title: tt("socialBar:inviteFriendsToParty"),
                  players: (0, iM.i)(Nt, Bt),
                  areFriends: !0,
                  surface: "party_box",
                  shownBeforeMore: 3
                })
              }), (0, KB.jsxs)(nM.d, {
                className: "SocialMenuBox SocialMenuAddFriend",
                children: [(0, KB.jsx)(UM.f, {
                  label: (0, KB.jsxs)(KB.Fragment, {
                    children: [(0, KB.jsx)(nB.b, {
                      name: "user-plus"
                    }), " ", tt("socialBar:addFriend")]
                  })
                }), (0, KB.jsx)(PM.c, {
                  analyticsValue: "social_menu"
                }), (0, KB.jsx)(jM.d, {
                  surface: "social_menu",
                  prefetchOnMount: !0
                })]
              }), Lt.length > 0 && (0, KB.jsxs)(nM.d, {
                className: "SocialMenuBox SocialMenuInvites",
                children: [(0, KB.jsx)(UM.f, {
                  label: (0, KB.jsxs)(KB.Fragment, {
                    children: [(0, KB.jsx)(nB.b, {
                      name: "bell"
                    }), " ", tt("socialBar:invites")]
                  }),
                  meta: (0, KB.jsx)(UM.b, {
                    count: Lt.length
                  })
                }), Lt.map((rt => (0, KB.jsxs)("div", {
                  className: "SocialMenuInvite",
                  children: [(0, KB.jsx)("div", {
                    className: "SocialMenuInviteIcon",
                    children: (0, KB.jsx)(QM.c, {
                      invite: rt
                    })
                  }), (0, KB.jsx)("div", {
                    className: "SocialMenuInviteText",
                    children: (0, KB.jsx)(QM.d, {
                      invite: rt
                    })
                  }), (0, KB.jsx)(xB.l, {
                    className: "SocialMenuInviteJoin SmallTextLight",
                    onClick: () => {
                      (0, wM.e)(rt)
                    },
                    analyticsClick: (0, wM.h)(rt, !0, "social_menu"),
                    children: "playRequest" === rt.destination.kind ? tt("general:accept") : tt("general:join")
                  }), (0, KB.jsx)(dM.h, {
                    tooltipInner: (0, KB.jsx)(KB.Fragment, {
                      children: tt("general:decline")
                    }),
                    delayShow: 0,
                    children: (0, KB.jsx)(xB.j, {
                      className: "SocialMenuInviteDecline",
                      padDefaultFocus: "invite" === (null === nt || void 0 === nt ? void 0 : nt.kind) && nt.inviteId === rt.id,
                      onClick: () => {
                        Uk.d.declineInvite(rt.id)
                      },
                      analyticsClick: (0, wM.h)(rt, !1, "social_menu"),
                      children: (0, KB.jsx)(nB.b, {
                        name: "xmark"
                      })
                    })
                  })]
                }, rt.id)))]
              }), (0, KB.jsxs)(nM.d, {
                className: "SocialMenuBox SocialMenuRequests",
                children: [(0, KB.jsx)(UM.f, {
                  label: (0, KB.jsxs)(KB.Fragment, {
                    children: [(0, KB.jsx)(nB.b, {
                      name: OM.f
                    }), " ", tt("socialBar:requests")]
                  }),
                  meta: (0, KB.jsxs)(KB.Fragment, {
                    children: [(0, KB.jsx)(UM.b, {
                      count: gt.length
                    }), gt.length === AB.w && (0, KB.jsx)("span", {
                      className: "SocialSectionTitleLimit",
                      children: tt("socialBar:limitReached")
                    })]
                  })
                }), St && (0, KB.jsx)("div", {
                  className: "SocialMenuLoading",
                  children: (0, KB.jsx)(UB.c, {})
                }), !St && 0 === gt.length && (0, KB.jsx)(KM.c, {
                  icon: "user-check",
                  children: tt("socialBar:noFriendRequests")
                }), !St && gt.length > 0 && (0, KB.jsx)("div", {
                  className: "PlayerRows",
                  children: (0, KB.jsx)(xY.d, {
                    lazyLoadedClassName: "SocialMenuRequestsLazy",
                    observerRoot: "PlayerRows",
                    observerUpdateDeps: [gt],
                    children: gt.map(((rt, Bt) => {
                      const kt = Zt.get(rt.name);
                      return (0, KB.jsxs)(WM.d, {
                        playerSocialPreview: rt,
                        zIndex: gt.length - Bt,
                        padDefaultFocus: (0, cM.g)(nt, rt.name, Bt),
                        status: kt && (0, KB.jsx)(ZM.b, {
                          gameNameWithVariation: kt.gameNameWithVariation,
                          isPrivateLobby: kt.isPrivateLobby
                        }),
                        children: [(0, KB.jsx)(dM.h, {
                          tooltipInner: (0, KB.jsx)(KB.Fragment, {
                            children: tt("general:accept")
                          }),
                          delayShow: 0,
                          children: (0, KB.jsx)(xB.g, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              Mt((0, cM.f)(Wt, Bt)), (0, hM.f)(rt.name, !0, {
                                source: "social_menu",
                                announceFriend: !1
                              })
                            },
                            analyticsClick: {
                              id: "social.accept_friend_request",
                              value: "social_menu"
                            },
                            children: (0, KB.jsx)(nB.b, {
                              name: "check"
                            })
                          })
                        }), (0, KB.jsx)(dM.h, {
                          tooltipInner: (0, KB.jsx)(KB.Fragment, {
                            children: tt("general:decline")
                          }),
                          delayShow: 0,
                          children: (0, KB.jsx)(xB.j, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              Mt((0, cM.f)(Wt, Bt)), (0, hM.f)(rt.name, !1, {
                                source: "social_menu"
                              })
                            },
                            analyticsClick: {
                              id: "social.decline_friend_request",
                              value: "social_menu"
                            },
                            children: (0, KB.jsx)(nB.b, {
                              name: "xmark"
                            })
                          })
                        })]
                      }, `${rt.name}_${rt.isError}`)
                    }))
                  })
                })]
              }), (0, KB.jsx)(ZM.f, {}), bM.h && !St && Yt.length > 0 && (0, KB.jsxs)(nM.d, {
                className: "SocialMenuBox SocialMenuSameNetwork",
                children: [(0, KB.jsx)(UM.f, {
                  label: (0, KB.jsxs)(KB.Fragment, {
                    children: [(0, KB.jsx)(nB.b, {
                      name: "wifi"
                    }), " ", tt("socialBar:sameNetwork")]
                  }),
                  meta: (0, KB.jsx)(UM.b, {
                    count: Yt.length
                  })
                }), (0, KB.jsx)(fM.e, {
                  players: Yt,
                  friends: Nt,
                  followsLeader: rt
                })]
              })]
            }), (0, KB.jsx)("div", {
              className: "SocialMenuSide",
              children: (0, KB.jsx)(yM, {
                friends: Nt,
                loading: St,
                followsLeader: rt,
                showHiddenLocationWarning: xt
              })
            })]
          })
        })
      })
    }
    var sM = Bt(5347),
      CM = Bt(3174),
      VM = Bt(5366),
      TM = Bt(2028),
      uM = Bt(5331);
    let JM = null,
      AM = 0;
    var qM = Bt(39491),
      zM = Bt(1156),
      lM = Bt(5311);

    function oM(tt) {
      let {
        count: rt,
        claiming: Bt
      } = tt;
      const {
        t: kt
      } = (0, Dt.B)();
      return 0 === rt ? null : (0, KB.jsx)(xB.l, {
        className: "SeasonPassClaimAllButton",
        loading: Bt,
        onClick: () => {
          SL.d.claimAll().catch((tt => {
            console.error("Failed to claim all season pass rewards", tt)
          }))
        },
        children: kt("seasonPass:claimAll", {
          count: rt
        })
      })
    }

    function eM(tt) {
      let {
        view: rt,
        claiming: Bt
      } = tt;
      const {
        t: kt
      } = (0, Dt.B)(), {
        userContext: St
      } = (0, Nt.e)(), {
        config: gt,
        state: Lt,
        tier: Yt,
        xpIntoTier: dt,
        xpForNextTier: xt,
        placeholder: nt
      } = rt, Ut = Date.now(), Mt = (0, VM.r)(rt, Ut), it = Yt >= gt.tierCount, Wt = !nt && Mt && !it && xt > 0, ft = xt > 0 && !it ? Math.min(100, dt / xt * 100) : 100, Kt = (0, VM.j)(rt, Ut);
      return (0, KB.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, KB.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, KB.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, KB.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: kt("seasonPass:titleSeason", {
                season: (0, Un.K)(kt, Lt.seasonId)
              })
            }), (0, KB.jsx)(dM.e, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, KB.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, KB.jsx)("li", {
                  children: kt("seasonPass:infoEarnXp", {
                    xp: qM.e
                  })
                }), (0, KB.jsx)("li", {
                  children: kt("seasonPass:infoTiers", {
                    xp: gt.xpPerTier,
                    tiers: gt.tierCount
                  })
                }), (0, KB.jsx)("li", {
                  children: kt("seasonPass:infoTracks")
                }), (0, KB.jsx)("li", {
                  children: kt("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, KB.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, KB.jsx)(nB.b, {
              name: "hourglass"
            }), " ", Mt ? kt("seasonPass:endsIn", {
              time: (0, lM.c)((rt.endsAtMs - Ut) / 6e4)
            }) : (0, Un.e)(rt.claimEndsAtMs, kt, Ut)]
          })]
        }), (0, KB.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, KB.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, KB.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: kt("seasonPass:tier"),
              "aria-label": nt ? void 0 : `${kt("seasonPass:tier")} ${Yt}`,
              children: !nt && Yt
            }), (0, KB.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": nt ? void 0 : Math.round(ft),
              "aria-busy": nt,
              children: [(0, KB.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${ft}%`
                }
              }), (0, KB.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!nt && it && kt("seasonPass:passComplete"), Wt && kt("seasonPass:xpProgress", {
                  xp: dt,
                  xpForNextTier: xt
                })]
              })]
            }), Wt && (0, KB.jsxs)(KB.Fragment, {
              children: [(0, KB.jsx)(nB.b, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, KB.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: Yt + 1
              })]
            })]
          }), (0, KB.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [Mt && !it && Kt && (0, KB.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, KB.jsx)(nB.b, {
                name: "angles-up"
              }), " ", kt("seasonPass:xpBoostActive", {
                multiplier: Kt.multiplier,
                time: (0, lM.c)(Math.ceil((Kt.endsAtMs - Ut) / 6e4))
              })]
            }), Mt && !it && !Kt && (0, KB.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: kt("seasonPass:playToEarn")
            }), St.type === zM.c.ANONYMOUS && (0, KB.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: kt("seasonPass:logInToKeep")
            })]
          })]
        }), (0, KB.jsx)(oM, {
          count: rt.claimable.length,
          claiming: Bt
        })]
      })
    }
    var HM = Bt(5393),
      vM = Bt(5180),
      IM = Bt(39500),
      GM = Bt(39508),
      RM = Bt(39504);

    function EM(tt) {
      let {
        view: rt
      } = tt;
      const {
        t: Bt,
        selectedLanguage: St
      } = (0, Dt.B)(), {
        config: Nt,
        state: gt
      } = rt, Lt = Nt.tierCount, Yt = (0, VM.r)(rt) ? (0, sM.j)(Nt, gt.xp, Lt) : null, [dt, xt] = (0, kt.useState)(null), nt = (0, kt.useRef)(!0);
      if ((0, kt.useEffect)((() => (nt.current = !0, () => {
          nt.current = !1
        })), []), null === Yt && null === dt) return null;
      return (0, KB.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, KB.jsx)(dM.h, {
          tooltipInner: (0, KB.jsx)("div", {
            className: "CircleInfoTooltip",
            children: Bt(gt.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, KB.jsx)(xB.l, {
            loading: null !== dt,
            onClick: () => {
              null !== Yt && null === dt && (async tt => {
                const rt = (0, sM.f)(Nt, {
                  tier: Lt,
                  track: gt.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, RM.b)(Bt, St.code, rt, Lt, tt)) return;
                xt(tt);
                const kt = await (0, RM.d)(Lt, tt);
                nt.current && xt(null), null !== kt && CS.m.showMessage({
                  translationKey: kt
                })
              })(Yt)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${Lt}:${Yt}`
            },
            children: (0, KB.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [Bt("seasonPass:unlockAll"), (0, KB.jsx)("span", {
                children: "\xb7"
              }), (0, KB.jsx)(Vk.h, {
                amount: null !== Yt && void 0 !== Yt ? Yt : dt
              })]
            })
          })
        })
      })
    }
    var ti = Bt(39517),
      ri = Bt(5434),
      Bi = Bt(39177),
      ki = Bt(7318);
    const Si = {
      display: "none"
    };

    function Ni(tt) {
      const [rt, Bt] = (0, kt.useState)({
        show: tt,
        key: 0,
        hiddenKeys: []
      });
      rt.show !== tt && Bt(tt ? {
        ...rt,
        show: tt
      } : {
        show: tt,
        key: rt.key + 1,
        hiddenKeys: [...rt.hiddenKeys, rt.key]
      });
      const St = rt.hiddenKeys.length > 0;
      return (0, kt.useEffect)((() => {
        if (St) return (0, dd.c)((() => {
          Bt((tt => ({
            ...tt,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: 2e3
        })
      }), [St]), tt ? {
        keys: [...rt.hiddenKeys, rt.key],
        shownKey: rt.key
      } : {
        keys: rt.hiddenKeys,
        shownKey: null
      }
    }
    const gi = {
        left: 1,
        right: 1
      },
      Li = {
        left: 0,
        right: 0
      };

    function Yi(tt) {
      var rt, Bt;
      let {
        view: St,
        claimingKeys: gt,
        hyperWaitingCount: Lt,
        onClaim: Yt,
        hidden: dt = !1
      } = tt;
      const {
        t: xt
      } = (0, Dt.B)(), nt = (0, kt.useRef)(null), Ut = (0, kt.useRef)(null);
      (0, Mn.e)(Ut);
      const {
        config: Mt,
        tier: it,
        xpIntoTier: Wt,
        xpForNextTier: ft,
        state: Kt
      } = St, Zt = (0, Nt.e)().userContext.getOwnedCosmeticPacks(), Xt = (0, VM.r)(St), Qt = (0, GM.m)(Kt.hasHyperRank, Xt), wt = (0, kt.useRef)(!1);
      (0, kt.useLayoutEffect)((() => {
        St.placeholder || (wt.current = !1)
      }), [St.placeholder]);
      const ht = null !== (rt = null === (Bt = St.claimable[0]) || void 0 === Bt ? void 0 : Bt.tier) && void 0 !== rt ? rt : Math.min(it + 1, Mt.tierCount),
        {
          drawn: Ot,
          allDrawn: jt,
          show: Pt,
          showAll: ct
        } = (0, ki.l)(Mt.tierCount, Di, dt),
        bt = (0, kt.useRef)(null);
      (0, kt.useLayoutEffect)((() => {
        const tt = nt.current;
        if (!wt.current) {
          const rt = tt.querySelector(`[data-tier="${ht}"]`).getBoundingClientRect(),
            Bt = tt.getBoundingClientRect();
          tt.scrollLeft += rt.left - Bt.left - .3 * tt.clientWidth, tt.scrollTop += rt.top - Bt.top - .3 * tt.clientHeight, bt.current = {
            left: tt.scrollLeft,
            top: tt.scrollTop
          }
        }
        jt || Pt((0, ki.d)(tt, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [ht, St.placeholder]), (0, kt.useLayoutEffect)((() => {
        if (jt) return;
        const tt = nt.current;
        return (0, ki.h)(tt, (() => {
          Pt((0, ki.d)(tt, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [jt, Pt]), (0, Bi.c)(nt, {
        onWheel: () => {
          wt.current = !0
        }
      });
      const mt = (0, ri.d)(),
        yt = ft > 0 ? Wt / ft : 1;
      return (0, KB.jsxs)("div", {
        className: Qk()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !Kt.hasHyperRank
        }),
        style: dt ? Si : void 0,
        children: [(0, KB.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, KB.jsxs)("div", {
            className: Qk()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !Kt.hasHyperRank || Qt
            }),
            ref: Ut,
            children: [(0, KB.jsx)(vM.c, {
              track: "hyper",
              name: xt("seasonPass:hyperTrack"),
              locked: !Kt.hasHyperRank
            }), (0, KB.jsx)(GM.e, {
              waitingCount: Lt,
              hasHyperRank: Kt.hasHyperRank,
              accruing: Xt
            })]
          }), (0, KB.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, KB.jsx)(vM.c, {
              track: "free",
              name: xt("seasonPass:freeTrack")
            })
          })]
        }), (0, KB.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: nt,
          ...mt,
          onPointerDown: tt => {
            wt.current = !0, mt.onPointerDown(tt)
          },
          onScroll: tt => {
            const rt = bt.current,
              {
                scrollLeft: Bt,
                scrollTop: kt
              } = tt.currentTarget;
            jt || (null === rt || void 0 === rt ? void 0 : rt.left) === Bt && rt.top === kt || ct()
          },
          children: (0, KB.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [Mt.tiers.map((tt => {
              const rt = tt.tier,
                Bt = function(tt, rt, Bt) {
                  if (tt <= rt) return "reached";
                  return Bt && tt === rt + 1 ? "earning" : "locked"
                }(rt, it, Xt),
                kt = "earning" === Bt,
                Nt = rt === Mt.tierCount,
                Lt = function(tt, rt, Bt, kt, St) {
                  const Nt = Math.max(0, Math.min(1, St));
                  if (tt < rt) return gi;
                  const gt = kt && rt < Bt;
                  return tt === rt ? gt ? {
                    left: 1,
                    right: Math.min(1, 2 * Nt)
                  } : gi : gt && tt === rt + 1 ? {
                    left: 0 === rt ? Nt : Math.max(0, 2 * Nt - 1),
                    right: 0
                  } : Li
                }(rt, it, Mt.tierCount, Xt, yt);
              return (0, KB.jsx)(di, {
                tierRewards: tt,
                final: Nt,
                drawTiles: Nt || rt >= Ot.from && rt <= Ot.to,
                nodeState: Bt,
                roadFillLeft: Lt.left,
                roadFillRight: Lt.right,
                progress: kt ? yt : 0,
                freeState: St.tileState({
                  tier: rt,
                  track: "free"
                }),
                hyperState: St.tileState({
                  tier: rt,
                  track: "hyper"
                }),
                freeClaiming: gt.has((0, VM.z)({
                  tier: rt,
                  track: "free"
                })),
                hyperClaiming: gt.has((0, VM.z)({
                  tier: rt,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, Un.j)(Mt, {
                  tier: rt,
                  track: "free"
                }, Zt),
                hyperOwnedSuperGems: (0, Un.j)(Mt, {
                  tier: rt,
                  track: "hyper"
                }, Zt),
                hasHyperRank: Kt.hasHyperRank,
                onClaim: Yt
              }, rt)
            })), !St.placeholder && (0, KB.jsx)(EM, {
              view: St
            })]
          })
        })]
      })
    }
    const Di = 2;
    const di = (0, kt.memo)((function(tt) {
      let {
        tierRewards: rt,
        final: Bt,
        drawTiles: kt,
        nodeState: St,
        roadFillLeft: Nt,
        roadFillRight: gt,
        progress: Lt,
        freeState: Yt,
        hyperState: Dt,
        freeClaiming: dt,
        hyperClaiming: xt,
        freeOwnedSuperGems: nt,
        hyperOwnedSuperGems: Ut,
        hasHyperRank: Mt,
        onClaim: it
      } = tt;
      const {
        tier: Wt
      } = rt;
      return (0, KB.jsxs)("div", {
        className: Qk()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: Bt
        }),
        "data-tier": Wt,
        children: [(0, KB.jsx)(Ui, {
          tier: Wt,
          track: "hyper",
          reward: kt ? rt.hyper : null,
          tileState: Dt,
          claiming: xt,
          ownedSuperGems: Ut,
          hyperMark: ni(Mt, Dt),
          final: Bt,
          onClaim: it
        }), (0, KB.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, KB.jsx)(xi, {
            side: "left",
            fill: Nt
          }), (0, KB.jsx)(xi, {
            side: "right",
            fill: gt
          }), (0, KB.jsx)(ti.b, {
            tier: Wt,
            state: St,
            progress: Lt
          })]
        }), (0, KB.jsx)(Ui, {
          tier: Wt,
          track: "free",
          reward: kt ? rt.free : null,
          tileState: Yt,
          claiming: dt,
          ownedSuperGems: nt,
          hyperMark: null,
          final: Bt,
          onClaim: it
        })]
      })
    }));

    function xi(tt) {
      let {
        side: rt,
        fill: Bt
      } = tt;
      return (0, KB.jsx)("span", {
        className: Qk()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === rt,
          SeasonPassTrackRoadRight: "right" === rt,
          SeasonPassTrackRoadFilled: Bt >= 1
        }),
        children: Bt > 0 && Bt < 1 && (0, KB.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": Bt
          }
        })
      })
    }

    function ni(tt, rt) {
      return tt ? null : "claimed" === rt ? "bolt" : "padlock"
    }

    function Ui(tt) {
      let {
        tier: rt,
        track: Bt,
        reward: kt,
        tileState: St,
        claiming: Nt,
        ownedSuperGems: gt,
        hyperMark: Lt,
        final: Yt,
        onClaim: dt
      } = tt;
      const {
        t: xt
      } = (0, Dt.B)();
      return kt ? (0, KB.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Bt}`,
        children: (0, KB.jsx)(HM.d, {
          reward: kt,
          tileState: St,
          track: Bt,
          size: "large",
          onClaim: () => {
            dt({
              tier: rt,
              track: Bt
            })
          },
          claiming: Nt,
          hyperMark: Lt,
          ownedSuperGems: gt,
          onPreview: () => {
            (0, IM.k)(kt, {
              tier: rt,
              track: Bt
            })
          },
          children: Yt && (0, KB.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: xt("seasonPass:finalReward")
          })
        })
      }) : (0, KB.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Bt}`
      })
    }
    var Mi = Bt(5387),
      ii = (Bt(39525), Bt(7296)),
      Wi = Bt(5139);

    function fi(tt, rt) {
      return null === tt ? {
        name: rt("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : Ki(tt)
    }

    function Ki(tt) {
      var rt;
      return {
        name: null !== (rt = hx.c[tt].displayName) && void 0 !== rt ? rt : tt,
        previewUrl: (0, Wi.b)(tt)
      }
    }

    function Zi(tt) {
      let {
        className: rt,
        onBeforeOpen: Bt
      } = tt;
      const {
        t: kt
      } = (0, Dt.B)();
      return (0, dk.usePurchasesAllowed)() ? (0, KB.jsxs)(xB.l, {
        className: rt,
        onClick: () => {
          null === Bt || void 0 === Bt || Bt(), (0, Yk.m)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, KB.jsx)(nB.b, {
          name: "gift"
        }), " ", kt("store:sendGift")]
      }) : null
    }

    function Xi(tt, rt, Bt) {
      let kt = null;
      return null !== Bt && (kt = Bt.unlocked[rt] ? 0 : tt.superGems - Bt.superGems), {
        pack: tt.pack,
        earnedBy: (0, KB.jsx)(Vk.h, {
          amount: tt.superGems
        }),
        toGo: kt
      }
    }

    function Qi(tt, rt) {
      (0, IM.i)((0, KB.jsx)(wi, {
        prize: tt,
        accruing: rt
      }))
    }

    function wi(tt) {
      let {
        prize: {
          pack: rt,
          earnedBy: Bt,
          toGo: St,
          topPlaces: Nt
        },
        accruing: gt
      } = tt;
      const {
        t: Lt
      } = (0, Dt.B)(), Yt = null !== (0, SL.g)() && gt, dt = fi(rt, Lt), xt = (0, kt.useMemo)((() => null === rt ? null : (0, Un.k)(rt)), [rt]), nt = function(tt, rt, Bt) {
        if (null === rt) return null;
        if (0 === rt) return tt("seasonPass:giftingUnlocked");
        return Bt ? tt("seasonPass:giftingPreviewLocked", {
          superGems: rt.toLocaleString()
        }) : tt("seasonPass:seasonOver")
      }(Lt, St, Yt);
      return (0, KB.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, KB.jsx)(lU.e, {
          children: dt.name
        }), (0, KB.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, KB.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: Bt
          }), (0, KB.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, KB.jsx)(nB.b, {
              name: "gift"
            }), Lt("seasonPass:giftingTab")]
          })]
        }), (0, KB.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== xt && (0, KB.jsx)(IM.d, {
            outfit: xt
          }), null === xt && (0, KB.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, KB.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== dt.previewUrl && (0, KB.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: dt.previewUrl,
                alt: "",
                draggable: !1
              }), null === dt.previewUrl && (0, KB.jsx)(nB.b, {
                name: "crown"
              })]
            })
          })]
        }), null === rt && (0, KB.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: Lt(Yt ? "seasonPass:giftingUltraCharacterText" : "seasonPass:giftingUltraCharacterOverText")
        }), null !== rt && void 0 !== Nt && (0, KB.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, KB.jsx)(Zn.e, {
            tier: hx.c[rt].tier
          }), Lt(Yt ? "seasonPass:giftingTopPrizeText" : "seasonPass:giftingTopPrizeOverText", {
            places: Nt
          })]
        }), null !== nt && (0, KB.jsxs)("div", {
          className: Qk()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === St
          }),
          children: [(0, KB.jsx)(nB.b, {
            name: 0 === St ? "check" : "lock"
          }), nt]
        }), 0 !== St && Yt && (0, KB.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, KB.jsx)(Zi, {
            onBeforeOpen: IM.f
          })
        })]
      })
    }
    var Oi = Bt(5531);

    function ji(tt) {
      let {
        config: rt,
        own: Bt,
        accruing: kt,
        endsAtMs: St
      } = tt;
      const {
        t: Nt,
        selectedLanguage: gt
      } = (0, Dt.B)(), Lt = (0, dk.usePurchasesAllowed)(), Yt = (0, Oi.e)(kt && Lt), dt = St + 1743e5;
      let xt = Nt("seasonPass:giftingExplainerText");
      if (!kt && (0, uM.w)() < dt + 21e5) {
        const tt = (0, Dt.e)(gt.code, "seasonPass:giftingOverResultsText", dt, {
          day: "numeric",
          month: "short"
        });
        xt = Nt("seasonPass:giftingOverResultsText", {
          date: tt
        })
      } else kt || (xt = Nt("seasonPass:giftingOverText"));
      return (0, KB.jsxs)(hk.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, KB.jsxs)("div", {
          children: [(0, KB.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, KB.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: Nt("seasonPass:giftingExplainerTitle")
            }), (0, KB.jsx)(dM.e, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, KB.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, KB.jsx)("li", {
                  children: Nt(kt ? "seasonPass:giftingUltraCharacterText" : "seasonPass:giftingUltraCharacterOverText")
                }), (0, KB.jsx)("li", {
                  children: Nt("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, KB.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: xt
          })]
        }), (0, KB.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [rt.tiers.map(((tt, rt) => (0, KB.jsx)(Pi, {
            prize: Xi(tt, rt, Bt),
            accruing: kt
          }, tt.pack))), (0, KB.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), rt.topPacks.map(((tt, rt) => {
            let {
              pack: St,
              places: gt
            } = tt;
            return (0, KB.jsx)(Pi, {
              prize: {
                pack: St,
                earnedBy: Nt("seasonPass:giftingTopPlaces", {
                  places: gt
                }),
                toGo: null !== Bt && void 0 !== Bt && Bt.topPacksOwned[rt] ? 0 : null,
                topPlaces: gt
              },
              accruing: kt
            }, St)
          })), (0, KB.jsx)(Pi, {
            prize: {
              pack: null,
              earnedBy: Nt("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: kt
          })]
        }), kt && (0, KB.jsx)(Zi, {
          className: "SeasonGiftingExplainerCta"
        }), Yt && (0, KB.jsx)(Oi.b, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function Pi(tt) {
      let {
        prize: rt,
        accruing: Bt
      } = tt;
      const {
        t: kt
      } = (0, Dt.B)(), St = fi(rt.pack, kt);
      return (0, KB.jsxs)("button", {
        type: "button",
        className: Qk()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === rt.pack
        }),
        onClick: () => {
          Qi(rt, Bt)
        },
        children: [(0, KB.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== St.previewUrl && (0, KB.jsx)("img", {
            src: St.previewUrl,
            alt: "",
            draggable: !1
          }), null === St.previewUrl && (0, KB.jsx)(nB.b, {
            name: "crown"
          })]
        }), (0, KB.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: St.name
        }), (0, KB.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: rt.earnedBy
        })]
      })
    }
    Bt(39533);
    var ci = Bt(4373),
      bi = Bt(5341),
      mi = Bt(5068);

    function yi(tt) {
      var rt, Bt;
      let {
        leaderboard: kt,
        config: St,
        accruing: gt
      } = tt;
      const {
        t: Lt
      } = (0, Dt.B)(), Yt = (0, ii.g)(kt), dt = (0, Wi.b)((0, ci.h)(St).pack), {
        userContext: xt
      } = (0, Nt.e)(), nt = (0, ci.n)(St.tiers, kt.own.superGems, xt.playerHasRank("developer"), !0 === kt.totalsForAll) ? kt.own.superGems : null, Ut = St.tiers.length, Mt = void 0 !== kt.around && kt.around.length > 0 ? kt.around : null, it = null !== Mt && Mt[0].rank > (null !== (rt = null === (Bt = kt.entries.at(-1)) || void 0 === Bt ? void 0 : Bt.rank) && void 0 !== rt ? rt : 0) + 1;
      return (0, KB.jsxs)(hk.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, KB.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: Lt("seasonPass:giftingLeaderboard")
        }), 0 === kt.entries.length && (0, KB.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: Lt(gt ? "seasonPass:giftingEmpty" : "seasonPass:seasonOver")
        }), kt.entries.length > 0 && (0, KB.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: kt.entries.map((tt => (0, KB.jsx)(Fi, {
            entry: tt,
            totalsForAll: !0 === kt.totalsForAll,
            config: St,
            accruing: gt,
            topPackUrl: dt,
            lastTier: Ut
          }, tt.player.name)))
        }), null !== Mt && (0, KB.jsxs)("div", {
          className: Qk()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === kt.totalsForAll
          }),
          children: [it && (0, KB.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, KB.jsx)(nB.b, {
              name: "ellipsis"
            })
          }), (0, KB.jsx)("ol", {
            className: Qk()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !it
            }),
            role: "list",
            children: Mt.map((tt => (0, KB.jsx)(Fi, {
              entry: tt,
              totalsForAll: !0 === kt.totalsForAll,
              config: St,
              accruing: gt,
              topPackUrl: dt,
              lastTier: Ut
            }, tt.player.name)))
          })]
        }), null === Mt && null !== Yt && (0, KB.jsxs)("div", {
          className: Qk()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === kt.totalsForAll
          }),
          children: ["number" === typeof Yt && (0, KB.jsxs)(KB.Fragment, {
            children: [(0, KB.jsx)("span", {
              className: "SeasonGiftingRank",
              children: Yt.toLocaleString()
            }), (0, KB.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: Lt("seasonPass:giftingYou")
            })]
          }), "unnumbered" === Yt && (0, KB.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: Lt("seasonPass:giftingYou")
          }), "unranked" === Yt && (0, KB.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: Lt("seasonPass:giftingNotRanked", {
              places: bi.i.toLocaleString()
            })
          }), (0, KB.jsx)(Ci, {
            superGems: nt,
            lastTier: Ut
          })]
        })]
      })
    }

    function Fi(tt) {
      let {
        entry: rt,
        totalsForAll: Bt,
        config: kt,
        accruing: St,
        topPackUrl: Nt,
        lastTier: gt
      } = tt;
      const {
        t: Lt
      } = (0, Dt.B)();
      return (0, KB.jsxs)("li", {
        className: Qk()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: rt.isOwn,
          SeasonGiftingRowTop: null !== rt.topPlace
        }),
        children: [(0, KB.jsx)("span", {
          className: "SeasonGiftingRank",
          children: rt.rank.toLocaleString()
        }), (0, KB.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, KB.jsx)(mi.i, {
            playerSocialPreview: {
              ...rt.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), Bt && (0, KB.jsx)(si, {
          topPlace: rt.topPlace,
          config: kt,
          accruing: St
        }), !Bt && (0, KB.jsxs)(KB.Fragment, {
          children: [1 === rt.topPlace && (0, KB.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: Lt("seasonPass:giftingWinsCharacter"),
            "aria-label": Lt("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, KB.jsx)(nB.b, {
              name: "crown"
            })
          }), null !== rt.topPlace && null !== Nt && (0, KB.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: Nt,
            alt: Lt("seasonPass:giftingWinsCape"),
            title: Lt("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, KB.jsx)(Ci, {
          superGems: rt.superGems,
          lastTier: gt
        })]
      })
    }
    const ai = {
      seasonGifting1GiftBot: "robot"
    };

    function si(tt) {
      let {
        topPlace: rt,
        config: Bt,
        accruing: kt
      } = tt;
      const {
        t: St
      } = (0, Dt.B)(), gt = (0, Nt.e)().userContext.getOwnedCosmeticPacks();
      if (null === rt) return null;
      const Lt = [];
      1 === rt && Lt.push({
        key: "ultra",
        name: St("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: St("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const Yt = [...Bt.topPacks].sort(((tt, rt) => tt.places - rt.places));
      for (const {
          pack: Nt,
          places: Dt
        }
        of Yt)
        if (rt <= Dt) {
          var dt;
          const tt = Ki(Nt);
          Lt.push({
            key: Nt,
            name: tt.name,
            previewUrl: tt.previewUrl,
            icon: null !== (dt = ai[Nt]) && void 0 !== dt ? dt : null,
            prize: {
              pack: Nt,
              earnedBy: St("seasonPass:giftingTopPlaces", {
                places: Dt
              }),
              toGo: gt.includes(Nt) ? 0 : null,
              topPlaces: Dt
            }
          })
        } return (0, KB.jsx)(KB.Fragment, {
        children: Lt.map((tt => {
          let {
            key: rt,
            name: Bt,
            previewUrl: St,
            icon: Nt,
            prize: gt
          } = tt;
          return (0, KB.jsxs)("button", {
            type: "button",
            className: Qk()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === Nt
            }),
            title: Bt,
            "aria-label": Bt,
            onClick: () => {
              Qi(gt, kt)
            },
            children: [null !== Nt && (0, KB.jsx)(nB.b, {
              name: Nt
            }), null === Nt && null !== St && (0, KB.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: St,
              alt: "",
              draggable: !1
            })]
          }, rt)
        }))
      })
    }

    function Ci(tt) {
      let {
        superGems: rt,
        lastTier: Bt
      } = tt;
      const {
        t: kt
      } = (0, Dt.B)();
      return null === rt ? (0, KB.jsx)(dM.e, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: kt("seasonPass:giftingTotalsHidden", {
          tier: Bt
        })
      }) : (0, KB.jsx)(Vk.h, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: rt
      })
    }

    function Vi(tt) {
      var rt, Bt;
      let {
        config: St,
        own: Nt,
        accruing: gt
      } = tt;
      const {
        t: Lt
      } = (0, Dt.B)(), Yt = null !== (rt = null === Nt || void 0 === Nt ? void 0 : Nt.superGems) && void 0 !== rt ? rt : 0, dt = null !== (Bt = null === Nt || void 0 === Nt ? void 0 : Nt.unlocked) && void 0 !== Bt ? Bt : [], xt = St.tiers[St.tiers.length - 1], nt = null !== Nt && dt.every(Boolean), Ut = Math.min((0, ci.d)(St.tiers, Yt), St.tiers.length - 1);
      return (0, KB.jsxs)(hk.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, KB.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, KB.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: Lt("seasonPass:giftingYourGifts")
          }), nt && gt && (0, KB.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: Lt("seasonPass:giftingAllUnlocked")
          }), !gt && (0, KB.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: Lt("seasonPass:seasonOver")
          })]
        }), null !== Nt && (0, KB.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": Lt("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": xt.superGems,
          "aria-valuenow": Math.min(Yt, xt.superGems),
          "aria-valuetext": Lt("seasonPass:giftingTotalA11y", {
            superGems: Yt.toLocaleString()
          })
        }), (0, KB.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: St.tiers.map(((tt, rt) => {
            const Bt = Ki(tt.pack),
              Dt = (0, ii.c)(St.tiers, rt, Yt);
            return (0, KB.jsxs)(kt.Fragment, {
              children: [(0, KB.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, KB.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * Dt + "%"
                  }
                }), null !== Nt && rt === Ut && (0, KB.jsx)(hk.d, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": Dt
                  },
                  children: (0, KB.jsx)(Vk.h, {
                    amount: Yt
                  })
                })]
              }), (0, KB.jsxs)("button", {
                type: "button",
                className: Qk()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: dt[rt]
                }),
                onClick: () => {
                  Qi(Xi(tt, rt, Nt), gt)
                },
                children: [(0, KB.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, KB.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: Lt("seasonPass:previewTier", {
                      tier: rt + 1
                    })
                  }), null !== Bt.previewUrl && (0, KB.jsx)("img", {
                    src: Bt.previewUrl,
                    alt: "",
                    draggable: !1
                  }), dt[rt] && (0, KB.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: Lt("seasonPass:giftingUnlocked"),
                    children: (0, KB.jsx)(nB.b, {
                      name: "check"
                    })
                  })]
                }), (0, KB.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: Bt.name
                }), (0, KB.jsx)(Vk.h, {
                  className: "SeasonGiftingRoadAmount",
                  amount: tt.superGems
                })]
              })]
            }, tt.pack)
          }))
        })]
      })
    }

    function Ti(tt) {
      let {
        message: rt,
        onRetry: Bt
      } = tt;
      const {
        t: kt
      } = (0, Dt.B)();
      return (0, KB.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, KB.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: rt
        }), (0, KB.jsx)(xB.g, {
          className: "SeasonPassScreenRetry",
          onClick: Bt,
          children: kt("seasonPass:retry")
        })]
      })
    }
    var ui = Bt(7304);

    function Ji(tt) {
      let {
        seasonId: rt,
        config: Bt,
        accruing: kt,
        endsAtMs: St
      } = tt;
      const {
        t: gt
      } = (0, Dt.B)(), {
        state: Lt,
        retry: Yt
      } = (0, ui.c)(rt, !0), dt = (0, Nt.e)().userContext.getOwnedCosmeticPacks(), xt = "loaded" === Lt.status ? {
        superGems: Lt.leaderboard.own.superGems,
        unlocked: (0, ii.k)(Bt.tiers, Lt.leaderboard.own.superGems, dt),
        topPacksOwned: Bt.topPacks.map((tt => {
          let {
            pack: rt
          } = tt;
          return dt.includes(rt)
        }))
      } : null;
      return (0, KB.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, KB.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === Lt.status && (0, KB.jsxs)(KB.Fragment, {
            children: [(0, KB.jsx)(Vi, {
              config: Bt,
              own: null,
              accruing: kt
            }), (0, KB.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, KB.jsx)(UB.c, {})
            })]
          }), "error" === Lt.status && (0, KB.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, KB.jsx)(Ti, {
              message: gt("seasonPass:errorLoadGifting"),
              onRetry: Yt
            })
          }), "loaded" === Lt.status && null !== xt && (0, KB.jsxs)(KB.Fragment, {
            children: [(0, KB.jsx)(Vi, {
              config: Bt,
              own: xt,
              accruing: kt
            }), (0, KB.jsx)(yi, {
              leaderboard: Lt.leaderboard,
              config: Bt,
              accruing: kt
            })]
          })]
        }), (0, KB.jsx)(ji, {
          config: Bt,
          own: xt,
          accruing: kt,
          endsAtMs: St
        })]
      })
    }
    var Ai = Bt(10700);

    function qi(tt) {
      let {
        show: rt
      } = tt;
      const {
        keys: Bt,
        shownKey: kt
      } = Ni(rt);
      return (0, KB.jsx)(KB.Fragment, {
        children: Bt.map((tt => (0, KB.jsx)(zi, {
          show: tt === kt
        }, tt)))
      })
    }

    function zi(tt) {
      let {
        show: rt
      } = tt;
      const {
        t: Bt
      } = (0, Dt.B)(), St = (0, SL.j)();
      (0, kt.useEffect)((() => rt ? IM.f : void 0), [rt]);
      const [gt, Lt] = (0, CM.g)(rt, (tt => {
        (0, Ct.reportAnalyticsClick)({
          id: "season_pass.open",
          value: tt
        })
      })), {
        userContext: Yt
      } = (0, Nt.e)(), dt = "loaded" === St.status ? St.view : "noSeason" === St.status ? null : function(tt) {
        var rt;
        let Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const kt = (0, uM.w)(Bt),
          St = (0, TM.g)(kt);
        if (null === St) return null;
        if ((null === (rt = JM) || void 0 === rt ? void 0 : rt.config) !== St || JM.state.hasHyperRank !== tt || AM !== (0, uM.d)()) {
          AM = (0, uM.d)();
          const rt = {
            seasonId: St.seasonId,
            seasonNumber: St.seasonNumber,
            xp: 0,
            endsInMs: St.endsAtMs - kt,
            claimEndsInMs: St.endsAtMs + St.claimGraceMs - kt,
            hasHyperRank: tt,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          JM = {
            ...(0, VM.f)(St, rt, Bt),
            claimable: [],
            placeholder: !0
          }
        }
        return JM
      }(Yt.getPlayerRanks().includes("hyper"));
      return (0, KB.jsxs)(dB.b, {
        className: "SeasonPassScreen",
        style: rt ? void 0 : Si,
        bleed: !0,
        children: [null === dt && "loading" === St.status && (0, KB.jsx)(UB.c, {}), null === dt && "error" === St.status && (0, KB.jsx)(li, {}), "noSeason" === St.status && (0, KB.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, KB.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, Un.i)(Bt)
          })
        }), null !== dt && (0, KB.jsx)(ei, {
          show: rt,
          view: dt,
          claimingKeys: "loaded" === St.status ? St.claimingKeys : oi,
          loadFailed: "error" === St.status,
          tab: gt,
          onTabChange: Lt
        })]
      })
    }

    function li() {
      const {
        t: tt
      } = (0, Dt.B)();
      return (0, KB.jsx)(Ti, {
        message: tt("seasonPass:errorLoad"),
        onRetry: () => {
          SL.d.retry()
        }
      })
    }
    const oi = new Set;

    function ei(tt) {
      let {
        show: rt,
        view: Bt,
        claimingKeys: St,
        loadFailed: Nt,
        tab: gt,
        onTabChange: Lt
      } = tt;
      const {
        t: Yt
      } = (0, Dt.B)(), dt = Bt.config.gifting, xt = null !== dt && "gifting" === gt, nt = (0, VM.g)(Bt), Ut = St.size > 0, Mt = (0, Mi.x)(), it = (0, kt.useRef)({
        view: Bt,
        itemsEnabled: Mt
      });
      it.current = {
        view: Bt,
        itemsEnabled: Mt
      };
      const Wt = (0, kt.useCallback)((tt => {
          const {
            view: rt,
            itemsEnabled: Bt
          } = it.current, kt = (0, sM.f)(rt.config, tt);
          null !== kt && (0, VM.v)(kt, rt, Bt) ? (0, IM.k)(kt, tt) : function(tt) {
            SL.d.claim(tt).catch((tt => {
              console.error("Failed to claim season pass reward", tt)
            }))
          }(tt)
        }), []),
        {
          body: ft,
          pageTabs: Kt
        } = (0, kt.useContext)(DB.k);
      (0, Ai.d)(ft, rt && null !== dt && Kt, (tt => {
        Lt(1 === tt ? "gifting" : "pass")
      }));
      const {
        keys: Zt,
        shownKey: Xt
      } = Ni(!xt && !Nt);
      return (0, KB.jsxs)("div", {
        className: Qk()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: xt,
          SeasonPassScreenPlaceholder: Bt.placeholder
        }),
        children: [(0, KB.jsx)(eM, {
          view: Bt,
          claiming: Ut
        }), rt && null !== dt && !Kt && (0, KB.jsx)(Zd.d, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: Yt("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: Yt("seasonPass:giftingTab")
          }],
          value: gt,
          ariaLabel: Yt("seasonPass:title"),
          onChange: Lt,
          swipeable: !0
        }), xt && (0, KB.jsx)(Ji, {
          seasonId: Bt.state.seasonId,
          config: dt,
          accruing: (0, VM.r)(Bt),
          endsAtMs: Bt.config.endsAtMs
        }, Bt.state.seasonId), !xt && Nt && (0, KB.jsx)(li, {}), Zt.map((tt => {
          const Nt = !rt || tt !== Xt;
          return (0, KB.jsxs)(kt.Fragment, {
            children: [(0, KB.jsx)(Yi, {
              view: Bt,
              claimingKeys: St,
              hyperWaitingCount: nt,
              onClaim: Wt,
              hidden: Nt
            }), (0, KB.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: Nt ? Si : void 0,
              children: [(0, KB.jsx)(oM, {
                count: Bt.claimable.length,
                claiming: Ut
              }), (0, KB.jsx)(GM.e, {
                waitingCount: nt,
                hasHyperRank: Bt.state.hasHyperRank,
                accruing: (0, VM.r)(Bt)
              })]
            })]
          }, tt)
        }))]
      })
    }
    var Hi = Bt(4823);

    function vi() {
      return (0, KB.jsx)(Hi.e, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }
    var Ii = Bt(1550);

    function Gi(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return Bt => (0, KB.jsxs)(KB.Fragment, {
        children: [(0, KB.jsx)("span", {
          className: Bt,
          children: tt
        }), rt]
      })
    }

    function Ri(tt) {
      return (0, it.t)((0, it.F)(tt))
    }

    function Ei() {
      const {
        t: tt
      } = (0, Dt.B)(), {
        gameState: rt
      } = (0, Ut.j)(["gameState"]), Bt = (0, SL.m)(), kt = tx(), St = !!(0, Lt.n)("canCustomiseChar"), Nt = (0, kx.d)(), gt = "inGame" === rt, dt = tt => () => {
        Mt.g.openPage(tt)
      }, xt = [{
        key: Ri(ft.j.SETTINGS),
        page: ft.j.SETTINGS,
        seasonPassTab: null,
        icon: "gear",
        title: tt("general:settings"),
        name: Gi(tt("general:settings")),
        open: dt(ft.j.SETTINGS),
        Shown: null
      }];
      if (gt && !St || xt.push({
          key: Ri(ft.j.CUSTOMISATION),
          page: ft.j.CUSTOMISATION,
          seasonPassTab: null,
          icon: "shirt",
          title: tt("general:customize"),
          name: Gi(tt("general:customize")),
          open: dt(ft.j.CUSTOMISATION),
          Shown: null
        }), Yt.featureFlags.useSocialFeatures && xt.push({
          key: Ri(ft.j.SOCIAL),
          page: ft.j.SOCIAL,
          seasonPassTab: null,
          icon: "user-group",
          title: tt("socialBar:social"),
          name: Gi(tt("socialBar:social"), (0, KB.jsx)(Kx.c, {})),
          open: () => {
            (0, Ct.reportAnalyticsClick)({
              id: "social.open_menu",
              value: "menu_tab"
            }), Mt.g.openPage(ft.j.SOCIAL)
          },
          Shown: null
        }), Bt) {
        const rt = null !== Bt.gifting;
        xt.push({
          key: Ri(ft.j.SEASON_PASS),
          page: ft.j.SEASON_PASS,
          seasonPassTab: rt ? "pass" : null,
          icon: "ticket-perforated",
          title: tt("seasonPass:title"),
          name: Gi(tt("seasonPass:title")),
          open: () => {
            (0, CM.c)("menuTab")
          },
          Shown: null
        }), rt && xt.push({
          key: `${Ri(ft.j.SEASON_PASS)}_gifting`,
          page: ft.j.SEASON_PASS,
          seasonPassTab: "gifting",
          icon: "gift",
          title: tt("seasonPass:giftingTab"),
          name: Gi(tt("seasonPass:giftingTab")),
          open: () => {
            (0, CM.c)("menuTab", "gifting")
          },
          Shown: null
        })
      }
      if (Pd) {
        const {
          Label: tt,
          Shown: rt
        } = Pd;
        xt.push({
          key: Ri(ft.x),
          page: ft.x,
          seasonPassTab: null,
          icon: "trophy",
          title: null,
          name: rt => (0, KB.jsx)(tt, {
            nameClassName: rt
          }),
          open: dt(ft.x),
          Shown: rt
        })
      }
      return kt.shown && xt.push({
        key: Ri(ft.j.COSMETIC_SHOP),
        page: ft.j.COSMETIC_SHOP,
        seasonPassTab: null,
        icon: "store",
        title: tt("store:title"),
        name: Gi(tt("store:title"), (0, KB.jsx)(rx, {
          badge: kt.badge
        })),
        open: dt(ft.j.COSMETIC_SHOP),
        Shown: null
      }), Nt && xt.push({
        key: Ri(ft.j.LOBBY_LEADERBOARD),
        page: ft.j.LOBBY_LEADERBOARD,
        seasonPassTab: null,
        icon: Bx.k.icon,
        title: tt("general:lobby"),
        name: Gi(tt("general:lobby")),
        open: Bx.k.open,
        Shown: null
      }), xt
    }

    function tW(tt) {
      let {
        entry: rt,
        children: Bt
      } = tt;
      const {
        Shown: kt
      } = rt;
      return null === kt ? (0, KB.jsx)(KB.Fragment, {
        children: Bt
      }) : (0, KB.jsx)(kt, {
        children: Bt
      })
    }

    function rW(tt, rt, Bt) {
      return tt.page === rt && (null === tt.seasonPassTab || tt.seasonPassTab === Bt)
    }
    var BW = Bt(1357);
    const kW = ["full", "named", "compact", "icons"];

    function SW(tt) {
      var rt;
      let {
        entry: Bt,
        open: kt,
        joined: St,
        inGame: Nt
      } = tt;
      const gt = {
          ...Nt ? {
            role: "button"
          } : (0, xB.jb)({
            focusOnClick: !1
          }),
          ...Ii.f
        },
        Lt = (0, bD.e)((tt => {
          (0, xB.db)(tt.currentTarget), kt || Bt.open()
        }), "pointerup");
      return (0, KB.jsxs)("div", {
        ...gt,
        ...(0, Ct.getAnalyticsClickAttributes)({
          id: "menu.page_tab",
          value: Bt.key
        }, kt),
        onPointerDown: tt => {
          gt.onPointerDown(tt), Lt.onPointerDown(tt)
        },
        onPointerUp: tt => {
          gt.onPointerUp(tt), Lt.onPointerUp(tt)
        },
        onClick: Lt.onClick,
        title: null !== (rt = Bt.title) && void 0 !== rt ? rt : void 0,
        "aria-current": kt ? "page" : void 0,
        "data-pad-tab": !0,
        "data-pad-selected": kt ? "true" : void 0,
        className: Qk()("MenuPageTab", {
          MenuPageTabOpen: kt,
          MenuPageTabJoined: St
        }),
        children: [(0, KB.jsx)(nB.b, {
          name: Bt.icon,
          fixedWidth: !0
        }), Bt.name("MenuPageTabName")]
      })
    }

    function NW(tt) {
      let {
        page: rt
      } = tt;
      const {
        t: Bt
      } = (0, Dt.B)(), {
        gameState: St
      } = (0, Ut.j)(["gameState"]), Nt = Ei(), gt = (0, CM.i)(), [Lt, Yt] = (0, kt.useState)(null), [dt, xt] = (0, kt.useState)(null);
      ! function(tt, rt) {
        (0, kt.useLayoutEffect)((() => {
          if (!tt || !rt) return;
          const Bt = tt.parentElement,
            kt = () => rt.offsetWidth <= tt.clientWidth + 1,
            St = new ResizeObserver((() => {
              var tt;
              if ((0, BW.v)(window.innerWidth, window.innerHeight)) return void(Bt.dataset.pageTabs = "dropdown");
              let rt = kW.indexOf(null !== (tt = Bt.dataset.pageTabs) && void 0 !== tt ? tt : "");
              if (-1 === rt && (rt = void 0 === Bt.dataset.pageTabs ? 0 : kW.length - 1, Bt.dataset.pageTabs = kW[rt]), kt()) {
                for (; rt > 0; rt--)
                  if (Bt.dataset.pageTabs = kW[rt - 1], !kt()) return void(Bt.dataset.pageTabs = kW[rt])
              } else {
                for (rt++; rt < kW.length; rt++)
                  if (Bt.dataset.pageTabs = kW[rt], kt()) return;
                Bt.dataset.pageTabs = "dropdown"
              }
            }));
          St.observe(Bt), St.observe(tt), St.observe(rt);
          for (const rt of Bt.children)
            if (rt !== tt) {
              St.observe(rt);
              for (const tt of rt.children) St.observe(tt)
            } return () => {
            St.disconnect(), delete Bt.dataset.pageTabs
          }
        }), [tt, rt])
      }(Lt, dt);
      const nt = "inGame" === St;
      return (0, KB.jsx)("div", {
        ref: Yt,
        className: "MenuPageTabs",
        children: (0, KB.jsx)("div", {
          ref: xt,
          className: "MenuPageTabsRow",
          role: "group",
          "aria-label": Bt("settingsMenu:menuPages"),
          "data-pad-tabs": "1",
          children: Nt.map(((tt, Bt) => (0, KB.jsx)(tW, {
            entry: tt,
            children: (0, KB.jsx)(SW, {
              entry: tt,
              open: rW(tt, rt, gt),
              joined: Bt > 0 && Nt[Bt - 1].page === tt.page,
              inGame: nt
            })
          }, tt.key)))
        })
      })
    }
    var gW = Bt(2127);

    function LW(tt) {
      let {
        entryKey: rt,
        onCount: Bt
      } = tt;
      return (0, kt.useEffect)((() => (Bt(rt, 1), () => {
        Bt(rt, -1)
      })), [rt, Bt]), null
    }

    function YW(tt) {
      let {
        entry: rt,
        onTouchPick: Bt
      } = tt;
      const kt = (0, bD.e)((() => {
        Bt(rt)
      }), "pointerup");
      return (0, KB.jsxs)("div", {
        ...Ii.f,
        onPointerDown: tt => {
          Ii.f.onPointerDown(tt), kt.onPointerDown(tt)
        },
        onPointerUp: tt => {
          Ii.f.onPointerUp(tt), kt.onPointerUp(tt)
        },
        className: "MenuPageTabsDropdownRow",
        children: [(0, KB.jsx)(nB.b, {
          name: rt.icon,
          fixedWidth: !0
        }), rt.name("MenuPageTabsDropdownRowName")]
      })
    }

    function DW(tt) {
      var rt, Bt;
      let {
        page: St
      } = tt;
      const {
        t: Nt
      } = (0, Dt.B)(), {
        gameState: gt
      } = (0, Ut.j)(["gameState"]), Lt = Ei(), Yt = (0, CM.i)(), dt = (0, kt.useRef)(null), [xt, nt] = (0, kt.useState)((() => new Map)), Mt = (0, kt.useCallback)(((tt, rt) => {
        nt((Bt => {
          var kt;
          return new Map(Bt).set(tt, (null !== (kt = Bt.get(tt)) && void 0 !== kt ? kt : 0) + rt)
        }))
      }), []);
      (0, kt.useEffect)((() => {
        const tt = dt.current;
        return (0, gW.d)((() => (0, gW.u)() && (0, iS.h)(tt)))
      }), []), (0, kt.useEffect)((() => {
        const tt = dt.current,
          rt = new ResizeObserver((rt => {
            let [Bt] = rt;
            0 === Bt.contentRect.height && (0, iS.h)(tt)
          }));
        return rt.observe(tt), () => {
          rt.disconnect()
        }
      }), []);
      const it = Lt.filter((tt => null !== tt.Shown)),
        Wt = Lt.filter((tt => {
          var rt;
          return null === tt.Shown || (null !== (rt = xt.get(tt.key)) && void 0 !== rt ? rt : 0) > 0
        })),
        ft = Lt.find((tt => rW(tt, St, Yt))),
        Kt = tt => {
          tt !== ft && ((0, Ct.reportAnalyticsClick)({
            id: "menu.page_tab",
            value: tt.key
          }), tt.open())
        },
        Zt = tt => {
          (0, iS.h)(dt.current), Kt(tt)
        };
      return (0, KB.jsxs)("div", {
        ref: dt,
        className: "MenuPageTabsDropdown",
        onPointerDownCapture: tt => {
          (0, xB.db)(tt.currentTarget)
        },
        children: [it.map((tt => (0, KB.jsx)(tW, {
          entry: tt,
          children: (0, KB.jsx)(LW, {
            entryKey: tt.key,
            onCount: Mt
          })
        }, tt.key))), (0, KB.jsx)(iS.e, {
          options: Wt.map((tt => ({
            value: tt.key,
            label: (0, KB.jsx)(YW, {
              entry: tt,
              onTouchPick: Zt
            })
          }))),
          value: null !== (rt = null === ft || void 0 === ft ? void 0 : ft.key) && void 0 !== rt ? rt : "",
          label: (0, KB.jsxs)(KB.Fragment, {
            children: [(0, KB.jsx)(nB.b, {
              name: null !== (Bt = null === ft || void 0 === ft ? void 0 : ft.icon) && void 0 !== Bt ? Bt : "layer-group",
              fixedWidth: !0
            }), (0, KB.jsxs)("span", {
              className: "MenuPageTabsDropdownCurrent",
              children: [null === ft || void 0 === ft ? void 0 : ft.name("MenuPageTabsDropdownName"), void 0 === ft && (0, KB.jsx)("span", {
                className: "MenuPageTabsDropdownName",
                children: Nt("settingsMenu:menuPages")
              })]
            })]
          }),
          keyboard: "inGame" !== gt,
          controlClassName: "MenuPageTabsDropdownControl",
          menuClassName: "MenuPageTabsDropdownMenu",
          onChange: tt => {
            const rt = Wt.find((rt => rt.key === tt.value));
            Kt(rt)
          }
        })]
      })
    }
    var dW = Bt(39536),
      xW = Bt(4254),
      nW = Bt(39539),
      UW = Bt(39546),
      MW = Bt(6103),
      iW = Bt(39555),
      WW = Bt(1330);
    const fW = (0, kt.lazy)((() => Promise.all([Bt.e(152), Bt.e(266), Bt.e(267)]).then((() => Bt(42574))).then((tt => ({
      default: tt.CodeEditor
    })))));

    function KW() {
      Mt.g.openPage(ft.j.WORLD_CODE)
    }

    function ZW() {
      null === Mt.g.topDialog() ? Mt.g.close() : Mt.g.closePage(ft.j.WORLD_CODE)
    }
    const XW = (0, kt.memo)((function(tt) {
        let {
          show: rt
        } = tt;
        const {
          gameState: Bt
        } = (0, Ut.j)(["gameState"]);
        return "inGame" === Bt && (0, KB.jsx)(kt.Suspense, {
          fallback: null,
          children: (0, KB.jsx)(fW, {
            show: rt,
            onOpen: KW,
            onClose: ZW,
            isLobbyCode: !0
          })
        })
      })),
      QW = (0, Od.b)() ? (0, kt.lazy)((() => Promise.all([Bt.e(315), Bt.e(309), Bt.e(313), Bt.e(317), Bt.e(350), Bt.e(351)]).then((() => Bt(44553))))) : null,
      wW = (0, kt.memo)((function() {
        const {
          t: tt
        } = (0, Dt.B)(), {
          gameState: rt,
          crosshairGameView: Bt,
          everythingMenuOverLoadingScreen: gt,
          worldPanelHud: Lt
        } = (0, Ut.j)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), dt = (0, dW.d)("legacyNavigationBar"), xt = (0, Mt.m)(), nt = (0, WW.b)(xt), Wt = (0, it.D)(nt), Kt = (0, it.p)(nt), Xt = (0, it.m)(xt), Qt = (0, it.f)(xt), wt = "inGame" === rt, {
          userContext: ht
        } = (0, Nt.e)(), Ot = (0, dk.usePurchasesAllowed)(), [jt, Pt] = (0, kt.useState)(null), ct = (0, kt.useRef)(null), bt = (0, it.j)(xt, ft.j.CUSTOMISATION);
        (0, kt.useEffect)((() => {
          bt && (0, Ct.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, xW.f)()
          })
        }), [bt]), (0, kt.useEffect)((() => {
          !Qt && Ut.e.get("everythingMenuOverLoadingScreen") && Ut.e.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [Qt]);
        const mt = Wt === ft.j.SHOP,
          yt = (0, kt.useRef)(null),
          Ft = (0, kt.useCallback)((() => null !== yt.current && (0, gM.d)(yt.current)), []);
        (0, kt.useEffect)((() => Mt.g.registerStepBack(Ft)), [Ft]);
        const pt = Qt && !Bt && null === (0, it.O)(xt),
          st = !(0, Yt.isMobileApp)() && (0, MW.o)() && (0, xL.e)(ht.getPlayerRanks()),
          Vt = st && pt && Wt !== ft.j.COSMETIC_SHOP && Wt !== ft.j.WORLD_CODE,
          Tt = !wt,
          ut = pt && Tt;
        let Jt = Tt || Wt === ft.x ? "1" : "0.85";
        null !== Lt && (Jt = "0"), (0, kt.useLayoutEffect)((() => {
          if (ut) return Ut.e.set({
            menuCoversPage: !0
          }), () => {
            Ut.e.set({
              menuCoversPage: !1
            })
          }
        }), [ut]), (0, UW.b)("EverythingMenuShown", pt), (0, UW.b)("EverythingMenuCoversPage", ut);
        const At = (0, kt.useRef)(null),
          qt = pt && wt;
        (0, nW.f)(At, qt && Kt, ".PauseMenuLeave", "leave"), (0, nW.f)(At, qt, ".EverythingMenuBody", "menu");
        const zt = null !== Wt && !mt,
          lt = zt && Wt !== ft.j.WORLD_CODE && dt,
          [ot, et] = (0, kt.useState)(null),
          [Ht, vt] = (0, kt.useState)(null),
          It = (0, kt.useMemo)((() => ({
            page: ot,
            tabs: Ht,
            body: yt,
            pageTabs: lt
          })), [ot, Ht, lt]),
          [Gt, Rt] = (0, kt.useState)(0),
          Et = Gt > 0;
        (0, nW.f)(At, qt && zt, Et ? ".MenuPageLeaveOnTabs" : ".MenuPageLeaveInBar", "pageLeave");
        const tr = (0, KB.jsx)("div", {
            className: "EverythingMenuBarTabs",
            ref: vt
          }),
          rr = (0, KB.jsx)("div", {
            className: Qk()("EverythingMenuCloseButtonClickZone", {
              EverythingMenuCloseButtonInSlot: null !== jt,
              EverythingMenuCloseButtonInBar: zt
            }),
            onClick: () => {
              Mt.g.closeTop()
            },
            children: (0, KB.jsx)(xB.k, {
              className: "EverythingMenuCloseButton",
              padBack: null === jt
            })
          });
        return (0, KB.jsx)(YL.d, {
          showing: Qt,
          globallyUniqueKey: Or.d,
          alwaysMountChildren: !0,
          keepsMovement: mt,
          doGameplayStartStopOnShow: wt && Wt !== ft.j.WORLD_CODE,
          children: (0, KB.jsx)(dL.d, {
            className: Qk()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: gt,
              EverythingMenuWorldTouchControl: "touchControls" === Lt
            }),
            show: pt,
            children: (0, KB.jsx)(DL.d, {
              close: () => {
                Mt.g.back()
              },
              escDoesExit: Wt !== ft.j.WORLD_CODE,
              togglePointerLock: !1,
              closeClassnameList: null !== jt ? GD : void 0,
              closeOnPressBackground: ED,
              children: (0, KB.jsxs)("div", {
                className: Qk()("EverythingMenu", {
                  EverythingMenuWithBar: zt && !Et,
                  EverythingMenuWithAd: Vt
                }),
                ref: At,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": Jt
                },
                children: [(null !== Wt && !zt || Kt && !wt) && null === jt && rr, null !== Wt && null !== jt && (0, St.createPortal)(rr, jt), (0, KB.jsx)("div", {
                  ref: yt,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  "data-pad-tab-panel": !0,
                  children: (0, KB.jsx)(DB.k.Provider, {
                    value: It,
                    children: (0, KB.jsxs)(DB.e.Provider, {
                      value: Rt,
                      children: [(Xt || wt) && (0, KB.jsx)(Qx, {
                        open: Xt,
                        show: Kt
                      }), (0, KB.jsx)(Rg, {
                        show: Wt === ft.j.SETTINGS
                      }), (0, KB.jsx)(LL, {
                        show: Wt === ft.j.CUSTOMISATION
                      }), (0, KB.jsx)(XD.Provider, {
                        value: Pt,
                        children: (0, KB.jsx)(kt.Suspense, {
                          fallback: null,
                          children: (0, KB.jsx)(xd, {
                            show: mt
                          })
                        })
                      }), (0, KB.jsx)(wd, {
                        show: Wt === ft.j.LOBBY_LEADERBOARD
                      }), Ot && (0, KB.jsx)(NM, {
                        show: Wt === ft.j.COSMETIC_SHOP
                      }), !Ot && (0, KB.jsx)(JU, {
                        show: Wt === ft.j.COSMETIC_SHOP
                      }), (0, KB.jsx)(pM, {
                        show: Wt === ft.j.SOCIAL
                      }), (0, KB.jsx)(qi, {
                        show: Wt === ft.j.SEASON_PASS
                      }), (0, KB.jsx)(XW, {
                        show: Wt === ft.j.WORLD_CODE
                      }), QW && Wt === ft.x && (0, KB.jsx)(kt.Suspense, {
                        fallback: null,
                        children: (0, KB.jsx)(QW, {})
                      })]
                    })
                  })
                }), zt && (0, KB.jsxs)("div", {
                  className: Qk()("EverythingMenuBar", {
                    EverythingMenuBarCornerOnly: Et,
                    EverythingMenuBarWithPageTabs: lt
                  }),
                  "data-taps-while-playing": "touchControls" === Lt ? "" : void 0,
                  children: [(0, KB.jsxs)("div", {
                    className: "EverythingMenuBarStart",
                    children: [!Et && (0, KB.jsx)(bd.d, {
                      place: "bar"
                    }), lt && (0, KB.jsx)(DW, {
                      page: Wt
                    }), lt && tr, (0, KB.jsx)("div", {
                      className: "EverythingMenuBarPage",
                      ref: et
                    })]
                  }), !lt && tr, lt && (0, KB.jsx)(NW, {
                    page: Wt
                  }), (0, KB.jsxs)("div", {
                    className: "EverythingMenuBarControls",
                    children: [!wt && (0, Zt.isDiscordClient)() && (0, KB.jsx)(xB.R, {
                      className: "EverythingMenuDiscordExit",
                      onClick: () => {
                        (0, Rk.x)()
                      },
                      children: tt("settingsMenu:exitGame")
                    }), Ot && (0, KB.jsx)(vi, {}), null === jt && rr]
                  })]
                }), (0, KB.jsx)(kt.Suspense, {
                  fallback: null,
                  children: (0, KB.jsx)(iW.c, {})
                }), st && (0, KB.jsx)(dL.d, {
                  ref: ct,
                  className: Qk()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: mt
                  }),
                  show: Vt,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, KB.jsx)(LM.c, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: ct
                    },
                    showing: Vt,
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
  39447: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Dt,
      f: () => dt
    });
    const kt = Bt.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      St = Bt.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      Nt = Bt.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      gt = Bt.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      Lt = Bt.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      Yt = new Map([
        [2100, kt],
        [5250, Nt],
        [11e3, gt],
        [22e3, Lt]
      ]);

    function Dt(tt) {
      return Yt.get(tt)
    }
    const dt = St
  },
  39478: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => it,
      h: () => ft
    });
    Bt(39485);
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(1452),
      Lt = Bt(1540),
      Yt = Bt(1902),
      Dt = Bt(4815),
      dt = Bt(1815),
      xt = Bt(4354),
      nt = Bt(5162),
      Ut = Bt(3188),
      Mt = Bt(1338);

    function it(tt) {
      let {
        endsAt: rt,
        className: Bt,
        children: kt
      } = tt;
      return (0, Mt.jsxs)(Lt.d, {
        level: 2,
        as: "span",
        className: Nt()("NewPlayerDealClock", Bt),
        children: [(0, Mt.jsx)(dt.b, {
          name: "hourglass"
        }), (0, Mt.jsx)(Dt.e, {
          toTime: rt
        }), kt]
      })
    }

    function Wt(tt) {
      let {
        offered: rt,
        needsLogin: Bt,
        busy: kt,
        highlight: St,
        lit: Dt,
        onBuy: dt
      } = tt;
      const {
        t: it
      } = (0, gt.B)(), {
        pack: Wt
      } = rt, ft = (0, nt.i)(rt.package), Kt = it("newPlayerDeal:split", {
        usual: Wt.usualGems.toLocaleString(),
        bonus: (Wt.gems - Wt.usualGems).toLocaleString()
      });
      return (0, Mt.jsxs)(Lt.d, {
        level: 2,
        className: Nt()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: St
        }),
        children: [(0, Mt.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [Dt && (0, Mt.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, Mt.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, Mt.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Mt.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Mt.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, Mt.jsx)("img", {
            src: Ut.c[rt.tier],
            alt: "",
            draggable: !1
          }), (0, Mt.jsx)(Lt.d, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: it("newPlayerDeal:tag")
          })]
        }), (0, Mt.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, Mt.jsx)(xt.h, {
            className: "NewPlayerDealPackAmount",
            amount: Wt.gems
          }), Dt && (0, Mt.jsx)(Lt.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: Kt
          }), !Dt && (0, Mt.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Kt
          })]
        }), (0, Mt.jsx)(Yt.l, {
          className: "NewPlayerDealBuy",
          loading: kt,
          onClick: dt,
          ariaLabel: it("newPlayerDeal:buyLabel", {
            amount: Wt.gems.toLocaleString(),
            price: ft
          }),
          children: it(Bt ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: ft
          })
        })]
      })
    }

    function ft(tt) {
      let {
        view: rt,
        needsLogin: Bt,
        busy: St,
        highlight: Yt,
        lit: Dt = !1,
        limitBelow: dt = !0,
        onBuy: xt
      } = tt;
      const {
        t: nt
      } = (0, gt.B)();
      return (0, Mt.jsxs)("div", {
        className: Nt()("NewPlayerDealPacks", rt.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [rt.packs.map(((tt, rt) => (0, Mt.jsxs)(kt.Fragment, {
          children: [rt > 0 && (0, Mt.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, Mt.jsx)("i", {})
          }), (0, Mt.jsx)(Wt, {
            offered: tt,
            needsLogin: Bt,
            busy: St,
            highlight: Yt === tt.pack.packageId,
            lit: Dt,
            onBuy: () => {
              xt(tt)
            }
          })]
        }, tt.pack.packageId))), dt && (0, Mt.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, Mt.jsx)(Lt.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: nt("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39488: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => ct,
      f: () => mt,
      g: () => Pt
    });
    Bt(39485);
    var kt = Bt(4891),
      St = Bt(1938),
      Nt = Bt(4881),
      gt = Bt(4940),
      Lt = Bt(5002),
      Yt = Bt(4992),
      Dt = Bt(4913),
      dt = Bt(1452),
      xt = Bt(1781),
      nt = Bt(1366),
      Ut = Bt(1902),
      Mt = Bt(1815),
      it = Bt(4354),
      Wt = Bt(4825),
      ft = Bt(4950),
      Kt = Bt(4794),
      Zt = Bt(4796),
      Xt = Bt(4801),
      Qt = Bt(1338);
    const wt = new Lt.b(Dt.getBillingClient, Dt.addPurchaseRecordListener);

    function ht(tt, rt) {
      return (null === tt || !(0, Kt.s)(tt)) && ((0, St.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${rt.pack.packageId}`
      }), null !== tt && (0, Kt.A)(tt), (0, ft.v)() || ct(rt.pack.gems), !0)
    }
    const Ot = "newPlayerDeal";

    function jt(tt, rt) {
      const Bt = tt.packs[rt];
      return void 0 === Bt ? null : {
        pkg: Bt.package,
        hostInput: (0, Yt.c)(Ot, null)
      }
    }

    function Pt(tt, rt) {
      const Bt = null === (0, Zt.m)() && !rt;
      (0, Yt.k)(Bt ? jt(tt, 0) : null), (0, Yt.k)(Bt ? jt(tt, 1) : null)
    }

    function ct(tt) {
      xt.NotificationProvider.showCustomPopup({
        body: rt => (0, Qt.jsx)(bt, {
          gems: tt,
          close: rt
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function bt(tt) {
      let {
        gems: rt,
        close: Bt
      } = tt;
      const {
        t: kt
      } = (0, dt.B)();
      return (0, Qt.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Qt.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Qt.jsx)(Mt.b, {
            name: "circle-check"
          }), (0, Qt.jsx)(it.h, {
            amount: rt
          }), (0, Qt.jsx)("span", {
            children: kt("newPlayerDeal:added")
          })]
        }), (0, Qt.jsx)(Ut.l, {
          className: "NewPlayerDealAddedOk",
          onClick: Bt,
          children: kt("general:ok")
        })]
      })
    }

    function mt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: Bt
      } = (0, nt.e)(), St = (tt, Bt) => {
        rt(), (0, Nt.c)(tt, Bt, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: Lt,
        notice: Yt,
        buy: dt
      } = (0, gt.c)(St), xt = (0, Dt.usePageBillingEligible)(Bt), Ut = (0, Zt.m)(), Mt = null === Ut ? !xt : Ut.guest && !Bt.isLoggedIn();
      return {
        purchaseUnderWay: Lt,
        notice: Yt,
        needsLogin: Mt,
        buyPack: function(rt, Nt) {
          (0, Kt.F)("new_player_deal.buy", (0, Xt.c)(rt.arm, tt, Nt.pack.packageId)), null === Ut ? dt(function(tt) {
            return {
              sku: tt.pack.packageId,
              tier: tt.tier,
              amount: tt.pack.gems,
              bonusPercent: 0,
              package: tt.package
            }
          }(Nt), null, Ot, {
            followPending: !1
          }).then((tt => {
            ! function(tt, rt, Bt) {
              const St = (0, Kt.e)(rt);
              switch (tt.kind) {
                case "completed":
                  ht(St, Bt);
                  break;
                case "pending":
                case "blocked":
                  wt.followForPage(tt.intentId, (() => {
                    Wt.premiumCurrencyWalletStore.refresh(), ht(St, Bt)
                  }));
                  break;
                case "unknownPackage":
                  (0, Kt.J)(rt, null);
                  break;
                case "failed":
                  tt.errorKey === kt.h.newPlayerDealUnavailable && (0, Kt.J)(rt, null)
              }
            }(tt, Bt, Nt)
          })) : Mt ? St(Nt.pack.packageId, null) : ht((0, Kt.e)(Bt), Nt) && (0, ft.v)() && (0, ft.J)({
            amount: Nt.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: Nt.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39555: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => wt,
      d: () => Ot,
      f: () => ht
    });
    var kt = Bt(69),
      St = Bt(471),
      Nt = Bt(4414),
      gt = Bt(1540),
      Lt = Bt(1902),
      Yt = Bt(1815),
      Dt = Bt(1452),
      dt = Bt(13),
      xt = Bt(1326),
      nt = Bt(39561),
      Ut = Bt(10418),
      Mt = Bt(39567);
    const it = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function Wt(tt, rt) {
      const Bt = 0 === tt.kills ? null : rt(1 === tt.kills && tt.finalKill ? "postMatch:potgFinalKill" : it[Math.min(tt.kills, it.length - 1)]);
      if (0 === tt.beds) return null !== Bt && void 0 !== Bt ? Bt : "";
      if (null === Bt) return 1 === tt.beds ? rt("postMatch:potgBedBreak") : rt("postMatch:potgBedBreaks", {
        count: String(tt.beds)
      });
      const kt = 1 === tt.beds ? rt("postMatch:potgBedBreakJoined") : rt("postMatch:potgBedBreaks", {
        count: String(tt.beds)
      });
      return rt("postMatch:potgKillsAndBeds", {
        kills: Bt,
        beds: kt
      })
    }
    var ft = Bt(39569),
      Kt = Bt(1338);
    let Zt = null;
    const Xt = new Set;

    function Qt() {
      const tt = ht(),
        rt = function() {
          const [tt, rt] = (0, kt.useState)(Zt);
          return (0, kt.useEffect)((() => {
            const tt = () => {
              rt(Zt)
            };
            return Xt.add(tt), tt(), () => {
              Xt.delete(tt)
            }
          }), []), tt
        }(),
        Bt = (0, ft.j)(),
        St = (0, nt.c)(),
        {
          isUiHidden: Nt
        } = (0, dt.j)(["isUiHidden"]);
      return null === tt || rt === tt.key || Bt || St || Nt ? null : tt
    }

    function wt() {
      const tt = Qt(),
        rt = function() {
          const {
            isTouchScreen: tt,
            menuStack: rt
          } = (0, dt.j)(["isTouchScreen", "menuStack"]);
          return !tt && (0, xt.f)(rt) && !(0, xt.j)(rt, St.j.SHOP) && !(0, xt.j)(rt, St.j.WORLD_CODE)
        }(),
        {
          crosshairGameView: Bt
        } = (0, dt.j)(["crosshairGameView"]);
      return null === tt || !rt || Bt ? null : (0, Kt.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, Kt.jsx)(Ot, {
          offer: tt,
          close: () => {
            ! function(tt) {
              Zt = tt;
              for (const rt of Xt) rt()
            }(tt.key)
          }
        })
      })
    }

    function ht() {
      const tt = (0, Nt.n)("matchReplay");
      return null !== tt && (0, Ut.e)(tt.key) ? null : tt
    }

    function Ot(tt) {
      let {
        offer: rt,
        close: Bt
      } = tt;
      const {
        t: kt
      } = (0, Dt.B)();
      return (0, Kt.jsxs)(gt.d, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== rt.play && (0, Kt.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, Kt.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: kt("postMatch:playOfTheGame", {
              name: rt.play.name
            })
          }), (0, Kt.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: Wt(rt.play, kt)
          })]
        }), (0, Kt.jsxs)(Lt.j, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var tt, Bt;
            (0, Ut.h)(rt.key, null !== (tt = null === (Bt = rt.play) || void 0 === Bt ? void 0 : Bt.playerEntityId) && void 0 !== tt ? tt : null).catch(Mt.d)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, Kt.jsx)(Yt.b, {
            name: "play"
          }), " ", null !== rt.play ? kt("postMatch:watch") : kt("postMatch:watchMatch")]
        }), void 0 !== Bt && (0, Kt.jsx)(Lt.k, {
          className: "MatchReplayCardClose",
          onClick: Bt,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  39019: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Ut
    });
    var kt = Bt(69),
      St = Bt(1525),
      Nt = Bt(1452),
      gt = Bt(112),
      Lt = Bt(39025),
      Yt = Bt(1366),
      Dt = Bt(1902),
      dt = Bt(2241),
      xt = Bt(1815),
      nt = Bt(1338);

    function Ut(tt) {
      var rt;
      let {
        onRenamed: Bt,
        passEscape: Ut = !1,
        autoFocus: Mt = !1
      } = tt;
      const {
        t: it
      } = (0, Nt.B)(), {
        userContext: Wt
      } = (0, Yt.e)(), [ft, Kt] = (0, kt.useState)(null !== (rt = Wt.getPlayerName()) && void 0 !== rt ? rt : ""), [Zt, Xt] = (0, kt.useState)(null), [Qt, wt] = (0, kt.useState)(!1), ht = (0, kt.useRef)(null), Ot = (0, kt.useRef)(Bt);
      Ot.current = Bt;
      const jt = (0, kt.useRef)(!0);

      function Pt(tt) {
        tt !== ft && ((0, St.o)(tt) ? (tt = (0, St.q)(tt), Xt(it("homePage:nameCharacters"))) : Xt(null), ht.current && (ht.current.value = tt), Kt(tt))
      }
      return (0, kt.useEffect)((() => (jt.current = !0, () => {
        jt.current = !1
      })), []), (0, kt.useEffect)((() => {
        var tt;
        Kt(null !== (tt = Wt.getPlayerName()) && void 0 !== tt ? tt : "")
      }), [Wt]), (0, kt.useEffect)((() => {
        const tt = ht.current;
        Mt && tt && (tt.focus(), tt.setSelectionRange(tt.value.length, tt.value.length))
      }), []), (0, nt.jsxs)(nt.Fragment, {
        children: [(0, nt.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, nt.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [gt.featureFlags.canChangeName && (0, nt.jsx)(dt.e, {
              className: "EnterName",
              placeholderText: it("homePage:enterName"),
              maxLength: St.h,
              defaultValue: ft,
              onValueChange: tt => {
                Pt(tt)
              },
              forcedText: Qt || !gt.featureFlags.canChangeName ? ft : null,
              blurOnEnter: !0,
              passEscape: Ut,
              domRef: ht
            }), (0, nt.jsx)(Dt.g, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                Pt((0, St.d)())
              },
              children: (0, nt.jsx)(xt.b, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !gt.featureFlags.canChangeName && (0, nt.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, St.c)(ft, !gt.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, nt.jsx)(Dt.g, {
            className: "ChooseNameButton",
            disabled: Qt || ft === Wt.getPlayerName(),
            onClick: () => {
              ft.length < St.k ? Xt(it("homePage:changeNameMinLengthError", {
                length: St.k
              })) : ft.length > St.h ? Xt(it("homePage:changeNameMaxLengthError", {
                length: St.h
              })) : (wt(!0), Xt(null), (0, Lt.i)(Wt, ft).then((tt => {
                var rt;
                "changed" === tt.outcome && (null === (rt = Ot.current) || void 0 === rt || rt.call(Ot, tt.name));
                jt.current && (wt(!1), "taken" === tt.outcome ? Xt(it("homePage:nameTaken")) : "refused" === tt.outcome ? Xt(tt.message) : "failed" === tt.outcome && Xt(it((0, Lt.f)(tt.failure))))
              })))
            },
            children: it("general:choose")
          })]
        }), Zt && (0, nt.jsx)("div", {
          className: "ChooseAccNameError",
          children: Zt
        })]
      })
    }
  },
  39364: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => nt
    });
    var kt = Bt(1540),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(1938),
      Lt = Bt(1929),
      Yt = Bt(2779),
      Dt = Bt(2532),
      dt = Bt(1338);

    function xt(tt) {
      return Array.isArray(tt) ? tt.map((tt => "object" === typeof tt && "style" in tt && tt.style ? {
        ...tt,
        style: {
          ...tt.style,
          colour: void 0,
          color: void 0
        }
      } : tt)) : tt
    }

    function nt(tt) {
      var rt, Bt;
      let {
        title: St,
        buttonText: nt,
        onClick: Ut,
        analyticsClick: Mt,
        touchPressOn: it,
        compact: Wt = !1
      } = tt;
      return (0, dt.jsxs)(kt.d, {
        level: 2,
        className: Nt()("ShopHyperOffer", {
          Compact: Wt
        }),
        "data-pad-focusable": !0,
        ...(0, gt.getAnalyticsClickAttributes)(Mt),
        ...it ? (0, Lt.e)(Ut, it) : {
          onClick: Ut
        },
        children: [(0, dt.jsx)(Yt.e, {
          className: "ShopHyperOfferLogo"
        }), (0, dt.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, dt.jsx)(Dt.c, {
            text: null !== (rt = xt(St)) && void 0 !== rt ? rt : ""
          })
        }), !Wt && void 0 !== nt && (0, dt.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, dt.jsx)(Dt.c, {
            text: null !== (Bt = xt(nt)) && void 0 !== Bt ? Bt : ""
          })
        })]
      })
    }
  },
  39040: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => xt,
      f: () => dt
    });
    var kt = Bt(1452),
      St = Bt(112),
      Nt = Bt(7387),
      gt = Bt(1366),
      Lt = Bt(1902),
      Yt = Bt(1815),
      Dt = Bt(1338);

    function dt(tt) {
      return St.featureFlags.useLogin && (null !== tt.loggedInInfo || tt.isLoggedIn())
    }

    function xt(tt) {
      let {
        className: rt
      } = tt;
      const {
        t: Bt
      } = (0, kt.B)(), {
        userContext: St
      } = (0, gt.e)();
      return dt(St) ? (0, Dt.jsxs)(Lt.R, {
        onClick: () => {
          (0, Nt.f)(St.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: St.type
        },
        className: rt,
        children: [(0, Dt.jsx)(Yt.b, {
          name: "right-from-bracket"
        }), Bt("auth:signOut")]
      }) : null
    }
  },
  39045: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => ft
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(7259),
      gt = Bt(1452),
      Lt = Bt(1815),
      Yt = Bt(1902),
      Dt = Bt(1960),
      dt = Bt(1781),
      xt = Bt(4587),
      nt = Bt(1540),
      Ut = Bt(1338);
    const Mt = {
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

    function it(tt) {
      let {
        platform: rt
      } = tt;
      const Bt = "youtube" === rt;
      return (0, Ut.jsxs)("span", {
        className: St()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Bt
        }),
        children: [Bt && (0, Ut.jsx)(xt.c, {
          variant: "white"
        }), !Bt && (0, Ut.jsx)(Lt.b, {
          name: Mt[rt].icon,
          kit: "brands"
        })]
      })
    }

    function Wt(tt) {
      let {
        platform: rt,
        link: Bt,
        editable: kt,
        userContext: St,
        onLinksUpdated: xt
      } = tt;
      const {
        t: Wt
      } = (0, gt.B)(), ft = Mt[rt];
      if (!Bt && !kt) return null;

      function Kt() {
        var tt;
        if (!St || !xt) return;
        dt.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: ft.name
            }
          },
          prefixText: Nt.u[rt],
          placeholderText: "playBloxd",
          initialValue: null !== (tt = null === Bt || void 0 === Bt ? void 0 : Bt.handle) && void 0 !== tt ? tt : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Bt ? "general:remove" : void 0
        }).getResult().then((async tt => {
          if ("notificationTornDown" !== tt && null !== tt) try {
            "submit" === tt.type ? await Dt.e.setSocialLink(St, rt, tt.value) : await Dt.e.clearSocialLink(St, rt), xt()
          } catch (Bt) {
            console.error("Failed to update social link", Bt), dt.NotificationProvider.showAlertPopup({
              title: Bt.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Bt) {
        const tt = `@${Bt.handle}`;
        return (0, Ut.jsxs)(nt.d, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": ft.color
          },
          href: Bt.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Ut.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Ut.jsx)(it, {
              platform: rt
            }), (0, Ut.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Ut.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: tt
              })
            })]
          }), kt && (0, Ut.jsx)(nt.d, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Yt.jb)({
              stopPropagation: !0
            }),
            onClick: tt => {
              tt.stopPropagation(), tt.preventDefault(), Kt()
            },
            children: (0, Ut.jsx)(Lt.b, {
              name: "pen-to-square"
            })
          }), !kt && (0, Ut.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Ut.jsx)(Lt.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Ut.jsxs)(nt.d, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": ft.color
        },
        ...(0, Yt.jb)(),
        onClick: () => {
          Kt()
        },
        children: [(0, Ut.jsx)(it, {
          platform: rt
        }), (0, Ut.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Ut.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: ft.name
          }), (0, Ut.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: Wt("homePage:profileSocialLinkAdd")
          })]
        }), (0, Ut.jsx)(nt.d, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Ut.jsx)(Lt.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function ft(tt) {
      let {
        socialLinks: rt,
        editable: Bt = !1,
        userContext: kt,
        onLinksUpdated: St
      } = tt;
      if (!Bt && 0 === rt.length) return null;
      const gt = new Map(rt.map((tt => [tt.platform, tt]))),
        Lt = Bt ? Nt.t : rt.map((tt => tt.platform));
      return (0, Ut.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Ut.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Lt.map((tt => (0, Ut.jsx)(Wt, {
            platform: tt,
            link: gt.get(tt),
            editable: Bt,
            userContext: kt,
            onLinksUpdated: St
          }, tt)))
        })
      })
    }
  },
  39443: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => St
    });
    var kt = Bt(1338);

    function St(tt) {
      let {
        title: rt
      } = tt;
      return (0, kt.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, kt.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: rt
        })
      })
    }
  },
  38977: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      prefetchStoreOffers: () => Lt
    });
    var kt = Bt(13),
      St = Bt(4904),
      Nt = Bt(2336),
      gt = Bt(10308);

    function Lt(tt) {
      let rt = !1;
      (0, Nt.b)((() => {
        (0, St.k)();
        (rt || void 0 === tt ? "landingPage" === kt.e.get("gameState") : tt) && (0, gt.e)()
      })), rt = !0
    }
  },
  39394: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(1338);

    function gt(tt) {
      let {
        owned: rt,
        total: Bt
      } = tt;
      return Bt <= 1 ? null : (0, Nt.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: Bt
        }, ((tt, Bt) => (0, Nt.jsx)("span", {
          className: St()("TierPip", {
            Filled: Bt < rt
          })
        }, Bt)))
      })
    }
  },
  39334: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => xt,
      g: () => it,
      k: () => Wt
    });
    var kt = Bt(69),
      St = Bt(471),
      Nt = Bt(13),
      gt = Bt(1326),
      Lt = Bt(4747),
      Yt = Bt(4752),
      Dt = Bt(19);
    let dt = null;

    function xt() {
      dt = null
    }

    function nt(tt) {
      const rt = tt.getOwnedCosmeticPacks(),
        Bt = (0, Yt.c)(tt.dailyDrop, rt);
      return (tt, kt) => (0, Lt.x)(tt, kt, rt) || (0, Yt.g)(Bt, tt, kt)
    }

    function Ut(tt, rt) {
      const Bt = {};
      for (const kt of Object.keys(tt)) {
        const St = tt[kt];
        void 0 !== St && rt(kt, St) && (Bt[kt] = St)
      }
      return Bt
    }

    function Mt(tt, rt) {
      return null === dt || (0, gt.D)(tt) !== St.j.CUSTOMISATION || dt.account !== rt ? null : dt
    }

    function it(tt) {
      (0, kt.useEffect)((() => {
        xt()
      }), []);
      const [rt] = (0, kt.useState)((() => {
        const rt = Mt(Nt.e.get("menuStack"), tt.whamm);
        if (null === rt) return null;
        const Bt = function(tt, rt, Bt, kt, St) {
          const Nt = {},
            gt = {};
          let Lt = !1,
            Yt = !1;
          for (const dt of Object.keys(tt)) {
            const Dt = tt[dt];
            if (void 0 === Dt || Bt[dt] !== kt[dt]) continue;
            const xt = St(dt, Dt);
            rt[dt] !== Dt || xt ? (Nt[dt] = Dt, gt[dt] = xt, Lt ||= xt) : Yt = !0
          }
          if (!Lt) return {};
          if (!Yt) return Nt;
          const Dt = {};
          for (const dt of Object.keys(Nt)) gt[dt] && (Dt[dt] = Nt[dt]);
          return Dt
        }(rt.triedOn, rt.lockedThen, rt.worn, tt.getPlayerCosmetics(), nt(tt));
        return {
          ...rt,
          triedOn: Bt
        }
      }));
      return rt
    }

    function Wt(tt, rt, Bt) {
      const Lt = (0, kt.useRef)({
        userContext: tt,
        state: rt,
        scrollTop: Bt
      });
      Lt.current = {
        userContext: tt,
        state: rt,
        scrollTop: Bt
      }, (0, kt.useEffect)((() => () => {
        const tt = Lt.current;
        ! function(tt, rt) {
          const Bt = (0, gt.j)(tt, St.j.CUSTOMISATION) && (0, gt.D)(tt) !== St.j.CUSTOMISATION;
          dt = Bt ? rt : null
        }(Nt.e.get("menuStack"), function(tt, rt, Bt, kt) {
          return {
            ...rt,
            account: tt.whamm,
            scrollTop: Bt,
            worn: {
              ...tt.getPlayerCosmetics()
            },
            lockedThen: Ut(rt.triedOn, kt)
          }
        }(tt.userContext, tt.state, tt.scrollTop(), nt(tt.userContext)))
      }), [])
    }
    Dt.g.subscribe("appManagerUpdated|menuStack", (tt => {
      ! function(tt) {
        null === dt || (0, gt.j)(tt, St.j.CUSTOMISATION) || (dt = null)
      }(tt)
    }))
  },
  39409: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Dt,
      g: () => Yt,
      j: () => Lt
    });
    var kt = Bt(147);
    const St = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let Nt = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      gt = St;
    new Map, new Map, new Map;

    function Lt(tt) {
      var rt;
      return null !== (rt = (0, kt.c)(Nt, tt)) && void 0 !== rt ? rt : null
    }

    function Yt(tt) {
      var rt;
      return null !== (rt = (0, kt.c)(gt, tt)) && void 0 !== rt ? rt : null
    }

    function Dt(tt, rt) {
      const Bt = tt[rt];
      return void 0 === Bt || null === ("pet" === rt ? Lt(Bt) : Yt(Bt)) ? null : Bt
    }
  },
  39328: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt,
      d: () => gt,
      g: () => Yt,
      i: () => Dt,
      j: () => Lt
    });
    var kt = Bt(112),
      St = Bt(2329);
    const Nt = ".bloxdreplay",
      gt = "application/octet-stream";

    function Lt() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Nt}`
    }

    function Yt() {
      return !(0, kt.isMobileApp)()
    }

    function Dt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt();
      return (0, St.d)(new Blob([tt], {
        type: gt
      }), rt), rt
    }
  },
  10447: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt,
      e: () => Nt
    });
    var kt = Bt(10429);
    let St = {
      open: async () => {
        throw new Error(kt.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Nt(tt) {
      St = tt
    }

    function gt() {
      return St
    }
  },
  10429: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      f: () => Dt,
      h: () => dt,
      i: () => Yt
    });
    var kt = Bt(19);
    const St = 1500,
      Nt = 1e3,
      gt = {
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
      Lt = new Set(Object.values(gt).filter((tt => "Error" === tt.type)).map((tt => tt.text)));

    function Yt(tt) {
      return tt instanceof Error && Lt.has(tt.message) ? tt.message : void 0
    }

    function Dt(tt) {
      kt.g.Fx("hideBottomMessage", tt.text)
    }

    function dt(tt) {
      var rt;
      const Bt = null !== (rt = tt.timeoutMs) && void 0 !== rt ? rt : "Error" === tt.type ? St : Nt;
      kt.g.Fx("showBottomMessage", {
        message: tt.text,
        timeoutLength: Bt,
        type: tt.type
      })
    }
  },
  39300: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt,
      f: () => St
    });
    var kt = Bt(13);

    function St(tt, rt) {
      return tt && !rt
    }

    function Nt() {
      return St(kt.e.get("isTouchScreen"), kt.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  39400: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => kt
    });
    const kt = (0, Bt(1841).h)((tt => tt.PadLobbyShortcuts))
  },
  39397: (tt, rt, Bt) => {
    Bt.d(rt, {
      A: () => Ut,
      D: () => nt,
      F: () => Yt,
      J: () => dt,
      N: () => Kt,
      e: () => Nt,
      f: () => St,
      i: () => Lt,
      j: () => xt,
      m: () => Dt,
      n: () => gt,
      q: () => it,
      u: () => Wt,
      x: () => Zt
    });
    var kt = Bt(155);
    const St = "bedwarsHud:",
      Nt = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function gt(tt) {
      if ("" !== tt) return {
        "--team": (0, kt.J)(tt),
        "--teamText": (0, kt.K)(tt)
      }
    }

    function Lt(tt) {
      return `${(0,kt.H)(tt)} Bed`
    }

    function Yt(tt) {
      const rt = /^_?(\w+) Bed$/.exec(tt);
      return rt ? (0, kt.z)(rt[1]) : null
    }

    function Dt(tt, rt) {
      return tt(`${St}team_${rt}`)
    }

    function dt(tt, rt) {
      return [...tt.filter((tt => {
        let [Bt] = tt;
        return Bt === rt
      })), ...tt.filter((tt => {
        let [Bt] = tt;
        return Bt !== rt
      }))]
    }

    function xt(tt, rt) {
      return tt(`${St}phase_${rt}`)
    }

    function nt(tt) {
      switch (tt) {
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

    function Ut(tt) {
      return "slowerRespawns" === tt ? "hourglass" : "shield-halved"
    }
    const Mt = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function it(tt, rt, Bt) {
      return Mt.has(rt) ? tt(`${St}upgrade_${rt}`, {
        level: (0, kt.B)(Bt)
      }) : tt("alarm" === rt && Bt >= 2 ? `${St}upgrade_recallAlarm` : `${St}upgrade_${rt}`)
    }

    function Wt(tt) {
      return tt.chest ? null : Nt.map((rt => {
        let Bt = 0;
        for (const St of tt.player) {
          var kt;
          if ((null === St || void 0 === St ? void 0 : St.name) === rt) Bt += null !== (kt = St.amount) && void 0 !== kt ? kt : 1
        }
        return Bt
      })).join(",")
    }

    function ft(tt) {
      return tt.split(",").map(Number)
    }

    function Kt(tt, rt) {
      const Bt = null === rt ? void 0 : ft(rt);
      return Object.fromEntries(Nt.map(((rt, kt) => {
        var St;
        const Nt = tt[rt],
          gt = null !== (St = null === Nt || void 0 === Nt ? void 0 : Nt.amount) && void 0 !== St ? St : 0,
          Lt = null === Nt || void 0 === Nt ? void 0 : Nt.inventoryAmount;
        return [rt, Bt && void 0 !== Lt ? Math.max(0, gt + Bt[kt] - Lt) : gt]
      })))
    }

    function Zt(tt, rt) {
      const Bt = ft(rt);
      return Nt.every(((rt, kt) => {
        var St;
        return (null === (St = tt[rt]) || void 0 === St ? void 0 : St.inventoryAmount) === Bt[kt]
      }))
    }
  },
  8330: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => kt.g,
      f: () => St,
      i: () => kt.l
    });
    var kt = Bt(8334);
    const St = [!1, !0].flatMap((tt => ["terrain", "liquid", "model", "sky"].map((rt => ({
      strict: tt,
      program: rt
    })))))
  },
  10657: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      g: () => Nt
    });
    var kt = Bt(31);
    const St = "shaderPack";
    async function Nt() {
      var tt;
      let rt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (tt = await kt.e.getItem(St, rt)) && void 0 !== tt ? tt : null
    }
  },
  39025: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Kt,
      f: () => Dt,
      i: () => it,
      k: () => Mt
    });
    var kt = Bt(459),
      St = Bt(1525),
      Nt = Bt(1465),
      gt = Bt(1375),
      Lt = Bt(2312);
    const Yt = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Dt(tt) {
      return Yt[tt]
    }

    function dt(tt) {
      return (0, Lt.e)(tt) ? "outdated" : tt instanceof kt.c ? 429 === tt.httpCode ? "busy" : "server" : "offline"
    }

    function xt(tt, rt, Bt) {
      return (0, gt.postJsonWithMetricsCookiesAndJsonResponse)(`${Nt.clientSideServerUrls.indexUrl}${rt}`, Bt, {
        retries: 3
      }, tt.getMetricsCookies()).catch((tt => (console.error("Bad response from the server when trying to change name:", rt, tt), {
        outcome: "failed",
        failure: dt(tt)
      })))
    }

    function nt(tt) {
      return "outcome" in tt && "failed" === tt.outcome
    }

    function Ut(tt) {
      return console.error("Error when trying to get with new name from DB", tt), {
        outcome: "refused",
        message: tt
      }
    }
    async function Mt(tt) {
      const rt = await xt(tt, "/index/name/random", {});
      return nt(rt) ? rt : "err" in rt ? Ut(rt.err) : (tt.setPlayerName(rt.name), {
        outcome: "changed",
        name: rt.name
      })
    }
    async function it(tt, rt) {
      const Bt = await xt(tt, "/index/name/update", {
        name: rt
      });
      return nt(Bt) ? Bt : "err" in Bt ? Ut(Bt.err) : Bt.nameExists ? {
        outcome: "taken"
      } : (tt.setPlayerName(rt), {
        outcome: "changed",
        name: rt
      })
    }

    function Wt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const kt = 1 === rt ? 1 : 10 ** (rt - 1),
        Nt = String(kt + Math.floor(Bt() * (10 ** rt - kt)));
      return `${tt.slice(0,St.h-rt)}${Nt}`
    }
    const ft = [1, 2, 3, 4];
    async function Kt(tt, rt) {
      const Bt = await it(tt, rt);
      if ("taken" !== Bt.outcome) return Bt;
      for (const kt of ft) {
        const Bt = Wt(rt, kt),
          St = await it(tt, Bt);
        if ("taken" !== St.outcome) return St
      }
      return {
        outcome: "taken"
      }
    }
  },
  39296: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Lt,
      f: () => Nt,
      j: () => gt
    });
    var kt = Bt(39134);
    let St = null;

    function Nt(tt) {
      St = null === tt ? null : {
        ...tt
      }
    }

    function gt(tt) {
      return null === St ? tt : {
        horizontal: Math.min(tt.horizontal, St.horizontal),
        vertical: Math.min(tt.vertical, St.vertical)
      }
    }

    function Lt(tt) {
      const [rt, Bt] = (0, kt.c)(tt);
      return null === St ? [rt, Bt] : [Math.max(tt[0], Math.min(rt, St.horizontal)), Math.max(tt[1], Math.min(Bt, St.vertical))]
    }
  },
  39288: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Lt,
      d: () => Yt
    });
    var kt = Bt(13);
    const St = 24,
      Nt = "farNametags",
      gt = 1e5;

    function Lt() {
      var tt;
      return null === (tt = kt.e.get("showDistantNametags")) || void 0 === tt || tt
    }

    function Yt() {
      var tt;
      return null !== (tt = function() {
        const tt = new URLSearchParams(window.location.search).get(Nt),
          rt = null === tt || "" === tt ? NaN : Number(tt);
        return Number.isFinite(rt) && rt >= 0 ? Math.min(rt, gt) : null
      }()) && void 0 !== tt ? tt : Lt() ? 0 : St
    }
  },
  9987: (tt, rt, Bt) => {
    function kt(tt) {
      let rt = Nt[tt];
      const Bt = tt.split(" ");
      if (Bt.splice(Bt.length - 2, 2), Bt.length > 0) {
        const tt = Bt.join(" "),
          kt = St[tt];
        kt && (rt = kt)
      }
      return rt
    }
    Bt.d(rt, {
      e: () => Nt,
      g: () => kt
    });
    const St = {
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
      Nt = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10144: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt
    });
    const kt = {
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
  10212: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      f: () => gt
    });
    const kt = [{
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

    function St(tt) {
      let rt, Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof tt) {
        if (!Number.isFinite(tt)) return "0";
        if (Math.abs(tt) < 100) {
          const rt = tt < 0 ? "-" : "",
            Bt = Math.abs(tt);
          return Bt >= 10 ? `${rt}${Bt.toFixed(1).replace(/\.0$/,"")}` : `${rt}${Bt.toFixed(2).replace(/\.?0+$/,"")}`
        }
        rt = BigInt(Math.floor(tt))
      } else rt = tt;
      const St = rt < 0n ? -rt : rt,
        Nt = rt < 0n ? "-" : "",
        gt = St.toString();
      if (gt.length <= Bt) return `${Nt}${gt}`;
      const Lt = 3 * Math.floor((gt.length - 1) / 3);
      if (Lt < 3) return `${Nt}${gt}`;
      if (Lt > 3 * kt.length) {
        const tt = gt[0],
          rt = gt.slice(1, 3).replace(/0+$/, "");
        return `${Nt}${rt?`${tt}.${rt}`:tt}e${gt.length-1}`
      }
      const {
        threshold: Yt,
        suffix: Dt
      } = kt[kt.length - Lt / 3], dt = St / Yt, xt = Number(1000n * (St % Yt) / Yt), nt = Number(dt) + xt / 1e3;
      let Ut;
      return Ut = nt >= 100 ? Math.floor(nt).toString() : nt >= 10 ? nt.toFixed(1).replace(/\.0$/, "") : nt.toFixed(2).replace(/\.?0+$/, ""), `${Nt}${Ut}${Dt}`
    }
    const Nt = kt.map((tt => {
      let {
        threshold: rt,
        suffix: Bt
      } = tt;
      return {
        threshold: Number(rt),
        suffix: Bt
      }
    })).filter((tt => {
      let {
        threshold: rt
      } = tt;
      return Number.isFinite(rt)
    }));

    function gt(tt) {
      const rt = Math.abs(tt),
        Bt = tt < 0 ? "-" : "";
      for (const {
          threshold: kt,
          suffix: St
        }
        of Nt)
        if (rt >= kt) {
          const tt = rt / kt;
          if (tt >= 1e3) return `${Bt}${rt.toExponential(2).replace("e+","e")}`;
          let Nt;
          return Nt = tt >= 100 ? Math.floor(tt).toString() : tt >= 10 ? tt.toFixed(1).replace(/\.0$/, "") : tt.toFixed(2).replace(/\.?0+$/, ""), `${Bt}${Nt}${St}`
        } return `${Bt}${rt}`
    }
  },
  39134: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St
    });
    var kt = Bt(931);

    function St(tt) {
      return [Math.max(kt.h.maxChunkHorizAddDistance, tt[0]), Math.max(kt.h.maxChunkVertAddDistance, tt[1])]
    }
  },
  9982: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Wt,
      d: () => ft,
      g: () => Mt,
      i: () => xt,
      m: () => nt
    });
    var kt = Bt(9985),
      St = Bt(9991),
      Nt = Bt(9987),
      gt = Bt(147);
    const Lt = new Set(["Air", "Unloaded", "temp"]),
      Yt = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      Dt = new Set(kt.h);

    function dt(tt) {
      var rt;
      return !Lt.has(tt) && !Yt.test(tt) && (null === (rt = (0, gt.c)(St.f, tt)) || void 0 === rt ? void 0 : rt.name) === tt
    }

    function xt(tt) {
      return Dt.has(tt)
    }

    function nt(tt) {
      return dt(tt) || xt(tt)
    }
    const Ut = ["SuperGem", "MemberCore"];

    function Mt(tt) {
      return Ut.includes(tt)
    }
    let it = null;

    function Wt() {
      return null === it && (St.d.finish(), it = Object.keys(St.f).filter(dt).sort(((tt, rt) => Number(void 0 === St.f[tt].type) - Number(void 0 === St.f[rt].type)))), it
    }

    function ft(tt) {
      var rt, Bt;
      return ("GrayscaleArmour" === (null === (rt = (0, gt.c)(St.f, tt)) || void 0 === rt ? void 0 : rt.type) || Object.hasOwn(Nt.e, tt)) && null !== (Bt = (0, Nt.g)(tt)) && void 0 !== Bt ? Bt : null
    }
  },
  39348: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => xt,
      f: () => gt,
      i: () => Dt,
      l: () => Yt
    });
    var kt = Bt(155);
    const St = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      Nt = {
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

    function gt(tt) {
      var rt;
      return null !== (rt = Nt[tt]) && void 0 !== rt ? rt : {
        translationKey: ""
      }
    }
    const Lt = {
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

    function Yt(tt) {
      return St.includes(tt)
    }

    function Dt(tt) {
      var rt;
      return !0 === (null === tt || void 0 === tt || null === (rt = tt.customAttributes) || void 0 === rt ? void 0 : rt.cannotEnchant)
    }

    function dt(tt) {
      const rt = Math.sin(tt / 80),
        Bt = tt => {
          if (tt <= 0) return 0;
          if (tt > 1) return 1;
          let rt = 0;
          const Bt = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let kt = 0; kt < Bt.length; kt++) {
            rt += (kt % 2 === 0 ? 1 : -1) * Bt[kt] * Math.pow(tt, 2 + kt) / (2 + kt)
          }
          return 72 * rt
        },
        kt = .3 - .78 * rt,
        St = .5 - .78 * rt,
        Nt = .6 - .7 * rt,
        gt = .8 - .6 * rt;
      let Lt = Bt(kt),
        Yt = Bt(St) - Lt,
        Dt = Bt(Nt) - Yt - Lt,
        dt = Bt(gt) - Dt - Yt - Lt;
      kt < .041 && (Yt /= 1 - Lt, Dt /= 1 - Lt, dt /= 1 - Lt, Lt = 0), St < .041 && (Lt /= 1 - Yt, Dt /= 1 - Yt, dt /= 1 - Yt, Yt = 0), Nt < .041 && (Lt /= 1 - Dt, Yt /= 1 - Dt, dt /= 1 - Dt, Dt = 0), gt < .041 && (Lt /= 1 - dt, Yt /= 1 - dt, Dt /= 1 - dt, dt = 0);
      return {
        commonProb: Lt,
        uncommonProb: Yt,
        rareProb: Dt,
        epicProb: dt,
        legendaryProb: 1 - (dt + Dt + Yt + Lt)
      }
    }

    function xt(tt, rt) {
      const {
        min: Bt,
        max: St
      } = Lt[tt][rt], Nt = kt.c.sampleUniformIntDistribution(Bt, St, "includeMax");
      return {
        ...dt(Nt),
        level: Nt
      }
    }
  },
  9985: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt,
      h: () => St
    });
    const kt = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      St = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  10115: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      e: () => Nt
    });
    var kt = Bt(10033);
    const St = "Air",
      Nt = Object.freeze(new kt.d(St, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  39491: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt
    });
    const kt = 10
  },
  39145: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => kt,
      e: () => St,
      h: () => Lt,
      i: () => Nt,
      m: () => gt
    });
    const kt = 4194304,
      St = 16777216,
      Nt = 25,
      gt = 4096,
      Lt = 8192
  },
  39136: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Nt,
      d: () => Yt,
      e: () => St,
      g: () => Lt,
      j: () => gt,
      m: () => dt,
      p: () => Dt,
      t: () => xt
    });
    var kt = Bt(39145);
    const St = "/v1/part",
      Nt = "/v1/finish",
      gt = "/v1/release",
      Lt = "/v1/relay",
      Yt = kt.c,
      Dt = 6e4,
      dt = 15e3;

    function xt(tt) {
      return Math.ceil(tt / 16384 * 1e3)
    }
  },
  39485: () => {},
  8334: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt,
      e: () => gt,
      g: () => kt,
      h: () => it,
      k: () => xt,
      l: () => St,
      m: () => Nt,
      o: () => Dt,
      p: () => dt,
      q: () => nt
    });
    const kt = 5;

    function St(tt) {
      return tt === kt
    }

    function Nt(tt) {
      return [...tt.features]
    }
    const gt = 262144,
      Lt = 256,
      Yt = 256;

    function Dt(tt) {
      if ("object" !== typeof tt || null === tt || Array.isArray(tt)) return "The pack has no files.";
      const rt = [];
      for (const [Bt, kt] of Object.entries(tt)) {
        if ("string" !== typeof kt) return `${Bt} isn't text.`;
        rt.push({
          path: Bt,
          source: kt
        })
      }
      return rt.sort(((tt, rt) => xt(tt.path, rt.path))),
        function(tt) {
          if (0 === tt.length) return "The pack has no .wgsl files.";
          if (tt.length > Lt) return `The pack has more than ${Lt} .wgsl files.`;
          const rt = new Set;
          for (const {
              path: Bt
            }
            of tt) {
            const tt = Ut(Bt);
            if (null !== tt) return tt;
            if (rt.has(Bt)) return `The pack has two files at ${Bt}.`;
            rt.add(Bt)
          }
          return nt(tt) > gt ? `The pack's .wgsl files are over ${gt/1024} KB in total.` : null
        }(rt) ?? rt
    }

    function dt(tt) {
      const rt = {};
      for (const Bt of tt) rt[Bt.path] = Bt.source;
      return rt
    }

    function xt(tt, rt) {
      return tt < rt ? -1 : tt > rt ? 1 : 0
    }

    function nt(tt) {
      const rt = new TextEncoder;
      let Bt = 0;
      for (const {
          source: kt
        }
        of tt) Bt += rt.encode(kt).byteLength;
      return Bt
    }

    function Ut(tt) {
      if (!tt.toLowerCase().endsWith(".wgsl")) return `${tt} isn't a .wgsl file.`;
      if (tt.length > Yt) return `A file path is over ${Yt} characters.`;
      if (tt.includes("\\") || /[\u0000-\u001f]/.test(tt)) return `${tt} isn't a valid file path.`;
      return tt.split("/").some((tt => "" === tt || "." === tt || ".." === tt)) ? `${tt} isn't a valid file path.` : null
    }
    const Mt = /^(.*)\[rot\[([1-4])$/;

    function it(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const kt = new Map;
      rt.forEach(((tt, rt) => {
        let {
          numAnimStates: Bt,
          animStartIdx: St
        } = tt;
        for (let Nt = 1; Nt < Bt; Nt++) kt.set(St + Nt - 1, rt)
      }));
      const St = Object.entries(tt),
        Nt = new Map;
      for (const [it, Wt] of St) {
        const tt = Mt.exec(it);
        "1" === tt?.[2] && Nt.set(tt[1], Wt + 1)
      }
      const gt = tt => {
          const rt = Mt.exec(tt);
          return rt && Nt.has(rt[1]) ? {
            root: rt[1],
            rotation: Number(rt[2]) - 1
          } : null
        },
        Lt = new Set(St.map((tt => {
          let [rt] = tt;
          return gt(rt)?.root ?? rt
        }))),
        Yt = (tt, Bt) => {
          const kt = tt.replace(/_?0$/, "");
          return (rt[Bt]?.numAnimStates ?? 0) > 1 && !Lt.has(kt) ? kt : tt
        },
        Dt = new Map;
      for (const [Mt, it] of St) Dt.set(it, Yt(gt(Mt)?.root ?? Mt, it));
      const dt = St.reduce(((tt, rt) => {
          let [, Bt] = rt;
          return Math.max(tt, Bt + 1)
        }), 0),
        xt = Array.from({
          length: dt
        }, ((tt, rt) => ({
          id: rt + 1,
          rotation: 0
        }))),
        nt = new Map,
        Ut = new Map;
      for (const [Mt, it] of St) {
        const tt = gt(Mt),
          rt = kt.get(it);
        if (void 0 !== rt) {
          const Bt = Dt.get(rt);
          Ut.set(Mt, {
            name: Mt,
            texture: Bt,
            kind: "frame"
          }), tt && !Ut.has(tt.root) && Ut.set(tt.root, {
            name: tt.root,
            texture: Bt,
            kind: "frame"
          });
          continue
        }
        const Bt = Dt.get(it),
          St = tt?.root ?? Mt;
        if (Bt !== St && Ut.set(St, {
            name: St,
            texture: Bt,
            kind: "frame"
          }), tt) {
          const rt = Nt.get(tt.root);
          xt[it] = {
            id: rt,
            rotation: tt.rotation
          }, nt.set(Bt, rt), Ut.set(Mt, {
            name: Mt,
            texture: Bt,
            kind: "rotation"
          })
        } else nt.set(Bt, it + 1)
      }
      for (const Mt of nt.keys()) Ut.delete(Mt);
      for (const [Mt, it] of Bt) {
        const tt = nt.get(it);
        void 0 === tt || nt.has(Mt) || (nt.set(Mt, tt), Ut.delete(Mt))
      }
      return {
        named: [...nt].sort(((tt, rt) => {
          let [Bt] = tt, [kt] = rt;
          return Bt < kt ? -1 : Bt > kt ? 1 : 0
        })).map((tt => {
          let [rt, Bt] = tt;
          return {
            name: rt,
            id: Bt
          }
        })),
        aliases: [...Ut.values()],
        layers: xt
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);