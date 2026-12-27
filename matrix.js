(function () {
  var canvas = document.getElementById("matrix");
  if (!canvas) { return; }
  var ctx = canvas.getContext("2d");
  var chars = "abcdefghijklmnopqrstuvwxyz0123456789@#$%&*+=<>/{}[]";
  var size = 16;
  var columns = 0;
  var drops = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    columns = Math.floor(canvas.width / size);
    drops = [];
    for (var i = 0; i < columns; i++) {
      drops[i] = Math.floor(Math.random() * canvas.height / size);
    }
    ctx.fillStyle = "#02080a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  function draw() {

    ctx.fillStyle = "rgba(2, 8, 10, 0.08)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#1de9b6";
    ctx.font = size + "px monospace";
    for (var i = 0; i < columns; i++) {
      var c = chars.charAt(Math.floor(Math.random() * chars.length));
      ctx.fillText(c, i * size, drops[i] * size);
      if (drops[i] * size > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  resize();
  window.addEventListener("resize", resize);

  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    for (var n = 0; n < 60; n++) { draw(); }
  } else {
    setInterval(draw, 60);
  }
})();
