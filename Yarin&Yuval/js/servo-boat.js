  const db = window.db;
  const stateText = document.getElementById("stateText");

  // נתיבים (מומלץ להפריד!)
  const MOVE_PATH  = "/toAltera";
  const TURN_PATH  = "/toAltera";

  // ערכים – תתאים אם צריך
  const MOVE = {
    FORWARD: 3,
    STOP: 0,
    REVERSE: 7
  };

  const TURN = {
    LEFT: 65,
    STRAIGHT: 64,
    RIGHT: 67
  };

  async function send(path, val, label) {
    try {
      await db.ref(path).set(val);
      stateText.textContent = `${label} (${val})`;
    } catch (err) {
      console.error(err);
      stateText.textContent = "שגיאה ❌";
    }
  }

  // תנועה
  document.getElementById("btnForward").onclick  = () => send(MOVE_PATH, MOVE.FORWARD, "קדימה");
  document.getElementById("btnStop").onclick     = () => send(MOVE_PATH, MOVE.STOP, "עצור");
  document.getElementById("btnReverse").onclick  = () => send(MOVE_PATH, MOVE.REVERSE, "אחורה");

  // היגוי
  document.getElementById("btnLeft").onclick     = () => send(TURN_PATH, TURN.LEFT, "שמאלה");
  document.getElementById("btnStraight").onclick = () => send(TURN_PATH, TURN.STRAIGHT, "ישר");
  document.getElementById("btnRight").onclick    = () => send(TURN_PATH, TURN.RIGHT, "ימינה");

  // אנימציה לכל כפתור בלחיצה
  document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.classList.remove("pulse");
      void btn.offsetWidth; // reset animation
      btn.classList.add("pulse");
    });
  });

  document.addEventListener("DOMContentLoaded", () => {
    const rotateWarning = document.getElementById("rotateWarning");
  
    function checkOrientation() {
      // זיהוי מובייל אמין יותר
      const isMobile = window.matchMedia("(pointer: coarse)").matches;
      const isPortrait = window.matchMedia("(orientation: portrait)").matches;
  
      if (isMobile && isPortrait) {
        rotateWarning.style.display = "flex";
      } else {
        rotateWarning.style.display = "none";
      }
    }
  
    checkOrientation();
    window.addEventListener("resize", checkOrientation);
    window.addEventListener("orientationchange", checkOrientation);
  });
  