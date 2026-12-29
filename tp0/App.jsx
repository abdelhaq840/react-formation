import {Filier} from "./filiere";
import {Groupe} from "./groupe";
import {Liste} from "./liste";
import {Titre} from "./titre";
export function App(){
    return <div className="box"><Titre/><hr /><div className="cont"> Filier :<Filier/>Groupe :<Groupe/></div><div className="tab"><Liste/></div></div>
}