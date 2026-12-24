<div class="markdown prose max-w-none mb-8" id="description"><p>Write a function that returns the <code>degree</code> of a polynomial function:</p>
<pre><code class="language-javascript"><span class="cm-variable">degree</span>(<span class="cm-def">x</span> <span class="cm-operator">=&gt;</span> <span class="cm-number">42</span>);                    <span class="cm-comment">// 0</span>
<span class="cm-variable">degree</span>(<span class="cm-def">x</span> <span class="cm-operator">=&gt;</span> <span class="cm-variable-2">x</span>);                     <span class="cm-comment">// 1</span>
<span class="cm-variable">degree</span>(<span class="cm-def">x</span> <span class="cm-operator">=&gt;</span> <span class="cm-variable-2">x</span> <span class="cm-operator">*</span> <span class="cm-variable-2">x</span>);                 <span class="cm-comment">// 2</span>
<span class="cm-variable">degree</span>(<span class="cm-def">x</span> <span class="cm-operator">=&gt;</span> <span class="cm-variable-2">x</span> <span class="cm-operator">*</span> <span class="cm-variable-2">x</span> <span class="cm-operator">*</span> <span class="cm-variable-2">x</span>);             <span class="cm-comment">// 3</span>
<span class="cm-variable">degree</span>(<span class="cm-def">x</span> <span class="cm-operator">=&gt;</span> <span class="cm-number">2</span> <span class="cm-operator">*</span> <span class="cm-variable-2">x</span> <span class="cm-operator">+</span> <span class="cm-number">3</span> <span class="cm-operator">*</span> <span class="cm-variable-2">x</span> <span class="cm-operator">*</span> <span class="cm-variable-2">x</span> <span class="cm-operator">+</span> <span class="cm-number">5</span>); <span class="cm-comment">// 2</span>
</code></pre>
<ul>
<li>Assume that the polynomial has a maximum degree of <code>11</code></li>
<li>The input <code>x</code> of the polynomial function<ul>
<li>must be between <code>-11</code> and <code>11</code></li>
<li>use integers to get exact results without rounding errors</li>
</ul>
</li>
</ul>
</div>

<br> <hr> <br>

<div class="markdown prose max-w-none mb-8" id="description"><p>Напишіть функцію, яка повертає <code>степінь</code> поліноміальної функції:</p>
<pre><code class="language-javascript"><span class="cm-variable">degree</span>(<span class="cm-def">x</span> <span class="cm-operator">=&gt;</span> <span class="cm-number">42</span>); <span class="cm-comment">// 0</span>
<span class="cm-variable">degree</span>(<span class="cm-def">x</span> <span class="cm-operator">=&gt;</span> <span class="cm-variable-2">x</span>); <span class="cm-comment">// 1</span>
<span class="cm-variable">degree</span>(<span class="cm-def">x</span> <span class="cm-operator">=&gt;</span> <span class="cm-variable-2">x</span> <span class="cm-operator">*</span> <span class="cm-variable-2">x</span>); <span class="cm-comment">// 2</span>
<span class="cm-variable">degree</span>(<span class="cm-def">x</span> <span class="cm-operator">=&gt;</span> <span class="cm-variable-2">x</span> <span class="cm-operator">*</span> <span class="cm-variable-2">x</span> <span class="cm-operator">*</span> <span class="cm-variable-2">x</span>); <span class="cm-comment">// 3</span>
<span class="cm-variable">degree</span>(<span class="cm-def">x</span> <span class="cm-operator">=&gt;</span> <span class="cm-number">2</span> <span class="cm-operator">*</span> <span class="cm-variable-2">x</span> <span class="cm-operator">+</span> <span class="cm-number">3</span> <span class="cm-operator">*</span> <span class="cm-variable-2">x</span> <span class="cm-operator">*</span> <span class="cm-variable-2">x</span> <span class="cm-operator">+</span> <span class="cm-number">5</span>); <span class="cm-comment">// 2</span>
</code></pre>
<ul>
<li>Припустімо, що максимальний степінь многочлена дорівнює <code>11</code></li>
<li>Аргумент <code>x</code> функції многочлена:<ul>
<li>має бути в діапазоні від <code>-11</code> до <code>11</code></li>
<li>використовуйте цілі числа, щоб отримати точні результати без похибок округлення</li>
</ul>
</li>
</ul>
</div>

## 1. Чому ваш код не працює

Ваша функція дивиться на **те, як написана** функція, і рахує літери `x`. Але те саме можна написати по-різному:

```js
x => x * x                    // ваш код бачить два x → 2 ✅

const square = x => x * x;
x => square(x)                // ваш код бачить один x → 1 ❌ (правильно 2)
```

Тому треба не читати функцію, а **викликати** її з різними числами й дивитися на результати.

## 2. Головна ідея

Підставимо числа 1, 2, 3, 4, 5 і щоразу будемо віднімати від наступного результату попередній.

**Константа, `x => 7` (степінь 0):**

```
значення:   7   7   7   7   7     ← вже однакові, 0 віднімань
```

**Лінійна, `x => 3 * x` (степінь 1):**

```
значення:   3   6   9  12  15
1 раз:        3   3   3   3       ← однакові після 1 віднімання
```

**Квадратна, `x => x * x` (степінь 2):**

```
значення:   1   4   9  16  25
1 раз:        3   5   7   9
2 рази:         2   2   2         ← однакові після 2 віднімань
```

**Кубічна, `x => x * x * x` (степінь 3):**

```
значення:   1   8  27  64 125
1 раз:        7  19  37  61
2 рази:        12  18  24
3 рази:           6   6           ← однакові після 3 віднімань
```

Отже, **скільки разів довелося відняти, такий і степінь**.

## 3. Код по кроках

Спочатку збираємо значення функції для `x` від -6 до 6:

```js
let values = [];
for (let x = -6; x <= 6; x++) values.push(p(x));
```

Створюємо лічильник віднімань:

```js
let result = 0;
```

Повторюємо, поки хоч одне число відрізняється від першого:

```js
while (values.some(v => v !== values[0])) {
```

Тепер робимо новий масив із різниць:

```js
values = values.slice(1).map((v, i) => v - values[i]);
result++;
```

Цей рядок найскладніший, тож розберемо його на `[1, 4, 9, 16]`:

- `values.slice(1)` прибирає перший елемент: `[4, 9, 16]`
- `map` від кожного з них віднімає елемент **старого** масиву з тим самим індексом:

| `i` | `v` | `values[i]` | `v - values[i]` |
|---|---|---|---|
| 0 | 4 | 1 | 3 |
| 1 | 9 | 4 | 5 |
| 2 | 16 | 9 | 7 |

Виходить `[3, 5, 7]`. Коли всі числа стануть однаковими, цикл зупиниться і ми повернемо `result`.

Щоб побачити це на власні очі, додайте `console.log(values);` першим рядком усередині `while` і запустіть `degree(x => x * x * x)`.