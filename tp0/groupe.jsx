let gr = ["201","202","203"];
export function Groupe(){
    return <select >
        {gr.map(e=> <option value="{e}">{e}</option> )};
    </select>
}