function getWeather() {
    //getting data from the input
    let city = document.getElementById("city")
    showWeather(city.value)  //calling weather method


}


async function showWeather(city) {
    const url = ` https://weather-api-by-any-city.p.rapidapi.com/weather/London`;
   

    
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': '1b32c3b37fmsh869396a329e31bbp12c15djsn426915319b0e',
            'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
        }
    };

    try {
        const response = await fetch(url, options);
        if(!response){
            throw new Error("wether is  not supported")
        }
        const result = await response.json();
        getdata(result)
    } catch (error) {
        console.error(error);
    }

}
function getdata(result){
    let item=document.getElementById("main")
    item.innerHTML=
    `<p>city: ${result.name}</p>
    <p>temparature: ${result.main.temp}</p>
    `
   
document.bod
}