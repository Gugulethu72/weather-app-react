import wind_icon from '../assets/wind.png'
import humidity_icon from '../assets/humidity.png'


const WeatherInfo = ({ data }) => {
  return (
    <>
      <img src={data.icon} alt="" className="weather-icon"/>
      <p className="temperature">{data.temperature}&deg;C</p>
      <p className="location">{data.location}</p>

      <div className="weather-data">
        <div className="col">
          <img src={humidity_icon} alt="" />
          <div>
            <p>{data.humidity}%</p>
            <span>Humidity</span>
          </div>
        </div>

        <div className="col">
        <img src={wind_icon} alt="" />
        <div>
          <p>{data.windspeed} Km/h</p>
          <span>Wind Speed</span>
        </div>
      </div>
      </div>

      
    </>
  )
}

export default WeatherInfo

