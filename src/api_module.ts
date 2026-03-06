interface User {
  id: number;
  login: string | number;
  name?: string | number;
  bio: string | number;
  public_repos: number;
  repos_url: number;
}

interface Repo {
  id: number;
  name: string | number;
  description: string;
  fork: boolean;
  stargazers_count: number;
}

// FetchAPI
async function fetchUser(id: number | string): Promise<User> {
  const response = await fetch(`https://api.github.com/users/${id}`);

  if (!response.ok || response.ok == null) {
    throw new Error("Não encontrado ou ocorreu algo");
  }
  return (await response.json()) as User;
}

// array and seach's list
let listUser: User[] = [];

export async function runFecthUser(id: number | string) {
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

async function repoLibrary(id: number | string): Promise<Repo> {
  const response = await fetch(`https://api.github.com/users/${id}/repos`);

  if (!response.ok) {
    throw new Error("Não encontrado repositorios ou ocorreu algo");
  }
  return (await response.json()) as Repo;
}

let listRepository: Repo[] = [];

export async function runRepoLib(id: string) {
  const resultadoFetch = await repoLibrary(id);
  const reposFiltrados = resultadoFetch.map((repo: any) => ({
    id: repo.id,
    name: repo.name,
    description: repo.description,
    fork: repo.fork,
    stargazers_count: repo.stargazers_count,
  }));
  console.log(reposFiltrados);
}

// Show the Users
async function showUsers() {
  let userLine = listUser.map((user) => ({
    login: user.login,
    public_repos: user.public_repos,
  }));
  return console.log(userLine);
}

async function userSort() {
  let userSort = listUser.sort(
    (repo, valueRepo) => repo.public_repos - valueRepo.public_repos,
  );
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
