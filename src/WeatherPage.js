import { useEffect, useState } from "react";
import axios from "axios";

function Weather() {
    const [cityValue, setCityValue] = useState("chennai");
    const [weatherDataObj, setWeatherData] = useState({});
    useEffect(() => {
        getReport();

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    const [icon, setIconCode] = useState("");
    let getBackgroundColor = (weatherCondition) => {
        switch (weatherCondition) {
            case "Clear":
                return "linear-gradient(to bottom, #fcd34d, #f97316)"; // Yellow to Orange
            case "Clouds":
                return "linear-gradient(to bottom, #9ca3af, #4b5563)"; // Light Gray to Dark Gray
            case "Rain":
            case "Drizzle":
                return "linear-gradient(to bottom, #60a5fa, #1e3a8a)"; // Light Blue to Dark Blue
            case "Snow":
                return "linear-gradient(to bottom, #e0f2fe, #bae6fd)"; // Very icy blue/white
            default:
                return "linear-gradient(to bottom, #fca5a5, #dc2626)"; // Default Red for errors/unknown
        }
    }
    let getReport = () => {
        let data = axios("https://api.openweathermap.org/data/2.5/weather?q=" + cityValue + "&appid=9877eb2e472020315672f235d88f9c5e&units=metric")
        data.then((res) => {
            setCityValue("")
            setWeatherData(res.data);
            console.log(weatherDataObj.main);
            // setDescriptionData(res.data.weather[0].description);
            // setTempData(res.data.main.temp);
            setIconCode(res.data.weather[0].icon)
            // bgGradient = getBackgroundColor(res.data.weather[0].main)
        })
            .catch((e) => window.alert("Invalid Search"));
    }
    return (
        <>
            {/* <div className="weather-dom">
        <h1 class="title">Weather Report</h1>
        <input placeholder="Enter city..." value={cityValue} onChange={(e)=> setCityValue(e.target.value)}></input>
        <button onClick={getReport}>Get Report</button>
        <div className="api-result-dom">
{
iconCode && <img src={`https://openweathermap.org/img/wn/${icon}@4x.png`}></img>
}
            <p><b>Weather: </b>{weatherData}</p>
            <p><b>Temperature: </b>{temp}</p>
            <p><b>Description: </b>{description}</p>
        </div>
    </div> */}

            <div className="main-dom" style={{ background: getBackgroundColor(icon ? weatherDataObj.weather[0].main : "") }}>
                <div className="title"><h1>Current Weather Report</h1></div>
                <header><input placeholder="Enter City Name Here..." value={cityValue} onChange={(e) => setCityValue(e.target.value)}></input>
                    <button onClick={getReport}>Get Report</button>
                </header>
                <div className="result-dom">
                    <h1 className="cityName">{icon ? weatherDataObj.name : ""}</h1>
                    <h3 className="status">{icon ? weatherDataObj.weather[0].main : ""}</h3>
                </div>
                <div className="result-dom-temp">
                    <h1>{icon ? Math.round(weatherDataObj.main.temp) : ""}°C</h1>
                    {icon && <span><img src={`https://openweathermap.org/img/wn/${icon}@4x.png`} alt="weatherImg"></img></span>}
                </div>
                <div className="footer">
                    <div className="params">
                        <p>Humidity</p>
                        <p><b>{icon ? weatherDataObj.main.humidity : ""}%</b></p>
                    </div>
                    <div className="params">
                        <p>wind</p>
                        <p><b>{icon ? weatherDataObj.wind.speed : ""}km/h</b></p>
                    </div>
                    <div className="params">
                        <p>High</p>
                        <p><b>{icon ? Math.round(weatherDataObj.main.temp_max) : ""}°C</b></p>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Weather;