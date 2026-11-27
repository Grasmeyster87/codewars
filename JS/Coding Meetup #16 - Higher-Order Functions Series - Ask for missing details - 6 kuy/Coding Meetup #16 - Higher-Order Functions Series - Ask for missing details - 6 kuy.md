<div class="markdown prose max-w-none mb-8" id="description"><p>You will be given an array of objects representing data about developers who have signed up to attend the next coding meetup that you are organising.</p>
<p>Given the following input array:</p>
<pre><code class="language-javascript"><span class="cm-keyword">var</span> <span class="cm-def">list1</span> <span class="cm-operator">=</span> [
  { <span class="cm-property">firstName</span>: <span class="cm-atom">null</span>, <span class="cm-property">lastName</span>: <span class="cm-string">'I.'</span>, <span class="cm-property">country</span>: <span class="cm-string">'Argentina'</span>, <span class="cm-property">continent</span>: <span class="cm-string">'Americas'</span>, <span class="cm-property">age</span>: <span class="cm-number">35</span>, <span class="cm-property">language</span>: <span class="cm-string">'Java'</span> },
  { <span class="cm-property">firstName</span>: <span class="cm-string">'Lukas'</span>, <span class="cm-property">lastName</span>: <span class="cm-string">'X.'</span>, <span class="cm-property">country</span>: <span class="cm-string">'Croatia'</span>, <span class="cm-property">continent</span>: <span class="cm-string">'Europe'</span>, <span class="cm-property">age</span>: <span class="cm-number">35</span>, <span class="cm-property">language</span>: <span class="cm-atom">null</span> },
  { <span class="cm-property">firstName</span>: <span class="cm-string">'Madison'</span>, <span class="cm-property">lastName</span>: <span class="cm-string">'U.'</span>, <span class="cm-property">country</span>: <span class="cm-string">'United States'</span>, <span class="cm-property">continent</span>: <span class="cm-string">'Americas'</span>, <span class="cm-property">age</span>: <span class="cm-number">32</span>, <span class="cm-property">language</span>: <span class="cm-string">'Ruby'</span> } 
];
</code></pre>
<pre style="display: none;"><code class="language-python"><span class="cm-variable">list_of_developers</span> <span class="cm-operator">=</span> [
    {<span class="cm-string">"first_name"</span>: <span class="cm-keyword">None</span>, <span class="cm-string">"last_name"</span>: <span class="cm-string">"I."</span>, <span class="cm-string">"country"</span>: <span class="cm-string">"Argentina"</span>, <span class="cm-string">"continent"</span>: <span class="cm-string">"Americas"</span>, <span class="cm-string">"age"</span>: <span class="cm-number">35</span>, <span class="cm-string">"language"</span>: <span class="cm-string">"Java"</span>},
    {<span class="cm-string">"first_name"</span>: <span class="cm-string">"Lukas"</span>, <span class="cm-string">"last_name"</span>: <span class="cm-string">"X."</span>, <span class="cm-string">"country"</span>: <span class="cm-string">"Croatia"</span>, <span class="cm-string">"continent"</span>: <span class="cm-string">"Europe"</span>, <span class="cm-string">"age"</span>: <span class="cm-number">35</span>, <span class="cm-string">"language"</span>: <span class="cm-keyword">None</span>},
    {<span class="cm-string">"first_name"</span>: <span class="cm-string">"Madison"</span>, <span class="cm-string">"last_name"</span>: <span class="cm-string">"U."</span>, <span class="cm-string">"country"</span>: <span class="cm-string">"United States"</span>, <span class="cm-string">"continent"</span>: <span class="cm-string">"Americas"</span>, <span class="cm-string">"age"</span>: <span class="cm-number">32</span>, <span class="cm-string">"language"</span>: <span class="cm-string">"Ruby"</span>} 
]
</code></pre>
<pre style="display: none;"><code class="language-ruby">[
  {<span class="cm-atom">first_name:</span> <span class="cm-keyword">nil</span>, <span class="cm-atom">last_name:</span> <span class="cm-string">"I."</span>, <span class="cm-atom">country:</span> <span class="cm-string">"Argentina"</span>, <span class="cm-atom">continent:</span> <span class="cm-string">"Americas"</span>, <span class="cm-atom">age:</span> <span class="cm-number">35</span>, <span class="cm-atom">language:</span> <span class="cm-string">"Java"</span>},
  {<span class="cm-atom">first_name:</span> <span class="cm-string">"Lukas"</span>, <span class="cm-atom">last_name:</span> <span class="cm-string">"X."</span>, <span class="cm-atom">country:</span> <span class="cm-string">"Croatia"</span>, <span class="cm-atom">continent:</span> <span class="cm-string">"Europe"</span>, <span class="cm-atom">age:</span> <span class="cm-number">35</span>, <span class="cm-atom">language:</span> <span class="cm-keyword">nil</span>},
  {<span class="cm-atom">first_name:</span> <span class="cm-string">"Madison"</span>, <span class="cm-atom">last_name:</span> <span class="cm-string">"U."</span>, <span class="cm-atom">country:</span> <span class="cm-string">"United States"</span>, <span class="cm-atom">continent:</span> <span class="cm-string">"Americas"</span>, <span class="cm-atom">age:</span> <span class="cm-number">32</span>, <span class="cm-atom">language:</span> <span class="cm-string">"Ruby"</span>} 
]
</code></pre>
<pre style="display: none;"><code class="language-cobol">       <span class="cm-number">01</span>  List<span class="cm-link">.</span>
          <span class="cm-number">03</span>  ListLength      <span class="cm-keyword">pic</span> <span class="cm-number">9</span>(<span class="cm-number">2</span>) <span class="cm-keyword">value</span> <span class="cm-number">3.</span>
          <span class="cm-number">03</span>  dev1<span class="cm-link">.</span>
              <span class="cm-number">05</span> FirstName    <span class="cm-keyword">pic</span> a(<span class="cm-number">9</span>)<span class="cm-link">.</span>
              <span class="cm-number">05</span> LastName     <span class="cm-keyword">pic</span> x(<span class="cm-number">2</span>)  <span class="cm-keyword">value</span> <span class="cm-string">'</span><span class="cm-string">I.'</span><span class="cm-link">.</span>
              <span class="cm-number">05</span> Country      <span class="cm-keyword">pic</span> a(<span class="cm-number">24</span>) <span class="cm-keyword">value</span> <span class="cm-string">'</span><span class="cm-string">Argentina'</span><span class="cm-link">.</span>
              <span class="cm-number">05</span> Continent    <span class="cm-keyword">pic</span> a(<span class="cm-number">8</span>)  <span class="cm-keyword">value</span> <span class="cm-string">'</span><span class="cm-string">Americas'</span><span class="cm-link">.</span>
              <span class="cm-number">05</span> Age          <span class="cm-keyword">pic</span> <span class="cm-number">9</span>(<span class="cm-number">3</span>)  <span class="cm-keyword">value</span> <span class="cm-number">35.</span>
              <span class="cm-number">05</span> Language     <span class="cm-keyword">pic</span> a(<span class="cm-number">10</span>) <span class="cm-keyword">value</span> <span class="cm-string">'</span><span class="cm-string">Java'</span><span class="cm-link">.</span>
          <span class="cm-number">03</span>  dev2<span class="cm-link">.</span>
              <span class="cm-number">05</span> FirstName    <span class="cm-keyword">pic</span> a(<span class="cm-number">9</span>)  <span class="cm-keyword">value</span> <span class="cm-string">'</span><span class="cm-string">Lukas'</span><span class="cm-link">.</span>
              <span class="cm-number">05</span> LastName     <span class="cm-keyword">pic</span> x(<span class="cm-number">2</span>)  <span class="cm-keyword">value</span> <span class="cm-string">'</span><span class="cm-string">X.'</span><span class="cm-link">.</span>
              <span class="cm-number">05</span> Country      <span class="cm-keyword">pic</span> a(<span class="cm-number">24</span>) <span class="cm-keyword">value</span> <span class="cm-string">'</span><span class="cm-string">Croatia'</span><span class="cm-link">.</span>
              <span class="cm-number">05</span> Continent    <span class="cm-keyword">pic</span> a(<span class="cm-number">8</span>)  <span class="cm-keyword">value</span> <span class="cm-string">'</span><span class="cm-string">Europe'</span><span class="cm-link">.</span>
              <span class="cm-number">05</span> Age          <span class="cm-keyword">pic</span> <span class="cm-number">9</span>(<span class="cm-number">3</span>)  <span class="cm-keyword">value</span> <span class="cm-number">35.</span>
              <span class="cm-number">05</span> Language     <span class="cm-keyword">pic</span> a(<span class="cm-number">10</span>)<span class="cm-link">.</span>
          <span class="cm-number">03</span>  dev3<span class="cm-link">.</span>
              <span class="cm-number">05</span> FirstName    <span class="cm-keyword">pic</span> a(<span class="cm-number">9</span>)  <span class="cm-keyword">value</span> <span class="cm-string">'</span><span class="cm-string">Madison'</span><span class="cm-link">.</span>
              <span class="cm-number">05</span> LastName     <span class="cm-keyword">pic</span> x(<span class="cm-number">2</span>)  <span class="cm-keyword">value</span> <span class="cm-string">'</span><span class="cm-string">U.'</span><span class="cm-link">.</span>
              <span class="cm-number">05</span> Country      <span class="cm-keyword">pic</span> a(<span class="cm-number">24</span>) 
                              <span class="cm-keyword">value</span> <span class="cm-string">'</span><span class="cm-string">United States of America'</span><span class="cm-link">.</span>
              <span class="cm-number">05</span> Continent    <span class="cm-keyword">pic</span> a(<span class="cm-number">8</span>)  <span class="cm-keyword">value</span> <span class="cm-string">'</span><span class="cm-string">Americas'</span><span class="cm-link">.</span>
              <span class="cm-number">05</span> Age          <span class="cm-keyword">pic</span> <span class="cm-number">9</span>(<span class="cm-number">3</span>)  <span class="cm-keyword">value</span> <span class="cm-number">32.</span>
              <span class="cm-number">05</span> Language     <span class="cm-keyword">pic</span> a(<span class="cm-number">10</span>) <span class="cm-keyword">value</span> <span class="cm-string">'</span><span class="cm-string">Ruby'</span><span class="cm-link">.</span>
