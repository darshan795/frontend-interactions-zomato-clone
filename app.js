
const restaurants = [

{
name: "Barista Coffee",
category: "Cafe, Coffee, Fast Food",
location: "Model Town, Ludhiana",
rating: 4.2,
price: "₹900 for two",
distance: "7.5 Km",
image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93"
},

{
name: "Spice Junction",
category: "North Indian, Mughlai",
location: "Civil Lines, Ludhiana",
rating: 4.5,
price: "₹1200 for two",
distance: "3.2 Km",
image: "https://images.unsplash.com/photo-1600891964092-4316c288032e"
},

{
name: "Burger Barn",
category: "Burgers, Fast Food",
location: "Sarabha Nagar, Ludhiana",
rating: 4.0,
price: "₹700 for two",
distance: "2.8 Km",
image: "https://images.unsplash.com/photo-1550547660-d9450f859349"
},

{
name: "Pizza Planet",
category: "Pizza, Italian",
location: "Ferozepur Road, Ludhiana",
rating: 4.3,
price: "₹1000 for two",
distance: "5.1 Km",
image: "https://images.unsplash.com/photo-1594007654729-407eedc4be65"
},

{
name: "Green Leaf",
category: "Healthy Food, Salads",
location: "Model Town, Ludhiana",
rating: 4.1,
price: "₹850 for two",
distance: "4.0 Km",
image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd"
},

{
name: "Urban Tadka",
category: "North Indian, Chinese",
location: "Pakhowal Road, Ludhiana",
rating: 4.4,
price: "₹1100 for two",
distance: "6.3 Km",
image: "https://images.unsplash.com/photo-1605478906891-9c6d0c1b6d19"
},

{
name: "Coffee Stories",
category: "Cafe, Bakery",
location: "Ghumar Mandi, Ludhiana",
rating: 4.6,
price: "₹950 for two",
distance: "3.7 Km",
image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085"
},

{
name: "The Hungry Fork",
category: "Continental, Fast Food",
location: "South City, Ludhiana",
rating: 4.0,
price: "₹1050 for two",
distance: "8.2 Km",
image: "https://images.unsplash.com/photo-1555992336-03a23c7b20ee"
}]

const spinners=document.querySelector(".spinners");

let loading=true;
let animatation=()=>{
const cards=document.querySelectorAll(".card")
  cards.forEach((card)=>{
        // console.log("each card",card);
        // console.log(card.top)
        let position=card.getBoundingClientRect();
        // console.log(position.top)
        if(position.top<window.innerHeight){
            card.classList.add("show-state");
        }else{
            card.classList.remove("show-state");
        }
    

    })
}


const main=document.querySelector(".main");
// console.log(main);

let renderCards=(data)=>{
    main.innerHTML=""
    for(let i=0;i<data.length;i++){
        main.innerHTML+=`
        <div class="card">
            <div class="image">
                <img src="${data[i].image}">

            </div>
            <div class="card-footer">
                <div class="address">
                    <span><h3>${data[i].name}</h3></span>
                    <span>${data[i].category}</span>
                    <span>${data[i].location}</span>


                </div>
                <div class="cost">
                    <span><button  class="btn-rating" data-action="ratings">${data[i].rating}<i class="fa-solid fa-star"></i></button></span>
                     <span><button  class="btn-add" data-action="add">add</button></span>
                    <span>${data[i].price}</span>
                    <span>${data[i].distance}</span>

                </div>


            </div>

        </div>
        
        
        
        `
    


    }
    animatation();

}
// renderCards(restaurants);
// let loadingFlow=()=>{
//     loading=true;
//     updateUI();
//     setTimeout(()=>{
//    renderCards(restaurants);
//     loading=false;
//     updateUI()


//     },2000)
 



// }
// let updateUI=()=>{
//   if(loading){
//     spinners.classList.add("active");

//   }else{
//     spinners.classList.remove("active");

//   }

    
// }
// updateUI();
// document.addEventListener("DOMContentLoaded",()=>{
//     console.log("this is the first content after the page right");
//     loadingFlow();
      
// })


// animatation();
let searchIn=document.querySelector("#search");

let currentSearchinput="";
let currentFilterinput="";

