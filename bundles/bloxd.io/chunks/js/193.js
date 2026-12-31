export const id = 193;
export const ids = [193];
export const modules = {
  55269: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      h: () => cU
    });
    const EU = 4;

    function cU(UU, pU, aU) {
      const cU = UU.length + aU.length;
      let XU;
      try {
        XU = new Uint8Array(cU + EU + pU.length)
      } catch (dU) {
        return console.warn("No memory for a replay file's section, saved without it", dU), UU
      }
      return XU.set(UU), XU.set(aU, UU.length), new DataView(XU.buffer).setUint32(cU, aU.length, !0), XU.set(pU, cU + EU), XU
    }

    function XU(UU, pU) {
      const aU = UU.length - pU.length - EU;
      if (!(aU >= 0 && pU.every(((pU, cU) => UU[aU + EU + cU] === pU)))) return null;
      const cU = aU - new DataView(UU.buffer, UU.byteOffset, UU.length).getUint32(aU, !0);
      return cU < 0 ? null : {
        before: UU.subarray(0, cU),
        payload: UU.subarray(cU, aU)
      }
    }
  },
  11029: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      e: () => hU,
      g: () => DU,
      k: () => sU
    });
    var EU = aU(31);
    const cU = 1500,
      XU = 1e3,
      dU = {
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
      HU = new Set(Object.values(dU).filter((UU => "Error" === UU.type)).map((UU => UU.text)));

    function sU(UU) {
      return UU instanceof Error && HU.has(UU.message) ? UU.message : void 0
    }

    function hU(UU) {
      EU.n.Ov("hideBottomMessage", UU.text)
    }

    function DU(UU) {
      var pU;
      const aU = null !== (pU = UU.timeoutMs) && void 0 !== pU ? pU : "Error" === UU.type ? cU : XU;
      EU.n.Ov("showBottomMessage", {
        message: UU.text,
        timeoutLength: aU,
        type: UU.type
      })
    }
  },
  55260: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => MU,
      e: () => TU,
      f: () => lU,
      j: () => fU
    });
    var EU = aU(467),
      cU = aU(428),
      XU = aU(469),
      dU = aU(28),
      HU = aU(2728),
      sU = aU(1609),
      hU = aU(1628),
      DU = aU(1639),
      vU = aU(55269),
      AU = aU(55274);
    const nU = (new TextEncoder).encode("BLXCHATS"),
      MU = 1e4,
      KU = 100,
      VU = 1e3,
      bU = 8388608,
      CU = /^[\w \-']{1,60}$/;

    function rU(UU, pU) {
      if ("object" !== typeof UU || null === UU) return "string" === typeof UU ? [{
        str: UU
      }] : [];
      const aU = "style" in UU ? (0, EU.zc)(UU.style) : void 0,
        XU = void 0 === aU ? {} : {
          style: {
            color: aU
          }
        };
      if ("icon" in UU) return [{
        icon: UU.icon,
        ...XU
      }];
      if ((0, EU.Wb)(UU)) {
        const aU = dU.e.get("isTouchScreen"),
          EU = (0, HU.u)(UU.action, aU);
        if (null !== EU) return rU({
          str: EU,
          style: UU.style
        }, pU);
        const cU = (0, HU.t)(UU.action);
        return aU || null === cU ? [] : [{
          str: `[${(0,HU.q)(cU)}]`,
          ...XU
        }]
      }
      const vU = "str" in UU ? UU.str : UU;
      if ("string" === typeof vU) return [{
        str: vU,
        ...XU
      }];
      if ("object" !== typeof vU || null === vU) return [];
      if ("entityName" in vU) {
        var AU;
        return [...("entityName" in UU && null !== (AU = UU.ranks) && void 0 !== AU ? AU : []).flatMap((UU => {
          const {
            visible: aU,
            icon: EU,
            mainRGB: XU
          } = cU.f[UU];
          return aU ? rU({
            icon: EU,
            style: {
              color: XU
            }
          }, pU) : []
        })), {
          str: (0, DU.d)(vU.entityName, pU),
          ...XU
        }]
      }
      if ("translationKey" in vU) {
        const UU = hU.f.get().getCurrentLanguageCode();
        return (0, sU.E)(UU, vU.translationKey, (0, DU.g)(vU.params, pU)).map((UU => "string" === typeof UU ? {
          str: UU,
          ...XU
        } : {
          icon: UU.icon
        }))
      }
      return []
    }

    function TU(UU, pU) {
      return UU.flatMap((UU => rU(UU, pU))).flatMap((UU => "icon" in UU ? [UU] : "" === UU.str ? [] : [{
        ...UU,
        str: UU.str.slice(0, VU)
      }])).slice(-KU)
    }

    function fU(UU, pU, aU) {
      const EU = pU.slice(-MU);
      if (0 === EU.length) return UU;
      const cU = (new TextEncoder).encode(JSON.stringify(EU.map((UU => {
        let {
          rA: pU,
          segments: EU,
          fromPlayer: cU
        } = UU;
        return cU ? [aU - pU, EU] : [aU - pU, EU, 0]
      }))));
      return cU.length > bU ? fU(UU, EU.slice(Math.ceil(EU.length / 2)), aU) : (0, vU.h)(UU, nU, cU)
    }

    function WU(UU) {
      const {
        str: pU,
        icon: aU,
        style: EU
      } = null !== UU && void 0 !== UU ? UU : {}, cU = null === EU || void 0 === EU ? void 0 : EU.color, dU = (0, XU.b)(cU) ? {
        style: {
          color: cU
        }
      } : {};
      return "string" === typeof pU ? "" === pU ? null : {
        str: pU.slice(0, VU),
        ...dU
      } : "string" === typeof aU && CU.test(aU) ? {
        icon: aU,
        ...dU
      } : null
    }

    function qU(UU) {
      try {
        const pU = JSON.parse((new TextDecoder).decode(UU));
        return Array.isArray(pU) ? pU.slice(-MU) : []
      } catch {
        return []
      }
    }

    function lU(UU, pU) {
      var aU;
      const EU = null === (aU = (0, vU.e)((0, AU.l)(UU), nU)) || void 0 === aU ? void 0 : aU.payload;
      if (void 0 === EU || EU.length > bU) return [];
      const cU = [];
      for (const XU of qU(EU)) {
        if (!Array.isArray(XU) || !Number.isSafeInteger(XU[0]) || !Array.isArray(XU[1])) continue;
        const UU = pU - XU[0],
          aU = XU[1].slice(-KU).flatMap((UU => {
            var pU;
            return null !== (pU = WU(UU)) && void 0 !== pU ? pU : []
          }));
        UU >= 0 && UU <= pU && aU.length > 0 && cU.push({
          rA: UU,
          segments: aU,
          fromPlayer: 0 !== XU[2]
        })
      }
      return cU.sort(((UU, pU) => UU.rA - pU.rA))
    }
  },
  11048: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => vU,
      g: () => HU,
      i: () => hU
    });
    var EU = aU(11034);
    const cU = (new TextEncoder).encode("BLXFOLLO"),
      XU = "w",
      dU = "m";

    function HU(UU, pU) {
      if (null === pU || !EU.c.test(pU.Uc)) return UU;
      const aU = (new TextEncoder).encode(`${pU.whole?XU:dU}${pU.Uc}`),
        HU = new Uint8Array(UU.length + aU.length + 1 + cU.length);
      return HU.set(UU), HU.set(aU, UU.length), HU[UU.length + aU.length] = aU.length, HU.set(cU, UU.length + aU.length + 1), HU
    }

    function sU(UU) {
      const pU = UU.length - cU.length - 1,
        aU = cU.every(((aU, EU) => UU[pU + 1 + EU] === aU));
      return pU < 0 || !aU || UU[pU] > pU ? -1 : pU
    }

    function hU(UU) {
      const pU = sU(UU);
      return pU < 0 ? UU : UU.subarray(0, pU - UU[pU])
    }

    function DU(UU) {
      const pU = sU(UU);
      if (pU < 0) return null;
      const aU = (new TextDecoder).decode(UU.subarray(pU - UU[pU], pU)),
        cU = aU.slice(1);
      return (aU[0] === XU || aU[0] === dU) && EU.c.test(cU) ? {
        Uc: cU,
        whole: aU[0] === XU
      } : null
    }

    function vU(UU, pU) {
      var aU;
      const EU = null !== (aU = pU.followEntityId) && void 0 !== aU ? aU : null;
      return null !== EU ? {
        Uc: EU,
        whole: !0 === pU.fromStart
      } : void 0 === pU.matchKey ? DU(UU) : null
    }
  },
  55274: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU,
      f: () => rU,
      j: () => bU,
      l: () => CU
    });
    var EU = aU(55269),
      cU = aU(11048);
    const XU = (new TextEncoder).encode("BLXMARKS"),
      dU = 8,
      HU = 5e4,
      sU = 0,
      hU = 1,
      DU = 2,
      vU = 3,
      AU = 65535,
      nU = 2 * Math.PI;

    function MU(UU) {
      return Math.round(2.54 * Math.min(100, Math.max(0, UU)))
    }

    function KU(UU) {
      if ("hit" === UU.type) {
        const {
          screenPos: pU
        } = UU;
        return [UU.dU ? hU : sU, null === pU ? AU : MU(pU.x) | MU(pU.y) << 8]
      }
      const {
        direction: pU
      } = UU;
      return null !== pU && Number.isFinite(pU) ? [DU, Math.round((pU % nU + nU) % nU * (65535 / nU))] : [vU, 0]
    }

    function VU(UU, pU) {
      switch (UU) {
        case sU:
        case hU:
          return {
            type: "hit", dU: UU === hU, screenPos: pU === AU ? null : {
              x: (255 & pU) / 2.54,
              y: (pU >> 8) / 2.54
            }
          };
        case DU:
          return {
            type: "damage", direction: pU * (nU / 65535)
          };
        case vU:
          return {
            type: "damage", direction: null
          };
        default:
          return null
      }
    }

    function bU(UU, pU, aU) {
      const cU = pU.slice(-HU);
      if (0 === cU.length) return UU;
      const sU = new Uint8Array(cU.length * dU),
        hU = new DataView(sU.buffer);
      return cU.forEach(((UU, pU) => {
        let {
          rA: EU,
          mark: cU
        } = UU;
        const [XU, HU] = KU(cU);
        hU.setUint32(pU * dU, aU - EU, !0), hU.setUint8(pU * dU + 4, XU), hU.setUint16(pU * dU + 6, HU, !0)
      })), (0, EU.h)(UU, XU, sU)
    }

    function CU(UU) {
      var pU, aU;
      const dU = (0, cU.i)(UU);
      return null !== (pU = null === (aU = (0, EU.e)(dU, XU)) || void 0 === aU ? void 0 : aU.before) && void 0 !== pU ? pU : dU
    }

    function rU(UU, pU) {
      var aU;
      const sU = null === (aU = (0, EU.e)((0, cU.i)(UU), XU)) || void 0 === aU ? void 0 : aU.payload;
      if (void 0 === sU || sU.length % dU !== 0 || sU.length > HU * dU) return [];
      const hU = new DataView(sU.buffer, sU.byteOffset, sU.length),
        DU = [];
      for (let EU = 0; EU < sU.length; EU += dU) {
        const UU = pU - hU.getUint32(EU, !0),
          aU = VU(hU.getUint8(EU + 4), hU.getUint16(EU + 6, !0));
        UU >= 0 && null !== aU && DU.push({
          rA: UU,
          mark: aU
        })
      }
      return DU.sort(((UU, pU) => UU.rA - pU.rA))
    }
  },
  55255: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => EU,
      g: () => cU
    });
    const EU = ["recording", "freecam", "keyframe"];

    function cU() {
      const UU = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(UU[1]) << 32n | BigInt(UU[0])
    }
  },
  40236: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => hU,
      c: () => DU,
      f: () => dU
    });
    var EU = aU(106),
      cU = aU(840),
      XU = aU(6844);

    function dU(UU, pU, aU) {
      if ("webgpu" === UU) return aU ? ((0, EU.seedGpuVendor)(aU), {
        vendor: aU,
        renderer: ""
      }) : null;
      try {
        const aU = vU(UU, pU);
        "webgl" === UU && aU && (0, cU.B)(aU);
        const dU = null === aU || void 0 === aU ? void 0 : aU.getExtension("WEBGL_debug_renderer_info");
        if (aU && dU) {
          const UU = String(aU.getParameter(dU.UNMASKED_VENDOR_WEBGL)),
            pU = String(aU.getParameter(dU.UNMASKED_RENDERER_WEBGL));
          return (0, EU.seedGpuVendor)(UU), (0, cU.G)(UU, pU), (0, XU.s)(pU), {
            vendor: UU,
            renderer: pU
          }
        }
        aU && (0, cU.G)(String(aU.getParameter(aU.VENDOR)), String(aU.getParameter(aU.RENDERER)))
      } catch {}
      return (0, XU.C)(), null
    }
    const HU = !0;
    let sU = !1;

    function hU(UU) {
      const pU = [];
      try {
        const aU = vU("webgl", UU);
        if (aU) {
          const UU = aU.getExtension("WEBGL_debug_renderer_info"),
            EU = [aU.VENDOR, aU.RENDERER, ...UU ? [UU.UNMASKED_VENDOR_WEBGL, UU.UNMASKED_RENDERER_WEBGL] : []];
          pU.push(...EU.map((UU => String(aU.getParameter(UU)))))
        }
      } catch {}
      const aU = pU.join(" ");
      sU = HU && /PowerVR|Imagination/.test(aU) && aU.includes("ANGLE"), sU && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
    }

    function DU() {
      return sU
    }

    function vU(UU, pU) {
      return "transferControlToOffscreen" in pU ? "webgl" === UU ? pU.getContext("webgl2") : pU.getContext("webgl") : pU.getContext("webgl2")
    }
  },
  11034: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => DU,
      g: () => dU,
      k: () => cU,
      o: () => nU
    });
    const EU = {
      reason: "matchNotKept"
    };

    function cU(UU) {
      return "object" === typeof UU && null !== UU && UU.reason === EU.reason
    }
    const XU = "replays/m/",
      dU = 7776e6,
      HU = "A-Za-z0-9_",
      sU = new RegExp(`^${XU.replace(/\//g,"\\/")}\\d{8}\\/[${HU}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function hU(UU) {
      return "string" === typeof UU && sU.test(UU)
    }
    const DU = /^[0-9A-Za-z_-]{1,24}$/;
    const vU = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${sU.source})|(${vU.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function AU(UU) {
      return "string" === typeof UU && vU.test(UU)
    }

    function nU(UU) {
      return hU(UU) || AU(UU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);