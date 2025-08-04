import { Link } from "react-router-dom"
import "./Home.css"
import { useState, useEffect } from 'react'

const Home = () => {
    const [foods, setFoods] = useState(null)

    async function getFoods() {
        const response = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?f=a")
        const data = await response.json()
        console.log(data.meals);
        setFoods(data.meals)
    }
    useEffect(() => {
        getFoods()
    }, [])

    if (foods === null) {
        return (
            <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
            </div>
        )
    }

    return (
        <div>
            <div className='d-flex gap-3 flex-wrap'>
                {foods.map((item) => {
                    return (<div class="card" style={{ width: "280px" }}>
                        <img src={item.strMealThumb} class="card-img-top" alt="..." />
                        <div class="card-body">
                            <h5 class="card-title">{item.strMeal}</h5>
                            <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                            <Link to={`/detail/${item.idMeal}`} class="btn btn-primary">Go somewhere</Link>

                        </div>
                    </div>)
                })}
            </div>
        </div>
    )
}

export default Home