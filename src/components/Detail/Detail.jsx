import { useParams } from "react-router-dom"
import "./Detail.css"
import { useState, useEffect } from "react"

// useParams 
// react-router-dom
const Detail = () => {

    const [food, setFood] = useState(null)

    const {id} = useParams()

    async function getFood() {
        const response = await fetch("https://www.themealdb.com/api/json/v1/1/lookup.php?i="+id)
        const data = await response.json()
        console.log(data.meals);
        setFood(data.meals)
    }
    useEffect(() => {
        getFood()
    }, [])

    if (food === null) {
        return (
            <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
            </div>
        )
    }

    return (
        <div>
            <h2>test</h2>
            <img src={food[0].strMealThumb} alt="" />
        </div>
    )
}

export default Detail