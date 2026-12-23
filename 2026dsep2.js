// 2026dsep2.js
// 直接用 .push 追加題目，不會覆蓋之前的數據
questions.push(
    {
        id: "2026-DSE-MATH-CP2-Q01",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Algebra"],
        topic: ["Algebraic Fractions and Fractional Equations"],
        difficulty: 1,
        content: {
          tc: `$\\dfrac{1}{k+2} + \\dfrac{3}{5k-6} =$
<div class="q-mcopt">
A.\t$\\dfrac{-8k}{(k+2)(5k-6)}$。<br>
B.\t$\\dfrac{-2k}{(k+2)(5k-6)}$。<br>
C.\t$\\dfrac{2k}{(k+2)(5k-6)}$。<br>
D.\t$\\dfrac{8k}{(k+2)(5k-6)}$。
</div>`,
          en: `$\\dfrac{1}{k+2} + \\dfrac{3}{5k-6} =$
<div class="q-mcopt">
A.	$\\dfrac{-8k}{(k+2)(5k-6)}$. <br>
B.	$\\dfrac{-2k}{(k+2)(5k-6)}$. <br>
C.	$\\dfrac{2k}{(k+2)(5k-6)}$. <br>
D.	$\\dfrac{8k}{(k+2)(5k-6)}$. 
</div>`
        },
        hint: {
          tc: `通分後合併分子。`,
          en: `Combine the fractions over a common denominator and simplify the numerator.`
        },
        solution: `D (89%)<p><iframe src="https://www.youtube.com/embed/5cLhYAQ1Uy0?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q02",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Algebra"],
        topic: ["Laws of Indices"],
        difficulty: 1,
        content: {
          tc: `$\\dfrac{9^{3n+1}}{(3^{2n+3})(27^{2n+1})} =$
<div class="q-mcopt">
A.\t$9^{-n-2}$。<br>
B.\t$9^{-n-1}$。<br>
C.\t$9^{n-2}$。<br>
D.\t$9^{n-1}$。
</div>`,
          en: `$\\dfrac{9^{3n+1}}{(3^{2n+3})(27^{2n+1})} =$
<div class="q-mcopt">
A.	$9^{-n-2}$. <br>
B.	$9^{-n-1}$. <br>
C.	$9^{n-2}$. <br>
D.	$9^{n-1}$. 
</div>`
        },
        hint: {
          tc: `化成相同底數後簡化指數。`,
          en: `Express with the same base and simplify the indices.`
        },
        solution: `A (75%)<p><iframe src="https://www.youtube.com/embed/HB1laOSopHk?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q03",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Algebra"],
        topic: ["Factorization"],
        difficulty: 1,
        content: {
          tc: `$(2\\alpha - \\beta)^2 + (\\alpha - 2\\beta)^2 =$
<div class="q-mcopt">
A.\t$3\\alpha^2 - 4\\alpha\\beta + 3\\beta^2$。<br>
B.\t$3\\alpha^2 - 8\\alpha\\beta + 3\\beta^2$。<br>
C.\t$5\\alpha^2 - 4\\alpha\\beta + 5\\beta^2$。<br>
D.\t$5\\alpha^2 - 8\\alpha\\beta + 5\\beta^2$。
</div>`,
          en: `$(2\\alpha - \\beta)^2 + (\\alpha - 2\\beta)^2 =$
<div class="q-mcopt">
A.	$3\\alpha^2 - 4\\alpha\\beta + 3\\beta^2$. <br>
B.	$3\\alpha^2 - 8\\alpha\\beta + 3\\beta^2$. <br>
C.	$5\\alpha^2 - 4\\alpha\\beta + 5\\beta^2$. <br>
D.	$5\\alpha^2 - 8\\alpha\\beta + 5\\beta^2$. 
</div>`
        },
        hint: {
          tc: `展開兩個完全平方後合併同類項。`,
          en: `Expand the two perfect squares and combine like terms.`
        },
        solution: `D (82%)<p><iframe src="https://www.youtube.com/embed/zGwkOPQodpg?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q04",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Algebra"],
        topic: ["Approximation and Errors"],
        difficulty: 1,
        content: {
          tc: `$230.045678 =$
<div class="q-mcopt">
A.\t$230.0$（準確至四位有效數字）。<br>
B.\t$230.046$（準確至四位有效數字）。<br>
C.\t$230.0456$（準確至四位小數）。<br>
D.\t$230.04568$（準確至四位小數）。
</div>`,
          en: `$230.045678 =$
<div class="q-mcopt">
A.	$230.0$ (correct to 4 significant figures). <br>
B.	$230.046$ (correct to 4 significant figures). <br>
C.	$230.0456$ (correct to 4 decimal places). <br>
D.	$230.04568$ (correct to 4 decimal places). 
</div>`
        },
        hint: {
          tc: `注意有效數字與小數位的分別。`,
          en: `Note the difference between significant figures and decimal places.`
        },
        solution: `A (82%)<p><iframe src="https://www.youtube.com/embed/bVXRgEYmCnE?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q05",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Algebra"],
        topic: ["Identities", "Polynomials"],
        difficulty: 1,
        content: {
          tc: `若 $m$ 及 $n$ 均為常數使得 $(x-5)(x+m)-4(x+n)=x(x+6)+1$，則 $n=$
<div class="q-mcopt">
A.\t$-19$。<br>
B.\t$-3$。<br>
C.\t$9$。<br>
D.\t$15$。
</div>`,
          en: `If $m$ and $n$ are constants such that $(x-5)(x+m)-4(x+n)=x(x+6)+1$, then $n=$
<div class="q-mcopt">
A.	$-19$. <br>
B.	$-3$. <br>
C.	$9$. <br>
D.	$15$. 
</div>`
        },
        hint: {
          tc: `展開兩邊並比較常數項及一次項係數。`,
          en: `Expand both sides and compare the constant terms and the coefficients of the linear terms.`
        },
        solution: `A (79%)<p><iframe src="https://www.youtube.com/embed/uUapqbqFjms?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q06",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Algebra"],
        topic: ["Quadratic Equations in One Unknown"],
        difficulty: 2,
        content: {
          tc: `解 $(x+2s)(x+t)=sx+st$，其中 $s$ 及 $t$ 均為常數。
<div class="q-mcopt">
A.\t$x = -s$<br>
B.\t$x = -2s$<br>
C.\t$x = -s$  或  $x = -t$<br>
D.\t$x = -2s$  或  $x = -t$
</div>`,
          en: `Solve $(x+2s)(x+t)=sx+st$, where $s$ and $t$ are constants.
<div class="q-mcopt">
A.	$x = -s$ <br>
B.	$x = -2s$ <br>
C.	$x = -s$  or  $x = -t$ <br>
D.	$x = -2s$  or  $x = -t$
</div>`
        },
        hint: {
          tc: `移項後因式分解。`,
          en: `Move terms and factorize.`
        },
        solution: `C (68%)<p><iframe src="https://www.youtube.com/embed/ffhGh7ddD7M?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q07",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Algebra"],
        topic: ["Polynomials", "Remainder Theorem and Factor Theorem"],
        difficulty: 1,
        content: {
          tc: `設 $\\mathrm{f}(x)=(x+d)(x-2)+9x$，其中 $d$ 為一常數。 若 $\\mathrm{f}(1+d)=0$，則 $d=$
<div class="q-mcopt">
A.\t$-2$。<br>
B.\t$-1$。<br>
C.\t$1$。<br>
D.\t$2$。
</div>`,
          en: `Let $\\mathrm{f}(x)=(x+d)(x-2)+9x$, where $d$ is a constant. If $\\mathrm{f}(1+d)=0$, then $d=$
<div class="q-mcopt">
A.	$-2$. <br>
B.	$-1$. <br>
C.	$1$. <br>
D.	$2$. 
</div>`
        },
        hint: {
          tc: `代入 $x=1+d$ 後解方程。`,
          en: `Substitute $x=1+d$ and solve the equation.`
        },
        solution: `A (74%)<p><iframe src="https://www.youtube.com/embed/eXsv2m8y9Is?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q08",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Algebra"],
        topic: ["Remainder Theorem and Factor Theorem"],
        difficulty: 2,
        content: {
          tc: `設 $\\mathrm{g}(x)=hx^3+2x^2+kx-5$，其中 $h$ 及 $k$ 均為常數。 若 $\\mathrm{g}(x)$ 可被 $x-4$ 整除，求當 $\\mathrm{g}(x)$ 除以 $x+4$ 時的餘數。
<div class="q-mcopt">
A.\t$-27$<br>
B.\t$-10$<br>
C.\t$0$<br>
D.\t$54$
</div>`,
          en: `Let $\\mathrm{g}(x)=hx^3+2x^2+kx-5$, where $h$ and $k$ are constants. If $\\mathrm{g}(x)$ is divisible by $x-4$, find the remainder when $\\mathrm{g}(x)$ is divided by $x+4$.
<div class="q-mcopt">
A.	$-27$ <br>
B.	$-10$ <br>
C.	$0$ <br>
D.	$54$
</div>`
        },
        hint: {
          tc: `先用因式定理求關係，再用餘式定理。`,
          en: `First use the factor theorem to find a relation, then use the remainder theorem.`
        },
        solution: `D (46%)<p><iframe src="https://www.youtube.com/embed/S99NTwj7Eg4?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q09",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Algebra"],
        topic: ["Linear Inequalities and Compound Inequalities"],
        difficulty: 1,
        content: {
          tc: `$x-1>\\dfrac{2x-9}{3}$  或  $3x+12\\ge0$  的解為
<div class="q-mcopt">
A.\t$x\\le-4$。<br>
B.\t$x\\ge-4$。<br>
C.\t$x<-6$。<br>
D.\t$x>-6$。
</div>`,
          en: `The solution of $x-1>\\dfrac{2x-9}{3}$  or  $3x+12\\ge0$ is
<div class="q-mcopt">
A.	$x\\le-4$. <br>
B.	$x\\ge-4$. <br>
C.	$x<-6$. <br>
D.	$x>-6$. 
</div>`
        },
        hint: {
          tc: `分別解兩個不等式再取聯集。`,
          en: `Solve the two inequalities separately and take the union.`
        },
        solution: `D (73%)<p><iframe src="https://www.youtube.com/embed/zI0jgAeRwIs?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q10",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Algebra"],
        topic: ["Rates, Ratios and Proportions"],
        difficulty: 2,
        content: {
          tc: `$S$ 牌米及 $T$ 牌米的成本分別為 $\\$12/\\text{kg}$ 及 $\\$18/\\text{kg}$。 若 $s\\text{ kg}$ 的 $S$ 牌米與 $t\\text{ kg}$ 的 $T$ 牌米混合使得混合後的米的成本為 $\\$16/\\text{kg}$，則 $s:t=$
<div class="q-mcopt">
A.\t$1:2$。<br>
B.\t$2:1$。<br>
C.\t$2:3$。<br>
D.\t$3:2$。
</div>`,
          en: `The costs of rice of brand $S$ and rice of brand $T$ are $\\$12/\\text{kg}$ and $\\$18/\\text{kg}$ respectively. If $s\\text{ kg}$ of rice of brand $S$ and $t\\text{ kg}$ of rice of brand $T$ are mixed so that the cost of the mixture is $\\$16/\\text{kg}$, then $s:t=$
<div class="q-mcopt">
A.	$1:2$. <br>
B.	$2:1$. <br>
C.	$2:3$. <br>
D.	$3:2$. 
</div>`
        },
        hint: {
          tc: `用加權平均或設方程求比例。`,
          en: `Use weighted average or set up an equation to find the ratio.`
        },
        solution: `A (63%)<p><iframe src="https://www.youtube.com/embed/958bveqFp2I?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q11",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Algebra"],
        topic: ["Percentages"],
        difficulty: 1,
        content: {
          tc: `存款 $\\$P$，年利率 $4\\%$，年期 $5$ 年，複利計算，每季一結。 若本利和為 $\\$80\\,000$，求 $P$ 準確至最接近的整數。
<div class="q-mcopt">
A.\t$65\\,520$<br>
B.\t$65\\,564$<br>
C.\t$65\\,754$<br>
D.\t$66\\,667$
</div>`,
          en: `A sum of $\\$P$ is deposited at an interest rate of $4\\%$ per annum for $5$ years, compounded quarterly. If the amount is $\\$80\\,000$, find $P$ correct to the nearest integer.
<div class="q-mcopt">
A.	$65\\,520$ <br>
B.	$65\\,564$ <br>
C.	$65\\,754$ <br>
D.	$66\\,667$
</div>`
        },
        hint: {
          tc: `每季利率 $1\\%$，共 $20$ 期，用複利公式反求本金。`,
          en: `Quarterly interest rate is $1\\%$, with $20$ periods; use the compound interest formula to find the principal.`
        },
        solution: `B (77%)<p><iframe src="https://www.youtube.com/embed/Eve80p2L_yI?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q12",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Algebra"],
        topic: ["Variations"],
        difficulty: 1,
        content: {
          tc: `已知 $w$ 隨 $u$ 的平方根正變且隨 $v$ 反變。 若 $u$ 增加 $44\\%$ 且 $v$ 減少 $20\\%$，則 $w$ 增加
<div class="q-mcopt">
A.\t$40\\%$。<br>
B.\t$50\\%$。<br>
C.\t$64\\%$。<br>
D.\t$80\\%$。
</div>`,
          en: `It is given that $w$ varies directly as the square root of $u$ and inversely as $v$. If $u$ is increased by $44\\%$ and $v$ is decreased by $20\\%$, then $w$ is increased by
<div class="q-mcopt">
A.	$40\\%$. <br>
B.	$50\\%$. <br>
C.	$64\\%$. <br>
D.	$80\\%$. 
</div>`
        },
        hint: {
          tc: `寫出 $w = k\\dfrac{\\sqrt{u}}{v}$ 後計算新舊比值。`,
          en: `Write $w = k\\dfrac{\\sqrt{u}}{v}$ and calculate the ratio of the new value to the old value.`
        },
        solution: `B (72%)<p><iframe src="https://www.youtube.com/embed/06-23volvmY?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q13",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Algebra"],
        topic: ["Sequences"],
        difficulty: 2,
        content: {
          tc: `設 $a_n$ 為某數列的第 $n$ 項。 若 $a_2 = 7$ 、 $a_5 = 35$ 及對任意正整數 $n$， $a_{n+2} = 3a_{n+1} - 2a_n$ ，則 $a_8 =$
<div class="q-mcopt">
A.\t$67$。<br>
B.\t$131$。<br>
C.\t$259$。<br>
D.\t$515$。
</div>`,
          en: `Let $a_n$ be the $n$th term of a sequence. If  $a_2 = 7$ ,  $a_5 = 35$  and  $a_{n+2} = 3a_{n+1} - 2a_n$  for any positive integer $n$, then $a_8 =$
<div class="q-mcopt">
A.	$67$. <br>
B.	$131$. <br>
C.	$259$. <br>
D.	$515$. 
</div>`
        },
        hint: {
          tc: `先求 $a_3$、$a_4$ 等遞推項。`,
          en: `First find $a_3$, $a_4$ and subsequent recursive terms.`
        },
        solution: `C (67%)<p><iframe src="https://www.youtube.com/embed/Z95zmxDwhQk?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q14",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Geometry"],
        topic: ["Equations of Straight Lines"],
        difficulty: 2,
        content: {
          tc: `圖中，直線 $L_1$ 及直線 $L_2$ 的方程分別為 $ax + y = b$ 及 $cx + y = d$。 已知 $L_1$ 與 $L_2$ 相交於正 $x$ 軸上的一點。 下列何者正確？
<div class="q-mcms"><img src="img/2026dsep2q14.jpg" class="q-img" alt="題目附圖" style="float: right; max-width: 50%; margin-left: 15px; margin-bottom: 5px; overflow: hidden;">
I.\t$a < c$
II.\t$b > d$
III.\t$ad = bc$
</div>
<div class="q-mcopt">
A.\t只有 I 及 II<br>
B.\t只有 I 及 III<br>
C.\t只有 II 及 III<br>
D.\tI、II 及 III
</div><div style="clear: both;"></div>`,
          en: `In the figure, the equations of the straight lines $L_1$ and $L_2$ are $ax + y = b$ and $cx + y = d$ respectively. It is given that $L_1$ and $L_2$ intersect at a point on the positive $x$-axis. Which of the following are true?
<div class="q-mcms"><img src="img/2026dsep2q14.jpg" class="q-img" alt="題目附圖" style="float: right; max-width: 50%; margin-left: 15px; margin-bottom: 5px; overflow: hidden;">
I.	$a < c$
II.	$b > d$
III.	$ad = bc$
</div>
<div class="q-mcopt">
A.	I and II only<br>
B.	I and III only<br>
C.	II and III only<br>
D.	I, II and III
</div><div style="clear: both;"></div>`
        },
        hint: {
          tc: `交點在正 $x$ 軸表示 $y=0$ 且 $x>0$，比較截距。`,
          en: `Intersection on the positive $x$-axis means $y=0$ and $x>0$; compare the intercepts.`
        },
        solution: `C (58%)<p><iframe src="https://www.youtube.com/embed/ehXbRG2CABU?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q15",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Algebra"],
        topic: ["Functions and Graphs"],
        difficulty: 2,
        content: {
          tc: `設 $p$ 及 $q$ 均為實常數使得 $pq<0$。 下列有關 $y=(px+1)(qx+2)$ 的圖像之敍述，何者正確？
<div class="q-mcms">
I.\t該圖像開口向下。
II.\t該圖像有兩個 $x$ 截距。
III.\t該圖像通過原點。
</div>
<div class="q-mcopt">
A.\t只有 I 及 II<br>
B.\t只有 I 及 III<br>
C.\t只有 II 及 III<br>
D.\tI、II 及 III
</div>`,
          en: `Let $p$ and $q$ be real constants such that $pq<0$. Which of the following statements about the graph of $y=(px+1)(qx+2)$ are true?
<div class="q-mcms">
I.	The graph opens downwards.
II.	The graph has two $x$-intercepts.
III.	The graph passes through the origin.
</div>
<div class="q-mcopt">
A.	I and II only<br>
B.	I and III only<br>
C.	II and III only<br>
D.	I, II and III
</div>`
        },
        hint: {
          tc: `二次項係數為 $pq<0$，故開口向下；再檢查截距。`,
          en: `The quadratic coefficient is $pq<0$, so the graph opens downwards; then check the intercepts.`
        },
        solution: `A (62%)<p><iframe src="https://www.youtube.com/embed/eu7kT-EmGwI?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q16",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Geometry"],
        topic: ["Mensuration"],
        difficulty: 2,
        content: {
          tc: `某扇形的周界及面積分別為 $k\\text{ cm}$ 及 $3k\\text{ cm}^2$。 若該扇形的半徑為 $14\\text{ cm}$，則該扇形的弧長為
<div class="q-mcopt">
A.\t$19\\text{ cm}$。<br>
B.\t$21\\text{ cm}$。<br>
C.\t$28\\text{ cm}$。<br>
D.\t$49\\text{ cm}$。
</div>`,
          en: `The perimeter and the area of a sector are $k\\text{ cm}$ and $3k\\text{ cm}^2$ respectively. If the radius of the sector is $14\\text{ cm}$, then the arc length of the sector is
<div class="q-mcopt">
A.	$19\\text{ cm}$. <br>
B.	$21\\text{ cm}$. <br>
C.	$28\\text{ cm}$. <br>
D.	$49\\text{ cm}$. 
</div>`
        },
        hint: {
          tc: `周界 = 2r + 弧長，面積公式求圓心角或弧長。`,
          en: `Perimeter $= 2r +$ arc length; use the area formula to find the central angle or arc length.`
        },
        solution: `B (47%)<p><iframe src="https://www.youtube.com/embed/POOX0IUhXyw?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q17",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Geometry"],
        topic: ["Mensuration"],
        difficulty: 2,
        content: {
          tc: `某直立角錐體的底為一長方形。 該底的長及闊分別為 $18\\text{ cm}$ 及 $16\\text{ cm}$。 該角錐體的高為 $12\\text{ cm}$。 將該角錐體以一平行於其底的平面分成一角錐體 $X$ 及一平截頭體 $Y$。 若 $X$ 的底的闊為 $12\\text{ cm}$，則 $Y$ 的體積為
<div class="q-mcopt">
A.\t$486\\text{ cm}^3$。<br>
B.\t$666\\text{ cm}^3$。<br>
C.\t$688\\text{ cm}^3$。<br>
D.\t$944\\text{ cm}^3$。
</div>`,
          en: `The base of a right pyramid is a rectangle. The length and the width of the base are $18\\text{ cm}$ and $16\\text{ cm}$ respectively. The height of the pyramid is $12\\text{ cm}$. The pyramid is cut by a plane parallel to its base into a pyramid $X$ and a frustum $Y$. If the width of the base of $X$ is $12\\text{ cm}$, then the volume of $Y$ is
<div class="q-mcopt">
A.	$486\\text{ cm}^3$. <br>
B.	$666\\text{ cm}^3$. <br>
C.	$688\\text{ cm}^3$. <br>
D.	$944\\text{ cm}^3$. 
</div>`
        },
        hint: {
          tc: `相似比求小錐體高及體積，再減去。`,
          en: `相似比求小錐體高及體積，再減去。`
        },
        solution: `B (57%)<p><iframe src="https://www.youtube.com/embed/ByDTJ_h_e4I?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q18",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Geometry"],
        topic: ["Geometry (Polygons)", "Mensuration"],
        difficulty: 2,
        content: {
          tc: `圖中，$ABCD$ 為一梯形且 $AB//DC$ 及 $AB:CD = 3:5$。 設 $E$ 為 $BD$ 上的一點使得 $BE:ED = 2:3$。 已知 $AB//EF$ 及 $AD///BF$。 若 $\\Delta ABD$ 的面積為 $225\\text{ cm}^2$，則梯形 $CDEF$ 的面積為
<div class="q-mcopt"><img src="img/2026dsep2q18.jpg" class="q-img" alt="題目附圖" style="float: right; max-width: 40%; margin-left: 15px; margin-bottom: 5px; overflow: hidden;">
A.\t$222\\text{ cm}^2$。<br>
B.\t$260\\text{ cm}^2$。<br>
C.\t$279\\text{ cm}^2$。<br>
D.\t$285\\text{ cm}^2$。
</div><div style="clear: both;"></div>`,
          en: `In the figure, $ABCD$ is a trapezium with $AB//DC$ and $AB:CD = 3:5$. Let $E$ be a point on $BD$ such that $BE:ED = 2:3$. It is given that $AB//EF$ and $AD//BF$. If the area of $\\Delta ABD$ is $225\\text{ cm}^2$, then the area of trapezium $CDEF$ is
<div class="q-mcopt"><img src="img/2026dsep2q18.jpg" class="q-img" alt="題目附圖" style="float: right; max-width: 40%; margin-left: 15px; margin-bottom: 5px;">
A.	$90\\text{ cm}^2$. <br>
B.	$120\\text{ cm}^2$. <br>
C.	$135\\text{ cm}^2$. <br>
D.	$150\\text{ cm}^2$. 
</div><div style="clear: both;"></div>`
        },
        hint: {
          tc: `利用平行線產生的相似三角形及面積比。`,
          en: `利用平行線產生的相似三角形及面積比。`
        },
        solution: `C (52%)<p><iframe src="https://www.youtube.com/embed/iuG_ReYS1Bc?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q19",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Geometry"],
        topic: ["Trigonometry (2D)"],
        difficulty: 2,
        content: {
          tc: `已知 $\\Delta PQR$ 為一直角三角形且 $\\angle QPR = 90^\\circ$。 將 $\\Delta PQR$ 的面積記為 $S$。 若 $QR = p$ 、 $PR = q$ 及 $\\angle PQR = \\theta$，則下列何者必為正確？
<div class="q-mcopt">
A.\t$S = \\dfrac{1}{2}pq$<br>
B.\t$S = \\dfrac{1}{2}pq\\sin\\theta$<br>
C.\t$S = \\dfrac{1}{2}pq\\cos\\theta$<br>
D.\t$S = \\dfrac{1}{2}pq\\tan\\theta$
</div>`,
          en: `It is given that $\\Delta PQR$ is a right-angled triangle with $\\angle QPR = 90^\\circ$. Denote the area of $\\Delta PQR$ by $S$. If $QR = p$, $PR = q$ and $\\angle PQR = \\theta$, which of the following must be true?
<div class="q-mcopt">
A.	$S = \\dfrac{1}{2}pq$ <br>
B.	$S = \\dfrac{1}{2}pq\\sin\\theta$ <br>
C.	$S = \\dfrac{1}{2}pq\\cos\\theta$ <br>
D.	$S = \\dfrac{1}{2}pq\\tan\\theta$
</div>`
        },
        hint: {
          tc: `直角在 $P$，用 $\\cos\\theta$ 表達另一股。`,
          en: `直角在 $P$，用 $\\cos\\theta$ 表達另一股。`
        },
        solution: `C (57%)<p><iframe src="https://www.youtube.com/embed/TU7AHuFJagw?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q20",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Geometry"],
        topic: ["Geometry (Polygons)", "Coordinate Geometry"],
        difficulty: 2,
        content: {
          tc: `圖中，$ABCD$ 為一長方形。 設 $E$ 為 $BC$ 上的一點，$AB$ 的延線與 $DE$ 的延線相交於點 $F$。 若 $AB = 3\\text{ cm}$、$BE = 12\\text{ cm}$ 及 $CE = 4\\text{ cm}$，則 $EF =$
<div class="q-mcopt"><img src="img/2026dsep2q20.jpg" class="q-img" alt="題目附圖" style="float: right; max-width: 50%; margin-left: 15px; margin-bottom: 5px; overflow: hidden;">
A.\t$13\\text{ cm}$。<br>
B.\t$15\\text{ cm}$。<br>
C.\t$16\\text{ cm}$。<br>
D.\t$20\\text{ cm}$。
</div><div style="clear: both;"></div>`,
          en: `In the figure, $ABCD$ is a rectangle. Let $E$ be a point on $BC$. $AB$ produced and $DE$ produced meet at the point $F$. If $AB = 3\\text{ cm}$, $BE = 12\\text{ cm}$ and $CE = 4\\text{ cm}$, then $EF =$
<div class="q-mcopt"><img src="img/2026dsep2q20.jpg" class="q-img" alt="題目附圖" style="float: right; max-width: 50%; margin-left: 15px; margin-bottom: 5px; overflow: hidden;">
A.	$5\\text{ cm}$. <br>
B.	$6\\text{ cm}$. <br>
C.	$7.5\\text{ cm}$. <br>
D.	$9\\text{ cm}$. 
</div><div style="clear: both;"></div>`
        },
        hint: {
          tc: `利用相似三角形求長度。`,
          en: `利用相似三角形求長度。`
        },
        solution: `B (69%)<p><iframe src="https://www.youtube.com/embed/zoWH3YBCKfY?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q21",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Geometry"],
        topic: ["Geometry (Triangles)", "Geometry (Polygons)"],
        difficulty: 2,
        content: {
          tc: `已知 $WXYZ$ 為四邊形，其中 $\\angle WXY = \\angle YWZ$ 及 $\\angle WYX = \\angle WZY$。 若 $WX = 9\\text{ cm}$、$WY = 40\\text{ cm}$ 及 $XY = 41\\text{ cm}$，求四邊形 $WXYZ$ 的周界。
<div class="q-mcopt">
A.\t$100\\text{ cm}$<br>
B.\t$180\\text{ cm}$<br>
C.\t$410\\text{ cm}$<br>
D.\t$490\\text{ cm}$
</div>`,
          en: `It is given that $WXYZ$ is a quadrilateral such that $\\angle WXY = \\angle YWZ$ and $\\angle WYX = \\angle WZY$. If $WX = 9\\text{ cm}$, $WY = 40\\text{ cm}$ and $XY = 41\\text{ cm}$, find the perimeter of the quadrilateral $WXYZ$.
<div class="q-mcopt">
A.	$90\\text{ cm}$ <br>
B.	$98\\text{ cm}$ <br>
C.	$106\\text{ cm}$ <br>
D.	$130\\text{ cm}$
</div>`
        },
        hint: {
          tc: `兩對等角暗示相似三角形，再用畢氏定理。`,
          en: `兩對等角暗示相似三角形，再用畢氏定理。`
        },
        solution: `C (44%)<p><iframe src="https://www.youtube.com/embed/Wvs8LuXDjtk?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q22",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Geometry"],
        topic: ["Geometry (Polygons)"],
        difficulty: 1,
        content: {
          tc: `根據圖中所示，下列何者必為正確？
<div class="q-mcopt"><img src="img/2026dsep2q22.jpg" class="q-img" alt="題目附圖" style="float: right; max-width: 40%; margin-left: 15px; margin-bottom: 5px; overflow: hidden;">
A.\t$p=r$<br>
B.\t$q=90^\\circ$<br>
C.\t$p+r=q$<br>
D.\t$p+q+r=180^\\circ$
</div><div style="clear: both;"></div>`,
          en: `According to the figure, which of the following must be true?
<div class="q-mcopt"><img src="img/2026dsep2q22.jpg" class="q-img" alt="題目附圖" style="float: right; max-width: 45%; margin-left: 15px; margin-bottom: 5px;">
A.	$p+q=r$ <br>
B.	$q=90^\\circ$ <br>
C.	$p+r=q$ <br>
D.	$p+q+r=180^\\circ$
</div><div style="clear: both;"></div>`
        },
        hint: {
          tc: `利用三角形內角和或直線上的鄰角。`,
          en: `利用三角形內角和或直線上的鄰角。`
        },
        solution: `C (72%)<p><iframe src="https://www.youtube.com/embed/KpHr_JFTGMA?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q23",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Geometry"],
        topic: ["Geometry (Polygons)"],
        difficulty: 2,
        content: {
          tc: `已知 $ABCDEF$ 為一正 6 邊形。 若 $AC$ 與 $BF$ 相交於點 $G$，則下列何者正確？
<div class="q-mcms">
I.\t$BG//CE$
II.\t$\\Delta ABG \\sim \\Delta BDC$
III.\t$\\Delta AGF \\cong \\Delta BGC$
</div>
<div class="q-mcopt">
A.\t只有 I 及 II<br>
B.\t只有 I 及 III<br>
C.\t只有 II 及 III<br>
D.\tI、II 及 III
</div>`,
          en: `It is given that $ABCDEF$ is a regular hexagon. If $AC$ and $BF$ intersect at the point $G$, which of the following are true?
<div class="q-mcms">
I.	$BG//CE$
II.	$\\Delta ABG \\sim \\Delta BDC$
III.	$\\Delta AGF \\cong \\Delta BGC$
</div>
<div class="q-mcopt">
A.	I and II only<br>
B.	I and III only<br>
C.	II and III only<br>
D.	I, II and III
</div>`
        },
        hint: {
          tc: `正六邊形性質及對稱性。`,
          en: `正六邊形性質及對稱性。`
        },
        solution: `D (39%)<p><iframe src="https://www.youtube.com/embed/_UvDJQzRUZU?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q24",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Geometry"],
        topic: ["Coordinate Geometry"],
        difficulty: 2,
        content: {
          tc: `點 $(3,1)$ 向左平移 $5$ 單位至點 $U$，然後 $U$ 繞原點逆時針方向旋轉 $270^\\circ$ 至點 $V$。 求 $V$ 的 $y$ 坐標。
<div class="q-mcopt">
A.\t$-2$<br>
B.\t$-1$<br>
C.\t$1$<br>
D.\t$2$
</div>`,
          en: `The point $(3,1)$ is translated $5$ units to the left to the point $U$. Then $U$ is rotated about the origin anticlockwise through $270^\\circ$ to the point $V$. Find the $y$-coordinate of $V$.
<div class="q-mcopt">
A.	$-2$ <br>
B.	$-1$ <br>
C.	$1$ <br>
D.	$2$
</div>`
        },
        hint: {
          tc: `先平移再旋轉（逆時針 $270^\\circ$ 等同順時針 $90^\\circ$）。`,
          en: `先平移再旋轉（逆時針 $270^\\circ$ 等同順時針 $90^\\circ$）。`
        },
        solution: `D (69%)<p><iframe src="https://www.youtube.com/embed/RuqTYoMeQRA?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q25",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Geometry"],
        topic: ["Geometry (Circles)"],
        difficulty: 2,
        content: {
          tc: `圖中，$O$ 為圓 $PQRS$ 的圓心，$PR$ 與 $OQ$ 相交於點 $T$。 若 $\\angle POT = 82^\\circ$ 及 $\\angle PTQ = 104^\\circ$，則 $\\angle QSR =$
<div class="q-mcopt"><img src="img/2026dsep2q25.jpg" class="q-img" alt="題目附圖" style="float: right; max-width: 40%; margin-left: 15px; margin-bottom: 5px; overflow: hidden;">
A.\t$22^\\circ$。<br>
B.\t$27^\\circ$。<br>
C.\t$30^\\circ$。<br>
D.\t$49^\\circ$。
</div><div style="clear: both;"></div>`,
          en: `In the figure, $O$ is the centre of the circle $PQRS$. $PR$ and $OQ$ intersect at the point $T$. If $\\angle POT = 82^\\circ$ and $\\angle PTQ = 104^\\circ$, then $\\angle QSR =$
<div class="q-mcopt"><img src="img/2026dsep2q25.jpg" class="q-img" alt="題目附圖" style="float: right; max-width: 40%; margin-left: 15px; margin-bottom: 5px; overflow: hidden;">
A.	$22^\\circ$. <br>
B.	$26^\\circ$. <br>
C.	$30^\\circ$. <br>
D.	$38^\\circ$. 
</div><div style="clear: both;"></div>`
        },
        hint: {
          tc: `利用圓心角、圓周角及對頂角。`,
          en: `利用圓心角、圓周角及對頂角。`
        },
        solution: `B (51%)<p><iframe src="https://www.youtube.com/embed/JHlrARB1JdI?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q26",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Geometry"],
        topic: ["Loci"],
        difficulty: 2,
        content: {
          tc: `直線 $L_1$ 及直線 $L_2$ 的方程分別為 $3x + 5y = 6$ 及 $6x - 10y = 13$。 設 $P$ 為直角坐標平面上的一動點使得由 $P$ 至 $L_1$ 的垂直距離等於由 $P$ 至 $L_2$ 的垂直距離。 $P$ 的軌跡為
<div class="q-mcopt">
A.\t一點。<br>
B.\t一圓。<br>
C.\t一正方形。<br>
D.\t一對直線。
</div>`,
          en: `The equations of the straight lines $L_1$ and $L_2$ are $3x + 5y = 6$ and $6x - 10y = 13$ respectively. Let $P$ be a moving point in the rectangular coordinate plane such that the perpendicular distance from $P$ to $L_1$ is equal to the perpendicular distance from $P$ to $L_2$. The locus of $P$ is
<div class="q-mcopt">
A.	a point. <br>
B.	a circle. <br>
C.	a square. <br>
D.	a pair of straight lines. 
</div>`
        },
        hint: {
          tc: `兩直線距離相等的軌跡是角平分線（一對直線）。`,
          en: `兩直線距離相等的軌跡是角平分線（一對直線）。`
        },
        solution: `D (57%)<p><iframe src="https://www.youtube.com/embed/HuMjb8mdI7w?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q27",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Geometry"],
        topic: ["Equations of Circles"],
        difficulty: 2,
        content: {
          tc: `圓 $C$ 的圓心的 $x$ 坐標為 $5$。 若 $C$ 通過點 $(5, 0)$ 及點 $(11, 4)$，則 $C$ 的圓周為
<div class="q-mcopt">
A.\t$13\\pi$。<br>
B.\t$14\\pi$。<br>
C.\t$22\\pi$。<br>
D.\t$42\\pi$。
</div>`,
          en: `The $x$-coordinate of the centre of the circle $C$ is $5$. If $C$ passes through the points $(5, 0)$ and $(11, 4)$, then the circumference of $C$ is
<div class="q-mcopt">
A.	$13\\pi$. <br>
B.	$14\\pi$. <br>
C.	$22\\pi$. <br>
D.	$42\\pi$. 
</div>`
        },
        hint: {
          tc: `圓心在 $x=5$，用兩點求半徑。`,
          en: `圓心在 $x=5$，用兩點求半徑。`
        },
        solution: `A (50%)<p><iframe src="https://www.youtube.com/embed/gkZ9a09KB30?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q28",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Data Handling"],
        topic: ["Probability"],
        difficulty: 2,
        content: {
          tc: `某袋子內有五張分別記有數字 $2$、$2$、$3$、$4$ 及 $6$ 的紙卡。 從該袋子中隨機同時抽出兩張紙卡。 求抽出數字之和大於 $7$ 的概率。
<div class="q-mcopt">
A.\t$\\dfrac{1}{2}$<br>
B.\t$\\dfrac{1}{5}$<br>
C.\t$\\dfrac{2}{5}$<br>
D.\t$\\dfrac{3}{10}$
</div>`,
          en: `A bag contains five cards numbered $2$, $2$, $3$, $4$ and $6$ respectively. Two cards are randomly drawn from the bag at the same time. Find the probability that the sum of the numbers drawn is greater than $7$.
<div class="q-mcopt">
A.	$\\dfrac{1}{2}$ <br>
B.	$\\dfrac{1}{5}$ <br>
C.	$\\dfrac{2}{5}$ <br>
D.	$\\dfrac{3}{10}$
</div>`
        },
        hint: {
          tc: `列出所有組合後計算符合條件的數目。`,
          en: `列出所有組合後計算符合條件的數目。`
        },
        solution: `C (67%)<p><iframe src="https://www.youtube.com/embed/qawEsIZYTVg?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q29",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Data Handling"],
        topic: ["Statistical Graphs", "Measures of Dispersion"],
        difficulty: 1,
        content: {
          tc: `下列何者能從任意一框線圖得出？
<div class="q-mcms">
I.\t平均值
II.\t下四分位數
III.\t四分位數間距
</div>
<div class="q-mcopt">
A.\t只有 I<br>
B.\t只有 II<br>
C.\t只有 I 及 III<br>
D.\t只有 II 及 III
</div>`,
          en: `Which of the following can be obtained from any box-and-whisker diagram?
<div class="q-mcms">
I.	the mean
II.	the lower quartile
III.	the inter-quartile range
</div>
<div class="q-mcopt">
A.	I only<br>
B.	II only<br>
C.	I and III only<br>
D.	II and III only
</div>`
        },
        hint: {
          tc: `框線圖直接顯示四分位數及分佈域，但不顯示平均值。`,
          en: `框線圖直接顯示四分位數及分佈域，但不顯示平均值。`
        },
        solution: `D (77%)<p><iframe src="https://www.youtube.com/embed/LMoWw-Plj5Q?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q30",
        year: 2026,
        type: "P2",
        section: "MC_A",
        level: ["Junior"],
        domain: ["Data Handling"],
        topic: ["Measures of Central Tendency", "Measures of Dispersion"],
        difficulty: 2,
        content: {
          tc: `考慮以下整數：<div style="text-align: center;">$4$　$7$　$7$　$7$　$8$　$11$　$11$　$13$　$x$　$y$</div>設 $u$、$v$ 及 $w$ 分別為以上整數的方差、中位數及眾數。 若以上整數的平均值及分佈域均為 $9$，則下列何者必為正確？
<div class="q-mcms">
I.\t$u<7$
II.\t$v>7$
III.\t$w=7$
</div>
<div class="q-mcopt">
A.\t只有 I<br>
B.\t只有 II<br>
C.\t只有 I 及 III<br>
D.\t只有 II 及 III
</div>`,
          en: `Consider the following integers:<div style="text-align: center;">$4$　$7$　$7$　$7$　$8$　$11$　$11$　$13$　$x$　$y$</div>Let $u$, $v$ and $w$ be the variance, the median and the mode of the above integers respectively. If the mean and the range of the above integers are both $9$, which of the following must be true?
<div class="q-mcms">
I.	$u<7$
II.	$v>7$
III.	$w=7$
</div>
<div class="q-mcopt">
A.	I only<br>
B.	II only<br>
C.	I and III only<br>
D.	II and III only
</div>`
        },
        hint: {
          tc: `由平均值及分佈域求 $x$、$y$，再判斷眾數與中位數。`,
          en: `由平均值及分佈域求 $x$、$y$，再判斷眾數與中位數。`
        },
        solution: `B (51%)<p><iframe src="https://www.youtube.com/embed/j-KC5f5Zfi4?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q31",
        year: 2026,
        type: "P2",
        section: "MC_B",
        level: ["Senior"],
        domain: ["Algebra"],
        topic: ["Base Conversion"],
        difficulty: 1,
        content: {
          tc: `$1010100000001110_2 =$
<div class="q-mcopt">
A.\t$21\\times 2^{11} + 14$。<br>
B.\t$21\\times 2^{11} + 28$。<br>
C.\t$21\\times 2^{12} + 14$。<br>
D.\t$21\\times 2^{12} + 28$。
</div>`,
          en: `$1010100000001110_2 =$
<div class="q-mcopt">
A.	$21\\times 2^{11} + 14$. <br>
B.	$21\\times 2^{11} + 28$. <br>
C.	$21\\times 2^{12} + 14$. <br>
D.	$21\\times 2^{12} + 28$. 
</div>`
        },
        hint: {
          tc: `分組計算高位及低位的十進制值。`,
          en: `分組計算高位及低位的十進制值。`
        },
        solution: `A (72%)<p><iframe src="https://www.youtube.com/embed/ra2hcbk0YQk?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q32",
        year: 2026,
        type: "P2",
        section: "MC_B",
        level: ["Senior"],
        domain: ["Algebra"],
        topic: ["H.C.F. and L.C.M."],
        difficulty: 1,
        content: {
          tc: `三個數式的 H.C.F. 及 L.C.M. 分別為  $xy^2z^3$  及  $x^2y^4z^6$ 。 若第一個數式及第二個數式分別為  $xy^3z^6$  及  $xy^2z^4$ ，則第三個數式為
<div class="q-mcopt">
A.\t$xy^3z^3$。<br>
B.\t$xy^4z^4$。<br>
C.\t$x^2y^3z^4$。<br>
D.\t$x^2y^4z^3$。
</div>`,
          en: `The H.C.F. and L.C.M. of three expressions are  $xy^2z^3$  and  $x^2y^4z^6$  respectively. If the first expression and the second expression are  $xy^3z^6$  and  $xy^2z^4$  respectively, then the third expression is
<div class="q-mcopt">
A.	$xy^3z^3$. <br>
B.	$xy^4z^4$. <br>
C.	$x^2y^3z^4$. <br>
D.	$x^2y^4z^3$. 
</div>`
        },
        hint: {
          tc: `比較各變數的指數範圍求第三個式。`,
          en: `Compare the ranges of the exponents of each variable to find the third expression.`
        },
        solution: `D (73%)<p><iframe src="https://www.youtube.com/embed/XzKFy4zdEn8?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q33",
        year: 2026,
        type: "P2",
        section: "MC_B",
        level: ["Senior"],
        domain: ["Algebra"],
        topic: ["Sequences"],
        difficulty: 2,
        content: {
          tc: `某數列的首 $n$ 項之和為 $3^n - 1$。 下列何者正確？
<div class="q-mcms">
I.\t該數列的第 $2$ 項為 $8$。
II.\t該數列為一等比數列。
III.\t該數列的所有項均為偶數。
</div>
<div class="q-mcopt">
A.\t只有 I 及 II<br>
B.\t只有 I 及 III<br>
C.\t只有 II 及 III<br>
D.\tI、II 及 III
</div>`,
          en: `The sum of the first $n$ terms of a sequence is $3^n - 1$. Which of the following are true?
<div class="q-mcms">
I.	The second term of the sequence is $8$.
II.	The sequence is a geometric sequence.
III.	All terms of the sequence are even numbers.
</div>
<div class="q-mcopt">
A.	I and II only<br>
B.	I and III only<br>
C.	II and III only<br>
D.	I, II and III
</div>`
        },
        hint: {
          tc: `由 $S_n$ 求通項 $a_n$，再判斷性質。`,
          en: `Find the general term $a_n$ from $S_n$, then determine the properties.`
        },
        solution: `C (56%)<p><iframe src="https://www.youtube.com/embed/0wC7sszD90A?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q34",
        year: 2026,
        type: "P2",
        section: "MC_B",
        level: ["Senior"],
        domain: ["Algebra"],
        topic: ["Complex Numbers"],
        difficulty: 2,
        content: {
          tc: `若 $\\beta$ 及 $\\dfrac{i^4 + 2i^3 + 3i^2 + 4i}{\\beta i - 1}$ 均為實數，則 $\\beta=$
<div class="q-mcopt">
A.\t$-2$。<br>
B.\t$-1$。<br>
C.\t$1$。<br>
D.\t$2$。
</div>`,
          en: `If $\\beta$ and $\\dfrac{i^4 + 2i^3 + 3i^2 + 4i}{\\beta i - 1}$ are both real numbers, then $\\beta=$
<div class="q-mcopt">
A.	$-2$. <br>
B.	$-1$. <br>
C.	$1$. <br>
D.	$2$. 
</div>`
        },
        hint: {
          tc: `先化簡分子，令虛部為零求 $\\beta$。`,
          en: `先化簡分子，令虛部為零求 $\\beta$。`
        },
        solution: `C (57%)<p><iframe src="https://www.youtube.com/embed/eodmxzVtxSU?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q35",
        year: 2026,
        type: "P2",
        section: "MC_B",
        level: ["Senior"],
        domain: ["Algebra"],
        topic: ["Exponential Functions and Logarithm Functions", "Functions and Graphs"],
        difficulty: 2,
        content: {
          tc: `下列有關 $y = 2 - \\log_3(x + 4)$ 的圖像之敍述，何者正確？
<div class="q-mcms">
I.\t當 $x$ 增加時，$y$ 增加。
II.\t該圖像的 $x$ 截距為 $5$。
III.\t該圖像的 $y$ 截距為 $2$。
</div>
<div class="q-mcopt">
A.\t只有 I<br>
B.\t只有 II<br>
C.\t只有 I 及 III<br>
D.\t只有 II 及 III
</div>`,
          en: `Which of the following statements about the graph of $y = 2 - \\log_3(x + 4)$ is/are true?
<div class="q-mcms">
I.	$y$ increases when $x$ increases.
II.	The $x$-intercept of the graph is $5$.
III.	The $y$-intercept of the graph is $2$.
</div>
<div class="q-mcopt">
A.	I only<br>
B.	II only<br>
C.	I and III only<br>
D.	II and III only
</div>`
        },
        hint: {
          tc: `對數函數遞增，再求截距。`,
          en: `The logarithmic function is increasing; then find the intercepts.`
        },
        solution: `B (50%)<p><iframe src="https://www.youtube.com/embed/wOMFd-0IK34?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q36",
        year: 2026,
        type: "P2",
        section: "MC_B",
        level: ["Senior"],
        domain: ["Algebra"],
        topic: ["Exponential Functions and Logarithm Functions"],
        difficulty: 2,
        content: {
          tc: `已知 $\\log y$ 為 $x$ 的線性函數。 該線性函數的圖像在垂直軸上的截距及在水平軸上的截距分別為 $2$ 及 $1$。 若 $y = ab^x$，求 $a$。
<div class="q-mcopt">
A.\t$0.01$<br>
B.\t$0.1$<br>
C.\t$10$<br>
D.\t$100$
</div>`,
          en: `It is given that $\\log y$ is a linear function of $x$. The intercepts on the vertical axis and on the horizontal axis of the graph of the linear function are $2$ and $1$ respectively. If $y = ab^x$, find $a$.
<div class="q-mcopt">
A.	$0.01$ <br>
B.	$0.1$ <br>
C.	$10$ <br>
D.	$100$
</div>`
        },
        hint: {
          tc: `寫出 $\\log y = mx + c$ 後換底或直接求 $a$。`,
          en: `寫出 $\\log y = mx + c$ 後換底或直接求 $a$。`
        },
        solution: `D (42%)<p><iframe src="https://www.youtube.com/embed/h1Nqm0JdmSA?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q37",
        year: 2026,
        type: "P2",
        section: "MC_B",
        level: ["Senior"],
        domain: ["Algebra"],
        topic: ["Linear Programming"],
        difficulty: 2,
        content: {
          tc: `考慮以下的不等式組：<br>
\t$\\begin{cases}
y \\le 7 \\[1.2ex]
3x - 4y \\le 2 \\[1.2ex]
6x + 13y \\ge 25
\\end{cases}$<br>
設 $R$ 為表示以上的不等式組的解之區域。 若 $(x, y)$ 為 $R$ 中的一點，則  $5x+4y+28$  的最小值為
<div class="q-mcopt">
A.\t$1$。<br>
B.\t$19$。<br>
C.\t$42$。<br>
D.\t$106$。
</div>`,
          en: `Consider the following system of inequalities:<br>
\t$\\begin{cases}
y \\le 7 \\\\[1.2ex]
3x - 4y \\le 2 \\\\[1.2ex]
6x + 13y \\ge 25
\\end{cases}$<br>
Let $R$ be the region which represents the solution of the above system of inequalities. If $(x, y)$ is a point lying in $R$, then the least value of  $5x+4y+28$  is
<div class="q-mcopt">
A.	$1$. <br>
B.	$19$. <br>
C.	$42$. <br>
D.	$106$. 
</div>`
        },
        hint: {
          tc: `找出可行域頂點並代入目標函數。`,
          en: `Find the vertices of the feasible region and substitute into the objective function.`
        },
        solution: `A (49%)<p><iframe src="https://www.youtube.com/embed/AU5kbI5Au38?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q38",
        year: 2026,
        type: "P2",
        section: "MC_B",
        level: ["Senior"],
        domain: ["Geometry"],
        topic: ["Geometry (Circles)"],
        difficulty: 2,
        content: {
          tc: `圖中，$ABCD$ 為一圓。 $AC$ 與 $BD$ 相交於點 $E$。 延長 $BD$ 至點 $T$ 使得 $TC$ 與該圓相切。 已知 $AB//TC$。 若 $\\angle AED = 85^\\circ$ 及 $\\angle CTE = 23^\\circ$，則 $\\angle ADE =$
<div class="q-mcopt"><img src="img/2026dsep2q38.jpg" class="q-img" alt="題目附圖" style="float: right; max-width: 65%; margin-left: 15px; margin-bottom: 5px; overflow: hidden;">
A.\t$39^\\circ$。<br>
B.\t$56^\\circ$。<br>
C.\t$62^\\circ$。<br>
D.\t$72^\\circ$。
</div><div style="clear: both;"></div>`,
          en: `In the figure, $ABCD$ is a circle. $AC$ and $BD$ intersect at the point $E$. $BD$ is produced to the point $T$ such that $TC$ is tangent to the circle. It is given that $AB//TC$. If $\\angle AED = 85^\\circ$ and $\\angle CTE = 23^\\circ$, then $\\angle ADE =$
<div class="q-mcopt"><img src="img/2026dsep2q38.jpg" class="q-img" alt="題目附圖" style="float: right; max-width: 65%; margin-left: 15px; margin-bottom: 5px; overflow: hidden;">
A.	$39^\\circ$. <br>
B.	$56^\\circ$. <br>
C.	$62^\\circ$. <br>
D.	$72^\\circ$. 
</div><div style="clear: both;"></div>`
        },
        hint: {
          tc: `利用切線與弦的夾角、圓周角及平行線。`,
          en: `Use the alternate segment theorem, angles in the same segment and parallel lines.`
        },
        solution: `B (40%)<p><iframe src="https://www.youtube.com/embed/ux7JcXAb7GY?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q39",
        year: 2026,
        type: "P2",
        section: "MC_B",
        level: ["Senior"],
        domain: ["Geometry"],
        topic: ["Trigonometry (2D)"],
        difficulty: 3,
        content: {
          tc: `圖中所示為四邊形 $STUV$，其中 $ST = 8\\text{ cm}$ 及 $SV = 5\\text{ cm}$。 若 $\\angle UTV = 30^\\circ$ 及 $\\angle TSU = \\angle TVU = 90^\\circ$，求 $\\angle SUV$ 準確至最接近的度。
<div class="q-mcopt"><img src="img/2026dsep2q39.jpg" class="q-img" alt="題目附圖" style="float: right; max-width: 45%; margin-left: 15px; margin-bottom: 5px; overflow: hidden;">
A.\t$22^\\circ$<br>
B.\t$28^\\circ$<br>
C.\t$30^\\circ$<br>
D.\t$38^\\circ$
</div><div style="clear: both;"></div>`,
          en: `The figure shows the quadrilateral $STUV$, where $ST = 8\\text{ cm}$ and $SV = 5\\text{ cm}$. If $\\angle UTV = 30^\\circ$ and $\\angle TSU = \\angle TVU = 90^\\circ$, find $\\angle SUV$ correct to the nearest degree.
<div class="q-mcopt"><img src="img/2026dsep2q39.jpg" class="q-img" alt="題目附圖" style="float: right; max-width: 45%; margin-left: 15px; margin-bottom: 5px; overflow: hidden;">
A.	$22^\\circ$ <br>
B.	$28^\\circ$ <br>
C.	$30^\\circ$ <br>
D.	$38^\\circ$
</div><div style="clear: both;"></div>`
        },
        hint: {
          tc: `分拆直角三角形，用三角函數求角。`,
          en: `Split into right-angled triangles and use trigonometric ratios to find the angle.`
        },
        solution: `A (24%)<p><iframe src="https://www.youtube.com/embed/kx_pUD59Si4?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q40",
        year: 2026,
        type: "P2",
        section: "MC_B",
        level: ["Senior"],
        domain: ["Geometry"],
        topic: ["Trigonometry (3D)"],
        difficulty: 2,
        content: {
          tc: `圖中所示為直立角柱體 $ABCDEF$，其中 $AB:AC:AE=1:1:2$。 設 $\\theta$ 為平面 $ABC$ 與平面 $BCE$ 間之交角。 若 $\\angle BAC=90^\\circ$，求 $\\sin\\theta$。
<div class="q-mcopt"><img src="img/2026dsep2q40.jpg" class="q-img" alt="題目附圖" style="float: right; max-width: 40%; margin-left: 15px; margin-bottom: 5px; overflow: hidden;">
A.\t$\\dfrac{1}{3}$<br>
B.\t$\\dfrac{2}{3}$<br>
C.\t$\\dfrac{\\sqrt{2}}{4}$<br>
D.\t$\\dfrac{2\\sqrt{2}}{3}$
</div><div style="clear: both;"></div>`,
          en: `The figure shows the right prism $ABCDEF$, where $AB:AC:AE=1:1:2$. Let $\\theta$ be the angle between the plane $ABC$ and the plane $BCE$. If $\\angle BAC=90^\\circ$, find $\\sin\\theta$.
<div class="q-mcopt"><img src="img/2026dsep2q40.jpg" class="q-img" alt="題目附圖" style="float: right; max-width: 40%; margin-left: 15px; margin-bottom: 5px; overflow: hidden;">
A.	$\\dfrac{1}{3}$ <br>
B.	$\\dfrac{2}{3}$ <br>
C.	$\\dfrac{\\sqrt{2}}{4}$ <br>
D.	$\\dfrac{2\\sqrt{2}}{3}$
</div><div style="clear: both;"></div>`
        },
        hint: {
          tc: `設邊長，求兩平面法向量或用線面角。`,
          en: `Let the side lengths, find the normals of the two planes or use the angle between a line and a plane.`
        },
        solution: `D (38%)<p><iframe src="https://www.youtube.com/embed/ds9nnqF759Y?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q41",
        year: 2026,
        type: "P2",
        section: "MC_B",
        level: ["Senior"],
        domain: ["Algebra"],
        topic: ["Quadratic Equations in One Unknown", "Trigonometric Ratios"],
        difficulty: 2,
        content: {
          tc: `當 $90^\\circ \\le \\theta \\le 360^\\circ$ 時，方程 $6\\sin^4\\theta - 5\\sin^2\\theta + 1 = 0$ 有多少個根？
<div class="q-mcopt">
A.\t$2$<br>
B.\t$4$<br>
C.\t$6$<br>
D.\t$8$
</div>`,
          en: `For $90^\\circ \\le \\theta \\le 360^\\circ$, how many roots does the equation $6\\sin^4\\theta - 5\\sin^2\\theta + 1 = 0$ have?
<div class="q-mcopt">
A.	$2$ <br>
B.	$4$ <br>
C.	$6$ <br>
D.	$8$
</div>`
        },
        hint: {
          tc: `設 $u=\\sin^2\\theta$ 後因式分解，注意範圍。`,
          en: `設 $u=\\sin^2\\theta$ 後因式分解，注意範圍。`
        },
        solution: `C (40%)<p><iframe src="https://www.youtube.com/embed/2AI6X2yIwc4?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q42",
        year: 2026,
        type: "P2",
        section: "MC_B",
        level: ["Senior"],
        domain: ["Data Handling"],
        topic: ["Probability", "Permutations and Combinations"],
        difficulty: 1,
        content: {
          tc: `某班有 $3$ 名男生及 $7$ 名女生。 若從該班中隨機選出 $5$ 名學生組成一委員會，求選出至多 $2$ 名男生的概率。
<div class="q-mcopt">
A.\t$\\dfrac{5}{6}$<br>
B.\t$\\dfrac{11}{12}$<br>
C.\t$\\dfrac{119}{120}$<br>
D.\t$\\dfrac{251}{252}$
</div>`,
          en: `In a class, there are $3$ boys and $7$ girls. If $5$ students are randomly selected from the class to form a committee, find the probability that at most $2$ boys are selected.
<div class="q-mcopt">
A.	$\\dfrac{5}{6}$ <br>
B.	$\\dfrac{11}{12}$ <br>
C.	$\\dfrac{119}{120}$ <br>
D.	$\\dfrac{251}{252}$
</div>`
        },
        hint: {
          tc: `計算選 $0$、$1$、$2$ 名男生的組合數。`,
          en: `Calculate the number of combinations for selecting $0$, $1$ or $2$ boys.`
        },
        solution: `B (72%)<p><iframe src="https://www.youtube.com/embed/OkpkhVYWYhM?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q43",
        year: 2026,
        type: "P2",
        section: "MC_B",
        level: ["Senior"],
        domain: ["Data Handling"],
        topic: ["Permutations and Combinations"],
        difficulty: 2,
        content: {
          tc: `某公司有 $5$ 名全職僱員及 $3$ 名兼職僱員。 從該公司中選出 $7$ 名僱員排成一隊。 若沒有兼職僱員相鄰而排，則可排成多少不同的隊？
<div class="q-mcopt">
A.\t$5\\,040$<br>
B.\t$14\\,400$<br>
C.\t$18\\,000$<br>
D.\t$32\\,400$
</div>`,
          en: `There are $5$ full-time employees and $3$ part-time employees in a company. From the company, $7$ employees are selected to form a queue. If no part-time employees are next to each other, how many different queues can be formed?
<div class="q-mcopt">
A.	$5\\,040$ <br>
B.	$14\\,400$ <br>
C.	$18\\,000$ <br>
D.	$32\\,400$
</div>`
        },
        hint: {
          tc: `先排全職再插入兼職的空位。`,
          en: `First arrange the full-time employees, then insert the part-time employees into the gaps.`
        },
        solution: `C (35%)<p><iframe src="https://www.youtube.com/embed/231obb7k71w?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q44",
        year: 2026,
        type: "P2",
        section: "MC_B",
        level: ["Senior"],
        domain: ["Data Handling"],
        topic: ["Standard Score"],
        difficulty: 2,
        content: {
          tc: `下表顯示四名學生在某測驗的得分（以分為單位）及其對應的標準分。
        <table class="q-table" style="margin-left: auto; margin-right: auto; min-width: 300px; border-collapse: collapse; table-layout: auto;">
    <colgroup>
      <col style="width: auto;">
      <col style="width: 3em;">
      <col style="width: 3em;">
      <col style="width: 3em;">
      <col style="width: 3em;">
    </colgroup>
    <tr>
      <td style="border: 1px solid #000; text-align: center; padding: 3px 10px;">得分（分）</td>
      <td style="border: 1px solid #000; text-align: center; padding: 3px 10px;">$\\alpha$</td>
      <td style="border: 1px solid #000; text-align: center; padding: 3px 10px;">$40$</td>
      <td style="border: 1px solid #000; text-align: center; padding: 3px 10px;">$58$</td>
      <td style="border: 1px solid #000; text-align: center; padding: 3px 10px;">$\\beta$</td>
    </tr>
    <tr>
      <td style="border: 1px solid #000; text-align: center; padding: 3px 10px;">標準分</td>
      <td style="border: 1px solid #000; text-align: center; padding: 3px 10px;">$-1$</td>
      <td style="border: 1px solid #000; text-align: center; padding: 3px 10px;">$0$</td>
      <td style="border: 1px solid #000; text-align: center; padding: 3px 10px;">$2$</td>
      <td style="border: 1px solid #000; text-align: center; padding: 3px 10px;">$3$</td>
    </tr>
  </table>
求 $\\beta - \\alpha$。
<div class="q-mcopt">
A.\t$31$<br>
B.\t$36$<br>
C.\t$54$<br>
D.\t$98$
</div>`,
          en: `The table below shows the scores (in marks) and the corresponding standard scores of four students in a test.
        <table class="q-table" style="margin-left: auto; margin-right: auto; min-width: 300px; border-collapse: collapse; table-layout: auto;">
    <colgroup>
      <col style="width: auto;">
      <col style="width: 3em;">
      <col style="width: 3em;">
      <col style="width: 3em;">
      <col style="width: 3em;">
    </colgroup>
    <tr>
      <td style="border: 1px solid #000; text-align: center; padding: 3px 10px;">Score (marks)</td>
      <td style="border: 1px solid #000; text-align: center; padding: 3px 10px;">$\\alpha$</td>
      <td style="border: 1px solid #000; text-align: center; padding: 3px 10px;">$40$</td>
      <td style="border: 1px solid #000; text-align: center; padding: 3px 10px;">$58$</td>
      <td style="border: 1px solid #000; text-align: center; padding: 3px 10px;">$\\beta$</td>
    </tr>
    <tr>
      <td style="border: 1px solid #000; text-align: center; padding: 3px 10px;">Standard score</td>
      <td style="border: 1px solid #000; text-align: center; padding: 3px 10px;">$-1$</td>
      <td style="border: 1px solid #000; text-align: center; padding: 3px 10px;">$0$</td>
      <td style="border: 1px solid #000; text-align: center; padding: 3px 10px;">$2$</td>
      <td style="border: 1px solid #000; text-align: center; padding: 3px 10px;">$3$</td>
    </tr>
  </table>
Find $\\beta - \\alpha$.
<div class="q-mcopt">
A.	$31$ <br>
B.	$36$ <br>
C.	$54$ <br>
D.	$98$
</div>`
        },
        hint: {
          tc: `用標準分公式求平均值及標準差，再求 $\\alpha$、$\\beta$。`,
          en: `用標準分公式求平均值及標準差，再求 $\\alpha$、$\\beta$。`
        },
        solution: `B (63%)<p><iframe src="https://www.youtube.com/embed/hzWFjDODQDg?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: "2026-DSE-MATH-CP2-Q45",
        year: 2026,
        type: "P2",
        section: "MC_B",
        level: ["Senior"],
        domain: ["Data Handling"],
        topic: ["Change of Data", "Measures of Dispersion"],
        difficulty: 2,
        content: {
          tc: `若五個數 $p$、$q$、$r$、$s$ 及 $t$ 的標準差為 $5$，則 $\\dfrac{p+2}{5}$、$\\dfrac{q+2}{5}$、$\\dfrac{r+2}{5}$、$\\dfrac{s+2}{5}$ 及 $\\dfrac{t+2}{5}$ 這五個數的方差為
<div class="q-mcopt">
A.\t$1$。<br>
B.\t$5$。<br>
C.\t$9$。<br>
D.\t$25$。
</div>`,
          en: `If the standard deviation of the five numbers $p$, $q$, $r$, $s$ and $t$ is $5$, then the variance of the five numbers $\\dfrac{p+2}{5}$, $\\dfrac{q+2}{5}$, $\\dfrac{r+2}{5}$, $\\dfrac{s+2}{5}$ and $\\dfrac{t+2}{5}$ is
<div class="q-mcopt">
A.	$1$. <br>
B.	$5$. <br>
C.	$9$. <br>
D.	$25$. 
</div>`
        },
        hint: {
          tc: `平移不影響標準差，再除以 $5$ 後標準差變為 $1$，方差為 $1$。`,
          en: `Translation does not affect the standard deviation; after dividing by $5$ the standard deviation becomes $1$, so the variance is $1$.`
        },
        solution: `A (48%)<p><iframe src="https://www.youtube.com/embed/GJfEjZ-ePHs?autoplay=0&rel=0" title="解題影片" loading="lazy" style="max-width: 100%; max-height: 40vh; aspect-ratio: 16/9;" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
);
