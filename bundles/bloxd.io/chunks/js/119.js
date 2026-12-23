export const id = 119;
export const ids = [119, 120];
export const modules = {
  7867: (VV, GV, FV) => {
    FV.d(GV, {
      $b: () => HV,
      B: () => jV,
      Bb: () => QV,
      E: () => DV,
      Eb: () => bV,
      F: () => GG,
      Fb: () => sV,
      Gb: () => SV,
      I: () => mV,
      Jb: () => nV,
      K: () => BV,
      L: () => fV,
      Nb: () => PV,
      O: () => KV,
      Q: () => kV,
      Qb: () => tV,
      S: () => lV,
      T: () => pV,
      Tb: () => qV,
      W: () => lG,
      Xb: () => EV,
      Y: () => MV,
      Z: () => LV,
      Zb: () => JV,
      ab: () => XV,
      ac: () => hV,
      bb: () => dV,
      cb: () => yV,
      dc: () => xV,
      e: () => wV,
      f: () => YV,
      gb: () => aV,
      hc: () => NV,
      ib: () => IV,
      j: () => gV,
      jb: () => OV,
      k: () => RV,
      lb: () => oV,
      lc: () => zV,
      o: () => eV,
      ob: () => uV,
      oc: () => CV,
      pc: () => UV,
      rb: () => ZV,
      s: () => TV,
      sb: () => WV,
      t: () => AV,
      tc: () => VG,
      ub: () => rV,
      vc: () => iV,
      w: () => kG,
      y: () => cV,
      yb: () => vV,
      z: () => FG,
      zc: () => iG
    });
    const kV = 38,
      iV = 33.333333333333336,
      lV = {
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
      fV = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      KV = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      yV = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      IV = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      dV = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256,
        PlaceWaitOut: 512,
        PlacedLateNear: 1024,
        PlacedLateFar: 2048
      },
      XV = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      MV = 18,
      LV = {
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
      jV = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      RV = {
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
      eV = {
        Low: 0,
        Default: 1,
        High: 2
      },
      gV = 16,
      YV = 262144,
      wV = 524288,
      oV = 8,
      OV = 1,
      tV = {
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
      qV = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      AV = 6,
      TV = 1,
      cV = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      pV = {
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
      aV = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      BV = {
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
      mV = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      DV = 4,
      CV = 4,
      UV = 65535,
      JV = {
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
      EV = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      uV = 88,
      rV = 0,
      ZV = 24,
      WV = 48,
      vV = 80,
      SV = {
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
      PV = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      HV = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      nV = {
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
      xV = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      sV = 65535,
      NV = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      zV = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      bV = 2,
      hV = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      QV = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      VG = {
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
      GG = {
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
      FG = {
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
      kG = 8,
      iG = {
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
      lG = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  7861: (VV, GV, FV) => {
    FV.d(GV, {
      $: () => kV.B,
      $b: () => kV.cb,
      $c: () => kV.Gb,
      Ad: () => MV,
      B: () => XG,
      Bb: () => kV.S,
      Bc: () => lG,
      Bd: () => pV,
      Cc: () => kV.ob,
      Ce: () => JV,
      Dd: () => kV.oc,
      E: () => cV,
      Ed: () => kV.pc,
      Ee: () => UV,
      Fb: () => vV,
      Fe: () => yV,
      G: () => AV,
      Gb: () => KG,
      Gc: () => kV.rb,
      H: () => kV.w,
      Id: () => kV.vc,
      Ie: () => uV,
      J: () => RG,
      Jb: () => dV,
      Jd: () => lV,
      Je: () => wG,
      K: () => BV,
      Kb: () => kV.T,
      Kc: () => kV.sb,
      Lc: () => kV.ub,
      Le: () => jV,
      M: () => fV,
      Mc: () => kV.yb,
      Nb: () => HV,
      Nd: () => gV,
      O: () => CV,
      Ob: () => GG,
      P: () => eG,
      Pc: () => kV.Fb,
      Pd: () => dG,
      Qb: () => bV,
      Qc: () => gG,
      Rd: () => WV,
      T: () => hV,
      Tb: () => kV.Y,
      Ub: () => FG,
      Uc: () => LG,
      Vb: () => iG,
      Vd: () => SV,
      W: () => kV.z,
      Wb: () => kV.Z,
      X: () => IV,
      Xb: () => MG,
      Xc: () => fG,
      Xd: () => ZV,
      Yd: () => nV,
      b: () => kV.e,
      bc: () => iV.e,
      cb: () => VG,
      cd: () => kV.Jb,
      ce: () => PV,
      d: () => kV.f,
      db: () => kV.E,
      de: () => sV,
      ec: () => TV,
      ed: () => kV.Nb,
      gc: () => rV,
      h: () => kV.j,
      hb: () => zV,
      hc: () => mV,
      he: () => xV,
      ic: () => aV,
      id: () => QV,
      jc: () => kV.gb,
      kb: () => kV.K,
      kc: () => DV,
      l: () => kG,
      le: () => IG,
      m: () => eV,
      mc: () => tV,
      md: () => kV.Xb,
      nb: () => kV.L,
      ob: () => kV.O,
      p: () => kV.k,
      pd: () => kV.Zb,
      pe: () => YG,
      qc: () => yG,
      qd: () => kV.$b,
      qe: () => OV,
      sb: () => XV,
      sd: () => kV.dc,
      t: () => kV.o,
      ub: () => wV,
      uc: () => oV,
      ud: () => kV.hc,
      ue: () => NV,
      vc: () => jG,
      x: () => RV,
      xb: () => kV.Q,
      yc: () => iV.i,
      yd: () => kV.lc,
      ye: () => EV,
      zc: () => YV
    });
    var kV = FV(7867),
      iV = FV(4268);
    const lV = Math.round(1e3 / kV.vc),
      fV = 4,
      KV = 2;

    function yV() {
      return crypto.getRandomValues(new Uint32Array(KV))
    }
    const IV = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      dV = 16,
      XV = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      MV = 3,
      LV = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function jV(VV) {
      return (VV.nametagsHidden ? qV.NametagsHidden : 0) | (VV.crouchToggle ? qV.CrouchToggle : 0) | (VV.bhopDisabled ? qV.BhopDisabled : 0) | (VV.disableBobbing ? qV.DisableBobbing : 0) | (VV.ezTowering ? qV.EzTowering | qV.EzTowerJump : 0) | (VV.ezBridging ? qV.EzBridging : 0) | (VV.showChunkBorders ? qV.ShowChunkBorders : 0) | (VV.touchWalk ? qV.TouchWalk : 0) | (VV.edgeGuard ? qV.EdgeGuard : 0) | (VV.plainOthers ? qV.PlainOthers : 0)
    }
    const RV = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      eV = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      gV = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      YV = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      wV = 5,
      oV = 4294967295;

    function OV(VV) {
      const GV = {
        off: 0,
        lit: LV.CellLight,
        all: LV.CellLight | LV.CellLightUnlit
      } [VV.cellLight];
      return (VV.showFog ? LV.ShowFog : 0) | (VV.lighting ? LV.Lighting : 0) | (VV.chunkFade ? LV.ChunkFade : 0) | GV
    }
    const tV = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      qV = {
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
      AV = {
        Release: 1,
        KeepTouches: 2
      },
      TV = {
        Point: 1,
        Stamped: 2
      },
      cV = {
        Add: 1,
        Clear: 2
      },
      pV = 1,
      aV = 8,
      BV = 16777215,
      mV = 4,
      DV = {
        Resume: 1
      },
      CV = {
        Held: 1
      };

    function UV(VV, GV) {
      return (VV | GV << 8) >>> 0
    }

    function JV(VV) {
      return 255 & VV
    }

    function EV(VV) {
      return VV >>> 8
    }

    function uV(VV) {
      return VV + 3 & -4
    }
    const rV = 16777216,
      ZV = 20;
    const WV = 8,
      vV = 8,
      SV = 16777216,
      PV = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      HV = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      nV = 16,
      xV = {
        Lost: 0,
        Gone: 1
      },
      sV = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function NV(VV) {
      return VV === sV.WorldgenSeed || VV === sV.Generate
    }
    const zV = 4,
      bV = 99,
      hV = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      QV = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      VG = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      GG = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      FG = 12,
      kG = 16,
      iG = 4,
      lG = 12,
      fG = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      KG = 4,
      yG = 8,
      IG = 8,
      dG = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      XG = {
        Crit: 1,
        HitSelf: 2
      },
      MG = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      LG = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      jG = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      RG = 12,
      eG = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      gG = 67108864;

    function YG(VV) {
      for (const [GV, FV] of Object.entries(kV.z))
        if (FV === VV) return GV;
      return `Unknown${VV}`
    }

    function wG(VV) {
      return {
        status: VV[kV.S.Status],
        lastError: VV[kV.S.LastError],
        lastErrorDetail: VV[kV.S.LastErrorDetail],
        errorCount: VV[kV.S.ErrorCount],
        frameIndex: VV[kV.S.FrameIndex],
        tickIndex: VV[kV.S.TickIndex],
        renderPending: VV[kV.S.RenderPending],
        firstView: VV[kV.S.FirstView],
        chunksCancelled: VV[kV.S.ChunksCancelled]
      }
    }
  },
  7854: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV,
      g: () => lV,
      j: () => iV
    });
    var kV = FV(7861);

    function iV(VV) {
      return "none" !== VV
    }

    function lV(VV, GV) {
      if (!VV) return "none";
      switch (GV) {
        case kV.ob.Drawn:
          return "drawn";
        case kV.ob.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function fV(VV) {
      return "drawn" === VV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);