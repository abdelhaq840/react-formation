let fl = ["DEV","GESTION","ID"];
export function Filier(){
    return <select >
        {fl.map(e=> <option value="{e}">{e}</option> )};
    </select>
}