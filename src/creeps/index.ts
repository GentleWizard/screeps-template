import { findSpawn, harvestEnergy, setWorkingIfHasEnergy } from "../utils";
import type { CreepDefinition } from "./definition";
export type { CreepDefinition } from "./definition";

/// Determines whether the creep should gather energy or perform its work task.
export function gatherOrWork(creep: Creep, work: () => void): void {
	setWorkingIfHasEnergy(creep);
	if (!creep.memory.working) return harvestEnergy(creep);
	work();
}

/// Clears the memory of creeps that are no longer alive.
export function clearDeadCreepMemory() {
	for (const name in Memory.creeps) {
		if (!Game.creeps[name]) delete Memory.creeps[name];
	}
}
/// Ensures that there are enough creeps for the given role, spawning new ones if necessary.
export function ensureCreeps(definition: CreepDefinition, allowSpawn: boolean): Creep[] {
	const creeps: Creep[] = [];

	for (let index = 0; index < definition.minimum; index++) {
		const name = `${definition.role}-${index}`;
		const existing = Game.creeps[name];
		if (existing) {
			creeps.push(existing);
			continue;
		}
		if (allowSpawn) spawnCreep(name, definition);
	}

	return creeps;
}

/// Spawns a new creep with the given name and role if a spawn is available.
export function spawnCreep(name: string, definition: CreepDefinition) {
	const spawn = findSpawn();

	if (!spawn || spawn.spawning) return;

	if (spawn.spawnCreep(definition.body, name, { memory: { role: definition.role } }) === OK) {
		console.log(`Spawning new ${definition.role}: ${name}`);
	}
}
