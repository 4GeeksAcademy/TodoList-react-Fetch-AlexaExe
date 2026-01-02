import React, { useEffect, useState } from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component
const Home = () => {

const [todos, setTodos] = useState([])
 

	


const url = "https://playground.4geeks.com/todo"
const user = "AlexaExe"

const getTodos = async () => {
    const response = await fetch(`${url}/users/${user}`)
    if (!response.ok) {
        console.log("error al obtener el usuario");
        return
    }

    const data = await response.json()
	setTodos(data.todos)
	console.log(todos);
	
	

}
	useEffect( () => {
		getTodos();
		
	},[todos])

	
	
	return (
		<div className="text-center">
          

			
		</div>
	);
};

export default Home;