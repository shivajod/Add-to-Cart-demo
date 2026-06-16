let data = [
    {
        img:"./bag.png",
        head:"Bag",
        para1:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto, est!♥",
        para:"$180",
        category:"bag",
        rate:"3.1",
        
    },

    {
        img:"./tv.png",
        head:"SONY TV",
        para1:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto, est!♥",
        para:"$50",
        category:"electronics",
        rate:"4.1",
    },

    {
        img:"./bag.png",
        head:"Travel bag",
        para1:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto, est!♥",
        para:"$230",
        category:"bag",
        rate:"3.7",
    },

    {
        img:"./s.png",
        head:"shirt",
        para1:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto, est!♥",
        para:"$650",
        category:"shirt",
        rate:"4.9",
    },

    {
        img:"./bag.png",
        head:"AMERICAN bag ",
        para1:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto, est!♥",
        para:"$200",
        category:"bag",
        rate:"2.3",
    },

    {
        img:"./s.png",
        head:"jacket",
        para1:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto, est!♥",
        para:"$190",
        category:"shirt",
        rate:"1.9",

    },

]

let cart = [];


let result = document.getElementById("result")

data.map((item)=>{
    result.innerHTML += `<div class="pro">
            <img src=${item.img} alt="*">
            <h2>${item.head}</h2>
            <para1>${item.para1}</para1>
            <para>${item.para}</para>
            <p>⭐   ${item.rate}</p>
            <button onclick="addToCart('${item.head}')">
            Add to Cart
             </button>
           
        </div>`
})


function check(){

    let result = document.getElementById("result")
    let search = document.getElementById("search").value

    result.innerHTML = ''

    let add = data.filter((item)=>{
        return (item.head.toLowerCase().toUpperCase()).includes(search.toLowerCase().toUpperCase())
    })

    add.map((item)=>{
    result.innerHTML += `<div class="pro">
            <img src=${item.img} alt="*">
            <h2>${item.head}</h2>
            <para1>${item.para1}</para1>
            <para>${item.para}</para> 
            <p>⭐   ${item.rate}</p>
            <button onclick="addToCart('${item.head}')">
            Add to Cart
             </button>
           
        </div>`
    })

}

function remove(){

   document.getElementById("search").value = "";
    document.getElementById("min").value = "";
    document.getElementById("max").value = "";
    document.getElementById("Category").selectedIndex = 0;

    result.innerHTML = "";

    data.map((item)=>{
        result.innerHTML += `
        <div class="pro">
            <img src="${item.img}" alt="*">
            <h2>${item.head}</h2>
            <para1>${item.para1}</para1>
            <para>${item.para}</para>
            <p>⭐   ${item.rate}</p>
            <button onclick="addToCart('${item.head}')">
            Add to Cart
             </button>
           
        </div>`;
    });

}


//product filter(min & max)

function priceFilter(){

    let min = Number(document.getElementById("min").value) || 0;
    let max = Number(document.getElementById("max").value) || Infinity;

    result.innerHTML = '';

    let filtered = data.filter((item)=>{

        let price = Number(item.para.replace("$",""));

        return price >= min && price <= max;
    });

    filtered.map((item)=>{
        result.innerHTML += `<div class="pro">
            <img src=${item.img} alt="*">
            <h2>${item.head}</h2>
            <para1>${item.para1}</para1>
            <para>${item.para}</para>
            <p>⭐   ${item.rate}</p>
            <button onclick="addToCart('${item.head}')">
            Add to Cart
             </button>
           
        </div>`;
    });

}

//find category

function findCategory(){

    let category = document.getElementById("Category").value;

    result.innerHTML = "";

    let filtered = data.filter((item)=>{
        return item.category === category;
    });

    filtered.map((item)=>{
        result.innerHTML += `
        <div class="pro">
            <img src="${item.img}" alt="*">
            <h2>${item.head}</h2>
            <para1>${item.para1}</para1>
            <para>${item.para}</para>
            <p>⭐   ${item.rate}</p>
            <button onclick="addToCart('${item.head}')">
            Add to Cart
             </button>
            
        </div>`;
    });

}  

// rating

let range = document.getElementById("range");
let rateValue = document.getElementById("rateValue");

range.addEventListener("input", () => {
    rateValue.innerText = range.value;
});


//rate filter

function rateFilter(){

    let selectedRate = Number(document.getElementById("range").value);

    result.innerHTML = "";

    let filtered = data.filter((item)=>{
        return item.rate >= selectedRate;
    });

    filtered.map((item)=>{
        result.innerHTML += `
        <div class="pro">
            <img src="${item.img}" alt="*">
            <h2>${item.head}</h2>
            <para1>${item.para1}</para1>
            <p>${item.para}</p>
            <p>⭐   ${item.rate}</p>
            <button onclick="addToCart('${item.head}')">
            Add to Cart
             </button>
        </div>`;
    });

}



//add to cart

function addToCart(productName){

    let product = data.find((item)=>{
        return item.head === productName;
    });

    if(product){
        cart.push(product);

        alert(product.head + " Added to Cart");

        console.log(cart);
    }
}