</code></pre>
<p>write a function that</p>
<ol>
<li>adds the <code>question</code> property to each object in the input array where the developer has not provided the relevant details (for example <code>nil</code> / <code>None</code> / <code>null</code> / marked with the default value in COBOL). The value of the <code>question</code> property should be the following string:</li>
</ol>
<p><code>Hi, could you please provide your &lt;property name&gt;.</code></p>
<ol start="2">
<li>and returns only the developers with missing details:</li>
</ol>
<pre><code class="language-javascript">[
  { <span class="cm-property">firstName</span>: <span class="cm-atom">null</span>, <span class="cm-property">lastName</span>: <span class="cm-string">'I.'</span>, <span class="cm-property">country</span>: <span class="cm-string">'Argentina'</span>, <span class="cm-property">continent</span>: <span class="cm-string">'Americas'</span>, <span class="cm-property">age</span>: <span class="cm-number">35</span>, <span class="cm-property">language</span>: <span class="cm-string">'Java'</span>, 
  <span class="cm-property">question</span>: <span class="cm-string">'Hi, could you please provide your firstName.'</span> },
  { <span class="cm-property">firstName</span>: <span class="cm-string">'Lukas'</span>, <span class="cm-property">lastName</span>: <span class="cm-string">'X.'</span>, <span class="cm-property">country</span>: <span class="cm-string">'Croatia'</span>, <span class="cm-property">continent</span>: <span class="cm-string">'Europe'</span>, <span class="cm-property">age</span>: <span class="cm-number">35</span>, <span class="cm-property">language</span>: <span class="cm-atom">null</span>, 
  <span class="cm-property">question</span>: <span class="cm-string">'Hi, could you please provide your language.'</span> }
]
</code></pre>
<pre style="display: none;"><code class="language-python">[
    {<span class="cm-string">"first_name"</span>: <span class="cm-keyword">None</span>, <span class="cm-string">"last_name"</span>: <span class="cm-string">"I."</span>, <span class="cm-string">"country"</span>: <span class="cm-string">"Argentina"</span>, <span class="cm-string">"continent"</span>: <span class="cm-string">"Americas"</span>, <span class="cm-string">"age"</span>: <span class="cm-number">35</span>, <span class="cm-string">"language"</span>: <span class="cm-string">"Java"</span>,
    <span class="cm-string">"question"</span>: <span class="cm-string">"Hi, could you please provide your first_name."</span> }, 
    {<span class="cm-string">"first_name"</span>: <span class="cm-string">"Lukas"</span>, <span class="cm-string">"last_name"</span>: <span class="cm-string">"X."</span>, <span class="cm-string">"country"</span>: <span class="cm-string">"Croatia"</span>, <span class="cm-string">"continent"</span>: <span class="cm-string">"Europe"</span>, <span class="cm-string">"age"</span>: <span class="cm-number">35</span>, <span class="cm-string">"language"</span>: <span class="cm-keyword">None</span>,
    <span class="cm-string">"question"</span>: <span class="cm-string">"Hi, could you please provide your language."</span> }
]
</code></pre>
<pre style="display: none;"><code class="language-ruby">[
  {<span class="cm-atom">first_name:</span> <span class="cm-keyword">nil</span>, <span class="cm-atom">last_name:</span> <span class="cm-string">"I."</span>, <span class="cm-atom">country:</span> <span class="cm-string">"Argentina"</span>, <span class="cm-atom">continent:</span> <span class="cm-string">"Americas"</span>, <span class="cm-atom">age:</span> <span class="cm-number">35</span>, <span class="cm-atom">language:</span> <span class="cm-string">"Java"</span>,
  <span class="cm-atom">question:</span> <span class="cm-string">"Hi, could you please provide your first_name."</span> }, 
  {<span class="cm-atom">first_name:</span> <span class="cm-string">"Lukas"</span>, <span class="cm-atom">last_name:</span> <span class="cm-string">"X."</span>, <span class="cm-atom">country:</span> <span class="cm-string">"Croatia"</span>, <span class="cm-atom">continent:</span> <span class="cm-string">"Europe"</span>, <span class="cm-atom">age:</span> <span class="cm-number">35</span>, <span class="cm-atom">language:</span> <span class="cm-keyword">nil</span>,
  <span class="cm-atom">question:</span> <span class="cm-string">"Hi, could you please provide your language."</span> }
]
</code></pre>
<pre style="display: none;"><code class="language-cobol">       <span class="cm-number">01</span>  result<span class="cm-link">.</span>
          <span class="cm-number">03</span>  ResLength       <span class="cm-keyword">pic</span> <span class="cm-number">9</span>(<span class="cm-number">2</span>) <span class="cm-keyword">value</span> <span class="cm-number">2.</span>
          <span class="cm-number">03</span>  <span class="cm-link">.</span>
              <span class="cm-number">05</span> FirstName    <span class="cm-keyword">pic</span> a(<span class="cm-number">9</span>)<span class="cm-link">.</span>
              <span class="cm-number">05</span> LastName     <span class="cm-keyword">pic</span> x(<span class="cm-number">2</span>)  <span class="cm-keyword">value</span> <span class="cm-string">'</span><span class="cm-string">I.'</span><span class="cm-link">.</span>
              <span class="cm-number">05</span> Country      <span class="cm-keyword">pic</span> a(<span class="cm-number">24</span>) <span class="cm-keyword">value</span> <span class="cm-string">'</span><span class="cm-string">Argentina'</span><span class="cm-link">.</span>
              <span class="cm-number">05</span> Continent    <span class="cm-keyword">pic</span> a(<span class="cm-number">8</span>)  <span class="cm-keyword">value</span> <span class="cm-string">'</span><span class="cm-string">Americas'</span><span class="cm-link">.</span>
              <span class="cm-number">05</span> Age          <span class="cm-keyword">pic</span> <span class="cm-number">9</span>(<span class="cm-number">3</span>)  <span class="cm-keyword">value</span> <span class="cm-number">35.</span>
              <span class="cm-number">05</span> Language     <span class="cm-keyword">pic</span> a(<span class="cm-number">10</span>) <span class="cm-keyword">value</span> <span class="cm-string">'</span><span class="cm-string">Java'</span><span class="cm-link">.</span>
              <span class="cm-number">05</span> Question     <span class="cm-keyword">pic</span> x(<span class="cm-number">43</span>) 
                 <span class="cm-keyword">value</span> <span class="cm-string">'</span><span class="cm-string">Hi, could you please provide your FirstName.'</span><span class="cm-link">.</span>
          <span class="cm-number">03</span>  <span class="cm-link">.</span>
              <span class="cm-number">05</span> FirstName    <span class="cm-keyword">pic</span> a(<span class="cm-number">9</span>)  <span class="cm-keyword">value</span> <span class="cm-string">'</span><span class="cm-string">Lukas'</span><span class="cm-link">.</span>
              <span class="cm-number">05</span> LastName     <span class="cm-keyword">pic</span> x(<span class="cm-number">2</span>)  <span class="cm-keyword">value</span> <span class="cm-string">'</span><span class="cm-string">X.'</span><span class="cm-link">.</span>
              <span class="cm-number">05</span> Country      <span class="cm-keyword">pic</span> a(<span class="cm-number">24</span>) <span class="cm-keyword">value</span> <span class="cm-string">'</span><span class="cm-string">Croatia'</span><span class="cm-link">.</span>
              <span class="cm-number">05</span> Continent    <span class="cm-keyword">pic</span> a(<span class="cm-number">8</span>)  <span class="cm-keyword">value</span> <span class="cm-string">'</span><span class="cm-string">Europe'</span><span class="cm-link">.</span>
              <span class="cm-number">05</span> Age          <span class="cm-keyword">pic</span> <span class="cm-number">9</span>(<span class="cm-number">3</span>)  <span class="cm-keyword">value</span> <span class="cm-number">35.</span>
              <span class="cm-number">05</span> Language     <span class="cm-keyword">pic</span> x(<span class="cm-number">10</span>)<span class="cm-link">.</span>
              <span class="cm-number">05</span> Question     <span class="cm-keyword">pic</span> x(<span class="cm-number">44</span>) 
                 <span class="cm-keyword">value</span> <span class="cm-string">'</span><span class="cm-string">Hi, could you please provide your Language.'</span><span class="cm-link">.</span>
