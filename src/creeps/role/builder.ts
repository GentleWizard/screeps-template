import { gatherOrWork } from "..";
import type { CreepDefinition } from "../definition";

export const builder: CreepDefinition = {
	role: "builder",
	minimum: 2,
	body: [WORK, CARRY, MOVE],

	run(creep) {
		gatherOrWork(creep, () => {
			const site = creep.pos.findClosestByPath(FIND_CONSTRUCTION_SITES);

			if (!site) return;

			if (creep.build(site) === ERR_NOT_IN_RANGE) {
				creep.moveTo(site, { visualizePathStyle: { stroke: "#ffffff" } });
			}
		});
	},
};
