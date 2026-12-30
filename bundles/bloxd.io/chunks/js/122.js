export const id = 122;
export const ids = [122];
export const modules = {
  8638: (KK, wK, iK) => {
    iK.d(wK, {
      $: () => Kw,
      $d: () => yK,
      Ad: () => pK.zc,
      B: () => Rw,
      Be: () => qK,
      C: () => CK,
      Cc: () => YK,
      Ce: () => EK,
      Db: () => rw,
      Eb: () => WK,
      Ed: () => pK.Cc,
      Ee: () => fK,
      F: () => XK,
      Fd: () => pK.Ec,
      G: () => MK,
      Gb: () => pK.nb,
      Gc: () => tw,
      Ib: () => SK,
      Ic: () => aK.m,
      Id: () => vK,
      Ie: () => dK,
      Jc: () => PK,
      K: () => Pw,
      Kd: () => NK,
      Ke: () => OK,
      Mb: () => iw,
      Me: () => rK,
      Nc: () => Xw,
      Nd: () => pK.Hc,
      O: () => nK,
      Oc: () => pK.Jb,
      Od: () => pK.Kc,
      Pb: () => lK,
      Pc: () => pK.Mb,
      Qe: () => eK,
      Rc: () => pK.Ob,
      Rd: () => ww,
      S: () => pK.J,
      Tb: () => pK.qb,
      Ub: () => pw,
      Ud: () => pK.Nc,
      Ue: () => qw,
      V: () => QK,
      Vc: () => pK.Sb,
      Vd: () => AK,
      Ve: () => jK,
      Wb: () => Aw,
      Wd: () => cK,
      X: () => pK.L,
      Xb: () => pK.tb,
      Xd: () => Uw,
      Yd: () => ZK,
      Zc: () => pK.Tb,
      _b: () => sw,
      bc: () => pK.yb,
      bd: () => pK.$b,
      cb: () => pK.N,
      cc: () => aK.f,
      d: () => pK.e,
      de: () => FK,
      e: () => pK.g,
      eb: () => kK,
      f: () => pK.i,
      fd: () => uw,
      g: () => pK.k,
      gb: () => pK.$,
      gc: () => HK,
      ge: () => mK,
      i: () => aw,
      ic: () => oK,
      id: () => jw,
      j: () => RK,
      jb: () => pK.cb,
      k: () => pK.o,
      kc: () => DK,
      kd: () => Vw,
      ld: () => pK.ac,
      mb: () => pK.gb,
      md: () => pK.dc,
      me: () => zK,
      nb: () => UK,
      o: () => pK.p,
      oc: () => bK,
      od: () => pK.hc,
      pd: () => BK,
      pe: () => GK,
      r: () => tK,
      rb: () => uK,
      sb: () => pK.jb,
      sc: () => pK.Bb,
      sd: () => pK.pc,
      te: () => TK,
      uc: () => JK,
      ud: () => pK.sc,
      v: () => vw,
      w: () => hK,
      wb: () => pK.mb,
      x: () => LK,
      xc: () => gK,
      xe: () => Ww,
      yc: () => Qw,
      yd: () => pK.wc,
      z: () => pK.w,
      zb: () => xK,
      ze: () => Yw
    });
    var pK = iK(8645),
      aK = iK(4964);
    const AK = Math.round(1e3 / pK.Nc),
      XK = 4,
      VK = 2;

    function rK() {
      return crypto.getRandomValues(new Uint32Array(VK))
    }
    const QK = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      WK = 16,
      UK = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      vK = 3,
      sK = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function jK(KK) {
      return (KK.nametagsHidden ? IK.NametagsHidden : 0) | (KK.crouchToggle ? IK.CrouchToggle : 0) | (KK.bhopDisabled ? IK.BhopDisabled : 0) | (KK.disableBobbing ? IK.DisableBobbing : 0) | (KK.ezTowering ? IK.EzTowering | IK.EzTowerJump : 0) | (KK.ezBridging ? IK.EzBridging : 0) | (KK.showChunkBorders ? IK.ShowChunkBorders : 0) | (KK.touchWalk ? IK.TouchWalk : 0) | (KK.edgeGuard ? IK.EdgeGuard : 0) | (KK.plainOthers ? IK.PlainOthers : 0)
    }
    const tK = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      RK = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      cK = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      PK = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      uK = 5,
      YK = 4294967295;

    function qK(KK) {
      const wK = {
        off: 0,
        lit: sK.CellLight,
        all: sK.CellLight | sK.CellLightUnlit
      } [KK.cellLight];
      return (KK.showFog ? sK.ShowFog : 0) | (KK.lighting ? sK.Lighting : 0) | (KK.chunkFade ? sK.ChunkFade : 0) | wK
    }
    const gK = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      IK = {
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
      LK = {
        Release: 1,
        KeepTouches: 2
      },
      HK = {
        Point: 1,
        Stamped: 2
      },
      hK = {
        Add: 1,
        Clear: 2
      },
      NK = 1,
      bK = 8,
      CK = 16777215,
      DK = 4,
      JK = {
        Resume: 1
      },
      MK = {
        Held: 1
      };

    function OK(KK, wK) {
      return (KK | wK << 8) >>> 0
    }

    function dK(KK) {
      return 255 & KK
    }

    function fK(KK) {
      return KK >>> 8
    }

    function eK(KK) {
      return KK + 3 & -4
    }
    const oK = 16777216,
      FK = 20;
    const ZK = 8,
      xK = 8,
      yK = 16777216,
      zK = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      SK = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      mK = 16,
      TK = {
        Lost: 0,
        Gone: 1
      },
      GK = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function EK(KK) {
      return KK === GK.WorldgenSeed || KK === GK.Generate
    }
    const kK = 4,
      lK = 99,
      nK = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      BK = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      Kw = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      ww = {
        STORE_SHIFT: 24,
        ROWS: 16777215
      },
      iw = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      pw = 12,
      aw = 16,
      Aw = 4,
      Xw = 12,
      Vw = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      rw = 4,
      Qw = 8,
      Ww = 8,
      Uw = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      vw = {
        Crit: 1,
        HitSelf: 2
      },
      sw = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      jw = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      tw = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      Rw = 12,
      Pw = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      uw = 67108864;

    function Yw(KK) {
      for (const [wK, iK] of Object.entries(pK.J))
        if (iK === KK) return wK;
      return `Unknown${KK}`
    }

    function qw(KK) {
      return {
        status: KK[pK.mb.Status],
        lastError: KK[pK.mb.LastError],
        lastErrorDetail: KK[pK.mb.LastErrorDetail],
        errorCount: KK[pK.mb.ErrorCount],
        frameIndex: KK[pK.mb.FrameIndex],
        tickIndex: KK[pK.mb.TickIndex],
        renderPending: KK[pK.mb.RenderPending],
        firstView: KK[pK.mb.FirstView],
        chunksCancelled: KK[pK.mb.ChunksCancelled]
      }
    }
  },
  8630: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK,
      g: () => AK,
      h: () => aK
    });
    var pK = iK(8638);

    function aK(KK) {
      return "none" !== KK
    }

    function AK(KK, wK) {
      if (!KK) return "none";
      switch (wK) {
        case pK.mb.Drawn:
          return "drawn";
        case pK.mb.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function XK(KK) {
      return "drawn" === KK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);