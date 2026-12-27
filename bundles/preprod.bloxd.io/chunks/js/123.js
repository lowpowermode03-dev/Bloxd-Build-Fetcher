export const id = 123;
export const ids = [123];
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
  44468: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => uZ,
      f: () => oZ,
      j: () => hZ,
      k: () => qZ
    });
    var aZ = QZ(23),
      sZ = QZ(44472),
      GZ = QZ(42445),
      pZ = QZ(44476),
      yZ = QZ(44466),
      rZ = QZ(44481),
      NZ = QZ(44501);

    function gZ(ZZ) {
      var fZ, QZ;
      const aZ = (0, GZ.h)();
      return aZ ? null === (fZ = (0, sZ.e)(aZ.api, ZZ[0], ZZ[1], ZZ[2])) || void 0 === fZ || null === (QZ = fZ.persisted) || void 0 === QZ ? void 0 : QZ.shared : void 0
    }

    function IZ(ZZ) {
      return `${ZZ[0]},${ZZ[1]},${ZZ[2]}`
    }
    const CZ = new Map;
    let KZ = null,
      vZ = 0;

    function uZ() {
      return vZ
    }

    function qZ(ZZ) {
      const fZ = null !== KZ && KZ.key === IZ(ZZ.pos) ? KZ.type : null;
      if (null === fZ) return ZZ;
      let QZ = null;
      if ("Iron" === fZ) {
        const {
          cachedPasskey: fZ,
          ...aZ
        } = zZ(ZZ.pos);
        QZ = {
          ty: null !== fZ && void 0 !== fZ ? fZ : [0, 0, 0, 0],
          ...aZ
        }
      }
      return {
        ...ZZ,
        type: fZ,
        ironChest: QZ
      }
    }

    function zZ(ZZ) {
      const fZ = gZ(ZZ),
        QZ = null === fZ || void 0 === fZ ? void 0 : fZ.ownerDbId,
        aZ = function(ZZ) {
          var fZ;
          let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gZ(ZZ);
          const aZ = IZ(ZZ),
            sZ = CZ.get(aZ);
          return sZ ? sZ.lastOpened < (null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.passkeyLastUpdated) && void 0 !== fZ ? fZ : 0) ? (CZ.delete(aZ), null) : [...sZ.ty] : null
        }(ZZ, fZ);
      return void 0 === QZ ? {
        cachedPasskey: aZ
      } : {
        ownerDbId: QZ,
        cachedPasskey: aZ
      }
    }(0, NZ.n)(pZ.b, (ZZ => {
      const fZ = (0, rZ.g)(pZ.b, ZZ);
      if (!(0, rZ.d)(fZ) || fZ.Os) return;
      if (vZ++, !fZ.Us || null === fZ.Ds) return void(KZ = null);
      const QZ = IZ(fZ.Ds);
      KZ = {
        key: QZ,
        type: fZ.Vs
      }, null !== fZ.Ys && CZ.set(QZ, {
        ty: [...fZ.Ys],
        lastOpened: Date.now()
      })
    })), (0, NZ.g)((() => {
      CZ.clear(), KZ = null, vZ++
    })), (0, NZ.k)((() => {
      aZ.l.jI("gameConnectionResumed"), null !== KZ && (KZ = null, vZ++, aZ.l.jI("chestToggleFromServer", !1, !0))
    }));
    const hZ = {
        boardEditRequested: {
          watch: ZZ => (0, aZ.p)("EditBoard", (fZ => {
            let {
              pos: QZ
            } = fZ;
            if (null === QZ) return void ZZ(null);
            const aZ = (0, GZ.h)(),
              sZ = (0, GZ.r)();
            aZ && sZ && ZZ(sZ.readBoardToEdit(aZ.api, aZ.chunks, QZ))
          }))
        },
        ironChestOpenRequested: {
          watch: ZZ => (0, aZ.p)("OpenIronChest", (fZ => {
            let {
              pos: QZ
            } = fZ;
            ZZ(function(ZZ) {
              return {
                pos: ZZ,
                ...zZ(ZZ)
              }
            }(QZ))
          }))
        }
      },
      oZ = {
        writeOnBoard(ZZ) {
          var fZ;
          let {
            pos: QZ,
            text: aZ,
            ey: sZ,
            textSize: pZ
          } = ZZ;
          null === (fZ = (0, GZ.h)()) || void 0 === fZ || fZ.send(yZ.b.UpdateBoard, (0, yZ.Y)({
            Sy: QZ,
            Ly: aZ,
            ey: sZ,
            My: pZ
          }))
        },
        writeBook(ZZ) {
          var fZ;
          let {
            pages: QZ,
            title: aZ,
            published: sZ
          } = ZZ;
          null === (fZ = (0, GZ.h)()) || void 0 === fZ || fZ.send(yZ.b.UpdateBook, (0, yZ._)({
            ag: QZ,
            sg: aZ,
            Gg: sZ
          }))
        },
        writeNameTag(ZZ) {
          var fZ;
          null === (fZ = (0, GZ.h)()) || void 0 === fZ || fZ.send(yZ.b.UpdateNameTag, ZZ)
        },
        setCustomLobbyBlock(ZZ) {
          let {
            pos: fZ,
            blockName: QZ
          } = ZZ;
          const aZ = (0, GZ.r)(),
            sZ = (0, GZ.h)();
          aZ && sZ && sZ.send(yZ.b.SetCustomLobbyBlock, (0, yZ.N)({
            ZI: aZ.blockIdOf(QZ),
            Bg: fZ
          }))
        }
      }
  },
  44513: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => IZ,
      e: () => pZ,
      g: () => gZ
    });
    var aZ = QZ(44456),
      sZ = QZ(8367),
      GZ = QZ(42445);

    function pZ() {
      var ZZ;
      const fZ = null === (ZZ = (0, GZ.h)()) || void 0 === ZZ ? void 0 : ZZ.api.localId;
      return void 0 === fZ || fZ === aZ.Uc ? null : String(fZ)
    }
    const yZ = new Set;
    let rZ = null;

    function NZ() {
      const ZZ = (0, GZ.h)();
      if (null === ZZ) return;
      let fZ = null;
      for (const aZ of yZ) try {
        aZ.follow(ZZ)
      } catch (QZ) {
        fZ ??= {
          error: QZ
        }
      }
      if (null !== fZ) throw fZ.error
    }

    function gZ(ZZ) {
      let fZ = null,
        QZ = null,
        aZ = !1;
      const pZ = {
        follow(sZ) {
          if (aZ || sZ === fZ) return;
          const GZ = QZ;
          if (fZ = sZ, QZ = null, null === GZ || void 0 === GZ || GZ(), aZ) return;
          const pZ = ZZ(sZ);
          aZ ? pZ() : QZ = pZ
        }
      };
      yZ.add(pZ), rZ ??= (0, sZ.t)(NZ);
      const gZ = () => {
          var ZZ;
          (aZ = !0, yZ.delete(pZ), 0 === yZ.size) && (null === (ZZ = rZ) || void 0 === ZZ || ZZ(), rZ = null);
          const sZ = QZ;
          fZ = null, QZ = null, null === sZ || void 0 === sZ || sZ()
        },
        IZ = (0, GZ.h)();
      if (null !== IZ) try {
        pZ.follow(IZ)
      } catch (CZ) {
        throw gZ(), CZ
      }
      return gZ
    }

    function IZ(ZZ, fZ, QZ) {
      return {
        current: () => {
          const QZ = (0, GZ.h)();
          return null === QZ ? fZ : ZZ(QZ)()
        },
        watch: fZ => gZ((aZ => {
          const sZ = ZZ(aZ);
          let GZ = sZ();
          return fZ(GZ), QZ((() => {
            const ZZ = sZ();
            ZZ !== GZ && (GZ = ZZ, fZ(ZZ))
          }))
        }))
      }
    }
  },
  44504: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => NZ
    });
    var aZ = QZ(42445),
      sZ = QZ(44513),
      GZ = QZ(44516);

    function pZ() {
      var ZZ, fZ;
      return null !== (ZZ = null === (fZ = (0, aZ.h)()) || void 0 === fZ ? void 0 : fZ.itemBridgeSources) && void 0 !== ZZ ? ZZ : GZ.c
    }

    function yZ(ZZ) {
      return {
        current: () => pZ().states[ZZ].current(),
        watch: fZ => (0, sZ.g)((QZ => {
          const aZ = QZ.itemBridgeSources.states[ZZ];
          return fZ(aZ.current()), aZ.watch(fZ)
        }))
      }
    }

    function rZ(ZZ) {
      return {
        watch: fZ => (0, sZ.g)((QZ => QZ.itemBridgeSources.events[ZZ].watch(fZ)))
      }
    }
    const NZ = {
      states: {
        inventory: yZ("inventory"),
        hotbar: yZ("hotbar"),
        crafting: yZ("crafting"),
        heldItemAim: yZ("heldItemAim")
      },
      events: {
        hotbarSlotRequested: rZ("hotbarSlotRequested"),
        hotbarScrolled: rZ("hotbarScrolled"),
        numberKeyPressed: rZ("numberKeyPressed"),
        inventoryDropRequested: rZ("inventoryDropRequested"),
        chestToggled: rZ("chestToggled"),
        chestRefreshed: rZ("chestRefreshed"),
        inventorySynced: rZ("inventorySynced"),
        enchantingTableOpened: rZ("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: ZZ => pZ().commands.selectHotbarSlot(ZZ),
        removeInventoryItem: ZZ => pZ().commands.removeInventoryItem(ZZ),
        swapInventorySlots: ZZ => pZ().commands.swapInventorySlots(ZZ),
        moveInventoryItem: ZZ => pZ().commands.moveInventoryItem(ZZ),
        quickMoveInventoryItem: ZZ => pZ().commands.quickMoveInventoryItem(ZZ),
        closeChest: ZZ => pZ().commands.closeChest(ZZ),
        focusCrafting: ZZ => pZ().commands.focusCrafting(ZZ),
        craftRecipe: ZZ => pZ().commands.craftRecipe(ZZ),
        salvageItem: ZZ => pZ().commands.salvageItem(ZZ),
        enchantItem: ZZ => pZ().commands.enchantItem(ZZ)
      },
      queries: {
        enchantingOffer: ZZ => pZ().queries.enchantingOffer(ZZ)
      }
    }
  },
  44460: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => WZ,
      e: () => AZ,
      g: () => SZ,
      i: () => bZ,
      k: () => JZ
    });
    var aZ = QZ(44527),
      sZ = QZ(746),
      GZ = QZ(2671),
      pZ = QZ(2683),
      yZ = QZ(6709),
      rZ = QZ(42994),
      NZ = QZ(1756),
      gZ = QZ(42445),
      IZ = QZ(8169),
      CZ = QZ(4543),
      KZ = QZ(44466),
      vZ = QZ(44468),
      uZ = QZ(44504);
    let qZ = null;

    function zZ(ZZ) {
      const fZ = new Map,
        QZ = QZ => {
          if ("string" !== typeof QZ) return;
          let aZ = fZ.get(QZ);
          return void 0 === aZ && (aZ = ZZ(QZ), void 0 !== aZ && fZ.set(QZ, aZ)), aZ
        };
      return new Proxy({}, {
        get: (ZZ, fZ) => QZ(fZ),
        has: (ZZ, fZ) => void 0 !== QZ(fZ)
      })
    }

    function hZ(ZZ) {
      const fZ = (0, yZ.d)(ZZ);
      return void 0 !== fZ && (0, yZ.g)(fZ) === ZZ
    }

    function oZ(ZZ) {
      var fZ;
      const QZ = null === (fZ = (0, gZ.h)()) || void 0 === fZ ? void 0 : fZ.tables;
      if (void 0 === QZ || !hZ(ZZ)) return;
      const aZ = {
          displayName: QZ.getDisplayName(ZZ)
        },
        sZ = QZ.getItemStat(ZZ, "description");
      void 0 !== sZ && null !== sZ && (aZ.description = sZ);
      const {
        rootName: GZ
      } = QZ.getMetaInfo(ZZ);
      GZ !== ZZ && (aZ.rootName = GZ);
      const pZ = QZ.getItemStat(ZZ, "armourReduction");
      return void 0 !== pZ && null !== pZ && (aZ.armourReduction = pZ), aZ
    }(0, gZ.u)((ZZ => {
      qZ = ZZ
    }));
    const nZ = (0, pZ.f)("DisplayName", "Description");

    function JZ() {
      return Boolean(GZ.c.get("useInventory") && GZ.c.get("useFullInventory"))
    }
    let cZ = null;
    const bZ = {
        inventory: function() {
          const ZZ = uZ.c.states.inventory;
          let fZ = null;
          const QZ = ZZ => {
            var QZ;
            return null === ZZ.chest ? ZZ : ((null === (QZ = fZ) || void 0 === QZ ? void 0 : QZ.from) === ZZ && fZ.chestVersion === (0, vZ.e)() || (fZ = {
              from: ZZ,
              chestVersion: (0, vZ.e)(),
              view: {
                ...ZZ,
                chest: (0, vZ.k)(ZZ.chest)
              }
            }), fZ.view)
          };
          return {
            current: () => QZ(ZZ.current()),
            watch: fZ => ZZ.watch((ZZ => {
              fZ(QZ(ZZ))
            }))
          }
        }(),
        crafting: uZ.c.states.crafting,
        stationItems: {
          current() {
            var ZZ;
            return (null === (ZZ = cZ) || void 0 === ZZ ? void 0 : ZZ.namesVersion) !== (0, yZ.h)() && (cZ = {
              namesVersion: (0, yZ.h)(),
              items: {
                enchantable: zZ((ZZ => {
                  const fZ = (0, yZ.d)(ZZ);
                  return void 0 !== fZ && null !== qZ && qZ.enchantmentPerksOf(fZ).length > 0 || void 0
                })),
                salvageable: zZ((ZZ => !(!hZ(ZZ) || null === (0, rZ.e)(ZZ)) || void 0))
              }
            }), cZ.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let ZZ = null;
          const fZ = () => {
            var fZ;
            return (null === (fZ = ZZ) || void 0 === fZ ? void 0 : fZ.namesVersion) !== (0, yZ.h)() && (ZZ = {
              namesVersion: (0, yZ.h)(),
              infos: zZ(oZ)
            }), ZZ.infos
          };
          return {
            current: fZ,
            watch: QZ => (0, pZ.p)((aZ => {
              aZ.some(nZ) && (ZZ = null, QZ(fZ()))
            }))
          }
        }(),
        creativeVisibility: (0, pZ.l)((function() {
          const ZZ = {};
          for (const sZ of null !== (fZ = null === (QZ = qZ) || void 0 === QZ ? void 0 : QZ.creativeItemIds()) && void 0 !== fZ ? fZ : []) {
            var fZ, QZ, pZ, rZ;
            const NZ = (0, yZ.g)(sZ);
            if (void 0 === NZ) continue;
            const gZ = null !== (pZ = GZ.c.get((0, aZ.c)(NZ, "showInCreativeInven"))) && void 0 !== pZ ? pZ : null === (rZ = qZ) || void 0 === rZ ? void 0 : rZ.showInCreativeInvenOf(sZ);
            "boolean" === typeof gZ && (ZZ[NZ] = gZ)
          }
          return {
            publicLobby: (0, sZ.F)((0, NZ.e)().lobbyName),
            shownInGame: ZZ
          }
        }), ["connectedGameChanged"], (0, pZ.f)("ShowInCreativeInven")),
        fullInventory: (0, pZ.l)(JZ, [], (0, pZ.i)("useInventory", "useFullInventory"))
      },
      AZ = {
        inventoryDropRequested: uZ.c.events.inventoryDropRequested,
        chestToggled: uZ.c.events.chestToggled,
        chestRefreshed: uZ.c.events.chestRefreshed,
        inventorySynced: uZ.c.events.inventorySynced,
        enchantingTableOpened: uZ.c.events.enchantingTableOpened
      },
      WZ = {
        removeInventoryItem: uZ.c.commands.removeInventoryItem,
        swapInventorySlots: uZ.c.commands.swapInventorySlots,
        moveInventoryItem: uZ.c.commands.moveInventoryItem,
        quickMoveInventoryItem: uZ.c.commands.quickMoveInventoryItem,
        closeChest: uZ.c.commands.closeChest,
        setInventoryOpen(ZZ) {
          (0, IZ.e)(CZ.B.InventoryOpen, ZZ ? CZ.B.InventoryOpen : 0)
        },
        focusCrafting: uZ.c.commands.focusCrafting,
        craftRecipe: uZ.c.commands.craftRecipe,
        salvageItem: uZ.c.commands.salvageItem,
        enchantItem: uZ.c.commands.enchantItem,
        changeIronChestPasskey(ZZ) {
          var fZ;
          let {
            pos: QZ,
            ty: aZ
          } = ZZ;
          null === (fZ = (0, gZ.h)()) || void 0 === fZ || fZ.send(KZ.b.ChangeIronChestPasskey, (0, KZ.j)({
            Ds: QZ,
            ty: aZ
          }))
        },
        openIronChest(ZZ) {
          var fZ;
          let {
            pos: QZ,
            ty: aZ
          } = ZZ;
          null === (fZ = (0, gZ.h)()) || void 0 === fZ || fZ.send(KZ.b.OpenIronChest, (0, KZ.J)({
            Ds: QZ,
            ty: aZ
          }))
        }
      },
      SZ = {
        enchantingOffer: uZ.c.queries.enchantingOffer
      }
  },
  44472: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => NZ,
      i: () => rZ,
      l: () => yZ
    });
    var aZ = QZ(1573),
      sZ = QZ(44456);
    const GZ = new TextDecoder,
      pZ = new TextEncoder;

    function yZ(ZZ, fZ) {
      const QZ = ZZ.queries.entityName(fZ);
      if (QZ === sZ.Dc) return;
      const pZ = ZZ.memoryData(ZZ.scratch(), 4 + QZ, 4, "entity_name's answer");
      if (!pZ) return;
      const yZ = pZ.getUint32(0, !0),
        rZ = GZ.decode(new Uint8Array(pZ.buffer, pZ.byteOffset + 4, QZ));
      return (0, aZ.e)(rZ, !1, yZ === sZ.Qd ? null : yZ)
    }

    function rZ(ZZ, fZ, QZ) {
      const aZ = pZ.encode(QZ);
      if (aZ.length > sZ.Cb) return !1;
      const GZ = ZZ.memoryView(Uint8Array, ZZ.scratch(), aZ.length, "has_effect's name");
      return !!GZ && (GZ.set(aZ), 1 === ZZ.queries.hasEffect(fZ, aZ.length))
    }

    function NZ(ZZ, fZ, QZ, aZ) {
      const pZ = ZZ.queries.blockData(fZ, QZ, aZ);
      if (pZ === sZ.Dc) return;
      const yZ = ZZ.memoryView(Uint8Array, ZZ.scratch(), pZ, "block_data's answer");
      return yZ ? JSON.parse(GZ.decode(yZ)) : void 0
    }
  },
  42407: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ,
      f: () => gZ,
      i: () => pZ,
      m: () => sZ,
      p: () => yZ,
      s: () => NZ
    });
    class aZ extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function sZ(ZZ) {
      return ZZ instanceof RangeError && /call stack/i.test(ZZ.message) || ZZ instanceof Error && "InternalError" === ZZ.name && /recursion/i.test(ZZ.message)
    }
    const GZ = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function pZ(ZZ) {
      var fZ;
      return ZZ instanceof WebAssembly.RuntimeError || ZZ instanceof aZ || sZ(ZZ) && GZ.test(null !== (fZ = ZZ.stack) && void 0 !== fZ ? fZ : "")
    }

    function yZ(ZZ, fZ) {
      if (pZ(ZZ)) throw ZZ;
      console.error(fZ, ZZ)
    }

    function rZ(ZZ, fZ, QZ, sZ, GZ) {
      if (fZ % sZ !== 0 || fZ + QZ > ZZ.byteLength) throw new aZ(`${GZ}: ${QZ} bytes at ${fZ}, ${sZ}-aligned, outside ${ZZ.byteLength} bytes of memory`)
    }

    function NZ(ZZ, fZ, QZ, aZ, sZ) {
      return 0 === QZ ? null : (rZ(fZ, QZ, aZ * ZZ.BYTES_PER_ELEMENT, ZZ.BYTES_PER_ELEMENT, sZ), new ZZ(fZ, QZ, aZ))
    }

    function gZ(ZZ, fZ, QZ, aZ, sZ) {
      return 0 === fZ ? null : (rZ(ZZ, fZ, QZ, aZ, sZ), new DataView(ZZ, fZ, QZ))
    }
  },
  42445: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ,
      e: () => zZ,
      h: () => uZ,
      l: () => qZ,
      m: () => CZ,
      q: () => KZ,
      r: () => gZ,
      u: () => IZ,
      w: () => vZ
    });
    class aZ extends Error {
      constructor(ZZ) {
        super(`the join's code did not load: ${ZZ instanceof Error?ZZ.message:String(ZZ)}`, {
          cause: ZZ
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ZZ || void 0 === ZZ ? void 0 : ZZ.request
      }
    }
    let sZ = null,
      GZ = null,
      pZ = null;
    const yZ = [];
    let rZ = null;

    function NZ(ZZ, fZ) {
      try {
        ZZ(fZ)
      } catch (QZ) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", QZ)
      }
    }

    function gZ() {
      return rZ
    }

    function IZ(ZZ) {
      null === rZ ? yZ.push(ZZ) : NZ(ZZ, rZ)
    }

    function CZ(ZZ) {
      return sZ ??= Promise.all([QZ.e(101), QZ.e(138), QZ.e(225), QZ.e(105), QZ.e(263), QZ.e(165), QZ.e(304), QZ.e(289), QZ.e(136), QZ.e(344), QZ.e(345), QZ.e(308), QZ.e(110), QZ.e(112), QZ.e(288), QZ.e(169), QZ.e(267), QZ.e(59), QZ.e(126), QZ.e(346), QZ.e(332), QZ.e(319), QZ.e(303), QZ.e(81)]).then((() => QZ(45859))).then((fZ => {
        fZ.loadAudio(ZZ), rZ = fZ;
        for (const ZZ of yZ.splice(0)) NZ(ZZ, fZ);
        return fZ
      })).catch((ZZ => {
        throw sZ = null, ZZ
      })), sZ
    }
    async function KZ(ZZ, fZ) {
      try {
        const QZ = await CZ(ZZ);
        await QZ.loadClientGame(fZ)
      } catch (QZ) {
        throw new aZ(QZ)
      }
    }

    function vZ(ZZ, fZ) {
      GZ = {
        running: ZZ,
        shell: fZ
      }
    }

    function uZ() {
      return pZ
    }
    async function qZ(ZZ) {
      const fZ = GZ;
      if ((null === fZ || void 0 === fZ ? void 0 : fZ.running) !== ZZ) throw new Error("the core's session has ended");
      const QZ = await CZ(fZ.shell.audio).catch((ZZ => {
        throw new aZ(ZZ)
      }));
      if (null !== pZ) return pZ;
      if (GZ !== fZ || ZZ.isStopped) throw new Error("the core stopped while the game code loaded");
      if (pZ = QZ.startGameHost(ZZ, fZ.shell), null === pZ) throw new Error("the core's shared tables didn't read, so the game can't start");
      return pZ
    }

    function zZ() {
      null !== pZ && (null !== rZ ? rZ.endGameHost(pZ) : pZ.closeGame()), pZ = null, GZ = null
    }
  },
  44527: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ,
      c: () => yZ
    });
    var aZ = QZ(167),
      sZ = QZ(10337);
    const GZ = new Set(sZ.i),
      pZ = new Map;

    function yZ(ZZ, fZ) {
      let QZ = pZ.get(fZ);
      void 0 === QZ && (QZ = new Map, pZ.set(fZ, QZ));
      let sZ = QZ.get(ZZ);
      return void 0 === sZ && (sZ = `${ZZ}${(0,aZ.o)(fZ)}`, QZ.set(ZZ, sZ)), sZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);