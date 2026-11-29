import { gatherOrWork } from "..";
import type { CreepDefinition } from "../definition";

export const upgrader: CreepDefinition = {
	role: "upgrader",
	minimum: 2,
	body: [WORK, CARRY, MOVE],

	run(creep) {
		gatherOrWork(creep, () => {
			const controller = creep.room.controller;

			if (controller && creep.upgradeController(controller) === ERR_NOT_IN_RANGE) {
				creep.moveTo(controller, { visualizePathStyle: { stroke: "#ffffff" } });
			}
		});
	},
};
