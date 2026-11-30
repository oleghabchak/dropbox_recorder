import { isAxiosError } from 'axios';

export const errorHandler = (error: unknown) => {
	const fallback = 'Oops, something went wrong! Try again later!';
	const message = isAxiosError(error) && error.response?.data?.message
		? error.response.data.message
		: fallback;

	console.error(`${message}: ${error}`);

	/* Add a toast call here or handle the error in another way */
};
