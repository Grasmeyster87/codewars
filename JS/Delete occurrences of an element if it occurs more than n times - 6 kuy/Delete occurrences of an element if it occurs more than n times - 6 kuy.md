Enough is enough!

Alice and Bob were on a holiday. Both of them took many pictures of the places they've been, and now they want to show Charlie their entire collection. However, Charlie doesn't like these sessions, since the motif usually repeats. He isn't fond of seeing the Eiffel tower 40 times.
He tells them that he will only sit for the session if they show the same motif at most N times. Luckily, Alice and Bob are able to encode the motif as a number. Can you help them to remove numbers such that their list contains each number only up to N times, without changing the order?
Task

Given a list and a number, create a new list that contains each number of list at most N times, without reordering.
For example if the input number is 2, and the input list is [1,2,3,1,2,1,2,3], you take [1,2,3,1,2], drop the next [1,2] since this would lead to 1 and 2 being in the result 3 times, and then take 3, which leads to [1,2,3,1,2,3].
With list [20,37,20,21] and number 1, the result would be [20,37,21]. 

Досить вже!

Еліс і Боб були у відпустці. Вони зробили багато фотографій місць, де побували, і тепер хочуть показати Чарлі всю свою колекцію. Однак Чарлі не в захваті від таких переглядів, оскільки сюжети часто повторюються. Йому зовсім не хочеться бачити Ейфелеву вежу 40 разів.
Він ставить умову: погодиться на перегляд лише за умови, що кожен окремий сюжет зустрічатиметься в показі не більше ніж N разів. На щастя, Еліс і Боб можуть представити кожен сюжет у вигляді числа. Допоможіть їм видалити зайві числа так, щоб кожне число зустрічалося в списку не більше N разів, не змінюючи при цьому початкового порядку елементів.
Завдання

Маючи список і число N, створіть новий список, у якому кожне число з початкового списку зустрічається не більше N разів, зберігаючи при цьому вихідний порядок елементів.
Наприклад, якщо задано число 2, а вхідний список — [1, 2, 3, 1, 2, 1, 2, 3], то ви берете [1, 2, 3, 1, 2], пропускаєте наступні [1, 2] (оскільки інакше числа 1 і 2 зустрілися б у результаті 3 рази), а потім додаєте 3 — у підсумку отримуєте [1, 2, 3, 1, 2, 3].
Для списку [20, 37, 20, 21] і числа 1 результатом буде [20, 37, 21].