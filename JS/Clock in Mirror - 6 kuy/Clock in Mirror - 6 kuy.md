<div class="markdown prose max-w-none mb-8" id="description"><p>Peter can see a clock in the mirror from the place he sits in the office.
When he saw the clock shows 12:22</p>
<svg height="200" width="200">
    <circle fill="white" stroke-width="4" stroke="black" r="92" cy="100" cx="100"></circle>
    <text fill="black" y="40" x="135">1</text>
    <text fill="black" y="68" x="165">2</text>
    <text fill="black" y="105" x="174">3</text>
    <text fill="black" y="145" x="165">4</text>
    <text fill="black" y="175" x="135">5</text>
    <text fill="black" y="185" x="96">6</text>
    <text fill="black" y="175" x="58">7</text>
    <text fill="black" y="145" x="28">8</text>
    <text fill="black" y="105" x="15">9</text>
    <text fill="black" y="68" x="25">10</text>
    <text fill="black" y="40" x="55">11</text>
    <text fill="black" y="25" x="92">12</text>
    <line stroke-width="5" stroke="black" y2="51" x2="110" y1="100" x1="100"></line>
    <line stroke-width="5" stroke="black" y2="146" x2="152" y1="100" x1="100"></line>
</svg>

<p>He knows that the time is 11:38</p>
<svg height="200" width="200">
    <circle fill="white" stroke-width="4" stroke="black" r="92" cy="100" cx="100"></circle>
    <text fill="black" y="40" x="135">1</text>
    <text fill="black" y="68" x="165">2</text>
    <text fill="black" y="105" x="174">3</text>
    <text fill="black" y="145" x="165">4</text>
    <text fill="black" y="175" x="135">5</text>
    <text fill="black" y="185" x="96">6</text>
    <text fill="black" y="175" x="58">7</text>
    <text fill="black" y="145" x="28">8</text>
    <text fill="black" y="105" x="15">9</text>
    <text fill="black" y="68" x="25">10</text>
    <text fill="black" y="40" x="55">11</text>
    <text fill="black" y="25" x="92">12</text>
    <line stroke-width="5" stroke="black" y2="51" x2="90" y1="100" x1="100"></line>
    <line stroke-width="5" stroke="black" y2="146" x2="48" y1="100" x1="100"></line>
</svg>

<p>in the same manner:</p>
<p>05:25 --&gt; 06:35</p>
<p>01:50 --&gt; 10:10</p>
<p>11:58 --&gt; 12:02</p>
<p>12:01 --&gt; 11:59</p>
<p>Please complete the function <code>WhatIsTheTime(timeInMirror)</code>, where <code>timeInMirror</code> is the mirrored time (what Peter sees) as string.</p>
<p>Return the <em>real</em> time as a string.</p>
<p>Consider hours to be between 1 &lt;= hour &lt; 13.</p>
<p>So there is no 00:20, instead it is 12:20.</p>
<p>There is no 13:20, instead it is 01:20.</p>
</div>

<br> <hr> <br>

<div class="markdown prose max-w-none mb-8" id="description"><p>С того места в офисе, где сидит Питер, он видит в зеркале часы. Когда он увидел, что часы показывают 12:22</p>
<svg height="200" width="200">
<circle fill="white" stroke-width="4" stroke="black" r="92" cy="100" cx="100"></circle>
<text fill="black" y="40" x="135">1</text>
<text fill="black" y="68" x="165">2</text>
<text fill="black" y="105" x="174">3</text>
<text fill="black" y="145" x="165">4</text>
<text fill="black" y="175" x="135">5</text>
<text fill="black" y="185" x="96">6</text>
<text fill="black" y="175" x="58">7</text>
<text fill="black" y="145" x="28">8</text>
<text fill="black" y="105" x="15">9</text>
<text fill="black" y="68" x="25">10</text>
<text fill="black" y="40" x="55">11</text>
<text fill="black" y="25" x="92">12</text>
<line stroke-width="5" stroke="black" y2="51" x2="110" y1="100" x1="100"></line>
<line stroke-width="5" stroke="black" y2="146" x2="152" y1="100" x1="100"></line>
</svg>

<p>Он знает, что сейчас 11:38</p>
<svg height="200" width="200">
<circle fill="white" stroke-width="4" stroke="black" r="92" cy="100" cx="100"></circle>
<text fill="black" y="40" x="135">1</text>
<text fill="black" y="68" x="165">2</text>
<text fill="black" y="105" x="174">3</text>
<text fill="black" y="145" x="165">4</text>
<text fill="black" y="175" x="135">5</text>
<text fill="black" y="185" x="96">6</text>
<text fill="black" y="175" x="58">7</text>
<text fill="black" y="145" x="28">8</text>
<text fill="black" y="105" x="15">9</text>
<text fill="black" y="68" x="25">10</text>
<text fill="black" y="40" x="55">11</text>
<text fill="black" y="25" x="92">12</text>
<line stroke-width="5" stroke="black" y2="51" x2="90" y1="100" x1="100"></line>
<line stroke-width="5" stroke="black" y2="146" x2="48" y1="100" x1="100"></line>
</svg>

<p>аналогичным образом:</p>
<p>05:25 --&gt; 06:35</p>
<p>01:50 --&gt; 10:10</p>
<p>11:58 --&gt; 12:02</p>
<p>12:01 --&gt; 11:59</p>
<p>Реализуйте функцию <code>WhatIsTheTime(timeInMirror)</code>, где <code>timeInMirror</code> — это время, отраженное в зеркале (то, что видит Питер), представленное в виде строки.</p>
<p>Верните <em>реальное</em> время в виде строки.</p>
<p>Считайте, что часы находятся в диапазоне от 1 до 12 включительно (1 &lt;= hour &lt; 13).</p>
<p>То есть времени 00:20 не существует — вместо него используется 12:20.</p>
<p>Времени 13:20 также не существует — вместо него используется 01:20.</p>
</div>