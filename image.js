const form=document.querySelector('form');
const container=document.querySelector('.container');
const accesskey='bB0nhkAa1YerG22spQiEMcdVSIoByZDXjzDTM-k551I';
const search=document.querySelector('.search');
const fetchimage= async (query)=>{      //function to fetch image from api
container.innerHTML='';
    const url= `https://api.unsplash.com/search/photos?query=${query}&per_page=28&client_id=${accesskey}`;;
    const response= await fetch(url);
    const data=await response.json();
    
    data.results.forEach(photo =>{
        const imageelement=document.createElement('div');
        imageelement.innerHTML=`<img src="${photo.urls.regular}" />`;
        container.appendChild(imageelement);

});
}

form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const inputtext=search.value.trim();    //trim-to remoove trsiling and leading spaces
    if(inputtext!=''){
       fetchimage(inputtext);
    }

    else{
        container.innerHTML=`<h2>please enter a valid search</h2>`;
    }


});