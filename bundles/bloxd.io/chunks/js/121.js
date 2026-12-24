export const id = 121;
export const ids = [121];
export const modules = {
  8120: (ii, ui, Ui) => {
    Ui.d(ui, {
      $: () => Ii,
      $d: () => zi,
      Ab: () => ei.W,
      Ad: () => ei.hc,
      B: () => ri,
      Bc: () => ti,
      Bd: () => ei.kc,
      Be: () => Su,
      Dc: () => vu,
      Eb: () => ei._,
      Ed: () => ei.nc,
      F: () => qi,
      Fb: () => xi,
      Fe: () => su,
      Gc: () => si,
      Gd: () => ei.pc,
      Hb: () => Iu,
      Ie: () => Oi,
      J: () => ei.r,
      Jc: () => Qu,
      Jd: () => ei.qc,
      Je: () => Bi,
      K: () => zu,
      Kb: () => vi,
      Mc: () => Ri.j,
      Md: () => Pi,
      Me: () => yi,
      N: () => ni,
      Nb: () => ei.bb,
      Ob: () => Mi,
      Oc: () => Yi,
      Oe: () => Ni,
      Q: () => mi,
      Qb: () => eu,
      Qd: () => ki,
      Qe: () => fi,
      Rc: () => lu,
      Re: () => Gi,
      T: () => Ei,
      Tb: () => Ci,
      Tc: () => ei.Ab,
      Td: () => ei.sc,
      Ub: () => ei.fb,
      Vd: () => ei.wc,
      Ve: () => Ki,
      W: () => Yu,
      Xc: () => ei.Bb,
      Y: () => iu,
      Yb: () => Ru,
      Yd: () => ei.Bc,
      Ye: () => Ou,
      Z: () => ei.z,
      Zc: () => ei.Cb,
      _d: () => Wi,
      ac: () => mu,
      ad: () => ei.Gb,
      af: () => Zi,
      bb: () => ei.B,
      c: () => ei.b,
      cc: () => ei.gb,
      de: () => Pu,
      e: () => ei.d,
      ed: () => ei.Jb,
      fb: () => Uu,
      gb: () => ei.E,
      gc: () => Zu,
      he: () => Fi,
      i: () => ei.f,
      ib: () => Li,
      id: () => ei.Rb,
      j: () => Wu,
      jc: () => ei.pb,
      kb: () => ei.M,
      kd: () => du,
      ld: () => Xu,
      le: () => ai,
      m: () => Qi,
      nc: () => Ri.c,
      nd: () => Gu,
      ne: () => oi,
      o: () => ei.g,
      ob: () => ei.O,
      od: () => ei.Ub,
      oe: () => bi,
      pc: () => gi,
      qd: () => ei.Yb,
      rb: () => ei.S,
      rc: () => ci,
      s: () => ei.i,
      sc: () => Vi,
      sd: () => ei.Zb,
      se: () => Ai,
      te: () => wi,
      vb: () => Si,
      w: () => Xi,
      wc: () => ji,
      wd: () => uu,
      x: () => Du,
      xe: () => Ji,
      yb: () => di,
      yc: () => ei.sb,
      zc: () => Hi,
      zd: () => ei.dc
    });
    var ei = Ui(8128),
      Ri = Ui(4500);
    const Wi = Math.round(1e3 / ei.Bc),
      mi = 4,
      li = 2;

    function Gi() {
      return crypto.getRandomValues(new Uint32Array(li))
    }
    const Ii = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      vi = 16,
      Si = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      Pi = 3,
      Di = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function Zi(ii) {
      return (ii.nametagsHidden ? Ti.NametagsHidden : 0) | (ii.crouchToggle ? Ti.CrouchToggle : 0) | (ii.bhopDisabled ? Ti.BhopDisabled : 0) | (ii.disableBobbing ? Ti.DisableBobbing : 0) | (ii.ezTowering ? Ti.EzTowering | Ti.EzTowerJump : 0) | (ii.ezBridging ? Ti.EzBridging : 0) | (ii.showChunkBorders ? Ti.ShowChunkBorders : 0) | (ii.touchWalk ? Ti.TouchWalk : 0) | (ii.edgeGuard ? Ti.EdgeGuard : 0) | (ii.plainOthers ? Ti.PlainOthers : 0)
    }
    const Xi = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      Qi = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      zi = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      Yi = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      di = 5,
      si = 4294967295;

    function Oi(ii) {
      const ui = {
        off: 0,
        lit: Di.CellLight,
        all: Di.CellLight | Di.CellLightUnlit
      } [ii.cellLight];
      return (ii.showFog ? Di.ShowFog : 0) | (ii.lighting ? Di.Lighting : 0) | (ii.chunkFade ? Di.ChunkFade : 0) | ui
    }
    const ti = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      Ti = {
        NametagsHidden: 1,
        CrouchToggle: 2,
        BhopDisabled: 4,
        DisableBobbing: 8,
        EzTowering: 16,
        EzBridging: 32,
        ShowChunkBorders: 64,
        TouchWalk: 128,
        EdgeGuard: 256,
        EdgeGuardLong: 512,
        EzTowerJump: 1024,
        PlainOthers: 2048,
        All: 4095
      },
      qi = {
        Release: 1,
        KeepTouches: 2
      },
      gi = {
        Point: 1,
        Stamped: 2
      },
      ri = {
        Add: 1,
        Clear: 2
      },
      ki = 1,
      ji = 8,
      ni = 16777215,
      Vi = 4,
      Hi = {
        Resume: 1
      },
      Ei = {
        Held: 1
      };

    function fi(ii, ui) {
      return (ii | ui << 8) >>> 0
    }

    function Ni(ii) {
      return 255 & ii
    }

    function yi(ii) {
      return ii >>> 8
    }

    function Ki(ii) {
      return ii + 3 & -4
    }
    const ci = 16777216,
      oi = 20;
    const Fi = 8,
      xi = 8,
      ai = 16777216,
      Ai = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      Mi = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      bi = 16,
      Ji = {
        Lost: 0,
        Gone: 1
      },
      wi = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function Bi(ii) {
      return ii === wi.WorldgenSeed || ii === wi.Generate
    }
    const Li = 4,
      Ci = 99,
      iu = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      uu = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      Uu = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      eu = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      Ru = 12,
      Wu = 16,
      mu = 4,
      lu = 12,
      Gu = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      Iu = 4,
      vu = 8,
      Su = 8,
      Pu = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      Du = {
        Crit: 1,
        HitSelf: 2
      },
      Zu = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      Xu = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      Qu = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      zu = 12,
      Yu = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      du = 67108864;

    function su(ii) {
      for (const [ui, Ui] of Object.entries(ei.z))
        if (Ui === ii) return ui;
      return `Unknown${ii}`
    }

    function Ou(ii) {
      return {
        status: ii[ei._.Status],
        lastError: ii[ei._.LastError],
        lastErrorDetail: ii[ei._.LastErrorDetail],
        errorCount: ii[ei._.ErrorCount],
        frameIndex: ii[ei._.FrameIndex],
        tickIndex: ii[ei._.TickIndex],
        renderPending: ii[ei._.RenderPending],
        firstView: ii[ei._.FirstView],
        chunksCancelled: ii[ei._.ChunksCancelled]
      }
    }
  },
  8113: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      h: () => Wi,
      k: () => Ri
    });
    var ei = Ui(8120);

    function Ri(ii) {
      return "none" !== ii
    }

    function Wi(ii, ui) {
      if (!ii) return "none";
      switch (ui) {
        case ei.rb.Drawn:
          return "drawn";
        case ei.rb.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function mi(ii) {
      return "drawn" === ii
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);