import { runFecthUser, runRepoLib, main } from "./api_module.js";

runFecthUser("Snorlax");
// sucess: The GithubUser fall into the Array.
runRepoLib(`snorlax`);
// Sucess: Construct the RepositoryUser array
main();
// Sucess: Return await and order the array's too
