import type { Role } from "../types";

/// The definition of a creep role: its spawn settings and its per-tick behavior.
export interface CreepDefinition {
	role: Role;
	minimum: number;
	body: BodyPartConstant[];
	run: (creep: Creep) => void;
}
