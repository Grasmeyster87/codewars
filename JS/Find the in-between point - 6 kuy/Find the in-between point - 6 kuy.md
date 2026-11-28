<div class="markdown prose max-w-none mb-8" id="description"><p>For this kata, you are given three points <code>(x1,y1,z1)</code>, <code>(x2,y2,z2)</code>, and <code>(x3,y3,z3)</code> that lie on a straight line in 3-dimensional space.<br>You have to figure out which point lies in between the other two.</p>
<p>Your function should return 1, 2, or 3 to indicate which point is the in-between one.</p>
</div>

<br> <hr> <br>

<div class="markdown prose max-w-none mb-8" id="description"><p>У цій задачі (ката) вам дано три точки <code>(x1,y1,z1)</code>, <code>(x2,y2,z2)</code> та <code>(x3,y3,z3)</code>, які лежать на одній прямій у тривимірному просторі.<br>Вам потрібно визначити, яка з цих точок лежить між двома іншими.</p>
<p>Ваша функція має повертати 1, 2 або 3, вказуючи на те, яка саме точка знаходиться посередині.</p>
</div>

Ідея. Точки лежать на одній прямій, тому порядок точок на прямій збігається з їхнім порядком за будь-якою координатою, яка змінюється вздовж неї. Тож тривимірна задача зводиться до одновимірної: середня точка має середнє значення за цією координатою.

Чому саме вісь з найбільшим розкидом. Наприклад, у (1,0,4), (5,0,6), (-7,0,0) усі y однакові, і за цією віссю середню точку не знайти. Вісь, де max - min найбільший, гарантовано не вироджена.

Чому не відстані. Можна порівнювати відстані до точок, але це дає похибки з float і зайві sqrt. Порівняння координат точне й працює за O(1).

Файл .js у вкладенні я не змінював: це лише фрагмент для вставки в нього.