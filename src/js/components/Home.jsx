import { useEffect, useState } from "react"; //guia
import { createUser, getTasks, updateTasks, deleteUser } from "./APIservices";

const Home = () => {
	const URL = "https://playground.4geeks.com/todo/"
	// const USERNAME = "xXcarlos117Xx2"

	const [taskList, setTasklist] = useState([])
	const [inputValue, setInputValue] = useState("")

	async function getTask() {
		const response = await fetch(URL + "users/" + USERNAME);
		if (!response.ok) {
			createUser()
		} else {
			const data = await response.json()
			setTasklist(data.todos)
		}
	}

	async function createUser() {
		fetch(URL + "users/" + USERNAME , {
			method: "POST"
		});
		getTask()
		
	}

	async function sendTask(e) {
		e.preventDefault()
		fetch(URL + "todos/" + USERNAME, {
			method: "POST",
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify({"label": inputValue})
		})
		setInputValue("")
		getTask()
	}

	async function deleteTask(id) {
		fetch(URL + "todos/" + id, {
			method: "DELETE",
		})
		getTask()
	}

	useEffect(() => {
		getTask()
	}, [])

	return (
        // poner el glass
		<div className="container glass p-5"> 
			<form onSubmit={(e) => sendTask(e)}>
				<input className="glass p-2" type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)}/>
			</form>
			<ul>
				{taskList && taskList.map((tarea) => (
					<li>{tarea.label} - {tarea.id}<span className="btn" onClick={() => deleteTask(tarea.id)}>🗑️</span></li>
				))}
			</ul>
		</div>
	);
};

export default Home;