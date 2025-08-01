import {useState,useEffect} from 'react'
import axios from 'axios';
import styles from './CitySelector.module.css'

const CitySelector = () => {
    const [countries, setCountries] = useState([]);
    const [states,setStates]=useState([]);
    const [cities,setCities]=useState([]);
    const [selectCountry,setSelectCountry]=useState('');
    const [selecteState,setSelectState]=useState('');
    const [selectCity,setSelectCity]=useState('');

    const getData=async(url,setter)=>{
        try {
            const res=await axios.get(url);
            setter(res.data);
        } catch (error) {
            console.error(error)
        }
    }
    useEffect(()=>{
        getData('https://crio-location-selector.onrender.com/countries',setCountries);
    },[]);

    useEffect(()=>{
        if(selectCountry){
            getData(`https://crio-location-selector.onrender.com/country=${selectCountry}/states`,setStates);
            setSelectState('');
            setCities([]);
            setSelectCity('');
        }
    },[selectCountry])
    useEffect(()=>{
        if(selectCountry&&selecteState){
            getData(`https://crio-location-selector.onrender.com/country=${selectCountry}/state=${selecteState}/cities`,setCities)
            setSelectCity('');
        }
    },[selectCountry,selecteState])
  return (
    <div className={styles.container}>
        <h1>Select Location</h1>
        <select className={styles.countryDropdown} name="country" value={selectCountry} onChange={(e)=>setSelectCountry(e.target.value)}>
            <option value="" disabled>Select Country</option>
            {countries.map(country=>(
                <option key={country} value={country}>{country}</option>
            ))}
        </select>
        <select className={styles.stateDropdown} name='state' value={selecteState} onChange={(e)=>setSelectState(e.target.value)} disabled={!selectCountry}>
            <option value="" disabled>Select State</option>
            {states.map(state=>(
                <option key={state} value={state}>{state}</option>
            ))}
        </select>
        <select className={styles.cityDropdown} name="cities" value={selectCity} disabled={!selecteState} onChange={(e)=>setSelectCity(e.target.value)}>
            <option value="" disabled>Select city</option>
            {cities.map(city=>(
                <option key={city} value={city}>{city}</option>
            ))}
        </select>
        {selectCity&&(
            <h2 className={styles.result}>You selected <span className={styles.city}>{selectCity}</span>, 
            <span className={styles.change}>{" "}
            {selecteState}, {selectCountry}
            </span>
            </h2>
        )}
    </div>
  )
}

export default CitySelector