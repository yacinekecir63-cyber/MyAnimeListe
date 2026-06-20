const input = document.getElementById("input");
input.addEventListener("keydown", (e)=>{
    if(e.key == "Enter"){
        button.click();
    }
})

async function getAnimeData(name) {
    const response = await fetch(`https://api.jikan.moe/v4/anime?q=${name}&limit=25`);
    if(!response.ok){
        throw new Error("Couldn't fetch data");
    }
    else{
        const data = await response.json();
        console.log(data);
        return data.data;
    }
}

const button = document.getElementById("button");
const div = document.querySelector(`.container`);

button.addEventListener("click", async ()=>{

    div.innerHTML= ``;

    
    if(input.value){

        try{
            const data = await getAnimeData(input.value);
            data.forEach(anime => {
                const {title,images,episodes,score,type,year,duration,synopsis} = anime;
                const image = images.jpg.image_url;
                const animeDiv = document.createElement("div");
                animeDiv.classList.add("anime");
                const img = document.createElement("img");
                img.src = image;
                animeDiv.appendChild(img);
        
                const p = document.createElement("p");
                p.textContent = title;
                animeDiv.appendChild(p);
                
                div.appendChild(animeDiv);
                
                animeDiv.addEventListener("click", ()=>{
                    const information = document.createElement("div");
                    information.classList.add("information");
                    const newImg = document.createElement("img");
                    newImg.src = images.jpg.large_image_url;
                    information.appendChild(newImg);
                    const details = document.createElement("div");
    
                    const h1 = document.createElement("h1");
                    h1.textContent = title;
                    details.appendChild(h1);
    
                    if(score!=null){
                        const scoreP = document.createElement("p");
                        scoreP.textContent = `${score}/10 ⭐`;
                        scoreP.style.fontWeight ='bold';
                        scoreP.style.fontSize = '24px';
                        details.appendChild(scoreP);
                    }
    
                    
                    const typeYearDiv = document.createElement("div");
                    typeYearDiv.classList.add("typeYear");
                    const typeP = document.createElement("p");
                    typeP.textContent = `Type : ${type}`;
    
                    typeYearDiv.appendChild(typeP);
    
                    if(year!=null){
                        const yearP = document.createElement("p");
                        yearP.textContent = year;
                        typeYearDiv.appendChild(yearP);
                    }
    
    
                    details.appendChild(typeYearDiv);
                    
                    const epDurationDiv = document.createElement("div");
                    epDurationDiv.classList.add("epDuration");
    
                    if(episodes != null){
                        const epP = document.createElement("p");
                        epP.textContent = `Episodes : ${episodes}`;
                        epDurationDiv.appendChild(epP);
                    }
    
    
                    if(duration != null){
                        const durationP = document.createElement("p");
                        durationP.textContent = duration;
                        epDurationDiv.appendChild(durationP);
                    }
    
                    details.appendChild(epDurationDiv);
    
                    const storyP = document.createElement("p");
                    storyP.textContent = synopsis;
                    storyP.style.fontWeight = 'bold';
                    storyP.style.fontSize = '18px';
                    storyP.style.padding = '10px';
    
                    details.appendChild(storyP);
    
    
                    information.appendChild(details);
                    document.body.appendChild(information);
    
                    information.addEventListener("click", (e)=>{
                        if(e.target === information){
                            information.remove();
                        }
                    })
                })
            });
            input.value = '';

        }
        catch(error){
            displayError(error);
        }

    }
    
});

function displayError(error){
    div.innerHTML= `<p style='text-align ; center; font-size : 24px ; font-weight : bold;margin: 20px auto; font-family:Chelsea Market;'>Oops ... ${error.message}</p>`;
}