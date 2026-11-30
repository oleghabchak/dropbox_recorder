'use client';

import { AppFallback } from '@widgets/appFallback';

const GlobalError = () => (
	<html>
		<body>
			<div className={'app'}>
				<AppFallback />
			</div>
		</body>
	</html>
);

export default GlobalError;
