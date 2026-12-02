'use client';

import { useEffect, useState } from 'react';

import { ShareStatus } from '../../model/const/shareInbox.const';
import { type ShareResult, takeSharedPhoto } from '../utils/sharedPhoto.util';

type SharedPhotoState = ShareResult & {
	url?: string;
};

export const useSharedPhoto = () => {
	const [state, setState] = useState<SharedPhotoState>({ status: ShareStatus.LOADING });

	useEffect(() => {
		let isActive = true;

		takeSharedPhoto()
			.then((result) => {
				if (isActive) {
					setState({ ...result, url: result.photo && URL.createObjectURL(result.photo.blob) });
				}
			})
			.catch(() => {
				if (isActive) {
					setState({ status: ShareStatus.EMPTY });
				}
			});

		return () => {
			isActive = false;
		};
	}, []);

	// the cleanup belongs to the URL it releases, so the effect is keyed on it
	useEffect(() => () => {
		if (state.url) {
			URL.revokeObjectURL(state.url);
		}
	}, [state.url]);

	return state;
};
