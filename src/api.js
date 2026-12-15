export const serverMode = import.meta.env.VITE_SERVER_MODE === 'true';
export async function api(path, options={}){const response=await fetch(`/api${path}`,{credentials:'same-origin',...options,headers:{'Content-Type':'application/json',...options.headers}});let json;try{json=await response.json()}catch{throw Error('Server returned an invalid response.')}if(!response.ok){const error=Error(json.error||'Request failed.');error.status=response.status;throw error;}return json;}
export const post=(path,body)=>api(path,{method:'POST',body:JSON.stringify(body)});
