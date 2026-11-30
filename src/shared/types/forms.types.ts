export interface Field<T extends object> {
	name: keyof T;
	label: string;
	type?: string;
	placeholder?: string;
	autoComplete?: string;
}

export interface FieldOption<T extends string | boolean = string> {
	value: T;
	label: string;
}

