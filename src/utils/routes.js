export const ROUTES = {
  films: '/films',
  details: '/films/:id',
  ajout: '/films/ajouter',
  modification: '/films/modifier/:id',
};

export function filmUrl(id) {
  return `/films/${id}`;
}

export function modificationUrl(id) {
  return `/films/modifier/${id}`;
}
