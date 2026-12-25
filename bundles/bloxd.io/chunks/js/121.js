export const id = 121;
export const ids = [121];
export const modules = {
  8087: (tt, rt, Bt) => {
    Bt.d(rt, {
      $: () => kt.T,
      Ae: () => Ct,
      B: () => Ot,
      Bc: () => kt.Jb,
      C: () => kt.w,
      Cb: () => Br,
      Dc: () => kt.Kb,
      Dd: () => kt.Gc,
      De: () => st,
      E: () => Wr,
      Eb: () => Rt,
      Ed: () => kt.Mc,
      Fc: () => kt.Ob,
      Gb: () => kt.hb,
      Gd: () => Nt,
      Hb: () => kr,
      Hc: () => kt.Pb,
      He: () => Yt,
      I: () => mt,
      Ib: () => Nr,
      Jd: () => ft,
      Kc: () => kt.Ub,
      Kd: () => xr,
      L: () => gt,
      Le: () => Tt,
      Mb: () => kt.kb,
      N: () => pt,
      O: () => fr,
      Ob: () => Ur,
      Oc: () => Kr,
      Od: () => At,
      P: () => Et,
      Pe: () => Xr,
      Q: () => kt.D,
      Qb: () => kt.rb,
      Qc: () => Mr,
      Rd: () => zt,
      Se: () => Mt,
      T: () => Dt,
      Tb: () => St.f,
      Tc: () => Lr,
      U: () => kt.F,
      Ud: () => Jt,
      Vc: () => kt.Yb,
      Wb: () => jt,
      Wc: () => kt.$b,
      X: () => rr,
      Xd: () => et,
      Y: () => kt.G,
      Yb: () => ut,
      Z: () => Gt,
      _: () => kt.R,
      _b: () => yt,
      _c: () => kt.bc,
      ac: () => bt,
      ad: () => tr,
      bc: () => kt.ub,
      cd: () => kt.jc,
      ce: () => lt,
      d: () => kt.b,
      db: () => kt.X,
      fc: () => Ft,
      fd: () => kt.mc,
      g: () => kt.c,
      gb: () => xt,
      ge: () => vt,
      hb: () => Zt,
      hc: () => wt,
      he: () => Ht,
      i: () => kt.e,
      jc: () => Dr,
      jd: () => kt.qc,
      ke: () => dr,
      l: () => Sr,
      lb: () => kt.Y,
      m: () => Wt,
      mc: () => Xt,
      md: () => kt.wc,
      me: () => Zr,
      n: () => kt.h,
      nd: () => kt.yc,
      ob: () => kt.Z,
      oc: () => ir,
      pb: () => qt,
      q: () => kt.l,
      qb: () => Yr,
      qc: () => St.h,
      qe: () => Qt,
      rb: () => dt,
      rd: () => kt.Bc,
      u: () => it,
      uc: () => Kt,
      ue: () => It,
      vb: () => kt.ab,
      vd: () => nt,
      w: () => nr,
      wc: () => gr,
      x: () => Pt,
      yb: () => ot,
      yd: () => ct,
      ye: () => Vt,
      zc: () => kt.Hb,
      zd: () => kt.Ec
    });
    var kt = Bt(8095),
      St = Bt(4381);
    const Nt = Math.round(1e3 / kt.Mc),
      gt = 4,
      Lt = 2;

    function Yt() {
      return crypto.getRandomValues(new Uint32Array(Lt))
    }
    const Dt = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      dt = 16,
      xt = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      nt = 3,
      Ut = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function Mt(tt) {
      return (tt.nametagsHidden ? ht.NametagsHidden : 0) | (tt.crouchToggle ? ht.CrouchToggle : 0) | (tt.bhopDisabled ? ht.BhopDisabled : 0) | (tt.disableBobbing ? ht.DisableBobbing : 0) | (tt.ezTowering ? ht.EzTowering | ht.EzTowerJump : 0) | (tt.ezBridging ? ht.EzBridging : 0) | (tt.showChunkBorders ? ht.ShowChunkBorders : 0) | (tt.touchWalk ? ht.TouchWalk : 0) | (tt.edgeGuard ? ht.EdgeGuard : 0) | (tt.plainOthers ? ht.PlainOthers : 0)
    }
    const it = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      Wt = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      ft = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      Kt = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      Zt = 5,
      Xt = 4294967295;

    function Qt(tt) {
      const rt = {
        off: 0,
        lit: Ut.CellLight,
        all: Ut.CellLight | Ut.CellLightUnlit
      } [tt.cellLight];
      return (tt.showFog ? Ut.ShowFog : 0) | (tt.lighting ? Ut.Lighting : 0) | (tt.chunkFade ? Ut.ChunkFade : 0) | rt
    }
    const wt = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      ht = {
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
      Ot = {
        Release: 1,
        KeepTouches: 2
      },
      jt = {
        Point: 1,
        Stamped: 2
      },
      Pt = {
        Add: 1,
        Clear: 2
      },
      ct = 1,
      bt = 8,
      mt = 16777215,
      yt = 4,
      Ft = {
        Resume: 1
      },
      pt = {
        Held: 1
      };

    function st(tt, rt) {
      return (tt | rt << 8) >>> 0
    }

    function Ct(tt) {
      return 255 & tt
    }

    function Vt(tt) {
      return tt >>> 8
    }

    function Tt(tt) {
      return tt + 3 & -4
    }
    const ut = 16777216,
      Jt = 20;
    const At = 8,
      qt = 8,
      zt = 16777216,
      lt = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      ot = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      et = 16,
      Ht = {
        Lost: 0,
        Gone: 1
      },
      vt = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function It(tt) {
      return tt === vt.WorldgenSeed || tt === vt.Generate
    }
    const Gt = 4,
      Rt = 99,
      Et = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      tr = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      rr = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      Br = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      kr = 12,
      Sr = 16,
      Nr = 4,
      gr = 12,
      Lr = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      Yr = 4,
      Dr = 8,
      dr = 8,
      xr = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      nr = {
        Crit: 1,
        HitSelf: 2
      },
      Ur = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      Mr = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      ir = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      Wr = 12,
      fr = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      Kr = 67108864;

    function Zr(tt) {
      for (const [rt, Bt] of Object.entries(kt.D))
        if (Bt === tt) return rt;
      return `Unknown${tt}`
    }

    function Xr(tt) {
      return {
        status: tt[kt.Z.Status],
        lastError: tt[kt.Z.LastError],
        lastErrorDetail: tt[kt.Z.LastErrorDetail],
        errorCount: tt[kt.Z.ErrorCount],
        frameIndex: tt[kt.Z.FrameIndex],
        tickIndex: tt[kt.Z.TickIndex],
        renderPending: tt[kt.Z.RenderPending],
        firstView: tt[kt.Z.FirstView],
        chunksCancelled: tt[kt.Z.ChunksCancelled]
      }
    }
  },
  8083: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt,
      g: () => Nt,
      h: () => St
    });
    var kt = Bt(8087);

    function St(tt) {
      return "none" !== tt
    }

    function Nt(tt, rt) {
      if (!tt) return "none";
      switch (rt) {
        case kt.db.Drawn:
          return "drawn";
        case kt.db.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function gt(tt) {
      return "drawn" === tt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);