function findSenior(list) {
  // 1. Створюємо масив лише з віком і знаходимо максимальний
  const maxAge = Math.max(...list.map(person => person.age));
  
  // 2. Фільтруємо список, залишаючи тільки тих, чий вік дорівнює максимальному
  return list.filter(person => person.age === maxAge);
}

module.exports = findSenior;