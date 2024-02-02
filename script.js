
const createDaysOfTheWeek = () => {
  const weekDays = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado']
  const weekDaysList = document.querySelector('.week-days');

  for (let index = 0; index < weekDays.length; index += 1) {
    const days = weekDays[index];
    const dayListItem = document.createElement('li');
    dayListItem.innerHTML = days;

    weekDaysList.appendChild(dayListItem);
  };
}

createDaysOfTheWeek();

const decemberDaysList = [29, 30, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31];

// Escreva seu código abaixo.

const ulDaysHTML = document.getElementById('days');

function addDays() {
  for (let indexDay = 0; indexDay < decemberDaysList.length; indexDay += 1) {
    const day = decemberDaysList[indexDay];
    const elementLi = document.createElement('li');
    elementLi.classList.add('day');
    if (day === 24 || day === 25 || day == 31) {
      elementLi.classList.add('holiday');
    }
    if (day === 4 || day === 11 || day === 18 || day === 25){
      elementLi.classList.add('friday');
    }
    elementLi.innerText = day;
    ulDaysHTML.appendChild(elementLi);
  }
}

addDays();