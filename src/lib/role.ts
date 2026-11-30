import { StaffRole } from './enums';

export function displayRole(role: StaffRole) {
	switch (role) {
		case StaffRole.Caster:
			return 'Caster';
		case StaffRole.ClientDesigner:
			return 'Diseño del cliente';
		case StaffRole.Filmmaker:
			return 'Filmmaker';
		case StaffRole.GFX:
			return 'GFX';
		case StaffRole.Mapper:
			return 'Mapper';
		case StaffRole.Playtester:
			return 'Playtester';
		case StaffRole.Pooler:
			return 'Pooler';
		case StaffRole.Referee:
			return 'Referee';
		case StaffRole.Streamer:
			return 'Streamer';
		case StaffRole.WebDesigner:
			return 'Diseño web';
	}
}
