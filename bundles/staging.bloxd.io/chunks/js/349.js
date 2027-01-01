/*! For license information please see uvb2m.349.4a16373c.chunk.js.LICENSE.txt */
export const id = 349;
export const ids = [349];
export const modules = {
  44663: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      ActionCodeOperation: () => nC,
      ActionCodeURL: () => az,
      AuthCredential: () => Fz,
      AuthErrorCodes: () => JC,
      EmailAuthCredential: () => Mz,
      EmailAuthProvider: () => Rz,
      FacebookAuthProvider: () => Zz,
      FactorId: () => kC,
      GithubAuthProvider: () => Qz,
      GoogleAuthProvider: () => Ez,
      OAuthCredential: () => iz,
      OAuthProvider: () => xz,
      OperationType: () => pC,
      PhoneAuthCredential: () => Pz,
      PhoneAuthProvider: () => rw,
      PhoneMultiFactorGenerator: () => wg,
      ProviderId: () => GC,
      RecaptchaVerifier: () => mw,
      SAMLAuthProvider: () => uz,
      SignInMethod: () => vC,
      TotpMultiFactorGenerator: () => cg,
      TotpSecret: () => yg,
      TwitterAuthProvider: () => qz,
      applyActionCode: () => yI,
      beforeAuthStateChanged: () => qI,
      browserLocalPersistence: () => zw,
      browserPopupRedirectResolver: () => Fg,
      browserSessionPersistence: () => ww,
      checkActionCode: () => kI,
      confirmPasswordReset: () => gI,
      connectAuthEmulator: () => YF,
      createUserWithEmailAndPassword: () => vI,
      debugErrorMap: () => NC,
      deleteUser: () => XI,
      fetchSignInMethodsForEmail: () => tI,
      getAdditionalUserInfo: () => EI,
      getAuth: () => tg,
      getIdToken: () => rC,
      getIdTokenResult: () => AC,
      getMultiFactorResolver: () => lI,
      getRedirectResult: () => Vc,
      inMemoryPersistence: () => tF,
      indexedDBLocalPersistence: () => Rw,
      initializeAuth: () => jF,
      initializeRecaptchaConfig: () => DI,
      isSignInWithEmailLink: () => MI,
      linkWithCredential: () => rz,
      linkWithPhoneNumber: () => sw,
      linkWithPopup: () => yc,
      linkWithRedirect: () => Pc,
      multiFactor: () => rI,
      onAuthStateChanged: () => dI,
      onIdTokenChanged: () => uI,
      parseActionCodeURL: () => Hz,
      prodErrorMap: () => iC,
      reauthenticateWithCredential: () => Az,
      reauthenticateWithPhoneNumber: () => jw,
      reauthenticateWithPopup: () => gc,
      reauthenticateWithRedirect: () => Uc,
      reload: () => yF,
      sendEmailVerification: () => JI,
      sendPasswordResetEmail: () => cI,
      sendSignInLinkToEmail: () => nI,
      setPersistence: () => QI,
      signInAnonymously: () => Bz,
      signInWithCredential: () => Yz,
      signInWithCustomToken: () => CI,
      signInWithEmailAndPassword: () => pI,
      signInWithEmailLink: () => NI,
      signInWithPhoneNumber: () => ew,
      signInWithPopup: () => cc,
      signInWithRedirect: () => Jc,
      signOut: () => BI,
      unlink: () => lz,
      updateCurrentUser: () => TI,
      updateEmail: () => PI,
      updatePassword: () => WI,
      updatePhoneNumber: () => Yw,
      updateProfile: () => SI,
      useDeviceLanguage: () => hI,
      verifyBeforeUpdateEmail: () => fI,
      verifyPasswordResetCode: () => GI
    });
    var IC = zC(44649),
      wC = zC(44643);

    function cC(CC, FC) {
      var zC = {};
      for (var IC in CC) Object.prototype.hasOwnProperty.call(CC, IC) && FC.indexOf(IC) < 0 && (zC[IC] = CC[IC]);
      if (null != CC && "function" === typeof Object.getOwnPropertySymbols) {
        var wC = 0;
        for (IC = Object.getOwnPropertySymbols(CC); wC < IC.length; wC++) FC.indexOf(IC[wC]) < 0 && Object.prototype.propertyIsEnumerable.call(CC, IC[wC]) && (zC[IC[wC]] = CC[IC[wC]])
      }
      return zC
    }
    Object.create;
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var gC = zC(44654),
      yC = zC(44646);
    const kC = {
        PHONE: "phone",
        TOTP: "totp"
      },
      GC = {
        FACEBOOK: "facebook.com",
        GITHUB: "github.com",
        GOOGLE: "google.com",
        PASSWORD: "password",
        PHONE: "phone",
        TWITTER: "twitter.com"
      },
      vC = {
        EMAIL_LINK: "emailLink",
        EMAIL_PASSWORD: "password",
        FACEBOOK: "facebook.com",
        GITHUB: "github.com",
        GOOGLE: "google.com",
        PHONE: "phone",
        TWITTER: "twitter.com"
      },
      pC = {
        LINK: "link",
        REAUTHENTICATE: "reauthenticate",
        SIGN_IN: "signIn"
      },
      nC = {
        EMAIL_SIGNIN: "EMAIL_SIGNIN",
        PASSWORD_RESET: "PASSWORD_RESET",
        RECOVER_EMAIL: "RECOVER_EMAIL",
        REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
        VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
        VERIFY_EMAIL: "VERIFY_EMAIL"
      };

    function MC() {
      return {
        "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
      }
    }
    const NC = function() {
        return {
          "admin-restricted-operation": "This operation is restricted to administrators only.",
          "argument-error": "",
          "app-not-authorized": "This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.",
          "app-not-installed": "The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.",
          "captcha-check-failed": "The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.",
          "code-expired": "The SMS code has expired. Please re-send the verification code to try again.",
          "cordova-not-ready": "Cordova framework is not ready.",
          "cors-unsupported": "This browser is not supported.",
          "credential-already-in-use": "This credential is already associated with a different user account.",
          "custom-token-mismatch": "The custom token corresponds to a different audience.",
          "requires-recent-login": "This operation is sensitive and requires recent authentication. Log in again before retrying this request.",
          "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK.",
          "dynamic-link-not-activated": "Please activate Dynamic Links in the Firebase Console and agree to the terms and conditions.",
          "email-change-needs-verification": "Multi-factor users must always have a verified email.",
          "email-already-in-use": "The email address is already in use by another account.",
          "emulator-config-failed": 'Auth instance has already been used to make a network call. Auth can no longer be configured to use the emulator. Try calling "connectAuthEmulator()" sooner.',
          "expired-action-code": "The action code has expired.",
          "cancelled-popup-request": "This operation has been cancelled due to another conflicting popup being opened.",
          "internal-error": "An internal AuthError has occurred.",
          "invalid-app-credential": "The phone verification request contains an invalid application verifier. The reCAPTCHA token response is either invalid or expired.",
          "invalid-app-id": "The mobile app identifier is not registed for the current project.",
          "invalid-user-token": "This user's credential isn't valid for this project. This can happen if the user's token has been tampered with, or if the user isn't for the project associated with this API key.",
          "invalid-auth-event": "An internal AuthError has occurred.",
          "invalid-verification-code": "The SMS verification code used to create the phone auth credential is invalid. Please resend the verification code sms and be sure to use the verification code provided by the user.",
          "invalid-continue-uri": "The continue URL provided in the request is invalid.",
          "invalid-cordova-configuration": "The following Cordova plugins must be installed to enable OAuth sign-in: cordova-plugin-buildinfo, cordova-universal-links-plugin, cordova-plugin-browsertab, cordova-plugin-inappbrowser and cordova-plugin-customurlscheme.",
          "invalid-custom-token": "The custom token format is incorrect. Please check the documentation.",
          "invalid-dynamic-link-domain": "The provided dynamic link domain is not configured or authorized for the current project.",
          "invalid-email": "The email address is badly formatted.",
          "invalid-emulator-scheme": "Emulator URL must start with a valid scheme (http:// or https://).",
          "invalid-api-key": "Your API key is invalid, please check you have copied it correctly.",
          "invalid-cert-hash": "The SHA-1 certificate hash provided is invalid.",
          "invalid-credential": "The supplied auth credential is malformed or has expired.",
          "invalid-message-payload": "The email template corresponding to this action contains invalid characters in its message. Please fix by going to the Auth email templates section in the Firebase Console.",
          "invalid-multi-factor-session": "The request does not contain a valid proof of first factor successful sign-in.",
          "invalid-oauth-provider": "EmailAuthProvider is not supported for this operation. This operation only supports OAuth providers.",
          "invalid-oauth-client-id": "The OAuth client ID provided is either invalid or does not match the specified API key.",
          "unauthorized-domain": "This domain is not authorized for OAuth operations for your Firebase project. Edit the list of authorized domains from the Firebase console.",
          "invalid-action-code": "The action code is invalid. This can happen if the code is malformed, expired, or has already been used.",
          "wrong-password": "The password is invalid or the user does not have a password.",
          "invalid-persistence-type": "The specified persistence type is invalid. It can only be local, session or none.",
          "invalid-phone-number": "The format of the phone number provided is incorrect. Please enter the phone number in a format that can be parsed into E.164 format. E.164 phone numbers are written in the format [+][country code][subscriber number including area code].",
          "invalid-provider-id": "The specified provider ID is invalid.",
          "invalid-recipient-email": "The email corresponding to this action failed to send as the provided recipient email address is invalid.",
          "invalid-sender": "The email template corresponding to this action contains an invalid sender email or name. Please fix by going to the Auth email templates section in the Firebase Console.",
          "invalid-verification-id": "The verification ID used to create the phone auth credential is invalid.",
          "invalid-tenant-id": "The Auth instance's tenant ID is invalid.",
          "login-blocked": "Login blocked by user-provided method: {$originalMessage}",
          "missing-android-pkg-name": "An Android Package Name must be provided if the Android App is required to be installed.",
          "auth-domain-config-required": "Be sure to include authDomain when calling firebase.initializeApp(), by following the instructions in the Firebase console.",
          "missing-app-credential": "The phone verification request is missing an application verifier assertion. A reCAPTCHA response token needs to be provided.",
          "missing-verification-code": "The phone auth credential was created with an empty SMS verification code.",
          "missing-continue-uri": "A continue URL must be provided in the request.",
          "missing-iframe-start": "An internal AuthError has occurred.",
          "missing-ios-bundle-id": "An iOS Bundle ID must be provided if an App Store ID is provided.",
          "missing-or-invalid-nonce": "The request does not contain a valid nonce. This can occur if the SHA-256 hash of the provided raw nonce does not match the hashed nonce in the ID token payload.",
          "missing-password": "A non-empty password must be provided",
          "missing-multi-factor-info": "No second factor identifier is provided.",
          "missing-multi-factor-session": "The request is missing proof of first factor successful sign-in.",
          "missing-phone-number": "To send verification codes, provide a phone number for the recipient.",
          "missing-verification-id": "The phone auth credential was created with an empty verification ID.",
          "app-deleted": "This instance of FirebaseApp has been deleted.",
          "multi-factor-info-not-found": "The user does not have a second factor matching the identifier provided.",
          "multi-factor-auth-required": "Proof of ownership of a second factor is required to complete sign-in.",
          "account-exists-with-different-credential": "An account already exists with the same email address but different sign-in credentials. Sign in using a provider associated with this email address.",
          "network-request-failed": "A network AuthError (such as timeout, interrupted connection or unreachable host) has occurred.",
          "no-auth-event": "An internal AuthError has occurred.",
          "no-such-provider": "User was not linked to an account with the given provider.",
          "null-user": "A null user object was provided as the argument for an operation which requires a non-null user object.",
          "operation-not-allowed": "The given sign-in provider is disabled for this Firebase project. Enable it in the Firebase console, under the sign-in method tab of the Auth section.",
          "operation-not-supported-in-this-environment": 'This operation is not supported in the environment this application is running on. "location.protocol" must be http, https or chrome-extension and web storage must be enabled.',
          "popup-blocked": "Unable to establish a connection with the popup. It may have been blocked by the browser.",
          "popup-closed-by-user": "The popup has been closed by the user before finalizing the operation.",
          "provider-already-linked": "User can only be linked to one identity for the given provider.",
          "quota-exceeded": "The project's quota for this operation has been exceeded.",
          "redirect-cancelled-by-user": "The redirect operation has been cancelled by the user before finalizing.",
          "redirect-operation-pending": "A redirect sign-in operation is already pending.",
          "rejected-credential": "The request contains malformed or mismatching credentials.",
          "second-factor-already-in-use": "The second factor is already enrolled on this account.",
          "maximum-second-factor-count-exceeded": "The maximum allowed number of second factors on a user has been exceeded.",
          "tenant-id-mismatch": "The provided tenant ID does not match the Auth instance's tenant ID",
          timeout: "The operation has timed out.",
          "user-token-expired": "The user's credential is no longer valid. The user must sign in again.",
          "too-many-requests": "We have blocked all requests from this device due to unusual activity. Try again later.",
          "unauthorized-continue-uri": "The domain of the continue URL is not whitelisted.  Please whitelist the domain in the Firebase console.",
          "unsupported-first-factor": "Enrolling a second factor or signing in with a multi-factor account requires sign-in with a supported first factor.",
          "unsupported-persistence-type": "The current environment does not support the specified persistence type.",
          "unsupported-tenant-operation": "This operation is not supported in a multi-tenant context.",
          "unverified-email": "The operation requires a verified email.",
          "user-cancelled": "The user did not grant your application the permissions it requested.",
          "user-not-found": "There is no user record corresponding to this identifier. The user may have been deleted.",
          "user-disabled": "The user account has been disabled by an administrator.",
          "user-mismatch": "The supplied credentials do not correspond to the previously signed in user.",
          "user-signed-out": "",
          "weak-password": "The password must be 6 characters long or more.",
          "web-storage-unsupported": "This browser is not supported or 3rd party cookies and data may be disabled.",
          "already-initialized": "initializeAuth() has already been called with different options. To avoid this error, call initializeAuth() with the same options as when it was originally called, or call getAuth() to return the already initialized instance.",
          "missing-recaptcha-token": "The reCAPTCHA token is missing when sending request to the backend.",
          "invalid-recaptcha-token": "The reCAPTCHA token is invalid when sending request to the backend.",
          "invalid-recaptcha-action": "The reCAPTCHA action is invalid when sending request to the backend.",
          "recaptcha-not-enabled": "reCAPTCHA Enterprise integration is not enabled for this project.",
          "missing-client-type": "The reCAPTCHA client type is missing when sending request to the backend.",
          "missing-recaptcha-version": "The reCAPTCHA version is missing when sending request to the backend.",
          "invalid-req-type": "Invalid request parameters.",
          "invalid-recaptcha-version": "The reCAPTCHA version is invalid when sending request to the backend."
        }
      },
      iC = MC,
      tC = new IC.g("auth", "Firebase", {
        "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
      }),
      JC = {
        ADMIN_ONLY_OPERATION: "auth/admin-restricted-operation",
        ARGUMENT_ERROR: "auth/argument-error",
        APP_NOT_AUTHORIZED: "auth/app-not-authorized",
        APP_NOT_INSTALLED: "auth/app-not-installed",
        CAPTCHA_CHECK_FAILED: "auth/captcha-check-failed",
        CODE_EXPIRED: "auth/code-expired",
        CORDOVA_NOT_READY: "auth/cordova-not-ready",
        CORS_UNSUPPORTED: "auth/cors-unsupported",
        CREDENTIAL_ALREADY_IN_USE: "auth/credential-already-in-use",
        CREDENTIAL_MISMATCH: "auth/custom-token-mismatch",
        CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "auth/requires-recent-login",
        DEPENDENT_SDK_INIT_BEFORE_AUTH: "auth/dependent-sdk-initialized-before-auth",
        DYNAMIC_LINK_NOT_ACTIVATED: "auth/dynamic-link-not-activated",
        EMAIL_CHANGE_NEEDS_VERIFICATION: "auth/email-change-needs-verification",
        EMAIL_EXISTS: "auth/email-already-in-use",
        EMULATOR_CONFIG_FAILED: "auth/emulator-config-failed",
        EXPIRED_OOB_CODE: "auth/expired-action-code",
        EXPIRED_POPUP_REQUEST: "auth/cancelled-popup-request",
        INTERNAL_ERROR: "auth/internal-error",
        INVALID_API_KEY: "auth/invalid-api-key",
        INVALID_APP_CREDENTIAL: "auth/invalid-app-credential",
        INVALID_APP_ID: "auth/invalid-app-id",
        INVALID_AUTH: "auth/invalid-user-token",
        INVALID_AUTH_EVENT: "auth/invalid-auth-event",
        INVALID_CERT_HASH: "auth/invalid-cert-hash",
        INVALID_CODE: "auth/invalid-verification-code",
        INVALID_CONTINUE_URI: "auth/invalid-continue-uri",
        INVALID_CORDOVA_CONFIGURATION: "auth/invalid-cordova-configuration",
        INVALID_CUSTOM_TOKEN: "auth/invalid-custom-token",
        INVALID_DYNAMIC_LINK_DOMAIN: "auth/invalid-dynamic-link-domain",
        INVALID_EMAIL: "auth/invalid-email",
        INVALID_EMULATOR_SCHEME: "auth/invalid-emulator-scheme",
        INVALID_IDP_RESPONSE: "auth/invalid-credential",
        INVALID_MESSAGE_PAYLOAD: "auth/invalid-message-payload",
        INVALID_MFA_SESSION: "auth/invalid-multi-factor-session",
        INVALID_OAUTH_CLIENT_ID: "auth/invalid-oauth-client-id",
        INVALID_OAUTH_PROVIDER: "auth/invalid-oauth-provider",
        INVALID_OOB_CODE: "auth/invalid-action-code",
        INVALID_ORIGIN: "auth/unauthorized-domain",
        INVALID_PASSWORD: "auth/wrong-password",
        INVALID_PERSISTENCE: "auth/invalid-persistence-type",
        INVALID_PHONE_NUMBER: "auth/invalid-phone-number",
        INVALID_PROVIDER_ID: "auth/invalid-provider-id",
        INVALID_RECIPIENT_EMAIL: "auth/invalid-recipient-email",
        INVALID_SENDER: "auth/invalid-sender",
        INVALID_SESSION_INFO: "auth/invalid-verification-id",
        INVALID_TENANT_ID: "auth/invalid-tenant-id",
        MFA_INFO_NOT_FOUND: "auth/multi-factor-info-not-found",
        MFA_REQUIRED: "auth/multi-factor-auth-required",
        MISSING_ANDROID_PACKAGE_NAME: "auth/missing-android-pkg-name",
        MISSING_APP_CREDENTIAL: "auth/missing-app-credential",
        MISSING_AUTH_DOMAIN: "auth/auth-domain-config-required",
        MISSING_CODE: "auth/missing-verification-code",
        MISSING_CONTINUE_URI: "auth/missing-continue-uri",
        MISSING_IFRAME_START: "auth/missing-iframe-start",
        MISSING_IOS_BUNDLE_ID: "auth/missing-ios-bundle-id",
        MISSING_OR_INVALID_NONCE: "auth/missing-or-invalid-nonce",
        MISSING_MFA_INFO: "auth/missing-multi-factor-info",
        MISSING_MFA_SESSION: "auth/missing-multi-factor-session",
        MISSING_PHONE_NUMBER: "auth/missing-phone-number",
        MISSING_SESSION_INFO: "auth/missing-verification-id",
        MODULE_DESTROYED: "auth/app-deleted",
        NEED_CONFIRMATION: "auth/account-exists-with-different-credential",
        NETWORK_REQUEST_FAILED: "auth/network-request-failed",
        NULL_USER: "auth/null-user",
        NO_AUTH_EVENT: "auth/no-auth-event",
        NO_SUCH_PROVIDER: "auth/no-such-provider",
        OPERATION_NOT_ALLOWED: "auth/operation-not-allowed",
        OPERATION_NOT_SUPPORTED: "auth/operation-not-supported-in-this-environment",
        POPUP_BLOCKED: "auth/popup-blocked",
        POPUP_CLOSED_BY_USER: "auth/popup-closed-by-user",
        PROVIDER_ALREADY_LINKED: "auth/provider-already-linked",
        QUOTA_EXCEEDED: "auth/quota-exceeded",
        REDIRECT_CANCELLED_BY_USER: "auth/redirect-cancelled-by-user",
        REDIRECT_OPERATION_PENDING: "auth/redirect-operation-pending",
        REJECTED_CREDENTIAL: "auth/rejected-credential",
        SECOND_FACTOR_ALREADY_ENROLLED: "auth/second-factor-already-in-use",
        SECOND_FACTOR_LIMIT_EXCEEDED: "auth/maximum-second-factor-count-exceeded",
        TENANT_ID_MISMATCH: "auth/tenant-id-mismatch",
        TIMEOUT: "auth/timeout",
        TOKEN_EXPIRED: "auth/user-token-expired",
        TOO_MANY_ATTEMPTS_TRY_LATER: "auth/too-many-requests",
        UNAUTHORIZED_DOMAIN: "auth/unauthorized-continue-uri",
        UNSUPPORTED_FIRST_FACTOR: "auth/unsupported-first-factor",
        UNSUPPORTED_PERSISTENCE: "auth/unsupported-persistence-type",
        UNSUPPORTED_TENANT_OPERATION: "auth/unsupported-tenant-operation",
        UNVERIFIED_EMAIL: "auth/unverified-email",
        USER_CANCELLED: "auth/user-cancelled",
        USER_DELETED: "auth/user-not-found",
        USER_DISABLED: "auth/user-disabled",
        USER_MISMATCH: "auth/user-mismatch",
        USER_SIGNED_OUT: "auth/user-signed-out",
        WEAK_PASSWORD: "auth/weak-password",
        WEB_STORAGE_UNSUPPORTED: "auth/web-storage-unsupported",
        ALREADY_INITIALIZED: "auth/already-initialized",
        RECAPTCHA_NOT_ENABLED: "auth/recaptcha-not-enabled",
        MISSING_RECAPTCHA_TOKEN: "auth/missing-recaptcha-token",
        INVALID_RECAPTCHA_TOKEN: "auth/invalid-recaptcha-token",
        INVALID_RECAPTCHA_ACTION: "auth/invalid-recaptcha-action",
        MISSING_CLIENT_TYPE: "auth/missing-client-type",
        MISSING_RECAPTCHA_VERSION: "auth/missing-recaptcha-version",
        INVALID_RECAPTCHA_VERSION: "auth/invalid-recaptcha-version",
        INVALID_REQ_TYPE: "auth/invalid-req-type"
      },
      fC = new gC.f("@firebase/auth");

    function UC(CC) {
      if (fC.logLevel <= gC.e.WARN) {
        for (var FC = arguments.length, zC = new Array(FC > 1 ? FC - 1 : 0), IC = 1; IC < FC; IC++) zC[IC - 1] = arguments[IC];
        fC.warn(`Auth (${wC.f}): ${CC}`, ...zC)
      }
    }

    function SC(CC) {
      if (fC.logLevel <= gC.e.ERROR) {
        for (var FC = arguments.length, zC = new Array(FC > 1 ? FC - 1 : 0), IC = 1; IC < FC; IC++) zC[IC - 1] = arguments[IC];
        fC.error(`Auth (${wC.f}): ${CC}`, ...zC)
      }
    }

    function PC(CC) {
      for (var FC = arguments.length, zC = new Array(FC > 1 ? FC - 1 : 0), IC = 1; IC < FC; IC++) zC[IC - 1] = arguments[IC];
      throw HC(CC, ...zC)
    }

    function WC(CC) {
      for (var FC = arguments.length, zC = new Array(FC > 1 ? FC - 1 : 0), IC = 1; IC < FC; IC++) zC[IC - 1] = arguments[IC];
      return HC(CC, ...zC)
    }

    function VC(CC, FC, zC) {
      const wC = Object.assign(Object.assign({}, iC()), {
        [FC]: zC
      });
      return new IC.g("auth", "Firebase", wC).create(FC, {
        appName: CC.name
      })
    }

    function aC(CC, FC, zC) {
      if (!(FC instanceof zC)) throw zC.name !== FC.constructor.name && PC(CC, "argument-error"), VC(CC, "argument-error", `Type of ${FC.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
    }

    function HC(CC) {
      for (var FC = arguments.length, zC = new Array(FC > 1 ? FC - 1 : 0), IC = 1; IC < FC; IC++) zC[IC - 1] = arguments[IC];
      if ("string" !== typeof CC) {
        const FC = zC[0],
          IC = [...zC.slice(1)];
        return IC[0] && (IC[0].appName = CC.name), CC._errorFactory.create(FC, ...IC)
      }
      return tC.create(CC, ...zC)
    }

    function RC(CC, FC) {
      if (!CC) {
        for (var zC = arguments.length, IC = new Array(zC > 2 ? zC - 2 : 0), wC = 2; wC < zC; wC++) IC[wC - 2] = arguments[wC];
        throw HC(FC, ...IC)
      }
    }

    function OC(CC) {
      const FC = "INTERNAL ASSERTION FAILED: " + CC;
      throw SC(FC), new Error(FC)
    }

    function bC(CC, FC) {
      CC || OC(FC)
    }

    function xC() {
      var CC;
      return "undefined" !== typeof self && (null === (CC = self.location) || void 0 === CC ? void 0 : CC.href) || ""
    }

    function ZC() {
      return "http:" === EC() || "https:" === EC()
    }

    function EC() {
      var CC;
      return "undefined" !== typeof self && (null === (CC = self.location) || void 0 === CC ? void 0 : CC.protocol) || null
    }

    function QC() {
      if ("undefined" === typeof navigator) return null;
      const CC = navigator;
      return CC.languages && CC.languages[0] || CC.language || null
    }
    class DC {
      constructor(CC, FC) {
        this.shortDelay = CC, this.longDelay = FC, bC(FC > CC, "Short delay should be less than long delay!"), this.isMobile = (0, IC.cb)() || (0, IC.eb)()
      }
      get() {
        return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (ZC() || (0, IC.T)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
      }
    }

    function uC(CC, FC) {
      bC(CC.emulator, "Emulator should always be set here");
      const {
        url: zC
      } = CC.emulator;
      return FC ? `${zC}${FC.startsWith("/")?FC.slice(1):FC}` : zC
    }
    class qC {
      static initialize(CC, FC, zC) {
        this.fetchImpl = CC, FC && (this.headersImpl = FC), zC && (this.responseImpl = zC)
      }
      static fetch() {
        return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void OC("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
      }
      static headers() {
        return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void OC("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
      }
      static response() {
        return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void OC("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
      }
    }
    const dC = {
        CREDENTIAL_MISMATCH: "custom-token-mismatch",
        MISSING_CUSTOM_TOKEN: "internal-error",
        INVALID_IDENTIFIER: "invalid-email",
        MISSING_CONTINUE_URI: "internal-error",
        INVALID_PASSWORD: "wrong-password",
        MISSING_PASSWORD: "missing-password",
        EMAIL_EXISTS: "email-already-in-use",
        PASSWORD_LOGIN_DISABLED: "operation-not-allowed",
        INVALID_IDP_RESPONSE: "invalid-credential",
        INVALID_PENDING_TOKEN: "invalid-credential",
        FEDERATED_USER_ID_ALREADY_LINKED: "credential-already-in-use",
        MISSING_REQ_TYPE: "internal-error",
        EMAIL_NOT_FOUND: "user-not-found",
        RESET_PASSWORD_EXCEED_LIMIT: "too-many-requests",
        EXPIRED_OOB_CODE: "expired-action-code",
        INVALID_OOB_CODE: "invalid-action-code",
        MISSING_OOB_CODE: "internal-error",
        CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "requires-recent-login",
        INVALID_ID_TOKEN: "invalid-user-token",
        TOKEN_EXPIRED: "user-token-expired",
        USER_NOT_FOUND: "user-token-expired",
        TOO_MANY_ATTEMPTS_TRY_LATER: "too-many-requests",
        INVALID_CODE: "invalid-verification-code",
        INVALID_SESSION_INFO: "invalid-verification-id",
        INVALID_TEMPORARY_PROOF: "invalid-credential",
        MISSING_SESSION_INFO: "missing-verification-id",
        SESSION_EXPIRED: "code-expired",
        MISSING_ANDROID_PACKAGE_NAME: "missing-android-pkg-name",
        UNAUTHORIZED_DOMAIN: "unauthorized-continue-uri",
        INVALID_OAUTH_CLIENT_ID: "invalid-oauth-client-id",
        ADMIN_ONLY_OPERATION: "admin-restricted-operation",
        INVALID_MFA_PENDING_CREDENTIAL: "invalid-multi-factor-session",
        MFA_ENROLLMENT_NOT_FOUND: "multi-factor-info-not-found",
        MISSING_MFA_ENROLLMENT_ID: "missing-multi-factor-info",
        MISSING_MFA_PENDING_CREDENTIAL: "missing-multi-factor-session",
        SECOND_FACTOR_EXISTS: "second-factor-already-in-use",
        SECOND_FACTOR_LIMIT_EXCEEDED: "maximum-second-factor-count-exceeded",
        BLOCKING_FUNCTION_ERROR_RESPONSE: "internal-error",
        RECAPTCHA_NOT_ENABLED: "recaptcha-not-enabled",
        MISSING_RECAPTCHA_TOKEN: "missing-recaptcha-token",
        INVALID_RECAPTCHA_TOKEN: "invalid-recaptcha-token",
        INVALID_RECAPTCHA_ACTION: "invalid-recaptcha-action",
        MISSING_CLIENT_TYPE: "missing-client-type",
        MISSING_RECAPTCHA_VERSION: "missing-recaptcha-version",
        INVALID_RECAPTCHA_VERSION: "invalid-recaptcha-version",
        INVALID_REQ_TYPE: "invalid-req-type"
      },
      hC = new DC(3e4, 6e4);

    function TC(CC, FC) {
      return CC.tenantId && !FC.tenantId ? Object.assign(Object.assign({}, FC), {
        tenantId: CC.tenantId
      }) : FC
    }
    async function BC(CC, FC, zC, wC) {
      return XC(CC, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
        let cC = {},
          gC = {};
        wC && ("GET" === FC ? gC = wC : cC = {
          body: JSON.stringify(wC)
        });
        const yC = (0, IC.kb)(Object.assign({
            key: CC.config.apiKey
          }, gC)).slice(1),
          kC = await CC._getAdditionalHeaders();
        return kC["Content-Type"] = "application/json", CC.languageCode && (kC["X-Firebase-Locale"] = CC.languageCode), qC.fetch()(LC(CC, CC.config.apiHost, zC, yC), Object.assign({
          method: FC,
          headers: kC,
          referrerPolicy: "no-referrer"
        }, cC))
      }))
    }
    async function XC(CC, FC, zC) {
      CC._canInitEmulator = !1;
      const wC = Object.assign(Object.assign({}, dC), FC);
      try {
        const FC = new lC(CC),
          IC = await Promise.race([zC(), FC.promise]);
        FC.clearNetworkTimeout();
        const cC = await IC.json();
        if ("needConfirmation" in cC) throw eC(CC, "account-exists-with-different-credential", cC);
        if (IC.ok && !("errorMessage" in cC)) return cC;
        {
          const FC = IC.ok ? cC.errorMessage : cC.error.message,
            [zC, gC] = FC.split(" : ");
          if ("FEDERATED_USER_ID_ALREADY_LINKED" === zC) throw eC(CC, "credential-already-in-use", cC);
          if ("EMAIL_EXISTS" === zC) throw eC(CC, "email-already-in-use", cC);
          if ("USER_DISABLED" === zC) throw eC(CC, "user-disabled", cC);
          const yC = wC[zC] || zC.toLowerCase().replace(/[_\s]+/g, "-");
          if (gC) throw VC(CC, yC, gC);
          PC(CC, yC)
        }
      } catch (cC) {
        if (cC instanceof IC.k) throw cC;
        PC(CC, "network-request-failed", {
          message: String(cC)
        })
      }
    }
    async function mC(CC, FC, zC, IC) {
      let wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const cC = await BC(CC, FC, zC, IC, wC);
      return "mfaPendingCredential" in cC && PC(CC, "multi-factor-auth-required", {
        _serverResponse: cC
      }), cC
    }

    function LC(CC, FC, zC, IC) {
      const wC = `${FC}${zC}?${IC}`;
      return CC.config.emulator ? uC(CC.config, wC) : `${CC.config.apiScheme}://${wC}`
    }
    class lC {
      constructor(CC) {
        this.auth = CC, this.timer = null, this.promise = new Promise(((CC, FC) => {
          this.timer = setTimeout((() => FC(WC(this.auth, "network-request-failed"))), hC.get())
        }))
      }
      clearNetworkTimeout() {
        clearTimeout(this.timer)
      }
    }

    function eC(CC, FC, zC) {
      const IC = {
        appName: CC.name
      };
      zC.email && (IC.email = zC.email), zC.phoneNumber && (IC.phoneNumber = zC.phoneNumber);
      const wC = WC(CC, FC, IC);
      return wC.customData._tokenResponse = zC, wC
    }
    async function sC(CC, FC) {
      return BC(CC, "POST", "/v1/accounts:delete", FC)
    }
    async function jC(CC, FC) {
      return BC(CC, "POST", "/v1/accounts:update", FC)
    }
    async function KC(CC, FC) {
      return BC(CC, "POST", "/v1/accounts:lookup", FC)
    }

    function YC(CC) {
      if (CC) try {
        const FC = new Date(Number(CC));
        if (!isNaN(FC.getTime())) return FC.toUTCString()
      } catch (FC) {}
    }

    function rC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      return (0, IC.O)(CC).getIdToken(FC)
    }
    async function AC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const zC = (0, IC.O)(CC),
        wC = await zC.getIdToken(FC),
        cC = CF(wC);
      RC(cC && cC.exp && cC.auth_time && cC.iat, zC.auth, "internal-error");
      const gC = "object" === typeof cC.firebase ? cC.firebase : void 0,
        yC = null === gC || void 0 === gC ? void 0 : gC.sign_in_provider;
      return {
        claims: cC,
        token: wC,
        authTime: YC(oC(cC.auth_time)),
        issuedAtTime: YC(oC(cC.iat)),
        expirationTime: YC(oC(cC.exp)),
        signInProvider: yC || null,
        signInSecondFactor: (null === gC || void 0 === gC ? void 0 : gC.sign_in_second_factor) || null
      }
    }

    function oC(CC) {
      return 1e3 * Number(CC)
    }

    function CF(CC) {
      const [FC, zC, wC] = CC.split(".");
      if (void 0 === FC || void 0 === zC || void 0 === wC) return SC("JWT malformed, contained fewer than 3 sections"), null;
      try {
        const CC = (0, IC.p)(zC);
        return CC ? JSON.parse(CC) : (SC("Failed to decode base64 JWT payload"), null)
      } catch (cC) {
        return SC("Caught error parsing JWT payload as JSON", null === cC || void 0 === cC ? void 0 : cC.toString()), null
      }
    }

    function FF(CC) {
      const FC = CF(CC);
      return RC(FC, "internal-error"), RC("undefined" !== typeof FC.exp, "internal-error"), RC("undefined" !== typeof FC.iat, "internal-error"), Number(FC.exp) - Number(FC.iat)
    }
    async function zF(CC, FC) {
      if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return FC;
      try {
        return await FC
      } catch (zC) {
        throw zC instanceof IC.k && IF(zC) && CC.auth.currentUser === CC && await CC.auth.signOut(), zC
      }
    }

    function IF(CC) {
      let {
        code: FC
      } = CC;
      return "auth/user-disabled" === FC || "auth/user-token-expired" === FC
    }
    class wF {
      constructor(CC) {
        this.user = CC, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
      }
      _start() {
        this.isRunning || (this.isRunning = !0, this.schedule())
      }
      _stop() {
        this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
      }
      getInterval(CC) {
        var FC;
        if (CC) {
          const CC = this.errorBackoff;
          return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), CC
        } {
          this.errorBackoff = 3e4;
          const CC = (null !== (FC = this.user.stsTokenManager.expirationTime) && void 0 !== FC ? FC : 0) - Date.now() - 3e5;
          return Math.max(0, CC)
        }
      }
      schedule() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.isRunning) return;
        const FC = this.getInterval(CC);
        this.timerId = setTimeout((async () => {
          await this.iteration()
        }), FC)
      }
      async iteration() {
        try {
          await this.user.getIdToken(!0)
        } catch (CC) {
          return void("auth/network-request-failed" === (null === CC || void 0 === CC ? void 0 : CC.code) && this.schedule(!0))
        }
        this.schedule()
      }
    }
    class cF {
      constructor(CC, FC) {
        this.createdAt = CC, this.lastLoginAt = FC, this._initializeTime()
      }
      _initializeTime() {
        this.lastSignInTime = YC(this.lastLoginAt), this.creationTime = YC(this.createdAt)
      }
      _copy(CC) {
        this.createdAt = CC.createdAt, this.lastLoginAt = CC.lastLoginAt, this._initializeTime()
      }
      toJSON() {
        return {
          createdAt: this.createdAt,
          lastLoginAt: this.lastLoginAt
        }
      }
    }
    async function gF(CC) {
      var FC;
      const zC = CC.auth,
        IC = await CC.getIdToken(),
        wC = await zF(CC, KC(zC, {
          idToken: IC
        }));
      RC(null === wC || void 0 === wC ? void 0 : wC.users.length, zC, "internal-error");
      const gC = wC.users[0];
      CC._notifyReloadListener(gC);
      const yC = (null === (FC = gC.providerUserInfo) || void 0 === FC ? void 0 : FC.length) ? gC.providerUserInfo.map((CC => {
        var {
          providerId: FC
        } = CC, zC = cC(CC, ["providerId"]);
        return {
          providerId: FC,
          uid: zC.rawId || "",
          displayName: zC.displayName || null,
          email: zC.email || null,
          phoneNumber: zC.phoneNumber || null,
          photoURL: zC.photoUrl || null
        }
      })) : [];
      const kC = kF(CC.providerData, yC),
        GC = CC.isAnonymous,
        vC = !(CC.email && gC.passwordHash) && !(null === kC || void 0 === kC ? void 0 : kC.length),
        pC = !!GC && vC,
        nC = {
          uid: gC.localId,
          displayName: gC.displayName || null,
          photoURL: gC.photoUrl || null,
          email: gC.email || null,
          emailVerified: gC.emailVerified || !1,
          phoneNumber: gC.phoneNumber || null,
          tenantId: gC.tenantId || null,
          providerData: kC,
          metadata: new cF(gC.createdAt, gC.lastLoginAt),
          isAnonymous: pC
        };
      Object.assign(CC, nC)
    }
    async function yF(CC) {
      const FC = (0, IC.O)(CC);
      await gF(FC), await FC.auth._persistUserIfCurrent(FC), FC.auth._notifyListenersIfCurrent(FC)
    }

    function kF(CC, FC) {
      return [...CC.filter((CC => !FC.some((FC => FC.providerId === CC.providerId)))), ...FC]
    }
    async function GF(CC, FC) {
      const zC = await XC(CC, {}, (async () => {
        const zC = (0, IC.kb)({
            grant_type: "refresh_token",
            refresh_token: FC
          }).slice(1),
          {
            tokenApiHost: wC,
            apiKey: cC
          } = CC.config,
          gC = LC(CC, wC, "/v1/token", `key=${cC}`),
          yC = await CC._getAdditionalHeaders();
        return yC["Content-Type"] = "application/x-www-form-urlencoded", qC.fetch()(gC, {
          method: "POST",
          headers: yC,
          body: zC
        })
      }));
      return {
        accessToken: zC.access_token,
        expiresIn: zC.expires_in,
        refreshToken: zC.refresh_token
      }
    }
    class vF {
      constructor() {
        this.refreshToken = null, this.accessToken = null, this.expirationTime = null
      }
      get isExpired() {
        return !this.expirationTime || Date.now() > this.expirationTime - 3e4
      }
      updateFromServerResponse(CC) {
        RC(CC.idToken, "internal-error"), RC("undefined" !== typeof CC.idToken, "internal-error"), RC("undefined" !== typeof CC.refreshToken, "internal-error");
        const FC = "expiresIn" in CC && "undefined" !== typeof CC.expiresIn ? Number(CC.expiresIn) : FF(CC.idToken);
        this.updateTokensAndExpiration(CC.idToken, CC.refreshToken, FC)
      }
      async getToken(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return RC(!this.accessToken || this.refreshToken, CC, "user-token-expired"), FC || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(CC, this.refreshToken), this.accessToken) : null : this.accessToken
      }
      clearRefreshToken() {
        this.refreshToken = null
      }
      async refresh(CC, FC) {
        const {
          accessToken: zC,
          refreshToken: IC,
          expiresIn: wC
        } = await GF(CC, FC);
        this.updateTokensAndExpiration(zC, IC, Number(wC))
      }
      updateTokensAndExpiration(CC, FC, zC) {
        this.refreshToken = FC || null, this.accessToken = CC || null, this.expirationTime = Date.now() + 1e3 * zC
      }
      static fromJSON(CC, FC) {
        const {
          refreshToken: zC,
          accessToken: IC,
          expirationTime: wC
        } = FC, cC = new vF;
        return zC && (RC("string" === typeof zC, "internal-error", {
          appName: CC
        }), cC.refreshToken = zC), IC && (RC("string" === typeof IC, "internal-error", {
          appName: CC
        }), cC.accessToken = IC), wC && (RC("number" === typeof wC, "internal-error", {
          appName: CC
        }), cC.expirationTime = wC), cC
      }
      toJSON() {
        return {
          refreshToken: this.refreshToken,
          accessToken: this.accessToken,
          expirationTime: this.expirationTime
        }
      }
      _assign(CC) {
        this.accessToken = CC.accessToken, this.refreshToken = CC.refreshToken, this.expirationTime = CC.expirationTime
      }
      _clone() {
        return Object.assign(new vF, this.toJSON())
      }
      _performRefresh() {
        return OC("not implemented")
      }
    }

    function pF(CC, FC) {
      RC("string" === typeof CC || "undefined" === typeof CC, "internal-error", {
        appName: FC
      })
    }
    class nF {
      constructor(CC) {
        var {
          uid: FC,
          auth: zC,
          stsTokenManager: IC
        } = CC, wC = cC(CC, ["uid", "auth", "stsTokenManager"]);
        this.providerId = "firebase", this.proactiveRefresh = new wF(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = FC, this.auth = zC, this.stsTokenManager = IC, this.accessToken = IC.accessToken, this.displayName = wC.displayName || null, this.email = wC.email || null, this.emailVerified = wC.emailVerified || !1, this.phoneNumber = wC.phoneNumber || null, this.photoURL = wC.photoURL || null, this.isAnonymous = wC.isAnonymous || !1, this.tenantId = wC.tenantId || null, this.providerData = wC.providerData ? [...wC.providerData] : [], this.metadata = new cF(wC.createdAt || void 0, wC.lastLoginAt || void 0)
      }
      async getIdToken(CC) {
        const FC = await zF(this, this.stsTokenManager.getToken(this.auth, CC));
        return RC(FC, this.auth, "internal-error"), this.accessToken !== FC && (this.accessToken = FC, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), FC
      }
      getIdTokenResult(CC) {
        return AC(this, CC)
      }
      reload() {
        return yF(this)
      }
      _assign(CC) {
        this !== CC && (RC(this.uid === CC.uid, this.auth, "internal-error"), this.displayName = CC.displayName, this.photoURL = CC.photoURL, this.email = CC.email, this.emailVerified = CC.emailVerified, this.phoneNumber = CC.phoneNumber, this.isAnonymous = CC.isAnonymous, this.tenantId = CC.tenantId, this.providerData = CC.providerData.map((CC => Object.assign({}, CC))), this.metadata._copy(CC.metadata), this.stsTokenManager._assign(CC.stsTokenManager))
      }
      _clone(CC) {
        const FC = new nF(Object.assign(Object.assign({}, this), {
          auth: CC,
          stsTokenManager: this.stsTokenManager._clone()
        }));
        return FC.metadata._copy(this.metadata), FC
      }
      _onReload(CC) {
        RC(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = CC, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
      }
      _notifyReloadListener(CC) {
        this.reloadListener ? this.reloadListener(CC) : this.reloadUserInfo = CC
      }
      _startProactiveRefresh() {
        this.proactiveRefresh._start()
      }
      _stopProactiveRefresh() {
        this.proactiveRefresh._stop()
      }
      async _updateTokensIfNecessary(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          zC = !1;
        CC.idToken && CC.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(CC), zC = !0), FC && await gF(this), await this.auth._persistUserIfCurrent(this), zC && this.auth._notifyListenersIfCurrent(this)
      }
      async delete() {
        const CC = await this.getIdToken();
        return await zF(this, sC(this.auth, {
          idToken: CC
        })), this.stsTokenManager.clearRefreshToken(), this.auth.signOut()
      }
      toJSON() {
        return Object.assign(Object.assign({
          uid: this.uid,
          email: this.email || void 0,
          emailVerified: this.emailVerified,
          displayName: this.displayName || void 0,
          isAnonymous: this.isAnonymous,
          photoURL: this.photoURL || void 0,
          phoneNumber: this.phoneNumber || void 0,
          tenantId: this.tenantId || void 0,
          providerData: this.providerData.map((CC => Object.assign({}, CC))),
          stsTokenManager: this.stsTokenManager.toJSON(),
          _redirectEventId: this._redirectEventId
        }, this.metadata.toJSON()), {
          apiKey: this.auth.config.apiKey,
          appName: this.auth.name
        })
      }
      get refreshToken() {
        return this.stsTokenManager.refreshToken || ""
      }
      static _fromJSON(CC, FC) {
        var zC, IC, wC, cC, gC, yC, kC, GC;
        const vC = null !== (zC = FC.displayName) && void 0 !== zC ? zC : void 0,
          pC = null !== (IC = FC.email) && void 0 !== IC ? IC : void 0,
          nC = null !== (wC = FC.phoneNumber) && void 0 !== wC ? wC : void 0,
          MC = null !== (cC = FC.photoURL) && void 0 !== cC ? cC : void 0,
          NC = null !== (gC = FC.tenantId) && void 0 !== gC ? gC : void 0,
          iC = null !== (yC = FC._redirectEventId) && void 0 !== yC ? yC : void 0,
          tC = null !== (kC = FC.createdAt) && void 0 !== kC ? kC : void 0,
          JC = null !== (GC = FC.lastLoginAt) && void 0 !== GC ? GC : void 0,
          {
            uid: fC,
            emailVerified: UC,
            isAnonymous: SC,
            providerData: PC,
            stsTokenManager: WC
          } = FC;
        RC(fC && WC, CC, "internal-error");
        const VC = vF.fromJSON(this.name, WC);
        RC("string" === typeof fC, CC, "internal-error"), pF(vC, CC.name), pF(pC, CC.name), RC("boolean" === typeof UC, CC, "internal-error"), RC("boolean" === typeof SC, CC, "internal-error"), pF(nC, CC.name), pF(MC, CC.name), pF(NC, CC.name), pF(iC, CC.name), pF(tC, CC.name), pF(JC, CC.name);
        const aC = new nF({
          uid: fC,
          auth: CC,
          email: pC,
          emailVerified: UC,
          displayName: vC,
          isAnonymous: SC,
          photoURL: MC,
          phoneNumber: nC,
          tenantId: NC,
          stsTokenManager: VC,
          createdAt: tC,
          lastLoginAt: JC
        });
        return PC && Array.isArray(PC) && (aC.providerData = PC.map((CC => Object.assign({}, CC)))), iC && (aC._redirectEventId = iC), aC
      }
      static async _fromIdTokenResponse(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const IC = new vF;
        IC.updateFromServerResponse(FC);
        const wC = new nF({
          uid: FC.localId,
          auth: CC,
          stsTokenManager: IC,
          isAnonymous: zC
        });
        return await gF(wC), wC
      }
    }
    const MF = new Map;

    function NF(CC) {
      bC(CC instanceof Function, "Expected a class definition");
      let FC = MF.get(CC);
      return FC ? (bC(FC instanceof CC, "Instance stored in cache mismatched with class"), FC) : (FC = new CC, MF.set(CC, FC), FC)
    }
    class iF {
      constructor() {
        this.type = "NONE", this.storage = {}
      }
      async _isAvailable() {
        return !0
      }
      async _set(CC, FC) {
        this.storage[CC] = FC
      }
      async _get(CC) {
        const FC = this.storage[CC];
        return void 0 === FC ? null : FC
      }
      async _remove(CC) {
        delete this.storage[CC]
      }
      _addListener(CC, FC) {}
      _removeListener(CC, FC) {}
    }
    iF.type = "NONE";
    const tF = iF;

    function JF(CC, FC, zC) {
      return `firebase:${CC}:${FC}:${zC}`
    }
    class fF {
      constructor(CC, FC, zC) {
        this.persistence = CC, this.auth = FC, this.userKey = zC;
        const {
          config: IC,
          name: wC
        } = this.auth;
        this.fullUserKey = JF(this.userKey, IC.apiKey, wC), this.fullPersistenceKey = JF("persistence", IC.apiKey, wC), this.boundEventHandler = FC._onStorageEvent.bind(FC), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
      }
      setCurrentUser(CC) {
        return this.persistence._set(this.fullUserKey, CC.toJSON())
      }
      async getCurrentUser() {
        const CC = await this.persistence._get(this.fullUserKey);
        return CC ? nF._fromJSON(this.auth, CC) : null
      }
      removeCurrentUser() {
        return this.persistence._remove(this.fullUserKey)
      }
      savePersistenceForRedirect() {
        return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
      }
      async setPersistence(CC) {
        if (this.persistence === CC) return;
        const FC = await this.getCurrentUser();
        return await this.removeCurrentUser(), this.persistence = CC, FC ? this.setCurrentUser(FC) : void 0
      }
      delete() {
        this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
      }
      static async create(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
        if (!FC.length) return new fF(NF(tF), CC, zC);
        const IC = (await Promise.all(FC.map((async CC => {
          if (await CC._isAvailable()) return CC
        })))).filter((CC => CC));
        let wC = IC[0] || NF(tF);
        const cC = JF(zC, CC.config.apiKey, CC.name);
        let gC = null;
        for (const GC of FC) try {
          const FC = await GC._get(cC);
          if (FC) {
            const zC = nF._fromJSON(CC, FC);
            GC !== wC && (gC = zC), wC = GC;
            break
          }
        } catch (kC) {}
        const yC = IC.filter((CC => CC._shouldAllowMigration));
        return wC._shouldAllowMigration && yC.length ? (wC = yC[0], gC && await wC._set(cC, gC.toJSON()), await Promise.all(FC.map((async CC => {
          if (CC !== wC) try {
            await CC._remove(cC)
          } catch (kC) {}
        }))), new fF(wC, CC, zC)) : new fF(wC, CC, zC)
      }
    }

    function UF(CC) {
      const FC = CC.toLowerCase();
      if (FC.includes("opera/") || FC.includes("opr/") || FC.includes("opios/")) return "Opera";
      if (VF(FC)) return "IEMobile";
      if (FC.includes("msie") || FC.includes("trident/")) return "IE";
      if (FC.includes("edge/")) return "Edge";
      if (SF(FC)) return "Firefox";
      if (FC.includes("silk/")) return "Silk";
      if (HF(FC)) return "Blackberry";
      if (RF(FC)) return "Webos";
      if (PF(FC)) return "Safari";
      if ((FC.includes("chrome/") || WF(FC)) && !FC.includes("edge/")) return "Chrome";
      if (aF(FC)) return "Android";
      {
        const FC = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
          zC = CC.match(FC);
        if (2 === (null === zC || void 0 === zC ? void 0 : zC.length)) return zC[1]
      }
      return "Other"
    }

    function SF() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, IC.S)();
      return /firefox\//i.test(CC)
    }

    function PF() {
      const CC = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, IC.S)()).toLowerCase();
      return CC.includes("safari/") && !CC.includes("chrome/") && !CC.includes("crios/") && !CC.includes("android")
    }

    function WF() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, IC.S)();
      return /crios\//i.test(CC)
    }

    function VF() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, IC.S)();
      return /iemobile/i.test(CC)
    }

    function aF() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, IC.S)();
      return /android/i.test(CC)
    }

    function HF() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, IC.S)();
      return /blackberry/i.test(CC)
    }

    function RF() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, IC.S)();
      return /webos/i.test(CC)
    }

    function OF() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, IC.S)();
      return /iphone|ipad|ipod/i.test(CC) || /macintosh/i.test(CC) && /mobile/i.test(CC)
    }

    function bF() {
      var CC;
      return OF(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, IC.S)()) && !!(null === (CC = window.navigator) || void 0 === CC ? void 0 : CC.standalone)
    }

    function xF() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, IC.S)();
      return OF(CC) || aF(CC) || RF(CC) || HF(CC) || /windows phone/i.test(CC) || VF(CC)
    }

    function ZF() {
      try {
        return !(!window || window === window.top)
      } catch (CC) {
        return !1
      }
    }

    function EF(CC) {
      let FC, zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      switch (CC) {
        case "Browser":
          FC = UF((0, IC.S)());
          break;
        case "Worker":
          FC = `${UF((0,IC.S)())}-${CC}`;
          break;
        default:
          FC = CC
      }
      const cC = zC.length ? zC.join(",") : "FirebaseCore-web";
      return `${FC}/JsCore/${wC.f}/${cC}`
    }
    async function QF(CC) {
      return (await BC(CC, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
    }
    async function DF(CC, FC) {
      return BC(CC, "GET", "/v2/recaptchaConfig", TC(CC, FC))
    }

    function uF(CC) {
      return void 0 !== CC && void 0 !== CC.getResponse
    }

    function qF(CC) {
      return void 0 !== CC && void 0 !== CC.enterprise
    }
    class dF {
      constructor(CC) {
        if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === CC.recaptchaKey) throw new Error("recaptchaKey undefined");
        this.siteKey = CC.recaptchaKey.split("/")[3], this.emailPasswordEnabled = CC.recaptchaEnforcementState.some((CC => "EMAIL_PASSWORD_PROVIDER" === CC.provider && "OFF" !== CC.enforcementState))
      }
    }

    function hF() {
      var CC, FC;
      return null !== (FC = null === (CC = document.getElementsByTagName("head")) || void 0 === CC ? void 0 : CC[0]) && void 0 !== FC ? FC : document
    }

    function TF(CC) {
      return new Promise(((FC, zC) => {
        const IC = document.createElement("script");
        IC.setAttribute("src", CC), IC.onload = FC, IC.onerror = CC => {
          const FC = WC("internal-error");
          FC.customData = CC, zC(FC)
        }, IC.type = "text/javascript", IC.charset = "UTF-8", hF().appendChild(IC)
      }))
    }

    function BF(CC) {
      return `__${CC}${Math.floor(1e6*Math.random())}`
    }
    class XF {
      constructor(CC) {
        this.type = "recaptcha-enterprise", this.auth = eF(CC)
      }
      async verify() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
          FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        async function zC(CC) {
          if (!FC) {
            if (null == CC.tenantId && null != CC._agentRecaptchaConfig) return CC._agentRecaptchaConfig.siteKey;
            if (null != CC.tenantId && void 0 !== CC._tenantRecaptchaConfigs[CC.tenantId]) return CC._tenantRecaptchaConfigs[CC.tenantId].siteKey
          }
          return new Promise((async (FC, zC) => {
            DF(CC, {
              clientType: "CLIENT_TYPE_WEB",
              version: "RECAPTCHA_ENTERPRISE"
            }).then((IC => {
              if (void 0 !== IC.recaptchaKey) {
                const zC = new dF(IC);
                return null == CC.tenantId ? CC._agentRecaptchaConfig = zC : CC._tenantRecaptchaConfigs[CC.tenantId] = zC, FC(zC.siteKey)
              }
              zC(new Error("recaptcha Enterprise site key undefined"))
            })).catch((CC => {
              zC(CC)
            }))
          }))
        }

        function IC(FC, zC, IC) {
          const wC = window.grecaptcha;
          qF(wC) ? wC.enterprise.ready((() => {
            wC.enterprise.execute(FC, {
              action: CC
            }).then((CC => {
              zC(CC)
            })).catch((() => {
              zC("NO_RECAPTCHA")
            }))
          })) : IC(Error("No reCAPTCHA enterprise script loaded."))
        }
        return new Promise(((CC, wC) => {
          zC(this.auth).then((zC => {
            if (!FC && qF(window.grecaptcha)) IC(zC, CC, wC);
            else {
              if ("undefined" === typeof window) return void wC(new Error("RecaptchaVerifier is only supported in browser"));
              TF("https://www.google.com/recaptcha/enterprise.js?render=" + zC).then((() => {
                IC(zC, CC, wC)
              })).catch((CC => {
                wC(CC)
              }))
            }
          })).catch((CC => {
            wC(CC)
          }))
        }))
      }
    }
    async function mF(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const wC = new XF(CC);
      let cC;
      try {
        cC = await wC.verify(zC)
      } catch (yC) {
        cC = await wC.verify(zC, !0)
      }
      const gC = Object.assign({}, FC);
      return IC ? Object.assign(gC, {
        captchaResp: cC
      }) : Object.assign(gC, {
        captchaResponse: cC
      }), Object.assign(gC, {
        clientType: "CLIENT_TYPE_WEB"
      }), Object.assign(gC, {
        recaptchaVersion: "RECAPTCHA_ENTERPRISE"
      }), gC
    }
    class LF {
      constructor(CC) {
        this.auth = CC, this.queue = []
      }
      pushCallback(CC, FC) {
        const zC = FC => new Promise(((zC, IC) => {
          try {
            zC(CC(FC))
          } catch (wC) {
            IC(wC)
          }
        }));
        zC.onAbort = FC, this.queue.push(zC);
        const IC = this.queue.length - 1;
        return () => {
          this.queue[IC] = () => Promise.resolve()
        }
      }
      async runMiddleware(CC) {
        if (this.auth.currentUser === CC) return;
        const FC = [];
        try {
          for (const zC of this.queue) await zC(CC), zC.onAbort && FC.push(zC.onAbort)
        } catch (zC) {
          FC.reverse();
          for (const CC of FC) try {
            CC()
          } catch (IC) {}
          throw this.auth._errorFactory.create("login-blocked", {
            originalMessage: null === zC || void 0 === zC ? void 0 : zC.message
          })
        }
      }
    }
    class lF {
      constructor(CC, FC, zC, IC) {
        this.app = CC, this.heartbeatServiceProvider = FC, this.appCheckServiceProvider = zC, this.config = IC, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new sF(this), this.idTokenSubscription = new sF(this), this.beforeStateQueue = new LF(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = tC, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
          appVerificationDisabledForTesting: !1
        }, this.frameworks = [], this.name = CC.name, this.clientVersion = IC.sdkClientVersion
      }
      _initializeWithPersistence(CC, FC) {
        return FC && (this._popupRedirectResolver = NF(FC)), this._initializationPromise = this.queue((async () => {
          var zC, IC;
          if (!this._deleted && (this.persistenceManager = await fF.create(this, CC), !this._deleted)) {
            if (null === (zC = this._popupRedirectResolver) || void 0 === zC ? void 0 : zC._shouldInitProactively) try {
              await this._popupRedirectResolver._initialize(this)
            } catch (wC) {}
            await this.initializeCurrentUser(FC), this.lastNotifiedUid = (null === (IC = this.currentUser) || void 0 === IC ? void 0 : IC.uid) || null, this._deleted || (this._isInitialized = !0)
          }
        })), this._initializationPromise
      }
      async _onStorageEvent() {
        if (this._deleted) return;
        const CC = await this.assertedPersistence.getCurrentUser();
        return this.currentUser || CC ? this.currentUser && CC && this.currentUser.uid === CC.uid ? (this._currentUser._assign(CC), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(CC, !0) : void 0
      }
      async initializeCurrentUser(CC) {
        var FC;
        const zC = await this.assertedPersistence.getCurrentUser();
        let IC = zC,
          wC = !1;
        if (CC && this.config.authDomain) {
          await this.getOrInitRedirectPersistenceManager();
          const zC = null === (FC = this.redirectUser) || void 0 === FC ? void 0 : FC._redirectEventId,
            cC = null === IC || void 0 === IC ? void 0 : IC._redirectEventId,
            gC = await this.tryRedirectSignIn(CC);
          zC && zC !== cC || !(null === gC || void 0 === gC ? void 0 : gC.user) || (IC = gC.user, wC = !0)
        }
        if (!IC) return this.directlySetCurrentUser(null);
        if (!IC._redirectEventId) {
          if (wC) try {
            await this.beforeStateQueue.runMiddleware(IC)
          } catch (cC) {
            IC = zC, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(cC)))
          }
          return IC ? this.reloadAndSetCurrentUserOrClear(IC) : this.directlySetCurrentUser(null)
        }
        return RC(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === IC._redirectEventId ? this.directlySetCurrentUser(IC) : this.reloadAndSetCurrentUserOrClear(IC)
      }
      async tryRedirectSignIn(CC) {
        let FC = null;
        try {
          FC = await this._popupRedirectResolver._completeRedirectFn(this, CC, !0)
        } catch (zC) {
          await this._setRedirectUser(null)
        }
        return FC
      }
      async reloadAndSetCurrentUserOrClear(CC) {
        try {
          await gF(CC)
        } catch (FC) {
          if ("auth/network-request-failed" !== (null === FC || void 0 === FC ? void 0 : FC.code)) return this.directlySetCurrentUser(null)
        }
        return this.directlySetCurrentUser(CC)
      }
      useDeviceLanguage() {
        this.languageCode = QC()
      }
      async _delete() {
        this._deleted = !0
      }
      async updateCurrentUser(CC) {
        const FC = CC ? (0, IC.O)(CC) : null;
        return FC && RC(FC.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(FC && FC._clone(this))
      }
      async _updateCurrentUser(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this._deleted) return CC && RC(this.tenantId === CC.tenantId, this, "tenant-id-mismatch"), FC || await this.beforeStateQueue.runMiddleware(CC), this.queue((async () => {
          await this.directlySetCurrentUser(CC), this.notifyAuthListeners()
        }))
      }
      async signOut() {
        return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
      }
      setPersistence(CC) {
        return this.queue((async () => {
          await this.assertedPersistence.setPersistence(NF(CC))
        }))
      }
      async initializeRecaptchaConfig() {
        const CC = await DF(this, {
            clientType: "CLIENT_TYPE_WEB",
            version: "RECAPTCHA_ENTERPRISE"
          }),
          FC = new dF(CC);
        if (null == this.tenantId ? this._agentRecaptchaConfig = FC : this._tenantRecaptchaConfigs[this.tenantId] = FC, FC.emailPasswordEnabled) {
          new XF(this).verify()
        }
      }
      _getRecaptchaConfig() {
        return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
      }
      _getPersistence() {
        return this.assertedPersistence.persistence.type
      }
      _updateErrorMap(CC) {
        this._errorFactory = new IC.g("auth", "Firebase", CC())
      }
      onAuthStateChanged(CC, FC, zC) {
        return this.registerStateListener(this.authStateSubscription, CC, FC, zC)
      }
      beforeAuthStateChanged(CC, FC) {
        return this.beforeStateQueue.pushCallback(CC, FC)
      }
      onIdTokenChanged(CC, FC, zC) {
        return this.registerStateListener(this.idTokenSubscription, CC, FC, zC)
      }
      toJSON() {
        var CC;
        return {
          apiKey: this.config.apiKey,
          authDomain: this.config.authDomain,
          appName: this.name,
          currentUser: null === (CC = this._currentUser) || void 0 === CC ? void 0 : CC.toJSON()
        }
      }
      async _setRedirectUser(CC, FC) {
        const zC = await this.getOrInitRedirectPersistenceManager(FC);
        return null === CC ? zC.removeCurrentUser() : zC.setCurrentUser(CC)
      }
      async getOrInitRedirectPersistenceManager(CC) {
        if (!this.redirectPersistenceManager) {
          const FC = CC && NF(CC) || this._popupRedirectResolver;
          RC(FC, this, "argument-error"), this.redirectPersistenceManager = await fF.create(this, [NF(FC._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
        }
        return this.redirectPersistenceManager
      }
      async _redirectUserForId(CC) {
        var FC, zC;
        return this._isInitialized && await this.queue((async () => {})), (null === (FC = this._currentUser) || void 0 === FC ? void 0 : FC._redirectEventId) === CC ? this._currentUser : (null === (zC = this.redirectUser) || void 0 === zC ? void 0 : zC._redirectEventId) === CC ? this.redirectUser : null
      }
      async _persistUserIfCurrent(CC) {
        if (CC === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(CC)))
      }
      _notifyListenersIfCurrent(CC) {
        CC === this.currentUser && this.notifyAuthListeners()
      }
      _key() {
        return `${this.config.authDomain}:${this.config.apiKey}:${this.name}`
      }
      _startProactiveRefresh() {
        this.isProactiveRefreshEnabled = !0, this.currentUser && this._currentUser._startProactiveRefresh()
      }
      _stopProactiveRefresh() {
        this.isProactiveRefreshEnabled = !1, this.currentUser && this._currentUser._stopProactiveRefresh()
      }
      get _currentUser() {
        return this.currentUser
      }
      notifyAuthListeners() {
        var CC, FC;
        if (!this._isInitialized) return;
        this.idTokenSubscription.next(this.currentUser);
        const zC = null !== (FC = null === (CC = this.currentUser) || void 0 === CC ? void 0 : CC.uid) && void 0 !== FC ? FC : null;
        this.lastNotifiedUid !== zC && (this.lastNotifiedUid = zC, this.authStateSubscription.next(this.currentUser))
      }
      registerStateListener(CC, FC, zC, IC) {
        if (this._deleted) return () => {};
        const wC = "function" === typeof FC ? FC : FC.next.bind(FC),
          cC = this._isInitialized ? Promise.resolve() : this._initializationPromise;
        return RC(cC, this, "internal-error"), cC.then((() => wC(this.currentUser))), "function" === typeof FC ? CC.addObserver(FC, zC, IC) : CC.addObserver(FC)
      }
      async directlySetCurrentUser(CC) {
        this.currentUser && this.currentUser !== CC && this._currentUser._stopProactiveRefresh(), CC && this.isProactiveRefreshEnabled && CC._startProactiveRefresh(), this.currentUser = CC, CC ? await this.assertedPersistence.setCurrentUser(CC) : await this.assertedPersistence.removeCurrentUser()
      }
      queue(CC) {
        return this.operations = this.operations.then(CC, CC), this.operations
      }
      get assertedPersistence() {
        return RC(this.persistenceManager, this, "internal-error"), this.persistenceManager
      }
      _logFramework(CC) {
        CC && !this.frameworks.includes(CC) && (this.frameworks.push(CC), this.frameworks.sort(), this.clientVersion = EF(this.config.clientPlatform, this._getFrameworks()))
      }
      _getFrameworks() {
        return this.frameworks
      }
      async _getAdditionalHeaders() {
        var CC;
        const FC = {
          "X-Client-Version": this.clientVersion
        };
        this.app.options.appId && (FC["X-Firebase-gmpid"] = this.app.options.appId);
        const zC = await (null === (CC = this.heartbeatServiceProvider.getImmediate({
          optional: !0
        })) || void 0 === CC ? void 0 : CC.getHeartbeatsHeader());
        zC && (FC["X-Firebase-Client"] = zC);
        const IC = await this._getAppCheckToken();
        return IC && (FC["X-Firebase-AppCheck"] = IC), FC
      }
      async _getAppCheckToken() {
        var CC;
        const FC = await (null === (CC = this.appCheckServiceProvider.getImmediate({
          optional: !0
        })) || void 0 === CC ? void 0 : CC.getToken());
        return (null === FC || void 0 === FC ? void 0 : FC.error) && UC(`Error while retrieving App Check token: ${FC.error}`), null === FC || void 0 === FC ? void 0 : FC.token
      }
    }

    function eF(CC) {
      return (0, IC.O)(CC)
    }
    class sF {
      constructor(CC) {
        this.auth = CC, this.observer = null, this.addObserver = (0, IC.u)((CC => this.observer = CC))
      }
      get next() {
        return RC(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
      }
    }

    function jF(CC, FC) {
      const zC = (0, wC.v)(CC, "auth");
      if (zC.isInitialized()) {
        const CC = zC.getImmediate(),
          wC = zC.getOptions();
        if ((0, IC.x)(wC, null !== FC && void 0 !== FC ? FC : {})) return CC;
        PC(CC, "already-initialized")
      }
      return zC.initialize({
        options: FC
      })
    }

    function KF(CC, FC) {
      const zC = (null === FC || void 0 === FC ? void 0 : FC.persistence) || [],
        IC = (Array.isArray(zC) ? zC : [zC]).map(NF);
      (null === FC || void 0 === FC ? void 0 : FC.errorMap) && CC._updateErrorMap(FC.errorMap), CC._initializeWithPersistence(IC, null === FC || void 0 === FC ? void 0 : FC.popupRedirectResolver)
    }

    function YF(CC, FC, zC) {
      const IC = eF(CC);
      RC(IC._canInitEmulator, IC, "emulator-config-failed"), RC(/^https?:\/\//.test(FC), IC, "invalid-emulator-scheme");
      const wC = !!(null === zC || void 0 === zC ? void 0 : zC.disableWarnings),
        cC = rF(FC),
        {
          host: gC,
          port: yC
        } = AF(FC),
        kC = null === yC ? "" : `:${yC}`;
      IC.config.emulator = {
        url: `${cC}//${gC}${kC}/`
      }, IC.settings.appVerificationDisabledForTesting = !0, IC.emulatorConfig = Object.freeze({
        host: gC,
        port: yC,
        protocol: cC.replace(":", ""),
        options: Object.freeze({
          disableWarnings: wC
        })
      }), wC || Cz()
    }

    function rF(CC) {
      const FC = CC.indexOf(":");
      return FC < 0 ? "" : CC.substr(0, FC + 1)
    }

    function AF(CC) {
      const FC = rF(CC),
        zC = /(\/\/)?([^?#/]+)/.exec(CC.substr(FC.length));
      if (!zC) return {
        host: "",
        port: null
      };
      const IC = zC[2].split("@").pop() || "",
        wC = /^(\[[^\]]+\])(:|$)/.exec(IC);
      if (wC) {
        const CC = wC[1];
        return {
          host: CC,
          port: oF(IC.substr(CC.length + 1))
        }
      } {
        const [CC, FC] = IC.split(":");
        return {
          host: CC,
          port: oF(FC)
        }
      }
    }

    function oF(CC) {
      if (!CC) return null;
      const FC = Number(CC);
      return isNaN(FC) ? null : FC
    }

    function Cz() {
      function CC() {
        const CC = document.createElement("p"),
          FC = CC.style;
        CC.innerText = "Running in emulator mode. Do not use with production credentials.", FC.position = "fixed", FC.width = "100%", FC.backgroundColor = "#ffffff", FC.border = ".1em solid #000000", FC.color = "#b50000", FC.bottom = "0px", FC.left = "0px", FC.margin = "0px", FC.zIndex = "10000", FC.textAlign = "center", CC.classList.add("firebase-emulator-warning"), document.body.appendChild(CC)
      }
      "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."), "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", CC) : CC())
    }
    class Fz {
      constructor(CC, FC) {
        this.providerId = CC, this.signInMethod = FC
      }
      toJSON() {
        return OC("not implemented")
      }
      _getIdTokenResponse(CC) {
        return OC("not implemented")
      }
      _linkToIdToken(CC, FC) {
        return OC("not implemented")
      }
      _getReauthenticationResolver(CC) {
        return OC("not implemented")
      }
    }
    async function zz(CC, FC) {
      return BC(CC, "POST", "/v1/accounts:resetPassword", TC(CC, FC))
    }
    async function Iz(CC, FC) {
      return BC(CC, "POST", "/v1/accounts:update", FC)
    }
    async function wz(CC, FC) {
      return BC(CC, "POST", "/v1/accounts:update", TC(CC, FC))
    }
    async function cz(CC, FC) {
      return mC(CC, "POST", "/v1/accounts:signInWithPassword", TC(CC, FC))
    }
    async function gz(CC, FC) {
      return BC(CC, "POST", "/v1/accounts:sendOobCode", TC(CC, FC))
    }
    async function yz(CC, FC) {
      return gz(CC, FC)
    }
    async function kz(CC, FC) {
      return gz(CC, FC)
    }
    async function Gz(CC, FC) {
      return gz(CC, FC)
    }
    async function vz(CC, FC) {
      return gz(CC, FC)
    }
    async function pz(CC, FC) {
      return mC(CC, "POST", "/v1/accounts:signInWithEmailLink", TC(CC, FC))
    }
    async function nz(CC, FC) {
      return mC(CC, "POST", "/v1/accounts:signInWithEmailLink", TC(CC, FC))
    }
    class Mz extends Fz {
      constructor(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        super("password", zC), this._email = CC, this._password = FC, this._tenantId = IC
      }
      static _fromEmailAndPassword(CC, FC) {
        return new Mz(CC, FC, "password")
      }
      static _fromEmailAndCode(CC, FC) {
        return new Mz(CC, FC, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      toJSON() {
        return {
          email: this._email,
          password: this._password,
          signInMethod: this.signInMethod,
          tenantId: this._tenantId
        }
      }
      static fromJSON(CC) {
        const FC = "string" === typeof CC ? JSON.parse(CC) : CC;
        if ((null === FC || void 0 === FC ? void 0 : FC.email) && (null === FC || void 0 === FC ? void 0 : FC.password)) {
          if ("password" === FC.signInMethod) return this._fromEmailAndPassword(FC.email, FC.password);
          if ("emailLink" === FC.signInMethod) return this._fromEmailAndCode(FC.email, FC.password, FC.tenantId)
        }
        return null
      }
      async _getIdTokenResponse(CC) {
        var FC;
        switch (this.signInMethod) {
          case "password":
            const zC = {
              returnSecureToken: !0,
              email: this._email,
              password: this._password,
              clientType: "CLIENT_TYPE_WEB"
            };
            if (null === (FC = CC._getRecaptchaConfig()) || void 0 === FC ? void 0 : FC.emailPasswordEnabled) {
              const FC = await mF(CC, zC, "signInWithPassword");
              return cz(CC, FC)
            }
            return cz(CC, zC).catch((async FC => {
              if ("auth/missing-recaptcha-token" === FC.code) {
                console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                const FC = await mF(CC, zC, "signInWithPassword");
                return cz(CC, FC)
              }
              return Promise.reject(FC)
            }));
          case "emailLink":
            return pz(CC, {
              email: this._email,
              oobCode: this._password
            });
          default:
            PC(CC, "internal-error")
        }
      }
      async _linkToIdToken(CC, FC) {
        switch (this.signInMethod) {
          case "password":
            return Iz(CC, {
              idToken: FC,
              returnSecureToken: !0,
              email: this._email,
              password: this._password
            });
          case "emailLink":
            return nz(CC, {
              idToken: FC,
              email: this._email,
              oobCode: this._password
            });
          default:
            PC(CC, "internal-error")
        }
      }
      _getReauthenticationResolver(CC) {
        return this._getIdTokenResponse(CC)
      }
    }
    async function Nz(CC, FC) {
      return mC(CC, "POST", "/v1/accounts:signInWithIdp", TC(CC, FC))
    }
    class iz extends Fz {
      constructor() {
        super(...arguments), this.pendingToken = null
      }
      static _fromParams(CC) {
        const FC = new iz(CC.providerId, CC.signInMethod);
        return CC.idToken || CC.accessToken ? (CC.idToken && (FC.idToken = CC.idToken), CC.accessToken && (FC.accessToken = CC.accessToken), CC.nonce && !CC.pendingToken && (FC.nonce = CC.nonce), CC.pendingToken && (FC.pendingToken = CC.pendingToken)) : CC.oauthToken && CC.oauthTokenSecret ? (FC.accessToken = CC.oauthToken, FC.secret = CC.oauthTokenSecret) : PC("argument-error"), FC
      }
      toJSON() {
        return {
          idToken: this.idToken,
          accessToken: this.accessToken,
          secret: this.secret,
          nonce: this.nonce,
          pendingToken: this.pendingToken,
          providerId: this.providerId,
          signInMethod: this.signInMethod
        }
      }
      static fromJSON(CC) {
        const FC = "string" === typeof CC ? JSON.parse(CC) : CC,
          {
            providerId: zC,
            signInMethod: IC
          } = FC,
          wC = cC(FC, ["providerId", "signInMethod"]);
        if (!zC || !IC) return null;
        const gC = new iz(zC, IC);
        return gC.idToken = wC.idToken || void 0, gC.accessToken = wC.accessToken || void 0, gC.secret = wC.secret, gC.nonce = wC.nonce, gC.pendingToken = wC.pendingToken || null, gC
      }
      _getIdTokenResponse(CC) {
        return Nz(CC, this.buildRequest())
      }
      _linkToIdToken(CC, FC) {
        const zC = this.buildRequest();
        return zC.idToken = FC, Nz(CC, zC)
      }
      _getReauthenticationResolver(CC) {
        const FC = this.buildRequest();
        return FC.autoCreate = !1, Nz(CC, FC)
      }
      buildRequest() {
        const CC = {
          requestUri: "http://localhost",
          returnSecureToken: !0
        };
        if (this.pendingToken) CC.pendingToken = this.pendingToken;
        else {
          const FC = {};
          this.idToken && (FC.id_token = this.idToken), this.accessToken && (FC.access_token = this.accessToken), this.secret && (FC.oauth_token_secret = this.secret), FC.providerId = this.providerId, this.nonce && !this.pendingToken && (FC.nonce = this.nonce), CC.postBody = (0, IC.kb)(FC)
        }
        return CC
      }
    }
    async function tz(CC, FC) {
      return BC(CC, "POST", "/v1/accounts:sendVerificationCode", TC(CC, FC))
    }
    async function Jz(CC, FC) {
      return mC(CC, "POST", "/v1/accounts:signInWithPhoneNumber", TC(CC, FC))
    }
    async function fz(CC, FC) {
      const zC = await mC(CC, "POST", "/v1/accounts:signInWithPhoneNumber", TC(CC, FC));
      if (zC.temporaryProof) throw eC(CC, "account-exists-with-different-credential", zC);
      return zC
    }
    const Uz = {
      USER_NOT_FOUND: "user-not-found"
    };
    async function Sz(CC, FC) {
      return mC(CC, "POST", "/v1/accounts:signInWithPhoneNumber", TC(CC, Object.assign(Object.assign({}, FC), {
        operation: "REAUTH"
      })), Uz)
    }
    class Pz extends Fz {
      constructor(CC) {
        super("phone", "phone"), this.params = CC
      }
      static _fromVerification(CC, FC) {
        return new Pz({
          verificationId: CC,
          verificationCode: FC
        })
      }
      static _fromTokenResponse(CC, FC) {
        return new Pz({
          phoneNumber: CC,
          temporaryProof: FC
        })
      }
      _getIdTokenResponse(CC) {
        return Jz(CC, this._makeVerificationRequest())
      }
      _linkToIdToken(CC, FC) {
        return fz(CC, Object.assign({
          idToken: FC
        }, this._makeVerificationRequest()))
      }
      _getReauthenticationResolver(CC) {
        return Sz(CC, this._makeVerificationRequest())
      }
      _makeVerificationRequest() {
        const {
          temporaryProof: CC,
          phoneNumber: FC,
          verificationId: zC,
          verificationCode: IC
        } = this.params;
        return CC && FC ? {
          temporaryProof: CC,
          phoneNumber: FC
        } : {
          sessionInfo: zC,
          code: IC
        }
      }
      toJSON() {
        const CC = {
          providerId: this.providerId
        };
        return this.params.phoneNumber && (CC.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (CC.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (CC.verificationCode = this.params.verificationCode), this.params.verificationId && (CC.verificationId = this.params.verificationId), CC
      }
      static fromJSON(CC) {
        "string" === typeof CC && (CC = JSON.parse(CC));
        const {
          verificationId: FC,
          verificationCode: zC,
          phoneNumber: IC,
          temporaryProof: wC
        } = CC;
        return zC || FC || IC || wC ? new Pz({
          verificationId: FC,
          verificationCode: zC,
          phoneNumber: IC,
          temporaryProof: wC
        }) : null
      }
    }

    function Wz(CC) {
      switch (CC) {
        case "recoverEmail":
          return "RECOVER_EMAIL";
        case "resetPassword":
          return "PASSWORD_RESET";
        case "signIn":
          return "EMAIL_SIGNIN";
        case "verifyEmail":
          return "VERIFY_EMAIL";
        case "verifyAndChangeEmail":
          return "VERIFY_AND_CHANGE_EMAIL";
        case "revertSecondFactorAddition":
          return "REVERT_SECOND_FACTOR_ADDITION";
        default:
          return null
      }
    }

    function Vz(CC) {
      const FC = (0, IC.hb)((0, IC.B)(CC)).link,
        zC = FC ? (0, IC.hb)((0, IC.B)(FC)).deep_link_id : null,
        wC = (0, IC.hb)((0, IC.B)(CC)).deep_link_id;
      return (wC ? (0, IC.hb)((0, IC.B)(wC)).link : null) || wC || zC || FC || CC
    }
    class az {
      constructor(CC) {
        var FC, zC, wC, cC, gC, yC;
        const kC = (0, IC.hb)((0, IC.B)(CC)),
          GC = null !== (FC = kC.apiKey) && void 0 !== FC ? FC : null,
          vC = null !== (zC = kC.oobCode) && void 0 !== zC ? zC : null,
          pC = Wz(null !== (wC = kC.mode) && void 0 !== wC ? wC : null);
        RC(GC && vC && pC, "argument-error"), this.apiKey = GC, this.operation = pC, this.code = vC, this.continueUrl = null !== (cC = kC.continueUrl) && void 0 !== cC ? cC : null, this.languageCode = null !== (gC = kC.languageCode) && void 0 !== gC ? gC : null, this.tenantId = null !== (yC = kC.tenantId) && void 0 !== yC ? yC : null
      }
      static parseLink(CC) {
        const FC = Vz(CC);
        try {
          return new az(FC)
        } catch (zC) {
          return null
        }
      }
    }

    function Hz(CC) {
      return az.parseLink(CC)
    }
    class Rz {
      constructor() {
        this.providerId = Rz.PROVIDER_ID
      }
      static credential(CC, FC) {
        return Mz._fromEmailAndPassword(CC, FC)
      }
      static credentialWithLink(CC, FC) {
        const zC = az.parseLink(FC);
        return RC(zC, "argument-error"), Mz._fromEmailAndCode(CC, zC.code, zC.tenantId)
      }
    }
    Rz.PROVIDER_ID = "password", Rz.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", Rz.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
    class Oz {
      constructor(CC) {
        this.providerId = CC, this.defaultLanguageCode = null, this.customParameters = {}
      }
      setDefaultLanguage(CC) {
        this.defaultLanguageCode = CC
      }
      setCustomParameters(CC) {
        return this.customParameters = CC, this
      }
      getCustomParameters() {
        return this.customParameters
      }
    }
    class bz extends Oz {
      constructor() {
        super(...arguments), this.scopes = []
      }
      addScope(CC) {
        return this.scopes.includes(CC) || this.scopes.push(CC), this
      }
      getScopes() {
        return [...this.scopes]
      }
    }
    class xz extends bz {
      static credentialFromJSON(CC) {
        const FC = "string" === typeof CC ? JSON.parse(CC) : CC;
        return RC("providerId" in FC && "signInMethod" in FC, "argument-error"), iz._fromParams(FC)
      }
      credential(CC) {
        return this._credential(Object.assign(Object.assign({}, CC), {
          nonce: CC.rawNonce
        }))
      }
      _credential(CC) {
        return RC(CC.idToken || CC.accessToken, "argument-error"), iz._fromParams(Object.assign(Object.assign({}, CC), {
          providerId: this.providerId,
          signInMethod: this.providerId
        }))
      }
      static credentialFromResult(CC) {
        return xz.oauthCredentialFromTaggedObject(CC)
      }
      static credentialFromError(CC) {
        return xz.oauthCredentialFromTaggedObject(CC.customData || {})
      }
      static oauthCredentialFromTaggedObject(CC) {
        let {
          _tokenResponse: FC
        } = CC;
        if (!FC) return null;
        const {
          oauthIdToken: zC,
          oauthAccessToken: IC,
          oauthTokenSecret: wC,
          pendingToken: cC,
          nonce: gC,
          providerId: yC
        } = FC;
        if (!IC && !wC && !zC && !cC) return null;
        if (!yC) return null;
        try {
          return new xz(yC)._credential({
            idToken: zC,
            accessToken: IC,
            nonce: gC,
            pendingToken: cC
          })
        } catch (kC) {
          return null
        }
      }
    }
    class Zz extends bz {
      constructor() {
        super("facebook.com")
      }
      static credential(CC) {
        return iz._fromParams({
          providerId: Zz.PROVIDER_ID,
          signInMethod: Zz.FACEBOOK_SIGN_IN_METHOD,
          accessToken: CC
        })
      }
      static credentialFromResult(CC) {
        return Zz.credentialFromTaggedObject(CC)
      }
      static credentialFromError(CC) {
        return Zz.credentialFromTaggedObject(CC.customData || {})
      }
      static credentialFromTaggedObject(CC) {
        let {
          _tokenResponse: FC
        } = CC;
        if (!FC || !("oauthAccessToken" in FC)) return null;
        if (!FC.oauthAccessToken) return null;
        try {
          return Zz.credential(FC.oauthAccessToken)
        } catch (zC) {
          return null
        }
      }
    }
    Zz.FACEBOOK_SIGN_IN_METHOD = "facebook.com", Zz.PROVIDER_ID = "facebook.com";
    class Ez extends bz {
      constructor() {
        super("google.com"), this.addScope("profile")
      }
      static credential(CC, FC) {
        return iz._fromParams({
          providerId: Ez.PROVIDER_ID,
          signInMethod: Ez.GOOGLE_SIGN_IN_METHOD,
          idToken: CC,
          accessToken: FC
        })
      }
      static credentialFromResult(CC) {
        return Ez.credentialFromTaggedObject(CC)
      }
      static credentialFromError(CC) {
        return Ez.credentialFromTaggedObject(CC.customData || {})
      }
      static credentialFromTaggedObject(CC) {
        let {
          _tokenResponse: FC
        } = CC;
        if (!FC) return null;
        const {
          oauthIdToken: zC,
          oauthAccessToken: IC
        } = FC;
        if (!zC && !IC) return null;
        try {
          return Ez.credential(zC, IC)
        } catch (wC) {
          return null
        }
      }
    }
    Ez.GOOGLE_SIGN_IN_METHOD = "google.com", Ez.PROVIDER_ID = "google.com";
    class Qz extends bz {
      constructor() {
        super("github.com")
      }
      static credential(CC) {
        return iz._fromParams({
          providerId: Qz.PROVIDER_ID,
          signInMethod: Qz.GITHUB_SIGN_IN_METHOD,
          accessToken: CC
        })
      }
      static credentialFromResult(CC) {
        return Qz.credentialFromTaggedObject(CC)
      }
      static credentialFromError(CC) {
        return Qz.credentialFromTaggedObject(CC.customData || {})
      }
      static credentialFromTaggedObject(CC) {
        let {
          _tokenResponse: FC
        } = CC;
        if (!FC || !("oauthAccessToken" in FC)) return null;
        if (!FC.oauthAccessToken) return null;
        try {
          return Qz.credential(FC.oauthAccessToken)
        } catch (zC) {
          return null
        }
      }
    }
    Qz.GITHUB_SIGN_IN_METHOD = "github.com", Qz.PROVIDER_ID = "github.com";
    class Dz extends Fz {
      constructor(CC, FC) {
        super(CC, CC), this.pendingToken = FC
      }
      _getIdTokenResponse(CC) {
        return Nz(CC, this.buildRequest())
      }
      _linkToIdToken(CC, FC) {
        const zC = this.buildRequest();
        return zC.idToken = FC, Nz(CC, zC)
      }
      _getReauthenticationResolver(CC) {
        const FC = this.buildRequest();
        return FC.autoCreate = !1, Nz(CC, FC)
      }
      toJSON() {
        return {
          signInMethod: this.signInMethod,
          providerId: this.providerId,
          pendingToken: this.pendingToken
        }
      }
      static fromJSON(CC) {
        const FC = "string" === typeof CC ? JSON.parse(CC) : CC,
          {
            providerId: zC,
            signInMethod: IC,
            pendingToken: wC
          } = FC;
        return zC && IC && wC && zC === IC ? new Dz(zC, wC) : null
      }
      static _create(CC, FC) {
        return new Dz(CC, FC)
      }
      buildRequest() {
        return {
          requestUri: "http://localhost",
          returnSecureToken: !0,
          pendingToken: this.pendingToken
        }
      }
    }
    class uz extends Oz {
      constructor(CC) {
        RC(CC.startsWith("saml."), "argument-error"), super(CC)
      }
      static credentialFromResult(CC) {
        return uz.samlCredentialFromTaggedObject(CC)
      }
      static credentialFromError(CC) {
        return uz.samlCredentialFromTaggedObject(CC.customData || {})
      }
      static credentialFromJSON(CC) {
        const FC = Dz.fromJSON(CC);
        return RC(FC, "argument-error"), FC
      }
      static samlCredentialFromTaggedObject(CC) {
        let {
          _tokenResponse: FC
        } = CC;
        if (!FC) return null;
        const {
          pendingToken: zC,
          providerId: IC
        } = FC;
        if (!zC || !IC) return null;
        try {
          return Dz._create(IC, zC)
        } catch (wC) {
          return null
        }
      }
    }
    class qz extends bz {
      constructor() {
        super("twitter.com")
      }
      static credential(CC, FC) {
        return iz._fromParams({
          providerId: qz.PROVIDER_ID,
          signInMethod: qz.TWITTER_SIGN_IN_METHOD,
          oauthToken: CC,
          oauthTokenSecret: FC
        })
      }
      static credentialFromResult(CC) {
        return qz.credentialFromTaggedObject(CC)
      }
      static credentialFromError(CC) {
        return qz.credentialFromTaggedObject(CC.customData || {})
      }
      static credentialFromTaggedObject(CC) {
        let {
          _tokenResponse: FC
        } = CC;
        if (!FC) return null;
        const {
          oauthAccessToken: zC,
          oauthTokenSecret: IC
        } = FC;
        if (!zC || !IC) return null;
        try {
          return qz.credential(zC, IC)
        } catch (wC) {
          return null
        }
      }
    }
    async function dz(CC, FC) {
      return mC(CC, "POST", "/v1/accounts:signUp", TC(CC, FC))
    }
    qz.TWITTER_SIGN_IN_METHOD = "twitter.com", qz.PROVIDER_ID = "twitter.com";
    class hz {
      constructor(CC) {
        this.user = CC.user, this.providerId = CC.providerId, this._tokenResponse = CC._tokenResponse, this.operationType = CC.operationType
      }
      static async _fromIdTokenResponse(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const wC = await nF._fromIdTokenResponse(CC, zC, IC),
          cC = Tz(zC);
        return new hz({
          user: wC,
          providerId: cC,
          _tokenResponse: zC,
          operationType: FC
        })
      }
      static async _forOperation(CC, FC, zC) {
        await CC._updateTokensIfNecessary(zC, !0);
        const IC = Tz(zC);
        return new hz({
          user: CC,
          providerId: IC,
          _tokenResponse: zC,
          operationType: FC
        })
      }
    }

    function Tz(CC) {
      return CC.providerId ? CC.providerId : "phoneNumber" in CC ? "phone" : null
    }
    async function Bz(CC) {
      var FC;
      const zC = eF(CC);
      if (await zC._initializationPromise, null === (FC = zC.currentUser) || void 0 === FC ? void 0 : FC.isAnonymous) return new hz({
        user: zC.currentUser,
        providerId: null,
        operationType: "signIn"
      });
      const IC = await dz(zC, {
          returnSecureToken: !0
        }),
        wC = await hz._fromIdTokenResponse(zC, "signIn", IC, !0);
      return await zC._updateCurrentUser(wC.user), wC
    }
    class Xz extends IC.k {
      constructor(CC, FC, zC, IC) {
        var wC;
        super(FC.code, FC.message), this.operationType = zC, this.user = IC, Object.setPrototypeOf(this, Xz.prototype), this.customData = {
          appName: CC.name,
          tenantId: null !== (wC = CC.tenantId) && void 0 !== wC ? wC : void 0,
          _serverResponse: FC.customData._serverResponse,
          operationType: zC
        }
      }
      static _fromErrorAndOperation(CC, FC, zC, IC) {
        return new Xz(CC, FC, zC, IC)
      }
    }

    function mz(CC, FC, zC, IC) {
      return ("reauthenticate" === FC ? zC._getReauthenticationResolver(CC) : zC._getIdTokenResponse(CC)).catch((zC => {
        if ("auth/multi-factor-auth-required" === zC.code) throw Xz._fromErrorAndOperation(CC, zC, FC, IC);
        throw zC
      }))
    }

    function Lz(CC) {
      return new Set(CC.map((CC => {
        let {
          providerId: FC
        } = CC;
        return FC
      })).filter((CC => !!CC)))
    }
    async function lz(CC, FC) {
      const zC = (0, IC.O)(CC);
      await sz(!0, zC, FC);
      const {
        providerUserInfo: wC
      } = await jC(zC.auth, {
        idToken: await zC.getIdToken(),
        deleteProvider: [FC]
      }), cC = Lz(wC || []);
      return zC.providerData = zC.providerData.filter((CC => cC.has(CC.providerId))), cC.has("phone") || (zC.phoneNumber = null), await zC.auth._persistUserIfCurrent(zC), zC
    }
    async function ez(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const IC = await zF(CC, FC._linkToIdToken(CC.auth, await CC.getIdToken()), zC);
      return hz._forOperation(CC, "link", IC)
    }
    async function sz(CC, FC, zC) {
      await gF(FC);
      const IC = !1 === CC ? "provider-already-linked" : "no-such-provider";
      RC(Lz(FC.providerData).has(zC) === CC, FC.auth, IC)
    }
    async function jz(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        auth: IC
      } = CC, wC = "reauthenticate";
      try {
        const cC = await zF(CC, mz(IC, wC, FC, CC), zC);
        RC(cC.idToken, IC, "internal-error");
        const gC = CF(cC.idToken);
        RC(gC, IC, "internal-error");
        const {
          sub: yC
        } = gC;
        return RC(CC.uid === yC, IC, "user-mismatch"), hz._forOperation(CC, wC, cC)
      } catch (cC) {
        throw "auth/user-not-found" === (null === cC || void 0 === cC ? void 0 : cC.code) && PC(IC, "user-mismatch"), cC
      }
    }
    async function Kz(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const IC = "signIn",
        wC = await mz(CC, IC, FC),
        cC = await hz._fromIdTokenResponse(CC, IC, wC);
      return zC || await CC._updateCurrentUser(cC.user), cC
    }
    async function Yz(CC, FC) {
      return Kz(eF(CC), FC)
    }
    async function rz(CC, FC) {
      const zC = (0, IC.O)(CC);
      return await sz(!1, zC, FC.providerId), ez(zC, FC)
    }
    async function Az(CC, FC) {
      return jz((0, IC.O)(CC), FC)
    }
    async function oz(CC, FC) {
      return mC(CC, "POST", "/v1/accounts:signInWithCustomToken", TC(CC, FC))
    }
    async function CI(CC, FC) {
      const zC = eF(CC),
        IC = await oz(zC, {
          token: FC,
          returnSecureToken: !0
        }),
        wC = await hz._fromIdTokenResponse(zC, "signIn", IC);
      return await zC._updateCurrentUser(wC.user), wC
    }
    class FI {
      constructor(CC, FC) {
        this.factorId = CC, this.uid = FC.mfaEnrollmentId, this.enrollmentTime = new Date(FC.enrolledAt).toUTCString(), this.displayName = FC.displayName
      }
      static _fromServerResponse(CC, FC) {
        return "phoneInfo" in FC ? zI._fromServerResponse(CC, FC) : "totpInfo" in FC ? II._fromServerResponse(CC, FC) : PC(CC, "internal-error")
      }
    }
    class zI extends FI {
      constructor(CC) {
        super("phone", CC), this.phoneNumber = CC.phoneInfo
      }
      static _fromServerResponse(CC, FC) {
        return new zI(FC)
      }
    }
    class II extends FI {
      constructor(CC) {
        super("totp", CC)
      }
      static _fromServerResponse(CC, FC) {
        return new II(FC)
      }
    }

    function wI(CC, FC, zC) {
      var IC;
      RC((null === (IC = zC.url) || void 0 === IC ? void 0 : IC.length) > 0, CC, "invalid-continue-uri"), RC("undefined" === typeof zC.dynamicLinkDomain || zC.dynamicLinkDomain.length > 0, CC, "invalid-dynamic-link-domain"), FC.continueUrl = zC.url, FC.dynamicLinkDomain = zC.dynamicLinkDomain, FC.canHandleCodeInApp = zC.handleCodeInApp, zC.iOS && (RC(zC.iOS.bundleId.length > 0, CC, "missing-ios-bundle-id"), FC.iOSBundleId = zC.iOS.bundleId), zC.android && (RC(zC.android.packageName.length > 0, CC, "missing-android-pkg-name"), FC.androidInstallApp = zC.android.installApp, FC.androidMinimumVersionCode = zC.android.minimumVersion, FC.androidPackageName = zC.android.packageName)
    }
    async function cI(CC, FC, zC) {
      var IC;
      const wC = eF(CC),
        cC = {
          requestType: "PASSWORD_RESET",
          email: FC,
          clientType: "CLIENT_TYPE_WEB"
        };
      if (null === (IC = wC._getRecaptchaConfig()) || void 0 === IC ? void 0 : IC.emailPasswordEnabled) {
        const CC = await mF(wC, cC, "getOobCode", !0);
        zC && wI(wC, CC, zC), await kz(wC, CC)
      } else zC && wI(wC, cC, zC), await kz(wC, cC).catch((async CC => {
        if ("auth/missing-recaptcha-token" !== CC.code) return Promise.reject(CC);
        {
          console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
          const CC = await mF(wC, cC, "getOobCode", !0);
          zC && wI(wC, CC, zC), await kz(wC, CC)
        }
      }))
    }
    async function gI(CC, FC, zC) {
      await zz((0, IC.O)(CC), {
        oobCode: FC,
        newPassword: zC
      })
    }
    async function yI(CC, FC) {
      await wz((0, IC.O)(CC), {
        oobCode: FC
      })
    }
    async function kI(CC, FC) {
      const zC = (0, IC.O)(CC),
        wC = await zz(zC, {
          oobCode: FC
        }),
        cC = wC.requestType;
      switch (RC(cC, zC, "internal-error"), cC) {
        case "EMAIL_SIGNIN":
          break;
        case "VERIFY_AND_CHANGE_EMAIL":
          RC(wC.newEmail, zC, "internal-error");
          break;
        case "REVERT_SECOND_FACTOR_ADDITION":
          RC(wC.mfaInfo, zC, "internal-error");
        default:
          RC(wC.email, zC, "internal-error")
      }
      let gC = null;
      return wC.mfaInfo && (gC = FI._fromServerResponse(eF(zC), wC.mfaInfo)), {
        data: {
          email: ("VERIFY_AND_CHANGE_EMAIL" === wC.requestType ? wC.newEmail : wC.email) || null,
          previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === wC.requestType ? wC.email : wC.newEmail) || null,
          multiFactorInfo: gC
        },
        operation: cC
      }
    }
    async function GI(CC, FC) {
      const {
        data: zC
      } = await kI((0, IC.O)(CC), FC);
      return zC.email
    }
    async function vI(CC, FC, zC) {
      var IC;
      const wC = eF(CC),
        cC = {
          returnSecureToken: !0,
          email: FC,
          password: zC,
          clientType: "CLIENT_TYPE_WEB"
        };
      let gC;
      if (null === (IC = wC._getRecaptchaConfig()) || void 0 === IC ? void 0 : IC.emailPasswordEnabled) {
        const CC = await mF(wC, cC, "signUpPassword");
        gC = dz(wC, CC)
      } else gC = dz(wC, cC).catch((async CC => {
        if ("auth/missing-recaptcha-token" === CC.code) {
          console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
          const CC = await mF(wC, cC, "signUpPassword");
          return dz(wC, CC)
        }
        return Promise.reject(CC)
      }));
      const yC = await gC.catch((CC => Promise.reject(CC))),
        kC = await hz._fromIdTokenResponse(wC, "signIn", yC);
      return await wC._updateCurrentUser(kC.user), kC
    }

    function pI(CC, FC, zC) {
      return Yz((0, IC.O)(CC), Rz.credential(FC, zC))
    }
    async function nI(CC, FC, zC) {
      var IC;
      const wC = eF(CC),
        cC = {
          requestType: "EMAIL_SIGNIN",
          email: FC,
          clientType: "CLIENT_TYPE_WEB"
        };

      function gC(CC, FC) {
        RC(FC.handleCodeInApp, wC, "argument-error"), FC && wI(wC, CC, FC)
      }
      if (null === (IC = wC._getRecaptchaConfig()) || void 0 === IC ? void 0 : IC.emailPasswordEnabled) {
        const CC = await mF(wC, cC, "getOobCode", !0);
        gC(CC, zC), await Gz(wC, CC)
      } else gC(cC, zC), await Gz(wC, cC).catch((async CC => {
        if ("auth/missing-recaptcha-token" !== CC.code) return Promise.reject(CC);
        {
          console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
          const CC = await mF(wC, cC, "getOobCode", !0);
          gC(CC, zC), await Gz(wC, CC)
        }
      }))
    }

    function MI(CC, FC) {
      const zC = az.parseLink(FC);
      return "EMAIL_SIGNIN" === (null === zC || void 0 === zC ? void 0 : zC.operation)
    }
    async function NI(CC, FC, zC) {
      const wC = (0, IC.O)(CC),
        cC = Rz.credentialWithLink(FC, zC || xC());
      return RC(cC._tenantId === (wC.tenantId || null), wC, "tenant-id-mismatch"), Yz(wC, cC)
    }
    async function iI(CC, FC) {
      return BC(CC, "POST", "/v1/accounts:createAuthUri", TC(CC, FC))
    }
    async function tI(CC, FC) {
      const zC = {
          identifier: FC,
          continueUri: ZC() ? xC() : "http://localhost"
        },
        {
          signinMethods: wC
        } = await iI((0, IC.O)(CC), zC);
      return wC || []
    }
    async function JI(CC, FC) {
      const zC = (0, IC.O)(CC),
        wC = {
          requestType: "VERIFY_EMAIL",
          idToken: await CC.getIdToken()
        };
      FC && wI(zC.auth, wC, FC);
      const {
        email: cC
      } = await yz(zC.auth, wC);
      cC !== CC.email && await CC.reload()
    }
    async function fI(CC, FC, zC) {
      const wC = (0, IC.O)(CC),
        cC = {
          requestType: "VERIFY_AND_CHANGE_EMAIL",
          idToken: await CC.getIdToken(),
          newEmail: FC
        };
      zC && wI(wC.auth, cC, zC);
      const {
        email: gC
      } = await vz(wC.auth, cC);
      gC !== CC.email && await CC.reload()
    }
    async function UI(CC, FC) {
      return BC(CC, "POST", "/v1/accounts:update", FC)
    }
    async function SI(CC, FC) {
      let {
        displayName: zC,
        photoURL: wC
      } = FC;
      if (void 0 === zC && void 0 === wC) return;
      const cC = (0, IC.O)(CC),
        gC = {
          idToken: await cC.getIdToken(),
          displayName: zC,
          photoUrl: wC,
          returnSecureToken: !0
        },
        yC = await zF(cC, UI(cC.auth, gC));
      cC.displayName = yC.displayName || null, cC.photoURL = yC.photoUrl || null;
      const kC = cC.providerData.find((CC => {
        let {
          providerId: FC
        } = CC;
        return "password" === FC
      }));
      kC && (kC.displayName = cC.displayName, kC.photoURL = cC.photoURL), await cC._updateTokensIfNecessary(yC)
    }

    function PI(CC, FC) {
      return VI((0, IC.O)(CC), FC, null)
    }

    function WI(CC, FC) {
      return VI((0, IC.O)(CC), null, FC)
    }
    async function VI(CC, FC, zC) {
      const {
        auth: IC
      } = CC, wC = {
        idToken: await CC.getIdToken(),
        returnSecureToken: !0
      };
      FC && (wC.email = FC), zC && (wC.password = zC);
      const cC = await zF(CC, Iz(IC, wC));
      await CC._updateTokensIfNecessary(cC, !0)
    }

    function aI(CC) {
      var FC, zC;
      if (!CC) return null;
      const {
        providerId: IC
      } = CC, wC = CC.rawUserInfo ? JSON.parse(CC.rawUserInfo) : {}, cC = CC.isNewUser || "identitytoolkit#SignupNewUserResponse" === CC.kind;
      if (!IC && (null === CC || void 0 === CC ? void 0 : CC.idToken)) {
        const IC = null === (zC = null === (FC = CF(CC.idToken)) || void 0 === FC ? void 0 : FC.firebase) || void 0 === zC ? void 0 : zC.sign_in_provider;
        if (IC) {
          return new HI(cC, "anonymous" !== IC && "custom" !== IC ? IC : null)
        }
      }
      if (!IC) return null;
      switch (IC) {
        case "facebook.com":
          return new OI(cC, wC);
        case "github.com":
          return new bI(cC, wC);
        case "google.com":
          return new xI(cC, wC);
        case "twitter.com":
          return new ZI(cC, wC, CC.screenName || null);
        case "custom":
        case "anonymous":
          return new HI(cC, null);
        default:
          return new HI(cC, IC, wC)
      }
    }
    class HI {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.isNewUser = CC, this.providerId = FC, this.profile = zC
      }
    }
    class RI extends HI {
      constructor(CC, FC, zC, IC) {
        super(CC, FC, zC), this.username = IC
      }
    }
    class OI extends HI {
      constructor(CC, FC) {
        super(CC, "facebook.com", FC)
      }
    }
    class bI extends RI {
      constructor(CC, FC) {
        super(CC, "github.com", FC, "string" === typeof(null === FC || void 0 === FC ? void 0 : FC.login) ? null === FC || void 0 === FC ? void 0 : FC.login : null)
      }
    }
    class xI extends HI {
      constructor(CC, FC) {
        super(CC, "google.com", FC)
      }
    }
    class ZI extends RI {
      constructor(CC, FC, zC) {
        super(CC, "twitter.com", FC, zC)
      }
    }

    function EI(CC) {
      const {
        user: FC,
        _tokenResponse: zC
      } = CC;
      return FC.isAnonymous && !zC ? {
        providerId: null,
        isNewUser: !1,
        profile: null
      } : aI(zC)
    }

    function QI(CC, FC) {
      return (0, IC.O)(CC).setPersistence(FC)
    }

    function DI(CC) {
      return eF(CC).initializeRecaptchaConfig()
    }

    function uI(CC, FC, zC, wC) {
      return (0, IC.O)(CC).onIdTokenChanged(FC, zC, wC)
    }

    function qI(CC, FC, zC) {
      return (0, IC.O)(CC).beforeAuthStateChanged(FC, zC)
    }

    function dI(CC, FC, zC, wC) {
      return (0, IC.O)(CC).onAuthStateChanged(FC, zC, wC)
    }

    function hI(CC) {
      (0, IC.O)(CC).useDeviceLanguage()
    }

    function TI(CC, FC) {
      return (0, IC.O)(CC).updateCurrentUser(FC)
    }

    function BI(CC) {
      return (0, IC.O)(CC).signOut()
    }
    async function XI(CC) {
      return (0, IC.O)(CC).delete()
    }
    class mI {
      constructor(CC, FC, zC) {
        this.type = CC, this.credential = FC, this.auth = zC
      }
      static _fromIdtoken(CC, FC) {
        return new mI("enroll", CC, FC)
      }
      static _fromMfaPendingCredential(CC) {
        return new mI("signin", CC)
      }
      toJSON() {
        const CC = "enroll" === this.type ? "idToken" : "pendingCredential";
        return {
          multiFactorSession: {
            [CC]: this.credential
          }
        }
      }
      static fromJSON(CC) {
        var FC, zC;
        if (null === CC || void 0 === CC ? void 0 : CC.multiFactorSession) {
          if (null === (FC = CC.multiFactorSession) || void 0 === FC ? void 0 : FC.pendingCredential) return mI._fromMfaPendingCredential(CC.multiFactorSession.pendingCredential);
          if (null === (zC = CC.multiFactorSession) || void 0 === zC ? void 0 : zC.idToken) return mI._fromIdtoken(CC.multiFactorSession.idToken)
        }
        return null
      }
    }
    class LI {
      constructor(CC, FC, zC) {
        this.session = CC, this.hints = FC, this.signInResolver = zC
      }
      static _fromError(CC, FC) {
        const zC = eF(CC),
          IC = FC.customData._serverResponse,
          wC = (IC.mfaInfo || []).map((CC => FI._fromServerResponse(zC, CC)));
        RC(IC.mfaPendingCredential, zC, "internal-error");
        const cC = mI._fromMfaPendingCredential(IC.mfaPendingCredential);
        return new LI(cC, wC, (async CC => {
          const wC = await CC._process(zC, cC);
          delete IC.mfaInfo, delete IC.mfaPendingCredential;
          const gC = Object.assign(Object.assign({}, IC), {
            idToken: wC.idToken,
            refreshToken: wC.refreshToken
          });
          switch (FC.operationType) {
            case "signIn":
              const CC = await hz._fromIdTokenResponse(zC, FC.operationType, gC);
              return await zC._updateCurrentUser(CC.user), CC;
            case "reauthenticate":
              return RC(FC.user, zC, "internal-error"), hz._forOperation(FC.user, FC.operationType, gC);
            default:
              PC(zC, "internal-error")
          }
        }))
      }
      async resolveSignIn(CC) {
        const FC = CC;
        return this.signInResolver(FC)
      }
    }

    function lI(CC, FC) {
      var zC;
      const wC = (0, IC.O)(CC),
        cC = FC;
      return RC(FC.customData.operationType, wC, "argument-error"), RC(null === (zC = cC.customData._serverResponse) || void 0 === zC ? void 0 : zC.mfaPendingCredential, wC, "argument-error"), LI._fromError(wC, cC)
    }

    function eI(CC, FC) {
      return BC(CC, "POST", "/v2/accounts/mfaEnrollment:start", TC(CC, FC))
    }

    function sI(CC, FC) {
      return BC(CC, "POST", "/v2/accounts/mfaEnrollment:finalize", TC(CC, FC))
    }

    function jI(CC, FC) {
      return BC(CC, "POST", "/v2/accounts/mfaEnrollment:finalize", TC(CC, FC))
    }
    class KI {
      constructor(CC) {
        this.user = CC, this.enrolledFactors = [], CC._onReload((FC => {
          FC.mfaInfo && (this.enrolledFactors = FC.mfaInfo.map((FC => FI._fromServerResponse(CC.auth, FC))))
        }))
      }
      static _fromUser(CC) {
        return new KI(CC)
      }
      async getSession() {
        return mI._fromIdtoken(await this.user.getIdToken(), this.user.auth)
      }
      async enroll(CC, FC) {
        const zC = CC,
          IC = await this.getSession(),
          wC = await zF(this.user, zC._process(this.user.auth, IC, FC));
        return await this.user._updateTokensIfNecessary(wC), this.user.reload()
      }
      async unenroll(CC) {
        const FC = "string" === typeof CC ? CC : CC.uid,
          zC = await this.user.getIdToken();
        try {
          const CC = await zF(this.user, (IC = this.user.auth, wC = {
            idToken: zC,
            mfaEnrollmentId: FC
          }, BC(IC, "POST", "/v2/accounts/mfaEnrollment:withdraw", TC(IC, wC))));
          this.enrolledFactors = this.enrolledFactors.filter((CC => {
            let {
              uid: zC
            } = CC;
            return zC !== FC
          })), await this.user._updateTokensIfNecessary(CC), await this.user.reload()
        } catch (cC) {
          throw cC
        }
        var IC, wC
      }
    }
    const YI = new WeakMap;

    function rI(CC) {
      const FC = (0, IC.O)(CC);
      return YI.has(FC) || YI.set(FC, KI._fromUser(FC)), YI.get(FC)
    }
    const AI = "__sak";
    class oI {
      constructor(CC, FC) {
        this.storageRetriever = CC, this.type = FC
      }
      _isAvailable() {
        try {
          return this.storage ? (this.storage.setItem(AI, "1"), this.storage.removeItem(AI), Promise.resolve(!0)) : Promise.resolve(!1)
        } catch (CC) {
          return Promise.resolve(!1)
        }
      }
      _set(CC, FC) {
        return this.storage.setItem(CC, JSON.stringify(FC)), Promise.resolve()
      }
      _get(CC) {
        const FC = this.storage.getItem(CC);
        return Promise.resolve(FC ? JSON.parse(FC) : null)
      }
      _remove(CC) {
        return this.storage.removeItem(CC), Promise.resolve()
      }
      get storage() {
        return this.storageRetriever()
      }
    }

    function Cw() {
      const CC = (0, IC.S)();
      return PF(CC) || OF(CC)
    }
    class Fw extends oI {
      constructor() {
        super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (CC, FC) => this.onStorageEvent(CC, FC), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = Cw() && ZF(), this.fallbackToPolling = xF(), this._shouldAllowMigration = !0
      }
      forAllChangedKeys(CC) {
        for (const FC of Object.keys(this.listeners)) {
          const zC = this.storage.getItem(FC),
            IC = this.localCache[FC];
          zC !== IC && CC(FC, IC, zC)
        }
      }
      onStorageEvent(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!CC.key) return void this.forAllChangedKeys(((CC, FC, zC) => {
          this.notifyListeners(CC, zC)
        }));
        const zC = CC.key;
        if (FC ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
          const IC = this.storage.getItem(zC);
          if (CC.newValue !== IC) null !== CC.newValue ? this.storage.setItem(zC, CC.newValue) : this.storage.removeItem(zC);
          else if (this.localCache[zC] === CC.newValue && !FC) return
        }
        const wC = () => {
            const CC = this.storage.getItem(zC);
            (FC || this.localCache[zC] !== CC) && this.notifyListeners(zC, CC)
          },
          cC = this.storage.getItem(zC);
        (0, IC.Z)() && 10 === document.documentMode && cC !== CC.newValue && CC.newValue !== CC.oldValue ? setTimeout(wC, 10) : wC()
      }
      notifyListeners(CC, FC) {
        this.localCache[CC] = FC;
        const zC = this.listeners[CC];
        if (zC)
          for (const IC of Array.from(zC)) IC(FC ? JSON.parse(FC) : FC)
      }
      startPolling() {
        this.stopPolling(), this.pollTimer = setInterval((() => {
          this.forAllChangedKeys(((CC, FC, zC) => {
            this.onStorageEvent(new StorageEvent("storage", {
              key: CC,
              oldValue: FC,
              newValue: zC
            }), !0)
          }))
        }), 1e3)
      }
      stopPolling() {
        this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
      }
      attachListener() {
        window.addEventListener("storage", this.boundEventHandler)
      }
      detachListener() {
        window.removeEventListener("storage", this.boundEventHandler)
      }
      _addListener(CC, FC) {
        0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[CC] || (this.listeners[CC] = new Set, this.localCache[CC] = this.storage.getItem(CC)), this.listeners[CC].add(FC)
      }
      _removeListener(CC, FC) {
        this.listeners[CC] && (this.listeners[CC].delete(FC), 0 === this.listeners[CC].size && delete this.listeners[CC]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
      }
      async _set(CC, FC) {
        await super._set(CC, FC), this.localCache[CC] = JSON.stringify(FC)
      }
      async _get(CC) {
        const FC = await super._get(CC);
        return this.localCache[CC] = JSON.stringify(FC), FC
      }
      async _remove(CC) {
        await super._remove(CC), delete this.localCache[CC]
      }
    }
    Fw.type = "LOCAL";
    const zw = Fw;
    class Iw extends oI {
      constructor() {
        super((() => window.sessionStorage), "SESSION")
      }
      _addListener(CC, FC) {}
      _removeListener(CC, FC) {}
    }
    Iw.type = "SESSION";
    const ww = Iw;

    function gw(CC) {
      return Promise.all(CC.map((async CC => {
        try {
          return {
            fulfilled: !0,
            value: await CC
          }
        } catch (FC) {
          return {
            fulfilled: !1,
            reason: FC
          }
        }
      })))
    }
    class yw {
      constructor(CC) {
        this.eventTarget = CC, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
      }
      static _getInstance(CC) {
        const FC = this.receivers.find((FC => FC.isListeningto(CC)));
        if (FC) return FC;
        const zC = new yw(CC);
        return this.receivers.push(zC), zC
      }
      isListeningto(CC) {
        return this.eventTarget === CC
      }
      async handleEvent(CC) {
        const FC = CC,
          {
            eventId: zC,
            eventType: IC,
            data: wC
          } = FC.data,
          cC = this.handlersMap[IC];
        if (!(null === cC || void 0 === cC ? void 0 : cC.size)) return;
        FC.ports[0].postMessage({
          status: "ack",
          eventId: zC,
          eventType: IC
        });
        const gC = Array.from(cC).map((async CC => CC(FC.origin, wC))),
          yC = await gw(gC);
        FC.ports[0].postMessage({
          status: "done",
          eventId: zC,
          eventType: IC,
          response: yC
        })
      }
      _subscribe(CC, FC) {
        0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[CC] || (this.handlersMap[CC] = new Set), this.handlersMap[CC].add(FC)
      }
      _unsubscribe(CC, FC) {
        this.handlersMap[CC] && FC && this.handlersMap[CC].delete(FC), FC && 0 !== this.handlersMap[CC].size || delete this.handlersMap[CC], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
      }
    }

    function kw() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
        FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
        zC = "";
      for (let IC = 0; IC < FC; IC++) zC += Math.floor(10 * Math.random());
      return CC + zC
    }
    yw.receivers = [];
    class Gw {
      constructor(CC) {
        this.target = CC, this.handlers = new Set
      }
      removeMessageHandler(CC) {
        CC.messageChannel && (CC.messageChannel.port1.removeEventListener("message", CC.hn), CC.messageChannel.port1.close()), this.handlers.delete(CC)
      }
      async _send(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
        const IC = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
        if (!IC) throw new Error("connection_unavailable");
        let wC, cC;
        return new Promise(((gC, yC) => {
          const kC = kw("", 20);
          IC.port1.start();
          const GC = setTimeout((() => {
            yC(new Error("unsupported_event"))
          }), zC);
          cC = {
            messageChannel: IC,
            hn(CC) {
              const FC = CC;
              if (FC.data.eventId === kC) switch (FC.data.status) {
                case "ack":
                  clearTimeout(GC), wC = setTimeout((() => {
                    yC(new Error("timeout"))
                  }), 3e3);
                  break;
                case "done":
                  clearTimeout(wC), gC(FC.data.response);
                  break;
                default:
                  clearTimeout(GC), clearTimeout(wC), yC(new Error("invalid_response"))
              }
            }
          }, this.handlers.add(cC), IC.port1.addEventListener("message", cC.hn), this.target.postMessage({
            eventType: CC,
            eventId: kC,
            data: FC
          }, [IC.port2])
        })).finally((() => {
          cC && this.removeMessageHandler(cC)
        }))
      }
    }

    function vw() {
      return window
    }

    function pw(CC) {
      vw().location.href = CC
    }

    function nw() {
      return "undefined" !== typeof vw().WorkerGlobalScope && "function" === typeof vw().importScripts
    }
    async function Mw() {
      if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
      try {
        return (await navigator.serviceWorker.ready).active
      } catch (CC) {
        return null
      }
    }

    function Nw() {
      var CC;
      return (null === (CC = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === CC ? void 0 : CC.controller) || null
    }
    const iw = "firebaseLocalStorageDb",
      tw = "firebaseLocalStorage",
      Jw = "fbase_key";
    class fw {
      constructor(CC) {
        this.request = CC
      }
      toPromise() {
        return new Promise(((CC, FC) => {
          this.request.addEventListener("success", (() => {
            CC(this.request.result)
          })), this.request.addEventListener("error", (() => {
            FC(this.request.error)
          }))
        }))
      }
    }

    function Uw(CC, FC) {
      return CC.transaction([tw], FC ? "readwrite" : "readonly").objectStore(tw)
    }

    function Sw() {
      const CC = indexedDB.deleteDatabase(iw);
      return new fw(CC).toPromise()
    }

    function Pw() {
      const CC = indexedDB.open(iw, 1);
      return new Promise(((FC, zC) => {
        CC.addEventListener("error", (() => {
          zC(CC.error)
        })), CC.addEventListener("upgradeneeded", (() => {
          const FC = CC.result;
          try {
            FC.createObjectStore(tw, {
              keyPath: Jw
            })
          } catch (IC) {
            zC(IC)
          }
        })), CC.addEventListener("success", (async () => {
          const zC = CC.result;
          zC.objectStoreNames.contains(tw) ? FC(zC) : (zC.close(), await Sw(), FC(await Pw()))
        }))
      }))
    }
    async function Ww(CC, FC, zC) {
      const IC = Uw(CC, !0).put({
        [Jw]: FC,
        value: zC
      });
      return new fw(IC).toPromise()
    }
    async function Vw(CC, FC) {
      const zC = Uw(CC, !1).get(FC),
        IC = await new fw(zC).toPromise();
      return void 0 === IC ? null : IC.value
    }

    function aw(CC, FC) {
      const zC = Uw(CC, !0).delete(FC);
      return new fw(zC).toPromise()
    }
    class Hw {
      constructor() {
        this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
      }
      async _openDb() {
        return this.db || (this.db = await Pw()), this.db
      }
      async _withRetries(CC) {
        let FC = 0;
        for (;;) try {
          const FC = await this._openDb();
          return await CC(FC)
        } catch (zC) {
          if (FC++ > 3) throw zC;
          this.db && (this.db.close(), this.db = void 0)
        }
      }
      async initializeServiceWorkerMessaging() {
        return nw() ? this.initializeReceiver() : this.initializeSender()
      }
      async initializeReceiver() {
        this.receiver = yw._getInstance(nw() ? self : null), this.receiver._subscribe("keyChanged", (async (CC, FC) => ({
          keyProcessed: (await this._poll()).includes(FC.key)
        }))), this.receiver._subscribe("ping", (async (CC, FC) => ["keyChanged"]))
      }
      async initializeSender() {
        var CC, FC;
        if (this.activeServiceWorker = await Mw(), !this.activeServiceWorker) return;
        this.sender = new Gw(this.activeServiceWorker);
        const zC = await this.sender._send("ping", {}, 800);
        zC && (null === (CC = zC[0]) || void 0 === CC ? void 0 : CC.fulfilled) && (null === (FC = zC[0]) || void 0 === FC ? void 0 : FC.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
      }
      async notifyServiceWorker(CC) {
        if (this.sender && this.activeServiceWorker && Nw() === this.activeServiceWorker) try {
          await this.sender._send("keyChanged", {
            key: CC
          }, this.serviceWorkerReceiverAvailable ? 800 : 50)
        } catch (FC) {}
      }
      async _isAvailable() {
        try {
          if (!indexedDB) return !1;
          const CC = await Pw();
          return await Ww(CC, AI, "1"), await aw(CC, AI), !0
        } catch (CC) {}
        return !1
      }
      async _withPendingWrite(CC) {
        this.pendingWrites++;
        try {
          await CC()
        } finally {
          this.pendingWrites--
        }
      }
      async _set(CC, FC) {
        return this._withPendingWrite((async () => (await this._withRetries((zC => Ww(zC, CC, FC))), this.localCache[CC] = FC, this.notifyServiceWorker(CC))))
      }
      async _get(CC) {
        const FC = await this._withRetries((FC => Vw(FC, CC)));
        return this.localCache[CC] = FC, FC
      }
      async _remove(CC) {
        return this._withPendingWrite((async () => (await this._withRetries((FC => aw(FC, CC))), delete this.localCache[CC], this.notifyServiceWorker(CC))))
      }
      async _poll() {
        const CC = await this._withRetries((CC => {
          const FC = Uw(CC, !1).getAll();
          return new fw(FC).toPromise()
        }));
        if (!CC) return [];
        if (0 !== this.pendingWrites) return [];
        const FC = [],
          zC = new Set;
        for (const {
            fbase_key: IC,
            value: wC
          }
          of CC) zC.add(IC), JSON.stringify(this.localCache[IC]) !== JSON.stringify(wC) && (this.notifyListeners(IC, wC), FC.push(IC));
        for (const IC of Object.keys(this.localCache)) this.localCache[IC] && !zC.has(IC) && (this.notifyListeners(IC, null), FC.push(IC));
        return FC
      }
      notifyListeners(CC, FC) {
        this.localCache[CC] = FC;
        const zC = this.listeners[CC];
        if (zC)
          for (const IC of Array.from(zC)) IC(FC)
      }
      startPolling() {
        this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
      }
      stopPolling() {
        this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
      }
      _addListener(CC, FC) {
        0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[CC] || (this.listeners[CC] = new Set, this._get(CC)), this.listeners[CC].add(FC)
      }
      _removeListener(CC, FC) {
        this.listeners[CC] && (this.listeners[CC].delete(FC), 0 === this.listeners[CC].size && delete this.listeners[CC]), 0 === Object.keys(this.listeners).length && this.stopPolling()
      }
    }
    Hw.type = "LOCAL";
    const Rw = Hw;

    function Ow(CC, FC) {
      return BC(CC, "POST", "/v2/accounts/mfaSignIn:start", TC(CC, FC))
    }

    function bw(CC, FC) {
      return BC(CC, "POST", "/v2/accounts/mfaSignIn:finalize", TC(CC, FC))
    }

    function xw(CC, FC) {
      return BC(CC, "POST", "/v2/accounts/mfaSignIn:finalize", TC(CC, FC))
    }
    const Zw = 1e12;
    class Ew {
      constructor(CC) {
        this.auth = CC, this.counter = Zw, this._widgets = new Map
      }
      render(CC, FC) {
        const zC = this.counter;
        return this._widgets.set(zC, new Qw(CC, this.auth.name, FC || {})), this.counter++, zC
      }
      reset(CC) {
        var FC;
        const zC = CC || Zw;
        null === (FC = this._widgets.get(zC)) || void 0 === FC || FC.delete(), this._widgets.delete(zC)
      }
      getResponse(CC) {
        var FC;
        const zC = CC || Zw;
        return (null === (FC = this._widgets.get(zC)) || void 0 === FC ? void 0 : FC.getResponse()) || ""
      }
      async execute(CC) {
        var FC;
        const zC = CC || Zw;
        return null === (FC = this._widgets.get(zC)) || void 0 === FC || FC.execute(), ""
      }
    }
    class Qw {
      constructor(CC, FC, zC) {
        this.params = zC, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
          this.execute()
        };
        const IC = "string" === typeof CC ? document.getElementById(CC) : CC;
        RC(IC, "argument-error", {
          appName: FC
        }), this.container = IC, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
      }
      getResponse() {
        return this.checkIfDeleted(), this.responseToken
      }
      delete() {
        this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
      }
      execute() {
        this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
          this.responseToken = Dw(50);
          const {
            callback: CC,
            "expired-callback": FC
          } = this.params;
          if (CC) try {
            CC(this.responseToken)
          } catch (zC) {}
          this.timerId = window.setTimeout((() => {
            if (this.timerId = null, this.responseToken = null, FC) try {
              FC()
            } catch (zC) {}
            this.isVisible && this.execute()
          }), 6e4)
        }), 500))
      }
      checkIfDeleted() {
        if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
      }
    }

    function Dw(CC) {
      const FC = [],
        zC = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
      for (let IC = 0; IC < CC; IC++) FC.push(zC.charAt(Math.floor(62 * Math.random())));
      return FC.join("")
    }
    const uw = BF("rcb"),
      qw = new DC(3e4, 6e4);
    class dw {
      constructor() {
        var CC;
        this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (CC = vw().grecaptcha) || void 0 === CC ? void 0 : CC.render)
      }
      load(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        return RC(hw(FC), CC, "argument-error"), this.shouldResolveImmediately(FC) && uF(vw().grecaptcha) ? Promise.resolve(vw().grecaptcha) : new Promise(((zC, wC) => {
          const cC = vw().setTimeout((() => {
            wC(WC(CC, "network-request-failed"))
          }), qw.get());
          vw()[uw] = () => {
            vw().clearTimeout(cC), delete vw()[uw];
            const IC = vw().grecaptcha;
            if (!IC || !uF(IC)) return void wC(WC(CC, "internal-error"));
            const gC = IC.render;
            IC.render = (CC, FC) => {
              const zC = gC(CC, FC);
              return this.counter++, zC
            }, this.hostLanguage = FC, zC(IC)
          };
          TF(`https://www.google.com/recaptcha/api.js??${(0,IC.kb)({onload:uw,render:"explicit",hl:FC})}`).catch((() => {
            clearTimeout(cC), wC(WC(CC, "internal-error"))
          }))
        }))
      }
      clearedOneInstance() {
        this.counter--
      }
      shouldResolveImmediately(CC) {
        var FC;
        return !!(null === (FC = vw().grecaptcha) || void 0 === FC ? void 0 : FC.render) && (CC === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
      }
    }

    function hw(CC) {
      return CC.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(CC)
    }
    class Tw {
      async load(CC) {
        return new Ew(CC)
      }
      clearedOneInstance() {}
    }
    const Bw = "recaptcha",
      Xw = {
        theme: "light",
        type: "image"
      };
    class mw {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, Xw),
          zC = arguments.length > 2 ? arguments[2] : void 0;
        this.parameters = FC, this.type = Bw, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = eF(zC), this.isInvisible = "invisible" === this.parameters.size, RC("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
        const IC = "string" === typeof CC ? document.getElementById(CC) : CC;
        RC(IC, this.auth, "argument-error"), this.container = IC, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new Tw : new dw, this.validateStartingState()
      }
      async verify() {
        this.assertNotDestroyed();
        const CC = await this.render(),
          FC = this.getAssertedRecaptcha(),
          zC = FC.getResponse(CC);
        return zC || new Promise((zC => {
          const IC = CC => {
            CC && (this.tokenChangeListeners.delete(IC), zC(CC))
          };
          this.tokenChangeListeners.add(IC), this.isInvisible && FC.execute(CC)
        }))
      }
      render() {
        try {
          this.assertNotDestroyed()
        } catch (CC) {
          return Promise.reject(CC)
        }
        return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((CC => {
          throw this.renderPromise = null, CC
        }))), this.renderPromise
      }
      _reset() {
        this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
      }
      clear() {
        this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((CC => {
          this.container.removeChild(CC)
        }))
      }
      validateStartingState() {
        RC(!this.parameters.sitekey, this.auth, "argument-error"), RC(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), RC("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
      }
      makeTokenCallback(CC) {
        return FC => {
          if (this.tokenChangeListeners.forEach((CC => CC(FC))), "function" === typeof CC) CC(FC);
          else if ("string" === typeof CC) {
            const zC = vw()[CC];
            "function" === typeof zC && zC(FC)
          }
        }
      }
      assertNotDestroyed() {
        RC(!this.destroyed, this.auth, "internal-error")
      }
      async makeRenderPromise() {
        if (await this.init(), !this.widgetId) {
          let CC = this.container;
          if (!this.isInvisible) {
            const FC = document.createElement("div");
            CC.appendChild(FC), CC = FC
          }
          this.widgetId = this.getAssertedRecaptcha().render(CC, this.parameters)
        }
        return this.widgetId
      }
      async init() {
        RC(ZC() && !nw(), this.auth, "internal-error"), await Lw(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
        const CC = await QF(this.auth);
        RC(CC, this.auth, "internal-error"), this.parameters.sitekey = CC
      }
      getAssertedRecaptcha() {
        return RC(this.recaptcha, this.auth, "internal-error"), this.recaptcha
      }
    }

    function Lw() {
      let CC = null;
      return new Promise((FC => {
        "complete" !== document.readyState ? (CC = () => FC(), window.addEventListener("load", CC)) : FC()
      })).catch((FC => {
        throw CC && window.removeEventListener("load", CC), FC
      }))
    }
    class lw {
      constructor(CC, FC) {
        this.verificationId = CC, this.onConfirmation = FC
      }
      confirm(CC) {
        const FC = Pz._fromVerification(this.verificationId, CC);
        return this.onConfirmation(FC)
      }
    }
    async function ew(CC, FC, zC) {
      const wC = eF(CC),
        cC = await Kw(wC, FC, (0, IC.O)(zC));
      return new lw(cC, (CC => Yz(wC, CC)))
    }
    async function sw(CC, FC, zC) {
      const wC = (0, IC.O)(CC);
      await sz(!1, wC, "phone");
      const cC = await Kw(wC.auth, FC, (0, IC.O)(zC));
      return new lw(cC, (CC => rz(wC, CC)))
    }
    async function jw(CC, FC, zC) {
      const wC = (0, IC.O)(CC),
        cC = await Kw(wC.auth, FC, (0, IC.O)(zC));
      return new lw(cC, (CC => Az(wC, CC)))
    }
    async function Kw(CC, FC, zC) {
      var IC;
      const wC = await zC.verify();
      try {
        let cC;
        if (RC("string" === typeof wC, CC, "argument-error"), RC(zC.type === Bw, CC, "argument-error"), cC = "string" === typeof FC ? {
            phoneNumber: FC
          } : FC, "session" in cC) {
          const FC = cC.session;
          if ("phoneNumber" in cC) {
            RC("enroll" === FC.type, CC, "internal-error");
            return (await eI(CC, {
              idToken: FC.credential,
              phoneEnrollmentInfo: {
                phoneNumber: cC.phoneNumber,
                recaptchaToken: wC
              }
            })).phoneSessionInfo.sessionInfo
          } {
            RC("signin" === FC.type, CC, "internal-error");
            const zC = (null === (IC = cC.multiFactorHint) || void 0 === IC ? void 0 : IC.uid) || cC.multiFactorUid;
            RC(zC, CC, "missing-multi-factor-info");
            return (await Ow(CC, {
              mfaPendingCredential: FC.credential,
              mfaEnrollmentId: zC,
              phoneSignInInfo: {
                recaptchaToken: wC
              }
            })).phoneResponseInfo.sessionInfo
          }
        } {
          const {
            sessionInfo: FC
          } = await tz(CC, {
            phoneNumber: cC.phoneNumber,
            recaptchaToken: wC
          });
          return FC
        }
      } finally {
        zC._reset()
      }
    }
    async function Yw(CC, FC) {
      await ez((0, IC.O)(CC), FC)
    }
    class rw {
      constructor(CC) {
        this.providerId = rw.PROVIDER_ID, this.auth = eF(CC)
      }
      verifyPhoneNumber(CC, FC) {
        return Kw(this.auth, CC, (0, IC.O)(FC))
      }
      static credential(CC, FC) {
        return Pz._fromVerification(CC, FC)
      }
      static credentialFromResult(CC) {
        const FC = CC;
        return rw.credentialFromTaggedObject(FC)
      }
      static credentialFromError(CC) {
        return rw.credentialFromTaggedObject(CC.customData || {})
      }
      static credentialFromTaggedObject(CC) {
        let {
          _tokenResponse: FC
        } = CC;
        if (!FC) return null;
        const {
          phoneNumber: zC,
          temporaryProof: IC
        } = FC;
        return zC && IC ? Pz._fromTokenResponse(zC, IC) : null
      }
    }

    function Aw(CC, FC) {
      return FC ? NF(FC) : (RC(CC._popupRedirectResolver, CC, "argument-error"), CC._popupRedirectResolver)
    }
    rw.PROVIDER_ID = "phone", rw.PHONE_SIGN_IN_METHOD = "phone";
    class ow extends Fz {
      constructor(CC) {
        super("custom", "custom"), this.params = CC
      }
      _getIdTokenResponse(CC) {
        return Nz(CC, this._buildIdpRequest())
      }
      _linkToIdToken(CC, FC) {
        return Nz(CC, this._buildIdpRequest(FC))
      }
      _getReauthenticationResolver(CC) {
        return Nz(CC, this._buildIdpRequest())
      }
      _buildIdpRequest(CC) {
        const FC = {
          requestUri: this.params.requestUri,
          sessionId: this.params.sessionId,
          postBody: this.params.postBody,
          tenantId: this.params.tenantId,
          pendingToken: this.params.pendingToken,
          returnSecureToken: !0,
          returnIdpCredential: !0
        };
        return CC && (FC.idToken = CC), FC
      }
    }

    function Cc(CC) {
      return Kz(CC.auth, new ow(CC), CC.bypassAuthState)
    }

    function Fc(CC) {
      const {
        auth: FC,
        user: zC
      } = CC;
      return RC(zC, FC, "internal-error"), jz(zC, new ow(CC), CC.bypassAuthState)
    }
    async function zc(CC) {
      const {
        auth: FC,
        user: zC
      } = CC;
      return RC(zC, FC, "internal-error"), ez(zC, new ow(CC), CC.bypassAuthState)
    }
    class Ic {
      constructor(CC, FC, zC, IC) {
        let wC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.auth = CC, this.resolver = zC, this.user = IC, this.bypassAuthState = wC, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(FC) ? FC : [FC]
      }
      execute() {
        return new Promise((async (CC, FC) => {
          this.pendingPromise = {
            resolve: CC,
            reject: FC
          };
          try {
            this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
          } catch (zC) {
            this.reject(zC)
          }
        }))
      }
      async onAuthEvent(CC) {
        const {
          urlResponse: FC,
          sessionId: zC,
          postBody: IC,
          tenantId: wC,
          error: cC,
          type: gC
        } = CC;
        if (cC) return void this.reject(cC);
        const yC = {
          auth: this.auth,
          requestUri: FC,
          sessionId: zC,
          tenantId: wC || void 0,
          postBody: IC || void 0,
          user: this.user,
          bypassAuthState: this.bypassAuthState
        };
        try {
          this.resolve(await this.getIdpTask(gC)(yC))
        } catch (kC) {
          this.reject(kC)
        }
      }
      onError(CC) {
        this.reject(CC)
      }
      getIdpTask(CC) {
        switch (CC) {
          case "signInViaPopup":
          case "signInViaRedirect":
            return Cc;
          case "linkViaPopup":
          case "linkViaRedirect":
            return zc;
          case "reauthViaPopup":
          case "reauthViaRedirect":
            return Fc;
          default:
            PC(this.auth, "internal-error")
        }
      }
      resolve(CC) {
        bC(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(CC), this.unregisterAndCleanUp()
      }
      reject(CC) {
        bC(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(CC), this.unregisterAndCleanUp()
      }
      unregisterAndCleanUp() {
        this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
      }
    }
    const wc = new DC(2e3, 1e4);
    async function cc(CC, FC, zC) {
      const IC = eF(CC);
      aC(CC, FC, Oz);
      const wC = Aw(IC, zC);
      return new kc(IC, "signInViaPopup", FC, wC).executeNotNull()
    }
    async function gc(CC, FC, zC) {
      const wC = (0, IC.O)(CC);
      aC(wC.auth, FC, Oz);
      const cC = Aw(wC.auth, zC);
      return new kc(wC.auth, "reauthViaPopup", FC, cC, wC).executeNotNull()
    }
    async function yc(CC, FC, zC) {
      const wC = (0, IC.O)(CC);
      aC(wC.auth, FC, Oz);
      const cC = Aw(wC.auth, zC);
      return new kc(wC.auth, "linkViaPopup", FC, cC, wC).executeNotNull()
    }
    class kc extends Ic {
      constructor(CC, FC, zC, IC, wC) {
        super(CC, FC, IC, wC), this.provider = zC, this.authWindow = null, this.pollId = null, kc.currentPopupAction && kc.currentPopupAction.cancel(), kc.currentPopupAction = this
      }
      async executeNotNull() {
        const CC = await this.execute();
        return RC(CC, this.auth, "internal-error"), CC
      }
      async onExecution() {
        bC(1 === this.filter.length, "Popup operations only handle one event");
        const CC = kw();
        this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], CC), this.authWindow.associatedEvent = CC, this.resolver._originValidation(this.auth).catch((CC => {
          this.reject(CC)
        })), this.resolver._isIframeWebStorageSupported(this.auth, (CC => {
          CC || this.reject(WC(this.auth, "web-storage-unsupported"))
        })), this.pollUserCancellation()
      }
      get eventId() {
        var CC;
        return (null === (CC = this.authWindow) || void 0 === CC ? void 0 : CC.associatedEvent) || null
      }
      cancel() {
        this.reject(WC(this.auth, "cancelled-popup-request"))
      }
      cleanUp() {
        this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, kc.currentPopupAction = null
      }
      pollUserCancellation() {
        const CC = () => {
          var FC, zC;
          (null === (zC = null === (FC = this.authWindow) || void 0 === FC ? void 0 : FC.window) || void 0 === zC ? void 0 : zC.closed) ? this.pollId = window.setTimeout((() => {
            this.pollId = null, this.reject(WC(this.auth, "popup-closed-by-user"))
          }), 8e3): this.pollId = window.setTimeout(CC, wc.get())
        };
        CC()
      }
    }
    kc.currentPopupAction = null;
    const Gc = "pendingRedirect",
      vc = new Map;
    class pc extends Ic {
      constructor(CC, FC) {
        super(CC, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], FC, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
      }
      async execute() {
        let CC = vc.get(this.auth._key());
        if (!CC) {
          try {
            const FC = await nc(this.resolver, this.auth) ? await super.execute() : null;
            CC = () => Promise.resolve(FC)
          } catch (FC) {
            CC = () => Promise.reject(FC)
          }
          vc.set(this.auth._key(), CC)
        }
        return this.bypassAuthState || vc.set(this.auth._key(), (() => Promise.resolve(null))), CC()
      }
      async onAuthEvent(CC) {
        if ("signInViaRedirect" === CC.type) return super.onAuthEvent(CC);
        if ("unknown" !== CC.type) {
          if (CC.eventId) {
            const FC = await this.auth._redirectUserForId(CC.eventId);
            if (FC) return this.user = FC, super.onAuthEvent(CC);
            this.resolve(null)
          }
        } else this.resolve(null)
      }
      async onExecution() {}
      cleanUp() {}
    }
    async function nc(CC, FC) {
      const zC = tc(FC),
        IC = ic(CC);
      if (!await IC._isAvailable()) return !1;
      const wC = "true" === await IC._get(zC);
      return await IC._remove(zC), wC
    }
    async function Mc(CC, FC) {
      return ic(CC)._set(tc(FC), "true")
    }

    function Nc(CC, FC) {
      vc.set(CC._key(), FC)
    }

    function ic(CC) {
      return NF(CC._redirectPersistence)
    }

    function tc(CC) {
      return JF(Gc, CC.config.apiKey, CC.name)
    }

    function Jc(CC, FC, zC) {
      return fc(CC, FC, zC)
    }
    async function fc(CC, FC, zC) {
      const IC = eF(CC);
      aC(CC, FC, Oz), await IC._initializationPromise;
      const wC = Aw(IC, zC);
      return await Mc(wC, IC), wC._openRedirect(IC, FC, "signInViaRedirect")
    }

    function Uc(CC, FC, zC) {
      return Sc(CC, FC, zC)
    }
    async function Sc(CC, FC, zC) {
      const wC = (0, IC.O)(CC);
      aC(wC.auth, FC, Oz), await wC.auth._initializationPromise;
      const cC = Aw(wC.auth, zC);
      await Mc(cC, wC.auth);
      const gC = await Hc(wC);
      return cC._openRedirect(wC.auth, FC, "reauthViaRedirect", gC)
    }

    function Pc(CC, FC, zC) {
      return Wc(CC, FC, zC)
    }
    async function Wc(CC, FC, zC) {
      const wC = (0, IC.O)(CC);
      aC(wC.auth, FC, Oz), await wC.auth._initializationPromise;
      const cC = Aw(wC.auth, zC);
      await sz(!1, wC, FC.providerId), await Mc(cC, wC.auth);
      const gC = await Hc(wC);
      return cC._openRedirect(wC.auth, FC, "linkViaRedirect", gC)
    }
    async function Vc(CC, FC) {
      return await eF(CC)._initializationPromise, ac(CC, FC, !1)
    }
    async function ac(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const IC = eF(CC),
        wC = Aw(IC, FC),
        cC = new pc(IC, wC, zC),
        gC = await cC.execute();
      return gC && !zC && (delete gC.user._redirectEventId, await IC._persistUserIfCurrent(gC.user), await IC._setRedirectUser(null, FC)), gC
    }
    async function Hc(CC) {
      const FC = kw(`${CC.uid}:::`);
      return CC._redirectEventId = FC, await CC.auth._setRedirectUser(CC), await CC.auth._persistUserIfCurrent(CC), FC
    }
    class Rc {
      constructor(CC) {
        this.auth = CC, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
      }
      registerConsumer(CC) {
        this.consumers.add(CC), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, CC) && (this.sendToConsumer(this.queuedRedirectEvent, CC), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
      }
      unregisterConsumer(CC) {
        this.consumers.delete(CC)
      }
      onEvent(CC) {
        if (this.hasEventBeenHandled(CC)) return !1;
        let FC = !1;
        return this.consumers.forEach((zC => {
          this.isEventForConsumer(CC, zC) && (FC = !0, this.sendToConsumer(CC, zC), this.saveEventToCache(CC))
        })), this.hasHandledPotentialRedirect || !xc(CC) || (this.hasHandledPotentialRedirect = !0, FC || (this.queuedRedirectEvent = CC, FC = !0)), FC
      }
      sendToConsumer(CC, FC) {
        var zC;
        if (CC.error && !bc(CC)) {
          const IC = (null === (zC = CC.error.code) || void 0 === zC ? void 0 : zC.split("auth/")[1]) || "internal-error";
          FC.onError(WC(this.auth, IC))
        } else FC.onAuthEvent(CC)
      }
      isEventForConsumer(CC, FC) {
        const zC = null === FC.eventId || !!CC.eventId && CC.eventId === FC.eventId;
        return FC.filter.includes(CC.type) && zC
      }
      hasEventBeenHandled(CC) {
        return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Oc(CC))
      }
      saveEventToCache(CC) {
        this.cachedEventUids.add(Oc(CC)), this.lastProcessedEventTime = Date.now()
      }
    }

    function Oc(CC) {
      return [CC.type, CC.eventId, CC.sessionId, CC.tenantId].filter((CC => CC)).join("-")
    }

    function bc(CC) {
      let {
        type: FC,
        error: zC
      } = CC;
      return "unknown" === FC && "auth/no-auth-event" === (null === zC || void 0 === zC ? void 0 : zC.code)
    }

    function xc(CC) {
      switch (CC.type) {
        case "signInViaRedirect":
        case "linkViaRedirect":
        case "reauthViaRedirect":
          return !0;
        case "unknown":
          return bc(CC);
        default:
          return !1
      }
    }
    async function Zc(CC) {
      return BC(CC, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    const Ec = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
      Qc = /^https?/;
    async function Dc(CC) {
      if (CC.config.emulator) return;
      const {
        authorizedDomains: FC
      } = await Zc(CC);
      for (const IC of FC) try {
        if (uc(IC)) return
      } catch (zC) {}
      PC(CC, "unauthorized-domain")
    }

    function uc(CC) {
      const FC = xC(),
        {
          protocol: zC,
          hostname: IC
        } = new URL(FC);
      if (CC.startsWith("chrome-extension://")) {
        const wC = new URL(CC);
        return "" === wC.hostname && "" === IC ? "chrome-extension:" === zC && CC.replace("chrome-extension://", "") === FC.replace("chrome-extension://", "") : "chrome-extension:" === zC && wC.hostname === IC
      }
      if (!Qc.test(zC)) return !1;
      if (Ec.test(CC)) return IC === CC;
      const wC = CC.replace(/\./g, "\\.");
      return new RegExp("^(.+\\." + wC + "|" + wC + ")$", "i").test(IC)
    }
    const qc = new DC(3e4, 6e4);

    function dc() {
      const CC = vw().___jsl;
      if (null === CC || void 0 === CC ? void 0 : CC.H)
        for (const FC of Object.keys(CC.H))
          if (CC.H[FC].r = CC.H[FC].r || [], CC.H[FC].L = CC.H[FC].L || [], CC.H[FC].r = [...CC.H[FC].L], CC.CP)
            for (let zC = 0; zC < CC.CP.length; zC++) CC.CP[zC] = null
    }

    function hc(CC) {
      return new Promise(((FC, zC) => {
        var IC, wC, cC;

        function gC() {
          dc(), gapi.load("gapi.iframes", {
            callback: () => {
              FC(gapi.iframes.getContext())
            },
            ontimeout: () => {
              dc(), zC(WC(CC, "network-request-failed"))
            },
            timeout: qc.get()
          })
        }
        if (null === (wC = null === (IC = vw().gapi) || void 0 === IC ? void 0 : IC.iframes) || void 0 === wC ? void 0 : wC.Iframe) FC(gapi.iframes.getContext());
        else {
          if (!(null === (cC = vw().gapi) || void 0 === cC ? void 0 : cC.load)) {
            const FC = BF("iframefcb");
            return vw()[FC] = () => {
              gapi.load ? gC() : zC(WC(CC, "network-request-failed"))
            }, TF(`https://apis.google.com/js/api.js?onload=${FC}`).catch((CC => zC(CC)))
          }
          gC()
        }
      })).catch((CC => {
        throw Tc = null, CC
      }))
    }
    let Tc = null;

    function Bc(CC) {
      return Tc = Tc || hc(CC), Tc
    }
    const Xc = new DC(5e3, 15e3),
      mc = {
        style: {
          position: "absolute",
          top: "-100px",
          width: "1px",
          height: "1px"
        },
        "aria-hidden": "true",
        tabindex: "-1"
      },
      Lc = new Map([
        ["identitytoolkit.googleapis.com", "p"],
        ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
        ["test-identitytoolkit.sandbox.googleapis.com", "t"]
      ]);

    function lc(CC) {
      const FC = CC.config;
      RC(FC.authDomain, CC, "auth-domain-config-required");
      const zC = FC.emulator ? uC(FC, "emulator/auth/iframe") : `https://${CC.config.authDomain}/__/auth/iframe`,
        cC = {
          apiKey: FC.apiKey,
          appName: CC.name,
          v: wC.f
        },
        gC = Lc.get(CC.config.apiHost);
      gC && (cC.eid = gC);
      const yC = CC._getFrameworks();
      return yC.length && (cC.fw = yC.join(",")), `${zC}?${(0,IC.kb)(cC).slice(1)}`
    }
    async function ec(CC) {
      const FC = await Bc(CC),
        zC = vw().gapi;
      return RC(zC, CC, "internal-error"), FC.open({
        where: document.body,
        url: lc(CC),
        messageHandlersFilter: zC.iframes.CROSS_ORIGIN_IFRAMES_FILTER,
        attributes: mc,
        dontclear: !0
      }, (FC => new Promise((async (zC, IC) => {
        await FC.restyle({
          setHideOnLeave: !1
        });
        const wC = WC(CC, "network-request-failed"),
          cC = vw().setTimeout((() => {
            IC(wC)
          }), Xc.get());

        function gC() {
          vw().clearTimeout(cC), zC(FC)
        }
        FC.ping(gC).then(gC, (() => {
          IC(wC)
        }))
      }))))
    }
    const sc = {
      location: "yes",
      resizable: "yes",
      statusbar: "yes",
      toolbar: "no"
    };
    class jc {
      constructor(CC) {
        this.window = CC, this.associatedEvent = null
      }
      close() {
        if (this.window) try {
          this.window.close()
        } catch (CC) {}
      }
    }

    function Kc(CC, FC, zC) {
      let wC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
        cC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
      const gC = Math.max((window.screen.availHeight - cC) / 2, 0).toString(),
        yC = Math.max((window.screen.availWidth - wC) / 2, 0).toString();
      let kC = "";
      const GC = Object.assign(Object.assign({}, sc), {
          width: wC.toString(),
          height: cC.toString(),
          top: gC,
          left: yC
        }),
        vC = (0, IC.S)().toLowerCase();
      zC && (kC = WF(vC) ? "_blank" : zC), SF(vC) && (FC = FC || "http://localhost", GC.scrollbars = "yes");
      const pC = Object.entries(GC).reduce(((CC, FC) => {
        let [zC, IC] = FC;
        return `${CC}${zC}=${IC},`
      }), "");
      if (bF(vC) && "_self" !== kC) return Yc(FC || "", kC), new jc(null);
      const nC = window.open(FC || "", kC, pC);
      RC(nC, CC, "popup-blocked");
      try {
        nC.focus()
      } catch (MC) {}
      return new jc(nC)
    }

    function Yc(CC, FC) {
      const zC = document.createElement("a");
      zC.href = CC, zC.target = FC;
      const IC = document.createEvent("MouseEvent");
      IC.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), zC.dispatchEvent(IC)
    }
    const rc = encodeURIComponent("fac");
    async function Ac(CC, FC, zC, cC, gC, yC) {
      RC(CC.config.authDomain, CC, "auth-domain-config-required"), RC(CC.config.apiKey, CC, "invalid-api-key");
      const kC = {
        apiKey: CC.config.apiKey,
        appName: CC.name,
        authType: zC,
        redirectUrl: cC,
        v: wC.f,
        eventId: gC
      };
      if (FC instanceof Oz) {
        FC.setDefaultLanguage(CC.languageCode), kC.providerId = FC.providerId || "", (0, IC.X)(FC.getCustomParameters()) || (kC.customParameters = JSON.stringify(FC.getCustomParameters()));
        for (const [CC, FC] of Object.entries(yC || {})) kC[CC] = FC
      }
      if (FC instanceof bz) {
        const CC = FC.getScopes().filter((CC => "" !== CC));
        CC.length > 0 && (kC.scopes = CC.join(","))
      }
      CC.tenantId && (kC.tid = CC.tenantId);
      const GC = kC;
      for (const IC of Object.keys(GC)) void 0 === GC[IC] && delete GC[IC];
      const vC = await CC._getAppCheckToken(),
        pC = vC ? `#${rc}=${encodeURIComponent(vC)}` : "";
      return `${oc(CC)}?${(0,IC.kb)(GC).slice(1)}${pC}`
    }

    function oc(CC) {
      let {
        config: FC
      } = CC;
      return FC.emulator ? uC(FC, "emulator/auth/handler") : `https://${FC.authDomain}/__/auth/handler`
    }
    const Cg = "webStorageSupport";
    const Fg = class {
      constructor() {
        this.eventManagers = {}, this.iframes = {}, this.originValidationPromises = {}, this._redirectPersistence = ww, this._completeRedirectFn = ac, this._overrideRedirectResult = Nc
      }
      async _openPopup(CC, FC, zC, IC) {
        var wC;
        bC(null === (wC = this.eventManagers[CC._key()]) || void 0 === wC ? void 0 : wC.manager, "_initialize() not called before _openPopup()");
        return Kc(CC, await Ac(CC, FC, zC, xC(), IC), kw())
      }
      async _openRedirect(CC, FC, zC, IC) {
        await this._originValidation(CC);
        return pw(await Ac(CC, FC, zC, xC(), IC)), new Promise((() => {}))
      }
      _initialize(CC) {
        const FC = CC._key();
        if (this.eventManagers[FC]) {
          const {
            manager: CC,
            promise: zC
          } = this.eventManagers[FC];
          return CC ? Promise.resolve(CC) : (bC(zC, "If manager is not set, promise should be"), zC)
        }
        const zC = this.initAndGetManager(CC);
        return this.eventManagers[FC] = {
          promise: zC
        }, zC.catch((() => {
          delete this.eventManagers[FC]
        })), zC
      }
      async initAndGetManager(CC) {
        const FC = await ec(CC),
          zC = new Rc(CC);
        return FC.register("authEvent", (FC => {
          RC(null === FC || void 0 === FC ? void 0 : FC.authEvent, CC, "invalid-auth-event");
          return {
            status: zC.onEvent(FC.authEvent) ? "ACK" : "ERROR"
          }
        }), gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER), this.eventManagers[CC._key()] = {
          manager: zC
        }, this.iframes[CC._key()] = FC, zC
      }
      _isIframeWebStorageSupported(CC, FC) {
        this.iframes[CC._key()].send(Cg, {
          type: Cg
        }, (zC => {
          var IC;
          const wC = null === (IC = null === zC || void 0 === zC ? void 0 : zC[0]) || void 0 === IC ? void 0 : IC[Cg];
          void 0 !== wC && FC(!!wC), PC(CC, "internal-error")
        }), gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)
      }
      _originValidation(CC) {
        const FC = CC._key();
        return this.originValidationPromises[FC] || (this.originValidationPromises[FC] = Dc(CC)), this.originValidationPromises[FC]
      }
      get _shouldInitProactively() {
        return xF() || PF() || OF()
      }
    };
    class zg {
      constructor(CC) {
        this.factorId = CC
      }
      _process(CC, FC, zC) {
        switch (FC.type) {
          case "enroll":
            return this._finalizeEnroll(CC, FC.credential, zC);
          case "signin":
            return this._finalizeSignIn(CC, FC.credential);
          default:
            return OC("unexpected MultiFactorSessionType")
        }
      }
    }
    class Ig extends zg {
      constructor(CC) {
        super("phone"), this.credential = CC
      }
      static _fromCredential(CC) {
        return new Ig(CC)
      }
      _finalizeEnroll(CC, FC, zC) {
        return sI(CC, {
          idToken: FC,
          displayName: zC,
          phoneVerificationInfo: this.credential._makeVerificationRequest()
        })
      }
      _finalizeSignIn(CC, FC) {
        return bw(CC, {
          mfaPendingCredential: FC,
          phoneVerificationInfo: this.credential._makeVerificationRequest()
        })
      }
    }
    class wg {
      constructor() {}
      static assertion(CC) {
        return Ig._fromCredential(CC)
      }
    }
    wg.FACTOR_ID = "phone";
    class cg {
      static assertionForEnrollment(CC, FC) {
        return gg._fromSecret(CC, FC)
      }
      static assertionForSignIn(CC, FC) {
        return gg._fromEnrollmentId(CC, FC)
      }
      static async generateSecret(CC) {
        const FC = CC;
        RC("undefined" !== typeof FC.auth, "internal-error");
        const zC = await (IC = FC.auth, wC = {
          idToken: FC.credential,
          totpEnrollmentInfo: {}
        }, BC(IC, "POST", "/v2/accounts/mfaEnrollment:start", TC(IC, wC)));
        var IC, wC;
        return yg._fromStartTotpMfaEnrollmentResponse(zC, FC.auth)
      }
    }
    cg.FACTOR_ID = "totp";
    class gg extends zg {
      constructor(CC, FC, zC) {
        super("totp"), this.otp = CC, this.enrollmentId = FC, this.secret = zC
      }
      static _fromSecret(CC, FC) {
        return new gg(FC, void 0, CC)
      }
      static _fromEnrollmentId(CC, FC) {
        return new gg(FC, CC)
      }
      async _finalizeEnroll(CC, FC, zC) {
        return RC("undefined" !== typeof this.secret, CC, "argument-error"), jI(CC, {
          idToken: FC,
          displayName: zC,
          totpVerificationInfo: this.secret._makeTotpVerificationInfo(this.otp)
        })
      }
      async _finalizeSignIn(CC, FC) {
        RC(void 0 !== this.enrollmentId && void 0 !== this.otp, CC, "argument-error");
        const zC = {
          verificationCode: this.otp
        };
        return xw(CC, {
          mfaPendingCredential: FC,
          mfaEnrollmentId: this.enrollmentId,
          totpVerificationInfo: zC
        })
      }
    }
    class yg {
      constructor(CC, FC, zC, IC, wC, cC, gC) {
        this.sessionInfo = cC, this.auth = gC, this.secretKey = CC, this.hashingAlgorithm = FC, this.codeLength = zC, this.codeIntervalSeconds = IC, this.enrollmentCompletionDeadline = wC
      }
      static _fromStartTotpMfaEnrollmentResponse(CC, FC) {
        return new yg(CC.totpSessionInfo.sharedSecretKey, CC.totpSessionInfo.hashingAlgorithm, CC.totpSessionInfo.verificationCodeLength, CC.totpSessionInfo.periodSec, new Date(CC.totpSessionInfo.finalizeEnrollmentTime).toUTCString(), CC.totpSessionInfo.sessionInfo, FC)
      }
      _makeTotpVerificationInfo(CC) {
        return {
          sessionInfo: this.sessionInfo,
          verificationCode: CC
        }
      }
      generateQrCodeUrl(CC, FC) {
        var zC;
        let IC = !1;
        return (kg(CC) || kg(FC)) && (IC = !0), IC && (kg(CC) && (CC = (null === (zC = this.auth.currentUser) || void 0 === zC ? void 0 : zC.email) || "unknownuser"), kg(FC) && (FC = this.auth.name)), `otpauth://totp/${FC}:${CC}?secret=${this.secretKey}&issuer=${FC}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`
      }
    }

    function kg(CC) {
      return "undefined" === typeof CC || 0 === (null === CC || void 0 === CC ? void 0 : CC.length)
    }
    var Gg = "@firebase/auth",
      vg = "0.23.2";
    class pg {
      constructor(CC) {
        this.auth = CC, this.internalListeners = new Map
      }
      getUid() {
        var CC;
        return this.assertAuthConfigured(), (null === (CC = this.auth.currentUser) || void 0 === CC ? void 0 : CC.uid) || null
      }
      async getToken(CC) {
        if (this.assertAuthConfigured(), await this.auth._initializationPromise, !this.auth.currentUser) return null;
        return {
          accessToken: await this.auth.currentUser.getIdToken(CC)
        }
      }
      addAuthTokenListener(CC) {
        if (this.assertAuthConfigured(), this.internalListeners.has(CC)) return;
        const FC = this.auth.onIdTokenChanged((FC => {
          CC((null === FC || void 0 === FC ? void 0 : FC.stsTokenManager.accessToken) || null)
        }));
        this.internalListeners.set(CC, FC), this.updateProactiveRefresh()
      }
      removeAuthTokenListener(CC) {
        this.assertAuthConfigured();
        const FC = this.internalListeners.get(CC);
        FC && (this.internalListeners.delete(CC), FC(), this.updateProactiveRefresh())
      }
      assertAuthConfigured() {
        RC(this.auth._initializationPromise, "dependent-sdk-initialized-before-auth")
      }
      updateProactiveRefresh() {
        this.internalListeners.size > 0 ? this.auth._startProactiveRefresh() : this.auth._stopProactiveRefresh()
      }
    }

    function ng(CC) {
      switch (CC) {
        case "Node":
          return "node";
        case "ReactNative":
          return "rn";
        case "Worker":
          return "webworker";
        case "Cordova":
          return "cordova";
        default:
          return
      }
    }
    const Mg = (0, IC.M)("authIdTokenMaxAge") || 300;
    let Ng = null;
    const ig = CC => async FC => {
      const zC = FC && await FC.getIdTokenResult(),
        IC = zC && ((new Date).getTime() - Date.parse(zC.issuedAtTime)) / 1e3;
      if (IC && IC > Mg) return;
      const wC = null === zC || void 0 === zC ? void 0 : zC.token;
      Ng !== wC && (Ng = wC, await fetch(CC, {
        method: wC ? "POST" : "DELETE",
        headers: wC ? {
          Authorization: `Bearer ${wC}`
        } : {}
      }))
    };

    function tg() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, wC.M)();
      const FC = (0, wC.v)(CC, "auth");
      if (FC.isInitialized()) return FC.getImmediate();
      const zC = jF(CC, {
          popupRedirectResolver: Fg,
          persistence: [Rw, zw, ww]
        }),
        cC = (0, IC.M)("authTokenSyncURL");
      if (cC) {
        const CC = ig(cC);
        qI(zC, CC, (() => CC(zC.currentUser))), uI(zC, (FC => CC(FC)))
      }
      const gC = (0, IC.I)("auth");
      return gC && YF(zC, `http://${gC}`), zC
    }
    var Jg;
    Jg = "Browser", (0, wC.x)(new yC.h("auth", ((CC, FC) => {
      let {
        options: zC
      } = FC;
      const IC = CC.getProvider("app").getImmediate(),
        wC = CC.getProvider("heartbeat"),
        cC = CC.getProvider("app-check-internal"),
        {
          apiKey: gC,
          authDomain: yC
        } = IC.options;
      RC(gC && !gC.includes(":"), "invalid-api-key", {
        appName: IC.name
      });
      const kC = {
          apiKey: gC,
          authDomain: yC,
          clientPlatform: Jg,
          apiHost: "identitytoolkit.googleapis.com",
          tokenApiHost: "securetoken.googleapis.com",
          apiScheme: "https",
          sdkClientVersion: EF(Jg)
        },
        GC = new lF(IC, wC, cC, kC);
      return KF(GC, zC), GC
    }), "PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((CC, FC, zC) => {
      CC.getProvider("auth-internal").initialize()
    }))), (0, wC.x)(new yC.h("auth-internal", (CC => (CC => new pg(CC))(eF(CC.getProvider("auth").getImmediate()))), "PRIVATE").setInstantiationMode("EXPLICIT")), (0, wC.X)(Gg, vg, ng(Jg)), (0, wC.X)(Gg, vg, "esm2017")
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);