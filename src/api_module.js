// FetchAPI
async function fetchUser(id) {
    const response = await fetch(`https://api.github.com/users/${id}`);
    if (!response.ok || response.ok == null) {
        throw new Error("Não encontrado ou ocorreu algo");
    }
    return (await response.json());
}
// Array e lista de leitura busca
let listUser = [];
export async function runFecthUser(id) {
    const resultadoFetch = await fetchUser(id);
    listUser.push({
        id: resultadoFetch.id,
        login: resultadoFetch.login,
        name: resultadoFetch.name,
        bio: resultadoFetch.bio,
        public_repos: resultadoFetch.public_repos,
        repos_url: resultadoFetch.repos_url,
    });
    console.log("Sua lista agora só tem o que você definiu:", listUser);
}
async function repoLibrary(id) {
    const response = await fetch(`https://api.github.com/users/${id}/repos`);
    if (!response.ok) {
        throw new Error("Não encontrado repositorios ou ocorreu algo");
    }
    return (await response.json());
}
let listRepository = [];
export async function runRepoLib(id) {
    const resultadoFetch = await repoLibrary(id);
    const reposFiltrados = resultadoFetch.map((repo) => ({
        id: repo.id,
        name: repo.name,
        description: repo.description,
        fork: repo.fork,
        stargazers_count: repo.stargazers_count,
    }));
    // listRepository.push(resultadoFetch);
    console.log(reposFiltrados);
}
// mostrar usuarios
async function showUsers() {
    let userLine = listUser.map((user) => ({
        login: user.login,
        public_repos: user.public_repos,
    }));
    return console.log(userLine);
}
async function userSort() {
    let userSort = listUser.sort((repo) => repo.public_repos);
    return console.log(userSort);
}
export async function main() {
    await runFecthUser("Snorlax");
    await runFecthUser("pikachu");
    await runFecthUser("mario");
    await runFecthUser("luigi");
    showUsers();
    userSort();
}
