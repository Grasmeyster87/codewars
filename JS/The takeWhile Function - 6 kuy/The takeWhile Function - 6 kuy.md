<div class="markdown prose max-w-none mb-8" id="description"><p>Here's another staple for the functional programmer. You have a sequence of values and some predicate for those values. You want to get the longest prefix of elements such that the predicate is true for each element. We'll call this the <code>takeWhile</code> function. It accepts two arguments. The first is the sequence of values, and the second is the predicate function. The function does not change the value of the original sequence.</p>
<h3 id="example">Example:</h3>
<pre><code>sequence : [2,4,6,8,1,2,5,4,3,2]
predicate: is an even number
result   : [2,4,6,8]
</code></pre>
<p>Your task is to implement the takeWhile function. </p>
<p>If you've got a <a href="http://www.codewars.com/kata/the-span-function" data-turbolinks="false" target="_blank">span function</a> lying around, this is a one-liner! Also, if you liked this problem, you'll surely love <a href="http://www.codewars.com/kata/the-dropwhile-function" data-turbolinks="false" target="_blank">the dropWhile function</a>.</p>
</div>

<br> <hr> <br>

<div class="markdown prose max-w-none mb-8" id="description"><p>Ось ще один базовий інструмент для функціонального програмування. У вас є послідовність значень і певний предикат для них. Вам потрібно отримати найдовший префікс (початкову частину) послідовності, для кожного елемента якого цей предикат є істинним. Ми назвемо цю функцію <code>takeWhile</code>. Вона приймає два аргументи: послідовність значень і функцію-предикат. Сама функція не змінює вихідну послідовність.</p>
<h3 id="example">Приклад:</h3>
<pre><code>sequence : [2,4,6,8,1,2,5,4,3,2]
predicate: є парним числом
result   : [2,4,6,8]
</code></pre>
<p>Ваше завдання — реалізувати функцію <code>takeWhile</code>.</p>
<p>Якщо у вас вже є готова <a href="http://www.codewars.com/kata/the-span-function" data-turbolinks="false" target="_blank">функція <code>span</code></a>, то розв'язок можна записати в один рядок! До речі, якщо вам сподобалася ця задача, вам напевно припаде до душі й <a href="http://www.codewars.com/kata/the-dropwhile-function" data-turbolinks="false" target="_blank">функція <code>dropWhile</code></a>.</p>
</div>