'use client';

import { useEffect, useState } from 'react';

import { Button } from '@shared/ui/Button';

// Throws on click to demonstrate the nearest Next.js error boundary (error.tsx / global-error.tsx).
const BugButton = () => {
	const [error, setError] = useState(false);

	const onThrow = () => setError(true);

	useEffect(() => {
		if (error) throw new Error('BugButton: intentional error to test the error boundary');
	}, [error]);

	return <Button onClick={onThrow}>Throw error</Button>;
};

export default BugButton;