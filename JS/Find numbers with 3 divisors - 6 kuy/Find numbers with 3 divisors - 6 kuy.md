<div class="markdown prose max-w-none mb-8" id="description"><p>Your task is to write a function that takes two integers <code>n</code> and <code>m</code>, and returns a sorted array of all integers from <code>n</code> to <code>m</code> <strong>inclusive</strong>, which have exactly 3 divisors (excluding 1 and the number itself).</p>
<h4 id="example">Example:</h4>
<pre><code>solution(2, 20) -&gt; [16]
</code></pre>
<p><code>16</code> has 3 divisors: <code>2, 4, 8</code> (<code>1</code> and <code>16</code> aren't included)</p>
<h4 id="input">Input:</h4>
<ul>
<li><code>n</code> - integer <code>(2 ≤ n ≤ 10^14)</code></li>
<li><code>m</code> - integer <code>(2 ≤ m ≤ 10^18)</code></li>
</ul>
<p><strong>NOTE:</strong> In Rust, the bounds are <code>(2 ≤ n ≤ 2^51)</code>, <code>(20 ≤ m ≤ 2^52)</code>.</p>
<h4 id="output">Output:</h4>
<ul>
<li><code>result</code> - array of integers</li>
</ul>
</div>

<br> <hr> <br>

<div class="markdown prose max-w-none mb-8" id="description"><p>Ваше завдання — написати функцію, яка приймає два цілих числа <code>n</code> та <code>m</code> і повертає відсортований масив усіх цілих чисел від <code>n</code> до <code>m</code> <strong>включно</strong>, які мають рівно 3 дільники (не враховуючи 1 та саме число).</p>
<h4 id="example">Приклад:</h4>
<pre><code>solution(2, 20) -&gt; [16]
</code></pre>
<p>Число <code>16</code> має 3 дільники: <code>2, 4, 8</code> (<code>1</code> та <code>16</code> не враховуються).</p>
<h4 id="input">Вхідні дані:</h4>
<ul>
<li><code>n</code> — ціле число <code>(2 ≤ n ≤ 10^14)</code></li>
<li><code>m</code> — ціле число <code>(2 ≤ m ≤ 10^18)</code></li>
</ul>
<p><strong>ПРИМІТКА:</strong> У мові Rust межі становлять <code>(2 ≤ n ≤ 2^51)</code>, <code>(20 ≤ m ≤ 2^52)</code>.</p>
<h4 id="output">Вихідні дані:</h4>
<ul>
<li><code>result</code> — масив цілих чисел</li>
</ul>
</div>

Ідея: 3 власні дільники означають 5 дільників разом з 1 та самим числом. Для N = p1^a1 · p2^a2 · … кількість дільників дорівнює (a1+1)(a2+1)…. Оскільки 5 є простим числом, можливий лише один множник з a = 4, тобто N = p⁴, де p просте.

Тому перебирати діапазон до 10^18 не треба. Достатньо простих p ≤ 31622, а їх лише 3401.

Складність:

передобчислення виконується один раз і займає O(L log log L), де L = 31622;
кожен виклик займає O(log k + r), де k = 3401, а r — розмір відповіді.

Усі 5 перевірок з вашого тест-файлу проходять (я запускав їх через node:assert, а не Mocha). Якщо потрібно, розберу код рядок за рядком.