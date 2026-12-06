import * as donneurRepository from "../repositories/donneur.repository.js";
import { HttpError } from "../errors/HttpError.js";

export async function getAll(filters = {}) {
    const donneurs = await donneurRepository.findAll();

    if (filters.groupeSanguin) {
        return donneurs.filter(d => d.groupeSanguin === filters.groupeSanguin);
    }
    return donneurs;
}

export async function getById(id) {
    const donneur = await donneurRepository.findById(id);

    if (!donneur) {
        throw new HttpError(404, "Donneur introuvable");
    }
    return donneur;
}

export function create(data) {
    return donneurRepository.create(data);
}

export async function update(id, data) {
    await getById(id);
    return donneurRepository.update(id, data);
}

export async function remove(id) {
    await getById(id);
    await donneurRepository.remove(id);
}
