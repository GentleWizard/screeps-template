import type { CreepDefinition } from "./creeps";
import { upgrader, harvester, builder } from "./creeps/role";

/// The creep definitions, used to dispatch each creep to its role by name.
export const CREEP_DEFINITIONS: CreepDefinition[] = [harvester, upgrader, builder];

/// Commands the creep to harvest energy from the nearest available source.
export function harvestEnergy(creep: Creep) {
	const source =
		creep.pos.findClosestByPath(FIND_SOURCES_ACTIVE) ??
		creep.pos.findClosestByPath(FIND_SOURCES);

	if (!source) return;

	if (creep.harvest(source) === ERR_NOT_IN_RANGE) {
		creep.moveTo(source, { visualizePathStyle: { stroke: "#ffaa00" } });
	}
}

/// Sets the working state of the creep based on its energy store.
export function setWorkingIfHasEnergy(creep: Creep) {
	const is_working = creep.memory.working;
	if (is_working && creep.store[RESOURCE_ENERGY] === 0) {
		creep.memory.working = false;
	}

	if (!is_working && creep.store.getFreeCapacity(RESOURCE_ENERGY) === 0) {
		creep.memory.working = true;
	}
}

/// Finds an available spawn in the game, if any.
export function findSpawn(): StructureSpawn | undefined {
	for (const name in Game.spawns) return Game.spawns[name];

	return undefined;
}
