// maths daily set for 2026-11-23. See prompts/weekly-routine.md.
(window.KAOGU_DAILY = window.KAOGU_DAILY || {})["maths"] = window.KAOGU_DAILY["maths"] || {};
window.KAOGU_DAILY["maths"]["2026-11-23"] = {
  "exam": "僑先部 數學（第二、三類組）期中模擬考 · Mock (113 format)",
  "questions": [
    {
      "id": "math-2026-11-23-01",
      "chapter": "一、單選題",
      "number": "<1.>",
      "topic": "Exact trig value",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Find $\\cos\\dfrac{3\\pi}{4}$.",
      "options": {
        "1": "$\\frac{1}{\\sqrt{2}}$",
        "2": "$\\frac{-1}{\\sqrt{2}}$",
        "3": "$\\frac{-\\sqrt{3}}{2}$",
        "4": "$\\frac{1}{2}$",
        "5": "$-1$"
      },
      "blanks": null,
      "answer": "2",
      "explanation": "$\\frac{3\\pi}{4}$ is in the 2nd quadrant with reference angle $\\frac{\\pi}{4}$; cosine is negative there: $-\\cos\\frac{\\pi}{4}=\\frac{-1}{\\sqrt{2}}$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-23-02",
      "chapter": "一、單選題",
      "number": "<2.>",
      "topic": "Composite function",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "If $f(x)=5x-3$ and $g\\circ f(x)=10x+4$, find $g(7)$.",
      "options": {
        "1": "$7$",
        "2": "$14$",
        "3": "$24$",
        "4": "$32$",
        "5": "$74$"
      },
      "blanks": null,
      "answer": "3",
      "explanation": "$g(7)$ needs $f(x)=7$: $5x-3=7\\Rightarrow x=2$, so $g(7)=g(f(2))=10\\cdot 2+4=24$. ($74$ is $10\\cdot7+4$, which wrongly puts $7$ into $g\\circ f$.)",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-23-03",
      "chapter": "一、單選題",
      "number": "<3.>",
      "topic": "Line equation",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Determine the equation of the line having slope(斜率) $\\frac{3}{5}$ and passing through the point $(-2,-3)$.",
      "options": {
        "1": "$y+3=\\frac{3}{5}(x+2)$",
        "2": "$y-3=\\frac{3}{5}(x-2)$",
        "3": "$x+3=\\frac{3}{5}(y+2)$",
        "4": "$y+2=\\frac{3}{5}(x+3)$",
        "5": "$y+3=\\frac{-5}{3}(x+2)$"
      },
      "blanks": null,
      "answer": "1",
      "explanation": "Point-slope form $y-y_0=m(x-x_0)$ with $(x_0,y_0)=(-2,-3)$: $y-(-3)=\\frac{3}{5}(x-(-2))$, i.e. $y+3=\\frac{3}{5}(x+2)$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-23-04",
      "chapter": "一、單選題",
      "number": "<4.>",
      "topic": "Limit by substitution",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Find $\\displaystyle\\lim_{x\\to 1}\\sqrt{x^3+7x+1}$.",
      "options": {
        "1": "$\\nexists$",
        "2": "$1$",
        "3": "$\\sqrt{3}$",
        "4": "$9$",
        "5": "$3$"
      },
      "blanks": null,
      "answer": "5",
      "explanation": "The function is continuous at $1$: $\\sqrt{1+7+1}=\\sqrt{9}=3$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-23-05",
      "chapter": "一、單選題",
      "number": "<5.>",
      "topic": "Limit of a piecewise function",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "If $f(x)=\\begin{cases}3x-2, & \\text{if } x<2\\\\ x^2+1, & \\text{if } x>2\\end{cases}$, find $\\displaystyle\\lim_{x\\to 2}f(x)$.",
      "options": {
        "1": "$\\nexists$",
        "2": "$4$",
        "3": "$5$",
        "4": "$\\frac{9}{2}$",
        "5": "$9$"
      },
      "blanks": null,
      "answer": "1",
      "explanation": "Left: $3\\cdot2-2=4$. Right: $2^2+1=5$. The one-sided limits differ, so the limit does not exist.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-23-06",
      "chapter": "一、單選題",
      "number": "<6.>",
      "topic": "Limit by substitution (trig)",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Find $\\displaystyle\\lim_{x\\to 0}\\frac{1-3x+4\\sin\\left(\\frac{\\pi}{3}+x\\right)}{2-\\cos x}$.",
      "options": {
        "1": "$3$",
        "2": "$2\\sqrt{3}$",
        "3": "$1+2\\sqrt{3}$",
        "4": "$1+4\\sqrt{3}$",
        "5": "$\\nexists$"
      },
      "blanks": null,
      "answer": "3",
      "explanation": "Everything is continuous at $0$: $\\dfrac{1-0+4\\sin\\frac{\\pi}{3}}{2-1}=1+4\\cdot\\frac{\\sqrt{3}}{2}=1+2\\sqrt{3}$. ($3$ uses $\\cos\\frac{\\pi}{3}=\\frac{1}{2}$ by mistake.)",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-23-07",
      "chapter": "一、單選題",
      "number": "<7.>",
      "topic": "Greatest integer limit",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "$[\\![\\cdot]\\!]$ is the greatest integer function, determine $\\displaystyle\\lim_{x\\to 117^-}[\\![x+2]\\!]$.",
      "options": {
        "1": "$117$",
        "2": "$118$",
        "3": "$118^-$",
        "4": "$119$",
        "5": "$\\nexists$"
      },
      "blanks": null,
      "answer": "2",
      "explanation": "For $x$ slightly less than $117$, $x+2$ is slightly less than $119$, so $[\\![x+2]\\!]=118$. A limit is a number, so $118^-$ is not an answer.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-23-08",
      "chapter": "一、單選題",
      "number": "<8.>",
      "topic": "Composite with piecewise",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "If $f(x)=\\begin{cases}2-x, & \\text{if } x<0\\\\ x^2+1, & \\text{if } x\\ge 0\\end{cases}$ and $g(x)=4x+1$, find $g\\circ f(-3)=$",
      "options": {
        "1": "$-11$",
        "2": "$9$",
        "3": "$41$",
        "4": "$21$",
        "5": "$\\nexists$"
      },
      "blanks": null,
      "answer": "4",
      "explanation": "$-3<0$, so $f(-3)=2-(-3)=5$, then $g(5)=20+1=21$. ($41$ uses the other piece: $f(-3)=10$; $-11$ forgets $f$.)",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-23-09",
      "chapter": "一、單選題",
      "number": "<9.>",
      "topic": "Slope",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Find the slope of the line that passes through $(-4,-1)$ and $(2,8)$.",
      "options": {
        "1": "$\\frac{2}{3}$",
        "2": "$\\frac{-3}{2}$",
        "3": "$\\frac{-2}{3}$",
        "4": "$\\frac{3}{2}$",
        "5": "$1$"
      },
      "blanks": null,
      "answer": "4",
      "explanation": "$m=\\dfrac{8-(-1)}{2-(-4)}=\\dfrac{9}{6}=\\dfrac{3}{2}$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-23-10",
      "chapter": "一、單選題",
      "number": "<10.>",
      "topic": "Continuity",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Which one of the following options is continuous(連續) at $x=0$?",
      "options": {
        "1": "$f(x)=\\dfrac{1}{x^3-x}$",
        "2": "$f(x)=\\sqrt{x-3}$",
        "3": "$f(x)=\\begin{cases}\\dfrac{|x|}{x}, & x\\ne 0\\\\ 0, & x=0\\end{cases}$",
        "4": "$f(x)=\\cot x$",
        "5": "$f(x)=\\begin{cases}\\dfrac{\\sin 3x}{x}, & x\\ne 0\\\\ 3, & x=0\\end{cases}$"
      },
      "blanks": null,
      "answer": "5",
      "explanation": "(5): $\\dfrac{\\sin 3x}{x}=3\\cdot\\dfrac{\\sin 3x}{3x}\\to 3=f(0)$. (1), (2), (4) are undefined at $0$; in (3) the one-sided limits are $-1$ and $1$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-23-11",
      "chapter": "一、單選題",
      "number": "<11.>",
      "topic": "Squeeze theorem",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "It is known that $5-x^2\\le f(x)\\le 4+\\sec x$ for $-1<x<1$, determine $\\displaystyle\\lim_{x\\to 0}f(x)$.",
      "options": {
        "1": "$0$",
        "2": "$4$",
        "3": "$6$",
        "4": "$5$",
        "5": "$\\nexists$"
      },
      "blanks": null,
      "answer": "4",
      "explanation": "Both bounds tend to $5$ as $x\\to 0$ ($5-0=5$ and $4+\\sec 0=4+1=5$), so by the squeeze theorem $\\lim_{x\\to 0}f(x)=5$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-23-12",
      "chapter": "一、單選題",
      "number": "<12.>",
      "topic": "Graph reading: limits",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "The following Figure is the graph of $y=f(x)$, which one of the following options is **correct**?",
      "options": {
        "1": "$\\displaystyle\\lim_{x\\to -1}f(x)=2$",
        "2": "$\\displaystyle\\lim_{x\\to 1}f(x)=4$",
        "3": "$\\displaystyle\\lim_{x\\to 3^-}f(x)=0$",
        "4": "$\\displaystyle\\lim_{x\\to -\\infty}f(x)=0$",
        "5": "$\\displaystyle\\lim_{x\\to 3^+}f(x)=2$"
      },
      "blanks": null,
      "answer": "3",
      "explanation": "From the left of $x=3$ the line falls to the open circle $(3,0)$, so $\\lim_{x\\to3^-}f(x)=0$. (1) ✗ from the left $f\\to-\\infty$. (2) ✗ left limit $4$, right limit $2$. (4) ✗ the left branch levels off at $y=1$. (5) ✗ from the right $f\\to+\\infty$; the dot $f(3)=2$ doesn't count.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4,
      "figure": "<svg viewBox=\"0 0 400 302\" role=\"img\" aria-label=\"Graph of y = f(x): for x &lt; -1 the curve approaches the horizontal asymptote y = 1 on the left and falls to −∞ at the vertical asymptote x = -1. For -1 &lt; x ≤ 1 a line rises from an open circle at (-1,2) to a filled dot at (1,4). For 1 &lt; x &lt; 3 a line falls from an open circle at (1,2) to an open circle at (3,0); a filled dot at (3,2). For x &gt; 3 the curve comes down from +∞ at the vertical asymptote x = 3 and approaches y = 0 as x → ∞.\"><line class=\"grid\" x1=\"38\" y1=\"16\" x2=\"38\" y2=\"286\"/><line class=\"grid\" x1=\"74\" y1=\"16\" x2=\"74\" y2=\"286\"/><line class=\"grid\" x1=\"110\" y1=\"16\" x2=\"110\" y2=\"286\"/><line class=\"grid\" x1=\"146\" y1=\"16\" x2=\"146\" y2=\"286\"/><line class=\"grid\" x1=\"182\" y1=\"16\" x2=\"182\" y2=\"286\"/><line class=\"grid\" x1=\"218\" y1=\"16\" x2=\"218\" y2=\"286\"/><line class=\"grid\" x1=\"254\" y1=\"16\" x2=\"254\" y2=\"286\"/><line class=\"grid\" x1=\"290\" y1=\"16\" x2=\"290\" y2=\"286\"/><line class=\"grid\" x1=\"326\" y1=\"16\" x2=\"326\" y2=\"286\"/><line class=\"grid\" x1=\"362\" y1=\"16\" x2=\"362\" y2=\"286\"/><line class=\"grid\" x1=\"20\" y1=\"286\" x2=\"380\" y2=\"286\"/><line class=\"grid\" x1=\"20\" y1=\"250\" x2=\"380\" y2=\"250\"/><line class=\"grid\" x1=\"20\" y1=\"214\" x2=\"380\" y2=\"214\"/><line class=\"grid\" x1=\"20\" y1=\"178\" x2=\"380\" y2=\"178\"/><line class=\"grid\" x1=\"20\" y1=\"142\" x2=\"380\" y2=\"142\"/><line class=\"grid\" x1=\"20\" y1=\"106\" x2=\"380\" y2=\"106\"/><line class=\"grid\" x1=\"20\" y1=\"70\" x2=\"380\" y2=\"70\"/><line class=\"grid\" x1=\"20\" y1=\"34\" x2=\"380\" y2=\"34\"/><line class=\"axis\" x1=\"20\" y1=\"178\" x2=\"380\" y2=\"178\"/><line class=\"axis\" x1=\"182\" y1=\"16\" x2=\"182\" y2=\"286\"/><text x=\"38\" y=\"193\" text-anchor=\"middle\">-4</text><text x=\"74\" y=\"193\" text-anchor=\"middle\">-3</text><text x=\"110\" y=\"193\" text-anchor=\"middle\">-2</text><text x=\"146\" y=\"193\" text-anchor=\"middle\">-1</text><text x=\"218\" y=\"193\" text-anchor=\"middle\">1</text><text x=\"254\" y=\"193\" text-anchor=\"middle\">2</text><text x=\"290\" y=\"193\" text-anchor=\"middle\">3</text><text x=\"326\" y=\"193\" text-anchor=\"middle\">4</text><text x=\"362\" y=\"193\" text-anchor=\"middle\">5</text><text x=\"176\" y=\"290\" text-anchor=\"end\">-3</text><text x=\"176\" y=\"254\" text-anchor=\"end\">-2</text><text x=\"176\" y=\"218\" text-anchor=\"end\">-1</text><text x=\"176\" y=\"146\" text-anchor=\"end\">1</text><text x=\"176\" y=\"110\" text-anchor=\"end\">2</text><text x=\"176\" y=\"74\" text-anchor=\"end\">3</text><text x=\"176\" y=\"38\" text-anchor=\"end\">4</text><line class=\"curve\" stroke-dasharray=\"5 5\" stroke-width=\"1.2\" x1=\"20\" y1=\"142\" x2=\"146\" y2=\"142\"/><line class=\"curve\" stroke-dasharray=\"5 5\" stroke-width=\"1.2\" x1=\"146\" y1=\"16\" x2=\"146\" y2=\"286\"/><line class=\"curve\" stroke-dasharray=\"5 5\" stroke-width=\"1.2\" x1=\"290\" y1=\"16\" x2=\"290\" y2=\"286\"/><path class=\"curve\" d=\"M20.0,152.3 L21.8,152.4 L23.6,152.6 L25.4,152.7 L27.2,152.9 L29.0,153.1 L30.8,153.2 L32.6,153.4 L34.4,153.6 L36.2,153.8 L38.0,154.0 L39.8,154.2 L41.6,154.4 L43.4,154.6 L45.2,154.9 L47.0,155.1 L48.8,155.3 L50.6,155.6 L52.4,155.8 L54.2,156.1 L56.0,156.4 L57.8,156.7 L59.6,157.0 L61.4,157.3 L63.2,157.7 L65.0,158.0 L66.8,158.4 L68.6,158.7 L70.4,159.1 L72.2,159.6 L74.0,160.0 L75.8,160.5 L77.6,160.9 L79.4,161.5 L81.2,162.0 L83.0,162.6 L84.8,163.2 L86.6,163.8 L88.4,164.5 L90.2,165.2 L92.0,166.0 L93.8,166.8 L95.6,167.7 L97.4,168.7 L99.2,169.7 L101.0,170.8 L102.8,172.0 L104.6,173.3 L106.4,174.7 L108.2,176.3 L110.0,178.0 L111.8,179.9 L113.6,182.0 L115.4,184.4 L117.2,187.0 L119.0,190.0 L120.8,193.4 L122.6,197.4 L124.4,202.0 L126.2,207.5 L128.0,214.0 L129.8,222.0 L131.6,232.0 L133.4,244.9 L135.2,262.0 L137.0,286.0\"/><path class=\"curve\" d=\"M146.0,106.0 L147.8,104.2 L149.6,102.4 L151.4,100.6 L153.2,98.8 L155.0,97.0 L156.8,95.2 L158.6,93.4 L160.4,91.6 L162.2,89.8 L164.0,88.0 L165.8,86.2 L167.6,84.4 L169.4,82.6 L171.2,80.8 L173.0,79.0 L174.8,77.2 L176.6,75.4 L178.4,73.6 L180.2,71.8 L182.0,70.0 L183.8,68.2 L185.6,66.4 L187.4,64.6 L189.2,62.8 L191.0,61.0 L192.8,59.2 L194.6,57.4 L196.4,55.6 L198.2,53.8 L200.0,52.0 L201.8,50.2 L203.6,48.4 L205.4,46.6 L207.2,44.8 L209.0,43.0 L210.8,41.2 L212.6,39.4 L214.4,37.6 L216.2,35.8 L218.0,34.0\"/><path class=\"curve\" d=\"M218.0,106.0 L219.8,107.8 L221.6,109.6 L223.4,111.4 L225.2,113.2 L227.0,115.0 L228.8,116.8 L230.6,118.6 L232.4,120.4 L234.2,122.2 L236.0,124.0 L237.8,125.8 L239.6,127.6 L241.4,129.4 L243.2,131.2 L245.0,133.0 L246.8,134.8 L248.6,136.6 L250.4,138.4 L252.2,140.2 L254.0,142.0 L255.8,143.8 L257.6,145.6 L259.4,147.4 L261.2,149.2 L263.0,151.0 L264.8,152.8 L266.6,154.6 L268.4,156.4 L270.2,158.2 L272.0,160.0 L273.8,161.8 L275.6,163.6 L277.4,165.4 L279.2,167.2 L281.0,169.0 L282.8,170.8 L284.6,172.6 L286.4,174.4 L288.2,176.2 L290.0,178.0\"/><path class=\"curve\" d=\"M306.4,19.6 L307.6,30.7 L308.8,40.3 L310.0,48.7 L311.3,56.2 L312.5,62.8 L313.7,68.8 L315.0,74.1 L316.2,79.0 L317.4,83.4 L318.6,87.5 L319.9,91.2 L321.1,94.6 L322.3,97.8 L323.5,100.7 L324.8,103.5 L326.0,106.0 L327.2,108.4 L328.5,110.6 L329.7,112.7 L330.9,114.6 L332.1,116.5 L333.4,118.2 L334.6,119.9 L335.8,121.4 L337.0,122.9 L338.3,124.3 L339.5,125.6 L340.7,126.9 L342.0,128.1 L343.2,129.3 L344.4,130.4 L345.6,131.4 L346.9,132.4 L348.1,133.4 L349.3,134.3 L350.5,135.2 L351.8,136.0 L353.0,136.9 L354.2,137.6 L355.5,138.4 L356.7,139.1 L357.9,139.8 L359.1,140.5 L360.4,141.2 L361.6,141.8 L362.8,142.4 L364.0,143.0 L365.3,143.6 L366.5,144.1 L367.7,144.7 L369.0,145.2 L370.2,145.7 L371.4,146.2 L372.6,146.6 L373.9,147.1 L375.1,147.5 L376.3,148.0 L377.5,148.4 L378.8,148.8 L380.0,149.2\"/><circle class=\"dot\" cx=\"218.0\" cy=\"34.0\" r=\"4.5\"/><circle class=\"dot\" cx=\"290.0\" cy=\"106.0\" r=\"4.5\"/><circle class=\"open\" cx=\"146.0\" cy=\"106.0\" r=\"4.5\"/><circle class=\"open\" cx=\"218.0\" cy=\"106.0\" r=\"4.5\"/><circle class=\"open\" cx=\"290.0\" cy=\"178.0\" r=\"4.5\"/><text x=\"376\" y=\"296\" text-anchor=\"end\">Figure</text></svg>"
    },
    {
      "id": "math-2026-11-23-13",
      "chapter": "一、單選題",
      "number": "<13.>",
      "topic": "Graph reading: continuity & asymptotes",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Accept the question <12.>, which one of the following options is **wrong**?",
      "options": {
        "1": "$f$ is left-continuous at $x=1$.",
        "2": "$f$ has exactly two horizontal(水平的) asymptotes(漸近線).",
        "3": "$f$ has exactly two vertical(垂直的) asymptotes.",
        "4": "$f$ is continuous at $x=0$.",
        "5": "$f$ is continuous at $x=3$."
      },
      "blanks": null,
      "answer": "5",
      "explanation": "At $x=3$ the left limit is $0$, the right side goes to $+\\infty$, and $f(3)=2$, so $f$ is not continuous there. The others are true: $\\lim_{x\\to1^-}f=4=f(1)$; horizontal asymptotes $y=1$ and $y=0$; vertical asymptotes $x=-1$ and $x=3$; near $0$ the graph is the line $y=x+3$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4,
      "figure": "<svg viewBox=\"0 0 400 302\" role=\"img\" aria-label=\"Graph of y = f(x): for x &lt; -1 the curve approaches the horizontal asymptote y = 1 on the left and falls to −∞ at the vertical asymptote x = -1. For -1 &lt; x ≤ 1 a line rises from an open circle at (-1,2) to a filled dot at (1,4). For 1 &lt; x &lt; 3 a line falls from an open circle at (1,2) to an open circle at (3,0); a filled dot at (3,2). For x &gt; 3 the curve comes down from +∞ at the vertical asymptote x = 3 and approaches y = 0 as x → ∞.\"><line class=\"grid\" x1=\"38\" y1=\"16\" x2=\"38\" y2=\"286\"/><line class=\"grid\" x1=\"74\" y1=\"16\" x2=\"74\" y2=\"286\"/><line class=\"grid\" x1=\"110\" y1=\"16\" x2=\"110\" y2=\"286\"/><line class=\"grid\" x1=\"146\" y1=\"16\" x2=\"146\" y2=\"286\"/><line class=\"grid\" x1=\"182\" y1=\"16\" x2=\"182\" y2=\"286\"/><line class=\"grid\" x1=\"218\" y1=\"16\" x2=\"218\" y2=\"286\"/><line class=\"grid\" x1=\"254\" y1=\"16\" x2=\"254\" y2=\"286\"/><line class=\"grid\" x1=\"290\" y1=\"16\" x2=\"290\" y2=\"286\"/><line class=\"grid\" x1=\"326\" y1=\"16\" x2=\"326\" y2=\"286\"/><line class=\"grid\" x1=\"362\" y1=\"16\" x2=\"362\" y2=\"286\"/><line class=\"grid\" x1=\"20\" y1=\"286\" x2=\"380\" y2=\"286\"/><line class=\"grid\" x1=\"20\" y1=\"250\" x2=\"380\" y2=\"250\"/><line class=\"grid\" x1=\"20\" y1=\"214\" x2=\"380\" y2=\"214\"/><line class=\"grid\" x1=\"20\" y1=\"178\" x2=\"380\" y2=\"178\"/><line class=\"grid\" x1=\"20\" y1=\"142\" x2=\"380\" y2=\"142\"/><line class=\"grid\" x1=\"20\" y1=\"106\" x2=\"380\" y2=\"106\"/><line class=\"grid\" x1=\"20\" y1=\"70\" x2=\"380\" y2=\"70\"/><line class=\"grid\" x1=\"20\" y1=\"34\" x2=\"380\" y2=\"34\"/><line class=\"axis\" x1=\"20\" y1=\"178\" x2=\"380\" y2=\"178\"/><line class=\"axis\" x1=\"182\" y1=\"16\" x2=\"182\" y2=\"286\"/><text x=\"38\" y=\"193\" text-anchor=\"middle\">-4</text><text x=\"74\" y=\"193\" text-anchor=\"middle\">-3</text><text x=\"110\" y=\"193\" text-anchor=\"middle\">-2</text><text x=\"146\" y=\"193\" text-anchor=\"middle\">-1</text><text x=\"218\" y=\"193\" text-anchor=\"middle\">1</text><text x=\"254\" y=\"193\" text-anchor=\"middle\">2</text><text x=\"290\" y=\"193\" text-anchor=\"middle\">3</text><text x=\"326\" y=\"193\" text-anchor=\"middle\">4</text><text x=\"362\" y=\"193\" text-anchor=\"middle\">5</text><text x=\"176\" y=\"290\" text-anchor=\"end\">-3</text><text x=\"176\" y=\"254\" text-anchor=\"end\">-2</text><text x=\"176\" y=\"218\" text-anchor=\"end\">-1</text><text x=\"176\" y=\"146\" text-anchor=\"end\">1</text><text x=\"176\" y=\"110\" text-anchor=\"end\">2</text><text x=\"176\" y=\"74\" text-anchor=\"end\">3</text><text x=\"176\" y=\"38\" text-anchor=\"end\">4</text><line class=\"curve\" stroke-dasharray=\"5 5\" stroke-width=\"1.2\" x1=\"20\" y1=\"142\" x2=\"146\" y2=\"142\"/><line class=\"curve\" stroke-dasharray=\"5 5\" stroke-width=\"1.2\" x1=\"146\" y1=\"16\" x2=\"146\" y2=\"286\"/><line class=\"curve\" stroke-dasharray=\"5 5\" stroke-width=\"1.2\" x1=\"290\" y1=\"16\" x2=\"290\" y2=\"286\"/><path class=\"curve\" d=\"M20.0,152.3 L21.8,152.4 L23.6,152.6 L25.4,152.7 L27.2,152.9 L29.0,153.1 L30.8,153.2 L32.6,153.4 L34.4,153.6 L36.2,153.8 L38.0,154.0 L39.8,154.2 L41.6,154.4 L43.4,154.6 L45.2,154.9 L47.0,155.1 L48.8,155.3 L50.6,155.6 L52.4,155.8 L54.2,156.1 L56.0,156.4 L57.8,156.7 L59.6,157.0 L61.4,157.3 L63.2,157.7 L65.0,158.0 L66.8,158.4 L68.6,158.7 L70.4,159.1 L72.2,159.6 L74.0,160.0 L75.8,160.5 L77.6,160.9 L79.4,161.5 L81.2,162.0 L83.0,162.6 L84.8,163.2 L86.6,163.8 L88.4,164.5 L90.2,165.2 L92.0,166.0 L93.8,166.8 L95.6,167.7 L97.4,168.7 L99.2,169.7 L101.0,170.8 L102.8,172.0 L104.6,173.3 L106.4,174.7 L108.2,176.3 L110.0,178.0 L111.8,179.9 L113.6,182.0 L115.4,184.4 L117.2,187.0 L119.0,190.0 L120.8,193.4 L122.6,197.4 L124.4,202.0 L126.2,207.5 L128.0,214.0 L129.8,222.0 L131.6,232.0 L133.4,244.9 L135.2,262.0 L137.0,286.0\"/><path class=\"curve\" d=\"M146.0,106.0 L147.8,104.2 L149.6,102.4 L151.4,100.6 L153.2,98.8 L155.0,97.0 L156.8,95.2 L158.6,93.4 L160.4,91.6 L162.2,89.8 L164.0,88.0 L165.8,86.2 L167.6,84.4 L169.4,82.6 L171.2,80.8 L173.0,79.0 L174.8,77.2 L176.6,75.4 L178.4,73.6 L180.2,71.8 L182.0,70.0 L183.8,68.2 L185.6,66.4 L187.4,64.6 L189.2,62.8 L191.0,61.0 L192.8,59.2 L194.6,57.4 L196.4,55.6 L198.2,53.8 L200.0,52.0 L201.8,50.2 L203.6,48.4 L205.4,46.6 L207.2,44.8 L209.0,43.0 L210.8,41.2 L212.6,39.4 L214.4,37.6 L216.2,35.8 L218.0,34.0\"/><path class=\"curve\" d=\"M218.0,106.0 L219.8,107.8 L221.6,109.6 L223.4,111.4 L225.2,113.2 L227.0,115.0 L228.8,116.8 L230.6,118.6 L232.4,120.4 L234.2,122.2 L236.0,124.0 L237.8,125.8 L239.6,127.6 L241.4,129.4 L243.2,131.2 L245.0,133.0 L246.8,134.8 L248.6,136.6 L250.4,138.4 L252.2,140.2 L254.0,142.0 L255.8,143.8 L257.6,145.6 L259.4,147.4 L261.2,149.2 L263.0,151.0 L264.8,152.8 L266.6,154.6 L268.4,156.4 L270.2,158.2 L272.0,160.0 L273.8,161.8 L275.6,163.6 L277.4,165.4 L279.2,167.2 L281.0,169.0 L282.8,170.8 L284.6,172.6 L286.4,174.4 L288.2,176.2 L290.0,178.0\"/><path class=\"curve\" d=\"M306.4,19.6 L307.6,30.7 L308.8,40.3 L310.0,48.7 L311.3,56.2 L312.5,62.8 L313.7,68.8 L315.0,74.1 L316.2,79.0 L317.4,83.4 L318.6,87.5 L319.9,91.2 L321.1,94.6 L322.3,97.8 L323.5,100.7 L324.8,103.5 L326.0,106.0 L327.2,108.4 L328.5,110.6 L329.7,112.7 L330.9,114.6 L332.1,116.5 L333.4,118.2 L334.6,119.9 L335.8,121.4 L337.0,122.9 L338.3,124.3 L339.5,125.6 L340.7,126.9 L342.0,128.1 L343.2,129.3 L344.4,130.4 L345.6,131.4 L346.9,132.4 L348.1,133.4 L349.3,134.3 L350.5,135.2 L351.8,136.0 L353.0,136.9 L354.2,137.6 L355.5,138.4 L356.7,139.1 L357.9,139.8 L359.1,140.5 L360.4,141.2 L361.6,141.8 L362.8,142.4 L364.0,143.0 L365.3,143.6 L366.5,144.1 L367.7,144.7 L369.0,145.2 L370.2,145.7 L371.4,146.2 L372.6,146.6 L373.9,147.1 L375.1,147.5 L376.3,148.0 L377.5,148.4 L378.8,148.8 L380.0,149.2\"/><circle class=\"dot\" cx=\"218.0\" cy=\"34.0\" r=\"4.5\"/><circle class=\"dot\" cx=\"290.0\" cy=\"106.0\" r=\"4.5\"/><circle class=\"open\" cx=\"146.0\" cy=\"106.0\" r=\"4.5\"/><circle class=\"open\" cx=\"218.0\" cy=\"106.0\" r=\"4.5\"/><circle class=\"open\" cx=\"290.0\" cy=\"178.0\" r=\"4.5\"/><text x=\"376\" y=\"296\" text-anchor=\"end\">Figure</text></svg>"
    },
    {
      "id": "math-2026-11-23-14",
      "chapter": "一、單選題",
      "number": "<14.>",
      "topic": "Vertical asymptote",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Which one of the following options has a vertical asymptote at $x=-2$? ($[\\![\\cdot]\\!]$ is the greatest integer function.)",
      "options": {
        "1": "$f(x)=\\dfrac{x^2-4}{x+2}$",
        "2": "$f(x)=\\dfrac{\\cos x}{x^2+3x+2}$",
        "3": "$f(x)=[\\![x+2]\\!]$",
        "4": "$f(x)=\\dfrac{x+2}{\\sqrt[3]{x}}$",
        "5": "$f(x)=\\dfrac{x^2+5x+6}{x^2-4}$"
      },
      "blanks": null,
      "answer": "2",
      "explanation": "$x^2+3x+2=(x+1)(x+2)$ and $\\cos(-2)\\ne 0$, so $f\\to\\pm\\infty$ at $-2$. (1) and (5) cancel $x+2$ (holes); (3) only jumps; (4) has its asymptote at $x=0$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-23-15",
      "chapter": "一、單選題",
      "number": "<15.>",
      "topic": "Trig limit",
      "type": "single_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Find $\\displaystyle\\lim_{x\\to 0}\\frac{1-\\cos 6x}{x\\sin 2x}$.",
      "options": {
        "1": "$9$",
        "2": "$3$",
        "3": "$6$",
        "4": "$\\frac{9}{2}$",
        "5": "$18$"
      },
      "blanks": null,
      "answer": "1",
      "explanation": "$1-\\cos 6x\\approx\\frac{(6x)^2}{2}=18x^2$ and $x\\sin 2x\\approx 2x^2$, so the limit is $\\frac{18}{2}=9$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4
    },
    {
      "id": "math-2026-11-23-16",
      "chapter": "二、複選題",
      "number": "<16.>",
      "topic": "Limit theory",
      "type": "multi_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將正確答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Which of the following options are **wrong**?",
      "options": {
        "1": "If $\\displaystyle\\lim_{x\\to a^-}f(x)$ and $\\displaystyle\\lim_{x\\to a^+}f(x)$ both exist and are equal, then $\\displaystyle\\lim_{x\\to a}f(x)$ exists.",
        "2": "If $\\displaystyle\\lim_{x\\to a}f(x)=L$, then $f(a)=L$.",
        "3": "If $\\displaystyle\\lim_{x\\to a}f(x)g(x)$ exists, then $\\displaystyle\\lim_{x\\to a}f(x)$ and $\\displaystyle\\lim_{x\\to a}g(x)$ both exist.",
        "4": "$\\displaystyle\\lim_{x\\to 0^-}\\frac{1}{x^2}=-\\infty$",
        "5": "$\\displaystyle\\lim_{x\\to 4}\\sqrt{x}=2$"
      },
      "blanks": null,
      "answer": [
        "2",
        "3",
        "4"
      ],
      "explanation": "(2) ✗ $f(a)$ may be undefined or different (a hole). (3) ✗ e.g. $f=\\frac{1}{x}$, $g=x$: $fg=1$ but $\\lim f$ does not exist. (4) ✗ $x^2>0$ on both sides, so $\\frac{1}{x^2}\\to+\\infty$. (1) and (5) are true.",
      "key_terms": [],
      "trap_tags": [],
      "points": 5
    },
    {
      "id": "math-2026-11-23-17",
      "chapter": "二、複選題",
      "number": "<17.>",
      "topic": "Continuity theory + IVT",
      "type": "multi_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將正確答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Which of the following options are **correct**?",
      "options": {
        "1": "If $f$ is continuous on $[a,b]$, then $f$ takes every value between $f(a)$ and $f(b)$.",
        "2": "If $f$ is continuous on $[1,2]$ and $f(1)<0<f(2)$, then $f(x)=0$ has a root in $(1,2)$.",
        "3": "$f(x)=|x-1|$ is continuous at $x=1$.",
        "4": "$f(x)=\\tan x$ is continuous on $[0,\\pi]$.",
        "5": "There is a root of the equation $x^3+x-3=0$ between $0$ and $1$."
      },
      "blanks": null,
      "answer": [
        "1",
        "2",
        "3"
      ],
      "explanation": "(1) and (2) are the Intermediate Value Theorem. (3) $|x-1|\\to 0=f(1)$. (4) ✗ $\\tan x$ is undefined at $\\frac{\\pi}{2}$. (5) ✗ $f(0)=-3$, $f(1)=-1$, and $f$ is increasing, so $f<0$ on $[0,1]$: no root there.",
      "key_terms": [],
      "trap_tags": [],
      "points": 5
    },
    {
      "id": "math-2026-11-23-18",
      "chapter": "二、複選題",
      "number": "<18.>",
      "topic": "Rational function: asymptotes",
      "type": "multi_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將正確答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "If $f(x)=\\dfrac{x^3+1}{x^2-x-6}$, which of the following options are **correct**?",
      "options": {
        "1": "$\\displaystyle\\lim_{x\\to 3^+}f(x)=\\infty$",
        "2": "$\\displaystyle\\lim_{x\\to -2^-}f(x)=\\infty$",
        "3": "$y=x+1$ is an oblique(傾斜的) asymptote of the graph of $f$.",
        "4": "$y=x-1$ is an oblique(傾斜的) asymptote of the graph of $f$.",
        "5": "$x=-2$ is a vertical(垂直的) asymptote of the graph of $f$."
      },
      "blanks": null,
      "answer": [
        "1",
        "3",
        "5"
      ],
      "explanation": "$x^2-x-6=(x-3)(x+2)$. (1) $\\frac{28}{0^+}\\to\\infty$. (2) ✗ at $-2^-$ the bottom is $(-5)(0^-)\\to 0^+$ and the top is $-7$, so $f\\to-\\infty$. (3) $x^3+1=(x^2-x-6)(x+1)+(7x+7)$, so the oblique asymptote is $y=x+1$, not $y=x-1$. (5) the top is $-7\\ne 0$ at $x=-2$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 5
    },
    {
      "id": "math-2026-11-23-19",
      "chapter": "二、複選題",
      "number": "<19.>",
      "topic": "sin kx / x and x sin(k/x)",
      "type": "multi_choice",
      "difficulty": 2,
      "chain_id": null,
      "given": "(請將正確答案填入答案卡內，注意題號不要劃錯!!)",
      "stem": "Which of the following options are **wrong**?",
      "options": {
        "1": "$\\displaystyle\\lim_{x\\to 0}\\frac{\\sin 2x}{5x}=\\frac{2}{5}$",
        "2": "$\\displaystyle\\lim_{x\\to\\infty}5x\\sin\\frac{2}{x}=10$",
        "3": "$\\displaystyle\\lim_{x\\to\\infty}\\frac{\\sin 2x}{5x}=\\frac{2}{5}$",
        "4": "$\\displaystyle\\lim_{x\\to 0}5x\\sin\\frac{2}{x}=10$",
        "5": "$\\displaystyle\\lim_{x\\to 0}\\frac{\\sin 2x}{\\sin 5x}=\\frac{2}{5}$"
      },
      "blanks": null,
      "answer": [
        "3",
        "4"
      ],
      "explanation": "(3) ✗ $|\\sin 2x|\\le 1$, so $\\frac{\\sin 2x}{5x}$ is squeezed to $0$. (4) ✗ $|5x\\sin\\frac{2}{x}|\\le 5|x|\\to 0$. (1) $\\frac{2}{5}\\cdot\\frac{\\sin 2x}{2x}\\to\\frac{2}{5}$; (2) $10\\cdot\\frac{\\sin(2/x)}{2/x}\\to 10$; (5) $\\frac{\\sin 2x}{2x}\\cdot\\frac{5x}{\\sin 5x}\\cdot\\frac{2}{5}\\to\\frac{2}{5}$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 5
    },
    {
      "id": "math-2026-11-23-20",
      "chapter": "三、選填題",
      "number": "A",
      "topic": "Limit laws",
      "type": "fill_slots",
      "difficulty": 2,
      "chain_id": null,
      "given": "(各題的答案，均以最簡單分數作答，劃填至答案卡上指定的題號內，否則不予計分)",
      "stem": "If $\\displaystyle\\lim_{x\\to 3}f(x)=-1$ and $\\displaystyle\\lim_{x\\to 3}g(x)=4$; then $\\displaystyle\\lim_{x\\to 3}\\frac{2f^2(x)+g(x)}{\\big(g(x)-f(x)\\big)^2}=\\dfrac{\\boxed{20}}{\\boxed{21}\\boxed{22}}$",
      "options": null,
      "blanks": null,
      "answer": null,
      "explanation": "$\\dfrac{2(-1)^2+4}{(4-(-1))^2}=\\dfrac{6}{25}$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4,
      "slots": [
        {
          "n": 20,
          "v": "6"
        },
        {
          "n": 21,
          "v": "2"
        },
        {
          "n": 22,
          "v": "5"
        }
      ]
    },
    {
      "id": "math-2026-11-23-21",
      "chapter": "三、選填題",
      "number": "B",
      "topic": "Trig limit",
      "type": "fill_slots",
      "difficulty": 2,
      "chain_id": null,
      "given": "(各題的答案，均以最簡單分數作答，劃填至答案卡上指定的題號內，否則不予計分)",
      "stem": "If $f(x)=\\begin{cases}\\dfrac{1-\\cos 9x}{2x^2}, & x\\ne 0\\\\[4pt] \\dfrac{9}{2}, & x=0\\end{cases}$, then $\\displaystyle\\lim_{x\\to 0}f(x)=\\dfrac{\\boxed{23}\\boxed{24}}{\\boxed{25}}$",
      "options": null,
      "blanks": null,
      "answer": null,
      "explanation": "$\\dfrac{1-\\cos 9x}{x^2}\\to\\dfrac{81}{2}$; divide by $2$: $\\dfrac{81}{4}$. The value $f(0)=\\frac{9}{2}$ does not affect the limit.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4,
      "slots": [
        {
          "n": 23,
          "v": "8"
        },
        {
          "n": 24,
          "v": "1"
        },
        {
          "n": 25,
          "v": "4"
        }
      ]
    },
    {
      "id": "math-2026-11-23-22",
      "chapter": "三、選填題",
      "number": "C",
      "topic": "Piecewise continuity",
      "type": "fill_slots",
      "difficulty": 2,
      "chain_id": null,
      "given": "(各題的答案，均以最簡單分數作答，劃填至答案卡上指定的題號內，否則不予計分)",
      "stem": "If $f(x)=\\begin{cases}x-1, & x\\le -2\\\\ x^2+ax+b, & -2<x<1\\\\ 12, & x\\ge 1\\end{cases}$ is a continuous function, then $2a+b=\\boxed{26}\\boxed{27}$",
      "options": null,
      "blanks": null,
      "answer": null,
      "explanation": "At $x=-2$: $4-2a+b=-3$. At $x=1$: $1+a+b=12$. So $b-2a=-7$ and $a+b=11$, giving $a=6$, $b=5$, and $2a+b=17$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4,
      "slots": [
        {
          "n": 26,
          "v": "1"
        },
        {
          "n": 27,
          "v": "7"
        }
      ]
    },
    {
      "id": "math-2026-11-23-23",
      "chapter": "三、選填題",
      "number": "D",
      "topic": "0/0 limit with nested radicals",
      "type": "fill_slots",
      "difficulty": 2,
      "chain_id": null,
      "given": "(各題的答案，均以最簡單分數作答，劃填至答案卡上指定的題號內，否則不予計分)",
      "stem": "Evaluate $\\displaystyle\\lim_{x\\to 20}\\frac{\\sqrt{4+\\sqrt{x+5}}-3}{x-20}=\\dfrac{\\boxed{28}}{\\boxed{29}\\boxed{30}}$",
      "options": null,
      "blanks": null,
      "answer": null,
      "explanation": "Let $u=\\sqrt{4+\\sqrt{x+5}}\\to 3$. $u^2-9=\\sqrt{x+5}-5=\\dfrac{x-20}{\\sqrt{x+5}+5}$, so $\\dfrac{u-3}{x-20}=\\dfrac{1}{(u+3)(\\sqrt{x+5}+5)}\\to\\dfrac{1}{6\\cdot 10}=\\dfrac{1}{60}$.",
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
          "v": "6"
        },
        {
          "n": 30,
          "v": "0"
        }
      ]
    },
    {
      "id": "math-2026-11-23-24",
      "chapter": "三、選填題",
      "number": "E",
      "topic": "Removable discontinuity",
      "type": "fill_slots",
      "difficulty": 2,
      "chain_id": null,
      "given": "(各題的答案，均以最簡單分數作答，劃填至答案卡上指定的題號內，否則不予計分)",
      "stem": "If $f(x)=\\begin{cases}\\dfrac{x^2+ax+b}{x-4}, & x\\ne 4\\\\[4pt] -2, & x=4\\end{cases}$ is a continuous function, then $a+b=\\boxed{31}\\boxed{32}$",
      "options": null,
      "blanks": null,
      "answer": null,
      "explanation": "The top must be $0$ at $4$, so $x^2+ax+b=(x-4)(x+k)$ and $f(x)=x+k$ for $x\\ne4$. Continuity: $4+k=-2\\Rightarrow k=-6$. So $x^2+ax+b=(x-4)(x-6)=x^2-10x+24$: $a=-10$, $b=24$, $a+b=14$.",
      "key_terms": [],
      "trap_tags": [],
      "points": 4,
      "slots": [
        {
          "n": 31,
          "v": "1"
        },
        {
          "n": 32,
          "v": "4"
        }
      ]
    }
  ]
};
