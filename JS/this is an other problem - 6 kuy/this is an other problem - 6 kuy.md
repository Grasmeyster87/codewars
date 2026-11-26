<div class="markdown prose max-w-none mb-8" id="description"><p>After you've solved @<strong>priyankaherur</strong>'s problem ( <a href="http://www.codewars.com/kata/this-is-a-problem/javascript" data-turbolinks="false" target="_blank">http://www.codewars.com/kata/this-is-a-problem/javascript</a> ) you may try to solve this other one.</p>
<h2 id="the-problem">The problem:</h2>
<p>Having created a function <code>NamedOne</code> which takes <code>first</code> &amp; <code>last</code> names as parameters and returns an object with <code>firstName</code>, <code>lastName</code> and <code>fullName</code> ( = <code>firstName</code> + a space + <code>lastName</code> ) properties which should be all <strong>accessibles</strong>, we discovered that "accessible" also means "mutable".</p>
<p>If, for example, we've got a "NamedOne" like this :</p>
<pre><code class="language-javascript"><span class="cm-keyword">var</span> <span class="cm-def">namedOne</span> <span class="cm-operator">=</span> <span class="cm-keyword">new</span> <span class="cm-variable">NamedOne</span>(<span class="cm-string">"Naomi"</span>,<span class="cm-string">"Wang"</span>)
<span class="cm-variable">namedOne</span>.<span class="cm-property">firstName</span> <span class="cm-comment">// -&gt; "Naomi"</span>
<span class="cm-variable">namedOne</span>.<span class="cm-property">lastName</span>  <span class="cm-comment">// -&gt; "Wang"</span>
<span class="cm-variable">namedOne</span>.<span class="cm-property">fullName</span>  <span class="cm-comment">// -&gt; "Naomi Wang"</span>
</code></pre>
<pre style="display: none;"><code class="language-coffeescript"><span class="cm-variable">namedOne</span> <span class="cm-punctuation">=</span> <span class="cm-keyword">new</span> <span class="cm-variable">NamedOne</span><span class="cm-punctuation">(</span><span class="cm-string">"Naomi"</span><span class="cm-punctuation">,</span><span class="cm-string">"Wang"</span><span class="cm-punctuation">)</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">firstName</span> <span class="cm-comment"># -&gt; "Naomi"</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">lastName</span>  <span class="cm-comment"># -&gt; "Wang"</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">fullName</span>  <span class="cm-comment"># -&gt; "Naomi Wang"</span>
</code></pre>
<p>...properties may be <strong>changed</strong> :</p>
<pre><code class="language-javascript"><span class="cm-variable">namedOne</span>.<span class="cm-property">firstName</span> <span class="cm-operator">=</span> <span class="cm-string">"John"</span>
<span class="cm-variable">namedOne</span>.<span class="cm-property">firstName</span> <span class="cm-comment">// -&gt; "John"</span>
<span class="cm-variable">namedOne</span>.<span class="cm-property">lastName</span> <span class="cm-operator">=</span> <span class="cm-string">"Doe"</span>
<span class="cm-variable">namedOne</span>.<span class="cm-property">lastName</span>  <span class="cm-comment">// -&gt; "Doe"</span>
</code></pre>
<pre style="display: none;"><code class="language-coffeescript"><span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">firstName</span> <span class="cm-punctuation">=</span> <span class="cm-string">"John"</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">firstName</span> <span class="cm-comment"># -&gt; "John"</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">lastName</span> <span class="cm-punctuation">=</span> <span class="cm-string">"Doe"</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">lastName</span>  <span class="cm-comment"># -&gt; "Doe"</span>
</code></pre>
<p>...but <strong>all</strong> properties are not <strong>updated</strong> !</p>
<pre><code class="language-javascript"><span class="cm-variable">namedOne</span>.<span class="cm-property">fullName</span>  <span class="cm-comment">// -&gt; "Naomi Wang" </span>
<span class="cm-comment">//-- Oh no ! we want fullName == "John Doe" now !</span>
</code></pre>
<pre style="display: none;"><code class="language-coffeescript"><span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">fullName</span>  <span class="cm-comment"># -&gt; "Naomi Wang" </span>
<span class="cm-comment">#-- Oh no ! we want fullName == "John Doe" now !</span>
</code></pre>
<h2 id="your-mission">Your mission:</h2>
<p>So the purpose of this kata is to create an object with accessible <strong>and</strong> "<u>updatable</u>" (can i say that?) properties.</p>
<ul>
<li>If <code>.firstName</code> or <code>.lastName</code> are changed, then <code>.fullName</code> should also be changed</li>
<li>If <code>.fullName</code> is changed, then <code>.firstName</code> and <code>.lastName</code> should also be changed.</li>
</ul>
<p><strong>Note</strong> : "input format" to <code>.fullName</code> will be <code>firstName + space+ lastName</code>. If given fullName isn't valid then no property is changed.</p>
<h2 id="examples">Examples:</h2>
<pre><code class="language-javascript"><span class="cm-keyword">var</span> <span class="cm-def">namedOne</span> <span class="cm-operator">=</span> <span class="cm-keyword">new</span> <span class="cm-variable">NamedOne</span>(<span class="cm-string">"Naomi"</span>,<span class="cm-string">"Wang"</span>)

<span class="cm-variable">namedOne</span>.<span class="cm-property">firstName</span> <span class="cm-operator">=</span> <span class="cm-string">"John"</span>
<span class="cm-variable">namedOne</span>.<span class="cm-property">lastName</span> <span class="cm-operator">=</span> <span class="cm-string">"Doe"</span>
<span class="cm-comment">// ...then...</span>
<span class="cm-variable">namedOne</span>.<span class="cm-property">fullName</span> <span class="cm-comment">// -&gt; "John Doe"</span>

<span class="cm-comment">// -- And :</span>
<span class="cm-variable">namedOne</span>.<span class="cm-property">fullName</span> <span class="cm-operator">=</span> <span class="cm-string">"Bill Smith"</span>
<span class="cm-comment">// ...then...</span>
<span class="cm-variable">namedOne</span>.<span class="cm-property">firstName</span> <span class="cm-comment">// -&gt; "Bill"</span>
<span class="cm-variable">namedOne</span>.<span class="cm-property">lastName</span>  <span class="cm-comment">// -&gt; "Smith"</span>

<span class="cm-comment">// -- But :</span>
<span class="cm-variable">namedOne</span>.<span class="cm-property">fullName</span> <span class="cm-operator">=</span> <span class="cm-string">"Tom"</span> <span class="cm-comment">// -&gt; no : lastName missing</span>
<span class="cm-variable">namedOne</span>.<span class="cm-property">fullName</span> <span class="cm-operator">=</span> <span class="cm-string">"TomDonnovan"</span> <span class="cm-comment">// -&gt; no : no space between first &amp; last names</span>
<span class="cm-variable">namedOne</span>.<span class="cm-property">fullName</span> <span class="cm-comment">// -&gt; "Bill Smith" (unchanged)</span>
</code></pre>
<pre style="display: none;"><code class="language-coffeescript"><span class="cm-variable">namedOne</span> <span class="cm-punctuation">=</span> <span class="cm-keyword">new</span> <span class="cm-variable">NamedOne</span><span class="cm-punctuation">(</span><span class="cm-string">"Naomi"</span><span class="cm-punctuation">,</span><span class="cm-string">"Wang"</span><span class="cm-punctuation">)</span>

<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">firstName</span> <span class="cm-punctuation">=</span> <span class="cm-string">"John"</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">lastName</span> <span class="cm-punctuation">=</span> <span class="cm-string">"Doe"</span>
<span class="cm-comment"># ...then...</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">fullName</span> <span class="cm-comment"># -&gt; "John Doe"</span>

<span class="cm-comment"># -- And :</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">fullName</span> <span class="cm-punctuation">=</span> <span class="cm-string">"Bill Smith"</span>
<span class="cm-comment"># ...then...</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">firstName</span> <span class="cm-comment"># -&gt; "Bill"</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">lastName</span>  <span class="cm-comment"># -&gt; "Smith"</span>

<span class="cm-comment"># -- But :</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">fullName</span> <span class="cm-punctuation">=</span> <span class="cm-string">"Tom"</span> <span class="cm-comment"># -&gt; no : lastName missing</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">fullName</span> <span class="cm-punctuation">=</span> <span class="cm-string">"TomDonnovan"</span> <span class="cm-comment"># -&gt; no : no space between first &amp; last names</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">fullName</span> <span class="cm-comment"># -&gt; "Bill Smith" (unchanged)</span>
</code></pre>
<p>Can you change our function to create such a <code>NamedOne</code> object ?</p>
<p>(<small> <strong>Hint</strong>: in this kata you'll try to <strong>define properties</strong> of an <strong>object</strong></small> )</p>
</div>

<br> <hr> <br>

<div class="markdown prose max-w-none mb-8" id="description"><p>Після того, як ви розв'язали задачу від @<strong>priyankaherur</strong> ( <a href="http://www.codewars.com/kata/this-is-a-problem/javascript" data-turbolinks="false" target="_blank">http://www.codewars.com/kata/this-is-a-problem/javascript</a> ), ви можете спробувати розв'язати ще одну.</p>
<h2 id="the-problem">Задача:</h2>
<p>Створивши функцію <code>NamedOne</code>, яка приймає ім'я (<code>first</code>) та прізвище (<code>last</code>) як параметри й повертає об'єкт із властивостями <code>firstName</code>, <code>lastName</code> та <code>fullName</code> (де <code>fullName</code> = <code>firstName</code> + пробіл + <code>lastName</code>) — причому всі ці властивості мають бути <strong>доступними</strong>, — ми виявили, що «доступний» у цьому контексті також означає «змінюваний» (mutable).</p>
<p>Якщо, наприклад, у нас є об'єкт <code>NamedOne</code>, створений так:</p>
<pre><code class="language-javascript"><span class="cm-keyword">var</span> <span class="cm-def">namedOne</span> <span class="cm-operator">=</span> <span class="cm-keyword">new</span> <span class="cm-variable">NamedOne</span>(<span class="cm-string">"Naomi"</span>,<span class="cm-string">"Wang"</span>)
<span class="cm-variable">namedOne</span>.<span class="cm-property">firstName</span> <span class="cm-comment">// -&gt; "Naomi"</span>
<span class="cm-variable">namedOne</span>.<span class="cm-property">lastName</span>  <span class="cm-comment">// -&gt; "Wang"</span>
<span class="cm-variable">namedOne</span>.<span class="cm-property">fullName</span>  <span class="cm-comment">// -&gt; "Naomi Wang"</span>
</code></pre>
<pre style="display: none;"><code class="language-coffeescript"><span class="cm-variable">namedOne</span> <span class="cm-punctuation">=</span> <span class="cm-keyword">new</span> <span class="cm-variable">NamedOne</span><span class="cm-punctuation">(</span><span class="cm-string">"Naomi"</span><span class="cm-punctuation">,</span><span class="cm-string">"Wang"</span><span class="cm-punctuation">)</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">firstName</span> <span class="cm-comment"># -&gt; "Naomi"</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">lastName</span>  <span class="cm-comment"># -&gt; "Wang"</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">fullName</span>  <span class="cm-comment"># -&gt; "Naomi Wang"</span>
</code></pre>
<p>...властивості можна <strong>змінювати</strong>:</p>
<pre><code class="language-javascript"><span class="cm-variable">namedOne</span>.<span class="cm-property">firstName</span> <span class="cm-operator">=</span> <span class="cm-string">"John"</span>
<span class="cm-variable">namedOne</span>.<span class="cm-property">firstName</span> <span class="cm-comment">// -&gt; "John"</span>
<span class="cm-variable">namedOne</span>.<span class="cm-property">lastName</span> <span class="cm-operator">=</span> <span class="cm-string">"Doe"</span>
<span class="cm-variable">namedOne</span>.<span class="cm-property">lastName</span>  <span class="cm-comment">// -&gt; "Doe"</span>
</code></pre>
<pre style="display: none;"><code class="language-coffeescript"><span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">firstName</span> <span class="cm-punctuation">=</span> <span class="cm-string">"John"</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">firstName</span> <span class="cm-comment"># -&gt; "John"</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">lastName</span> <span class="cm-punctuation">=</span> <span class="cm-string">"Doe"</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">lastName</span>  <span class="cm-comment"># -&gt; "Doe"</span>
</code></pre>
<p>...але <strong>не всі</strong> властивості <strong>оновлюються</strong>!</p>
<pre><code class="language-javascript"><span class="cm-variable">namedOne</span>.<span class="cm-property">fullName</span>  <span class="cm-comment">// -&gt; "Naomi Wang" </span>
<span class="cm-comment">//-- О ні! тепер ми хочемо, щоб <code>fullName == "John Doe"</code>!</span>
</code></pre>
<pre style="display: none;"><code class="language-coffeescript"><span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">fullName</span>  <span class="cm-comment"># -&gt; "Naomi Wang" </span>
<span class="cm-comment">#-- О ні! Тепер ми хочемо, щоб fullName == "John Doe"!</span>
</code></pre>
<h2 id="your-mission">Ваше завдання:</h2>
<p>Отже, мета цієї «кати» — створити об'єкт із властивостями, які можна не лише зчитувати, а й <strong>оновлювати</strong>.</p>
<ul>
<li>Якщо змінюються <code>.firstName</code> або <code>.lastName</code>, то має змінюватися і <code>.fullName</code>.</li>
<li>Якщо змінюється <code>.fullName</code>, то мають змінитися також <code>.firstName</code> і <code>.lastName</code>.</li>
</ul>
<p><strong>Примітка</strong>: формат вхідних даних для <code>.fullName</code> — це <code>ім'я + пробіл + прізвище</code>. Якщо надане значення <code>fullName</code> є некоректним, жодна властивість не змінюється.</p>
<h2 id="examples">Приклади:</h2>
<pre><code class="language-javascript"><span class="cm-keyword">var</span> <span class="cm-def">namedOne</span> <span class="cm-operator">=</span> <span class="cm-keyword">new</span> <span class="cm-variable">NamedOne</span>(<span class="cm-string">"Naomi"</span>,<span class="cm-string">"Wang"</span>)

<span class="cm-variable">namedOne</span>.<span class="cm-property">firstName</span> <span class="cm-operator">=</span> <span class="cm-string">"John"</span>
<span class="cm-variable">namedOne</span>.<span class="cm-property">lastName</span> <span class="cm-operator">=</span> <span class="cm-string">"Doe"</span>
<span class="cm-comment">// ...тоді...</span>
<span class="cm-variable">namedOne</span>.<span class="cm-property">fullName</span> <span class="cm-comment">// -&gt; "John Doe"</span>

<span class="cm-comment">// -- А також:</span>
<span class="cm-variable">namedOne</span>.<span class="cm-property">fullName</span> <span class="cm-operator">=</span> <span class="cm-string">"Bill Smith"</span>
<span class="cm-comment">// ...тоді...</span>
<span class="cm-variable">namedOne</span>.<span class="cm-property">firstName</span> <span class="cm-comment">// -&gt; "Bill"</span>
<span class="cm-variable">namedOne</span>.<span class="cm-property">lastName</span>  <span class="cm-comment">// -&gt; "Smith"</span>

<span class="cm-comment">// -- Але:</span>
<span class="cm-variable">namedOne</span>.<span class="cm-property">fullName</span> <span class="cm-operator">=</span> <span class="cm-string">"Tom"</span> <span class="cm-comment">// -&gt; ні: відсутнє прізвище</span>
<span class="cm-variable">namedOne</span>.<span class="cm-property">fullName</span> <span class="cm-operator">=</span> <span class="cm-string">"TomDonnovan"</span> <span class="cm-comment">// -&gt; ні: немає пробілу між ім'ям та прізвищем</span>
<span class="cm-variable">namedOne</span>.<span class="cm-property">fullName</span> <span class="cm-comment">// -&gt; "Bill Smith" (без змін)</span>
</code></pre>
<pre style="display: none;"><code class="language-coffeescript"><span class="cm-variable">namedOne</span> <span class="cm-punctuation">=</span> <span class="cm-keyword">new</span> <span class="cm-variable">NamedOne</span><span class="cm-punctuation">(</span><span class="cm-string">"Naomi"</span><span class="cm-punctuation">,</span><span class="cm-string">"Wang"</span><span class="cm-punctuation">)</span>

<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">firstName</span> <span class="cm-punctuation">=</span> <span class="cm-string">"John"</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">lastName</span> <span class="cm-punctuation">=</span> <span class="cm-string">"Doe"</span>
<span class="cm-comment"># ...потім...</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">fullName</span> <span class="cm-comment"># -&gt; "John Doe"</span>

<span class="cm-comment"># -- А також:</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">fullName</span> <span class="cm-punctuation">=</span> <span class="cm-string">"Bill Smith"</span>
<span class="cm-comment"># ...потім...</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">firstName</span> <span class="cm-comment"># -&gt; "Bill"</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">lastName</span>  <span class="cm-comment"># -&gt; "Smith"</span>

<span class="cm-comment"># -- Але:</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">fullName</span> <span class="cm-punctuation">=</span> <span class="cm-string">"Tom"</span> <span class="cm-comment"># -&gt; ні: відсутнє прізвище (lastName)</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">fullName</span> <span class="cm-punctuation">=</span> <span class="cm-string">"TomDonnovan"</span> <span class="cm-comment"># -&gt; ні: немає пробілу між ім'ям та прізвищем</span>
<span class="cm-variable">namedOne</span><span class="cm-punctuation">.</span><span class="cm-property">fullName</span> <span class="cm-comment"># -&gt; "Bill Smith" (без змін)</span>
</code></pre>
<p>Чи можете ви змінити нашу функцію так, щоб вона створювала такий об'єкт <code>NamedOne</code>?</p>
<p>(<small> <strong>Підказка</strong>: у цій задачі (ката) вам потрібно буде <strong>визначити властивості</strong> <strong>об'єкта</strong></small> )</p>
</div>

Давай розберемо по кроках.

1. Object.defineProperty

Ця функція створює або змінює властивість об'єкта.

Object.defineProperty(объект, имяСвойства, описание)


У тебе:

Object.defineProperty(this, "fullName", {
    get: () => `${this.firstName} ${this.lastName}`,
    set: (value) => {
        const parts = value.split(" ");

        if (parts.length === 2) {
            this.firstName = parts[0];
            this.lastName = parts[1];
        }
    }
});


означає:

Створи в об'єкті this властивість fullName, яка буде працювати через геттер і сеттер.

2. Що відбувається при читанні

Коли ти пишеш:

console.log(n.fullName);


JavaScript бачить, що у fullName є get, і викликає його:

get: () => `${this.firstName} ${this.lastName}`


Нехай:

this.firstName = "John";
this.lastName = "Doe";


Тоді виконається:

`${this.firstName} ${this.lastName}`


і повернеться:

"John Doe"


Наче викликав:

n.fullName()


але без дужок.

3. Що відбувається при записі

Пишемо:

n.fullName = "Juan Herrero";


JavaScript викликає сеттер:

set: (value) => {


де

value === "Juan Herrero"

4. split(" ")

Рядок розбивається по пробілу:

const parts = "Juan Herrero".split(" ");


Отримаємо:

["Juan", "Herrero"]


Тобто

parts[0] // "Juan"
parts[1] // "Herrero"

5. Перевірка
if (parts.length === 2)


Щоб не приймати некоректні значення:

n.fullName = "Juan";           // 1 слово
n.fullName = "Juan Herrera X"; // 3 слова


У цих випадках зміни не відбудуться.

6. Оновлення властивостей

Якщо слів рівно два:

this.firstName = parts[0];
this.lastName = parts[1];


тобто

this.firstName = "Juan";
this.lastName = "Herrero";

Візуально
n.fullName = "Juan Herrero";


↓

set("Juan Herrero")


↓

parts = ["Juan", "Herrero"]


↓

this.firstName = "Juan";
this.lastName = "Herrero";


↓

n.firstName // "Juan"
n.lastName  // "Herrero"


↓

n.fullName


↓

get()


↓

"Juan Herrero"


Тобто fullName взагалі не зберігається в об'єкті. Воно щоразу обчислюється геттером із firstName і lastName. Це головна ідея цієї задачі.