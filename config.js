/* ============================================================
   SplitUp — your settings.  This is the ONLY file you edit.
   ============================================================

   LEAVE IT AS IT IS  -> the app still works, but only on this
                         one phone/browser (no sharing).

   FILL IT IN         -> every friend with the invite link sees
                         the same live ledger, updating instantly.

   How to fill it in (one time, about 5 minutes, free):

   1. Go to  https://console.firebase.google.com
   2. "Create a project"  ->  give it any name  ->  you can turn
      Google Analytics OFF.
   3. In the left menu: Build -> Firestore Database -> Create
      database -> start in *production mode* -> pick a location
      (asia-south1 is Mumbai).
   4. In the left menu: Build -> Authentication -> Get started ->
      Sign-in method -> Anonymous -> Enable -> Save.
   5. Firestore Database -> Rules tab -> delete what is there,
      paste everything from the file firestore.rules -> Publish.
   6. Project settings (gear icon, top left) -> scroll down ->
      "Your apps" -> click the  </>  (Web) icon -> give it a
      nickname -> Register app.
   7. Firebase shows you a block that looks exactly like the one
      below. Copy YOUR values over these placeholder ones.

   You do NOT need billing. The free tier is far more than enough.
   ============================================================ */

window.SPLITUP_CONFIG = {

  firebase: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  },

  /* Default currency for new trips.
     INR, USD, EUR, GBP, AED, SGD, AUD, JPY, THB, LKR, NPR */
  defaultCurrency: "INR",

  /* Name shown at the top of the app. */
  appName: "SplitUp"
};
