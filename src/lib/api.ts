const API = "https://69b25fe7e06ef68ddd94d0c8.mockapi.io/api/notes";
export async function getNotes() {
  const res = await fetch(API);

  if(!res.ok){
    console.error("API Error:",res.status);
    return [];
  }

  const data = await res.json();
  return data;
}

export async function createNote(note:{title:string,content:string}){

  const res = await fetch(API,{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify({
      ...note,
      createdAt:new Date().toISOString()
    })
  });

  return res.json();
}

export async function updateNote(id:string,data:any){
  const res = await fetch(`${API}/${id}`,{
    method:"PUT",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify(data)
  });

  return res.json();
}

export async function deleteNote(id:string){
  await fetch(`${API}/${id}`,{
    method:"DELETE"
  });
}