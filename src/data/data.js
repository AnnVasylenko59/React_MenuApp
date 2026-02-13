import espressoImg from '../assets/espresso.png';
import croissantImg from '../assets/croissant.png';
import saladImg from '../assets/salad.png';
import cappuccinoImg from '../assets/cappuccino.png';
import breakfastImg from '../assets/breakfast.png';
import pastaImg from '../assets/pasta.png';

export const menuData = [
    { id: 1, title: "Еспресо", category: "Напої", price: 40, desc: "Класична чорна кава з густою пінкою.", img: espressoImg },
    { id: 2, title: "Круасан з лососем", category: "Сніданки", price: 125, desc: "Свіжа випічка з філе лосося та крем-сиром.", img: croissantImg },
    { id: 3, title: "Грецький салат", category: "Обіди", price: 110, desc: "Свіжі овочі, оливки та сир фета з олією.", img: saladImg },
    { id: 4, title: "Капучино", category: "Напої", price: 55, desc: "Ніжна кава з великою кількістю молочної піни.", img: cappuccinoImg },
    { id: 5, title: "Англійський сніданок", category: "Сніданки", price: 180, desc: "Яєчня, бекон, квасоля та тости.", img: breakfastImg },
    { id: 6, title: "Паста Карбонара", category: "Обіди", price: 165, desc: "Класична паста з беконом та вершковим соусом.", img: pastaImg }
];