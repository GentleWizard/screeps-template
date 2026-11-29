import { gatherOrWork } from "..";
import type { CreepDefinition } from "../definition";

export const harvester: CreepDefinition = {
	role: "harvester",
	minimum: 2,
	body: [WORK, CARRY, MOVE],

	run(creep) {
		gatherOrWork(creep, () => {
			const target = creep.pos.findClosestByPath(FIND_MY_STRUCTURES, {
				filter: (structure): structure is StructureSpawn | StructureExtension =>
					(structure.structureType === STRUCTURE_SPAWN ||
						structure.structureType === STRUCTURE_EXTENSION) &&
					structure.store.getFreeCapacity(RESOURCE_ENERGY) > 0,
			});

			if (!target) return;

			if (creep.transfer(target, RESOURCE_ENERGY) === ERR_NOT_IN_RANGE) {
				creep.moveTo(target, { visualizePathStyle: { stroke: "#ffffff" } });
			}
		});
	},
};
