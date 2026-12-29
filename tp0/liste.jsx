let etu = [{nom:"elfilali",prenom:"meriem",note:20},{nom:"abdelhaq",prenom:"bakadir",note:20},{nom:"erreggui",prenom:"haytem",note:20}];
export function Liste(){
    return <table border="1">
        <tr><th>Nom</th>
        <th>Prenom</th>
        <th>Note</th></tr>
        {etu.map(e=><tr><td>{e.nom}</td><td>{e.prenom}</td><td>{e.note}</td></tr> )}
    </table>
};