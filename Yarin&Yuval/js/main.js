// ==================================================
// FIREBASE INIT
// ==================================================
const firebaseConfig = {
  apiKey: "AIzaSyDCeCrQKQgHgk7LU3gkNs89GIKB6idzyko",
  authDomain: "yarin-yuval.firebaseapp.com",
  databaseURL: "https://yarin-yuval-default-rtdb.firebaseio.com",
  projectId: "yarin-yuval",
  storageBucket: "yarin-yuval.appspot.com",
  messagingSenderId: "873701378732",
  appId: "1:873701378732:web:2e3091005863ff34bdad09",
};

firebase.initializeApp(firebaseConfig);

window.db = firebase.database();

const auth = firebase.auth();

// ==================================================
// LOGIN
// ==================================================
function logIn() {
  const email = document.getElementById("emailLogIn")?.value.trim();
  const password = document.getElementById("passwordLogIn")?.value.trim();
  const errorBox = document.getElementById("errorLogin");

  if (!email || !password) {
    if (errorBox) {
      errorBox.textContent = "נא למלא אימייל וסיסמה";
      errorBox.classList.remove("hidden");
    }
    return;
  }

  if (errorBox) errorBox.classList.add("hidden");

  auth.signInWithEmailAndPassword(email, password)
    .then(() => {
      window.location.href = "index.html";
    })
    .catch(() => {
      if (errorBox) {
        errorBox.textContent = "אימייל או סיסמה שגויים";
        errorBox.classList.remove("hidden");
      }
    });
}

// ==================================================
// SIGN UP
// ==================================================
function sign() {
  const email = document.getElementById("email")?.value.trim();
  const password = document.getElementById("password")?.value.trim();
  const errorBox = document.getElementById("errorSign");

  if (!email || !password) {
    if (errorBox) {
      errorBox.textContent = "נא למלא אימייל וסיסמה";
      errorBox.classList.remove("hidden");
    }
    return;
  }

  if (errorBox) errorBox.classList.add("hidden");

  auth.createUserWithEmailAndPassword(email, password)
    .then((cred) => {
      db.ref("users/" + cred.user.uid).set({
        uid: cred.user.uid,
        email: cred.user.email,
        createdAt: new Date().toISOString(),
      });
      window.location.href = "index.html";
    })
    .catch((err) => {
      if (errorBox) {
        errorBox.textContent = err.message;
        errorBox.classList.remove("hidden");
      }
    });
}

// ==================================================
// LOGOUT
// ==================================================
function logoutUser() {
  auth.signOut().then(() => {
    window.location.href = "index.html";
  });
}

// ==================================================
// NAVBAR AUTH BUTTON (התחבר / התנתק)
// ==================================================
auth.onAuthStateChanged((user) => {

  const authBtn   = document.getElementById("authAction");
  const emailText = document.getElementById("userEmailDisplay");

  if (!authBtn) return;

  if (user) {
    authBtn.textContent = "התנתק";
    authBtn.href = "#";
    authBtn.classList.add("text-danger");
    authBtn.classList.remove("text-success");

    if (emailText) {
      emailText.textContent = user.email.split("@")[0];
    }
    

    authBtn.onclick = (e) => {
      e.preventDefault();
      logoutUser();
    };

    
  } else {
    authBtn.textContent = "התחבר";
    authBtn.href = "login.html";
    authBtn.classList.add("text-success");
    authBtn.classList.remove("text-danger");

    if (emailText) emailText.textContent = "אורח";
    authBtn.onclick = null;
  }
});

// ==================================================
// FORGOT PASSWORD UI
// ==================================================
function openForgot() {
  document.getElementById("loginBlock")?.classList.add("hidden");
  document.getElementById("signBlock")?.classList.add("hidden");
  document.getElementById("forgotBlock")?.classList.remove("hidden");
}

function backToLogin() {
  document.getElementById("forgotBlock")?.classList.add("hidden");
  document.getElementById("signBlock")?.classList.add("hidden");
  document.getElementById("loginBlock")?.classList.remove("hidden");
}

// ==================================================
// RESET PASSWORD
// ==================================================
function resetPassword() {
  const email = document.getElementById("resetEmail")?.value.trim();
  if (!email) return;

  auth.sendPasswordResetEmail(email)
    .then(() => showToast("toastSuccess"))
    .catch((err) => {
      const txt = document.getElementById("toastErrorText");
      if (txt) txt.textContent = err.message;
      showToast("toastError");
    });
}

// ==================================================
// TOAST
// ==================================================
function showToast(id) {
  const el = document.getElementById(id);
  if (!el) return;
  new bootstrap.Toast(el).show();
}



// ================= PAGE GUARD (data.html) =================
auth.onAuthStateChanged((user) => {

  // מזהים שאנחנו בעמוד data.html
  if (window.location.pathname.includes("data.html")) {

    if (!user) {
      // ❌ לא מחובר → חסימה
      window.location.href = "auth-required..html";
    } else {
      // ✔ מחובר → טוען מידע של המשתמש
      loadUserData(user.uid);
    }
  }

});

function loadUserData(uid) {

  const ref = firebase.database().ref("fromAltera");

  ref.on("value", (snapshot) => {
    const data = snapshot.val();
    if (!data) return;

    // === תיקון זווית ===
    const OFFSET_A = 82;
    let angleA = "--";

    if (data.A !== undefined && data.A !== null) {
      angleA = Number(data.A) - OFFSET_A;
    }

    document.getElementById("A").textContent = angleA;

    document.getElementById("B").textContent =
      data.B ?? "--";

    document.getElementById("T").textContent =
      data.T ?? "--";

    document.getElementById("H").textContent =
      data.H ?? "--";

    if (data.lastUpdate) {
      document.getElementById("lastUpdate").textContent =
        new Date(data.lastUpdate).toLocaleTimeString("he-IL");
    }
  });
}

// ==================================================
// 🔥 FROM ALTERA – חיישנים בזמן אמת
// A = זווית | B = גובה מים | C = ערך נוסף
// ==================================================


document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // ⛔ עוצר ריענון עמוד

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      alert("אנא מלא את כל השדות");
      return;
    }

    const user = firebase.auth().currentUser;

    if (!user) {
      alert("יש להתחבר כדי לשלוח הודעה");
      window.location.href = "login.html";
      return;
    }

    const data = {
      name,
      email,
      message,
      uid: user.uid,
      createdAt: Date.now()
    };

    firebase.database()
      .ref("messages")
      .push(data)
      .then(() => {
        alert("ההודעה נשלחה בהצלחה ✅");
        form.reset();
      })
      .catch((err) => {
        console.error(err);
        alert("שגיאה בשליחת ההודעה ❌");
      });
  });

});





