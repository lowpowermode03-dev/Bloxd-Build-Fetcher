export const id = 122;
export const ids = [122];
export const modules = {
  8385: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      $: () => yZ,
      $b: () => wZ,
      Ab: () => SZ,
      Bc: () => UZ,
      C: () => zZ,
      Cb: () => WZ,
      Dc: () => kZ,
      Eb: () => YZ,
      F: () => dZ,
      H: () => yf,
      Hb: () => FZ,
      Hc: () => Gf,
      Ib: () => TZ,
      Kb: () => OZ,
      Kc: () => sZ,
      L: () => vZ,
      Nb: () => RZ,
      Nc: () => Nf,
      P: () => PZ,
      Qb: () => sf,
      R: () => pf,
      Sb: () => Qf,
      U: () => qZ,
      W: () => HZ,
      Wb: () => BZ,
      Y: () => iZ,
      Yb: () => mZ,
      _: () => pZ,
      bb: () => aZ,
      d: () => AZ,
      dc: () => lZ,
      e: () => bZ,
      f: () => JZ,
      fb: () => GZ,
      g: () => cZ,
      gc: () => LZ,
      h: () => oZ,
      hb: () => EZ,
      ic: () => eZ,
      kc: () => DZ,
      l: () => nZ,
      lb: () => gf,
      mb: () => CZ,
      mc: () => VZ,
      nb: () => KZ,
      o: () => uZ,
      ob: () => IZ,
      pc: () => xZ,
      q: () => XZ,
      rb: () => gZ,
      sb: () => rZ,
      sc: () => af,
      t: () => MZ,
      uc: () => jZ,
      vb: () => tZ,
      vc: () => Zf,
      w: () => rf,
      wb: () => NZ,
      yc: () => ff,
      z: () => hZ
    });
    const aZ = 38,
      sZ = 33.333333333333336,
      GZ = {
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
      pZ = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      yZ = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      rZ = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      NZ = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      gZ = {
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
      IZ = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      CZ = 20,
      KZ = {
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
        WorldgenReplaced: 17,
        RequestsWaiting: 18,
        OldestRequestMs: 19
      },
      vZ = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      uZ = {
        Block: 0,
        CanChange: 1,
        Rule: 2,
        Area: 3,
        Refused: 6,
        Capture: 12,
        Undos: 13,
        UndoAgeMs: 14,
        AltHeld: 15,
        BreakHeld: 16,
        Words: 17
      },
      qZ = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      zZ = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      hZ = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      oZ = {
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
      nZ = {
        LabLow: 0,
        Default: 1,
        High: 2,
        LowPack: 3,
        Phone: 4,
        PhoneLowPack: 5
      },
      JZ = {
        LowPack: 0,
        Phone: 0,
        PhoneLowPack: 0
      },
      cZ = 16,
      bZ = 524288,
      AZ = 1048576,
      WZ = 8,
      SZ = 1,
      LZ = {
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
      eZ = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      MZ = 6,
      XZ = 1,
      dZ = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      EZ = {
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
      tZ = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      iZ = {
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
      HZ = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      PZ = 4,
      UZ = 4,
      kZ = 65535,
      VZ = {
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
      DZ = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      YZ = 88,
      OZ = 0,
      FZ = 24,
      TZ = 48,
      RZ = 80,
      mZ = {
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
      lZ = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      xZ = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      wZ = {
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
      jZ = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      BZ = 65535,
      Zf = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      ff = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      Qf = 2,
      af = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      sf = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      Gf = {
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
      pf = {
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
      yf = {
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
      rf = 8,
      Nf = {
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
      gf = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  39726: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => rZ,
      c: () => NZ,
      f: () => GZ
    });
    var aZ = QZ(116),
      sZ = QZ(796);

    function GZ(ZZ, fZ, QZ) {
      if ("webgpu" === ZZ) return QZ ? ((0, aZ.seedGpuVendor)(QZ), {
        vendor: QZ,
        renderer: ""
      }) : null;
      try {
        const QZ = gZ(ZZ, fZ);
        "webgl" === ZZ && QZ && (0, sZ.H)(QZ);
        const GZ = null === QZ || void 0 === QZ ? void 0 : QZ.getExtension("WEBGL_debug_renderer_info");
        if (QZ && GZ) {
          const ZZ = String(QZ.getParameter(GZ.UNMASKED_VENDOR_WEBGL)),
            fZ = String(QZ.getParameter(GZ.UNMASKED_RENDERER_WEBGL));
          return (0, aZ.seedGpuVendor)(ZZ), (0, sZ.N)(ZZ, fZ), {
            vendor: ZZ,
            renderer: fZ
          }
        }
        QZ && (0, sZ.N)(String(QZ.getParameter(QZ.VENDOR)), String(QZ.getParameter(QZ.RENDERER)))
      } catch {}
      return null
    }
    const pZ = !0;
    let yZ = !1;

    function rZ(ZZ) {
      const fZ = [];
      try {
        const QZ = gZ("webgl", ZZ);
        if (QZ) {
          const ZZ = QZ.getExtension("WEBGL_debug_renderer_info"),
            aZ = [QZ.VENDOR, QZ.RENDERER, ...ZZ ? [ZZ.UNMASKED_VENDOR_WEBGL, ZZ.UNMASKED_RENDERER_WEBGL] : []];
          fZ.push(...aZ.map((ZZ => String(QZ.getParameter(ZZ)))))
        }
      } catch {}
      const QZ = fZ.join(" ");
      yZ = pZ && /PowerVR|Imagination/.test(QZ) && QZ.includes("ANGLE"), yZ && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
    }

    function NZ() {
      return yZ
    }

    function gZ(ZZ, fZ) {
      return "transferControlToOffscreen" in fZ ? "webgl" === ZZ ? fZ.getContext("webgl2") : fZ.getContext("webgl") : fZ.getContext("webgl2")
    }
  },
  39740: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => NZ,
      g: () => CZ,
      j: () => IZ
    });
    var aZ = QZ(965),
      sZ = QZ(6322),
      GZ = QZ(116),
      pZ = QZ(787),
      yZ = QZ(1053);
    const rZ = new Set;

    function NZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rZ;
      if (yZ.g) return;
      const fZ = (0, GZ.pageOperatingSystem)();
      if ("android" !== fZ && "windows" !== fZ) return;
      if ("windows" === fZ) {
        if ((0, yZ.d)("webgl_default")) return;
        return ZZ => "qualcomm" === (0, GZ.normaliseGpuVendor)((0, pZ.c)(ZZ).vendor)
      }
      const QZ = (0, aZ.v)();
      return null !== QZ && ZZ.has(QZ) ? ZZ => (0, aZ.t)((0, pZ.c)(ZZ).vendor, QZ) : "compat" === (0, sZ.c)() ? function(ZZ) {
        if (null !== ZZ && sZ.b.has(ZZ)) return;
        return fZ => {
          const {
            vendor: QZ,
            architecture: yZ
          } = (0, pZ.c)(fZ);
          return null !== ZZ ? function(ZZ, fZ) {
            return (0, aZ.t)(ZZ, fZ) || (0, aZ.h)(ZZ, "") === fZ
          }(QZ, ZZ) : !gZ.has((0, GZ.normaliseGpuVendor)(QZ)) && !sZ.b.has((0, aZ.h)(QZ, yZ))
        }
      }(QZ) : void 0
    }
    const gZ = new Set(["arm", "powervr"]);

    function IZ(ZZ, fZ) {
      return "override" === ZZ ? () => !0 : fZ()
    }
    async function CZ() {
      try {
        const ZZ = NZ(),
          fZ = navigator.gpu;
        if (void 0 === ZZ || void 0 === fZ) return !1;
        const QZ = await (0, pZ.n)(fZ, {
          seed: !1,
          compatibility: ZZ
        });
        return "string" !== typeof QZ && QZ.compatibility && !(0, pZ.h)(QZ.adapter)
      } catch (ZZ) {
        return console.error("WebGPU compatibility-mode adapter request failed.", ZZ), !1
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);