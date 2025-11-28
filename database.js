/*
 Simple local "database" loader. By default it fetches database.json.
 If you prefer Firebase, replace this file's contents by functions
 that read/write Firestore and Storage (see firebase.js).
*/
async function loadDB(){
  try{
    const res = await fetch('database.json');
    if(!res.ok) throw new Error('Não foi possível carregar database.json');
    const data = await res.json();
    return data;
  }catch(e){
    console.error(e);
    return {videos:[]};
  }
}
