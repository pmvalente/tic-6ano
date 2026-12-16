/* Quiz simples: define window.QUIZ = [{p:"pergunta", o:["a","b","c"], c:0, e:"explicação"}] antes deste ficheiro */
(function () {
  var alvo = document.getElementById("quiz");
  if (!alvo || !window.QUIZ) return;
  var perguntas = window.QUIZ;
  alvo.classList.add("quiz");

  perguntas.forEach(function (q, i) {
    var div = document.createElement("div");
    div.className = "pergunta";
    var p = document.createElement("p");
    p.textContent = (i + 1) + ". " + q.p;
    div.appendChild(p);
    q.o.forEach(function (opcao, j) {
      var lab = document.createElement("label");
      var inp = document.createElement("input");
      inp.type = "radio";
      inp.name = "q" + i;
      inp.value = j;
      lab.appendChild(inp);
      lab.appendChild(document.createTextNode(" " + opcao));
      div.appendChild(lab);
    });
    var fb = document.createElement("div");
    fb.className = "feedback";
    div.appendChild(fb);
    alvo.appendChild(div);
  });

  var btn = document.createElement("button");
  btn.textContent = "Verificar respostas";
  var res = document.createElement("div");
  res.className = "resultado";
  var rep = document.createElement("button");
  rep.textContent = "Tentar de novo";
  rep.style.marginLeft = ".5rem";
  rep.style.display = "none";
  alvo.appendChild(btn);
  alvo.appendChild(rep);
  alvo.appendChild(res);

  btn.addEventListener("click", function () {
    var certas = 0;
    perguntas.forEach(function (q, i) {
      var escolhida = alvo.querySelector('input[name="q' + i + '"]:checked');
      var labels = alvo.querySelectorAll('input[name="q' + i + '"]');
      var fb = alvo.querySelectorAll(".feedback")[i];
      labels.forEach(function (inp, j) {
        inp.disabled = true;
        if (j === q.c) inp.parentNode.classList.add("certa");
      });
      if (escolhida && Number(escolhida.value) === q.c) {
        certas++;
        fb.textContent = "✔ Certo! " + (q.e || "");
      } else {
        if (escolhida) escolhida.parentNode.classList.add("errada");
        fb.textContent = "✘ " + (escolhida ? "" : "Não respondeste. ") + (q.e || "");
      }
    });
    var msg = certas === perguntas.length ? " Excelente! 🎉" : certas >= perguntas.length / 2 ? " Bom trabalho! 👍" : " Revê a aula e tenta outra vez. 💪";
    res.textContent = "Acertaste " + certas + " de " + perguntas.length + "." + msg;
    btn.disabled = true;
    rep.style.display = "inline-block";
  });

  rep.addEventListener("click", function () {
    alvo.querySelectorAll("input").forEach(function (inp) { inp.checked = false; inp.disabled = false; });
    alvo.querySelectorAll("label").forEach(function (l) { l.classList.remove("certa", "errada"); });
    alvo.querySelectorAll(".feedback").forEach(function (f) { f.textContent = ""; });
    res.textContent = "";
    btn.disabled = false;
    rep.style.display = "none";
  });
})();