</code></pre>
<p>Notes:</p>
<ul>
<li>At most only one of the values will be empty (for example <code>nil</code> / <code>None</code> / <code>null</code> / marked with the default value in COBOL).</li>
<li>Preserve the order of the original list.</li>
<li>Return an empty array <code>[]</code> if there is no developer with missing details.</li>
<li>The input array will always be valid and formatted as in the example above.<br>
<br>
<br>
<br>
<br></li>
</ul>
<p>This kata is part of the <strong>Coding Meetup</strong> series which includes a number of short and easy to follow katas which have been designed to allow mastering the use of higher-order functions. In JavaScript this includes methods like: <code>forEach, filter, map, reduce, some, every, find, findIndex</code>. Other approaches to solving the katas are of course possible.</p>
<p>Here is the full list of the katas in the <strong>Coding Meetup</strong> series:</p>
<p><a href="http://www.codewars.com/kata/coding-meetup-number-1-higher-order-functions-series-count-the-number-of-javascript-developers-coming-from-europe" data-turbolinks="false" target="_blank">Coding Meetup #1 - Higher-Order Functions Series - Count the number of JavaScript developers coming from Europe</a></p>
<p><a href="https://www.codewars.com/kata/coding-meetup-number-2-higher-order-functions-series-greet-developers" data-turbolinks="false" target="_blank">Coding Meetup #2 - Higher-Order Functions Series - Greet developers</a></p>
<p><a href="https://www.codewars.com/kata/coding-meetup-number-3-higher-order-functions-series-is-ruby-coming" data-turbolinks="false" target="_blank">Coding Meetup #3 - Higher-Order Functions Series - Is Ruby coming?</a></p>
<p><a href="https://www.codewars.com/kata/coding-meetup-number-4-higher-order-functions-series-find-the-first-python-developer" data-turbolinks="false" target="_blank">Coding Meetup #4 - Higher-Order Functions Series - Find the first Python developer</a></p>
<p><a href="https://www.codewars.com/kata/coding-meetup-number-5-higher-order-functions-series-prepare-the-count-of-languages" data-turbolinks="false" target="_blank">Coding Meetup #5 - Higher-Order Functions Series - Prepare the count of languages</a></p>
<p><a href="https://www.codewars.com/kata/coding-meetup-number-6-higher-order-functions-series-can-they-code-in-the-same-language" data-turbolinks="false" target="_blank">Coding Meetup #6 - Higher-Order Functions Series - Can they code in the same language?</a></p>
<p><a href="http://www.codewars.com/kata/coding-meetup-number-7-higher-order-functions-series-find-the-most-senior-developer" data-turbolinks="false" target="_blank">Coding Meetup #7 - Higher-Order Functions Series - Find the most senior developer</a></p>
<p><a href="https://www.codewars.com/kata/coding-meetup-number-8-higher-order-functions-series-will-all-continents-be-represented" data-turbolinks="false" target="_blank">Coding Meetup #8 - Higher-Order Functions Series - Will all continents be represented?</a></p>
<p><a href="https://www.codewars.com/kata/coding-meetup-number-9-higher-order-functions-series-is-the-meetup-age-diverse" data-turbolinks="false" target="_blank">Coding Meetup #9 - Higher-Order Functions Series - Is the meetup age-diverse?</a></p>
<p><a href="https://www.codewars.com/kata/coding-meetup-number-10-higher-order-functions-series-create-usernames" data-turbolinks="false" target="_blank">Coding Meetup #10 - Higher-Order Functions Series - Create usernames</a></p>
<p><a href="https://www.codewars.com/kata/coding-meetup-number-11-higher-order-functions-series-find-the-average-age" data-turbolinks="false" target="_blank">Coding Meetup #11 - Higher-Order Functions Series - Find the average age</a></p>
<p><a href="https://www.codewars.com/kata/coding-meetup-number-12-higher-order-functions-series-find-github-admins" data-turbolinks="false" target="_blank">Coding Meetup #12 - Higher-Order Functions Series - Find GitHub admins</a></p>
<p><a href="https://www.codewars.com/kata/coding-meetup-number-13-higher-order-functions-series-is-the-meetup-language-diverse" data-turbolinks="false" target="_blank">Coding Meetup #13 - Higher-Order Functions Series - Is the meetup language-diverse?</a></p>
<p><a href="https://www.codewars.com/kata/coding-meetup-number-14-higher-order-functions-series-order-the-food" data-turbolinks="false" target="_blank">Coding Meetup #14 - Higher-Order Functions Series - Order the food</a></p>
<p><a href="https://www.codewars.com/kata/coding-meetup-number-15-higher-order-functions-series-find-the-odd-names" data-turbolinks="false" target="_blank">Coding Meetup #15 - Higher-Order Functions Series - Find the odd names</a></p>
<p><a href="https://www.codewars.com/kata/coding-meetup-number-16-higher-order-functions-series-ask-for-missing-details" data-turbolinks="false" target="_blank">Coding Meetup #16 - Higher-Order Functions Series - Ask for missing details</a></p>
<p><a href="https://www.codewars.com/kata/coding-meetup-number-17-higher-order-functions-series-sort-by-programming-language" data-turbolinks="false" target="_blank">Coding Meetup #17 - Higher-Order Functions Series - Sort by programming language</a></p>
</div>