searchIn.addEventListener("input",()=>{
    
    let input=searchIn.value.toLowerCase();
    currentSearchinput=input;
    let filtered=restaurants.filter((ele)=>{
        let result=ele.name.toLowerCase();
          if(result.includes(input)){
            return ele;
          }

    

    })
    

    // console.log( "current",currentSearchinput);
    let resultant=finalFilter(restaurants);
    if(resultant.length==0){
        let p=document.createElement("p");
        
        main.innerHTML=`<h1>No result found </h1>`
    
        
    }else{

    // renderCards(resultant);
    skeletonLoading(resultant)
    animatation();
    }


})

const filter=document.querySelector("#btn1")

const wrapper=document.querySelector(".wrapper");

let visible=true;


filter.addEventListener("click",(e)=>{
   if(!visible){
    wrapper.classList.add("active");
    visible=true;
   }else{
    wrapper.classList.remove("active");
    visible=false;

   }
   if(!(e.currentTarget==filter)){
    visible=false;
    
    wrapper.classList.remove("active");
   }

   

    

})

document.addEventListener("keydown",(e)=>{
    if(e.key=="Escape"){
        visible=false;
        wrapper.classList.remove("active");
    }
})
const filters=document.querySelector("#filters");
const button=document.querySelectorAll(".btn");
document.addEventListener("click",(e)=>{
    // console.log(e.target);
    if(!filters.contains(e.target)){
        
        visible=false;
        wrapper.classList.remove("active");
    }
 
})
const btns=document.querySelectorAll(".btn");

btns.forEach((btn)=>{

    btn.addEventListener("click",(e)=>{
        
        let value=btn.dataset.action;
        currentFilterinput=value;
        
        let filtereddata=restaurants.filter((data)=>{
        
            if(data.rating>value){
                return data;
            }


        })
    
            let resultant=finalFilter(restaurants);
             if(resultant.length==0){
        let p=document.createElement("p");
        
        main.innerHTML=`<h1>No result Found<h1>`
    
        
    }else{

    // renderCards(resultant);
    skeletonCards(resultant);
    animatation();
    }
    


        // console.log("filte",    currentFilterinput)
        })
})


    

let finalFilter=(restaurants)=>{  let result=restaurants.filter((e)=>{
        if(e.name.toLowerCase().includes(currentSearchinput) && e.rating>currentFilterinput){
            return e;
        }
    

    })
    return result;

}


// console.log("new method seeking!!1")
 
const collections=document.querySelector(".collections");
// console.log(collections); 
const collectionSection=document.querySelector(".collection-section")
// console.log(collectionSection)
let renderCollections=(data)=>{
    collectionSection.innerHTML="";
    for(let i=0;i<data.length;i++){
        collectionSection.innerHTML+=`
        <div class="card-collection">
            <img src="${data[i].image}">
            <div class="relative">
                <span>${data[i].name}</span>
                <span>24 places</span>
            </div>
            </div>
            

        </div>
        `
    }

    
}
let newone=restaurants.filter((data)=>{
    if(data.rating>4.2){
        return data;
    }


})
// renderCollections(newone);
// console.log("access the windowobject");
// console.log(window);
// console.log(window.innerHeight);
// console.log(window.innerWidth);

document.addEventListener("click",(e)=>{
    // console.log(e.clientY);

})

//animattion function that is 

window.addEventListener("scroll",(e)=>{

animatation();
  
})

let toastContainer=document.querySelector(".toast-container");
// console.log(toastContainer)

// let toast=(data)=>{
//     toastContainer.innerHTML=`
//       <div class="toast">
//         <span class="text">${data}</span>
//         <span class="cross"><i class="fa-solid fa-x"></i></span>
        

//         </div>
//     `
// }
let deletetoast=(div)=>{
    toastContainer.removeChild(div);
    // console.log("the remove container is called!!")
}
let toastCreation=(data)=>{
    let div=document.createElement("div");
     let text=document.createElement("span");
     let cross=document.createElement("span");
     text.innerText=data;
     cross.innerHTML="<i class='fa-solid fa-x'></i>"
     div.appendChild(text);
     div.appendChild(cross);
     div.classList.add("toast");    
     toastContainer.appendChild(div);
    //  console.log("main function is called")
     setTimeout(()=>{
        div.classList.add("fade-out");
     },1500);
     setTimeout(()=>{
        deletetoast(div)
     },3000);

    
}


