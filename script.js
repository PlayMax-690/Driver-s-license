const listUl = document.getElementById('listPeople');
const name = document.getElementById('name');
const lastName= document.getElementById('lastName');
const categoryA = document.getElementById('A');
const categoryB = document.getElementById('B');
const categoryC = document.getElementById('C');
const buttonEnter = document.getElementById('buttonEnter');
let list = [];
class People{
    constructor(name, lastName, categoryA, categoryB, categoryC){
        this.name = name;
        this.lastName = lastName;
        this.categoryA = categoryA;
        this.categoryB = categoryB;
        this.categoryC = categoryC;
    }
    render(){
        if (this.name == '' || this.lastName ==''){
            alert('Error')
        }else{
            const newElement = document.createElement('li');
            const buttonDelete = document.createElement('button')
            buttonDelete.textContent = 'delete';
            newElement.textContent = 'Name: ' + this.name + '; Last name: ' + this.lastName+'; Category A: ' + this.categoryA + '; Categoru B: ' + this.categoryB + '; Category C: ' + this.categoryC + '.';
            listUl.appendChild(newElement);
            listUl.appendChild(buttonDelete);
            buttonDelete.addEventListener('click', () => {
            newElement.remove();
            buttonDelete.remove();
            })
        }
    }
}
function addPeople(){
    const newName = name.value;
    const newLastName = lastName.value;
    const newCategoryA= categoryA.checked;
    const newCategoryB = categoryB.checked;
    const newCategoryC = categoryC.checked;
    let newPeople = new People(newName,newLastName,newCategoryA,newCategoryB,newCategoryC);
    newPeople.render();
    list.push(newPeople);
    name.value = '';
    lastName.value = '';
    console.log(list);
}
buttonEnter.addEventListener('click', addPeople)