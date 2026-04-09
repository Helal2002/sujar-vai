function updateDateTime() {
      const now = new Date();
      const formatted = now.toLocaleString();
      document.getElementById("datetime").textContent = formatted;
    }

    setInterval(updateDateTime, 2000);
    updateDateTime();