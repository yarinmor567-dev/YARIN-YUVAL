const firebaseConfig = {
    apiKey: "AIzaSyDCeCrQKQgHgk7LU3gkNs89GIKB6idzyko",
    authDomain: "yarin-yuval.firebaseapp.com",
    databaseURL: "https://yarin-yuval-default-rtdb.firebaseio.com",
    projectId: "yarin-yuval",
    storageBucket: "yarin-yuval.appspot.com",
    messagingSenderId: "873701378732",
    appId: "1:873701378732:web:2e3091005863ff34bdad09",
    measurementId: "G-G5FDNBESJ3"
  };

  firebase.initializeApp(firebaseConfig);

  firebase.auth().onAuthStateChanged((user) => {
    const emailBox = document.getElementById("userEmail");

    if (!user) {
      window.location.href = "login.html";
    } else {
      emailBox.textContent = "מחובר כ־ " + user.email;
    }
  });

  function logoutUser() {
    firebase.auth().signOut()
      .then(() => window.location.href = "index.html")
      .catch((err) => alert("שגיאה בהתנתקות: " + err.message));
  }