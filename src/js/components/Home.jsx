import { useEffect, useState } from "react"; //guia
import { createUser, getTasks, updateTasks, deleteUser } from "./APIservices";

const Home = () => {

	const [tasks, setTasks] = useState([]); //relacionado con mis variables que cree en APiserv.
	const [inputValue, setInputValue] = useState("");


//crear al usuario y cargar tareas...

	useEffect(() => {
		createUser();
		loadTasks();
	}, []);

	const loadTasks = async () => {
		const data = await getTasks();
		if (data && data.todos){
			setTasks(data.todos);
		}
		console.log(data);
		
	};

//agregar una nueva tarea...

	const handleSubmit = async(e) =>{
		e.preventDefault();
		if(inputValue ==="") return;
		
		
		const newTask = { label: inputValue, done: false};
		const updatedTasks= [...tasks, newTask];
	
		await updateTasks(updatedTasks);
		setTasks (updatedTasks);
		setInputValue("");
	};

//Eliminar tareas
	
	const handleDelete = async (index) => {
		//con esta funcion dejamos las tareas cuya posición sea diferente al indice que
		//se quiere borrar
		//const filteredTasks = tasks.filter((tarea, posicion) => posicion !== index);
		const filteredTasks = tasks.filter((_, i) => i !== index);
		await updateTasks(filteredTasks); //vuelvo a llamar a la función que cree y le paso lo filtrado... para actualizarlas
		setTasks(filteredTasks);
	}

//Eliminar todas las tareas

	const handleDeleteAll = async () => {
		await deleteUser();
		await createUser();
		setTasks([]);
	};

//parte de conexión y visual 	
	return (
        // poner el glass
		<div className="container glass p-5">
			<h1 className="text-center"> To do list 🐱</h1>
			<form onSubmit={handleSubmit} className="d-flex my-3">
				<input 
				className="glass p-2" 
				type="text" 
				value={inputValue} 
				onChange={(e) => setInputValue(e.target.value)}
				placeholder="Escribe una tarea"
				/>
			<button className="btn btn-success" type="submit"> Agregar </button>	
			</form>

			<ul className="list-group">
				{tasks.map((task, index) => (
					<li 
					key={index}
					className="list-group-item d-flex justify-content-between">
					{task.label}
					<button className="tn btn-outline-danger"onClick={() => handleDelete(index)}>
						❌
						</button>
					</li>
				))}
			</ul>

				<button className="btn btn-outline-danger mt-3 w-100" onClick={handleDeleteAll}>
				Eliminar todas las tareas
				</button>
		</div>
	);
};

export default Home;