/* 개념 그림 / concept figures */
window.MS.figures = (function () {
  const svg = b => '<svg viewBox="0 0 240 160" role="img" class="fig">' + b + '</svg>';
  const t = (x, y, s) => '<text x="' + x + '" y="' + y + '">' + s + '</text>';
  const axes = '<path class="ax" d="M20 120H220M100 150V10"/>';
  return {
    line: svg(axes + '<path class="ln" d="M60 150L160 20"/>' + t(150, 45, 'y = ax + b') + t(106, 98, 'b')),
    similar: svg('<path class="ln" d="M20 130H90L45 70Z"/><path class="ln" d="M110 140H225L151 40Z"/>' + t(45, 148, 'a') + t(165, 156, 'ka')),
    right: svg('<path class="ln" d="M40 130H190V30Z"/><path class="ax" d="M176 130V116H190"/>' + t(110, 148, 'a') + t(198, 85, 'b') + t(100, 70, 'c')),
    parabola: svg(axes + '<path class="ln" d="M80 20Q140 230 200 20"/>' + t(128, 142, '(p, q)')),
    trig: svg('<path class="ln" d="M30 130H190V30Z"/><path class="ax" d="M176 130V116H190"/>' + t(52, 124, 'A') + t(194, 144, 'B') + t(194, 28, 'C')),
    circle: svg('<circle class="ln" cx="120" cy="80" r="65"/><path class="ln" d="M64 112L120 15L176 112"/><path class="ax" d="M64 112L120 80L176 112"/>' + t(116, 74, 'O') + t(114, 38, 'x') + t(114, 106, '2x')),
    box: svg('<path class="ln" d="M25 80H70M170 80H215M25 62V98M215 62V98M70 50H170V110H70ZM110 50V110"/>' + t(12, 125, 'min') + t(60, 135, 'Q1') + t(100, 40, 'Q2') + t(160, 135, 'Q3') + t(200, 125, 'max'))
  };
})();
