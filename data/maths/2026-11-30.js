// maths daily set for 2026-11-30. See prompts/weekly-routine.md.
(window.KAOGU_DAILY = window.KAOGU_DAILY || {})["maths"] = window.KAOGU_DAILY["maths"] || {};
window.KAOGU_DAILY["maths"]["2026-11-30"] = {
  "exam": "僑先部 數學（第二、三類組）期中模擬考 · Mock (114 format)",
  "questions": [
    {
      "id": "math-2026-11-30-01",
      "chapter": "一、單選題",
      "number": "<1.>",
      "topic": "Natural domain",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Assume that $f(x)=\\dfrac{x+5}{\\sqrt{(2-x)(x+3)}}$. Find the natural domain(自然定義域) of $f(x)$.",
      "options": {
        "1": "$[-3,2]$",
        "2": "$(-\\infty,-3)\\cup(2,\\infty)$",
        "3": "$(-2,3)$",
        "4": "$(-3,2)$",
        "5": "$(-\\infty,-3]\\cup[2,\\infty)$"
      },
      "blanks": null,
      "answer": "4",
      "explanation": "The square root is in the denominator, so $(2-x)(x+3)>0$ strictly. The product is positive between the roots: $-3<x<2$. (Brackets would allow a zero denominator.)",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-30-02",
      "chapter": "一、單選題",
      "number": "<2.>",
      "topic": "Piecewise function",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Assume that $f(x)=\\begin{cases}\\sqrt{(5-2x)^2}, & \\text{if } x\\ge 2\\\\ x^2-1, & \\text{if } x<2\\end{cases}$. Find $f(4)=$",
      "options": {
        "1": "$-3$",
        "2": "$3$",
        "3": "$9$",
        "4": "$13$",
        "5": "$15$"
      },
      "blanks": null,
      "answer": "2",
      "explanation": "$4\\ge 2$, so $f(4)=\\sqrt{(5-8)^2}=|-3|=3$. A square root is never negative, so $-3$ is wrong; $15$ uses the other piece.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-30-03",
      "chapter": "一、單選題",
      "number": "<3.>",
      "topic": "Composite function",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Assume that $f(x)=2x^2-1$ and $g(x)=x+4$. Find $(f\\circ g)(-2)=$",
      "options": {
        "1": "$-1$",
        "2": "$3$",
        "3": "$7$",
        "4": "$11$",
        "5": "$17$"
      },
      "blanks": null,
      "answer": "3",
      "explanation": "$g(-2)=-2+4=2$, then $f(2)=8-1=7$. ($11$ is $(g\\circ f)(-2)$.)",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-30-04",
      "chapter": "一、單選題",
      "number": "<4.>",
      "topic": "Slope",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Find the slope(斜率) of the line that passes through $(1,-6)$ and $(-3,2)$.",
      "options": {
        "1": "$-2$",
        "2": "$2$",
        "3": "$\\frac{-1}{2}$",
        "4": "$\\frac{1}{2}$",
        "5": "$-4$"
      },
      "blanks": null,
      "answer": "1",
      "explanation": "$m=\\dfrac{2-(-6)}{-3-1}=\\dfrac{8}{-4}=-2$. ($\\frac{-1}{2}$ is run over rise.)",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-30-05",
      "chapter": "一、單選題",
      "number": "<5.>",
      "topic": "Exact trig value",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Find the value of $\\tan\\dfrac{11\\pi}{6}=$",
      "options": {
        "1": "$\\sqrt{3}$",
        "2": "$-\\sqrt{3}$",
        "3": "$\\frac{1}{\\sqrt{3}}$",
        "4": "$\\frac{-1}{\\sqrt{3}}$",
        "5": "$-1$"
      },
      "blanks": null,
      "answer": "4",
      "explanation": "$\\frac{11\\pi}{6}$ is in the 4th quadrant with reference angle $\\frac{\\pi}{6}$; tangent is negative there: $-\\tan\\frac{\\pi}{6}=\\frac{-1}{\\sqrt{3}}$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-30-06",
      "chapter": "一、單選題",
      "number": "<6.>",
      "topic": "Line equation",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Which one of the following options is the equation for the line that passes through the point $(-1,4)$ and has slope $\\frac{5}{2}$?",
      "options": {
        "1": "$y=\\frac{5}{2}x+\\frac{3}{2}$",
        "2": "$y=\\frac{-5}{2}x+\\frac{3}{2}$",
        "3": "$y=\\frac{2}{5}x+\\frac{22}{5}$",
        "4": "$y=\\frac{5}{2}x-\\frac{13}{2}$",
        "5": "$y=\\frac{5}{2}x+\\frac{13}{2}$"
      },
      "blanks": null,
      "answer": "5",
      "explanation": "$y-4=\\frac{5}{2}(x+1)\\Rightarrow y=\\frac{5}{2}x+\\frac{5}{2}+4=\\frac{5}{2}x+\\frac{13}{2}$. ($\\frac{3}{2}$ comes from using $(x-1)$.)",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-30-07",
      "chapter": "一、單選題",
      "number": "<7.>",
      "topic": "Limit by substitution",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Evaluate $\\displaystyle\\lim_{x\\to -1}\\left(\\sqrt{x^2+15}+(4x+1)+\\frac{x+3}{2-x}\\right)=$",
      "options": {
        "1": "$\\frac{2}{3}$",
        "2": "$\\frac{5}{3}$",
        "3": "$\\frac{8}{3}$",
        "4": "$\\frac{11}{3}$",
        "5": "$\\frac{14}{3}$"
      },
      "blanks": null,
      "answer": "2",
      "explanation": "Each part is continuous at $-1$: $\\sqrt{16}+(-4+1)+\\frac{2}{3}=4-3+\\frac{2}{3}=\\frac{5}{3}$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-30-08",
      "chapter": "一、單選題",
      "number": "<8.>",
      "topic": "0/0 limit",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Evaluate $\\displaystyle\\lim_{x\\to 2}\\frac{x^{-3}-\\frac{1}{8}}{x-2}=$",
      "options": {
        "1": "$\\frac{3}{16}$",
        "2": "$\\frac{-3}{8}$",
        "3": "$\\frac{-1}{8}$",
        "4": "$\\frac{-1}{16}$",
        "5": "$\\frac{-3}{16}$"
      },
      "blanks": null,
      "answer": "5",
      "explanation": "$\\dfrac{\\frac{1}{x^3}-\\frac{1}{8}}{x-2}=\\dfrac{8-x^3}{8x^3(x-2)}=\\dfrac{-(x^2+2x+4)}{8x^3}\\to\\dfrac{-12}{64}=\\dfrac{-3}{16}$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-30-09",
      "chapter": "一、單選題",
      "number": "<9.>",
      "topic": "0/0 limit with nested radicals",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Evaluate $\\displaystyle\\lim_{x\\to 0}\\frac{\\sqrt{3+\\sqrt{1+x}}-2}{x}=$",
      "options": {
        "1": "$\\frac{1}{32}$",
        "2": "$\\frac{1}{16}$",
        "3": "$\\frac{1}{8}$",
        "4": "$\\frac{1}{4}$",
        "5": "$\\frac{1}{2}$"
      },
      "blanks": null,
      "answer": "3",
      "explanation": "Let $u=\\sqrt{3+\\sqrt{1+x}}\\to 2$. $u^2-4=\\sqrt{1+x}-1=\\dfrac{x}{\\sqrt{1+x}+1}$, so $\\dfrac{u-2}{x}=\\dfrac{1}{(u+2)(\\sqrt{1+x}+1)}\\to\\dfrac{1}{4\\cdot 2}=\\dfrac{1}{8}$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-30-10",
      "chapter": "一、單選題",
      "number": "<10.>",
      "topic": "Odd / even function",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Which one of the following options is an **even function**?",
      "options": {
        "1": "$f(x)=x^3-2x$",
        "2": "$f(x)=x^2\\cos x$",
        "3": "$f(x)=x+x^2$",
        "4": "$f(x)=x^2\\sin x$",
        "5": "$f(x)=|x-1|$"
      },
      "blanks": null,
      "answer": "2",
      "explanation": "Even means $f(-x)=f(x)$: $(-x)^2\\cos(-x)=x^2\\cos x$. $x^3-2x$ and $x^2\\sin x$ are odd; $x+x^2$ and $|x-1|$ are neither.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-30-11",
      "chapter": "一、單選題",
      "number": "<11.>",
      "topic": "Greatest integer limit",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Evaluate $\\displaystyle\\lim_{x\\to 2^+}\\frac{[\\![x-1]\\!](x^2-2x)}{x^2+x-6}=$ ($[\\![\\cdot]\\!]$ is the greatest integer function.)",
      "options": {
        "1": "$\\frac{2}{5}$",
        "2": "$0$",
        "3": "$\\frac{4}{5}$",
        "4": "$1$",
        "5": "$\\frac{-2}{5}$"
      },
      "blanks": null,
      "answer": "1",
      "explanation": "For $x\\to 2^+$, $x-1\\to 1^+$ so $[\\![x-1]\\!]=1$. $\\dfrac{x(x-2)}{(x+3)(x-2)}=\\dfrac{x}{x+3}\\to\\dfrac{2}{5}$. Product: $\\dfrac{2}{5}$. ($0$ uses the left side, where $[\\![x-1]\\!]=0$.)",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-30-12",
      "chapter": "一、單選題",
      "number": "<12.>",
      "topic": "Continuity",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Which one of the following options is continuous(連續) at $x=0$? ($[\\![\\cdot]\\!]$ is the greatest integer function.)",
      "options": {
        "1": "$f(x)=[\\![x]\\!]$",
        "2": "$f(x)=\\dfrac{1}{x-x^3}$",
        "3": "$f(x)=\\begin{cases}x^2\\cos\\dfrac{1}{x}, & x\\ne 0\\\\ 0, & x=0\\end{cases}$",
        "4": "$f(x)=\\begin{cases}\\dfrac{1-\\cos x}{x^2}, & x\\ne 0\\\\ 1, & x=0\\end{cases}$",
        "5": "$f(x)=\\sqrt{x-2}$"
      },
      "blanks": null,
      "answer": "3",
      "explanation": "(3): $|x^2\\cos\\frac{1}{x}|\\le x^2\\to 0=f(0)$ (squeeze). (1) jumps at $0$; (2), (5) are undefined at $0$; in (4) the limit is $\\frac{1}{2}\\ne f(0)=1$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-30-13",
      "chapter": "一、單選題",
      "number": "<13.>",
      "topic": "Continuity with trig limits",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Assume that $f(x)=\\begin{cases}\\dfrac{(\\sin ax)(\\tan bx)}{5x^2}, & \\text{if } x\\ne 0\\\\[4pt] \\dfrac{3}{5}, & \\text{if } x=0\\end{cases}$ is continuous(連續) on $(-\\infty,\\infty)$. Find $(ab)^2=$",
      "options": {
        "1": "$9$",
        "2": "$3$",
        "3": "$\\frac{3}{5}$",
        "4": "$\\frac{9}{25}$",
        "5": "$81$"
      },
      "blanks": null,
      "answer": "1",
      "explanation": "$\\dfrac{\\sin ax}{x}\\to a$, $\\dfrac{\\tan bx}{x}\\to b$, so the limit is $\\dfrac{ab}{5}$. Continuity: $\\dfrac{ab}{5}=\\dfrac{3}{5}\\Rightarrow ab=3$, $(ab)^2=9$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-30-14",
      "chapter": "一、單選題",
      "number": "<14.>",
      "topic": "Limit at infinity",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Evaluate $\\displaystyle\\lim_{x\\to\\infty}\\frac{(3x-4)\\sqrt{9x^2+7}}{(2x+1)(x-5)}=$",
      "options": {
        "1": "$0$",
        "2": "$\\frac{3}{2}$",
        "3": "$\\frac{27}{2}$",
        "4": "$\\frac{9}{2}$",
        "5": "$\\infty$"
      },
      "blanks": null,
      "answer": "4",
      "explanation": "For large $x$, $\\sqrt{9x^2+7}\\approx 3x$: top $\\approx 9x^2$, bottom $\\approx 2x^2$, so the limit is $\\frac{9}{2}$. ($\\frac{27}{2}$ forgets the square root.)",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-30-15",
      "chapter": "一、單選題",
      "number": "<15.>",
      "topic": "Asymptotes",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Assume that $f(x)=\\dfrac{x^2+3x-4}{x^2-16}$. Which one of the following options is **incorrect**?",
      "options": {
        "1": "$x=4$ is a vertical(垂直的) asymptote(漸近線) of the graph of $f$.",
        "2": "$y=1$ is a horizontal(水平的) asymptote(漸近線) of the graph of $f$.",
        "3": "$f(1)=0$",
        "4": "$\\displaystyle\\lim_{x\\to -4}f(x)=\\frac{5}{8}$",
        "5": "$x=-4$ is a vertical(垂直的) asymptote(漸近線) of the graph of $f$."
      },
      "blanks": null,
      "answer": "5",
      "explanation": "$f(x)=\\dfrac{(x+4)(x-1)}{(x+4)(x-4)}=\\dfrac{x-1}{x-4}$ for $x\\ne-4$: $x+4$ cancels, so $x=-4$ is a hole (the limit there is $\\frac{5}{8}$), not an asymptote. Only $x=4$ is a vertical asymptote.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-30-16",
      "chapter": "二、多選題",
      "number": "<16.>",
      "topic": "Graph reading",
      "type": "multi_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "For the function $f$ whose graph is as Figure A, which of the following options is/are **correct**?",
      "options": {
        "1": "$\\displaystyle\\lim_{x\\to 0^-}f(x)=2$",
        "2": "$\\displaystyle\\lim_{x\\to 0}f(x)$ exists.",
        "3": "$f$ is continuous at $x=1$.",
        "4": "$f$ is right-continuous at $x=2$.",
        "5": "$\\displaystyle\\lim_{x\\to 2}f(x)=2$"
      },
      "blanks": null,
      "answer": [
        "1",
        "3",
        "4"
      ],
      "explanation": "(1) from the left the curve approaches the open circle $(0,2)$. (2) ✗ left limit $2$, right limit $1$. (3) near $x=1$ the graph is the flat segment $y=1$. (4) $\\lim_{x\\to2^+}f(x)=2=f(2)$. (5) ✗ from the left $f\\to 1$, so the two-sided limit does not exist.",
      "key_terms": [],
      "trap_tags": [],
      "points": 5,
      "figure": "<svg viewBox=\"0 0 380 219\" role=\"img\" aria-label=\"Figure A: a curve rises from a filled dot at (-2,0) to an open circle at (0,2); a filled dot at (0,0); a horizontal segment at y = 1 runs from an open circle at (0,1) to an open circle at (2,1); a line falls from a filled dot at (2,2) to a filled dot at (3,0).\"><line class=\"grid\" x1=\"58\" y1=\"16\" x2=\"58\" y2=\"203\"/><line class=\"grid\" x1=\"112\" y1=\"16\" x2=\"112\" y2=\"203\"/><line class=\"grid\" x1=\"168\" y1=\"16\" x2=\"168\" y2=\"203\"/><line class=\"grid\" x1=\"222\" y1=\"16\" x2=\"222\" y2=\"203\"/><line class=\"grid\" x1=\"278\" y1=\"16\" x2=\"278\" y2=\"203\"/><line class=\"grid\" x1=\"332\" y1=\"16\" x2=\"332\" y2=\"203\"/><line class=\"grid\" x1=\"30\" y1=\"170\" x2=\"360\" y2=\"170\"/><line class=\"grid\" x1=\"30\" y1=\"115\" x2=\"360\" y2=\"115\"/><line class=\"grid\" x1=\"30\" y1=\"60\" x2=\"360\" y2=\"60\"/><line class=\"axis\" x1=\"30\" y1=\"170\" x2=\"360\" y2=\"170\"/><line class=\"axis\" x1=\"168\" y1=\"16\" x2=\"168\" y2=\"203\"/><text x=\"58\" y=\"186\" text-anchor=\"middle\">-2</text><text x=\"112\" y=\"186\" text-anchor=\"middle\">-1</text><text x=\"222\" y=\"186\" text-anchor=\"middle\">1</text><text x=\"278\" y=\"186\" text-anchor=\"middle\">2</text><text x=\"332\" y=\"186\" text-anchor=\"middle\">3</text><text x=\"160\" y=\"119\" text-anchor=\"end\">1</text><text x=\"160\" y=\"64\" text-anchor=\"end\">2</text><path class=\"curve\" d=\"M57.5,170.0 L60.2,169.9 L63.0,169.7 L65.8,169.4 L68.5,168.9 L71.2,168.3 L74.0,167.5 L76.8,166.6 L79.5,165.6 L82.2,164.4 L85.0,163.1 L87.8,161.7 L90.5,160.1 L93.2,158.4 L96.0,156.5 L98.8,154.5 L101.5,152.4 L104.2,150.1 L107.0,147.7 L109.8,145.2 L112.5,142.5 L115.2,139.7 L118.0,136.7 L120.8,133.6 L123.5,130.4 L126.2,127.0 L129.0,123.5 L131.8,119.9 L134.5,116.1 L137.2,112.2 L140.0,108.1 L142.8,103.9 L145.5,99.6 L148.2,95.1 L151.0,90.5 L153.8,85.8 L156.5,80.9 L159.2,75.9 L162.0,70.7 L164.8,65.4 L167.5,60.0\"/><path class=\"curve\" d=\"M167.5,115.0 L170.2,115.0 L173.0,115.0 L175.8,115.0 L178.5,115.0 L181.2,115.0 L184.0,115.0 L186.8,115.0 L189.5,115.0 L192.2,115.0 L195.0,115.0 L197.8,115.0 L200.5,115.0 L203.2,115.0 L206.0,115.0 L208.8,115.0 L211.5,115.0 L214.2,115.0 L217.0,115.0 L219.8,115.0 L222.5,115.0 L225.2,115.0 L228.0,115.0 L230.8,115.0 L233.5,115.0 L236.2,115.0 L239.0,115.0 L241.8,115.0 L244.5,115.0 L247.2,115.0 L250.0,115.0 L252.8,115.0 L255.5,115.0 L258.2,115.0 L261.0,115.0 L263.8,115.0 L266.5,115.0 L269.2,115.0 L272.0,115.0 L274.8,115.0 L277.5,115.0\"/><path class=\"curve\" d=\"M277.5,60.0 L280.2,65.5 L283.0,71.0 L285.8,76.5 L288.5,82.0 L291.2,87.5 L294.0,93.0 L296.8,98.5 L299.5,104.0 L302.2,109.5 L305.0,115.0 L307.8,120.5 L310.5,126.0 L313.2,131.5 L316.0,137.0 L318.8,142.5 L321.5,148.0 L324.2,153.5 L327.0,159.0 L329.8,164.5 L332.5,170.0\"/><circle class=\"dot\" cx=\"57.5\" cy=\"170.0\" r=\"5\"/><circle class=\"dot\" cx=\"167.5\" cy=\"170.0\" r=\"5\"/><circle class=\"dot\" cx=\"277.5\" cy=\"60.0\" r=\"5\"/><circle class=\"dot\" cx=\"332.5\" cy=\"170.0\" r=\"5\"/><circle class=\"open\" cx=\"167.5\" cy=\"60.0\" r=\"5\"/><circle class=\"open\" cx=\"167.5\" cy=\"115.0\" r=\"5\"/><circle class=\"open\" cx=\"277.5\" cy=\"115.0\" r=\"5\"/><text x=\"356\" y=\"213\" text-anchor=\"end\">Figure A</text></svg>"
    },
    {
      "id": "math-2026-11-30-17",
      "chapter": "二、多選題",
      "number": "<17.>",
      "topic": "Rational function",
      "type": "multi_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Assume that $f(x)=\\dfrac{3x^3}{x^2-4x+3}$. Which of the following options is/are **correct**?",
      "options": {
        "1": "$y=3x+12$ is the oblique(傾斜的) asymptote of the graph of $f(x)$.",
        "2": "$\\displaystyle\\lim_{x\\to 3^-}f(x)=-\\infty$",
        "3": "$\\displaystyle\\lim_{x\\to 1^+}f(x)=-\\infty$",
        "4": "$x=-3$ is a vertical(垂直的) asymptote of the graph of $f(x)$.",
        "5": "$\\displaystyle\\lim_{x\\to -\\infty}f(x)=\\infty$"
      },
      "blanks": null,
      "answer": [
        "1",
        "2",
        "3"
      ],
      "explanation": "$x^2-4x+3=(x-1)(x-3)$. Division: $3x^3=(x^2-4x+3)(3x+12)+(39x-36)$, so the oblique asymptote is $y=3x+12$. (2) near $3^-$: top $81>0$, bottom $2\\cdot 0^-$, so $f\\to-\\infty$. (3) near $1^+$: top $3>0$, bottom $0^+\\cdot(-2)$, so $f\\to-\\infty$. (4) ✗ the vertical asymptotes are $x=1$ and $x=3$. (5) ✗ $f\\approx 3x\\to-\\infty$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 5
    },
    {
      "id": "math-2026-11-30-18",
      "chapter": "二、多選題",
      "number": "<18.>",
      "topic": "Continuity theory + IVT",
      "type": "multi_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Which of the following options is/are **correct**? ($[\\![\\cdot]\\!]$ is the greatest integer function.)",
      "options": {
        "1": "If $f$ is continuous at $x=a$, then $\\displaystyle\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)$.",
        "2": "If $f(a)$ is defined and $\\displaystyle\\lim_{x\\to a}f(x)$ exists, then $f$ is continuous at $x=a$.",
        "3": "$f(x)=[\\![x]\\!]$ is continuous at $x=2$.",
        "4": "If $f$ and $g$ are both continuous at $x=0$, then $2f-g$ is continuous at $x=0$.",
        "5": "There is a root of the equation $x^3+4x-2=0$ between $0$ and $1$."
      },
      "blanks": null,
      "answer": [
        "1",
        "4",
        "5"
      ],
      "explanation": "(1) both one-sided limits equal $f(a)$. (2) ✗ the limit may differ from $f(a)$ (a moved point). (3) ✗ $[\\![x]\\!]$ jumps from $1$ to $2$ at $x=2$. (5) $f(0)=-2<0<3=f(1)$, so the IVT gives a root.",
      "key_terms": [],
      "trap_tags": [],
      "points": 5
    },
    {
      "id": "math-2026-11-30-19",
      "chapter": "二、多選題",
      "number": "<19.>",
      "topic": "Trig / abs / greatest integer limits",
      "type": "multi_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Which of the following options is/are **correct**? ($[\\![\\cdot]\\!]$ is the greatest integer function.)",
      "options": {
        "1": "$\\displaystyle\\lim_{x\\to 0}\\frac{1-\\cos 2x}{x^2}=1$",
        "2": "$\\displaystyle\\lim_{x\\to 0^+}\\frac{x}{|x|}=1$",
        "3": "$\\displaystyle\\lim_{x\\to 2^-}[\\![x]\\!]=2$",
        "4": "$\\displaystyle\\lim_{x\\to\\infty}\\frac{\\cos x}{x}=0$",
        "5": "$\\displaystyle\\lim_{x\\to 0}\\frac{\\sin 6x}{\\tan 2x}=3$"
      },
      "blanks": null,
      "answer": [
        "2",
        "4",
        "5"
      ],
      "explanation": "(1) ✗ $1-\\cos 2x\\approx 2x^2$, so the limit is $2$. (2) for $x>0$, $|x|=x$. (3) ✗ $[\\![x]\\!]=1$ on $[1,2)$. (4) $|\\frac{\\cos x}{x}|\\le\\frac{1}{x}\\to 0$. (5) $\\frac{\\sin 6x}{6x}\\cdot\\frac{2x}{\\tan 2x}\\cdot 3\\to 3$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 5
    },
    {
      "id": "math-2026-11-30-20",
      "chapter": "三、選填題",
      "number": "A",
      "topic": "Limit laws",
      "type": "fill_slots",
      "difficulty": 2,
      "chain_id": null,
      "given": "(各題均以最簡單分數作答，請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "If $\\displaystyle\\lim_{x\\to 0}f(x)=5$、$\\displaystyle\\lim_{x\\to 0}g(x)=-3$ and $\\displaystyle\\lim_{x\\to 0}h(x)=2$, then $\\displaystyle\\lim_{x\\to 0}\\left(\\frac{f(x)+2g(x)}{h^2(x)-g(x)}\\right)=\\dfrac{\\boxed{20}\\boxed{21}}{\\boxed{22}}$",
      "options": null,
      "blanks": null,
      "answer": null,
      "explanation": "$\\dfrac{5+2(-3)}{4-(-3)}=\\dfrac{-1}{7}$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4,
      "slots": [
        {
          "n": 20,
          "v": "-"
        },
        {
          "n": 21,
          "v": "1"
        },
        {
          "n": 22,
          "v": "7"
        }
      ]
    },
    {
      "id": "math-2026-11-30-21",
      "chapter": "三、選填題",
      "number": "B",
      "topic": "Trig value from quadrant",
      "type": "fill_slots",
      "difficulty": 2,
      "chain_id": null,
      "given": "(各題均以最簡單分數作答，請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Assume that $\\tan x=\\frac{-9}{40}$, for $\\frac{3\\pi}{2}<x<2\\pi$. Find $\\cos x=\\dfrac{\\boxed{23}\\boxed{24}}{\\boxed{25}\\boxed{26}}$",
      "options": null,
      "blanks": null,
      "answer": null,
      "explanation": "Right triangle $9$, $40$, hypotenuse $\\sqrt{81+1600}=41$. In the 4th quadrant cosine is positive (only sine is negative): $\\cos x=\\dfrac{40}{41}$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4,
      "slots": [
        {
          "n": 23,
          "v": "4"
        },
        {
          "n": 24,
          "v": "0"
        },
        {
          "n": 25,
          "v": "4"
        },
        {
          "n": 26,
          "v": "1"
        }
      ]
    },
    {
      "id": "math-2026-11-30-22",
      "chapter": "三、選填題",
      "number": "C",
      "topic": "Piecewise continuity",
      "type": "fill_slots",
      "difficulty": 2,
      "chain_id": null,
      "given": "(各題均以最簡單分數作答，請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "If $f(x)=\\begin{cases}5x+2, & \\text{if } x\\le -1\\\\ x^2+ax+b, & \\text{if } -1<x<3\\\\ 37, & \\text{if } x\\ge 3\\end{cases}$ is continuous on $(-\\infty,\\infty)$, then $2a+b=\\boxed{27}\\boxed{28}$",
      "options": null,
      "blanks": null,
      "answer": null,
      "explanation": "At $x=-1$: $1-a+b=-3$. At $x=3$: $9+3a+b=37$. So $b-a=-4$ and $3a+b=28$, giving $a=8$, $b=4$, and $2a+b=20$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4,
      "slots": [
        {
          "n": 27,
          "v": "2"
        },
        {
          "n": 28,
          "v": "0"
        }
      ]
    },
    {
      "id": "math-2026-11-30-23",
      "chapter": "三、選填題",
      "number": "D",
      "topic": "Trig limit",
      "type": "fill_slots",
      "difficulty": 2,
      "chain_id": null,
      "given": "(各題均以最簡單分數作答，請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "If $f(x)=\\begin{cases}\\dfrac{1-\\cos 10x}{8x^2}, & \\text{if } x\\ne 0\\\\[4pt] \\dfrac{5}{4}, & \\text{if } x=0\\end{cases}$, then $\\displaystyle\\lim_{x\\to 0}f(x)=\\dfrac{\\boxed{29}\\boxed{30}}{\\boxed{31}}$",
      "options": null,
      "blanks": null,
      "answer": null,
      "explanation": "$\\dfrac{1-\\cos 10x}{x^2}\\to\\dfrac{100}{2}=50$; divide by $8$: $\\dfrac{50}{8}=\\dfrac{25}{4}$. The value $f(0)=\\frac{5}{4}$ does not affect the limit.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4,
      "slots": [
        {
          "n": 29,
          "v": "2"
        },
        {
          "n": 30,
          "v": "5"
        },
        {
          "n": 31,
          "v": "4"
        }
      ]
    },
    {
      "id": "math-2026-11-30-24",
      "chapter": "三、選填題",
      "number": "E",
      "topic": "Removable discontinuity",
      "type": "fill_slots",
      "difficulty": 2,
      "chain_id": null,
      "given": "(各題均以最簡單分數作答，請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Assume that $f(x)=\\begin{cases}\\dfrac{x^2+ax-21}{x+3}, & \\text{if } x\\ne -3\\\\[4pt] b, & \\text{if } x=-3\\end{cases}$. If $f(x)$ is continuous at $x=-3$, then $a+3b=\\boxed{32}\\boxed{33}\\boxed{34}$",
      "options": null,
      "blanks": null,
      "answer": null,
      "explanation": "The numerator must be $0$ at $-3$: $9-3a-21=0\\Rightarrow a=-4$. Then $\\dfrac{(x-7)(x+3)}{x+3}=x-7\\to -10=b$. $a+3b=-4-30=-34$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4,
      "slots": [
        {
          "n": 32,
          "v": "-"
        },
        {
          "n": 33,
          "v": "3"
        },
        {
          "n": 34,
          "v": "4"
        }
      ]
    }
  ]
};
