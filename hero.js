let totalCount = document.getElementById("total-count");
let InteviewCount = document.getElementById("interview-Count")
let Reajecrcount = document.getElementById("Reaject-count")
let InteviewArry = [];
let RejectArray = [];
let countViewDispy = document.getElementById("current-view-count");
let totaljobscount = document.getElementById("total-jobs-count")
let stastus = "All"


let olength = document.getElementById("oll-length");
 


let allselaction = () => {
   let totaljobs = olength.children.length;
    totalCount.innerText = totaljobs;
    InteviewCount.innerText = InteviewArry.length
    Reajecrcount.innerText = RejectArray.length
    totaljobscount.innerText = totaljobs;
    if(stastus === "All"){
      countViewDispy.innerText = totaljobs;
    }else if(stastus === "interview"){
      countViewDispy.innerText = InteviewArry.length;    
    }else if(stastus === "Rejected"){
      countViewDispy.innerText = RejectArray.length;
    }
}


let allbutton = document.getElementById("All")
let inteviewbutton = document.getElementById("interview")
let rejectbutton = document.getElementById("Rejected")
let AllButton = (id) => {
      stastus = id;
     allbutton.classList.remove("bg-blue-600","text-white")
     inteviewbutton.classList.remove("bg-blue-600","text-white")
     rejectbutton.classList.remove("bg-blue-600","text-white")


     allbutton.classList.add("bg-gray-300","text-black")
     inteviewbutton.classList.add("bg-gray-300","text-black")
     rejectbutton.classList.add("bg-gray-300","text-black")

     const selcted = document.getElementById(id);
    
     selcted.classList.remove("bg-gray-300","text-black")
     selcted.classList.add("bg-blue-600","text-white")


     if(id == 'interview'){
       olength.classList.add("hidden");
       filtersection.classList.remove("hidden")
       interviewlist();
      }
      else if(id == "All"){
            olength.classList.remove("hidden");
            filtersection.classList.add("hidden")
      }else if(id == "Rejected"){
       olength.classList.add("hidden");
       filtersection.classList.remove("hidden")
        interviewlis();
      }
      allselaction();
}
// AllButton();

