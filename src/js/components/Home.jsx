const Home = () => {
	const [inputValue, setInputValue] = useState("");
	const [todos, setTodos] = useState([]);

	const url = "https://playground.4geeks.com/todo";
	const user = "AlexaExe";

	// 👇 useEffect va aquí, dentro del componente
	useEffect(() => {
		const getTodos = async () => {
			try {
				const response = await fetch(`${url}/users/${user}`);
				if (!response.ok) {
					console.error("Error al obtener tareas");
					return;
				}
				const data = await response.json();
				setTodos(data.todos);
				console.log(data.todos);
			} catch (error) {
				console.error("Error de conexión:", error);
			}
		};

		getTodos();
	}, []);

	return (

		<>

			<div className="container-fluid text-center bg-success-subtle text-success-emphasis" style={{ marginTop: "0px", paddingTop: "10px" }}>

				{/* TO DO */}
				<div className="container text-center bg-light bg-opacity-50 text-success-emphasis border border-success-subtle shadow-lg" style={{ padding: "0px", height: "600px", width: "600px", position: "relative", top: "-100px" }}>
					<h1><i className="fa-solid fa-list"></i> <strong>To do</strong></h1>
					{/* <input
					type="text"
					className="inputs"
					value={inputValue}
					onChange={(e) => setInputValue(e.target.value)}
					onKeyDown={(e) => {
						if (e.key === "Enter") { //uso en onKey con enter, para que presionando enter
							// se añada mi addToDo,
							 //pendiente ver que se añade
						}
					}}
				/> */}

					{/* <button onClick={addToDo}>añadir</button> */}
					{/* Lista de tareas */}
					<div className="container text-center">
						{todos.length === 0 ? (
							<p>
								<br /> No hay tareas pendientes 😴
							</p>
						) : (
							<ul>
								{todos.map((todo, index) => (
									<li key={index}>
										{todo.label} {/* 💌 Aquí mostramos el texto de la tarea */}
									</li>
								))}
							</ul>
						)}
					</div>
				</div>
			</div>
		</>
	);
};