<br> <hr> <br>
Ви отримаєте масив об'єктів, що містять дані про розробників, які зареєструвалися для участі в наступній зустрічі програмістів (coding meetup), яку ви організовуєте.

Маючи такий вхідний масив:

var list1 = [
{ firstName: null, lastName: 'I.', country: 'Argentina', continent: 'Americas', age: 35, language: 'Java' },
{ firstName: 'Lukas', lastName: 'X.', country: 'Croatia', continent: 'Europe', age: 35, language: null },
{ firstName: 'Madison', lastName: 'U.', country: 'United States', continent: 'Americas', age: 32, language: 'Ruby' }
];

напишіть функцію, яка:

додає властивість `question` до кожного об'єкта у вхідному масиві, якщо розробник не надав відповідні дані (наприклад, значення `nil` / `None` / `null` або значення за замовчуванням, як у мові COBOL). Значенням властивості `question` має бути такий рядок:

Hi, could you please provide your <назва властивості>. 

і повертає лише тих розробників, у яких відсутні певні дані:

[
{ firstName: null, lastName: 'I.', country: 'Argentina', continent: 'Americas', age: 35, language: 'Java',
question: 'Hi, could you please provide your firstName.' },
{ firstName: 'Lukas', lastName: 'X.', country: 'Croatia', continent: 'Europe', age: 35, language: null,
question: 'Hi, could you please provide your language.' }
]

Примітки:

У кожному об'єкті може бути відсутнім (мати значення `nil` / `None` / `null` або значення за замовчуванням у COBOL) щонайбільше одне поле. 
Збережіть порядок елементів оригінального списку. 
Якщо немає жодного розробника з відсутніми даними, поверніть порожній масив `[]`. 
Вхідний масив завжди буде коректним і відформатованим так само, як у прикладі вище.




Це завдання (ката) є частиною серії «Coding Meetup», яка складається з низки коротких і простих завдань, розроблених для опанування використання функцій вищого порядку. У JavaScript до них належать такі методи, як: forEach, filter, map, reduce, some, every, find, findIndex. Звісно, ​​існують й інші підходи до вирішення цих задач (ката).
**Як це працює:** для кожного розробника `find` шукає ключ зі значенням `null`. Якщо такий ключ є, додається `question` з назвою цього поля, і об'єкт потрапляє в результат. Порядок зберігається, а якщо пропусків немає, повертається `[]`.

**Про тест:** у вашому `.test.js` використовується `Test.assertDeepEquals`, який є лише на Codewars. Локально під Mocha/Chai він викличе `ReferenceError`, тому замініть його на `assert.deepEqual(...)`.