export const id = 119;
export const ids = [119, 120];
export const modules = {
  7791: (kk, mk, Gk) => {
    Gk.d(mk, {
      $: () => nk,
      C: () => Dk,
      Cb: () => rk,
      E: () => Gm,
      Fb: () => yk,
      G: () => uk,
      I: () => Sk,
      Ib: () => Nk,
      L: () => xk,
      Mb: () => zk,
      N: () => Hk,
      P: () => Qk,
      Pb: () => Wk,
      Qb: () => Rk,
      R: () => ck,
      Sb: () => Pk,
      T: () => Tk,
      Vb: () => Yk,
      X: () => xm,
      Y: () => Mk,
      Yb: () => Ek,
      Zb: () => Vk,
      _b: () => sk,
      ab: () => jk,
      ac: () => Ak,
      bc: () => Fk,
      cb: () => Zk,
      e: () => pk,
      eb: () => Jk,
      f: () => lk,
      fb: () => vk,
      fc: () => fk,
      h: () => gk,
      hb: () => dk,
      hc: () => ak,
      jc: () => wk,
      l: () => Xk,
      lb: () => Ck,
      m: () => Uk,
      mc: () => mm,
      nb: () => qk,
      nc: () => hk,
      ob: () => Ok,
      p: () => ik,
      qb: () => bk,
      rc: () => cm,
      s: () => Lk,
      ub: () => tk,
      v: () => hm,
      w: () => Ik,
      wb: () => Kk,
      x: () => Qm,
      y: () => ek,
      yb: () => Bk,
      zb: () => km
    });
    const Qk = 38,
      hk = 33.333333333333336,
      ck = {
        AbiVersion: 0,
        Status: 1,
        LastError: 2,
        ErrorCount: 3,
        FrameIndex: 4,
        TicksRun: 5,
        TicksDropped: 6,
        Alpha: 7,
        NetOutPtr: 8,
        NetOutLen: 9,
        WorkerOutPtr: 10,
        WorkerOutLen: 11,
        EventsPtr: 12,
        EventsLen: 13,
        ScenePtr: 14,
        SceneLen: 15,
        TickIndex: 16,
        LastErrorDetail: 17,
        RenderPending: 18,
        GpuSampled: 19,
        GpuTimed: 20,
        GpuFrameUs: 21,
        TickUs: 22,
        RenderUs: 23,
        FirstView: 24,
        ChunksCancelled: 25,
        PingSent: 26,
        NetInKept: 27,
        FrameDraw: 28,
        Pacing: 29,
        PacingLagUs: 30,
        LoadSteps: 31,
        NetDrainUs: 32,
        NetKeptStreak: 33,
        RenderSendsUs: 34,
        RenderPrepUs: 35,
        RenderDrawUs: 36,
        RenderEmitUs: 37
      },
      xk = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      Hk = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      Jk = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      dk = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Zk = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256
      },
      jk = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      Mk = 18,
      nk = {
        ChunksReceived: 0,
        ChunksStored: 1,
        JobsSent: 2,
        JobsDone: 3,
        JobsInFlight: 4,
        WorkersLive: 5,
        WorkersRetired: 6,
        ViewQueuedPrograms: 7,
        FirstViewLinkMs: 8,
        FirstViewTerrainMs: 9,
        FirstViewHeldMs: 10,
        FirstViewOtherMs: 11,
        FirstViewGaps: 12,
        FirstViewGapMs: 13,
        WorldgenResults: 14,
        WorldgenWorkerMs: 15,
        WorldgenKept: 16,
        WorldgenReplaced: 17
      },
      ek = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      Xk = {
        Leaves: 1,
        SnowDrop: 2,
        SnowFlurry: 4,
        Ice: 8,
        Fireflies: 16,
        Water: 32,
        WaterDrip: 64,
        CrystalGlint: 128,
        OreGlint: 256
      },
      Uk = {
        Low: 0,
        Default: 1,
        High: 2
      },
      gk = 16,
      lk = 262144,
      pk = 524288,
      qk = 8,
      Ck = 1,
      Rk = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6,
        Stale: 7,
        Audit: 8
      },
      Pk = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      Lk = 6,
      ik = 1,
      Ik = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      Tk = {
        KeyDown: 1,
        KeyUp: 2,
        MouseMove: 3,
        MouseDown: 4,
        MouseUp: 5,
        Wheel: 6,
        TouchStart: 7,
        TouchMove: 8,
        TouchEnd: 9,
        TouchCancel: 10,
        PointerLock: 11,
        Resize: 12,
        Focus: 13,
        Blur: 14,
        UiPrefs: 15,
        Binding: 16,
        UiCapture: 17,
        Sensitivity: 18,
        Joystick: 19,
        TouchButton: 20,
        TouchZone: 21,
        Options: 22,
        AntiCheat: 23,
        PadAction: 24,
        PadLook: 25,
        EnvPrefs: 32
      },
      vk = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      Sk = {
        RawMessage: 1,
        CoreErrors: 2,
        LocalHurt: 16,
        AttackHit: 17,
        HealthChanged: 18,
        LocalPlayerBound: 19,
        ConnectionState: 20,
        ReconnectGrace: 5,
        GameCalls: 96,
        JoinPreloadEnded: 6,
        LocalTeleported: 21,
        PhysicsType: 22,
        VehicleEffect: 23,
        InputAction: 24,
        ZoomChanged: 25,
        ZoomDisabled: 26,
        SendRefused: 27,
        KeepAliveDue: 28,
        GameCamera: 29,
        BhopDisabled: 30,
        TickEnd: 32,
        EntitySpawned: 33,
        EntityDespawned: 34,
        ChangeBlockFail: 39,
        ChangeBlockFailEnd: 46,
        InventoryEvent: 48,
        HeldItemChanged: 49,
        ShotDamage: 50,
        EnchantOffer: 51,
        UiEvent: 52,
        EntityInfoChanged: 53,
        ChunkSlot: 55,
        PlaySound: 40,
        SoundPos: 41,
        SoundSet: 42,
        SoundFade: 43,
        SoundStop: 44,
        SoundReset: 45,
        EnvLighting: 54,
        SkyImages: 64,
        ReplayFailed: 56,
        ReplayOption: 57,
        ReplayFilePart: 58,
        ReplayFileReady: 59,
        ReplayOpened: 60,
        ReplayUiEvent: 61,
        RecorderEvent: 62,
        Images: 128,
        ModelRequests: 129,
        ModelTaken: 130,
        RenderReload: 3,
        TerrainTexturesWanted: 4
      },
      uk = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      Dk = 4,
      ak = 4,
      wk = 65535,
      Ek = {
        Open: 1,
        TooLarge: 2,
        NothingStaged: 3,
        NotPlayback: 4,
        NotOpen: 5,
        BadValue: 6,
        Crop: 7,
        NotLive: 8,
        ModuleLoad: 9,
        ModuleTrap: 10,
        Port: 11
      },
      Yk = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      Ok = 88,
      Kk = 0,
      bk = 24,
      tk = 48,
      Bk = 80,
      Nk = {
        FilePartDone: 526,
        FileDone: 527,
        Control: 528,
        Prefs: 529,
        Option: 530,
        FlyingText: 531,
        PlayerKilled: 532,
        Killfeed: 533,
        Session: 534
      },
      Wk = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      Vk = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      zk = {
        RecordingStarted: 0,
        RecordingStopped: 1,
        RecordingDiscarded: 2,
        ClipSaved: 3,
        ClipEmpty: 4,
        ClippingNotOn: 5,
        Disallowed: 6,
        ClippingOn: 7,
        ClippingOff: 8,
        LimitReached: 9,
        ClipSettingsChanged: 10,
        SaveBusy: 11,
        CloseViewerFirst: 12,
        FileDiscarded: 13,
        SaveFailed: 14,
        RecordingTurnedOff: 15
      },
      Ak = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      yk = 65535,
      Fk = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      fk = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      rk = 2,
      sk = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      km = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      mm = {
        SkyTable: 600,
        SkyImagesReady: 601,
        SkyTableHeaderBytes: 8,
        SkyTableEntryBytes: 92,
        SkyImagesReadyBytes: 32,
        KindNone: 0,
        KindCustom: 1,
        KindEarth: 2,
        AddedId: 65534,
        MaxAdded: 32,
        CubeFaces: 6,
        Failed: 0
      },
      Gm = {
        Bytes: 88,
        Inclination: 0,
        Turbidity: 1,
        Luminance: 2,
        Rayleigh: 3,
        MieCoefficient: 4,
        MieDirectionalG: 5,
        Distance: 6,
        Azimuth: 7,
        Params: 8,
        SunPosition: 256,
        CameraOffsetX: 512,
        CameraOffsetY: 1024,
        CameraOffsetZ: 2048,
        Up: 4096,
        VertexTint: 8192,
        UseSunPosition: 16384,
        Dithering: 32768,
        InfiniteDistance: 65536,
        SunPositionAt: 32,
        CameraOffsetAt: 44,
        UpAt: 56,
        VertexTintAt: 68,
        PresentAt: 80,
        FlagsAt: 84
      },
      Qm = {
        None: 0,
        InputOverCapacity: 1,
        InputTruncated: 2,
        InputUnknownKind: 3,
        InputNonFinite: 4,
        NetOverCapacity: 16,
        NetTruncated: 17,
        NetOversize: 18,
        NetBadKind: 19,
        NetConnUnknown: 20,
        NetConnBackwards: 21,
        WorkerOverCapacity: 32,
        WorkerTruncated: 33,
        WorkerUnknownKind: 34,
        TimeNonFinite: 48,
        TimeBackwards: 49,
        GameCallThrew: 50,
        ResumeUnconsumed: 51,
        CallLogMismatch: 52,
        TerrainTextureRefused: 53,
        TerrainTextureMissing: 54,
        ShaderPackRefused: 55,
        ReserveTooLarge: 64,
        ReserveFailed: 65,
        GrowFailed: 66,
        EventOversize: 80,
        OutputFull: 81,
        StateCorrupt: 128,
        OriginRefused: 129,
        CoreBusy: 138,
        WorldWorldgenRefused: 88,
        WorldWorldgenResultMalformed: 89,
        WorldBlockDataInvalid: 90,
        WorldNetDecode: 96,
        WorldChunkId: 97,
        WorldChunkVoxels: 98,
        WorldChunkLight: 99,
        WorldSendFailed: 100,
        WorldEditInvalid: 101,
        WorldPlayerInvalid: 102,
        WorldNoVoxels: 103,
        WorldStoreCorrupt: 224,
        WorldWorldgenTrapped: 226,
        WorldRegistryInvalid: 227,
        WorldStreamStartInvalid: 228,
        PresentationRigRefused: 160,
        PresentationSceneRefused: 161,
        PresentationModelMissing: 162,
        PresentationAnimDecode: 163,
        PresentationSettingDecode: 164,
        PresentationParticleDecode: 165,
        PresentationNodeUnknown: 166,
        PresentationStateFull: 167,
        PresentationBindingUnfit: 168,
        PresentationClipUnplayable: 169,
        PresentationObjectOpsDropped: 170,
        PresentationImageFailed: 171,
        PresentationDracoFailure: 144,
        NetNotGameRoom: 184,
        NetEnvelope: 185,
        NetMessageDecode: 186,
        NetNoHandshake: 187,
        NetRejoin: 188,
        NetHandshake: 189,
        NetSchemaDesync: 136,
        ReplicationUnknownType: 192,
        ReplicationBadId: 193,
        ReplicationFull: 194,
        ReplicationNamesFull: 195,
        ReplicationRosterFull: 196,
        ReplicationEffectsFull: 197,
        ReplicationNoDecoder: 198,
        ReplicationResetFailed: 137,
        OptionsMalformed: 56,
        OptionsRecordBad: 57,
        ItemsDeadlinesFull: 73,
        ItemsThrowablesFull: 75,
        ItemsSendLatchFull: 76,
        ItemsBadSlotJson: 77,
        ItemsUnknownItem: 78,
        ItemsMessageDecode: 79,
        ItemsRecipeBad: 82,
        ItemsSendFailed: 83,
        ItemsMarkerLost: 84,
        ItemsCallStackFull: 85,
        ItemsUiDropsFull: 272,
        ItemsReplayRefused: 273,
        ApiCmdUnknownKind: 67,
        ApiCmdBadLength: 68,
        ApiCmdTruncated: 69,
        ApiQueryBadArgs: 70,
        ApiScratchTooLarge: 71,
        AudioUnknownSound: 86,
        JobsRefused: 104,
        JobsResultMalformed: 105,
        JobsUnknownJob: 106,
        JobsWorkerIndexInvalid: 107,
        JobsWorkerOutFull: 108,
        JobsTablesRefused: 109,
        JobsVisInputRefused: 110,
        JobsKeyInvalid: 111,
        JobsTrapped: 288,
        JobsTrapGaveUp: 289,
        JobsTablesRetired: 290,
        JobsHeapGaveUp: 291,
        JobsTablesTrapped: 232,
        JobsWorkerTablesRefused: 233,
        EffectsUnknownPreset: 256,
        EffectsParticleCmdBad: 257,
        EffectsParticleKeysFull: 258,
        EffectsUnknownAnchor: 259,
        EffectsGrowingFull: 260,
        EffectsMessageDecode: 261,
        EnvUnknownSky: 264,
        EnvSkyTableBad: 265,
        EnvSkyRowsRefused: 266,
        EnvSkyReleasesLost: 267,
        EnvOverlayRowsRefused: 268,
        SendsSendRefused: 58,
        SendsSendMalformed: 59,
        SendsSendQueueFull: 60,
        SendsAntiCheatRecordBad: 61,
        SendsSendFailed: 62,
        RenderDeviceLost: 176,
        RenderSceneRowNotDrawn: 177,
        RenderChunkMeshNotDrawn: 178,
        RenderShaderPackNotRun: 179,
        RenderInternal: 180,
        RenderCaveCullingOff: 181,
        RenderGlErrorAfterRestore: 182,
        RenderSerialLinks: 183,
        RenderOutOfMemory: 200,
        RenderValidation: 201,
        RenderSurfaceUnusable: 202,
        RenderPipelineFailed: 203,
        RenderStateCorrupt: 204,
        RenderDeviceUnrecoverable: 205,
        PlayerMessageDecode: 112,
        PlayerMovementFailed: 113,
        PlayerPhysicsFailed: 114,
        PlayerConfirmQueueFull: 115,
        PlayerSendFailed: 116,
        PlayerBadPhysicsState: 117,
        PlayerBadOverride: 118,
        PlayerNonFinitePosition: 119,
        PlayerEventsFull: 120,
        PlayerMultiplierSetDropped: 121,
        CameraNonFinite: 126,
        CameraCmdBad: 127,
        CameraScriptedPoseRefused: 296,
        InputBadKey: 122,
        InputBadAction: 123,
        InputBadTouch: 124,
        InputEdgesFull: 125,
        ReplayDrops: 87,
        ReplayRecorderDrops: 304
      },
      hm = 8,
      cm = {
        GameCodeMessage: 4,
        NewOtherEntitySettings: 23,
        NewClientOptions: 37,
        Chat: 64,
        ChatRemoved: 108,
        UiRequestPopup: 8,
        TaskProgress: 9,
        CustomKillfeed: 15,
        TopRightHelper: 24,
        NewUiRequest: 51,
        PlayerKilled: 61,
        OverShopInfo: 43,
        ShowShopTutorial: 76,
        SetCookie: 0,
        LeaveValues: 85,
        CustomAnalyticsEvent: 31,
        ProgressionEvent: 19,
        ResourceEvent: 22,
        LeaderboardResponse: 30,
        ResumeComplete: 105,
        ProgressBarUpdate: 33,
        RemoveMiddleScreenBar: 90,
        WorldVariation: 5,
        EditItemCraftingRecipes: 78
      },
      xm = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  7786: (kk, mk, Gk) => {
    Gk.d(mk, {
      $c: () => lm,
      $d: () => Nk,
      Ab: () => Qk.R,
      B: () => Mm,
      Bc: () => qk,
      Be: () => Ek,
      Cd: () => Qk.ac,
      Dc: () => Xm,
      Eb: () => Bk,
      Ec: () => hk.m,
      Ed: () => Qk.bc,
      F: () => Ik,
      Fe: () => wk,
      G: () => Lk,
      Gb: () => Jm,
      Gc: () => lk,
      Gd: () => Qk.fc,
      Id: () => Mk,
      J: () => Qk.v,
      Jb: () => Zk,
      Jd: () => Tk,
      Je: () => Jk,
      Kc: () => xm,
      Kd: () => Qk.hc,
      Le: () => Ok,
      M: () => Um,
      Mb: () => Qk.T,
      Md: () => Qk.jc,
      Nb: () => Vk,
      Nc: () => Qk.ob,
      Ob: () => Gm,
      Od: () => Qk.nc,
      P: () => Sk,
      Pe: () => qm,
      Q: () => xk,
      Rc: () => Qk.qb,
      Re: () => ek,
      Sb: () => rk,
      Sd: () => ck,
      T: () => ak,
      Tb: () => Qk.Y,
      Vc: () => Qk.ub,
      Vd: () => gk,
      Wc: () => Qk.wb,
      X: () => gm,
      Xb: () => Qm,
      Yb: () => cm,
      Yc: () => Qk.yb,
      Yd: () => jm,
      Zc: () => Qk.Fb,
      Zd: () => tk,
      _: () => sk,
      _b: () => Qk.$,
      ab: () => Qk.x,
      ac: () => nm,
      bb: () => dk,
      bc: () => Qk.eb,
      be: () => bk,
      cb: () => Qk.y,
      cc: () => hk.g,
      cd: () => em,
      d: () => Qk.e,
      ec: () => ik,
      ed: () => Hm,
      ee: () => zk,
      fd: () => Qk.Ib,
      gb: () => mm,
      h: () => Qk.f,
      hd: () => Qk.Mb,
      ib: () => Qk.C,
      ic: () => Kk,
      ie: () => Wk,
      k: () => Qk.h,
      kb: () => fk,
      lc: () => uk,
      ld: () => Qk.Pb,
      le: () => yk,
      me: () => Ak,
      ne: () => Zm,
      o: () => hm,
      ob: () => Qk.I,
      pc: () => vk,
      pd: () => km,
      pe: () => pm,
      q: () => Uk,
      qc: () => Qk.fb,
      rb: () => Qk.L,
      sb: () => Qk.N,
      sd: () => Qk.Vb,
      t: () => Qk.l,
      tb: () => jk,
      te: () => Ck,
      ub: () => pk,
      uc: () => Dk,
      ud: () => Qk.Yb,
      w: () => Qk.m,
      wc: () => Rk,
      x: () => Xk,
      xe: () => Fk,
      yb: () => Qk.P,
      yc: () => dm,
      yd: () => Qk.Zb,
      ye: () => Yk
    });
    var Qk = Gk(7791),
      hk = Gk(4210);
    const ck = Math.round(1e3 / Qk.nc),
      xk = 4,
      Hk = 2;

    function Jk() {
      return crypto.getRandomValues(new Uint32Array(Hk))
    }
    const dk = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      Zk = 16,
      jk = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      Mk = 3,
      nk = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function ek(kk) {
      return (kk.nametagsHidden ? Pk.NametagsHidden : 0) | (kk.crouchToggle ? Pk.CrouchToggle : 0) | (kk.bhopDisabled ? Pk.BhopDisabled : 0) | (kk.disableBobbing ? Pk.DisableBobbing : 0) | (kk.ezTowering ? Pk.EzTowering | Pk.EzTowerJump : 0) | (kk.ezBridging ? Pk.EzBridging : 0) | (kk.showChunkBorders ? Pk.ShowChunkBorders : 0) | (kk.touchWalk ? Pk.TouchWalk : 0) | (kk.edgeGuard ? Pk.EdgeGuard : 0) | (kk.plainOthers ? Pk.PlainOthers : 0)
    }
    const Xk = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      Uk = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      gk = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      lk = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      pk = 5,
      qk = 4294967295;

    function Ck(kk) {
      const mk = {
        off: 0,
        lit: nk.CellLight,
        all: nk.CellLight | nk.CellLightUnlit
      } [kk.cellLight];
      return (kk.showFog ? nk.ShowFog : 0) | (kk.lighting ? nk.Lighting : 0) | (kk.chunkFade ? nk.ChunkFade : 0) | mk
    }
    const Rk = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      Pk = {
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
      Lk = {
        Release: 1,
        KeepTouches: 2
      },
      ik = {
        Point: 1,
        Stamped: 2
      },
      Ik = {
        Add: 1,
        Clear: 2
      },
      Tk = 1,
      vk = 8,
      Sk = 16777215,
      uk = 4,
      Dk = {
        Resume: 1
      },
      ak = {
        Held: 1
      };

    function wk(kk, mk) {
      return (kk | mk << 8) >>> 0
    }

    function Ek(kk) {
      return 255 & kk
    }

    function Yk(kk) {
      return kk >>> 8
    }

    function Ok(kk) {
      return kk + 3 & -4
    }
    const Kk = 16777216,
      bk = 20;
    const tk = 8,
      Bk = 8,
      Nk = 16777216,
      Wk = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      Vk = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      zk = 16,
      Ak = {
        Lost: 0,
        Gone: 1
      },
      yk = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function Fk(kk) {
      return kk === yk.WorldgenSeed || kk === yk.Generate
    }
    const fk = 4,
      rk = 99,
      sk = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      km = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      mm = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      Gm = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      Qm = 12,
      hm = 16,
      cm = 4,
      xm = 12,
      Hm = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      Jm = 4,
      dm = 8,
      Zm = 8,
      jm = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      Mm = {
        Crit: 1,
        HitSelf: 2
      },
      nm = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      em = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      Xm = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      Um = 12,
      gm = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      lm = 67108864;

    function pm(kk) {
      for (const [mk, Gk] of Object.entries(Qk.x))
        if (Gk === kk) return mk;
      return `Unknown${kk}`
    }

    function qm(kk) {
      return {
        status: kk[Qk.R.Status],
        lastError: kk[Qk.R.LastError],
        lastErrorDetail: kk[Qk.R.LastErrorDetail],
        errorCount: kk[Qk.R.ErrorCount],
        frameIndex: kk[Qk.R.FrameIndex],
        tickIndex: kk[Qk.R.TickIndex],
        renderPending: kk[Qk.R.RenderPending],
        firstView: kk[Qk.R.FirstView],
        chunksCancelled: kk[Qk.R.ChunksCancelled]
      }
    }
  },
  7777: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => xk,
      g: () => ck,
      k: () => hk
    });
    var Qk = Gk(7786);

    function hk(kk) {
      return "none" !== kk
    }

    function ck(kk, mk) {
      if (!kk) return "none";
      switch (mk) {
        case Qk.sb.Drawn:
          return "drawn";
        case Qk.sb.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function xk(kk) {
      return "drawn" === kk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);