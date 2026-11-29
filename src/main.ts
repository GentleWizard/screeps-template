import { clearDeadCreepMemory, ensureCreeps } from "./creeps";
import { harvester, upgrader, builder } from "./creeps/role";
import { CREEP_DEFINITIONS } from "./utils";

/// The main loop of the game, called every tick.
export function loop() {
	clearDeadCreepMemory();

	const harvesters = ensureCreeps(harvester, true);
	const canExpand = harvesters.length === harvester.minimum;
	ensureCreeps(upgrader, canExpand);
	ensureCreeps(builder, canExpand);

	for (const name in Game.creeps) {
		const creep = Game.creeps[name];
		const definition = CREEP_DEFINITIONS.find(
			(candidate) => candidate.role === creep.memory.role,
		);
		if (definition) definition.run(creep);
	}
}
