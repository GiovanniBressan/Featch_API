import { runFecthUser, runRepoLib, main } from "./api_module.js";
runFecthUser("Snorlax");
// Sucesso: O user Github consta numa array.
runRepoLib(`snorlax`);
// Sucesso: gerou uma array de repositorios do user.
main();
// sucesso: retorno do await's e de também estar ordenando a array.