// toast('this is the success message i want to give   ');
toastCreation("Hey  darshan welcome to the new scene")
// console.log(filter);
const cards=document.querySelectorAll(".card");
// console.log(cards);
cards.forEach((card)=>{
    // console.log(card);
    card.addEventListener("click",()=>{
        // console.log("Card was clicked!!");
        toastCreation("card was successfully selected!!");
    })
}) 
filter.addEventListener("click",()=>{
    // console.log("filter was clicked");
    toastCreation("filter was applied");
})


let skeletonCards=(data)=>{
    main.innerHTML="";
    for(let i=0;i<data.length;i++){

    
    main.innerHTML+=`
        <div class="card">
                    <div class="skeleton-image image">
                        <img src="/images/rest.jpg">

                    </div>
                    <div class="card-footer">
                        <div class="skeleton-address address">
                            <span class="text"><h3>Barista coffee</h3></span>
                            <span class="text">cafe,coffee,Fast Food</span>
                            <span class="text">Model Town ludhiana</span>


                        </div>
                        <div class=" skeleton-cost cost">
                            <span class="text"><button class="skeleton-button">4<i class="fa-solid fa-star"></i></button></span>
                            <span class="text"><button class="skeleton-button">4<i class="fa-solid fa-star"></i></button></span>
                            <span class="text">$900 for two</span>
                            <span class="text">7.5 Km</span>

                        </div>


                    </div>

                </div>

    `

    }
    

}
let skeletonCollection=(data)=>{
    collectionSection.innerHTML="";
    for(let i=0;i<data.length;i++){
        collectionSection.innerHTML+=`
           <div class=" skeleton-image card-collection">
                    <img src="/images/rest.jpg">
                    <div class=" skeleton-text relative">
                        <span>North indian delicates</span>
                        <span>24 places</span>
                    </div>
                    </div> 
        
        
        `
    }


}
// skeletonCollection(newone);
// skeletonCards(restaurants); 
//that is it motherfikcer

// let skeletonLoader=true;

// let skeletonLoading=()=>{
//     if(skeletonLoader){
//         skeletonCards(restaurants);
//         skeletonCollection(newone);
    
//         setTimeout(()=>{
//             skeletonLoader=false;
//             renderCards(restaurants);
//             renderCollections(newone);
            
//         },3000);

//     }else{
//         renderCards(restaurants);
//         renderCollections(newone);
//     }



// }

// //implementing the skeleton loader  instead of the spinner



// document.addEventListener("DOMContentLoaded",()=>{
//     skeletonLoading();
// })
// let skeletonLoader=true;

// let skeletonLoading=()=>{
//     if(skeletonLoader){
//         skeletonCards(restaurants);
//         skeletonCollection(newone);
//         setTimeout(()=>{
//             skeletonLoader=false;
//             skeletonLoading();
//         },3000);

//     }else{
//         renderCards(restaurants);
//         renderCollections(newone);

//     }
// }   

//updated version of the skeleton loading
let skeletonLoading=(data)=>{
    // if(skeletonLoader){
        skeletonCards(data);
        skeletonCollection(newone);
        setTimeout(()=>{
            // skeletonLoader=false;
            // skeletonLoading(data);
            renderCards(data);
        renderCollections(newone);

        },1000);

    // }else{
        // renderCards(data);
        // renderCollections(newone);

    // }
} 
document.addEventListener("DOMContentLoaded",()=>{
    skeletonLoading(restaurants);
    
})

console.log(cards);
console.log(main);
main.addEventListener("click",(event)=>{

   
    console.log(event.target);
    if( event.target.closest("[data-action='add']")){
        
       let btn1= event.target.closest("[data-action='add']")
       if(btn1.classList.contains("loading")){
            // btn1.classList.remove("loading");
            return;

       }else{
        btn1.classList.add("loading");
        btn1.innerText='....';
        setTimeout(()=>{
            btn1.innerText="ADDED";
            setTimeout(()=>{
                btn1.innerText="ADD";
                btn1.classList.remove("loading");
            },3000)

        },3000);
        
       }
    
       
    

    }

})