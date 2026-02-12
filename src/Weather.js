import React, { useEffect, useState } from "react";

const Weather = () => {
  const [city, setCity] = useState(null);
  const [search, setSearch] = useState("Mohali");

  useEffect(() => {
    const fetchApi = async () => {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${search}&units=metric&appid=f345bb5c61081f4e4f7dd09976e5e155`;
      const response = await fetch(url);

      const resJson = await response.json();
      //  console.log(resJson);
      setCity(resJson.main);
    };
    fetchApi();
  }, [search]);

  return (
    <>
      <div className="box">
        <div className="inputdata">
          <h2>
            Enter Your City
            <i className="fa-solid fa-location-dot"></i>
          </h2>

          <input
            type="search"
            value={search}
            className="inputfield"
            onChange={(event) => {
              setSearch(event.target.value);
            }}
          />
        </div>
        {!city ? (
          <p> No Data Found</p>
        ) : (
          <>
            <div className="info">
              <h2 className="location">
                <i className="fa-solid fa-street-view"></i>
                {search}
              </h2>
              <h2 className="temp">{city.temp}°C</h2>
              <h3 className="tempmin-max">
                Min :{city.temp_min}°C / Max : {city.temp_max}°C
              </h3>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default Weather;
