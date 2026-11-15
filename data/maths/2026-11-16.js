// maths daily set for 2026-11-16. See prompts/weekly-routine.md.
(window.KAOGU_DAILY = window.KAOGU_DAILY || {})["maths"] = window.KAOGU_DAILY["maths"] || {};
window.KAOGU_DAILY["maths"]["2026-11-16"] = {
  "exam": "僑先部 數學（第二、三類組）期中模擬考 · Mock (114 format)",
  "questions": [
    {
      "id": "math-2026-11-16-01",
      "chapter": "一、單選題",
      "number": "<1.>",
      "topic": "Natural domain",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Assume that $f(x)=\\dfrac{x-2}{\\sqrt{(x+4)(x-1)}}$. Find the natural domain(自然定義域) of $f(x)$.",
      "options": {
        "1": "$(-4,1)$",
        "2": "$(-\\infty,-4]\\cup[1,\\infty)$",
        "3": "$[-4,1]$",
        "4": "$(-\\infty,-4)\\cup(1,\\infty)$",
        "5": "$(-\\infty,-1)\\cup(4,\\infty)$"
      },
      "blanks": null,
      "answer": "4",
      "explanation": "The square root is in the denominator, so $(x+4)(x-1)>0$ strictly: outside the roots, $x<-4$ or $x>1$. (Brackets would allow a zero denominator.)",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-16-02",
      "chapter": "一、單選題",
      "number": "<2.>",
      "topic": "Piecewise function",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Assume that $f(x)=\\begin{cases}\\sqrt{(3x+2)^2}, & \\text{if } x\\ge -1\\\\ 4-x, & \\text{if } x<-1\\end{cases}$. Find $f(-2)=$",
      "options": {
        "1": "$-4$",
        "2": "$4$",
        "3": "$6$",
        "4": "$2$",
        "5": "$-6$"
      },
      "blanks": null,
      "answer": "3",
      "explanation": "$-2<-1$, so use the second piece: $f(-2)=4-(-2)=6$. ($4$ wrongly uses the first piece: $\\sqrt{(-4)^2}=4$.)",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-16-03",
      "chapter": "一、單選題",
      "number": "<3.>",
      "topic": "Composite function",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Assume that $f(x)=x^2+2x-3$ and $g(x)=3x-5$. Find $(f\\circ g)(1)=$",
      "options": {
        "1": "$-5$",
        "2": "$-3$",
        "3": "$0$",
        "4": "$3$",
        "5": "$5$"
      },
      "blanks": null,
      "answer": "2",
      "explanation": "$g(1)=3-5=-2$, then $f(-2)=4-4-3=-3$. ($-5$ is $(g\\circ f)(1)$.)",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-16-04",
      "chapter": "一、單選題",
      "number": "<4.>",
      "topic": "Slope",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Find the slope(斜率) of the line that passes through $(-5,3)$ and $(3,-1)$.",
      "options": {
        "1": "$\\frac{-1}{2}$",
        "2": "$\\frac{1}{2}$",
        "3": "$-2$",
        "4": "$2$",
        "5": "$\\frac{-1}{4}$"
      },
      "blanks": null,
      "answer": "1",
      "explanation": "$m=\\dfrac{-1-3}{3-(-5)}=\\dfrac{-4}{8}=\\dfrac{-1}{2}$. ($-2$ is run over rise.)",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-16-05",
      "chapter": "一、單選題",
      "number": "<5.>",
      "topic": "Exact trig value",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Find the value of $\\sin\\dfrac{5\\pi}{4}=$",
      "options": {
        "1": "$\\frac{1}{\\sqrt{2}}$",
        "2": "$\\frac{-1}{\\sqrt{2}}$",
        "3": "$\\frac{-\\sqrt{3}}{2}$",
        "4": "$-\\sqrt{2}$",
        "5": "$1$"
      },
      "blanks": null,
      "answer": "2",
      "explanation": "$\\frac{5\\pi}{4}$ is in the 3rd quadrant with reference angle $\\frac{\\pi}{4}$; sine is negative there: $-\\sin\\frac{\\pi}{4}=\\frac{-1}{\\sqrt{2}}$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-16-06",
      "chapter": "一、單選題",
      "number": "<6.>",
      "topic": "Line equation",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Which one of the following options is the equation for the line that passes through the point $(5,2)$ and has slope $\\frac{-4}{3}$?",
      "options": {
        "1": "$y=\\frac{-4}{3}x-\\frac{14}{3}$",
        "2": "$y=\\frac{4}{3}x-\\frac{14}{3}$",
        "3": "$y=\\frac{-3}{4}x+\\frac{23}{4}$",
        "4": "$y=\\frac{-4}{3}x+\\frac{26}{3}$",
        "5": "$y=\\frac{-4}{3}x-\\frac{26}{3}$"
      },
      "blanks": null,
      "answer": "4",
      "explanation": "$y-2=\\frac{-4}{3}(x-5)\\Rightarrow y=\\frac{-4}{3}x+\\frac{20}{3}+2=\\frac{-4}{3}x+\\frac{26}{3}$. ($-\\frac{14}{3}$ comes from using $(x+5)$.)",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-16-07",
      "chapter": "一、單選題",
      "number": "<7.>",
      "topic": "Limit by substitution",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Evaluate $\\displaystyle\\lim_{x\\to 1}\\left(\\sqrt{x^2+8}+(5x-7)+\\frac{2x+1}{x+4}\\right)=$",
      "options": {
        "1": "$\\frac{3}{5}$",
        "2": "$\\frac{13}{5}$",
        "3": "$\\frac{18}{5}$",
        "4": "$\\frac{23}{5}$",
        "5": "$\\frac{8}{5}$"
      },
      "blanks": null,
      "answer": "5",
      "explanation": "Each part is continuous at $1$: $\\sqrt{9}+(5-7)+\\frac{3}{5}=3-2+\\frac{3}{5}=\\frac{8}{5}$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-16-08",
      "chapter": "一、單選題",
      "number": "<8.>",
      "topic": "0/0 limit",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Evaluate $\\displaystyle\\lim_{x\\to -1}\\frac{x^{-2}-1}{x+1}=$",
      "options": {
        "1": "$-2$",
        "2": "$-1$",
        "3": "$0$",
        "4": "$1$",
        "5": "$2$"
      },
      "blanks": null,
      "answer": "5",
      "explanation": "$\\dfrac{\\frac{1}{x^2}-1}{x+1}=\\dfrac{1-x^2}{x^2(x+1)}=\\dfrac{(1-x)(1+x)}{x^2(x+1)}=\\dfrac{1-x}{x^2}\\to\\dfrac{2}{1}=2$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-16-09",
      "chapter": "一、單選題",
      "number": "<9.>",
      "topic": "0/0 limit with nested radicals",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Evaluate $\\displaystyle\\lim_{x\\to 4}\\frac{\\sqrt{14+\\sqrt{x}}-4}{x-4}=$",
      "options": {
        "1": "$\\frac{1}{64}$",
        "2": "$\\frac{1}{32}$",
        "3": "$\\frac{1}{16}$",
        "4": "$\\frac{1}{8}$",
        "5": "$\\frac{1}{4}$"
      },
      "blanks": null,
      "answer": "2",
      "explanation": "Let $u=\\sqrt{14+\\sqrt{x}}\\to 4$. $u^2-16=\\sqrt{x}-2=\\dfrac{x-4}{\\sqrt{x}+2}$, so $\\dfrac{u-4}{x-4}=\\dfrac{1}{(u+4)(\\sqrt{x}+2)}\\to\\dfrac{1}{8\\cdot 4}=\\dfrac{1}{32}$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-16-10",
      "chapter": "一、單選題",
      "number": "<10.>",
      "topic": "Odd / even function",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Which one of the following options is an **odd function**?",
      "options": {
        "1": "$f(x)=x^2+x^4$",
        "2": "$f(x)=\\sin x+1$",
        "3": "$f(x)=|x|+x$",
        "4": "$f(x)=\\cos x$",
        "5": "$f(x)=x^3\\cos x$"
      },
      "blanks": null,
      "answer": "5",
      "explanation": "Odd means $f(-x)=-f(x)$: $(-x)^3\\cos(-x)=-x^3\\cos x$. $x^2+x^4$ and $\\cos x$ are even; $\\sin x+1$ and $|x|+x$ are neither.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-16-11",
      "chapter": "一、單選題",
      "number": "<11.>",
      "topic": "Greatest integer limit",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Evaluate $\\displaystyle\\lim_{x\\to 1^-}\\frac{[\\![x+2]\\!](x^2-x)}{x^2+2x-3}=$ ($[\\![\\cdot]\\!]$ is the greatest integer function.)",
      "options": {
        "1": "$0$",
        "2": "$\\frac{1}{4}$",
        "3": "$\\frac{1}{2}$",
        "4": "$\\frac{3}{4}$",
        "5": "$\\frac{-1}{2}$"
      },
      "blanks": null,
      "answer": "3",
      "explanation": "For $x\\to 1^-$, $x+2\\to 3^-$ so $[\\![x+2]\\!]=2$. $\\dfrac{x(x-1)}{(x+3)(x-1)}=\\dfrac{x}{x+3}\\to\\dfrac{1}{4}$. Product: $\\dfrac{1}{2}$. ($\\frac{3}{4}$ uses $3$.)",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-16-12",
      "chapter": "一、單選題",
      "number": "<12.>",
      "topic": "Continuity",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Which one of the following options is continuous(連續) at $x=0$? ($[\\![\\cdot]\\!]$ is the greatest integer function.)",
      "options": {
        "1": "$f(x)=\\begin{cases}x\\sin\\dfrac{1}{x}, & x\\ne 0\\\\ 0, & x=0\\end{cases}$",
        "2": "$f(x)=[\\![x]\\!]+x$",
        "3": "$f(x)=\\dfrac{1}{x^2+x}$",
        "4": "$f(x)=\\sqrt{x-1}$",
        "5": "$f(x)=\\begin{cases}\\dfrac{\\sin 2x}{x}, & x\\ne 0\\\\ 1, & x=0\\end{cases}$"
      },
      "blanks": null,
      "answer": "1",
      "explanation": "(1): $|x\\sin\\frac{1}{x}|\\le|x|\\to 0=f(0)$ (squeeze). (2) jumps at $0$ because $[\\![x]\\!]$ does; (3), (4) are undefined at $0$; in (5) $\\frac{\\sin 2x}{x}\\to 2\\ne f(0)=1$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-16-13",
      "chapter": "一、單選題",
      "number": "<13.>",
      "topic": "Continuity with trig limits",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Assume that $f(x)=\\begin{cases}\\dfrac{(\\sin ax)(\\tan bx)}{6x^2}, & \\text{if } x\\ne 0\\\\[4pt] \\dfrac{2}{3}, & \\text{if } x=0\\end{cases}$ is continuous(連續) on $(-\\infty,\\infty)$. Find $(ab)^2=$",
      "options": {
        "1": "$16$",
        "2": "$4$",
        "3": "$\\frac{4}{9}$",
        "4": "$64$",
        "5": "$8$"
      },
      "blanks": null,
      "answer": "1",
      "explanation": "$\\dfrac{\\sin ax}{x}\\to a$, $\\dfrac{\\tan bx}{x}\\to b$, so the limit is $\\dfrac{ab}{6}$. Continuity: $\\dfrac{ab}{6}=\\dfrac{2}{3}\\Rightarrow ab=4$, $(ab)^2=16$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-16-14",
      "chapter": "一、單選題",
      "number": "<14.>",
      "topic": "Limit at infinity",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Evaluate $\\displaystyle\\lim_{x\\to\\infty}\\frac{(5x+2)\\sqrt{4x^2-3}}{(x-1)(2x+7)}=$",
      "options": {
        "1": "$0$",
        "2": "$\\frac{5}{2}$",
        "3": "$5$",
        "4": "$10$",
        "5": "$\\infty$"
      },
      "blanks": null,
      "answer": "3",
      "explanation": "For large $x$, $\\sqrt{4x^2-3}\\approx 2x$: top $\\approx 10x^2$, bottom $\\approx 2x^2$, so the limit is $5$. ($10$ forgets the square root.)",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-16-15",
      "chapter": "一、單選題",
      "number": "<15.>",
      "topic": "Asymptotes",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Assume that $f(x)=\\dfrac{x^2-2x-3}{x^2-1}$. Which one of the following options is **incorrect**?",
      "options": {
        "1": "$x=1$ is a vertical(垂直的) asymptote(漸近線) of the graph of $f$.",
        "2": "$y=1$ is a horizontal(水平的) asymptote(漸近線) of the graph of $f$.",
        "3": "$f(3)=0$",
        "4": "$x=-1$ is a vertical(垂直的) asymptote(漸近線) of the graph of $f$.",
        "5": "$\\displaystyle\\lim_{x\\to -1}f(x)=2$"
      },
      "blanks": null,
      "answer": "4",
      "explanation": "$f(x)=\\dfrac{(x-3)(x+1)}{(x-1)(x+1)}=\\dfrac{x-3}{x-1}$ for $x\\ne-1$: $x+1$ cancels, so $x=-1$ is a hole (the limit there is $2$), not an asymptote. Only $x=1$ is a vertical asymptote.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-16-16",
      "chapter": "二、多選題",
      "number": "<16.>",
      "topic": "Graph reading",
      "type": "multi_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "For the function $f$ whose graph is as Figure A, which of the following options is/are **correct**?",
      "options": {
        "1": "$\\displaystyle\\lim_{x\\to -1}f(x)$ exists.",
        "2": "$f$ is continuous at $x=1$.",
        "3": "$\\displaystyle\\lim_{x\\to 0^-}f(x)=1$",
        "4": "$f$ is right-continuous at $x=0$.",
        "5": "$\\displaystyle\\lim_{x\\to 2}f(x)=1$"
      },
      "blanks": null,
      "answer": [
        "2",
        "3",
        "4"
      ],
      "explanation": "(1) ✗ from the left $f\\to 1$, from the right $f\\to 0$. (2) the curve passes smoothly through $x=1$. (3) from the left the line approaches the open circle $(0,1)$. (4) $\\lim_{x\\to0^+}f(x)=2=f(0)$. (5) ✗ both sides approach the open circle $(2,0)$, so the limit is $0$; the dot $f(2)=1$ doesn't count.",
      "key_terms": [],
      "trap_tags": [],
      "points": 5,
      "figure": "<svg viewBox=\"0 0 380 219\" role=\"img\" aria-label=\"Figure A: a line falls from a filled dot at (-2,2) to an open circle at (-1,1); a line rises from a filled dot at (-1,0) to an open circle at (0,1); a curve falls from a filled dot at (0,2) to an open circle at (2,0); a filled dot at (2,1); a line rises from the open circle at (2,0) to a filled dot at (3,1).\"><line class=\"grid\" x1=\"58\" y1=\"16\" x2=\"58\" y2=\"203\"/><line class=\"grid\" x1=\"112\" y1=\"16\" x2=\"112\" y2=\"203\"/><line class=\"grid\" x1=\"168\" y1=\"16\" x2=\"168\" y2=\"203\"/><line class=\"grid\" x1=\"222\" y1=\"16\" x2=\"222\" y2=\"203\"/><line class=\"grid\" x1=\"278\" y1=\"16\" x2=\"278\" y2=\"203\"/><line class=\"grid\" x1=\"332\" y1=\"16\" x2=\"332\" y2=\"203\"/><line class=\"grid\" x1=\"30\" y1=\"170\" x2=\"360\" y2=\"170\"/><line class=\"grid\" x1=\"30\" y1=\"115\" x2=\"360\" y2=\"115\"/><line class=\"grid\" x1=\"30\" y1=\"60\" x2=\"360\" y2=\"60\"/><line class=\"axis\" x1=\"30\" y1=\"170\" x2=\"360\" y2=\"170\"/><line class=\"axis\" x1=\"168\" y1=\"16\" x2=\"168\" y2=\"203\"/><text x=\"58\" y=\"186\" text-anchor=\"middle\">-2</text><text x=\"112\" y=\"186\" text-anchor=\"middle\">-1</text><text x=\"222\" y=\"186\" text-anchor=\"middle\">1</text><text x=\"278\" y=\"186\" text-anchor=\"middle\">2</text><text x=\"332\" y=\"186\" text-anchor=\"middle\">3</text><text x=\"160\" y=\"119\" text-anchor=\"end\">1</text><text x=\"160\" y=\"64\" text-anchor=\"end\">2</text><path class=\"curve\" d=\"M57.5,60.0 L60.2,62.8 L63.0,65.5 L65.8,68.2 L68.5,71.0 L71.2,73.8 L74.0,76.5 L76.8,79.2 L79.5,82.0 L82.2,84.8 L85.0,87.5 L87.8,90.2 L90.5,93.0 L93.2,95.8 L96.0,98.5 L98.8,101.2 L101.5,104.0 L104.2,106.8 L107.0,109.5 L109.8,112.2 L112.5,115.0\"/><path class=\"curve\" d=\"M112.5,170.0 L115.2,167.2 L118.0,164.5 L120.8,161.8 L123.5,159.0 L126.2,156.2 L129.0,153.5 L131.8,150.8 L134.5,148.0 L137.2,145.2 L140.0,142.5 L142.8,139.8 L145.5,137.0 L148.2,134.2 L151.0,131.5 L153.8,128.8 L156.5,126.0 L159.2,123.2 L162.0,120.5 L164.8,117.8 L167.5,115.0\"/><path class=\"curve\" d=\"M167.5,60.0 L170.2,60.1 L173.0,60.3 L175.8,60.8 L178.5,61.4 L181.2,62.1 L184.0,63.0 L186.8,64.1 L189.5,65.4 L192.2,66.8 L195.0,68.4 L197.8,70.1 L200.5,72.0 L203.2,74.0 L206.0,76.2 L208.8,78.5 L211.5,81.0 L214.2,83.6 L217.0,86.4 L219.8,89.2 L222.5,92.2 L225.2,95.3 L228.0,98.6 L230.8,101.9 L233.5,105.3 L236.2,108.9 L239.0,112.5 L241.8,116.3 L244.5,120.1 L247.2,123.9 L250.0,127.9 L252.8,131.9 L255.5,136.0 L258.2,140.1 L261.0,144.3 L263.8,148.5 L266.5,152.8 L269.2,157.1 L272.0,161.4 L274.8,165.7 L277.5,170.0\"/><path class=\"curve\" d=\"M277.5,170.0 L280.2,167.2 L283.0,164.5 L285.8,161.8 L288.5,159.0 L291.2,156.2 L294.0,153.5 L296.8,150.8 L299.5,148.0 L302.2,145.2 L305.0,142.5 L307.8,139.8 L310.5,137.0 L313.2,134.2 L316.0,131.5 L318.8,128.8 L321.5,126.0 L324.2,123.2 L327.0,120.5 L329.8,117.8 L332.5,115.0\"/><circle class=\"dot\" cx=\"57.5\" cy=\"60.0\" r=\"5\"/><circle class=\"dot\" cx=\"112.5\" cy=\"170.0\" r=\"5\"/><circle class=\"dot\" cx=\"167.5\" cy=\"60.0\" r=\"5\"/><circle class=\"dot\" cx=\"277.5\" cy=\"115.0\" r=\"5\"/><circle class=\"dot\" cx=\"332.5\" cy=\"115.0\" r=\"5\"/><circle class=\"open\" cx=\"112.5\" cy=\"115.0\" r=\"5\"/><circle class=\"open\" cx=\"167.5\" cy=\"115.0\" r=\"5\"/><circle class=\"open\" cx=\"277.5\" cy=\"170.0\" r=\"5\"/><text x=\"356\" y=\"213\" text-anchor=\"end\">Figure A</text></svg>"
    },
    {
      "id": "math-2026-11-16-17",
      "chapter": "二、多選題",
      "number": "<17.>",
      "topic": "Rational function",
      "type": "multi_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Assume that $f(x)=\\dfrac{2x^3}{x^2+2x-3}$. Which of the following options is/are **correct**?",
      "options": {
        "1": "$\\displaystyle\\lim_{x\\to 1^-}f(x)=-\\infty$",
        "2": "$y=2x+4$ is the oblique(傾斜的) asymptote of the graph of $f(x)$.",
        "3": "$y=2x-4$ is the oblique(傾斜的) asymptote of the graph of $f(x)$.",
        "4": "$x=3$ is a vertical(垂直的) asymptote of the graph of $f(x)$.",
        "5": "$\\displaystyle\\lim_{x\\to -\\infty}f(x)=\\infty$"
      },
      "blanks": null,
      "answer": [
        "1",
        "3"
      ],
      "explanation": "$x^2+2x-3=(x+3)(x-1)$. (1) near $1^-$ the top is $2>0$ and the bottom $\\to 4\\cdot 0^-$, so $f\\to-\\infty$. Division: $2x^3=(x^2+2x-3)(2x-4)+(14x-12)$, so the oblique asymptote is $y=2x-4$. (4) ✗ the vertical asymptotes are $x=-3$ and $x=1$. (5) ✗ $f\\approx 2x\\to-\\infty$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 5
    },
    {
      "id": "math-2026-11-16-18",
      "chapter": "二、多選題",
      "number": "<18.>",
      "topic": "Continuity theory + IVT",
      "type": "multi_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Which of the following options is/are **correct**? ($[\\![\\cdot]\\!]$ is the greatest integer function.)",
      "options": {
        "1": "If $f$ is continuous at $x=a$, then $f(a)$ is defined.",
        "2": "If $\\displaystyle\\lim_{x\\to a}f(x)$ exists, then $f$ is continuous at $x=a$.",
        "3": "If $f$ and $g$ are both continuous at $x=2$, then $f+3g$ is continuous at $x=2$.",
        "4": "$f(x)=[\\![x]\\!]$ is continuous at $x=\\frac{-1}{2}$.",
        "5": "There is a root of the equation $x^3-3x+3=0$ between $0$ and $1$."
      },
      "blanks": null,
      "answer": [
        "1",
        "3",
        "4"
      ],
      "explanation": "(2) ✗ $f(a)$ may be undefined or differ from the limit. (4) $[\\![x]\\!]=-1$ for all $x$ near $\\frac{-1}{2}$. (5) ✗ $f(0)=3$, $f(1)=1$, and $f$ decreases on $[0,1]$, so $f\\ge 1>0$ there: no root.",
      "key_terms": [],
      "trap_tags": [],
      "points": 5
    },
    {
      "id": "math-2026-11-16-19",
      "chapter": "二、多選題",
      "number": "<19.>",
      "topic": "Trig / abs / greatest integer limits",
      "type": "multi_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Which of the following options is/are **correct**? ($[\\![\\cdot]\\!]$ is the greatest integer function.)",
      "options": {
        "1": "$\\displaystyle\\lim_{x\\to 0}\\frac{\\tan 3x}{x}=3$",
        "2": "$\\displaystyle\\lim_{x\\to 0^-}\\frac{x}{|x|}=1$",
        "3": "$\\displaystyle\\lim_{x\\to -1^+}[\\![x]\\!]=-2$",
        "4": "$\\displaystyle\\lim_{x\\to\\infty}\\frac{\\sin x}{x^2}=0$",
        "5": "$\\displaystyle\\lim_{x\\to 0}\\frac{1-\\cos x}{x}=0$"
      },
      "blanks": null,
      "answer": [
        "1",
        "4",
        "5"
      ],
      "explanation": "(1) $3\\cdot\\frac{\\tan 3x}{3x}\\to 3$. (2) ✗ for $x<0$, $|x|=-x$, so the quotient is $-1$. (3) ✗ $[\\![x]\\!]=-1$ on $[-1,0)$. (4) $|\\frac{\\sin x}{x^2}|\\le\\frac{1}{x^2}\\to 0$. (5) $\\frac{1-\\cos x}{x^2}\\cdot x\\to\\frac{1}{2}\\cdot 0=0$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 5
    },
    {
      "id": "math-2026-11-16-20",
      "chapter": "三、選填題",
      "number": "A",
      "topic": "Limit laws",
      "type": "fill_slots",
      "difficulty": 2,
      "chain_id": null,
      "given": "(各題均以最簡單分數作答，請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "If $\\displaystyle\\lim_{x\\to -1}f(x)=4$、$\\displaystyle\\lim_{x\\to -1}g(x)=-2$ and $\\displaystyle\\lim_{x\\to -1}h(x)=3$, then $\\displaystyle\\lim_{x\\to -1}\\left(\\frac{f(x)+g(x)h(x)}{g^2(x)+h(x)}\\right)=\\dfrac{\\boxed{20}\\boxed{21}}{\\boxed{22}}$",
      "options": null,
      "blanks": null,
      "answer": null,
      "explanation": "$\\dfrac{4+(-2)(3)}{4+3}=\\dfrac{-2}{7}$.",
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
          "v": "2"
        },
        {
          "n": 22,
          "v": "7"
        }
      ]
    },
    {
      "id": "math-2026-11-16-21",
      "chapter": "三、選填題",
      "number": "B",
      "topic": "Trig value from quadrant",
      "type": "fill_slots",
      "difficulty": 2,
      "chain_id": null,
      "given": "(各題均以最簡單分數作答，請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Assume that $\\tan x=\\frac{-20}{21}$, for $\\frac{\\pi}{2}<x<\\pi$. Find $\\cos x=\\dfrac{\\boxed{23}\\boxed{24}\\boxed{25}}{\\boxed{26}\\boxed{27}}$",
      "options": null,
      "blanks": null,
      "answer": null,
      "explanation": "Right triangle $20$, $21$, hypotenuse $\\sqrt{400+441}=29$. In the 2nd quadrant cosine is negative: $\\cos x=\\dfrac{-21}{29}$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4,
      "slots": [
        {
          "n": 23,
          "v": "-"
        },
        {
          "n": 24,
          "v": "2"
        },
        {
          "n": 25,
          "v": "1"
        },
        {
          "n": 26,
          "v": "2"
        },
        {
          "n": 27,
          "v": "9"
        }
      ]
    },
    {
      "id": "math-2026-11-16-22",
      "chapter": "三、選填題",
      "number": "C",
      "topic": "Piecewise continuity",
      "type": "fill_slots",
      "difficulty": 2,
      "chain_id": null,
      "given": "(各題均以最簡單分數作答，請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "If $f(x)=\\begin{cases}4x+3, & \\text{if } x\\le -1\\\\ x^2+ax+b, & \\text{if } -1<x<3\\\\ 27, & \\text{if } x\\ge 3\\end{cases}$ is continuous on $(-\\infty,\\infty)$, then $2a+b=\\boxed{28}\\boxed{29}$",
      "options": null,
      "blanks": null,
      "answer": null,
      "explanation": "At $x=-1$: $1-a+b=-1$. At $x=3$: $9+3a+b=27$. So $b-a=-2$ and $3a+b=18$, giving $a=5$, $b=3$, and $2a+b=13$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4,
      "slots": [
        {
          "n": 28,
          "v": "1"
        },
        {
          "n": 29,
          "v": "3"
        }
      ]
    },
    {
      "id": "math-2026-11-16-23",
      "chapter": "三、選填題",
      "number": "D",
      "topic": "Trig limit",
      "type": "fill_slots",
      "difficulty": 2,
      "chain_id": null,
      "given": "(各題均以最簡單分數作答，請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "If $f(x)=\\begin{cases}\\dfrac{1-\\cos 8x}{3x^2}, & \\text{if } x\\ne 0\\\\[4pt] \\dfrac{8}{3}, & \\text{if } x=0\\end{cases}$, then $\\displaystyle\\lim_{x\\to 0}f(x)=\\dfrac{\\boxed{30}\\boxed{31}}{\\boxed{32}}$",
      "options": null,
      "blanks": null,
      "answer": null,
      "explanation": "$\\dfrac{1-\\cos 8x}{x^2}\\to\\dfrac{64}{2}=32$; divide by $3$: $\\dfrac{32}{3}$. The value $f(0)=\\frac{8}{3}$ does not affect the limit.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4,
      "slots": [
        {
          "n": 30,
          "v": "3"
        },
        {
          "n": 31,
          "v": "2"
        },
        {
          "n": 32,
          "v": "3"
        }
      ]
    },
    {
      "id": "math-2026-11-16-24",
      "chapter": "三、選填題",
      "number": "E",
      "topic": "Removable discontinuity",
      "type": "fill_slots",
      "difficulty": 2,
      "chain_id": null,
      "given": "(各題均以最簡單分數作答，請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Assume that $f(x)=\\begin{cases}\\dfrac{x^2+ax-15}{x+3}, & \\text{if } x\\ne -3\\\\[4pt] b, & \\text{if } x=-3\\end{cases}$. If $f(x)$ is continuous at $x=-3$, then $a+3b=\\boxed{33}\\boxed{34}\\boxed{35}$",
      "options": null,
      "blanks": null,
      "answer": null,
      "explanation": "The numerator must be $0$ at $-3$: $9-3a-15=0\\Rightarrow a=-2$. Then $\\dfrac{(x-5)(x+3)}{x+3}=x-5\\to -8=b$. $a+3b=-2-24=-26$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4,
      "slots": [
        {
          "n": 33,
          "v": "-"
        },
        {
          "n": 34,
          "v": "2"
        },
        {
          "n": 35,
          "v": "6"
        }
      ]
    }
  ]
};
