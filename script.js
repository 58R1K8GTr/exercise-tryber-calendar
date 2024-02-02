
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
const body = document.querySelector('body');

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

const buttonHolidays = document.getElementById('btn-holiday');

let active = false;

function colorizeHolidays() {
  active = !active;
  const elementsLiHolidays = document.getElementsByClassName('holiday');
  for (let indexHoliday = 0; indexHoliday < elementsLiHolidays.length; indexHoliday++) {
    const elementLi = elementsLiHolidays[indexHoliday];
    if (active) {
      elementLi.style.backgroundColor = 'green';
    } else {
      elementLi.style.backgroundColor = 'rgb(238,238,238)';
    }
  }
}

buttonHolidays.addEventListener('click', colorizeHolidays);

const buttonFridays = document.getElementById('btn-friday');

let activeTextFridays = false;
let valuesElements = [];

function changeTextFridays() {
  activeTextFridays = !activeTextFridays;
  const elementsLiFridays = document.getElementsByClassName('friday');
  for (let indexFriday = 0; indexFriday < elementsLiFridays.length; indexFriday++) {
    const elementLi = elementsLiFridays[indexFriday];
    if (activeTextFridays) {
      valuesElements.push(elementLi.innerText);
      elementLi.innerText = 'Matrix';
      elementLi.style.color = 'green';
    } else {
      elementLi.innerText = valuesElements[indexFriday];
      elementLi.style.color = 'rgb(102, 102, 102)';
    }
  }
  if (!activeTextFridays) {
    valuesElements = [];
  }
}

buttonFridays.addEventListener('click', changeTextFridays);

function zoomIn(event) {
  event.target.style.fontSize = '30px';
}

function zoomOut(event) {
  event.target.style.fontSize = '20px';
}

for (let indexLi = 0; indexLi < ulDaysHTML.children.length; indexLi += 1) {
  const elementLi = ulDaysHTML.children[indexLi];
  elementLi.addEventListener('mouseover', zoomIn);
  elementLi.addEventListener('mouseleave', zoomOut);
}

const myTasks = document.querySelectorAll('.my-tasks div');

function addElementClassSelected(event) {
  const selectedClass = document.querySelector('.selected');
  if (!selectedClass) {
    event.target.classList.add('selected');
  } else {
    event.target.classList.remove('selected');
  }
}

for (let indexTask = 0; indexTask < myTasks.length; indexTask += 1 ) {
  const elementDivTask = myTasks[indexTask];
  elementDivTask.addEventListener('click', addElementClassSelected);
}

function addColorToLi(event) {
  const selected = document.querySelector('.selected');
  if (!event.target.classList.contains('colored')) {
    event.target.style.color = selected.style.backgroundColor;
    event.target.classList.add('colored');
  } else {
    event.target.style.color = 'rgb(119,119,119)';
    event.target.classList.remove('colored');
  }
}

for (let indexLi = 0; indexLi < ulDaysHTML.children.length; indexLi += 1) {
  const elementLi = ulDaysHTML.children[indexLi];
  elementLi.addEventListener('click', addColorToLi);
}

const addButton = document.querySelector('#btn-add');
const taskInput = document.querySelector('#task-input');
const ulTaskList = document.querySelector('#task-list');

function addAppointments() {
  const li = document.createElement('li');
  if (!taskInput.value) {
    alert('sem valor')
  } else {
    li.innerText = taskInput.value;
    ulTaskList.appendChild(li);
  }
}

function verifyKeyAndAddAppointments(event) {
  if (event.key === 'Enter') {
    addAppointments();
  }
}

addButton.addEventListener('click', addAppointments);
taskInput.addEventListener('keydown', verifyKeyAndAddAppointments);