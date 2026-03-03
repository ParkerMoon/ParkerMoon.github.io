class Dropdown {
    constructor(container){
        this.container = container;
        this.trigger = container.querySelector('.trigger');
        this.content = container.querySelector('.content')
    }
    init(){
        this.trigger.addEventListener('click', () =>{
            this.trigger.classList.toggle('active');
            this.content.classList.toggle('active');
        })
    }
}

//create dropdowns
const dropdown = document.querySelectorAll('.dropdown');

dropdown.forEach(dropdown => {
    const instance = new Dropdown(dropdown);
    instance.init();
})