let mainContant = document.getElementById('main');
// console.log(mainContant);
  mainContant.addEventListener("click",(event) => {

   console.log(event.target.classList.contains("btn-2")); 
  if(event.target.classList.contains("btn-2")){
   const parentNode = event.target.parentNode.parentNode;
   const cardtitle = parentNode.querySelector(".text-contant").innerText
   const text1 = parentNode.querySelector(".text-1").innerText
   const text2 = parentNode.querySelector(".text-2").innerText
   const text3 = parentNode.querySelector(".text-3").innerText
   const btn1 = parentNode.querySelector(".btn-1").innerText
   const btn2 = parentNode.querySelector(".btn-2").innerText
   const btn3 = parentNode.querySelector(".btn-3").innerText
    parentNode.querySelector(".btn-1").innerText = 'INTERVIEW'

   let mainNote = {
    cardtitle,
    text1,
    text2,
    text3,
    btn1:"INTERVIEW",
    btn2,
    btn3
   }
 

 const interviewexit = InteviewArry.find(item => item.cardtitle == mainNote.cardtitle)
 

 if(!interviewexit){
    InteviewArry.push(mainNote)
 }
 allselaction()
 
  interviewlist()
  } else  if(event.target.classList.contains("btn-3")){
   const parentNode = event.target.parentNode.parentNode;
   const cardtitle = parentNode.querySelector(".text-contant").innerText
   const text1 = parentNode.querySelector(".text-1").innerText
   const text2 = parentNode.querySelector(".text-2").innerText
   const text3 = parentNode.querySelector(".text-3").innerText
   const btn1 = parentNode.querySelector(".btn-1").innerText
   const btn2 = parentNode.querySelector(".btn-2").innerText
   const btn3 = parentNode.querySelector(".btn-3").innerText
    parentNode.querySelector(".btn-1").innerText = 'REJECTED'

   let mainNote = {
    cardtitle,
    text1,
    text2,
    text3,
    btn1:"REJECTED",
    btn2,
    btn3
   }
 

 const interviewexit = RejectArray.find(item => item.cardtitle == mainNote.cardtitle)
 

 if(!interviewexit){
    RejectArray.push(mainNote)
 }

 InteviewArry = InteviewArry.filter(item => item.cardtitle != mainNote.cardtitle)
 if( stastus == 'Rejected'){
   interviewlis() 
 }

 allselaction()
  
 
 
  }else if(event.target.closest(".btn-delet")){
   const cardremove = event.target.closest("main");
   if(cardremove){
      cardremove.remove();
      allselaction();
   }
  }
 })

 const filtersection = document.getElementById("filter-section")

 let interviewlist = () => {
   
    filtersection.classList.remove("hidden");
    filtersection.innerHTML = ""; 
 
    if (InteviewArry.length === 0) {
      
        let emptyDiv = document.createElement("div");
        emptyDiv.className = "flex flex-col items-center justify-center w-full py-20";
        emptyDiv.innerHTML = `
            <img src="folder/jobs.png" 
                 alt="Empty" 
                 style="width: 200px; height: auto; display: block; margin: 0 auto;">
            <h2 style="text-align: center; color: gray; font-size: 20px; margin-top: 20px;">No Interview Jobs Found!</h2>
        `;
        filtersection.appendChild(emptyDiv);
    }else{
 
    for(let inter of InteviewArry){
      //   console.log(inter)
        let div = document.createElement("div");
        div.className = 'card m-auto  bg-base-100 card-xl shadow-sm my-[30px]'
        div.innerHTML = `

         <div class="card-body">
        
    <h2 class="text-contant">${inter.cardtitle}</h2>
    <p id="ghjj" class="text-1">${inter.text1}</p>
    <p class="text-2">${inter.text2}</p>
     <button class="btn-1 btn w-[150px] h-[60px]">${inter.btn1}</button>
    <p class="text-3">${inter.text3}</p>
    
    <div>
             <button  id="cards" class="btn-2 btn w-[150px] h-[60px] text-[green] border-2 border-[green]">INTERVIEW</button>
             
             <button class="btn-3 btn w-[150px] h-[60px] text-[tomato] border-2 border-[tomato]">REJECTED</button>
    </div>

    </div>
        `;
     filtersection.appendChild(div);

    }
 }
}


 let interviewlis = () => {
      filtersection.classList.remove("hidden");
    filtersection.innerHTML = ""; 
 
    if (InteviewArry.length === 0) {
      
        let emptyDiv = document.createElement("div");
        emptyDiv.className = "flex flex-col items-center justify-center w-full py-20";
        emptyDiv.innerHTML = `
            <img src="folder/jobs.png" 
                 alt="Empty" 
                 style="width: 200px; height: auto; display: block; margin: 0 auto;">
            <h2 style="text-align: center; color: gray; font-size: 20px; margin-top: 20px;">No Interview Jobs Found!</h2>
        `;
        filtersection.appendChild(emptyDiv);
    }else{
 
    for(let reject of RejectArray){
        console.log(reject)
        let div = document.createElement("div");
        div.className = 'card m-auto  bg-base-100 card-xl shadow-sm my-[30px]'
        div.innerHTML = `
         <div class="card-body">
    <h2 class="text-contant">${reject.cardtitle}</h2>
    <p id="ghjj" class="text-1">${reject.text1}</p>
    <p class="text-2">${reject.text2}</p>
     <button class="btn-1 btn w-[150px] h-[60px]">${reject.btn1}</button>
    <p class="text-3">${reject.text3}</p>
     <div>
             <button  id="cards" class="btn-2 btn w-[150px] h-[60px] text-[green] border-2 border-[green]">INTERVIEW</button>
             
             <button class="btn-3 btn w-[150px] h-[60px] text-[tomato] border-2 border-[tomato]">REJECTED</button>
    </div>

    </div>
        `;
     filtersection.appendChild(div);

    }
 }

 }
