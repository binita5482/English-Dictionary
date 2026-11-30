
const input = document.getElementById("input-text")
const infoText = document.getElementById("info-text")
const meaningContainer = document.getElementById("meaning-container")
const theWord = document.getElementById("word")
const meaning = document.getElementById("meaning")
const audio = document.getElementById("audio")

// get api 
async function getApi(word){
    try{
        infoText.style.display = "block";
        

        infoText.innerHTML = `searching the meaning of "${word}"`;

        const url =`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`; 
        const result = await fetch(url).then((res) =>
            res.json()); 

        infoText.style.display = "none";
        meaningContainer.style.display = "block";
        theWord.innerText = result[0].word;
        meaning.innerText = result[0].meanings[0].definitions[0].definition;

    }   catch (error) {
        console.error();
    }
     
        
};

input.addEventListener("keyup", (e)=>{
    if(e.target.value && e.key === "Enter"){
        getApi(e.target.value)
    }
})