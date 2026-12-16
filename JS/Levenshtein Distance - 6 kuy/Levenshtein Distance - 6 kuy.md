<div class="markdown prose max-w-none mb-8" id="description"><blockquote>
<p>In information theory and computer science, the Levenshtein distance is a string metric for measuring the difference between two sequences. Informally, the Levenshtein distance between two words is the minimum number of single-character edits (i.e. insertions, deletions or substitutions) required to change one word into the other.</p>
</blockquote>
<p>(<a href="http://en.wikipedia.org/wiki/Levenshtein_distance" data-turbolinks="false" target="_blank">http://en.wikipedia.org/wiki/Levenshtein_distance</a>)</p>
<p>Your task is to implement a function which calculates the Levenshtein distance for two arbitrary strings.</p>
</div>

<br> <hr> <br>

<div class="markdown prose max-w-none mb-8" id="description"><blockquote>
<p>У теорії інформації та комп'ютерних науках відстань Левенштейна — це метрика для вимірювання різниці між двома послідовностями символів. Неформально кажучи, відстань Левенштейна між двома словами — це мінімальна кількість односимвольних операцій (а саме: вставлень, видалень або замін), необхідних для перетворення одного слова на інше.</p>
</blockquote>
<p>(<a href="http://en.wikipedia.org/wiki/Levenshtein_distance" data-turbolinks="false" target="_blank">http://en.wikipedia.org/wiki/Levenshtein_distance</a>)</p>
<p>Ваше завдання — реалізувати функцію, яка обчислює відстань Левенштейна для двох довільних рядків.</p>
</div>

1. Підзадача

dp[i][j] — мінімальна кількість операцій, щоб перетворити перші i символів a на перші j символів b. Відповідь для всіх рядків — dp[a.length][b.length].

2. Базові випадки
dp[0][j] = j: з порожнього рядка отримуємо j символів через j вставлень.
dp[i][0] = i: щоб отримати порожній рядок, треба i видалень.
3. Перехід

Дивимося, що робимо з останніми символами префіксів. Є три варіанти:

Дія	Що вже мало бути розв'язано	Ціна	Клітинка
Видалити a[i-1]	i-1 символів → j символів	+1	зверху
Вставити b[j-1]	i символів → j-1 символів	+1	зліва
Зіставити a[i-1] з b[j-1]	i-1 символів → j-1 символів	+0, якщо рівні, інакше +1	по діагоналі

Беремо мінімум із трьох.

4. Приклад: "cat" → "cart"
	""	c	a	r	t
""	0	1	2	3	4
c	1	0	1	2	3
a	2	1	0	1	2
t	3	2	1	1	1

В останній клітинці t === t, тому беремо діагональ (1) без доплати. Ця одиниця — вставлення r.

5. Чому вистачає одного масиву

Для нового рядка таблиці потрібен лише попередній, тому row перезаписується зліва направо. У момент обчислення клітинки j:

row[j] ще містить старе значення, тобто зверху;
row[j - 1] уже оновлене, тобто зліва;
діагональ (старе row[j - 1]) уже затерта, тому її зберігаємо в diagonal.
6. Відповідність коду
Array.from(...) створює нульовий рядок таблиці: [0, 1, 2, …].
for i переходить до наступного рядка таблиці.
diagonal = row[0] запам'ятовує dp[i-1][0] перед перезаписом.
row[0] = i задає базовий випадок для лівого стовпця.
for j заповнює клітинки зліва направо.
above = row[j] зберігає старе значення до перезапису.
Math.min(...) реалізує перехід із пункту 3.
diagonal = above робить теперішнє "зверху" діагоналлю для наступного j.
return row[b.length] повертає праву нижню клітинку.

Індекси a[i - 1] та b[j - 1] зсунуті на 1, бо нульовий рядок і стовпець таблиці відповідають порожньому префіксу.