//COMO ES EL MISMO LINK EN TODOS VOY A HACERLE UNA FUNCIÓN:
const BASE_URL = "https://playground.4geeks.com/todo/users/ALEXA";

//METODO POST
export const createUser = async () => {
    try {
    const response = await fetch(BASE_URL, {
      method: "POST",
      body: JSON.stringify([]),
      headers: {
        "Content-Type": "application/json"
      }
    });
// comprobacion de errores
    if (!response.ok){
        throw new Error(`Error ${response.status}`); // si da error indicará por qué
    }

    const data = await response.json(); //Será true si la respuesta es exitosa
    console.log("Usuario creado", data);
    return data;
    
    } catch (error){
      console.error("Error al crear usuario:", error); // aqui coloca el error
      
    }

};


// METODO GET
export const getTasks = async () => {
    try{
    const response = await fetch(BASE_URL);
    if (!response.ok){
        throw new Error(`Error ${response.status}`); // si da error indicará por qué
    }

    const data = await response.json()
    console.log("Tareas obtenidas", data);
    // confirmar que se están obteniendo las tareas.
    return data;
    
    
    } catch (error){
      console.error("Error al obtener tareas:", error); // aqui coloca el error
      
    }

};

//METODO PUT

export const updateTasks = async (taskList) =>{
  try {

    const response = await fetch(BASE_URL, {
      method: "PUT",
      body: JSON.stringify(taskList),
      headers: {
        "Content-Type": "application/json"
      }
    });


    if (!response.ok){
        throw new Error(`Error al actualizar las tareas: ${response.status}`); // si da error indicará por qué
    }

    const data = await response.json()
    console.log("Tareas actualizadas", data);
    // confirmar que se están actualizando y editando las tareas.
    return data;

    } catch (error){
      console.error("Error en obtener tareas:", error); // aqui coloca el error
      
    }

  };

//METODO DELETE

export const deleteUser = async () =>{
  try{

    const response = await fetch(BASE_URL, {
      method: "DELETE",
      // NO LLEVA NADA PORQUE BORRA LA TAREA.
    });

    if (!response.ok){
        throw new Error(`Error al borrar el usuario: ${response.status}`); // si da error indicará por qué
    }

    const data = await response.json()
    console.log("Uusario eliminado", data);
    // confirmar que se ha borrado al usuario dueñño de tareas.
    return data;

    } catch (error){
      console.error("Error en deleteUser:", error); // aqui coloca el error
      
    }

  };
