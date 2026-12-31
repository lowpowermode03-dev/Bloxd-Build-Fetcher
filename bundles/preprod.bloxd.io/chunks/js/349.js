/*! For license information please see emduab.349.a87c80d1.chunk.js.LICENSE.txt */
export const id = 349;
export const ids = [349];
export const modules = {
  44900: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      ActionCodeOperation: () => AU,
      ActionCodeURL: () => Ra,
      AuthCredential: () => aa,
      AuthErrorCodes: () => bU,
      EmailAuthCredential: () => Ma,
      EmailAuthProvider: () => Pa,
      FacebookAuthProvider: () => za,
      FactorId: () => sU,
      GithubAuthProvider: () => ua,
      GoogleAuthProvider: () => Ba,
      OAuthCredential: () => Va,
      OAuthProvider: () => xa,
      OperationType: () => vU,
      PhoneAuthCredential: () => Wa,
      PhoneAuthProvider: () => mc,
      PhoneMultiFactorGenerator: () => Xd,
      ProviderId: () => hU,
      RecaptchaVerifier: () => ec,
      SAMLAuthProvider: () => Na,
      SignInMethod: () => DU,
      TotpMultiFactorGenerator: () => dd,
      TotpSecret: () => sd,
      TwitterAuthProvider: () => La,
      applyActionCode: () => sE,
      beforeAuthStateChanged: () => LE,
      browserLocalPersistence: () => Ec,
      browserPopupRedirectResolver: () => pd,
      browserSessionPersistence: () => Xc,
      checkActionCode: () => hE,
      confirmPasswordReset: () => HE,
      connectAuthEmulator: () => mp,
      createUserWithEmailAndPassword: () => vE,
      debugErrorMap: () => MU,
      deleteUser: () => eE,
      fetchSignInMethodsForEmail: () => bE,
      getAdditionalUserInfo: () => BE,
      getAuth: () => bd,
      getIdToken: () => mU,
      getIdTokenResult: () => wU,
      getMultiFactorResolver: () => JE,
      getRedirectResult: () => qX,
      inMemoryPersistence: () => Vp,
      indexedDBLocalPersistence: () => Fc,
      initializeAuth: () => op,
      initializeRecaptchaConfig: () => YE,
      isSignInWithEmailLink: () => ME,
      linkWithCredential: () => wa,
      linkWithPhoneNumber: () => yc,
      linkWithPopup: () => HX,
      linkWithRedirect: () => fX,
      multiFactor: () => wE,
      onAuthStateChanged: () => GE,
      onIdTokenChanged: () => NE,
      parseActionCodeURL: () => Fa,
      prodErrorMap: () => KU,
      reauthenticateWithCredential: () => Oa,
      reauthenticateWithPhoneNumber: () => kc,
      reauthenticateWithPopup: () => dX,
      reauthenticateWithRedirect: () => rX,
      reload: () => Hp,
      sendEmailVerification: () => CE,
      sendPasswordResetEmail: () => dE,
      sendSignInLinkToEmail: () => nE,
      setPersistence: () => uE,
      signInAnonymously: () => ja,
      signInWithCredential: () => ma,
      signInWithCustomToken: () => pE,
      signInWithEmailAndPassword: () => AE,
      signInWithEmailLink: () => KE,
      signInWithPhoneNumber: () => Jc,
      signInWithPopup: () => XX,
      signInWithRedirect: () => bX,
      signOut: () => jE,
      unlink: () => Ja,
      updateCurrentUser: () => iE,
      updateEmail: () => WE,
      updatePassword: () => qE,
      updatePhoneNumber: () => gc,
      updateProfile: () => fE,
      useDeviceLanguage: () => SE,
      verifyBeforeUpdateEmail: () => rE,
      verifyPasswordResetCode: () => DE
    });
    var EU = aU(44879),
      cU = aU(44868);

    function XU(UU, pU) {
      var aU = {};
      for (var EU in UU) Object.prototype.hasOwnProperty.call(UU, EU) && pU.indexOf(EU) < 0 && (aU[EU] = UU[EU]);
      if (null != UU && "function" === typeof Object.getOwnPropertySymbols) {
        var cU = 0;
        for (EU = Object.getOwnPropertySymbols(UU); cU < EU.length; cU++) pU.indexOf(EU[cU]) < 0 && Object.prototype.propertyIsEnumerable.call(UU, EU[cU]) && (aU[EU[cU]] = UU[EU[cU]])
      }
      return aU
    }
    Object.create;
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var dU = aU(44887),
      HU = aU(44877);
    const sU = {
        PHONE: "phone",
        TOTP: "totp"
      },
      hU = {
        FACEBOOK: "facebook.com",
        GITHUB: "github.com",
        GOOGLE: "google.com",
        PASSWORD: "password",
        PHONE: "phone",
        TWITTER: "twitter.com"
      },
      DU = {
        EMAIL_LINK: "emailLink",
        EMAIL_PASSWORD: "password",
        FACEBOOK: "facebook.com",
        GITHUB: "github.com",
        GOOGLE: "google.com",
        PHONE: "phone",
        TWITTER: "twitter.com"
      },
      vU = {
        LINK: "link",
        REAUTHENTICATE: "reauthenticate",
        SIGN_IN: "signIn"
      },
      AU = {
        EMAIL_SIGNIN: "EMAIL_SIGNIN",
        PASSWORD_RESET: "PASSWORD_RESET",
        RECOVER_EMAIL: "RECOVER_EMAIL",
        REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
        VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
        VERIFY_EMAIL: "VERIFY_EMAIL"
      };

    function nU() {
      return {
        "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
      }
    }
    const MU = function() {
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
      KU = nU,
      VU = new EU.e("auth", "Firebase", {
        "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
      }),
      bU = {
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
      CU = new dU.f("@firebase/auth");

    function rU(UU) {
      if (CU.logLevel <= dU.e.WARN) {
        for (var pU = arguments.length, aU = new Array(pU > 1 ? pU - 1 : 0), EU = 1; EU < pU; EU++) aU[EU - 1] = arguments[EU];
        CU.warn(`Auth (${cU.f}): ${UU}`, ...aU)
      }
    }

    function TU(UU) {
      if (CU.logLevel <= dU.e.ERROR) {
        for (var pU = arguments.length, aU = new Array(pU > 1 ? pU - 1 : 0), EU = 1; EU < pU; EU++) aU[EU - 1] = arguments[EU];
        CU.error(`Auth (${cU.f}): ${UU}`, ...aU)
      }
    }

    function fU(UU) {
      for (var pU = arguments.length, aU = new Array(pU > 1 ? pU - 1 : 0), EU = 1; EU < pU; EU++) aU[EU - 1] = arguments[EU];
      throw RU(UU, ...aU)
    }

    function WU(UU) {
      for (var pU = arguments.length, aU = new Array(pU > 1 ? pU - 1 : 0), EU = 1; EU < pU; EU++) aU[EU - 1] = arguments[EU];
      return RU(UU, ...aU)
    }

    function qU(UU, pU, aU) {
      const cU = Object.assign(Object.assign({}, KU()), {
        [pU]: aU
      });
      return new EU.e("auth", "Firebase", cU).create(pU, {
        appName: UU.name
      })
    }

    function lU(UU, pU, aU) {
      if (!(pU instanceof aU)) throw aU.name !== pU.constructor.name && fU(UU, "argument-error"), qU(UU, "argument-error", `Type of ${pU.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
    }

    function RU(UU) {
      for (var pU = arguments.length, aU = new Array(pU > 1 ? pU - 1 : 0), EU = 1; EU < pU; EU++) aU[EU - 1] = arguments[EU];
      if ("string" !== typeof UU) {
        const pU = aU[0],
          EU = [...aU.slice(1)];
        return EU[0] && (EU[0].appName = UU.name), UU._errorFactory.create(pU, ...EU)
      }
      return VU.create(UU, ...aU)
    }

    function FU(UU, pU) {
      if (!UU) {
        for (var aU = arguments.length, EU = new Array(aU > 2 ? aU - 2 : 0), cU = 2; cU < aU; cU++) EU[cU - 2] = arguments[cU];
        throw RU(pU, ...EU)
      }
    }

    function PU(UU) {
      const pU = "INTERNAL ASSERTION FAILED: " + UU;
      throw TU(pU), new Error(pU)
    }

    function IU(UU, pU) {
      UU || PU(pU)
    }

    function ZU() {
      var UU;
      return "undefined" !== typeof self && (null === (UU = self.location) || void 0 === UU ? void 0 : UU.href) || ""
    }

    function xU() {
      return "http:" === zU() || "https:" === zU()
    }

    function zU() {
      var UU;
      return "undefined" !== typeof self && (null === (UU = self.location) || void 0 === UU ? void 0 : UU.protocol) || null
    }

    function BU() {
      if ("undefined" === typeof navigator) return null;
      const UU = navigator;
      return UU.languages && UU.languages[0] || UU.language || null
    }
    class uU {
      constructor(UU, pU) {
        this.shortDelay = UU, this.longDelay = pU, IU(pU > UU, "Short delay should be less than long delay!"), this.isMobile = (0, EU.V)() || (0, EU.X)()
      }
      get() {
        return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (xU() || (0, EU.N)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
      }
    }

    function YU(UU, pU) {
      IU(UU.emulator, "Emulator should always be set here");
      const {
        url: aU
      } = UU.emulator;
      return pU ? `${aU}${pU.startsWith("/")?pU.slice(1):pU}` : aU
    }
    class NU {
      static initialize(UU, pU, aU) {
        this.fetchImpl = UU, pU && (this.headersImpl = pU), aU && (this.responseImpl = aU)
      }
      static fetch() {
        return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void PU("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
      }
      static headers() {
        return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void PU("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
      }
      static response() {
        return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void PU("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
      }
    }
    const LU = {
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
      GU = new uU(3e4, 6e4);

    function SU(UU, pU) {
      return UU.tenantId && !pU.tenantId ? Object.assign(Object.assign({}, pU), {
        tenantId: UU.tenantId
      }) : pU
    }
    async function iU(UU, pU, aU, cU) {
      return jU(UU, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
        let XU = {},
          dU = {};
        cU && ("GET" === pU ? dU = cU : XU = {
          body: JSON.stringify(cU)
        });
        const HU = (0, EU.bb)(Object.assign({
            key: UU.config.apiKey
          }, dU)).slice(1),
          sU = await UU._getAdditionalHeaders();
        return sU["Content-Type"] = "application/json", UU.languageCode && (sU["X-Firebase-Locale"] = UU.languageCode), NU.fetch()(QU(UU, UU.config.apiHost, aU, HU), Object.assign({
          method: pU,
          headers: sU,
          referrerPolicy: "no-referrer"
        }, XU))
      }))
    }
    async function jU(UU, pU, aU) {
      UU._canInitEmulator = !1;
      const cU = Object.assign(Object.assign({}, LU), pU);
      try {
        const pU = new tU(UU),
          EU = await Promise.race([aU(), pU.promise]);
        pU.clearNetworkTimeout();
        const XU = await EU.json();
        if ("needConfirmation" in XU) throw JU(UU, "account-exists-with-different-credential", XU);
        if (EU.ok && !("errorMessage" in XU)) return XU;
        {
          const pU = EU.ok ? XU.errorMessage : XU.error.message,
            [aU, dU] = pU.split(" : ");
          if ("FEDERATED_USER_ID_ALREADY_LINKED" === aU) throw JU(UU, "credential-already-in-use", XU);
          if ("EMAIL_EXISTS" === aU) throw JU(UU, "email-already-in-use", XU);
          if ("USER_DISABLED" === aU) throw JU(UU, "user-disabled", XU);
          const HU = cU[aU] || aU.toLowerCase().replace(/[_\s]+/g, "-");
          if (dU) throw qU(UU, HU, dU);
          fU(UU, HU)
        }
      } catch (XU) {
        if (XU instanceof EU.g) throw XU;
        fU(UU, "network-request-failed", {
          message: String(XU)
        })
      }
    }
    async function eU(UU, pU, aU, EU) {
      let cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const XU = await iU(UU, pU, aU, EU, cU);
      return "mfaPendingCredential" in XU && fU(UU, "multi-factor-auth-required", {
        _serverResponse: XU
      }), XU
    }

    function QU(UU, pU, aU, EU) {
      const cU = `${pU}${aU}?${EU}`;
      return UU.config.emulator ? YU(UU.config, cU) : `${UU.config.apiScheme}://${cU}`
    }
    class tU {
      constructor(UU) {
        this.auth = UU, this.timer = null, this.promise = new Promise(((UU, pU) => {
          this.timer = setTimeout((() => pU(WU(this.auth, "network-request-failed"))), GU.get())
        }))
      }
      clearNetworkTimeout() {
        clearTimeout(this.timer)
      }
    }

    function JU(UU, pU, aU) {
      const EU = {
        appName: UU.name
      };
      aU.email && (EU.email = aU.email), aU.phoneNumber && (EU.phoneNumber = aU.phoneNumber);
      const cU = WU(UU, pU, EU);
      return cU.customData._tokenResponse = aU, cU
    }
    async function yU(UU, pU) {
      return iU(UU, "POST", "/v1/accounts:delete", pU)
    }
    async function kU(UU, pU) {
      return iU(UU, "POST", "/v1/accounts:update", pU)
    }
    async function oU(UU, pU) {
      return iU(UU, "POST", "/v1/accounts:lookup", pU)
    }

    function gU(UU) {
      if (UU) try {
        const pU = new Date(Number(UU));
        if (!isNaN(pU.getTime())) return pU.toUTCString()
      } catch (pU) {}
    }

    function mU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      return (0, EU.F)(UU).getIdToken(pU)
    }
    async function wU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const aU = (0, EU.F)(UU),
        cU = await aU.getIdToken(pU),
        XU = Up(cU);
      FU(XU && XU.exp && XU.auth_time && XU.iat, aU.auth, "internal-error");
      const dU = "object" === typeof XU.firebase ? XU.firebase : void 0,
        HU = null === dU || void 0 === dU ? void 0 : dU.sign_in_provider;
      return {
        claims: XU,
        token: cU,
        authTime: gU(OU(XU.auth_time)),
        issuedAtTime: gU(OU(XU.iat)),
        expirationTime: gU(OU(XU.exp)),
        signInProvider: HU || null,
        signInSecondFactor: (null === dU || void 0 === dU ? void 0 : dU.sign_in_second_factor) || null
      }
    }

    function OU(UU) {
      return 1e3 * Number(UU)
    }

    function Up(UU) {
      const [pU, aU, cU] = UU.split(".");
      if (void 0 === pU || void 0 === aU || void 0 === cU) return TU("JWT malformed, contained fewer than 3 sections"), null;
      try {
        const UU = (0, EU.l)(aU);
        return UU ? JSON.parse(UU) : (TU("Failed to decode base64 JWT payload"), null)
      } catch (XU) {
        return TU("Caught error parsing JWT payload as JSON", null === XU || void 0 === XU ? void 0 : XU.toString()), null
      }
    }

    function pp(UU) {
      const pU = Up(UU);
      return FU(pU, "internal-error"), FU("undefined" !== typeof pU.exp, "internal-error"), FU("undefined" !== typeof pU.iat, "internal-error"), Number(pU.exp) - Number(pU.iat)
    }
    async function ap(UU, pU) {
      if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return pU;
      try {
        return await pU
      } catch (aU) {
        throw aU instanceof EU.g && Ep(aU) && UU.auth.currentUser === UU && await UU.auth.signOut(), aU
      }
    }

    function Ep(UU) {
      let {
        code: pU
      } = UU;
      return "auth/user-disabled" === pU || "auth/user-token-expired" === pU
    }
    class cp {
      constructor(UU) {
        this.user = UU, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
      }
      _start() {
        this.isRunning || (this.isRunning = !0, this.schedule())
      }
      _stop() {
        this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
      }
      getInterval(UU) {
        var pU;
        if (UU) {
          const UU = this.errorBackoff;
          return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), UU
        } {
          this.errorBackoff = 3e4;
          const UU = (null !== (pU = this.user.stsTokenManager.expirationTime) && void 0 !== pU ? pU : 0) - Date.now() - 3e5;
          return Math.max(0, UU)
        }
      }
      schedule() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.isRunning) return;
        const pU = this.getInterval(UU);
        this.timerId = setTimeout((async () => {
          await this.iteration()
        }), pU)
      }
      async iteration() {
        try {
          await this.user.getIdToken(!0)
        } catch (UU) {
          return void("auth/network-request-failed" === (null === UU || void 0 === UU ? void 0 : UU.code) && this.schedule(!0))
        }
        this.schedule()
      }
    }
    class Xp {
      constructor(UU, pU) {
        this.createdAt = UU, this.lastLoginAt = pU, this._initializeTime()
      }
      _initializeTime() {
        this.lastSignInTime = gU(this.lastLoginAt), this.creationTime = gU(this.createdAt)
      }
      _copy(UU) {
        this.createdAt = UU.createdAt, this.lastLoginAt = UU.lastLoginAt, this._initializeTime()
      }
      toJSON() {
        return {
          createdAt: this.createdAt,
          lastLoginAt: this.lastLoginAt
        }
      }
    }
    async function dp(UU) {
      var pU;
      const aU = UU.auth,
        EU = await UU.getIdToken(),
        cU = await ap(UU, oU(aU, {
          idToken: EU
        }));
      FU(null === cU || void 0 === cU ? void 0 : cU.users.length, aU, "internal-error");
      const dU = cU.users[0];
      UU._notifyReloadListener(dU);
      const HU = (null === (pU = dU.providerUserInfo) || void 0 === pU ? void 0 : pU.length) ? dU.providerUserInfo.map((UU => {
        var {
          providerId: pU
        } = UU, aU = XU(UU, ["providerId"]);
        return {
          providerId: pU,
          uid: aU.rawId || "",
          displayName: aU.displayName || null,
          email: aU.email || null,
          phoneNumber: aU.phoneNumber || null,
          photoURL: aU.photoUrl || null
        }
      })) : [];
      const sU = sp(UU.providerData, HU),
        hU = UU.isAnonymous,
        DU = !(UU.email && dU.passwordHash) && !(null === sU || void 0 === sU ? void 0 : sU.length),
        vU = !!hU && DU,
        AU = {
          uid: dU.localId,
          displayName: dU.displayName || null,
          photoURL: dU.photoUrl || null,
          email: dU.email || null,
          emailVerified: dU.emailVerified || !1,
          phoneNumber: dU.phoneNumber || null,
          tenantId: dU.tenantId || null,
          providerData: sU,
          metadata: new Xp(dU.createdAt, dU.lastLoginAt),
          isAnonymous: vU
        };
      Object.assign(UU, AU)
    }
    async function Hp(UU) {
      const pU = (0, EU.F)(UU);
      await dp(pU), await pU.auth._persistUserIfCurrent(pU), pU.auth._notifyListenersIfCurrent(pU)
    }

    function sp(UU, pU) {
      return [...UU.filter((UU => !pU.some((pU => pU.providerId === UU.providerId)))), ...pU]
    }
    async function hp(UU, pU) {
      const aU = await jU(UU, {}, (async () => {
        const aU = (0, EU.bb)({
            grant_type: "refresh_token",
            refresh_token: pU
          }).slice(1),
          {
            tokenApiHost: cU,
            apiKey: XU
          } = UU.config,
          dU = QU(UU, cU, "/v1/token", `key=${XU}`),
          HU = await UU._getAdditionalHeaders();
        return HU["Content-Type"] = "application/x-www-form-urlencoded", NU.fetch()(dU, {
          method: "POST",
          headers: HU,
          body: aU
        })
      }));
      return {
        accessToken: aU.access_token,
        expiresIn: aU.expires_in,
        refreshToken: aU.refresh_token
      }
    }
    class Dp {
      constructor() {
        this.refreshToken = null, this.accessToken = null, this.expirationTime = null
      }
      get isExpired() {
        return !this.expirationTime || Date.now() > this.expirationTime - 3e4
      }
      updateFromServerResponse(UU) {
        FU(UU.idToken, "internal-error"), FU("undefined" !== typeof UU.idToken, "internal-error"), FU("undefined" !== typeof UU.refreshToken, "internal-error");
        const pU = "expiresIn" in UU && "undefined" !== typeof UU.expiresIn ? Number(UU.expiresIn) : pp(UU.idToken);
        this.updateTokensAndExpiration(UU.idToken, UU.refreshToken, pU)
      }
      async getToken(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return FU(!this.accessToken || this.refreshToken, UU, "user-token-expired"), pU || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(UU, this.refreshToken), this.accessToken) : null : this.accessToken
      }
      clearRefreshToken() {
        this.refreshToken = null
      }
      async refresh(UU, pU) {
        const {
          accessToken: aU,
          refreshToken: EU,
          expiresIn: cU
        } = await hp(UU, pU);
        this.updateTokensAndExpiration(aU, EU, Number(cU))
      }
      updateTokensAndExpiration(UU, pU, aU) {
        this.refreshToken = pU || null, this.accessToken = UU || null, this.expirationTime = Date.now() + 1e3 * aU
      }
      static fromJSON(UU, pU) {
        const {
          refreshToken: aU,
          accessToken: EU,
          expirationTime: cU
        } = pU, XU = new Dp;
        return aU && (FU("string" === typeof aU, "internal-error", {
          appName: UU
        }), XU.refreshToken = aU), EU && (FU("string" === typeof EU, "internal-error", {
          appName: UU
        }), XU.accessToken = EU), cU && (FU("number" === typeof cU, "internal-error", {
          appName: UU
        }), XU.expirationTime = cU), XU
      }
      toJSON() {
        return {
          refreshToken: this.refreshToken,
          accessToken: this.accessToken,
          expirationTime: this.expirationTime
        }
      }
      _assign(UU) {
        this.accessToken = UU.accessToken, this.refreshToken = UU.refreshToken, this.expirationTime = UU.expirationTime
      }
      _clone() {
        return Object.assign(new Dp, this.toJSON())
      }
      _performRefresh() {
        return PU("not implemented")
      }
    }

    function vp(UU, pU) {
      FU("string" === typeof UU || "undefined" === typeof UU, "internal-error", {
        appName: pU
      })
    }
    class Ap {
      constructor(UU) {
        var {
          uid: pU,
          auth: aU,
          stsTokenManager: EU
        } = UU, cU = XU(UU, ["uid", "auth", "stsTokenManager"]);
        this.providerId = "firebase", this.proactiveRefresh = new cp(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = pU, this.auth = aU, this.stsTokenManager = EU, this.accessToken = EU.accessToken, this.displayName = cU.displayName || null, this.email = cU.email || null, this.emailVerified = cU.emailVerified || !1, this.phoneNumber = cU.phoneNumber || null, this.photoURL = cU.photoURL || null, this.isAnonymous = cU.isAnonymous || !1, this.tenantId = cU.tenantId || null, this.providerData = cU.providerData ? [...cU.providerData] : [], this.metadata = new Xp(cU.createdAt || void 0, cU.lastLoginAt || void 0)
      }
      async getIdToken(UU) {
        const pU = await ap(this, this.stsTokenManager.getToken(this.auth, UU));
        return FU(pU, this.auth, "internal-error"), this.accessToken !== pU && (this.accessToken = pU, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), pU
      }
      getIdTokenResult(UU) {
        return wU(this, UU)
      }
      reload() {
        return Hp(this)
      }
      _assign(UU) {
        this !== UU && (FU(this.uid === UU.uid, this.auth, "internal-error"), this.displayName = UU.displayName, this.photoURL = UU.photoURL, this.email = UU.email, this.emailVerified = UU.emailVerified, this.phoneNumber = UU.phoneNumber, this.isAnonymous = UU.isAnonymous, this.tenantId = UU.tenantId, this.providerData = UU.providerData.map((UU => Object.assign({}, UU))), this.metadata._copy(UU.metadata), this.stsTokenManager._assign(UU.stsTokenManager))
      }
      _clone(UU) {
        const pU = new Ap(Object.assign(Object.assign({}, this), {
          auth: UU,
          stsTokenManager: this.stsTokenManager._clone()
        }));
        return pU.metadata._copy(this.metadata), pU
      }
      _onReload(UU) {
        FU(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = UU, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
      }
      _notifyReloadListener(UU) {
        this.reloadListener ? this.reloadListener(UU) : this.reloadUserInfo = UU
      }
      _startProactiveRefresh() {
        this.proactiveRefresh._start()
      }
      _stopProactiveRefresh() {
        this.proactiveRefresh._stop()
      }
      async _updateTokensIfNecessary(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          aU = !1;
        UU.idToken && UU.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(UU), aU = !0), pU && await dp(this), await this.auth._persistUserIfCurrent(this), aU && this.auth._notifyListenersIfCurrent(this)
      }
      async delete() {
        const UU = await this.getIdToken();
        return await ap(this, yU(this.auth, {
          idToken: UU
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
          providerData: this.providerData.map((UU => Object.assign({}, UU))),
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
      static _fromJSON(UU, pU) {
        var aU, EU, cU, XU, dU, HU, sU, hU;
        const DU = null !== (aU = pU.displayName) && void 0 !== aU ? aU : void 0,
          vU = null !== (EU = pU.email) && void 0 !== EU ? EU : void 0,
          AU = null !== (cU = pU.phoneNumber) && void 0 !== cU ? cU : void 0,
          nU = null !== (XU = pU.photoURL) && void 0 !== XU ? XU : void 0,
          MU = null !== (dU = pU.tenantId) && void 0 !== dU ? dU : void 0,
          KU = null !== (HU = pU._redirectEventId) && void 0 !== HU ? HU : void 0,
          VU = null !== (sU = pU.createdAt) && void 0 !== sU ? sU : void 0,
          bU = null !== (hU = pU.lastLoginAt) && void 0 !== hU ? hU : void 0,
          {
            uid: CU,
            emailVerified: rU,
            isAnonymous: TU,
            providerData: fU,
            stsTokenManager: WU
          } = pU;
        FU(CU && WU, UU, "internal-error");
        const qU = Dp.fromJSON(this.name, WU);
        FU("string" === typeof CU, UU, "internal-error"), vp(DU, UU.name), vp(vU, UU.name), FU("boolean" === typeof rU, UU, "internal-error"), FU("boolean" === typeof TU, UU, "internal-error"), vp(AU, UU.name), vp(nU, UU.name), vp(MU, UU.name), vp(KU, UU.name), vp(VU, UU.name), vp(bU, UU.name);
        const lU = new Ap({
          uid: CU,
          auth: UU,
          email: vU,
          emailVerified: rU,
          displayName: DU,
          isAnonymous: TU,
          photoURL: nU,
          phoneNumber: AU,
          tenantId: MU,
          stsTokenManager: qU,
          createdAt: VU,
          lastLoginAt: bU
        });
        return fU && Array.isArray(fU) && (lU.providerData = fU.map((UU => Object.assign({}, UU)))), KU && (lU._redirectEventId = KU), lU
      }
      static async _fromIdTokenResponse(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const EU = new Dp;
        EU.updateFromServerResponse(pU);
        const cU = new Ap({
          uid: pU.localId,
          auth: UU,
          stsTokenManager: EU,
          isAnonymous: aU
        });
        return await dp(cU), cU
      }
    }
    const np = new Map;

    function Mp(UU) {
      IU(UU instanceof Function, "Expected a class definition");
      let pU = np.get(UU);
      return pU ? (IU(pU instanceof UU, "Instance stored in cache mismatched with class"), pU) : (pU = new UU, np.set(UU, pU), pU)
    }
    class Kp {
      constructor() {
        this.type = "NONE", this.storage = {}
      }
      async _isAvailable() {
        return !0
      }
      async _set(UU, pU) {
        this.storage[UU] = pU
      }
      async _get(UU) {
        const pU = this.storage[UU];
        return void 0 === pU ? null : pU
      }
      async _remove(UU) {
        delete this.storage[UU]
      }
      _addListener(UU, pU) {}
      _removeListener(UU, pU) {}
    }
    Kp.type = "NONE";
    const Vp = Kp;

    function bp(UU, pU, aU) {
      return `firebase:${UU}:${pU}:${aU}`
    }
    class Cp {
      constructor(UU, pU, aU) {
        this.persistence = UU, this.auth = pU, this.userKey = aU;
        const {
          config: EU,
          name: cU
        } = this.auth;
        this.fullUserKey = bp(this.userKey, EU.apiKey, cU), this.fullPersistenceKey = bp("persistence", EU.apiKey, cU), this.boundEventHandler = pU._onStorageEvent.bind(pU), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
      }
      setCurrentUser(UU) {
        return this.persistence._set(this.fullUserKey, UU.toJSON())
      }
      async getCurrentUser() {
        const UU = await this.persistence._get(this.fullUserKey);
        return UU ? Ap._fromJSON(this.auth, UU) : null
      }
      removeCurrentUser() {
        return this.persistence._remove(this.fullUserKey)
      }
      savePersistenceForRedirect() {
        return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
      }
      async setPersistence(UU) {
        if (this.persistence === UU) return;
        const pU = await this.getCurrentUser();
        return await this.removeCurrentUser(), this.persistence = UU, pU ? this.setCurrentUser(pU) : void 0
      }
      delete() {
        this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
      }
      static async create(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
        if (!pU.length) return new Cp(Mp(Vp), UU, aU);
        const EU = (await Promise.all(pU.map((async UU => {
          if (await UU._isAvailable()) return UU
        })))).filter((UU => UU));
        let cU = EU[0] || Mp(Vp);
        const XU = bp(aU, UU.config.apiKey, UU.name);
        let dU = null;
        for (const hU of pU) try {
          const pU = await hU._get(XU);
          if (pU) {
            const aU = Ap._fromJSON(UU, pU);
            hU !== cU && (dU = aU), cU = hU;
            break
          }
        } catch (sU) {}
        const HU = EU.filter((UU => UU._shouldAllowMigration));
        return cU._shouldAllowMigration && HU.length ? (cU = HU[0], dU && await cU._set(XU, dU.toJSON()), await Promise.all(pU.map((async UU => {
          if (UU !== cU) try {
            await UU._remove(XU)
          } catch (sU) {}
        }))), new Cp(cU, UU, aU)) : new Cp(cU, UU, aU)
      }
    }

    function rp(UU) {
      const pU = UU.toLowerCase();
      if (pU.includes("opera/") || pU.includes("opr/") || pU.includes("opios/")) return "Opera";
      if (qp(pU)) return "IEMobile";
      if (pU.includes("msie") || pU.includes("trident/")) return "IE";
      if (pU.includes("edge/")) return "Edge";
      if (Tp(pU)) return "Firefox";
      if (pU.includes("silk/")) return "Silk";
      if (Rp(pU)) return "Blackberry";
      if (Fp(pU)) return "Webos";
      if (fp(pU)) return "Safari";
      if ((pU.includes("chrome/") || Wp(pU)) && !pU.includes("edge/")) return "Chrome";
      if (lp(pU)) return "Android";
      {
        const pU = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
          aU = UU.match(pU);
        if (2 === (null === aU || void 0 === aU ? void 0 : aU.length)) return aU[1]
      }
      return "Other"
    }

    function Tp() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, EU.J)();
      return /firefox\//i.test(UU)
    }

    function fp() {
      const UU = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, EU.J)()).toLowerCase();
      return UU.includes("safari/") && !UU.includes("chrome/") && !UU.includes("crios/") && !UU.includes("android")
    }

    function Wp() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, EU.J)();
      return /crios\//i.test(UU)
    }

    function qp() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, EU.J)();
      return /iemobile/i.test(UU)
    }

    function lp() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, EU.J)();
      return /android/i.test(UU)
    }

    function Rp() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, EU.J)();
      return /blackberry/i.test(UU)
    }

    function Fp() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, EU.J)();
      return /webos/i.test(UU)
    }

    function Pp() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, EU.J)();
      return /iphone|ipad|ipod/i.test(UU) || /macintosh/i.test(UU) && /mobile/i.test(UU)
    }

    function Ip() {
      var UU;
      return Pp(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, EU.J)()) && !!(null === (UU = window.navigator) || void 0 === UU ? void 0 : UU.standalone)
    }

    function Zp() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, EU.J)();
      return Pp(UU) || lp(UU) || Fp(UU) || Rp(UU) || /windows phone/i.test(UU) || qp(UU)
    }

    function xp() {
      try {
        return !(!window || window === window.top)
      } catch (UU) {
        return !1
      }
    }

    function zp(UU) {
      let pU, aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      switch (UU) {
        case "Browser":
          pU = rp((0, EU.J)());
          break;
        case "Worker":
          pU = `${rp((0,EU.J)())}-${UU}`;
          break;
        default:
          pU = UU
      }
      const XU = aU.length ? aU.join(",") : "FirebaseCore-web";
      return `${pU}/JsCore/${cU.f}/${XU}`
    }
    async function Bp(UU) {
      return (await iU(UU, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
    }
    async function Yp(UU, pU) {
      return iU(UU, "GET", "/v2/recaptchaConfig", SU(UU, pU))
    }

    function Np(UU) {
      return void 0 !== UU && void 0 !== UU.getResponse
    }

    function Lp(UU) {
      return void 0 !== UU && void 0 !== UU.enterprise
    }
    class Gp {
      constructor(UU) {
        if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === UU.recaptchaKey) throw new Error("recaptchaKey undefined");
        this.siteKey = UU.recaptchaKey.split("/")[3], this.emailPasswordEnabled = UU.recaptchaEnforcementState.some((UU => "EMAIL_PASSWORD_PROVIDER" === UU.provider && "OFF" !== UU.enforcementState))
      }
    }

    function Sp() {
      var UU, pU;
      return null !== (pU = null === (UU = document.getElementsByTagName("head")) || void 0 === UU ? void 0 : UU[0]) && void 0 !== pU ? pU : document
    }

    function ip(UU) {
      return new Promise(((pU, aU) => {
        const EU = document.createElement("script");
        EU.setAttribute("src", UU), EU.onload = pU, EU.onerror = UU => {
          const pU = WU("internal-error");
          pU.customData = UU, aU(pU)
        }, EU.type = "text/javascript", EU.charset = "UTF-8", Sp().appendChild(EU)
      }))
    }

    function jp(UU) {
      return `__${UU}${Math.floor(1e6*Math.random())}`
    }
    class ep {
      constructor(UU) {
        this.type = "recaptcha-enterprise", this.auth = yp(UU)
      }
      async verify() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
          pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        async function aU(UU) {
          if (!pU) {
            if (null == UU.tenantId && null != UU._agentRecaptchaConfig) return UU._agentRecaptchaConfig.siteKey;
            if (null != UU.tenantId && void 0 !== UU._tenantRecaptchaConfigs[UU.tenantId]) return UU._tenantRecaptchaConfigs[UU.tenantId].siteKey
          }
          return new Promise((async (pU, aU) => {
            Yp(UU, {
              clientType: "CLIENT_TYPE_WEB",
              version: "RECAPTCHA_ENTERPRISE"
            }).then((EU => {
              if (void 0 !== EU.recaptchaKey) {
                const aU = new Gp(EU);
                return null == UU.tenantId ? UU._agentRecaptchaConfig = aU : UU._tenantRecaptchaConfigs[UU.tenantId] = aU, pU(aU.siteKey)
              }
              aU(new Error("recaptcha Enterprise site key undefined"))
            })).catch((UU => {
              aU(UU)
            }))
          }))
        }

        function EU(pU, aU, EU) {
          const cU = window.grecaptcha;
          Lp(cU) ? cU.enterprise.ready((() => {
            cU.enterprise.execute(pU, {
              action: UU
            }).then((UU => {
              aU(UU)
            })).catch((() => {
              aU("NO_RECAPTCHA")
            }))
          })) : EU(Error("No reCAPTCHA enterprise script loaded."))
        }
        return new Promise(((UU, cU) => {
          aU(this.auth).then((aU => {
            if (!pU && Lp(window.grecaptcha)) EU(aU, UU, cU);
            else {
              if ("undefined" === typeof window) return void cU(new Error("RecaptchaVerifier is only supported in browser"));
              ip("https://www.google.com/recaptcha/enterprise.js?render=" + aU).then((() => {
                EU(aU, UU, cU)
              })).catch((UU => {
                cU(UU)
              }))
            }
          })).catch((UU => {
            cU(UU)
          }))
        }))
      }
    }
    async function Qp(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const cU = new ep(UU);
      let XU;
      try {
        XU = await cU.verify(aU)
      } catch (HU) {
        XU = await cU.verify(aU, !0)
      }
      const dU = Object.assign({}, pU);
      return EU ? Object.assign(dU, {
        captchaResp: XU
      }) : Object.assign(dU, {
        captchaResponse: XU
      }), Object.assign(dU, {
        clientType: "CLIENT_TYPE_WEB"
      }), Object.assign(dU, {
        recaptchaVersion: "RECAPTCHA_ENTERPRISE"
      }), dU
    }
    class tp {
      constructor(UU) {
        this.auth = UU, this.queue = []
      }
      pushCallback(UU, pU) {
        const aU = pU => new Promise(((aU, EU) => {
          try {
            aU(UU(pU))
          } catch (cU) {
            EU(cU)
          }
        }));
        aU.onAbort = pU, this.queue.push(aU);
        const EU = this.queue.length - 1;
        return () => {
          this.queue[EU] = () => Promise.resolve()
        }
      }
      async runMiddleware(UU) {
        if (this.auth.currentUser === UU) return;
        const pU = [];
        try {
          for (const aU of this.queue) await aU(UU), aU.onAbort && pU.push(aU.onAbort)
        } catch (aU) {
          pU.reverse();
          for (const UU of pU) try {
            UU()
          } catch (EU) {}
          throw this.auth._errorFactory.create("login-blocked", {
            originalMessage: null === aU || void 0 === aU ? void 0 : aU.message
          })
        }
      }
    }
    class Jp {
      constructor(UU, pU, aU, EU) {
        this.app = UU, this.heartbeatServiceProvider = pU, this.appCheckServiceProvider = aU, this.config = EU, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new kp(this), this.idTokenSubscription = new kp(this), this.beforeStateQueue = new tp(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = VU, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
          appVerificationDisabledForTesting: !1
        }, this.frameworks = [], this.name = UU.name, this.clientVersion = EU.sdkClientVersion
      }
      _initializeWithPersistence(UU, pU) {
        return pU && (this._popupRedirectResolver = Mp(pU)), this._initializationPromise = this.queue((async () => {
          var aU, EU;
          if (!this._deleted && (this.persistenceManager = await Cp.create(this, UU), !this._deleted)) {
            if (null === (aU = this._popupRedirectResolver) || void 0 === aU ? void 0 : aU._shouldInitProactively) try {
              await this._popupRedirectResolver._initialize(this)
            } catch (cU) {}
            await this.initializeCurrentUser(pU), this.lastNotifiedUid = (null === (EU = this.currentUser) || void 0 === EU ? void 0 : EU.uid) || null, this._deleted || (this._isInitialized = !0)
          }
        })), this._initializationPromise
      }
      async _onStorageEvent() {
        if (this._deleted) return;
        const UU = await this.assertedPersistence.getCurrentUser();
        return this.currentUser || UU ? this.currentUser && UU && this.currentUser.uid === UU.uid ? (this._currentUser._assign(UU), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(UU, !0) : void 0
      }
      async initializeCurrentUser(UU) {
        var pU;
        const aU = await this.assertedPersistence.getCurrentUser();
        let EU = aU,
          cU = !1;
        if (UU && this.config.authDomain) {
          await this.getOrInitRedirectPersistenceManager();
          const aU = null === (pU = this.redirectUser) || void 0 === pU ? void 0 : pU._redirectEventId,
            XU = null === EU || void 0 === EU ? void 0 : EU._redirectEventId,
            dU = await this.tryRedirectSignIn(UU);
          aU && aU !== XU || !(null === dU || void 0 === dU ? void 0 : dU.user) || (EU = dU.user, cU = !0)
        }
        if (!EU) return this.directlySetCurrentUser(null);
        if (!EU._redirectEventId) {
          if (cU) try {
            await this.beforeStateQueue.runMiddleware(EU)
          } catch (XU) {
            EU = aU, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(XU)))
          }
          return EU ? this.reloadAndSetCurrentUserOrClear(EU) : this.directlySetCurrentUser(null)
        }
        return FU(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === EU._redirectEventId ? this.directlySetCurrentUser(EU) : this.reloadAndSetCurrentUserOrClear(EU)
      }
      async tryRedirectSignIn(UU) {
        let pU = null;
        try {
          pU = await this._popupRedirectResolver._completeRedirectFn(this, UU, !0)
        } catch (aU) {
          await this._setRedirectUser(null)
        }
        return pU
      }
      async reloadAndSetCurrentUserOrClear(UU) {
        try {
          await dp(UU)
        } catch (pU) {
          if ("auth/network-request-failed" !== (null === pU || void 0 === pU ? void 0 : pU.code)) return this.directlySetCurrentUser(null)
        }
        return this.directlySetCurrentUser(UU)
      }
      useDeviceLanguage() {
        this.languageCode = BU()
      }
      async _delete() {
        this._deleted = !0
      }
      async updateCurrentUser(UU) {
        const pU = UU ? (0, EU.F)(UU) : null;
        return pU && FU(pU.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(pU && pU._clone(this))
      }
      async _updateCurrentUser(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this._deleted) return UU && FU(this.tenantId === UU.tenantId, this, "tenant-id-mismatch"), pU || await this.beforeStateQueue.runMiddleware(UU), this.queue((async () => {
          await this.directlySetCurrentUser(UU), this.notifyAuthListeners()
        }))
      }
      async signOut() {
        return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
      }
      setPersistence(UU) {
        return this.queue((async () => {
          await this.assertedPersistence.setPersistence(Mp(UU))
        }))
      }
      async initializeRecaptchaConfig() {
        const UU = await Yp(this, {
            clientType: "CLIENT_TYPE_WEB",
            version: "RECAPTCHA_ENTERPRISE"
          }),
          pU = new Gp(UU);
        if (null == this.tenantId ? this._agentRecaptchaConfig = pU : this._tenantRecaptchaConfigs[this.tenantId] = pU, pU.emailPasswordEnabled) {
          new ep(this).verify()
        }
      }
      _getRecaptchaConfig() {
        return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
      }
      _getPersistence() {
        return this.assertedPersistence.persistence.type
      }
      _updateErrorMap(UU) {
        this._errorFactory = new EU.e("auth", "Firebase", UU())
      }
      onAuthStateChanged(UU, pU, aU) {
        return this.registerStateListener(this.authStateSubscription, UU, pU, aU)
      }
      beforeAuthStateChanged(UU, pU) {
        return this.beforeStateQueue.pushCallback(UU, pU)
      }
      onIdTokenChanged(UU, pU, aU) {
        return this.registerStateListener(this.idTokenSubscription, UU, pU, aU)
      }
      toJSON() {
        var UU;
        return {
          apiKey: this.config.apiKey,
          authDomain: this.config.authDomain,
          appName: this.name,
          currentUser: null === (UU = this._currentUser) || void 0 === UU ? void 0 : UU.toJSON()
        }
      }
      async _setRedirectUser(UU, pU) {
        const aU = await this.getOrInitRedirectPersistenceManager(pU);
        return null === UU ? aU.removeCurrentUser() : aU.setCurrentUser(UU)
      }
      async getOrInitRedirectPersistenceManager(UU) {
        if (!this.redirectPersistenceManager) {
          const pU = UU && Mp(UU) || this._popupRedirectResolver;
          FU(pU, this, "argument-error"), this.redirectPersistenceManager = await Cp.create(this, [Mp(pU._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
        }
        return this.redirectPersistenceManager
      }
      async _redirectUserForId(UU) {
        var pU, aU;
        return this._isInitialized && await this.queue((async () => {})), (null === (pU = this._currentUser) || void 0 === pU ? void 0 : pU._redirectEventId) === UU ? this._currentUser : (null === (aU = this.redirectUser) || void 0 === aU ? void 0 : aU._redirectEventId) === UU ? this.redirectUser : null
      }
      async _persistUserIfCurrent(UU) {
        if (UU === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(UU)))
      }
      _notifyListenersIfCurrent(UU) {
        UU === this.currentUser && this.notifyAuthListeners()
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
        var UU, pU;
        if (!this._isInitialized) return;
        this.idTokenSubscription.next(this.currentUser);
        const aU = null !== (pU = null === (UU = this.currentUser) || void 0 === UU ? void 0 : UU.uid) && void 0 !== pU ? pU : null;
        this.lastNotifiedUid !== aU && (this.lastNotifiedUid = aU, this.authStateSubscription.next(this.currentUser))
      }
      registerStateListener(UU, pU, aU, EU) {
        if (this._deleted) return () => {};
        const cU = "function" === typeof pU ? pU : pU.next.bind(pU),
          XU = this._isInitialized ? Promise.resolve() : this._initializationPromise;
        return FU(XU, this, "internal-error"), XU.then((() => cU(this.currentUser))), "function" === typeof pU ? UU.addObserver(pU, aU, EU) : UU.addObserver(pU)
      }
      async directlySetCurrentUser(UU) {
        this.currentUser && this.currentUser !== UU && this._currentUser._stopProactiveRefresh(), UU && this.isProactiveRefreshEnabled && UU._startProactiveRefresh(), this.currentUser = UU, UU ? await this.assertedPersistence.setCurrentUser(UU) : await this.assertedPersistence.removeCurrentUser()
      }
      queue(UU) {
        return this.operations = this.operations.then(UU, UU), this.operations
      }
      get assertedPersistence() {
        return FU(this.persistenceManager, this, "internal-error"), this.persistenceManager
      }
      _logFramework(UU) {
        UU && !this.frameworks.includes(UU) && (this.frameworks.push(UU), this.frameworks.sort(), this.clientVersion = zp(this.config.clientPlatform, this._getFrameworks()))
      }
      _getFrameworks() {
        return this.frameworks
      }
      async _getAdditionalHeaders() {
        var UU;
        const pU = {
          "X-Client-Version": this.clientVersion
        };
        this.app.options.appId && (pU["X-Firebase-gmpid"] = this.app.options.appId);
        const aU = await (null === (UU = this.heartbeatServiceProvider.getImmediate({
          optional: !0
        })) || void 0 === UU ? void 0 : UU.getHeartbeatsHeader());
        aU && (pU["X-Firebase-Client"] = aU);
        const EU = await this._getAppCheckToken();
        return EU && (pU["X-Firebase-AppCheck"] = EU), pU
      }
      async _getAppCheckToken() {
        var UU;
        const pU = await (null === (UU = this.appCheckServiceProvider.getImmediate({
          optional: !0
        })) || void 0 === UU ? void 0 : UU.getToken());
        return (null === pU || void 0 === pU ? void 0 : pU.error) && rU(`Error while retrieving App Check token: ${pU.error}`), null === pU || void 0 === pU ? void 0 : pU.token
      }
    }

    function yp(UU) {
      return (0, EU.F)(UU)
    }
    class kp {
      constructor(UU) {
        this.auth = UU, this.observer = null, this.addObserver = (0, EU.t)((UU => this.observer = UU))
      }
      get next() {
        return FU(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
      }
    }

    function op(UU, pU) {
      const aU = (0, cU.y)(UU, "auth");
      if (aU.isInitialized()) {
        const UU = aU.getImmediate(),
          cU = aU.getOptions();
        if ((0, EU.v)(cU, null !== pU && void 0 !== pU ? pU : {})) return UU;
        fU(UU, "already-initialized")
      }
      return aU.initialize({
        options: pU
      })
    }

    function gp(UU, pU) {
      const aU = (null === pU || void 0 === pU ? void 0 : pU.persistence) || [],
        EU = (Array.isArray(aU) ? aU : [aU]).map(Mp);
      (null === pU || void 0 === pU ? void 0 : pU.errorMap) && UU._updateErrorMap(pU.errorMap), UU._initializeWithPersistence(EU, null === pU || void 0 === pU ? void 0 : pU.popupRedirectResolver)
    }

    function mp(UU, pU, aU) {
      const EU = yp(UU);
      FU(EU._canInitEmulator, EU, "emulator-config-failed"), FU(/^https?:\/\//.test(pU), EU, "invalid-emulator-scheme");
      const cU = !!(null === aU || void 0 === aU ? void 0 : aU.disableWarnings),
        XU = wp(pU),
        {
          host: dU,
          port: HU
        } = Op(pU),
        sU = null === HU ? "" : `:${HU}`;
      EU.config.emulator = {
        url: `${XU}//${dU}${sU}/`
      }, EU.settings.appVerificationDisabledForTesting = !0, EU.emulatorConfig = Object.freeze({
        host: dU,
        port: HU,
        protocol: XU.replace(":", ""),
        options: Object.freeze({
          disableWarnings: cU
        })
      }), cU || pa()
    }

    function wp(UU) {
      const pU = UU.indexOf(":");
      return pU < 0 ? "" : UU.substr(0, pU + 1)
    }

    function Op(UU) {
      const pU = wp(UU),
        aU = /(\/\/)?([^?#/]+)/.exec(UU.substr(pU.length));
      if (!aU) return {
        host: "",
        port: null
      };
      const EU = aU[2].split("@").pop() || "",
        cU = /^(\[[^\]]+\])(:|$)/.exec(EU);
      if (cU) {
        const UU = cU[1];
        return {
          host: UU,
          port: Ua(EU.substr(UU.length + 1))
        }
      } {
        const [UU, pU] = EU.split(":");
        return {
          host: UU,
          port: Ua(pU)
        }
      }
    }

    function Ua(UU) {
      if (!UU) return null;
      const pU = Number(UU);
      return isNaN(pU) ? null : pU
    }

    function pa() {
      function UU() {
        const UU = document.createElement("p"),
          pU = UU.style;
        UU.innerText = "Running in emulator mode. Do not use with production credentials.", pU.position = "fixed", pU.width = "100%", pU.backgroundColor = "#ffffff", pU.border = ".1em solid #000000", pU.color = "#b50000", pU.bottom = "0px", pU.left = "0px", pU.margin = "0px", pU.zIndex = "10000", pU.textAlign = "center", UU.classList.add("firebase-emulator-warning"), document.body.appendChild(UU)
      }
      "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."), "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", UU) : UU())
    }
    class aa {
      constructor(UU, pU) {
        this.providerId = UU, this.signInMethod = pU
      }
      toJSON() {
        return PU("not implemented")
      }
      _getIdTokenResponse(UU) {
        return PU("not implemented")
      }
      _linkToIdToken(UU, pU) {
        return PU("not implemented")
      }
      _getReauthenticationResolver(UU) {
        return PU("not implemented")
      }
    }
    async function Ea(UU, pU) {
      return iU(UU, "POST", "/v1/accounts:resetPassword", SU(UU, pU))
    }
    async function ca(UU, pU) {
      return iU(UU, "POST", "/v1/accounts:update", pU)
    }
    async function Xa(UU, pU) {
      return iU(UU, "POST", "/v1/accounts:update", SU(UU, pU))
    }
    async function da(UU, pU) {
      return eU(UU, "POST", "/v1/accounts:signInWithPassword", SU(UU, pU))
    }
    async function Ha(UU, pU) {
      return iU(UU, "POST", "/v1/accounts:sendOobCode", SU(UU, pU))
    }
    async function sa(UU, pU) {
      return Ha(UU, pU)
    }
    async function ha(UU, pU) {
      return Ha(UU, pU)
    }
    async function Da(UU, pU) {
      return Ha(UU, pU)
    }
    async function va(UU, pU) {
      return Ha(UU, pU)
    }
    async function Aa(UU, pU) {
      return eU(UU, "POST", "/v1/accounts:signInWithEmailLink", SU(UU, pU))
    }
    async function na(UU, pU) {
      return eU(UU, "POST", "/v1/accounts:signInWithEmailLink", SU(UU, pU))
    }
    class Ma extends aa {
      constructor(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        super("password", aU), this._email = UU, this._password = pU, this._tenantId = EU
      }
      static _fromEmailAndPassword(UU, pU) {
        return new Ma(UU, pU, "password")
      }
      static _fromEmailAndCode(UU, pU) {
        return new Ma(UU, pU, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      toJSON() {
        return {
          email: this._email,
          password: this._password,
          signInMethod: this.signInMethod,
          tenantId: this._tenantId
        }
      }
      static fromJSON(UU) {
        const pU = "string" === typeof UU ? JSON.parse(UU) : UU;
        if ((null === pU || void 0 === pU ? void 0 : pU.email) && (null === pU || void 0 === pU ? void 0 : pU.password)) {
          if ("password" === pU.signInMethod) return this._fromEmailAndPassword(pU.email, pU.password);
          if ("emailLink" === pU.signInMethod) return this._fromEmailAndCode(pU.email, pU.password, pU.tenantId)
        }
        return null
      }
      async _getIdTokenResponse(UU) {
        var pU;
        switch (this.signInMethod) {
          case "password":
            const aU = {
              returnSecureToken: !0,
              email: this._email,
              password: this._password,
              clientType: "CLIENT_TYPE_WEB"
            };
            if (null === (pU = UU._getRecaptchaConfig()) || void 0 === pU ? void 0 : pU.emailPasswordEnabled) {
              const pU = await Qp(UU, aU, "signInWithPassword");
              return da(UU, pU)
            }
            return da(UU, aU).catch((async pU => {
              if ("auth/missing-recaptcha-token" === pU.code) {
                console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                const pU = await Qp(UU, aU, "signInWithPassword");
                return da(UU, pU)
              }
              return Promise.reject(pU)
            }));
          case "emailLink":
            return Aa(UU, {
              email: this._email,
              oobCode: this._password
            });
          default:
            fU(UU, "internal-error")
        }
      }
      async _linkToIdToken(UU, pU) {
        switch (this.signInMethod) {
          case "password":
            return ca(UU, {
              idToken: pU,
              returnSecureToken: !0,
              email: this._email,
              password: this._password
            });
          case "emailLink":
            return na(UU, {
              idToken: pU,
              email: this._email,
              oobCode: this._password
            });
          default:
            fU(UU, "internal-error")
        }
      }
      _getReauthenticationResolver(UU) {
        return this._getIdTokenResponse(UU)
      }
    }
    async function Ka(UU, pU) {
      return eU(UU, "POST", "/v1/accounts:signInWithIdp", SU(UU, pU))
    }
    class Va extends aa {
      constructor() {
        super(...arguments), this.pendingToken = null
      }
      static _fromParams(UU) {
        const pU = new Va(UU.providerId, UU.signInMethod);
        return UU.idToken || UU.accessToken ? (UU.idToken && (pU.idToken = UU.idToken), UU.accessToken && (pU.accessToken = UU.accessToken), UU.nonce && !UU.pendingToken && (pU.nonce = UU.nonce), UU.pendingToken && (pU.pendingToken = UU.pendingToken)) : UU.oauthToken && UU.oauthTokenSecret ? (pU.accessToken = UU.oauthToken, pU.secret = UU.oauthTokenSecret) : fU("argument-error"), pU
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
      static fromJSON(UU) {
        const pU = "string" === typeof UU ? JSON.parse(UU) : UU,
          {
            providerId: aU,
            signInMethod: EU
          } = pU,
          cU = XU(pU, ["providerId", "signInMethod"]);
        if (!aU || !EU) return null;
        const dU = new Va(aU, EU);
        return dU.idToken = cU.idToken || void 0, dU.accessToken = cU.accessToken || void 0, dU.secret = cU.secret, dU.nonce = cU.nonce, dU.pendingToken = cU.pendingToken || null, dU
      }
      _getIdTokenResponse(UU) {
        return Ka(UU, this.buildRequest())
      }
      _linkToIdToken(UU, pU) {
        const aU = this.buildRequest();
        return aU.idToken = pU, Ka(UU, aU)
      }
      _getReauthenticationResolver(UU) {
        const pU = this.buildRequest();
        return pU.autoCreate = !1, Ka(UU, pU)
      }
      buildRequest() {
        const UU = {
          requestUri: "http://localhost",
          returnSecureToken: !0
        };
        if (this.pendingToken) UU.pendingToken = this.pendingToken;
        else {
          const pU = {};
          this.idToken && (pU.id_token = this.idToken), this.accessToken && (pU.access_token = this.accessToken), this.secret && (pU.oauth_token_secret = this.secret), pU.providerId = this.providerId, this.nonce && !this.pendingToken && (pU.nonce = this.nonce), UU.postBody = (0, EU.bb)(pU)
        }
        return UU
      }
    }
    async function ba(UU, pU) {
      return iU(UU, "POST", "/v1/accounts:sendVerificationCode", SU(UU, pU))
    }
    async function Ca(UU, pU) {
      return eU(UU, "POST", "/v1/accounts:signInWithPhoneNumber", SU(UU, pU))
    }
    async function ra(UU, pU) {
      const aU = await eU(UU, "POST", "/v1/accounts:signInWithPhoneNumber", SU(UU, pU));
      if (aU.temporaryProof) throw JU(UU, "account-exists-with-different-credential", aU);
      return aU
    }
    const Ta = {
      USER_NOT_FOUND: "user-not-found"
    };
    async function fa(UU, pU) {
      return eU(UU, "POST", "/v1/accounts:signInWithPhoneNumber", SU(UU, Object.assign(Object.assign({}, pU), {
        operation: "REAUTH"
      })), Ta)
    }
    class Wa extends aa {
      constructor(UU) {
        super("phone", "phone"), this.params = UU
      }
      static _fromVerification(UU, pU) {
        return new Wa({
          verificationId: UU,
          verificationCode: pU
        })
      }
      static _fromTokenResponse(UU, pU) {
        return new Wa({
          phoneNumber: UU,
          temporaryProof: pU
        })
      }
      _getIdTokenResponse(UU) {
        return Ca(UU, this._makeVerificationRequest())
      }
      _linkToIdToken(UU, pU) {
        return ra(UU, Object.assign({
          idToken: pU
        }, this._makeVerificationRequest()))
      }
      _getReauthenticationResolver(UU) {
        return fa(UU, this._makeVerificationRequest())
      }
      _makeVerificationRequest() {
        const {
          temporaryProof: UU,
          phoneNumber: pU,
          verificationId: aU,
          verificationCode: EU
        } = this.params;
        return UU && pU ? {
          temporaryProof: UU,
          phoneNumber: pU
        } : {
          sessionInfo: aU,
          code: EU
        }
      }
      toJSON() {
        const UU = {
          providerId: this.providerId
        };
        return this.params.phoneNumber && (UU.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (UU.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (UU.verificationCode = this.params.verificationCode), this.params.verificationId && (UU.verificationId = this.params.verificationId), UU
      }
      static fromJSON(UU) {
        "string" === typeof UU && (UU = JSON.parse(UU));
        const {
          verificationId: pU,
          verificationCode: aU,
          phoneNumber: EU,
          temporaryProof: cU
        } = UU;
        return aU || pU || EU || cU ? new Wa({
          verificationId: pU,
          verificationCode: aU,
          phoneNumber: EU,
          temporaryProof: cU
        }) : null
      }
    }

    function qa(UU) {
      switch (UU) {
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

    function la(UU) {
      const pU = (0, EU._)((0, EU.x)(UU)).link,
        aU = pU ? (0, EU._)((0, EU.x)(pU)).deep_link_id : null,
        cU = (0, EU._)((0, EU.x)(UU)).deep_link_id;
      return (cU ? (0, EU._)((0, EU.x)(cU)).link : null) || cU || aU || pU || UU
    }
    class Ra {
      constructor(UU) {
        var pU, aU, cU, XU, dU, HU;
        const sU = (0, EU._)((0, EU.x)(UU)),
          hU = null !== (pU = sU.apiKey) && void 0 !== pU ? pU : null,
          DU = null !== (aU = sU.oobCode) && void 0 !== aU ? aU : null,
          vU = qa(null !== (cU = sU.mode) && void 0 !== cU ? cU : null);
        FU(hU && DU && vU, "argument-error"), this.apiKey = hU, this.operation = vU, this.code = DU, this.continueUrl = null !== (XU = sU.continueUrl) && void 0 !== XU ? XU : null, this.languageCode = null !== (dU = sU.languageCode) && void 0 !== dU ? dU : null, this.tenantId = null !== (HU = sU.tenantId) && void 0 !== HU ? HU : null
      }
      static parseLink(UU) {
        const pU = la(UU);
        try {
          return new Ra(pU)
        } catch (aU) {
          return null
        }
      }
    }

    function Fa(UU) {
      return Ra.parseLink(UU)
    }
    class Pa {
      constructor() {
        this.providerId = Pa.PROVIDER_ID
      }
      static credential(UU, pU) {
        return Ma._fromEmailAndPassword(UU, pU)
      }
      static credentialWithLink(UU, pU) {
        const aU = Ra.parseLink(pU);
        return FU(aU, "argument-error"), Ma._fromEmailAndCode(UU, aU.code, aU.tenantId)
      }
    }
    Pa.PROVIDER_ID = "password", Pa.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", Pa.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
    class Ia {
      constructor(UU) {
        this.providerId = UU, this.defaultLanguageCode = null, this.customParameters = {}
      }
      setDefaultLanguage(UU) {
        this.defaultLanguageCode = UU
      }
      setCustomParameters(UU) {
        return this.customParameters = UU, this
      }
      getCustomParameters() {
        return this.customParameters
      }
    }
    class Za extends Ia {
      constructor() {
        super(...arguments), this.scopes = []
      }
      addScope(UU) {
        return this.scopes.includes(UU) || this.scopes.push(UU), this
      }
      getScopes() {
        return [...this.scopes]
      }
    }
    class xa extends Za {
      static credentialFromJSON(UU) {
        const pU = "string" === typeof UU ? JSON.parse(UU) : UU;
        return FU("providerId" in pU && "signInMethod" in pU, "argument-error"), Va._fromParams(pU)
      }
      credential(UU) {
        return this._credential(Object.assign(Object.assign({}, UU), {
          nonce: UU.rawNonce
        }))
      }
      _credential(UU) {
        return FU(UU.idToken || UU.accessToken, "argument-error"), Va._fromParams(Object.assign(Object.assign({}, UU), {
          providerId: this.providerId,
          signInMethod: this.providerId
        }))
      }
      static credentialFromResult(UU) {
        return xa.oauthCredentialFromTaggedObject(UU)
      }
      static credentialFromError(UU) {
        return xa.oauthCredentialFromTaggedObject(UU.customData || {})
      }
      static oauthCredentialFromTaggedObject(UU) {
        let {
          _tokenResponse: pU
        } = UU;
        if (!pU) return null;
        const {
          oauthIdToken: aU,
          oauthAccessToken: EU,
          oauthTokenSecret: cU,
          pendingToken: XU,
          nonce: dU,
          providerId: HU
        } = pU;
        if (!EU && !cU && !aU && !XU) return null;
        if (!HU) return null;
        try {
          return new xa(HU)._credential({
            idToken: aU,
            accessToken: EU,
            nonce: dU,
            pendingToken: XU
          })
        } catch (sU) {
          return null
        }
      }
    }
    class za extends Za {
      constructor() {
        super("facebook.com")
      }
      static credential(UU) {
        return Va._fromParams({
          providerId: za.PROVIDER_ID,
          signInMethod: za.FACEBOOK_SIGN_IN_METHOD,
          accessToken: UU
        })
      }
      static credentialFromResult(UU) {
        return za.credentialFromTaggedObject(UU)
      }
      static credentialFromError(UU) {
        return za.credentialFromTaggedObject(UU.customData || {})
      }
      static credentialFromTaggedObject(UU) {
        let {
          _tokenResponse: pU
        } = UU;
        if (!pU || !("oauthAccessToken" in pU)) return null;
        if (!pU.oauthAccessToken) return null;
        try {
          return za.credential(pU.oauthAccessToken)
        } catch (aU) {
          return null
        }
      }
    }
    za.FACEBOOK_SIGN_IN_METHOD = "facebook.com", za.PROVIDER_ID = "facebook.com";
    class Ba extends Za {
      constructor() {
        super("google.com"), this.addScope("profile")
      }
      static credential(UU, pU) {
        return Va._fromParams({
          providerId: Ba.PROVIDER_ID,
          signInMethod: Ba.GOOGLE_SIGN_IN_METHOD,
          idToken: UU,
          accessToken: pU
        })
      }
      static credentialFromResult(UU) {
        return Ba.credentialFromTaggedObject(UU)
      }
      static credentialFromError(UU) {
        return Ba.credentialFromTaggedObject(UU.customData || {})
      }
      static credentialFromTaggedObject(UU) {
        let {
          _tokenResponse: pU
        } = UU;
        if (!pU) return null;
        const {
          oauthIdToken: aU,
          oauthAccessToken: EU
        } = pU;
        if (!aU && !EU) return null;
        try {
          return Ba.credential(aU, EU)
        } catch (cU) {
          return null
        }
      }
    }
    Ba.GOOGLE_SIGN_IN_METHOD = "google.com", Ba.PROVIDER_ID = "google.com";
    class ua extends Za {
      constructor() {
        super("github.com")
      }
      static credential(UU) {
        return Va._fromParams({
          providerId: ua.PROVIDER_ID,
          signInMethod: ua.GITHUB_SIGN_IN_METHOD,
          accessToken: UU
        })
      }
      static credentialFromResult(UU) {
        return ua.credentialFromTaggedObject(UU)
      }
      static credentialFromError(UU) {
        return ua.credentialFromTaggedObject(UU.customData || {})
      }
      static credentialFromTaggedObject(UU) {
        let {
          _tokenResponse: pU
        } = UU;
        if (!pU || !("oauthAccessToken" in pU)) return null;
        if (!pU.oauthAccessToken) return null;
        try {
          return ua.credential(pU.oauthAccessToken)
        } catch (aU) {
          return null
        }
      }
    }
    ua.GITHUB_SIGN_IN_METHOD = "github.com", ua.PROVIDER_ID = "github.com";
    class Ya extends aa {
      constructor(UU, pU) {
        super(UU, UU), this.pendingToken = pU
      }
      _getIdTokenResponse(UU) {
        return Ka(UU, this.buildRequest())
      }
      _linkToIdToken(UU, pU) {
        const aU = this.buildRequest();
        return aU.idToken = pU, Ka(UU, aU)
      }
      _getReauthenticationResolver(UU) {
        const pU = this.buildRequest();
        return pU.autoCreate = !1, Ka(UU, pU)
      }
      toJSON() {
        return {
          signInMethod: this.signInMethod,
          providerId: this.providerId,
          pendingToken: this.pendingToken
        }
      }
      static fromJSON(UU) {
        const pU = "string" === typeof UU ? JSON.parse(UU) : UU,
          {
            providerId: aU,
            signInMethod: EU,
            pendingToken: cU
          } = pU;
        return aU && EU && cU && aU === EU ? new Ya(aU, cU) : null
      }
      static _create(UU, pU) {
        return new Ya(UU, pU)
      }
      buildRequest() {
        return {
          requestUri: "http://localhost",
          returnSecureToken: !0,
          pendingToken: this.pendingToken
        }
      }
    }
    class Na extends Ia {
      constructor(UU) {
        FU(UU.startsWith("saml."), "argument-error"), super(UU)
      }
      static credentialFromResult(UU) {
        return Na.samlCredentialFromTaggedObject(UU)
      }
      static credentialFromError(UU) {
        return Na.samlCredentialFromTaggedObject(UU.customData || {})
      }
      static credentialFromJSON(UU) {
        const pU = Ya.fromJSON(UU);
        return FU(pU, "argument-error"), pU
      }
      static samlCredentialFromTaggedObject(UU) {
        let {
          _tokenResponse: pU
        } = UU;
        if (!pU) return null;
        const {
          pendingToken: aU,
          providerId: EU
        } = pU;
        if (!aU || !EU) return null;
        try {
          return Ya._create(EU, aU)
        } catch (cU) {
          return null
        }
      }
    }
    class La extends Za {
      constructor() {
        super("twitter.com")
      }
      static credential(UU, pU) {
        return Va._fromParams({
          providerId: La.PROVIDER_ID,
          signInMethod: La.TWITTER_SIGN_IN_METHOD,
          oauthToken: UU,
          oauthTokenSecret: pU
        })
      }
      static credentialFromResult(UU) {
        return La.credentialFromTaggedObject(UU)
      }
      static credentialFromError(UU) {
        return La.credentialFromTaggedObject(UU.customData || {})
      }
      static credentialFromTaggedObject(UU) {
        let {
          _tokenResponse: pU
        } = UU;
        if (!pU) return null;
        const {
          oauthAccessToken: aU,
          oauthTokenSecret: EU
        } = pU;
        if (!aU || !EU) return null;
        try {
          return La.credential(aU, EU)
        } catch (cU) {
          return null
        }
      }
    }
    async function Ga(UU, pU) {
      return eU(UU, "POST", "/v1/accounts:signUp", SU(UU, pU))
    }
    La.TWITTER_SIGN_IN_METHOD = "twitter.com", La.PROVIDER_ID = "twitter.com";
    class Sa {
      constructor(UU) {
        this.user = UU.user, this.providerId = UU.providerId, this._tokenResponse = UU._tokenResponse, this.operationType = UU.operationType
      }
      static async _fromIdTokenResponse(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const cU = await Ap._fromIdTokenResponse(UU, aU, EU),
          XU = ia(aU);
        return new Sa({
          user: cU,
          providerId: XU,
          _tokenResponse: aU,
          operationType: pU
        })
      }
      static async _forOperation(UU, pU, aU) {
        await UU._updateTokensIfNecessary(aU, !0);
        const EU = ia(aU);
        return new Sa({
          user: UU,
          providerId: EU,
          _tokenResponse: aU,
          operationType: pU
        })
      }
    }

    function ia(UU) {
      return UU.providerId ? UU.providerId : "phoneNumber" in UU ? "phone" : null
    }
    async function ja(UU) {
      var pU;
      const aU = yp(UU);
      if (await aU._initializationPromise, null === (pU = aU.currentUser) || void 0 === pU ? void 0 : pU.isAnonymous) return new Sa({
        user: aU.currentUser,
        providerId: null,
        operationType: "signIn"
      });
      const EU = await Ga(aU, {
          returnSecureToken: !0
        }),
        cU = await Sa._fromIdTokenResponse(aU, "signIn", EU, !0);
      return await aU._updateCurrentUser(cU.user), cU
    }
    class ea extends EU.g {
      constructor(UU, pU, aU, EU) {
        var cU;
        super(pU.code, pU.message), this.operationType = aU, this.user = EU, Object.setPrototypeOf(this, ea.prototype), this.customData = {
          appName: UU.name,
          tenantId: null !== (cU = UU.tenantId) && void 0 !== cU ? cU : void 0,
          _serverResponse: pU.customData._serverResponse,
          operationType: aU
        }
      }
      static _fromErrorAndOperation(UU, pU, aU, EU) {
        return new ea(UU, pU, aU, EU)
      }
    }

    function Qa(UU, pU, aU, EU) {
      return ("reauthenticate" === pU ? aU._getReauthenticationResolver(UU) : aU._getIdTokenResponse(UU)).catch((aU => {
        if ("auth/multi-factor-auth-required" === aU.code) throw ea._fromErrorAndOperation(UU, aU, pU, EU);
        throw aU
      }))
    }

    function ta(UU) {
      return new Set(UU.map((UU => {
        let {
          providerId: pU
        } = UU;
        return pU
      })).filter((UU => !!UU)))
    }
    async function Ja(UU, pU) {
      const aU = (0, EU.F)(UU);
      await ka(!0, aU, pU);
      const {
        providerUserInfo: cU
      } = await kU(aU.auth, {
        idToken: await aU.getIdToken(),
        deleteProvider: [pU]
      }), XU = ta(cU || []);
      return aU.providerData = aU.providerData.filter((UU => XU.has(UU.providerId))), XU.has("phone") || (aU.phoneNumber = null), await aU.auth._persistUserIfCurrent(aU), aU
    }
    async function ya(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const EU = await ap(UU, pU._linkToIdToken(UU.auth, await UU.getIdToken()), aU);
      return Sa._forOperation(UU, "link", EU)
    }
    async function ka(UU, pU, aU) {
      await dp(pU);
      const EU = !1 === UU ? "provider-already-linked" : "no-such-provider";
      FU(ta(pU.providerData).has(aU) === UU, pU.auth, EU)
    }
    async function oa(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        auth: EU
      } = UU, cU = "reauthenticate";
      try {
        const XU = await ap(UU, Qa(EU, cU, pU, UU), aU);
        FU(XU.idToken, EU, "internal-error");
        const dU = Up(XU.idToken);
        FU(dU, EU, "internal-error");
        const {
          sub: HU
        } = dU;
        return FU(UU.uid === HU, EU, "user-mismatch"), Sa._forOperation(UU, cU, XU)
      } catch (XU) {
        throw "auth/user-not-found" === (null === XU || void 0 === XU ? void 0 : XU.code) && fU(EU, "user-mismatch"), XU
      }
    }
    async function ga(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const EU = "signIn",
        cU = await Qa(UU, EU, pU),
        XU = await Sa._fromIdTokenResponse(UU, EU, cU);
      return aU || await UU._updateCurrentUser(XU.user), XU
    }
    async function ma(UU, pU) {
      return ga(yp(UU), pU)
    }
    async function wa(UU, pU) {
      const aU = (0, EU.F)(UU);
      return await ka(!1, aU, pU.providerId), ya(aU, pU)
    }
    async function Oa(UU, pU) {
      return oa((0, EU.F)(UU), pU)
    }
    async function UE(UU, pU) {
      return eU(UU, "POST", "/v1/accounts:signInWithCustomToken", SU(UU, pU))
    }
    async function pE(UU, pU) {
      const aU = yp(UU),
        EU = await UE(aU, {
          token: pU,
          returnSecureToken: !0
        }),
        cU = await Sa._fromIdTokenResponse(aU, "signIn", EU);
      return await aU._updateCurrentUser(cU.user), cU
    }
    class aE {
      constructor(UU, pU) {
        this.factorId = UU, this.uid = pU.mfaEnrollmentId, this.enrollmentTime = new Date(pU.enrolledAt).toUTCString(), this.displayName = pU.displayName
      }
      static _fromServerResponse(UU, pU) {
        return "phoneInfo" in pU ? EE._fromServerResponse(UU, pU) : "totpInfo" in pU ? cE._fromServerResponse(UU, pU) : fU(UU, "internal-error")
      }
    }
    class EE extends aE {
      constructor(UU) {
        super("phone", UU), this.phoneNumber = UU.phoneInfo
      }
      static _fromServerResponse(UU, pU) {
        return new EE(pU)
      }
    }
    class cE extends aE {
      constructor(UU) {
        super("totp", UU)
      }
      static _fromServerResponse(UU, pU) {
        return new cE(pU)
      }
    }

    function XE(UU, pU, aU) {
      var EU;
      FU((null === (EU = aU.url) || void 0 === EU ? void 0 : EU.length) > 0, UU, "invalid-continue-uri"), FU("undefined" === typeof aU.dynamicLinkDomain || aU.dynamicLinkDomain.length > 0, UU, "invalid-dynamic-link-domain"), pU.continueUrl = aU.url, pU.dynamicLinkDomain = aU.dynamicLinkDomain, pU.canHandleCodeInApp = aU.handleCodeInApp, aU.iOS && (FU(aU.iOS.bundleId.length > 0, UU, "missing-ios-bundle-id"), pU.iOSBundleId = aU.iOS.bundleId), aU.android && (FU(aU.android.packageName.length > 0, UU, "missing-android-pkg-name"), pU.androidInstallApp = aU.android.installApp, pU.androidMinimumVersionCode = aU.android.minimumVersion, pU.androidPackageName = aU.android.packageName)
    }
    async function dE(UU, pU, aU) {
      var EU;
      const cU = yp(UU),
        XU = {
          requestType: "PASSWORD_RESET",
          email: pU,
          clientType: "CLIENT_TYPE_WEB"
        };
      if (null === (EU = cU._getRecaptchaConfig()) || void 0 === EU ? void 0 : EU.emailPasswordEnabled) {
        const UU = await Qp(cU, XU, "getOobCode", !0);
        aU && XE(cU, UU, aU), await ha(cU, UU)
      } else aU && XE(cU, XU, aU), await ha(cU, XU).catch((async UU => {
        if ("auth/missing-recaptcha-token" !== UU.code) return Promise.reject(UU);
        {
          console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
          const UU = await Qp(cU, XU, "getOobCode", !0);
          aU && XE(cU, UU, aU), await ha(cU, UU)
        }
      }))
    }
    async function HE(UU, pU, aU) {
      await Ea((0, EU.F)(UU), {
        oobCode: pU,
        newPassword: aU
      })
    }
    async function sE(UU, pU) {
      await Xa((0, EU.F)(UU), {
        oobCode: pU
      })
    }
    async function hE(UU, pU) {
      const aU = (0, EU.F)(UU),
        cU = await Ea(aU, {
          oobCode: pU
        }),
        XU = cU.requestType;
      switch (FU(XU, aU, "internal-error"), XU) {
        case "EMAIL_SIGNIN":
          break;
        case "VERIFY_AND_CHANGE_EMAIL":
          FU(cU.newEmail, aU, "internal-error");
          break;
        case "REVERT_SECOND_FACTOR_ADDITION":
          FU(cU.mfaInfo, aU, "internal-error");
        default:
          FU(cU.email, aU, "internal-error")
      }
      let dU = null;
      return cU.mfaInfo && (dU = aE._fromServerResponse(yp(aU), cU.mfaInfo)), {
        data: {
          email: ("VERIFY_AND_CHANGE_EMAIL" === cU.requestType ? cU.newEmail : cU.email) || null,
          previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === cU.requestType ? cU.email : cU.newEmail) || null,
          multiFactorInfo: dU
        },
        operation: XU
      }
    }
    async function DE(UU, pU) {
      const {
        data: aU
      } = await hE((0, EU.F)(UU), pU);
      return aU.email
    }
    async function vE(UU, pU, aU) {
      var EU;
      const cU = yp(UU),
        XU = {
          returnSecureToken: !0,
          email: pU,
          password: aU,
          clientType: "CLIENT_TYPE_WEB"
        };
      let dU;
      if (null === (EU = cU._getRecaptchaConfig()) || void 0 === EU ? void 0 : EU.emailPasswordEnabled) {
        const UU = await Qp(cU, XU, "signUpPassword");
        dU = Ga(cU, UU)
      } else dU = Ga(cU, XU).catch((async UU => {
        if ("auth/missing-recaptcha-token" === UU.code) {
          console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
          const UU = await Qp(cU, XU, "signUpPassword");
          return Ga(cU, UU)
        }
        return Promise.reject(UU)
      }));
      const HU = await dU.catch((UU => Promise.reject(UU))),
        sU = await Sa._fromIdTokenResponse(cU, "signIn", HU);
      return await cU._updateCurrentUser(sU.user), sU
    }

    function AE(UU, pU, aU) {
      return ma((0, EU.F)(UU), Pa.credential(pU, aU))
    }
    async function nE(UU, pU, aU) {
      var EU;
      const cU = yp(UU),
        XU = {
          requestType: "EMAIL_SIGNIN",
          email: pU,
          clientType: "CLIENT_TYPE_WEB"
        };

      function dU(UU, pU) {
        FU(pU.handleCodeInApp, cU, "argument-error"), pU && XE(cU, UU, pU)
      }
      if (null === (EU = cU._getRecaptchaConfig()) || void 0 === EU ? void 0 : EU.emailPasswordEnabled) {
        const UU = await Qp(cU, XU, "getOobCode", !0);
        dU(UU, aU), await Da(cU, UU)
      } else dU(XU, aU), await Da(cU, XU).catch((async UU => {
        if ("auth/missing-recaptcha-token" !== UU.code) return Promise.reject(UU);
        {
          console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
          const UU = await Qp(cU, XU, "getOobCode", !0);
          dU(UU, aU), await Da(cU, UU)
        }
      }))
    }

    function ME(UU, pU) {
      const aU = Ra.parseLink(pU);
      return "EMAIL_SIGNIN" === (null === aU || void 0 === aU ? void 0 : aU.operation)
    }
    async function KE(UU, pU, aU) {
      const cU = (0, EU.F)(UU),
        XU = Pa.credentialWithLink(pU, aU || ZU());
      return FU(XU._tenantId === (cU.tenantId || null), cU, "tenant-id-mismatch"), ma(cU, XU)
    }
    async function VE(UU, pU) {
      return iU(UU, "POST", "/v1/accounts:createAuthUri", SU(UU, pU))
    }
    async function bE(UU, pU) {
      const aU = {
          identifier: pU,
          continueUri: xU() ? ZU() : "http://localhost"
        },
        {
          signinMethods: cU
        } = await VE((0, EU.F)(UU), aU);
      return cU || []
    }
    async function CE(UU, pU) {
      const aU = (0, EU.F)(UU),
        cU = {
          requestType: "VERIFY_EMAIL",
          idToken: await UU.getIdToken()
        };
      pU && XE(aU.auth, cU, pU);
      const {
        email: XU
      } = await sa(aU.auth, cU);
      XU !== UU.email && await UU.reload()
    }
    async function rE(UU, pU, aU) {
      const cU = (0, EU.F)(UU),
        XU = {
          requestType: "VERIFY_AND_CHANGE_EMAIL",
          idToken: await UU.getIdToken(),
          newEmail: pU
        };
      aU && XE(cU.auth, XU, aU);
      const {
        email: dU
      } = await va(cU.auth, XU);
      dU !== UU.email && await UU.reload()
    }
    async function TE(UU, pU) {
      return iU(UU, "POST", "/v1/accounts:update", pU)
    }
    async function fE(UU, pU) {
      let {
        displayName: aU,
        photoURL: cU
      } = pU;
      if (void 0 === aU && void 0 === cU) return;
      const XU = (0, EU.F)(UU),
        dU = {
          idToken: await XU.getIdToken(),
          displayName: aU,
          photoUrl: cU,
          returnSecureToken: !0
        },
        HU = await ap(XU, TE(XU.auth, dU));
      XU.displayName = HU.displayName || null, XU.photoURL = HU.photoUrl || null;
      const sU = XU.providerData.find((UU => {
        let {
          providerId: pU
        } = UU;
        return "password" === pU
      }));
      sU && (sU.displayName = XU.displayName, sU.photoURL = XU.photoURL), await XU._updateTokensIfNecessary(HU)
    }

    function WE(UU, pU) {
      return lE((0, EU.F)(UU), pU, null)
    }

    function qE(UU, pU) {
      return lE((0, EU.F)(UU), null, pU)
    }
    async function lE(UU, pU, aU) {
      const {
        auth: EU
      } = UU, cU = {
        idToken: await UU.getIdToken(),
        returnSecureToken: !0
      };
      pU && (cU.email = pU), aU && (cU.password = aU);
      const XU = await ap(UU, ca(EU, cU));
      await UU._updateTokensIfNecessary(XU, !0)
    }

    function RE(UU) {
      var pU, aU;
      if (!UU) return null;
      const {
        providerId: EU
      } = UU, cU = UU.rawUserInfo ? JSON.parse(UU.rawUserInfo) : {}, XU = UU.isNewUser || "identitytoolkit#SignupNewUserResponse" === UU.kind;
      if (!EU && (null === UU || void 0 === UU ? void 0 : UU.idToken)) {
        const EU = null === (aU = null === (pU = Up(UU.idToken)) || void 0 === pU ? void 0 : pU.firebase) || void 0 === aU ? void 0 : aU.sign_in_provider;
        if (EU) {
          return new FE(XU, "anonymous" !== EU && "custom" !== EU ? EU : null)
        }
      }
      if (!EU) return null;
      switch (EU) {
        case "facebook.com":
          return new IE(XU, cU);
        case "github.com":
          return new ZE(XU, cU);
        case "google.com":
          return new xE(XU, cU);
        case "twitter.com":
          return new zE(XU, cU, UU.screenName || null);
        case "custom":
        case "anonymous":
          return new FE(XU, null);
        default:
          return new FE(XU, EU, cU)
      }
    }
    class FE {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.isNewUser = UU, this.providerId = pU, this.profile = aU
      }
    }
    class PE extends FE {
      constructor(UU, pU, aU, EU) {
        super(UU, pU, aU), this.username = EU
      }
    }
    class IE extends FE {
      constructor(UU, pU) {
        super(UU, "facebook.com", pU)
      }
    }
    class ZE extends PE {
      constructor(UU, pU) {
        super(UU, "github.com", pU, "string" === typeof(null === pU || void 0 === pU ? void 0 : pU.login) ? null === pU || void 0 === pU ? void 0 : pU.login : null)
      }
    }
    class xE extends FE {
      constructor(UU, pU) {
        super(UU, "google.com", pU)
      }
    }
    class zE extends PE {
      constructor(UU, pU, aU) {
        super(UU, "twitter.com", pU, aU)
      }
    }

    function BE(UU) {
      const {
        user: pU,
        _tokenResponse: aU
      } = UU;
      return pU.isAnonymous && !aU ? {
        providerId: null,
        isNewUser: !1,
        profile: null
      } : RE(aU)
    }

    function uE(UU, pU) {
      return (0, EU.F)(UU).setPersistence(pU)
    }

    function YE(UU) {
      return yp(UU).initializeRecaptchaConfig()
    }

    function NE(UU, pU, aU, cU) {
      return (0, EU.F)(UU).onIdTokenChanged(pU, aU, cU)
    }

    function LE(UU, pU, aU) {
      return (0, EU.F)(UU).beforeAuthStateChanged(pU, aU)
    }

    function GE(UU, pU, aU, cU) {
      return (0, EU.F)(UU).onAuthStateChanged(pU, aU, cU)
    }

    function SE(UU) {
      (0, EU.F)(UU).useDeviceLanguage()
    }

    function iE(UU, pU) {
      return (0, EU.F)(UU).updateCurrentUser(pU)
    }

    function jE(UU) {
      return (0, EU.F)(UU).signOut()
    }
    async function eE(UU) {
      return (0, EU.F)(UU).delete()
    }
    class QE {
      constructor(UU, pU, aU) {
        this.type = UU, this.credential = pU, this.auth = aU
      }
      static _fromIdtoken(UU, pU) {
        return new QE("enroll", UU, pU)
      }
      static _fromMfaPendingCredential(UU) {
        return new QE("signin", UU)
      }
      toJSON() {
        const UU = "enroll" === this.type ? "idToken" : "pendingCredential";
        return {
          multiFactorSession: {
            [UU]: this.credential
          }
        }
      }
      static fromJSON(UU) {
        var pU, aU;
        if (null === UU || void 0 === UU ? void 0 : UU.multiFactorSession) {
          if (null === (pU = UU.multiFactorSession) || void 0 === pU ? void 0 : pU.pendingCredential) return QE._fromMfaPendingCredential(UU.multiFactorSession.pendingCredential);
          if (null === (aU = UU.multiFactorSession) || void 0 === aU ? void 0 : aU.idToken) return QE._fromIdtoken(UU.multiFactorSession.idToken)
        }
        return null
      }
    }
    class tE {
      constructor(UU, pU, aU) {
        this.session = UU, this.hints = pU, this.signInResolver = aU
      }
      static _fromError(UU, pU) {
        const aU = yp(UU),
          EU = pU.customData._serverResponse,
          cU = (EU.mfaInfo || []).map((UU => aE._fromServerResponse(aU, UU)));
        FU(EU.mfaPendingCredential, aU, "internal-error");
        const XU = QE._fromMfaPendingCredential(EU.mfaPendingCredential);
        return new tE(XU, cU, (async UU => {
          const cU = await UU._process(aU, XU);
          delete EU.mfaInfo, delete EU.mfaPendingCredential;
          const dU = Object.assign(Object.assign({}, EU), {
            idToken: cU.idToken,
            refreshToken: cU.refreshToken
          });
          switch (pU.operationType) {
            case "signIn":
              const UU = await Sa._fromIdTokenResponse(aU, pU.operationType, dU);
              return await aU._updateCurrentUser(UU.user), UU;
            case "reauthenticate":
              return FU(pU.user, aU, "internal-error"), Sa._forOperation(pU.user, pU.operationType, dU);
            default:
              fU(aU, "internal-error")
          }
        }))
      }
      async resolveSignIn(UU) {
        const pU = UU;
        return this.signInResolver(pU)
      }
    }

    function JE(UU, pU) {
      var aU;
      const cU = (0, EU.F)(UU),
        XU = pU;
      return FU(pU.customData.operationType, cU, "argument-error"), FU(null === (aU = XU.customData._serverResponse) || void 0 === aU ? void 0 : aU.mfaPendingCredential, cU, "argument-error"), tE._fromError(cU, XU)
    }

    function yE(UU, pU) {
      return iU(UU, "POST", "/v2/accounts/mfaEnrollment:start", SU(UU, pU))
    }

    function kE(UU, pU) {
      return iU(UU, "POST", "/v2/accounts/mfaEnrollment:finalize", SU(UU, pU))
    }

    function oE(UU, pU) {
      return iU(UU, "POST", "/v2/accounts/mfaEnrollment:finalize", SU(UU, pU))
    }
    class gE {
      constructor(UU) {
        this.user = UU, this.enrolledFactors = [], UU._onReload((pU => {
          pU.mfaInfo && (this.enrolledFactors = pU.mfaInfo.map((pU => aE._fromServerResponse(UU.auth, pU))))
        }))
      }
      static _fromUser(UU) {
        return new gE(UU)
      }
      async getSession() {
        return QE._fromIdtoken(await this.user.getIdToken(), this.user.auth)
      }
      async enroll(UU, pU) {
        const aU = UU,
          EU = await this.getSession(),
          cU = await ap(this.user, aU._process(this.user.auth, EU, pU));
        return await this.user._updateTokensIfNecessary(cU), this.user.reload()
      }
      async unenroll(UU) {
        const pU = "string" === typeof UU ? UU : UU.uid,
          aU = await this.user.getIdToken();
        try {
          const UU = await ap(this.user, (EU = this.user.auth, cU = {
            idToken: aU,
            mfaEnrollmentId: pU
          }, iU(EU, "POST", "/v2/accounts/mfaEnrollment:withdraw", SU(EU, cU))));
          this.enrolledFactors = this.enrolledFactors.filter((UU => {
            let {
              uid: aU
            } = UU;
            return aU !== pU
          })), await this.user._updateTokensIfNecessary(UU), await this.user.reload()
        } catch (XU) {
          throw XU
        }
        var EU, cU
      }
    }
    const mE = new WeakMap;

    function wE(UU) {
      const pU = (0, EU.F)(UU);
      return mE.has(pU) || mE.set(pU, gE._fromUser(pU)), mE.get(pU)
    }
    const OE = "__sak";
    class Uc {
      constructor(UU, pU) {
        this.storageRetriever = UU, this.type = pU
      }
      _isAvailable() {
        try {
          return this.storage ? (this.storage.setItem(OE, "1"), this.storage.removeItem(OE), Promise.resolve(!0)) : Promise.resolve(!1)
        } catch (UU) {
          return Promise.resolve(!1)
        }
      }
      _set(UU, pU) {
        return this.storage.setItem(UU, JSON.stringify(pU)), Promise.resolve()
      }
      _get(UU) {
        const pU = this.storage.getItem(UU);
        return Promise.resolve(pU ? JSON.parse(pU) : null)
      }
      _remove(UU) {
        return this.storage.removeItem(UU), Promise.resolve()
      }
      get storage() {
        return this.storageRetriever()
      }
    }

    function pc() {
      const UU = (0, EU.J)();
      return fp(UU) || Pp(UU)
    }
    class ac extends Uc {
      constructor() {
        super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (UU, pU) => this.onStorageEvent(UU, pU), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = pc() && xp(), this.fallbackToPolling = Zp(), this._shouldAllowMigration = !0
      }
      forAllChangedKeys(UU) {
        for (const pU of Object.keys(this.listeners)) {
          const aU = this.storage.getItem(pU),
            EU = this.localCache[pU];
          aU !== EU && UU(pU, EU, aU)
        }
      }
      onStorageEvent(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!UU.key) return void this.forAllChangedKeys(((UU, pU, aU) => {
          this.notifyListeners(UU, aU)
        }));
        const aU = UU.key;
        if (pU ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
          const EU = this.storage.getItem(aU);
          if (UU.newValue !== EU) null !== UU.newValue ? this.storage.setItem(aU, UU.newValue) : this.storage.removeItem(aU);
          else if (this.localCache[aU] === UU.newValue && !pU) return
        }
        const cU = () => {
            const UU = this.storage.getItem(aU);
            (pU || this.localCache[aU] !== UU) && this.notifyListeners(aU, UU)
          },
          XU = this.storage.getItem(aU);
        (0, EU.S)() && 10 === document.documentMode && XU !== UU.newValue && UU.newValue !== UU.oldValue ? setTimeout(cU, 10) : cU()
      }
      notifyListeners(UU, pU) {
        this.localCache[UU] = pU;
        const aU = this.listeners[UU];
        if (aU)
          for (const EU of Array.from(aU)) EU(pU ? JSON.parse(pU) : pU)
      }
      startPolling() {
        this.stopPolling(), this.pollTimer = setInterval((() => {
          this.forAllChangedKeys(((UU, pU, aU) => {
            this.onStorageEvent(new StorageEvent("storage", {
              key: UU,
              oldValue: pU,
              newValue: aU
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
      _addListener(UU, pU) {
        0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[UU] || (this.listeners[UU] = new Set, this.localCache[UU] = this.storage.getItem(UU)), this.listeners[UU].add(pU)
      }
      _removeListener(UU, pU) {
        this.listeners[UU] && (this.listeners[UU].delete(pU), 0 === this.listeners[UU].size && delete this.listeners[UU]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
      }
      async _set(UU, pU) {
        await super._set(UU, pU), this.localCache[UU] = JSON.stringify(pU)
      }
      async _get(UU) {
        const pU = await super._get(UU);
        return this.localCache[UU] = JSON.stringify(pU), pU
      }
      async _remove(UU) {
        await super._remove(UU), delete this.localCache[UU]
      }
    }
    ac.type = "LOCAL";
    const Ec = ac;
    class cc extends Uc {
      constructor() {
        super((() => window.sessionStorage), "SESSION")
      }
      _addListener(UU, pU) {}
      _removeListener(UU, pU) {}
    }
    cc.type = "SESSION";
    const Xc = cc;

    function dc(UU) {
      return Promise.all(UU.map((async UU => {
        try {
          return {
            fulfilled: !0,
            value: await UU
          }
        } catch (pU) {
          return {
            fulfilled: !1,
            reason: pU
          }
        }
      })))
    }
    class Hc {
      constructor(UU) {
        this.eventTarget = UU, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
      }
      static _getInstance(UU) {
        const pU = this.receivers.find((pU => pU.isListeningto(UU)));
        if (pU) return pU;
        const aU = new Hc(UU);
        return this.receivers.push(aU), aU
      }
      isListeningto(UU) {
        return this.eventTarget === UU
      }
      async handleEvent(UU) {
        const pU = UU,
          {
            eventId: aU,
            eventType: EU,
            data: cU
          } = pU.data,
          XU = this.handlersMap[EU];
        if (!(null === XU || void 0 === XU ? void 0 : XU.size)) return;
        pU.ports[0].postMessage({
          status: "ack",
          eventId: aU,
          eventType: EU
        });
        const dU = Array.from(XU).map((async UU => UU(pU.origin, cU))),
          HU = await dc(dU);
        pU.ports[0].postMessage({
          status: "done",
          eventId: aU,
          eventType: EU,
          response: HU
        })
      }
      _subscribe(UU, pU) {
        0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[UU] || (this.handlersMap[UU] = new Set), this.handlersMap[UU].add(pU)
      }
      _unsubscribe(UU, pU) {
        this.handlersMap[UU] && pU && this.handlersMap[UU].delete(pU), pU && 0 !== this.handlersMap[UU].size || delete this.handlersMap[UU], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
      }
    }

    function sc() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
        pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
        aU = "";
      for (let EU = 0; EU < pU; EU++) aU += Math.floor(10 * Math.random());
      return UU + aU
    }
    Hc.receivers = [];
    class hc {
      constructor(UU) {
        this.target = UU, this.handlers = new Set
      }
      removeMessageHandler(UU) {
        UU.messageChannel && (UU.messageChannel.port1.removeEventListener("message", UU.NA), UU.messageChannel.port1.close()), this.handlers.delete(UU)
      }
      async _send(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
        const EU = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
        if (!EU) throw new Error("connection_unavailable");
        let cU, XU;
        return new Promise(((dU, HU) => {
          const sU = sc("", 20);
          EU.port1.start();
          const hU = setTimeout((() => {
            HU(new Error("unsupported_event"))
          }), aU);
          XU = {
            messageChannel: EU,
            NA(UU) {
              const pU = UU;
              if (pU.data.eventId === sU) switch (pU.data.status) {
                case "ack":
                  clearTimeout(hU), cU = setTimeout((() => {
                    HU(new Error("timeout"))
                  }), 3e3);
                  break;
                case "done":
                  clearTimeout(cU), dU(pU.data.response);
                  break;
                default:
                  clearTimeout(hU), clearTimeout(cU), HU(new Error("invalid_response"))
              }
            }
          }, this.handlers.add(XU), EU.port1.addEventListener("message", XU.NA), this.target.postMessage({
            eventType: UU,
            eventId: sU,
            data: pU
          }, [EU.port2])
        })).finally((() => {
          XU && this.removeMessageHandler(XU)
        }))
      }
    }

    function Dc() {
      return window
    }

    function vc(UU) {
      Dc().location.href = UU
    }

    function Ac() {
      return "undefined" !== typeof Dc().WorkerGlobalScope && "function" === typeof Dc().importScripts
    }
    async function nc() {
      if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
      try {
        return (await navigator.serviceWorker.ready).active
      } catch (UU) {
        return null
      }
    }

    function Mc() {
      var UU;
      return (null === (UU = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === UU ? void 0 : UU.controller) || null
    }
    const Kc = "firebaseLocalStorageDb",
      Vc = "firebaseLocalStorage",
      bc = "fbase_key";
    class Cc {
      constructor(UU) {
        this.request = UU
      }
      toPromise() {
        return new Promise(((UU, pU) => {
          this.request.addEventListener("success", (() => {
            UU(this.request.result)
          })), this.request.addEventListener("error", (() => {
            pU(this.request.error)
          }))
        }))
      }
    }

    function rc(UU, pU) {
      return UU.transaction([Vc], pU ? "readwrite" : "readonly").objectStore(Vc)
    }

    function Tc() {
      const UU = indexedDB.deleteDatabase(Kc);
      return new Cc(UU).toPromise()
    }

    function fc() {
      const UU = indexedDB.open(Kc, 1);
      return new Promise(((pU, aU) => {
        UU.addEventListener("error", (() => {
          aU(UU.error)
        })), UU.addEventListener("upgradeneeded", (() => {
          const pU = UU.result;
          try {
            pU.createObjectStore(Vc, {
              keyPath: bc
            })
          } catch (EU) {
            aU(EU)
          }
        })), UU.addEventListener("success", (async () => {
          const aU = UU.result;
          aU.objectStoreNames.contains(Vc) ? pU(aU) : (aU.close(), await Tc(), pU(await fc()))
        }))
      }))
    }
    async function Wc(UU, pU, aU) {
      const EU = rc(UU, !0).put({
        [bc]: pU,
        value: aU
      });
      return new Cc(EU).toPromise()
    }
    async function qc(UU, pU) {
      const aU = rc(UU, !1).get(pU),
        EU = await new Cc(aU).toPromise();
      return void 0 === EU ? null : EU.value
    }

    function lc(UU, pU) {
      const aU = rc(UU, !0).delete(pU);
      return new Cc(aU).toPromise()
    }
    class Rc {
      constructor() {
        this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
      }
      async _openDb() {
        return this.db || (this.db = await fc()), this.db
      }
      async _withRetries(UU) {
        let pU = 0;
        for (;;) try {
          const pU = await this._openDb();
          return await UU(pU)
        } catch (aU) {
          if (pU++ > 3) throw aU;
          this.db && (this.db.close(), this.db = void 0)
        }
      }
      async initializeServiceWorkerMessaging() {
        return Ac() ? this.initializeReceiver() : this.initializeSender()
      }
      async initializeReceiver() {
        this.receiver = Hc._getInstance(Ac() ? self : null), this.receiver._subscribe("keyChanged", (async (UU, pU) => ({
          keyProcessed: (await this._poll()).includes(pU.key)
        }))), this.receiver._subscribe("ping", (async (UU, pU) => ["keyChanged"]))
      }
      async initializeSender() {
        var UU, pU;
        if (this.activeServiceWorker = await nc(), !this.activeServiceWorker) return;
        this.sender = new hc(this.activeServiceWorker);
        const aU = await this.sender._send("ping", {}, 800);
        aU && (null === (UU = aU[0]) || void 0 === UU ? void 0 : UU.fulfilled) && (null === (pU = aU[0]) || void 0 === pU ? void 0 : pU.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
      }
      async notifyServiceWorker(UU) {
        if (this.sender && this.activeServiceWorker && Mc() === this.activeServiceWorker) try {
          await this.sender._send("keyChanged", {
            key: UU
          }, this.serviceWorkerReceiverAvailable ? 800 : 50)
        } catch (pU) {}
      }
      async _isAvailable() {
        try {
          if (!indexedDB) return !1;
          const UU = await fc();
          return await Wc(UU, OE, "1"), await lc(UU, OE), !0
        } catch (UU) {}
        return !1
      }
      async _withPendingWrite(UU) {
        this.pendingWrites++;
        try {
          await UU()
        } finally {
          this.pendingWrites--
        }
      }
      async _set(UU, pU) {
        return this._withPendingWrite((async () => (await this._withRetries((aU => Wc(aU, UU, pU))), this.localCache[UU] = pU, this.notifyServiceWorker(UU))))
      }
      async _get(UU) {
        const pU = await this._withRetries((pU => qc(pU, UU)));
        return this.localCache[UU] = pU, pU
      }
      async _remove(UU) {
        return this._withPendingWrite((async () => (await this._withRetries((pU => lc(pU, UU))), delete this.localCache[UU], this.notifyServiceWorker(UU))))
      }
      async _poll() {
        const UU = await this._withRetries((UU => {
          const pU = rc(UU, !1).getAll();
          return new Cc(pU).toPromise()
        }));
        if (!UU) return [];
        if (0 !== this.pendingWrites) return [];
        const pU = [],
          aU = new Set;
        for (const {
            fbase_key: EU,
            value: cU
          }
          of UU) aU.add(EU), JSON.stringify(this.localCache[EU]) !== JSON.stringify(cU) && (this.notifyListeners(EU, cU), pU.push(EU));
        for (const EU of Object.keys(this.localCache)) this.localCache[EU] && !aU.has(EU) && (this.notifyListeners(EU, null), pU.push(EU));
        return pU
      }
      notifyListeners(UU, pU) {
        this.localCache[UU] = pU;
        const aU = this.listeners[UU];
        if (aU)
          for (const EU of Array.from(aU)) EU(pU)
      }
      startPolling() {
        this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
      }
      stopPolling() {
        this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
      }
      _addListener(UU, pU) {
        0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[UU] || (this.listeners[UU] = new Set, this._get(UU)), this.listeners[UU].add(pU)
      }
      _removeListener(UU, pU) {
        this.listeners[UU] && (this.listeners[UU].delete(pU), 0 === this.listeners[UU].size && delete this.listeners[UU]), 0 === Object.keys(this.listeners).length && this.stopPolling()
      }
    }
    Rc.type = "LOCAL";
    const Fc = Rc;

    function Pc(UU, pU) {
      return iU(UU, "POST", "/v2/accounts/mfaSignIn:start", SU(UU, pU))
    }

    function Ic(UU, pU) {
      return iU(UU, "POST", "/v2/accounts/mfaSignIn:finalize", SU(UU, pU))
    }

    function Zc(UU, pU) {
      return iU(UU, "POST", "/v2/accounts/mfaSignIn:finalize", SU(UU, pU))
    }
    const xc = 1e12;
    class zc {
      constructor(UU) {
        this.auth = UU, this.counter = xc, this._widgets = new Map
      }
      render(UU, pU) {
        const aU = this.counter;
        return this._widgets.set(aU, new Bc(UU, this.auth.name, pU || {})), this.counter++, aU
      }
      reset(UU) {
        var pU;
        const aU = UU || xc;
        null === (pU = this._widgets.get(aU)) || void 0 === pU || pU.delete(), this._widgets.delete(aU)
      }
      getResponse(UU) {
        var pU;
        const aU = UU || xc;
        return (null === (pU = this._widgets.get(aU)) || void 0 === pU ? void 0 : pU.getResponse()) || ""
      }
      async execute(UU) {
        var pU;
        const aU = UU || xc;
        return null === (pU = this._widgets.get(aU)) || void 0 === pU || pU.execute(), ""
      }
    }
    class Bc {
      constructor(UU, pU, aU) {
        this.params = aU, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
          this.execute()
        };
        const EU = "string" === typeof UU ? document.getElementById(UU) : UU;
        FU(EU, "argument-error", {
          appName: pU
        }), this.container = EU, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
      }
      getResponse() {
        return this.checkIfDeleted(), this.responseToken
      }
      delete() {
        this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
      }
      execute() {
        this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
          this.responseToken = uc(50);
          const {
            callback: UU,
            "expired-callback": pU
          } = this.params;
          if (UU) try {
            UU(this.responseToken)
          } catch (aU) {}
          this.timerId = window.setTimeout((() => {
            if (this.timerId = null, this.responseToken = null, pU) try {
              pU()
            } catch (aU) {}
            this.isVisible && this.execute()
          }), 6e4)
        }), 500))
      }
      checkIfDeleted() {
        if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
      }
    }

    function uc(UU) {
      const pU = [],
        aU = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
      for (let EU = 0; EU < UU; EU++) pU.push(aU.charAt(Math.floor(62 * Math.random())));
      return pU.join("")
    }
    const Yc = jp("rcb"),
      Nc = new uU(3e4, 6e4);
    class Lc {
      constructor() {
        var UU;
        this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (UU = Dc().grecaptcha) || void 0 === UU ? void 0 : UU.render)
      }
      load(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        return FU(Gc(pU), UU, "argument-error"), this.shouldResolveImmediately(pU) && Np(Dc().grecaptcha) ? Promise.resolve(Dc().grecaptcha) : new Promise(((aU, cU) => {
          const XU = Dc().setTimeout((() => {
            cU(WU(UU, "network-request-failed"))
          }), Nc.get());
          Dc()[Yc] = () => {
            Dc().clearTimeout(XU), delete Dc()[Yc];
            const EU = Dc().grecaptcha;
            if (!EU || !Np(EU)) return void cU(WU(UU, "internal-error"));
            const dU = EU.render;
            EU.render = (UU, pU) => {
              const aU = dU(UU, pU);
              return this.counter++, aU
            }, this.hostLanguage = pU, aU(EU)
          };
          ip(`https://www.google.com/recaptcha/api.js??${(0,EU.bb)({onload:Yc,render:"explicit",hl:pU})}`).catch((() => {
            clearTimeout(XU), cU(WU(UU, "internal-error"))
          }))
        }))
      }
      clearedOneInstance() {
        this.counter--
      }
      shouldResolveImmediately(UU) {
        var pU;
        return !!(null === (pU = Dc().grecaptcha) || void 0 === pU ? void 0 : pU.render) && (UU === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
      }
    }

    function Gc(UU) {
      return UU.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(UU)
    }
    class Sc {
      async load(UU) {
        return new zc(UU)
      }
      clearedOneInstance() {}
    }
    const ic = "recaptcha",
      jc = {
        theme: "light",
        type: "image"
      };
    class ec {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, jc),
          aU = arguments.length > 2 ? arguments[2] : void 0;
        this.parameters = pU, this.type = ic, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = yp(aU), this.isInvisible = "invisible" === this.parameters.size, FU("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
        const EU = "string" === typeof UU ? document.getElementById(UU) : UU;
        FU(EU, this.auth, "argument-error"), this.container = EU, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new Sc : new Lc, this.validateStartingState()
      }
      async verify() {
        this.assertNotDestroyed();
        const UU = await this.render(),
          pU = this.getAssertedRecaptcha(),
          aU = pU.getResponse(UU);
        return aU || new Promise((aU => {
          const EU = UU => {
            UU && (this.tokenChangeListeners.delete(EU), aU(UU))
          };
          this.tokenChangeListeners.add(EU), this.isInvisible && pU.execute(UU)
        }))
      }
      render() {
        try {
          this.assertNotDestroyed()
        } catch (UU) {
          return Promise.reject(UU)
        }
        return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((UU => {
          throw this.renderPromise = null, UU
        }))), this.renderPromise
      }
      _reset() {
        this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
      }
      clear() {
        this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((UU => {
          this.container.removeChild(UU)
        }))
      }
      validateStartingState() {
        FU(!this.parameters.sitekey, this.auth, "argument-error"), FU(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), FU("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
      }
      makeTokenCallback(UU) {
        return pU => {
          if (this.tokenChangeListeners.forEach((UU => UU(pU))), "function" === typeof UU) UU(pU);
          else if ("string" === typeof UU) {
            const aU = Dc()[UU];
            "function" === typeof aU && aU(pU)
          }
        }
      }
      assertNotDestroyed() {
        FU(!this.destroyed, this.auth, "internal-error")
      }
      async makeRenderPromise() {
        if (await this.init(), !this.widgetId) {
          let UU = this.container;
          if (!this.isInvisible) {
            const pU = document.createElement("div");
            UU.appendChild(pU), UU = pU
          }
          this.widgetId = this.getAssertedRecaptcha().render(UU, this.parameters)
        }
        return this.widgetId
      }
      async init() {
        FU(xU() && !Ac(), this.auth, "internal-error"), await Qc(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
        const UU = await Bp(this.auth);
        FU(UU, this.auth, "internal-error"), this.parameters.sitekey = UU
      }
      getAssertedRecaptcha() {
        return FU(this.recaptcha, this.auth, "internal-error"), this.recaptcha
      }
    }

    function Qc() {
      let UU = null;
      return new Promise((pU => {
        "complete" !== document.readyState ? (UU = () => pU(), window.addEventListener("load", UU)) : pU()
      })).catch((pU => {
        throw UU && window.removeEventListener("load", UU), pU
      }))
    }
    class tc {
      constructor(UU, pU) {
        this.verificationId = UU, this.onConfirmation = pU
      }
      confirm(UU) {
        const pU = Wa._fromVerification(this.verificationId, UU);
        return this.onConfirmation(pU)
      }
    }
    async function Jc(UU, pU, aU) {
      const cU = yp(UU),
        XU = await oc(cU, pU, (0, EU.F)(aU));
      return new tc(XU, (UU => ma(cU, UU)))
    }
    async function yc(UU, pU, aU) {
      const cU = (0, EU.F)(UU);
      await ka(!1, cU, "phone");
      const XU = await oc(cU.auth, pU, (0, EU.F)(aU));
      return new tc(XU, (UU => wa(cU, UU)))
    }
    async function kc(UU, pU, aU) {
      const cU = (0, EU.F)(UU),
        XU = await oc(cU.auth, pU, (0, EU.F)(aU));
      return new tc(XU, (UU => Oa(cU, UU)))
    }
    async function oc(UU, pU, aU) {
      var EU;
      const cU = await aU.verify();
      try {
        let XU;
        if (FU("string" === typeof cU, UU, "argument-error"), FU(aU.type === ic, UU, "argument-error"), XU = "string" === typeof pU ? {
            phoneNumber: pU
          } : pU, "session" in XU) {
          const pU = XU.session;
          if ("phoneNumber" in XU) {
            FU("enroll" === pU.type, UU, "internal-error");
            return (await yE(UU, {
              idToken: pU.credential,
              phoneEnrollmentInfo: {
                phoneNumber: XU.phoneNumber,
                recaptchaToken: cU
              }
            })).phoneSessionInfo.sessionInfo
          } {
            FU("signin" === pU.type, UU, "internal-error");
            const aU = (null === (EU = XU.multiFactorHint) || void 0 === EU ? void 0 : EU.uid) || XU.multiFactorUid;
            FU(aU, UU, "missing-multi-factor-info");
            return (await Pc(UU, {
              mfaPendingCredential: pU.credential,
              mfaEnrollmentId: aU,
              phoneSignInInfo: {
                recaptchaToken: cU
              }
            })).phoneResponseInfo.sessionInfo
          }
        } {
          const {
            sessionInfo: pU
          } = await ba(UU, {
            phoneNumber: XU.phoneNumber,
            recaptchaToken: cU
          });
          return pU
        }
      } finally {
        aU._reset()
      }
    }
    async function gc(UU, pU) {
      await ya((0, EU.F)(UU), pU)
    }
    class mc {
      constructor(UU) {
        this.providerId = mc.PROVIDER_ID, this.auth = yp(UU)
      }
      verifyPhoneNumber(UU, pU) {
        return oc(this.auth, UU, (0, EU.F)(pU))
      }
      static credential(UU, pU) {
        return Wa._fromVerification(UU, pU)
      }
      static credentialFromResult(UU) {
        const pU = UU;
        return mc.credentialFromTaggedObject(pU)
      }
      static credentialFromError(UU) {
        return mc.credentialFromTaggedObject(UU.customData || {})
      }
      static credentialFromTaggedObject(UU) {
        let {
          _tokenResponse: pU
        } = UU;
        if (!pU) return null;
        const {
          phoneNumber: aU,
          temporaryProof: EU
        } = pU;
        return aU && EU ? Wa._fromTokenResponse(aU, EU) : null
      }
    }

    function wc(UU, pU) {
      return pU ? Mp(pU) : (FU(UU._popupRedirectResolver, UU, "argument-error"), UU._popupRedirectResolver)
    }
    mc.PROVIDER_ID = "phone", mc.PHONE_SIGN_IN_METHOD = "phone";
    class Oc extends aa {
      constructor(UU) {
        super("custom", "custom"), this.params = UU
      }
      _getIdTokenResponse(UU) {
        return Ka(UU, this._buildIdpRequest())
      }
      _linkToIdToken(UU, pU) {
        return Ka(UU, this._buildIdpRequest(pU))
      }
      _getReauthenticationResolver(UU) {
        return Ka(UU, this._buildIdpRequest())
      }
      _buildIdpRequest(UU) {
        const pU = {
          requestUri: this.params.requestUri,
          sessionId: this.params.sessionId,
          postBody: this.params.postBody,
          tenantId: this.params.tenantId,
          pendingToken: this.params.pendingToken,
          returnSecureToken: !0,
          returnIdpCredential: !0
        };
        return UU && (pU.idToken = UU), pU
      }
    }

    function UX(UU) {
      return ga(UU.auth, new Oc(UU), UU.bypassAuthState)
    }

    function pX(UU) {
      const {
        auth: pU,
        user: aU
      } = UU;
      return FU(aU, pU, "internal-error"), oa(aU, new Oc(UU), UU.bypassAuthState)
    }
    async function aX(UU) {
      const {
        auth: pU,
        user: aU
      } = UU;
      return FU(aU, pU, "internal-error"), ya(aU, new Oc(UU), UU.bypassAuthState)
    }
    class EX {
      constructor(UU, pU, aU, EU) {
        let cU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.auth = UU, this.resolver = aU, this.user = EU, this.bypassAuthState = cU, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(pU) ? pU : [pU]
      }
      execute() {
        return new Promise((async (UU, pU) => {
          this.pendingPromise = {
            resolve: UU,
            reject: pU
          };
          try {
            this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
          } catch (aU) {
            this.reject(aU)
          }
        }))
      }
      async onAuthEvent(UU) {
        const {
          urlResponse: pU,
          sessionId: aU,
          postBody: EU,
          tenantId: cU,
          error: XU,
          type: dU
        } = UU;
        if (XU) return void this.reject(XU);
        const HU = {
          auth: this.auth,
          requestUri: pU,
          sessionId: aU,
          tenantId: cU || void 0,
          postBody: EU || void 0,
          user: this.user,
          bypassAuthState: this.bypassAuthState
        };
        try {
          this.resolve(await this.getIdpTask(dU)(HU))
        } catch (sU) {
          this.reject(sU)
        }
      }
      onError(UU) {
        this.reject(UU)
      }
      getIdpTask(UU) {
        switch (UU) {
          case "signInViaPopup":
          case "signInViaRedirect":
            return UX;
          case "linkViaPopup":
          case "linkViaRedirect":
            return aX;
          case "reauthViaPopup":
          case "reauthViaRedirect":
            return pX;
          default:
            fU(this.auth, "internal-error")
        }
      }
      resolve(UU) {
        IU(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(UU), this.unregisterAndCleanUp()
      }
      reject(UU) {
        IU(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(UU), this.unregisterAndCleanUp()
      }
      unregisterAndCleanUp() {
        this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
      }
    }
    const cX = new uU(2e3, 1e4);
    async function XX(UU, pU, aU) {
      const EU = yp(UU);
      lU(UU, pU, Ia);
      const cU = wc(EU, aU);
      return new sX(EU, "signInViaPopup", pU, cU).executeNotNull()
    }
    async function dX(UU, pU, aU) {
      const cU = (0, EU.F)(UU);
      lU(cU.auth, pU, Ia);
      const XU = wc(cU.auth, aU);
      return new sX(cU.auth, "reauthViaPopup", pU, XU, cU).executeNotNull()
    }
    async function HX(UU, pU, aU) {
      const cU = (0, EU.F)(UU);
      lU(cU.auth, pU, Ia);
      const XU = wc(cU.auth, aU);
      return new sX(cU.auth, "linkViaPopup", pU, XU, cU).executeNotNull()
    }
    class sX extends EX {
      constructor(UU, pU, aU, EU, cU) {
        super(UU, pU, EU, cU), this.provider = aU, this.authWindow = null, this.pollId = null, sX.currentPopupAction && sX.currentPopupAction.cancel(), sX.currentPopupAction = this
      }
      async executeNotNull() {
        const UU = await this.execute();
        return FU(UU, this.auth, "internal-error"), UU
      }
      async onExecution() {
        IU(1 === this.filter.length, "Popup operations only handle one event");
        const UU = sc();
        this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], UU), this.authWindow.associatedEvent = UU, this.resolver._originValidation(this.auth).catch((UU => {
          this.reject(UU)
        })), this.resolver._isIframeWebStorageSupported(this.auth, (UU => {
          UU || this.reject(WU(this.auth, "web-storage-unsupported"))
        })), this.pollUserCancellation()
      }
      get eventId() {
        var UU;
        return (null === (UU = this.authWindow) || void 0 === UU ? void 0 : UU.associatedEvent) || null
      }
      cancel() {
        this.reject(WU(this.auth, "cancelled-popup-request"))
      }
      cleanUp() {
        this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, sX.currentPopupAction = null
      }
      pollUserCancellation() {
        const UU = () => {
          var pU, aU;
          (null === (aU = null === (pU = this.authWindow) || void 0 === pU ? void 0 : pU.window) || void 0 === aU ? void 0 : aU.closed) ? this.pollId = window.setTimeout((() => {
            this.pollId = null, this.reject(WU(this.auth, "popup-closed-by-user"))
          }), 8e3): this.pollId = window.setTimeout(UU, cX.get())
        };
        UU()
      }
    }
    sX.currentPopupAction = null;
    const hX = "pendingRedirect",
      DX = new Map;
    class vX extends EX {
      constructor(UU, pU) {
        super(UU, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], pU, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
      }
      async execute() {
        let UU = DX.get(this.auth._key());
        if (!UU) {
          try {
            const pU = await AX(this.resolver, this.auth) ? await super.execute() : null;
            UU = () => Promise.resolve(pU)
          } catch (pU) {
            UU = () => Promise.reject(pU)
          }
          DX.set(this.auth._key(), UU)
        }
        return this.bypassAuthState || DX.set(this.auth._key(), (() => Promise.resolve(null))), UU()
      }
      async onAuthEvent(UU) {
        if ("signInViaRedirect" === UU.type) return super.onAuthEvent(UU);
        if ("unknown" !== UU.type) {
          if (UU.eventId) {
            const pU = await this.auth._redirectUserForId(UU.eventId);
            if (pU) return this.user = pU, super.onAuthEvent(UU);
            this.resolve(null)
          }
        } else this.resolve(null)
      }
      async onExecution() {}
      cleanUp() {}
    }
    async function AX(UU, pU) {
      const aU = VX(pU),
        EU = KX(UU);
      if (!await EU._isAvailable()) return !1;
      const cU = "true" === await EU._get(aU);
      return await EU._remove(aU), cU
    }
    async function nX(UU, pU) {
      return KX(UU)._set(VX(pU), "true")
    }

    function MX(UU, pU) {
      DX.set(UU._key(), pU)
    }

    function KX(UU) {
      return Mp(UU._redirectPersistence)
    }

    function VX(UU) {
      return bp(hX, UU.config.apiKey, UU.name)
    }

    function bX(UU, pU, aU) {
      return CX(UU, pU, aU)
    }
    async function CX(UU, pU, aU) {
      const EU = yp(UU);
      lU(UU, pU, Ia), await EU._initializationPromise;
      const cU = wc(EU, aU);
      return await nX(cU, EU), cU._openRedirect(EU, pU, "signInViaRedirect")
    }

    function rX(UU, pU, aU) {
      return TX(UU, pU, aU)
    }
    async function TX(UU, pU, aU) {
      const cU = (0, EU.F)(UU);
      lU(cU.auth, pU, Ia), await cU.auth._initializationPromise;
      const XU = wc(cU.auth, aU);
      await nX(XU, cU.auth);
      const dU = await RX(cU);
      return XU._openRedirect(cU.auth, pU, "reauthViaRedirect", dU)
    }

    function fX(UU, pU, aU) {
      return WX(UU, pU, aU)
    }
    async function WX(UU, pU, aU) {
      const cU = (0, EU.F)(UU);
      lU(cU.auth, pU, Ia), await cU.auth._initializationPromise;
      const XU = wc(cU.auth, aU);
      await ka(!1, cU, pU.providerId), await nX(XU, cU.auth);
      const dU = await RX(cU);
      return XU._openRedirect(cU.auth, pU, "linkViaRedirect", dU)
    }
    async function qX(UU, pU) {
      return await yp(UU)._initializationPromise, lX(UU, pU, !1)
    }
    async function lX(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const EU = yp(UU),
        cU = wc(EU, pU),
        XU = new vX(EU, cU, aU),
        dU = await XU.execute();
      return dU && !aU && (delete dU.user._redirectEventId, await EU._persistUserIfCurrent(dU.user), await EU._setRedirectUser(null, pU)), dU
    }
    async function RX(UU) {
      const pU = sc(`${UU.uid}:::`);
      return UU._redirectEventId = pU, await UU.auth._setRedirectUser(UU), await UU.auth._persistUserIfCurrent(UU), pU
    }
    class FX {
      constructor(UU) {
        this.auth = UU, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
      }
      registerConsumer(UU) {
        this.consumers.add(UU), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, UU) && (this.sendToConsumer(this.queuedRedirectEvent, UU), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
      }
      unregisterConsumer(UU) {
        this.consumers.delete(UU)
      }
      onEvent(UU) {
        if (this.hasEventBeenHandled(UU)) return !1;
        let pU = !1;
        return this.consumers.forEach((aU => {
          this.isEventForConsumer(UU, aU) && (pU = !0, this.sendToConsumer(UU, aU), this.saveEventToCache(UU))
        })), this.hasHandledPotentialRedirect || !ZX(UU) || (this.hasHandledPotentialRedirect = !0, pU || (this.queuedRedirectEvent = UU, pU = !0)), pU
      }
      sendToConsumer(UU, pU) {
        var aU;
        if (UU.error && !IX(UU)) {
          const EU = (null === (aU = UU.error.code) || void 0 === aU ? void 0 : aU.split("auth/")[1]) || "internal-error";
          pU.onError(WU(this.auth, EU))
        } else pU.onAuthEvent(UU)
      }
      isEventForConsumer(UU, pU) {
        const aU = null === pU.eventId || !!UU.eventId && UU.eventId === pU.eventId;
        return pU.filter.includes(UU.type) && aU
      }
      hasEventBeenHandled(UU) {
        return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(PX(UU))
      }
      saveEventToCache(UU) {
        this.cachedEventUids.add(PX(UU)), this.lastProcessedEventTime = Date.now()
      }
    }

    function PX(UU) {
      return [UU.type, UU.eventId, UU.sessionId, UU.tenantId].filter((UU => UU)).join("-")
    }

    function IX(UU) {
      let {
        type: pU,
        error: aU
      } = UU;
      return "unknown" === pU && "auth/no-auth-event" === (null === aU || void 0 === aU ? void 0 : aU.code)
    }

    function ZX(UU) {
      switch (UU.type) {
        case "signInViaRedirect":
        case "linkViaRedirect":
        case "reauthViaRedirect":
          return !0;
        case "unknown":
          return IX(UU);
        default:
          return !1
      }
    }
    async function xX(UU) {
      return iU(UU, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    const zX = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
      BX = /^https?/;
    async function uX(UU) {
      if (UU.config.emulator) return;
      const {
        authorizedDomains: pU
      } = await xX(UU);
      for (const EU of pU) try {
        if (YX(EU)) return
      } catch (aU) {}
      fU(UU, "unauthorized-domain")
    }

    function YX(UU) {
      const pU = ZU(),
        {
          protocol: aU,
          hostname: EU
        } = new URL(pU);
      if (UU.startsWith("chrome-extension://")) {
        const cU = new URL(UU);
        return "" === cU.hostname && "" === EU ? "chrome-extension:" === aU && UU.replace("chrome-extension://", "") === pU.replace("chrome-extension://", "") : "chrome-extension:" === aU && cU.hostname === EU
      }
      if (!BX.test(aU)) return !1;
      if (zX.test(UU)) return EU === UU;
      const cU = UU.replace(/\./g, "\\.");
      return new RegExp("^(.+\\." + cU + "|" + cU + ")$", "i").test(EU)
    }
    const NX = new uU(3e4, 6e4);

    function LX() {
      const UU = Dc().___jsl;
      if (null === UU || void 0 === UU ? void 0 : UU.H)
        for (const pU of Object.keys(UU.H))
          if (UU.H[pU].r = UU.H[pU].r || [], UU.H[pU].L = UU.H[pU].L || [], UU.H[pU].r = [...UU.H[pU].L], UU.CP)
            for (let aU = 0; aU < UU.CP.length; aU++) UU.CP[aU] = null
    }

    function GX(UU) {
      return new Promise(((pU, aU) => {
        var EU, cU, XU;

        function dU() {
          LX(), gapi.load("gapi.iframes", {
            callback: () => {
              pU(gapi.iframes.getContext())
            },
            ontimeout: () => {
              LX(), aU(WU(UU, "network-request-failed"))
            },
            timeout: NX.get()
          })
        }
        if (null === (cU = null === (EU = Dc().gapi) || void 0 === EU ? void 0 : EU.iframes) || void 0 === cU ? void 0 : cU.Iframe) pU(gapi.iframes.getContext());
        else {
          if (!(null === (XU = Dc().gapi) || void 0 === XU ? void 0 : XU.load)) {
            const pU = jp("iframefcb");
            return Dc()[pU] = () => {
              gapi.load ? dU() : aU(WU(UU, "network-request-failed"))
            }, ip(`https://apis.google.com/js/api.js?onload=${pU}`).catch((UU => aU(UU)))
          }
          dU()
        }
      })).catch((UU => {
        throw SX = null, UU
      }))
    }
    let SX = null;

    function iX(UU) {
      return SX = SX || GX(UU), SX
    }
    const jX = new uU(5e3, 15e3),
      eX = {
        style: {
          position: "absolute",
          top: "-100px",
          width: "1px",
          height: "1px"
        },
        "aria-hidden": "true",
        tabindex: "-1"
      },
      QX = new Map([
        ["identitytoolkit.googleapis.com", "p"],
        ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
        ["test-identitytoolkit.sandbox.googleapis.com", "t"]
      ]);

    function tX(UU) {
      const pU = UU.config;
      FU(pU.authDomain, UU, "auth-domain-config-required");
      const aU = pU.emulator ? YU(pU, "emulator/auth/iframe") : `https://${UU.config.authDomain}/__/auth/iframe`,
        XU = {
          apiKey: pU.apiKey,
          appName: UU.name,
          v: cU.f
        },
        dU = QX.get(UU.config.apiHost);
      dU && (XU.eid = dU);
      const HU = UU._getFrameworks();
      return HU.length && (XU.fw = HU.join(",")), `${aU}?${(0,EU.bb)(XU).slice(1)}`
    }
    async function JX(UU) {
      const pU = await iX(UU),
        aU = Dc().gapi;
      return FU(aU, UU, "internal-error"), pU.open({
        where: document.body,
        url: tX(UU),
        messageHandlersFilter: aU.iframes.CROSS_ORIGIN_IFRAMES_FILTER,
        attributes: eX,
        dontclear: !0
      }, (pU => new Promise((async (aU, EU) => {
        await pU.restyle({
          setHideOnLeave: !1
        });
        const cU = WU(UU, "network-request-failed"),
          XU = Dc().setTimeout((() => {
            EU(cU)
          }), jX.get());

        function dU() {
          Dc().clearTimeout(XU), aU(pU)
        }
        pU.ping(dU).then(dU, (() => {
          EU(cU)
        }))
      }))))
    }
    const yX = {
      location: "yes",
      resizable: "yes",
      statusbar: "yes",
      toolbar: "no"
    };
    class kX {
      constructor(UU) {
        this.window = UU, this.associatedEvent = null
      }
      close() {
        if (this.window) try {
          this.window.close()
        } catch (UU) {}
      }
    }

    function oX(UU, pU, aU) {
      let cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
        XU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
      const dU = Math.max((window.screen.availHeight - XU) / 2, 0).toString(),
        HU = Math.max((window.screen.availWidth - cU) / 2, 0).toString();
      let sU = "";
      const hU = Object.assign(Object.assign({}, yX), {
          width: cU.toString(),
          height: XU.toString(),
          top: dU,
          left: HU
        }),
        DU = (0, EU.J)().toLowerCase();
      aU && (sU = Wp(DU) ? "_blank" : aU), Tp(DU) && (pU = pU || "http://localhost", hU.scrollbars = "yes");
      const vU = Object.entries(hU).reduce(((UU, pU) => {
        let [aU, EU] = pU;
        return `${UU}${aU}=${EU},`
      }), "");
      if (Ip(DU) && "_self" !== sU) return gX(pU || "", sU), new kX(null);
      const AU = window.open(pU || "", sU, vU);
      FU(AU, UU, "popup-blocked");
      try {
        AU.focus()
      } catch (nU) {}
      return new kX(AU)
    }

    function gX(UU, pU) {
      const aU = document.createElement("a");
      aU.href = UU, aU.target = pU;
      const EU = document.createEvent("MouseEvent");
      EU.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), aU.dispatchEvent(EU)
    }
    const mX = encodeURIComponent("fac");
    async function wX(UU, pU, aU, XU, dU, HU) {
      FU(UU.config.authDomain, UU, "auth-domain-config-required"), FU(UU.config.apiKey, UU, "invalid-api-key");
      const sU = {
        apiKey: UU.config.apiKey,
        appName: UU.name,
        authType: aU,
        redirectUrl: XU,
        v: cU.f,
        eventId: dU
      };
      if (pU instanceof Ia) {
        pU.setDefaultLanguage(UU.languageCode), sU.providerId = pU.providerId || "", (0, EU.O)(pU.getCustomParameters()) || (sU.customParameters = JSON.stringify(pU.getCustomParameters()));
        for (const [UU, pU] of Object.entries(HU || {})) sU[UU] = pU
      }
      if (pU instanceof Za) {
        const UU = pU.getScopes().filter((UU => "" !== UU));
        UU.length > 0 && (sU.scopes = UU.join(","))
      }
      UU.tenantId && (sU.tid = UU.tenantId);
      const hU = sU;
      for (const EU of Object.keys(hU)) void 0 === hU[EU] && delete hU[EU];
      const DU = await UU._getAppCheckToken(),
        vU = DU ? `#${mX}=${encodeURIComponent(DU)}` : "";
      return `${OX(UU)}?${(0,EU.bb)(hU).slice(1)}${vU}`
    }

    function OX(UU) {
      let {
        config: pU
      } = UU;
      return pU.emulator ? YU(pU, "emulator/auth/handler") : `https://${pU.authDomain}/__/auth/handler`
    }
    const Ud = "webStorageSupport";
    const pd = class {
      constructor() {
        this.eventManagers = {}, this.iframes = {}, this.originValidationPromises = {}, this._redirectPersistence = Xc, this._completeRedirectFn = lX, this._overrideRedirectResult = MX
      }
      async _openPopup(UU, pU, aU, EU) {
        var cU;
        IU(null === (cU = this.eventManagers[UU._key()]) || void 0 === cU ? void 0 : cU.manager, "_initialize() not called before _openPopup()");
        return oX(UU, await wX(UU, pU, aU, ZU(), EU), sc())
      }
      async _openRedirect(UU, pU, aU, EU) {
        await this._originValidation(UU);
        return vc(await wX(UU, pU, aU, ZU(), EU)), new Promise((() => {}))
      }
      _initialize(UU) {
        const pU = UU._key();
        if (this.eventManagers[pU]) {
          const {
            manager: UU,
            promise: aU
          } = this.eventManagers[pU];
          return UU ? Promise.resolve(UU) : (IU(aU, "If manager is not set, promise should be"), aU)
        }
        const aU = this.initAndGetManager(UU);
        return this.eventManagers[pU] = {
          promise: aU
        }, aU.catch((() => {
          delete this.eventManagers[pU]
        })), aU
      }
      async initAndGetManager(UU) {
        const pU = await JX(UU),
          aU = new FX(UU);
        return pU.register("authEvent", (pU => {
          FU(null === pU || void 0 === pU ? void 0 : pU.authEvent, UU, "invalid-auth-event");
          return {
            status: aU.onEvent(pU.authEvent) ? "ACK" : "ERROR"
          }
        }), gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER), this.eventManagers[UU._key()] = {
          manager: aU
        }, this.iframes[UU._key()] = pU, aU
      }
      _isIframeWebStorageSupported(UU, pU) {
        this.iframes[UU._key()].send(Ud, {
          type: Ud
        }, (aU => {
          var EU;
          const cU = null === (EU = null === aU || void 0 === aU ? void 0 : aU[0]) || void 0 === EU ? void 0 : EU[Ud];
          void 0 !== cU && pU(!!cU), fU(UU, "internal-error")
        }), gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)
      }
      _originValidation(UU) {
        const pU = UU._key();
        return this.originValidationPromises[pU] || (this.originValidationPromises[pU] = uX(UU)), this.originValidationPromises[pU]
      }
      get _shouldInitProactively() {
        return Zp() || fp() || Pp()
      }
    };
    class Ed {
      constructor(UU) {
        this.factorId = UU
      }
      _process(UU, pU, aU) {
        switch (pU.type) {
          case "enroll":
            return this._finalizeEnroll(UU, pU.credential, aU);
          case "signin":
            return this._finalizeSignIn(UU, pU.credential);
          default:
            return PU("unexpected MultiFactorSessionType")
        }
      }
    }
    class cd extends Ed {
      constructor(UU) {
        super("phone"), this.credential = UU
      }
      static _fromCredential(UU) {
        return new cd(UU)
      }
      _finalizeEnroll(UU, pU, aU) {
        return kE(UU, {
          idToken: pU,
          displayName: aU,
          phoneVerificationInfo: this.credential._makeVerificationRequest()
        })
      }
      _finalizeSignIn(UU, pU) {
        return Ic(UU, {
          mfaPendingCredential: pU,
          phoneVerificationInfo: this.credential._makeVerificationRequest()
        })
      }
    }
    class Xd {
      constructor() {}
      static assertion(UU) {
        return cd._fromCredential(UU)
      }
    }
    Xd.FACTOR_ID = "phone";
    class dd {
      static assertionForEnrollment(UU, pU) {
        return Hd._fromSecret(UU, pU)
      }
      static assertionForSignIn(UU, pU) {
        return Hd._fromEnrollmentId(UU, pU)
      }
      static async generateSecret(UU) {
        const pU = UU;
        FU("undefined" !== typeof pU.auth, "internal-error");
        const aU = await (EU = pU.auth, cU = {
          idToken: pU.credential,
          totpEnrollmentInfo: {}
        }, iU(EU, "POST", "/v2/accounts/mfaEnrollment:start", SU(EU, cU)));
        var EU, cU;
        return sd._fromStartTotpMfaEnrollmentResponse(aU, pU.auth)
      }
    }
    dd.FACTOR_ID = "totp";
    class Hd extends Ed {
      constructor(UU, pU, aU) {
        super("totp"), this.otp = UU, this.enrollmentId = pU, this.secret = aU
      }
      static _fromSecret(UU, pU) {
        return new Hd(pU, void 0, UU)
      }
      static _fromEnrollmentId(UU, pU) {
        return new Hd(pU, UU)
      }
      async _finalizeEnroll(UU, pU, aU) {
        return FU("undefined" !== typeof this.secret, UU, "argument-error"), oE(UU, {
          idToken: pU,
          displayName: aU,
          totpVerificationInfo: this.secret._makeTotpVerificationInfo(this.otp)
        })
      }
      async _finalizeSignIn(UU, pU) {
        FU(void 0 !== this.enrollmentId && void 0 !== this.otp, UU, "argument-error");
        const aU = {
          verificationCode: this.otp
        };
        return Zc(UU, {
          mfaPendingCredential: pU,
          mfaEnrollmentId: this.enrollmentId,
          totpVerificationInfo: aU
        })
      }
    }
    class sd {
      constructor(UU, pU, aU, EU, cU, XU, dU) {
        this.sessionInfo = XU, this.auth = dU, this.secretKey = UU, this.hashingAlgorithm = pU, this.codeLength = aU, this.codeIntervalSeconds = EU, this.enrollmentCompletionDeadline = cU
      }
      static _fromStartTotpMfaEnrollmentResponse(UU, pU) {
        return new sd(UU.totpSessionInfo.sharedSecretKey, UU.totpSessionInfo.hashingAlgorithm, UU.totpSessionInfo.verificationCodeLength, UU.totpSessionInfo.periodSec, new Date(UU.totpSessionInfo.finalizeEnrollmentTime).toUTCString(), UU.totpSessionInfo.sessionInfo, pU)
      }
      _makeTotpVerificationInfo(UU) {
        return {
          sessionInfo: this.sessionInfo,
          verificationCode: UU
        }
      }
      generateQrCodeUrl(UU, pU) {
        var aU;
        let EU = !1;
        return (hd(UU) || hd(pU)) && (EU = !0), EU && (hd(UU) && (UU = (null === (aU = this.auth.currentUser) || void 0 === aU ? void 0 : aU.email) || "unknownuser"), hd(pU) && (pU = this.auth.name)), `otpauth://totp/${pU}:${UU}?secret=${this.secretKey}&issuer=${pU}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`
      }
    }

    function hd(UU) {
      return "undefined" === typeof UU || 0 === (null === UU || void 0 === UU ? void 0 : UU.length)
    }
    var Dd = "@firebase/auth",
      vd = "0.23.2";
    class Ad {
      constructor(UU) {
        this.auth = UU, this.internalListeners = new Map
      }
      getUid() {
        var UU;
        return this.assertAuthConfigured(), (null === (UU = this.auth.currentUser) || void 0 === UU ? void 0 : UU.uid) || null
      }
      async getToken(UU) {
        if (this.assertAuthConfigured(), await this.auth._initializationPromise, !this.auth.currentUser) return null;
        return {
          accessToken: await this.auth.currentUser.getIdToken(UU)
        }
      }
      addAuthTokenListener(UU) {
        if (this.assertAuthConfigured(), this.internalListeners.has(UU)) return;
        const pU = this.auth.onIdTokenChanged((pU => {
          UU((null === pU || void 0 === pU ? void 0 : pU.stsTokenManager.accessToken) || null)
        }));
        this.internalListeners.set(UU, pU), this.updateProactiveRefresh()
      }
      removeAuthTokenListener(UU) {
        this.assertAuthConfigured();
        const pU = this.internalListeners.get(UU);
        pU && (this.internalListeners.delete(UU), pU(), this.updateProactiveRefresh())
      }
      assertAuthConfigured() {
        FU(this.auth._initializationPromise, "dependent-sdk-initialized-before-auth")
      }
      updateProactiveRefresh() {
        this.internalListeners.size > 0 ? this.auth._startProactiveRefresh() : this.auth._stopProactiveRefresh()
      }
    }

    function nd(UU) {
      switch (UU) {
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
    const Md = (0, EU.E)("authIdTokenMaxAge") || 300;
    let Kd = null;
    const Vd = UU => async pU => {
      const aU = pU && await pU.getIdTokenResult(),
        EU = aU && ((new Date).getTime() - Date.parse(aU.issuedAtTime)) / 1e3;
      if (EU && EU > Md) return;
      const cU = null === aU || void 0 === aU ? void 0 : aU.token;
      Kd !== cU && (Kd = cU, await fetch(UU, {
        method: cU ? "POST" : "DELETE",
        headers: cU ? {
          Authorization: `Bearer ${cU}`
        } : {}
      }))
    };

    function bd() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, cU.J)();
      const pU = (0, cU.y)(UU, "auth");
      if (pU.isInitialized()) return pU.getImmediate();
      const aU = op(UU, {
          popupRedirectResolver: pd,
          persistence: [Fc, Ec, Xc]
        }),
        XU = (0, EU.E)("authTokenSyncURL");
      if (XU) {
        const UU = Vd(XU);
        LE(aU, UU, (() => UU(aU.currentUser))), NE(aU, (pU => UU(pU)))
      }
      const dU = (0, EU.A)("auth");
      return dU && mp(aU, `http://${dU}`), aU
    }
    var Cd;
    Cd = "Browser", (0, cU.A)(new HU.e("auth", ((UU, pU) => {
      let {
        options: aU
      } = pU;
      const EU = UU.getProvider("app").getImmediate(),
        cU = UU.getProvider("heartbeat"),
        XU = UU.getProvider("app-check-internal"),
        {
          apiKey: dU,
          authDomain: HU
        } = EU.options;
      FU(dU && !dU.includes(":"), "invalid-api-key", {
        appName: EU.name
      });
      const sU = {
          apiKey: dU,
          authDomain: HU,
          clientPlatform: Cd,
          apiHost: "identitytoolkit.googleapis.com",
          tokenApiHost: "securetoken.googleapis.com",
          apiScheme: "https",
          sdkClientVersion: zp(Cd)
        },
        hU = new Jp(EU, cU, XU, sU);
      return gp(hU, aU), hU
    }), "PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((UU, pU, aU) => {
      UU.getProvider("auth-internal").initialize()
    }))), (0, cU.A)(new HU.e("auth-internal", (UU => (UU => new Ad(UU))(yp(UU.getProvider("auth").getImmediate()))), "PRIVATE").setInstantiationMode("EXPLICIT")), (0, cU.P)(Dd, vd, nd(Cd)), (0, cU.P)(Dd, vd, "esm2017")
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);